import { RequestHandler } from 'express';
import { getJob } from '../services/jobService.js';
import { JobData, JobStage } from '../models/job.js';
import { offJobEvent, onJobEvent } from '../repositories/jobStore.js';
import { getOutputPath } from '../storage/fileStorage.js';

// Get the status of a job, returning all of its details.
export const getStatus: RequestHandler<{ id: string }> = (req, res) => {
    const { id } = req.params;
    const job = getJob(id);

    if (job === undefined) {
        return res.status(404).json({ error: `No job exists with the id ${id}.` });
    }

    return res.status(200).json(job);
};

// Updates the client based on the progress of their upload.
export const streamEvents: RequestHandler<{ id: string }> = (req, res) => {
    const { id } = req.params;
    const job = getJob(id);

    if (job === undefined) {
        return res.status(404).json({ error: `No job exists with the id ${id}.` });
    }

    // Make sure the stream doesn't die.
    res.set({
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
    });

    // Immediately send the headers.
    res.flushHeaders();


    const listener = (jobData: JobData) => {
        res.write(`data: ${JSON.stringify(jobData)}\n\n`);

        // End the stream if the job completes or fails.
        if (jobData.stage === JobStage.Completed || jobData.stage === JobStage.Failed) {
            offJobEvent(id, listener);
            res.end();
        }
    };

    // Subscribe as long as it stays open.
    onJobEvent(id, listener);

    // Stop listening if the client disconnects.
    req.on('close', () => {
        offJobEvent(id, listener);
    });

    listener({ ...job });
};

// Download the resulting video of a job.
export const downloadResult: RequestHandler<{ id: string }> = (req, res) => {
    const { id } = req.params;
    const job = getJob(id);

    if (job === undefined) {
        return res.status(404).json({ error: `No job exists with the id ${id}.` });
    } else if (job.stage === JobStage.Failed) {
        // 422 = unprocessable content
        return res.status(422).json({ error: job.error ?? 'The job failed.' });
    } else if (job.stage !== JobStage.Completed) {
        // 409 = conflict
        return res.status(409).json({ error: `The job with id ${id} is still being processed.` });
    }

    const outputPath = getOutputPath(id, job.ext);
    if (outputPath === undefined) {
        return res.status(404).json({ error: 'The processed video no longer exists.' });
    }

    return res.download(outputPath, `${id}${job.ext}`, (err) => {
        // Send an error if the download hasn't already started.
        if (err && !res.headersSent) {
            res.status(500).json({ error: 'Failed to send the video.' });
        }
    });
};

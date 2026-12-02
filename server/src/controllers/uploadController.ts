import { RequestHandler } from 'express';
import path from 'node:path';
import { addJob } from '../services/jobService.js';

export const uploadVideo: RequestHandler = (req, res) => {
    const { speed, reverse, mute } = res.locals.task;

    const parsedPath = path.parse(req.file!.filename);
    const jobUUID = parsedPath.name;
    const jobExt = parsedPath.ext;

    // Add the job to the queue to process.
    addJob(jobUUID, jobExt, speed, reverse, mute);

    return res.status(200).json({
        message: 'Upload successful',
        id: jobUUID
    });
};

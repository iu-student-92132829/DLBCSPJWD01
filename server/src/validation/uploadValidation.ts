import fs from 'node:fs';
import { Request, RequestHandler, Response } from 'express';
import { MAX_SPEED, MIN_SPEED } from '../setup.js';

/**
 * Rejects an upload requests and unlinks the associated file.
 */
export function rejectUpload(req: Request, res: Response, error: string) {
    if (req.file) fs.unlink(req.file.path, () => { });
    return res.status(400).json({ error });
}

export const validateUpload: RequestHandler = (req, res, next) => {
    if (!req.file) {
        return rejectUpload(req, res, 'No video file provided.');
    }

    let task = req.body.task;

    // Parse the task in case it's a string.
    if (typeof task === 'string') {
        try { task = JSON.parse(task); } catch (e) {
            return rejectUpload(req, res, 'Task is not valid JSON.');
        }
    }

    if (task === undefined || typeof task !== 'object' || Array.isArray(task)) {
        return rejectUpload(req, res, 'Task must be a valid object.');
    }

    // Tasks consists of a speed, if the video should be reversed, and if the video should be muted.

    const speed = task.speed;
    const reverse = task.reverse;
    const mute = task.mute;

    if (typeof speed !== "number" || typeof reverse !== "boolean" || typeof mute !== "boolean") {
        return rejectUpload(req, res, 'Task must provide a number for "speed" and a boolean for "reverse" and "mute".');
    }

    if (speed < MIN_SPEED || speed > MAX_SPEED) {
        return rejectUpload(req, res, `Speed must be between ${MIN_SPEED} and ${MAX_SPEED}.`);
    }

    res.locals.task = task;
    next();
};

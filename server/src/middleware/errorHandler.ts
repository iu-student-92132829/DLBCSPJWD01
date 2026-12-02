import express from 'express';
import multer from 'multer'
import { MAX_UPLOAD_MB } from '../setup.js';
import { FileTypeError } from '../exceptions.js'

export const errorHandler = (err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    // Multer error if the file size exceeds MAX_UPLOAD_BYTES.
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: `File is too large. Maximum allowed size is ${MAX_UPLOAD_MB}MB.` });
    }

    // Multer error if the file filter detects a non-video file.
    if (err instanceof FileTypeError) {
        return res.status(400).json({ error: err.message, receivedFileType: err.receivedFileType });
    }

    res.status(500).json({ error: err.message });
};

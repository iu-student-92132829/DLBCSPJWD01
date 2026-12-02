import { RequestParamHandler } from 'express';
import { UUID_RE } from '../setup.js';

// Validate all uses of the 'id' parameter to be a valid UUID.
export const validateId: RequestParamHandler = (req, res, next, id) => {
    if (!UUID_RE.test(id)) {
        return res.status(400).json({ error: 'Invalid id' });
    }
    next();
};

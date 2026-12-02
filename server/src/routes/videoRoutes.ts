import { Router } from 'express';
import { UPLOAD } from '../setup.js';
import { validateUpload } from '../validation/uploadValidation.js';
import { uploadVideo } from '../controllers/uploadController.js';
import { downloadResult, getStatus, streamEvents } from '../controllers/jobController.js';
import { validateId } from '../middleware/validateId.js';

const router = Router();

router.post('/api/upload', UPLOAD.single('video'), validateUpload, uploadVideo);

// Get the status of a job, returning all of its details.
router.get('/api/status/:id', getStatus);

// Updates the client based on the progress of their upload.
router.get('/api/events/:id', streamEvents);

// Download the resulting video of a job.
router.get('/api/download/:id', downloadResult);

// Validate all uses of the 'id' parameter to be a valid UUID.
router.param('id', validateId);

export default router;

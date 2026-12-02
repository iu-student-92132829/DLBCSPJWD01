import express from 'express';
import router from './routes/videoRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(router);

app.use(errorHandler);

export default app;

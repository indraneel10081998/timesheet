import express from 'express';
import cors from 'cors';
import { appRouter } from './routes';
import { errorHandler } from './middleware/error.middleware';

export const app = express();

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api', appRouter);
app.use(errorHandler);

import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { SubtasksController } from './subtasks.controller';

const controller = new SubtasksController();
export const subtasksRouter = Router();

subtasksRouter.use(authMiddleware);
subtasksRouter.get('/task/:taskId', (req, res) => controller.list(req, res));
subtasksRouter.post('/', (req, res) => controller.create(req, res));
subtasksRouter.put('/:id', (req, res) => controller.update(req, res));

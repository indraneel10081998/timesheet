import { Router } from 'express';
import multer from 'multer';
import { authMiddleware } from '../../middleware/auth.middleware';
import { checkProjectPermission } from '../../guards/project-permission.guard';
import { TasksController } from './tasks.controller';

const upload = multer({ storage: multer.memoryStorage() });
const controller = new TasksController();
export const tasksRouter = Router();

tasksRouter.use(authMiddleware);
tasksRouter.get('/project/:projectId', checkProjectPermission('MEMBER'), (req, res) => controller.list(req, res));
tasksRouter.post(
  '/project/:projectId/import',
  checkProjectPermission('OWNER'),
  upload.single('file'),
  (req, res) => controller.import(req, res)
);

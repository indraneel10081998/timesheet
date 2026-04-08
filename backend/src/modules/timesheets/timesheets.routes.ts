import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { checkProjectPermission } from '../../guards/project-permission.guard';
import { TimesheetsController } from './timesheets.controller';

const controller = new TimesheetsController();
export const timesheetsRouter = Router();

timesheetsRouter.use(authMiddleware);
timesheetsRouter.get('/', (req, res) => controller.list(req as any, res));
timesheetsRouter.post('/', checkProjectPermission('MEMBER'), (req, res) => controller.create(req as any, res));

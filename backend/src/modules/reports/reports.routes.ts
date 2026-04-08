import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { ReportsController } from './reports.controller';

const controller = new ReportsController();
export const reportsRouter = Router();

reportsRouter.use(authMiddleware);
reportsRouter.get('/summary', (req, res) => controller.summary(req, res));
reportsRouter.get('/export/csv', (req, res) => controller.exportCSV(req, res));
reportsRouter.get('/export/excel', (req, res) => controller.exportExcel(req, res));

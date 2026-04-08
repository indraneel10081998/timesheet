import { Router } from 'express';
import { authRouter } from '../modules/auth/auth.routes';
import { usersRouter } from '../modules/users/users.routes';
import { clientsRouter } from '../modules/clients/clients.routes';
import { projectsRouter } from '../modules/projects/projects.routes';
import { tasksRouter } from '../modules/tasks/tasks.routes';
import { subtasksRouter } from '../modules/subtasks/subtasks.routes';
import { timesheetsRouter } from '../modules/timesheets/timesheets.routes';
import { reportsRouter } from '../modules/reports/reports.routes';

export const appRouter = Router();

appRouter.use('/auth', authRouter);
appRouter.use('/users', usersRouter);
appRouter.use('/clients', clientsRouter);
appRouter.use('/projects', projectsRouter);
appRouter.use('/tasks', tasksRouter);
appRouter.use('/subtasks', subtasksRouter);
appRouter.use('/timesheets', timesheetsRouter);
appRouter.use('/reports', reportsRouter);

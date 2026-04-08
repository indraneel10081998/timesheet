import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { checkProjectPermission } from '../../guards/project-permission.guard';
import { ProjectsController } from './projects.controller';

const controller = new ProjectsController();
export const projectsRouter = Router();

projectsRouter.use(authMiddleware);
projectsRouter.get('/', (req, res) => controller.list(req, res));
projectsRouter.post('/', (req, res) => controller.create(req, res));
projectsRouter.put('/:id', (req, res) => controller.update(req, res));
projectsRouter.post('/:projectId/members', checkProjectPermission('OWNER'), (req, res) =>
  controller.addMember(req, res)
);
projectsRouter.delete('/:projectId/members/:userId', checkProjectPermission('OWNER'), (req, res) =>
  controller.removeMember(req, res)
);
projectsRouter.get('/:projectId/hours', checkProjectPermission('MEMBER'), (req, res) =>
  controller.hours(req, res)
);

import { Router } from 'express';
import { UsersController } from './users.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const controller = new UsersController();
export const usersRouter = Router();

usersRouter.use(authMiddleware);
usersRouter.get('/', (req, res) => controller.list(req, res));
usersRouter.post('/', (req, res) => controller.create(req, res));
usersRouter.put('/:id', (req, res) => controller.update(req, res));
usersRouter.patch('/:id/status', (req, res) => controller.toggle(req, res));

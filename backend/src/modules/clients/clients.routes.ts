import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { ClientsController } from './clients.controller';

const controller = new ClientsController();
export const clientsRouter = Router();

clientsRouter.use(authMiddleware);
clientsRouter.get('/', (req, res) => controller.list(req, res));
clientsRouter.post('/', (req, res) => controller.create(req, res));
clientsRouter.put('/:id', (req, res) => controller.update(req, res));
clientsRouter.delete('/:id', (req, res) => controller.remove(req, res));

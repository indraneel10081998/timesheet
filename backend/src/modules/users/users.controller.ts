import { Request, Response } from 'express';
import { UsersService } from './users.service';

const service = new UsersService();

export class UsersController {
  async list(_req: Request, res: Response) {
    return res.json(await service.list());
  }

  async create(req: Request, res: Response) {
    return res.status(201).json(await service.create(req.body));
  }

  async update(req: Request, res: Response) {
    return res.json(await service.update(Number(req.params.id), req.body));
  }

  async toggle(req: Request, res: Response) {
    return res.json(await service.toggle(Number(req.params.id), req.body.isActive));
  }
}

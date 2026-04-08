import { Request, Response } from 'express';
import { ClientsService } from './clients.service';

const service = new ClientsService();

export class ClientsController {
  async list(_req: Request, res: Response) {
    return res.json(await service.list());
  }

  async create(req: Request, res: Response) {
    return res.status(201).json(await service.create(req.body));
  }

  async update(req: Request, res: Response) {
    return res.json(await service.update(Number(req.params.id), req.body));
  }

  async remove(req: Request, res: Response) {
    return res.json(await service.remove(Number(req.params.id)));
  }
}

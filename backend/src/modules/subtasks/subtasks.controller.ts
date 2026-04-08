import { Request, Response } from 'express';
import { SubtasksService } from './subtasks.service';

const service = new SubtasksService();

export class SubtasksController {
  async list(req: Request, res: Response) {
    return res.json(await service.listByTask(Number(req.params.taskId)));
  }

  async create(req: Request, res: Response) {
    return res.status(201).json(await service.create(req.body));
  }

  async update(req: Request, res: Response) {
    return res.json(await service.update(Number(req.params.id), req.body));
  }
}

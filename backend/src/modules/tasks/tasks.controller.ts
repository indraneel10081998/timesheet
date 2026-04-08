import { Request, Response } from 'express';
import { TasksService } from './tasks.service';

const service = new TasksService();

export class TasksController {
  async list(req: Request, res: Response) {
    return res.json(await service.listByProject(Number(req.params.projectId)));
  }

  async import(req: Request, res: Response) {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'Excel file required' });

    return res.status(201).json(await service.importFromExcel(Number(req.params.projectId), file.buffer));
  }
}

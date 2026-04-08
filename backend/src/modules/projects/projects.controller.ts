import { Request, Response } from 'express';
import { ProjectsService } from './projects.service';

const service = new ProjectsService();

export class ProjectsController {
  async list(_req: Request, res: Response) {
    return res.json(await service.list());
  }

  async create(req: Request, res: Response) {
    return res.status(201).json(await service.create(req.body));
  }

  async update(req: Request, res: Response) {
    return res.json(await service.update(Number(req.params.id), req.body));
  }

  async addMember(req: Request, res: Response) {
    return res.status(201).json(await service.addMember(Number(req.params.projectId), req.body.userId));
  }

  async removeMember(req: Request, res: Response) {
    return res.json(await service.removeMember(Number(req.params.projectId), Number(req.params.userId)));
  }

  async hours(req: Request, res: Response) {
    return res.json(await service.hours(Number(req.params.projectId)));
  }
}

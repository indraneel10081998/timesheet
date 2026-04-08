import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth.middleware';
import { TimesheetsService } from './timesheets.service';

const service = new TimesheetsService();

export class TimesheetsController {
  async create(req: AuthRequest, res: Response) {
    return res.status(201).json(await service.create({ ...req.body, userId: req.user!.id }));
  }

  async list(req: AuthRequest, res: Response) {
    return res.json(
      await service.listByUser(req.user!.id, req.query.from as string | undefined, req.query.to as string | undefined)
    );
  }
}

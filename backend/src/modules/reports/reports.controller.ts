import { Request, Response } from 'express';
import { ReportsService } from './reports.service';

const service = new ReportsService();

export class ReportsController {
  async summary(req: Request, res: Response) {
    return res.json(
      await service.summary({
        from: req.query.from as string,
        to: req.query.to as string,
        projectId: req.query.projectId ? Number(req.query.projectId) : undefined,
        userId: req.query.userId ? Number(req.query.userId) : undefined
      })
    );
  }

  async exportCSV(req: Request, res: Response) {
    const rows = await service.summary({
      from: req.query.from as string,
      to: req.query.to as string,
      projectId: req.query.projectId ? Number(req.query.projectId) : undefined,
      userId: req.query.userId ? Number(req.query.userId) : undefined
    });
    res.setHeader('Content-Type', 'text/csv');
    return res.send(service.exportCSV(rows));
  }

  async exportExcel(req: Request, res: Response) {
    const rows = await service.summary({
      from: req.query.from as string,
      to: req.query.to as string,
      projectId: req.query.projectId ? Number(req.query.projectId) : undefined,
      userId: req.query.userId ? Number(req.query.userId) : undefined
    });
    const buffer = await service.exportExcel(rows);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    return res.send(buffer);
  }
}

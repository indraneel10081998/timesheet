import { Between } from 'typeorm';
import { AppDataSource } from '../../database/data-source';
import { Timesheet } from '../../entities/Timesheet';
import { HttpError } from '../../utils/http-error';

export class TimesheetsService {
  private repo = AppDataSource.getRepository(Timesheet);

  async create(payload: {
    userId: number;
    projectId: number;
    subtaskId: number;
    startTime: string;
    endTime: string;
    notes?: string;
  }) {
    if (!payload.subtaskId) throw new HttpError(400, 'Subtask required');
    const start = new Date(payload.startTime);
    const end = new Date(payload.endTime);
    const duration = Math.max((end.getTime() - start.getTime()) / (1000 * 60 * 60), 0);

    const record = this.repo.create({
      ...payload,
      startTime: start,
      endTime: end,
      duration
    });

    return this.repo.save(record);
  }

  listByUser(userId: number, from?: string, to?: string) {
    if (!from || !to) return this.repo.find({ where: { userId }, relations: ['project', 'subtask'] });

    return this.repo.find({
      where: {
        userId,
        startTime: Between(new Date(from), new Date(to))
      },
      relations: ['project', 'subtask']
    });
  }
}

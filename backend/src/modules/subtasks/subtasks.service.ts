import { AppDataSource } from '../../database/data-source';
import { Subtask } from '../../entities/Subtask';

export class SubtasksService {
  private repo = AppDataSource.getRepository(Subtask);

  listByTask(taskId: number) {
    return this.repo.find({ where: { taskId } });
  }

  create(payload: Partial<Subtask>) {
    return this.repo.save(this.repo.create(payload));
  }

  async update(id: number, payload: Partial<Subtask>) {
    await this.repo.update({ id }, payload);
    return this.repo.findOneBy({ id });
  }
}

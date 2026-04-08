import { AppDataSource } from '../../database/data-source';
import { Client } from '../../entities/Client';

export class ClientsService {
  private repo = AppDataSource.getRepository(Client);

  list() {
    return this.repo.find();
  }

  create(payload: Partial<Client>) {
    return this.repo.save(this.repo.create(payload));
  }

  async update(id: number, payload: Partial<Client>) {
    await this.repo.update({ id }, payload);
    return this.repo.findOneBy({ id });
  }

  async remove(id: number) {
    await this.repo.delete({ id });
    return { success: true };
  }
}

import bcrypt from 'bcryptjs';
import { AppDataSource } from '../../database/data-source';
import { User } from '../../entities/User';
import { HttpError } from '../../utils/http-error';

export class UsersService {
  private repo = AppDataSource.getRepository(User);

  list() {
    return this.repo.find({ select: ['id', 'name', 'email', 'isActive'] });
  }

  async create(payload: { name: string; email: string; password: string }) {
    const exists = await this.repo.findOne({ where: { email: payload.email } });
    if (exists) throw new HttpError(409, 'Email already exists');

    const password = await bcrypt.hash(payload.password, 10);
    const user = this.repo.create({ ...payload, password });
    return this.repo.save(user);
  }

  async update(id: number, payload: Partial<{ name: string; email: string; isActive: boolean }>) {
    await this.repo.update({ id }, payload);
    const updated = await this.repo.findOne({ where: { id }, select: ['id', 'name', 'email', 'isActive'] });
    if (!updated) throw new HttpError(404, 'User not found');
    return updated;
  }

  async toggle(id: number, isActive: boolean) {
    return this.update(id, { isActive });
  }
}

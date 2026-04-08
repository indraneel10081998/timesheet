import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../../database/data-source';
import { User } from '../../entities/User';
import { env } from '../../config/env';
import { HttpError } from '../../utils/http-error';

export class AuthService {
  private repo = AppDataSource.getRepository(User);

  async register(payload: { name: string; email: string; password: string }) {
    const exists = await this.repo.findOne({ where: { email: payload.email } });
    if (exists) throw new HttpError(409, 'Email already exists');

    const password = await bcrypt.hash(payload.password, 10);
    const user = this.repo.create({ ...payload, password });
    const saved = await this.repo.save(user);

    return { id: saved.id, name: saved.name, email: saved.email, isActive: saved.isActive };
  }

  async login(email: string, password: string) {
    const user = await this.repo.findOne({ where: { email } });
    if (!user || !user.isActive) throw new HttpError(401, 'Invalid credentials');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new HttpError(401, 'Invalid credentials');

    const token = jwt.sign({ id: user.id, email: user.email }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn
    });

    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }
}

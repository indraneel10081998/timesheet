import { Request, Response } from 'express';
import { AuthService } from './auth.service';

const service = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    const data = await service.register(req.body);
    return res.status(201).json(data);
  }

  async login(req: Request, res: Response) {
    const data = await service.login(req.body.email, req.body.password);
    return res.json(data);
  }
}

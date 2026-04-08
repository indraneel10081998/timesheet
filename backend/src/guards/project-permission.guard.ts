import { NextFunction, Response } from 'express';
import { AppDataSource } from '../database/data-source';
import { Project } from '../entities/Project';
import { ProjectMember } from '../entities/ProjectMember';
import { AuthRequest } from '../middleware/auth.middleware';
import { ProjectPermission } from '../types';

export const checkProjectPermission = (permissionType: ProjectPermission) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const projectId = Number(req.params.projectId ?? req.body.projectId ?? req.query.projectId);

    if (!userId || Number.isNaN(projectId)) {
      return res.status(400).json({ message: 'Project context missing' });
    }

    const projectRepo = AppDataSource.getRepository(Project);
    const memberRepo = AppDataSource.getRepository(ProjectMember);
    const project = await projectRepo.findOne({ where: { id: projectId } });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const isOwner = project.ownerId === userId;

    if (permissionType === 'OWNER') {
      return isOwner ? next() : res.status(403).json({ message: 'Owner permission required' });
    }

    const member = await memberRepo.findOne({ where: { projectId, userId } });
    return isOwner || member
      ? next()
      : res.status(403).json({ message: 'Project member permission required' });
  };
};

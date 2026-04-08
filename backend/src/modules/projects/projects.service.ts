import { AppDataSource } from '../../database/data-source';
import { Project } from '../../entities/Project';
import { ProjectMember } from '../../entities/ProjectMember';
import { Timesheet } from '../../entities/Timesheet';
import { HttpError } from '../../utils/http-error';

export class ProjectsService {
  private projectRepo = AppDataSource.getRepository(Project);
  private memberRepo = AppDataSource.getRepository(ProjectMember);
  private timesheetRepo = AppDataSource.getRepository(Timesheet);

  list() {
    return this.projectRepo.find({ relations: ['client', 'owner'] });
  }

  create(payload: Partial<Project>) {
    return this.projectRepo.save(this.projectRepo.create(payload));
  }

  async update(id: number, payload: Partial<Project>) {
    await this.projectRepo.update({ id }, payload);
    const project = await this.projectRepo.findOne({ where: { id }, relations: ['client', 'owner'] });
    if (!project) throw new HttpError(404, 'Project not found');
    return project;
  }

  async addMember(projectId: number, userId: number) {
    const existing = await this.memberRepo.findOne({ where: { projectId, userId } });
    if (existing) return existing;
    return this.memberRepo.save(this.memberRepo.create({ projectId, userId }));
  }

  async removeMember(projectId: number, userId: number) {
    await this.memberRepo.delete({ projectId, userId });
    return { success: true };
  }

  async hours(projectId: number) {
    const project = await this.projectRepo.findOneBy({ id: projectId });
    if (!project) throw new HttpError(404, 'Project not found');

    const usedRaw = await this.timesheetRepo
      .createQueryBuilder('t')
      .select('COALESCE(SUM(t.duration),0)', 'used')
      .where('t.projectId = :projectId', { projectId })
      .getRawOne<{ used: string }>();

    const usedHours = Number(usedRaw?.used ?? 0);
    return {
      totalHours: project.totalHours,
      usedHours,
      remainingHours: Math.max(project.totalHours - usedHours, 0)
    };
  }
}

import ExcelJS from 'exceljs';
import { AppDataSource } from '../../database/data-source';
import { Task } from '../../entities/Task';
import { Subtask } from '../../entities/Subtask';

export class TasksService {
  private taskRepo = AppDataSource.getRepository(Task);
  private subtaskRepo = AppDataSource.getRepository(Subtask);

  listByProject(projectId: number) {
    return this.taskRepo.find({ where: { projectId }, relations: ['subtasks'] });
  }

  async importFromExcel(projectId: number, fileBuffer: Buffer) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(fileBuffer);
    const worksheet = workbook.worksheets[0];

    const taskMap = new Map<string, Task>();

    for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber += 1) {
      const row = worksheet.getRow(rowNumber);
      const applicationArea = String(row.getCell(1).value ?? '').trim();
      const taskName = String(row.getCell(2).value ?? '').trim();
      const details = String(row.getCell(4).value ?? '').trim();

      if (!applicationArea || !taskName) continue;

      const groupingName = `${applicationArea}`;
      let task = taskMap.get(groupingName);
      if (!task) {
        task = await this.taskRepo.save(this.taskRepo.create({ projectId, name: groupingName }));
        taskMap.set(groupingName, task);
      }

      await this.subtaskRepo.save(
        this.subtaskRepo.create({
          taskId: task.id,
          name: `${taskName}${details ? ` - ${details}` : ''}`,
          isActive: true
        })
      );
    }

    return { importedTasks: taskMap.size };
  }
}

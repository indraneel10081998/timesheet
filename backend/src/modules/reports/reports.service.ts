import ExcelJS from 'exceljs';
import { AppDataSource } from '../../database/data-source';
import { Timesheet } from '../../entities/Timesheet';

export class ReportsService {
  private repo = AppDataSource.getRepository(Timesheet);

  async summary(filters: { from?: string; to?: string; projectId?: number; userId?: number }) {
    const qb = this.repo
      .createQueryBuilder('t')
      .leftJoin('t.user', 'u')
      .leftJoin('t.project', 'p')
      .select('u.id', 'userId')
      .addSelect('u.name', 'userName')
      .addSelect('p.id', 'projectId')
      .addSelect('p.name', 'projectName')
      .addSelect('SUM(t.duration)', 'hours')
      .groupBy('u.id')
      .addGroupBy('p.id');

    if (filters.from && filters.to) qb.andWhere('t.startTime BETWEEN :from AND :to', filters);
    if (filters.projectId) qb.andWhere('t.projectId = :projectId', filters);
    if (filters.userId) qb.andWhere('t.userId = :userId', filters);

    return qb.getRawMany();
  }

  async exportExcel(rows: any[]) {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Report');
    ws.columns = [
      { header: 'User', key: 'userName', width: 20 },
      { header: 'Project', key: 'projectName', width: 24 },
      { header: 'Hours', key: 'hours', width: 12 }
    ];
    ws.addRows(rows);
    return wb.xlsx.writeBuffer();
  }

  exportCSV(rows: any[]) {
    const header = 'User,Project,Hours';
    const body = rows.map((r) => `${r.userName},${r.projectName},${r.hours}`).join('\n');
    return `${header}\n${body}`;
  }
}

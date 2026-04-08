import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Task } from './Task';
import { Timesheet } from './Timesheet';

@Entity('subtasks')
export class Subtask {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  taskId!: number;

  @Column()
  name!: string;

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => Task, (task) => task.subtasks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'taskId' })
  task!: Task;

  @OneToMany(() => Timesheet, (timesheet) => timesheet.subtask)
  timesheets!: Timesheet[];
}

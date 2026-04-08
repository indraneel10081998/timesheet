import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Project } from './Project';
import { Subtask } from './Subtask';

@Entity('timesheets')
export class Timesheet {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column()
  projectId!: number;

  @Column()
  subtaskId!: number;

  @Column({ type: 'datetime' })
  startTime!: Date;

  @Column({ type: 'datetime' })
  endTime!: Date;

  @Column('float')
  duration!: number;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @ManyToOne(() => User, (user) => user.timesheets)
  @JoinColumn({ name: 'userId' })
  user!: User;

  @ManyToOne(() => Project, (project) => project.timesheets)
  @JoinColumn({ name: 'projectId' })
  project!: Project;

  @ManyToOne(() => Subtask, (subtask) => subtask.timesheets)
  @JoinColumn({ name: 'subtaskId' })
  subtask!: Subtask;
}

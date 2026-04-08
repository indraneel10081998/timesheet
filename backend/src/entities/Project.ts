import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from 'typeorm';
import { Client } from './Client';
import { User } from './User';
import { ProjectMember } from './ProjectMember';
import { Task } from './Task';
import { Timesheet } from './Timesheet';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  clientId!: number;

  @Column('float', { default: 0 })
  totalHours!: number;

  @Column()
  ownerId!: number;

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => Client, (client) => client.projects)
  @JoinColumn({ name: 'clientId' })
  client!: Client;

  @ManyToOne(() => User, (user) => user.ownedProjects)
  @JoinColumn({ name: 'ownerId' })
  owner!: User;

  @OneToMany(() => ProjectMember, (member) => member.project)
  members!: ProjectMember[];

  @OneToMany(() => Task, (task) => task.project)
  tasks!: Task[];

  @OneToMany(() => Timesheet, (timesheet) => timesheet.project)
  timesheets!: Timesheet[];
}

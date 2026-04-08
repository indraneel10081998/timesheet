import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';
import { DataTable } from '../components/DataTable';
import { projectsApi } from '../api/services';
import { useAuth } from '../hooks/useAuth';

interface Project {
  id: number;
  name: string;
  ownerId: number;
  clientId: number;
  totalHours: number;
}

export function ProjectsPage() {
  const [data, setData] = useState<Project[]>([]);
  const { user } = useAuth();
  const { register, handleSubmit, reset } = useForm<Project>();

  const load = async () => {
    const res = await projectsApi.list();
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const columns = useMemo<ColumnDef<Project>[]>(
    () => [
      { header: 'Name', accessorKey: 'name' },
      { header: 'Client', accessorKey: 'clientId' },
      { header: 'Total Hours', accessorKey: 'totalHours' },
      {
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex gap-2">
            <Link to={`/projects/${row.original.id}`} className="text-blue-600">
              View
            </Link>
            {user?.id === row.original.ownerId && <span className="text-emerald-700">Owner controls enabled</span>}
          </div>
        )
      }
    ],
    [user?.id]
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <form
        className="grid grid-cols-4 gap-2"
        onSubmit={handleSubmit(async (values) => {
          await projectsApi.create(values);
          reset();
          await load();
        })}
      >
        <input className="rounded border p-2" placeholder="Name" {...register('name')} />
        <input className="rounded border p-2" placeholder="Client ID" type="number" {...register('clientId')} />
        <input className="rounded border p-2" placeholder="Owner ID" type="number" {...register('ownerId')} />
        <input className="rounded border p-2" placeholder="Total hours" type="number" {...register('totalHours')} />
        <button className="col-span-4 rounded bg-blue-600 px-4 py-2 text-white">Create Project</button>
      </form>
      <DataTable data={data} columns={columns} />
    </div>
  );
}

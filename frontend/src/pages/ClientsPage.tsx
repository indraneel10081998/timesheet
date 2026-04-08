import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ColumnDef } from '@tanstack/react-table';
import { clientsApi } from '../api/services';
import { DataTable } from '../components/DataTable';

interface Client {
  id: number;
  name: string;
  contactDetails?: string;
}

export function ClientsPage() {
  const [data, setData] = useState<Client[]>([]);
  const { register, handleSubmit, reset } = useForm<{ name: string; contactDetails: string }>();

  const load = async () => {
    const res = await clientsApi.list();
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const columns = useMemo<ColumnDef<Client>[]>(
    () => [
      { header: 'Name', accessorKey: 'name' },
      { header: 'Contact', accessorKey: 'contactDetails' }
    ],
    []
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Clients</h1>
      <form
        className="flex gap-2"
        onSubmit={handleSubmit(async (values) => {
          await clientsApi.create(values);
          reset();
          await load();
        })}
      >
        <input className="rounded border p-2" placeholder="Client name" {...register('name')} />
        <input className="rounded border p-2" placeholder="Contact details" {...register('contactDetails')} />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Add</button>
      </form>
      <DataTable data={data} columns={columns} />
    </div>
  );
}

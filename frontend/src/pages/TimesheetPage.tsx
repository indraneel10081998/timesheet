import { useForm } from 'react-hook-form';
import { timesheetsApi } from '../api/services';

export function TimesheetPage() {
  const { register, handleSubmit } = useForm<any>();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Timesheet (Timer / Manual)</h1>
      <form
        className="grid max-w-2xl grid-cols-2 gap-2"
        onSubmit={handleSubmit(async (values) => {
          await timesheetsApi.create(values);
          alert('Timesheet saved');
        })}
      >
        <input className="rounded border p-2" type="number" placeholder="Project ID" {...register('projectId')} />
        <input className="rounded border p-2" type="number" placeholder="Subtask ID" {...register('subtaskId')} />
        <input className="rounded border p-2" type="datetime-local" {...register('startTime')} />
        <input className="rounded border p-2" type="datetime-local" {...register('endTime')} />
        <textarea className="col-span-2 rounded border p-2" placeholder="Notes" {...register('notes')} />
        <button className="col-span-2 rounded bg-blue-600 px-4 py-2 text-white">Submit</button>
      </form>
    </div>
  );
}

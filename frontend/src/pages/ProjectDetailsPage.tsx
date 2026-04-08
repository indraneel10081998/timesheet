import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { projectsApi } from '../api/services';

export function ProjectDetailsPage() {
  const { id } = useParams();
  const [hours, setHours] = useState<any>();

  useEffect(() => {
    projectsApi.hours(Number(id)).then((res) => setHours(res.data));
  }, [id]);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Project Details #{id}</h1>
      {hours && (
        <div className="mt-4 grid max-w-xl grid-cols-3 gap-3">
          <div className="rounded bg-white p-4 shadow">Total: {hours.totalHours}</div>
          <div className="rounded bg-white p-4 shadow">Used: {hours.usedHours}</div>
          <div className="rounded bg-white p-4 shadow">Remaining: {hours.remainingHours}</div>
        </div>
      )}
    </div>
  );
}

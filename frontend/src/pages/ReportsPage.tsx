import { useState } from 'react';
import { reportsApi } from '../api/services';

export function ReportsPage() {
  const [rows, setRows] = useState<any[]>([]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Reports</h1>
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={async () => {
          const res = await reportsApi.summary({});
          setRows(res.data);
        }}
      >
        Load Summary
      </button>
      <div className="space-y-2">
        {rows.map((row, i) => (
          <div key={i} className="rounded bg-white p-3 shadow">
            {row.userName} • {row.projectName} • {row.hours} hrs
          </div>
        ))}
      </div>
    </div>
  );
}

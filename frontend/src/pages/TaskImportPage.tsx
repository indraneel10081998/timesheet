import { useState } from 'react';
import { tasksApi } from '../api/services';

export function TaskImportPage() {
  const [projectId, setProjectId] = useState('');
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Task Import (Owner only)</h1>
      <input
        className="rounded border p-2"
        placeholder="Project ID"
        value={projectId}
        onChange={(e) => setProjectId(e.target.value)}
      />
      <input type="file" accept=".xlsx" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={async () => {
          if (!file || !projectId) return;
          const form = new FormData();
          form.append('file', file);
          await tasksApi.importExcel(Number(projectId), form);
          alert('Imported successfully');
        }}
      >
        Upload
      </button>
    </div>
  );
}

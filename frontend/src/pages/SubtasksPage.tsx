import { useState } from 'react';
import { subtasksApi } from '../api/services';

export function SubtasksPage() {
  const [taskId, setTaskId] = useState('');
  const [name, setName] = useState('');

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Subtasks</h1>
      <input className="rounded border p-2" placeholder="Task ID" value={taskId} onChange={(e) => setTaskId(e.target.value)} />
      <input className="rounded border p-2" placeholder="Subtask name" value={name} onChange={(e) => setName(e.target.value)} />
      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={() => subtasksApi.create({ taskId: Number(taskId), name })}
      >
        Create Subtask
      </button>
    </div>
  );
}

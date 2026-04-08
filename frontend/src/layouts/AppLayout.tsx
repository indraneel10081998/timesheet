import { Link, Outlet } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const links = [
  ['Dashboard', '/'],
  ['Clients', '/clients'],
  ['Projects', '/projects'],
  ['Task Import', '/task-import'],
  ['Subtasks', '/subtasks'],
  ['Timesheet', '/timesheet'],
  ['Reports', '/reports']
];

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      <aside className={`bg-slate-900 text-white p-3 transition-all ${collapsed ? 'w-16' : 'w-60'}`}>
        <button className="mb-4 rounded bg-slate-700 px-3 py-1" onClick={() => setCollapsed((v) => !v)}>
          {collapsed ? '>' : '<'}
        </button>
        <nav className="space-y-2">
          {links.map(([label, to]) => (
            <Link key={to} to={to} className="block rounded px-2 py-1 hover:bg-slate-700">
              {collapsed ? label.slice(0, 1) : label}
            </Link>
          ))}
        </nav>
        <button className="mt-6 rounded bg-red-600 px-3 py-1" onClick={logout}>
          Logout
        </button>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

import { DashboardShell } from '@/components/dashboard-shell';

const todayChecklist = [
  'Count produce cooler before lunch prep',
  'Log dry storage flour and oil levels',
  'Confirm evening delivery intake'
];

export default function StaffPage() {
  return (
    <DashboardShell title="Staff Dashboard" subtitle="Daily count workflow and shift-level inventory tasks.">
      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold text-slate-900">Today&apos;s Tasks</h2>
        <ul className="mt-3 space-y-2">
          {todayChecklist.map((task) => (
            <li key={task} className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
              {task}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="rounded-md bg-brand px-3 py-2 text-sm font-medium text-white hover:bg-brand-dark">Start Count</button>
          <button className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Report Waste</button>
          <button className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Request Restock</button>
        </div>
      </section>
    </DashboardShell>
  );
}

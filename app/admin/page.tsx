import { DashboardShell } from '@/components/dashboard-shell';

const lowStockItems = [
  { name: 'Tomatoes', current: 8.5, par: 12 },
  { name: 'Mozzarella', current: 5.25, par: 7 }
];

export default function AdminPage() {
  return (
    <DashboardShell title="Admin Dashboard" subtitle="Manage inventory rules, ordering, and user access.">
      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-700">Total SKUs</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">3</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-700">Low Stock</h2>
          <p className="mt-2 text-2xl font-bold text-amber-600">2</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-700">Pending Orders</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">1</p>
        </article>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold text-slate-900">Low Stock Alerts</h2>
        <ul className="mt-3 space-y-2">
          {lowStockItems.map((item) => (
            <li key={item.name} className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-sm">
              <span>{item.name}</span>
              <span className="font-medium text-amber-700">
                {item.current} / {item.par}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </DashboardShell>
  );
}

import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Restaurant Inventory App</h1>
      <p className="max-w-2xl text-slate-600">
        Manage stock levels, purchase orders, and shift-based counting from a unified dashboard for admins and staff.
      </p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">
          Get started
        </Link>
      </div>
    </section>
  );
}

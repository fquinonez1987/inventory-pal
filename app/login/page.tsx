import Link from 'next/link';

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Use seeded demo credentials to explore role-based views.</p>
      <form className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="admin@inventorypal.app"
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-brand focus:ring"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none ring-brand focus:ring"
          />
        </div>
        <button type="submit" className="w-full rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark">
          Sign in
        </button>
      </form>

      <div className="mt-6 rounded-md bg-slate-50 p-3 text-sm text-slate-600">
        <p>Quick links for scaffolded dashboards:</p>
        <div className="mt-2 flex gap-3">
          <Link href="/admin" className="text-brand-dark hover:underline">
            Admin dashboard
          </Link>
          <Link href="/staff" className="text-brand-dark hover:underline">
            Staff dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Inventory Pal',
  description: 'Restaurant inventory operations app'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold text-brand-dark">
              Inventory Pal
            </Link>
            <div className="flex items-center gap-4 text-sm text-slate-600">
              <Link href="/login" className="hover:text-brand-dark">
                Login
              </Link>
              <Link href="/admin" className="hover:text-brand-dark">
                Admin
              </Link>
              <Link href="/staff" className="hover:text-brand-dark">
                Staff
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}

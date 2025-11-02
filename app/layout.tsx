import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Beauty Salon AI Dashboard',
  description: 'Owner dashboard with realtime metrics, conversations, alerts',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen grid grid-cols-[240px_1fr]">
          <aside className="hidden md:block border-r border-neutral-800 p-4 sticky top-0 h-screen">
            <div className="text-lg font-semibold mb-6">Beauty Salon AI</div>
            <nav className="space-y-2 text-sm">
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/">Dashboard</Link>
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/conversations">Conversations</Link>
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/alerts">Alerts</Link>
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/bookings">Bookings</Link>
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/settings">Settings</Link>
              <Link className="block px-3 py-2 rounded hover:bg-neutral-900" href="/login">Login</Link>
            </nav>
          </aside>
          <main className="p-4 md:p-6 space-y-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

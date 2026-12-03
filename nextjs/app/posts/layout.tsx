import Navbar from '@/components/Navbar';
import { apiFetch, assertOk } from '@/lib/api';
import type { User } from '@/lib/types';

// Kasih tahu Next.js 16 kalo route di dalam /posts emang dinamis (ngecek sesi & fetch real-time)
export const instant = false;

export default async function PostsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Sekalian validasi token tiap kali user akses halaman di dalam /posts
  const res = await apiFetch<{ data: { user: User } }>('/me');
  assertOk(res);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar user={res.data.data.user} />
      <main className="mx-auto max-w-3xl p-4">{children}</main>
    </div>
  );
}
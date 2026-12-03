import Link from 'next/link';
import { logout } from '@/app/actions/auth';
import type { User } from '@/lib/types';

export default function Navbar({ user }: { user: User }) {
  return (
    <header className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <Link href="/posts" className="btn btn-ghost text-xl font-bold">
          BekalKampus
        </Link>
      </div>

      <div className="navbar-end gap-3">
        <span className="hidden sm:inline text-sm">{user.name}</span>
        <form action={logout}>
          <button type="submit" className="btn btn-sm btn-outline">
            Keluar
          </button>
        </form>
      </div>
    </header>
  );
}
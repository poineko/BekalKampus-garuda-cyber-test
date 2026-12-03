import { redirect } from 'next/navigation';
import { clearToken } from '@/lib/session';

export async function GET() {
  // Hapus cookie token yg udah nggak valid, baru lempar ke /login
  await clearToken();
  redirect('/login');
}
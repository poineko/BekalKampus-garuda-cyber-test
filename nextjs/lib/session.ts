import 'server-only';
import { cookies } from 'next/headers';

// Nama cookie untuk menyimpan token Sanctum
export const TOKEN_COOKIE = 'token';

// Durasi masa berlaku cookie: 7 hari dalam detik
const SEVEN_DAYS_IN_SECONDS = 60 * 60 * 24 * 7;

// Ambil nilai token dari cookie request saat ini
export async function getToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

// Simpan token ke dalam cookie httpOnly
export async function setToken(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SEVEN_DAYS_IN_SECONDS,
  });
}

// Hapus cookie token saat pengguna logout atau sesi tidak valid
export async function clearToken(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
}
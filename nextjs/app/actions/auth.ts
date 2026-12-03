'use server';

import { redirect } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { setToken, clearToken } from '@/lib/session';
import type { User } from '@/lib/types';

// Tipe state yg dibalikin ke form login sama register
export type FormState =
  | {
      message?: string;
      errors?: Record<string, string[]>;
      values?: {
        name?: string;
        email?: string;
      };
    }
  | undefined;

// Tipe respons sukses pas hit /login atau /register di Laravel
interface AuthSuccessResponse {
  message: string;
  data: {
    user: User;
    token: string;
  };
}

// Server Action buat login
export async function login(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const email = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  const res = await apiFetch<AuthSuccessResponse>('/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });

  // Kalo gagal, balikin pesan error + nilai emailnya biar input nggak ke-reset
  if (!res.ok) {
    return {
      message: res.message,
      errors: res.errors,
      values: { email },
    };
  }

  // Simpan token ke cookie httpOnly, terus lempar ke halaman posts
  await setToken(res.data.data.token);
  redirect('/posts');
}

// Server Action buat register akun baru
export async function register(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get('name') ?? '');
  const email = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');

  const res = await apiFetch<AuthSuccessResponse>('/register', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  });

  // Kalo gagal, balikin error validasi sama nilai name & email yg tadi diisi
  if (!res.ok) {
    return {
      message: res.message,
      errors: res.errors,
      values: { name, email },
    };
  }

  // Simpan token ke cookie httpOnly, terus lempar ke halaman posts
  await setToken(res.data.data.token);
  redirect('/posts');
}

// Server Action buat logout
export async function logout(): Promise<void> {
  // Hapus token di sisi Laravel (cuekin aja hasilnya kalo tokennya udah expired)
  await apiFetch('/logout', { method: 'POST' });

  // Cookie di browser wajib dihapus terus balikin ke halaman login
  await clearToken();
  redirect('/login');
}
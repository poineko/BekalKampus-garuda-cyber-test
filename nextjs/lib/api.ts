import 'server-only';
import { redirect, notFound } from 'next/navigation';
import { getToken } from './session';
import type { ApiResult } from './types';

interface ApiFetchOptions {
  method?: string;
  body?: unknown;
  auth?: boolean;
}

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {}
): Promise<ApiResult<T>> {
  const { method = 'GET', body, auth = true } = options;

  const baseUrl =
    process.env.API_INTERNAL_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    'http://127.0.0.1:8000/api';
    
  const url = `${baseUrl}${path}`;

  // Siapkan header dasar
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  // Sisipkan Bearer token otomatis kalo auth aktif & cookie ada
  if (auth) {
    const token = await getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: 'no-store', // Biar data selalu fresh & nggak ke-cache Next.js
    });

    // Parse JSON aman biar nggak crash kalo body kosong
    const json = await res.json().catch(() => null);

    if (res.ok) {
      return {
        ok: true,
        status: res.status,
        data: json as T,
      };
    }

    return {
      ok: false,
      status: res.status,
      message: json?.message ?? 'Terjadi kesalahan.',
      errors: json?.errors,
    };
  } catch {
    // Tangani kalo jaringan gagal atau server Laravel lagi mati
    return {
      ok: false,
      status: 503,
      message: 'Tidak dapat terhubung ke server.',
    };
  }
}

// Helper buat ngecek hasil apiFetch sekaligus bantu TypeScript narrowing tipe datanya
export function assertOk<T>(
  res: ApiResult<T>
): asserts res is Extract<ApiResult<T>, { ok: true }> {
  if (!res.ok) {
    if (res.status === 401) {
      redirect('/session-expired');
    }
    if (res.status === 404) {
      notFound();
    }
    throw new Error(res.message);
  }
}
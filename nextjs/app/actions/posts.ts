'use server';

import { redirect, notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { apiFetch } from '@/lib/api';
import type { Post } from '@/lib/types';

// Tipe state yg dibalikin ke PostForm pas gagal validasi atau error lain
export type PostFormState =
  | {
      message?: string;
      errors?: Record<string, string[]>;
      values?: {
        title?: string;
        content?: string;
      };
    }
  | undefined;

// Helper internal buat nangani 401 (sesi habis) dan 404 (data nggak ketemu)
function handleCommonErrors(status: number): void {
  if (status === 401) {
    redirect('/session-expired');
  }
  if (status === 404) {
    notFound();
  }
}

// Server Action buat bikin post baru
export async function createPost(
  prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const title = String(formData.get('title') ?? '');
  const content = String(formData.get('content') ?? '');

  const res = await apiFetch<{ message: string; data: Post }>('/posts', {
    method: 'POST',
    body: { title, content },
  });

  if (!res.ok) {
    handleCommonErrors(res.status);
    return {
      message: res.message,
      errors: res.errors,
      values: { title, content },
    };
  }

  revalidatePath('/posts');
  redirect(`/posts/${res.data.data.id}`);
}

// Server Action buat update post yg udah ada
export async function updatePost(
  id: number,
  prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const title = String(formData.get('title') ?? '');
  const content = String(formData.get('content') ?? '');

  const res = await apiFetch<{ message: string; data: Post }>(`/posts/${id}`, {
    method: 'PUT',
    body: { title, content },
  });

  if (!res.ok) {
    handleCommonErrors(res.status);
    // Kalo 403 atau 422, balikin pesan & errornya ke form
    return {
      message: res.message,
      errors: res.errors,
      values: { title, content },
    };
  }

  revalidatePath('/posts');
  revalidatePath(`/posts/${id}`);
  redirect(`/posts/${id}`);
}

// Server Action buat hapus post
export async function deletePost(id: number): Promise<void> {
  const res = await apiFetch(`/posts/${id}`, {
    method: 'DELETE',
  });

  // Kalo post udah nggak ada (404), anggap aja udah kehapus dan lanjut redirect
  if (!res.ok && res.status !== 404) {
    handleCommonErrors(res.status);
    // Lempar error (misal 403) biar ketangkep sama error.tsx
    throw new Error(res.message);
  }

  revalidatePath('/posts');
  redirect('/posts');
}
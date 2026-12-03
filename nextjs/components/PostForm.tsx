'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import type { PostFormState } from '@/app/actions/posts';

export default function PostForm({
  action,
  initial,
  cancelHref = '/posts',
  submitLabel = 'Simpan',
}: {
  action: (
    prevState: PostFormState,
    formData: FormData,
  ) => Promise<PostFormState>;
  initial?: {
    title: string;
    content: string;
  };
  cancelHref?: string;
  submitLabel?: string;
}) {
  const [state, formAction, isPending] = useActionState(action, undefined);

  const rawContent = initial?.content ?? '';

  // Pisahkan URL dari initial.content jika sedang dalam mode Edit
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const matchedUrls = rawContent.match(urlRegex) ?? [];
  const extractedUrl = matchedUrls[0] ?? '';
  const cleanedInitialContent = rawContent
    .replace(urlRegex, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const [title, setTitle] = useState(initial?.title ?? '');
  const [content, setContent] = useState(cleanedInitialContent);
  const [linkUrl, setLinkUrl] = useState(extractedUrl);

  // Gabungkan content + linkUrl hanya jika content tidak kosong (menjaga validasi 422)
  const combinedContent =
    content.trim() && linkUrl.trim()
      ? `${content.trim()}\n\n${linkUrl.trim()}`
      : content;

  return (
    <form action={formAction} className="space-y-4">
      {state?.message && (
        <div role="alert" className="alert alert-error text-sm">
          <span>{state.message}</span>
        </div>
      )}

      {/* Field hidden yang dikirim ke Server Action (skema API tetap title & content) */}
      <input type="hidden" name="content" value={combinedContent} />

      <div className="form-control">
        <label htmlFor="title" className="label">
          <span className="label-text font-medium">Judul</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tulis judul post..."
          className={`input input-bordered w-full ${
            state?.errors?.title ? 'input-error' : ''
          }`}
          required
        />
        {state?.errors?.title?.[0] && (
          <p className="text-error text-xs mt-1">{state.errors.title[0]}</p>
        )}
      </div>

      <div className="form-control">
        <label htmlFor="content-display" className="label">
          <span className="label-text font-medium">Isi</span>
        </label>
        <textarea
          id="content-display"
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Tulis isi post di sini..."
          className={`textarea textarea-bordered w-full ${
            state?.errors?.content ? 'textarea-error' : ''
          }`}
          required
        />
        {state?.errors?.content?.[0] && (
          <p className="text-error text-xs mt-1">{state.errors.content[0]}</p>
        )}
      </div>

      <div className="form-control">
        <label htmlFor="link-url" className="label">
          <span className="label-text font-medium">
            Tautan Info Lebih Lanjut{' '}
            <span className="text-xs font-normal opacity-60">(Opsional)</span>
          </span>
        </label>
        <input
          id="link-url"
          type="url"
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
          placeholder="https://contoh-portal-beasiswa.ac.id"
          className="input input-bordered w-full"
        />
        <p className="text-xs opacity-60 mt-1">
          Jika diisi, tombol &ldquo;Info Lebih Lanjut&rdquo; akan muncul otomatis di halaman detail.
        </p>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Link href={cancelHref} className="btn btn-ghost">
          Batal
        </Link>
        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? 'Menyimpan...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
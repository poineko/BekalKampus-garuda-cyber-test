import { redirect } from 'next/navigation';
import PostForm from '@/components/PostForm';
import { updatePost } from '@/app/actions/posts';
import { apiFetch, assertOk } from '@/lib/api';
import type { Post } from '@/lib/types';

export const instant = false;

export const metadata = {
  title: 'Edit Post',
};

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await apiFetch<{ data: Post }>(`/posts/${id}`);
  assertOk(res);

  const post = res.data.data;

  // Kalau bukan pemilik post, langsung balikin ke halaman detailnya
  if (!post.is_owner) {
    redirect(`/posts/${id}`);
  }

  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <h1 className="card-title text-2xl mb-2">Edit Post</h1>
        <PostForm
          action={updatePost.bind(null, post.id)}
          initial={{ title: post.title, content: post.content }}
          submitLabel="Simpan Perubahan"
          cancelHref={`/posts/${post.id}`}
        />
      </div>
    </div>
  );
}
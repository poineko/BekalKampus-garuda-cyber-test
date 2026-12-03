import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';
import LinkifiedText from '@/components/LinkifiedText';
import { deletePost } from '@/app/actions/posts';
import { apiFetch, assertOk } from '@/lib/api';
import { formatDate } from '@/lib/format';
import type { Post } from '@/lib/types';

export const instant = false;

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await apiFetch<{ data: Post }>(`/posts/${id}`);
  assertOk(res);

  const post = res.data.data;

  return (
    <article className="card bg-base-100 shadow">
      <div className="card-body">
        <Link href="/posts" className="btn btn-ghost btn-sm self-start">
          ← Kembali
        </Link>

        <h1 className="text-3xl font-bold mt-2">{post.title}</h1>

        <p className="text-sm opacity-70">
          {post.author.name} · {formatDate(post.created_at)}
          {post.updated_at !== post.created_at &&
            ` (diubah ${formatDate(post.updated_at)})`}
        </p>

        <div className="divider" />

        <LinkifiedText text={post.content} className="whitespace-pre-wrap" />

        {post.is_owner && (
          <div className="card-actions justify-end mt-6">
            <Link
              href={`/posts/${post.id}/edit`}
              className="btn btn-outline btn-sm"
            >
              Edit
            </Link>
            <DeleteButton action={deletePost.bind(null, post.id)} />
          </div>
        )}
      </div>
    </article>
  );
}
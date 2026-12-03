import Link from 'next/link';
import { formatDate } from '@/lib/format';
import type { Post } from '@/lib/types';

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="card bg-base-100 shadow">
      <div className="card-body">
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title">
            <Link href={`/posts/${post.id}`} className="link link-hover">
              {post.title}
            </Link>
          </h2>

          {post.is_owner && (
            <span className="badge badge-primary badge-sm shrink-0">
              Post Anda
            </span>
          )}
        </div>

        <p className="line-clamp-3 whitespace-pre-line">{post.content}</p>

        <div className="card-actions justify-between items-center text-sm opacity-70 mt-2">
          <span>{post.author.name}</span>
          <span>{formatDate(post.created_at)}</span>
        </div>
      </div>
    </article>
  );
}
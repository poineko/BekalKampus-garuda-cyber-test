import Link from 'next/link';
import { redirect } from 'next/navigation';
import Pagination from '@/components/Pagination';
import PostCard from '@/components/PostCard';
import { apiFetch, assertOk } from '@/lib/api';
import type { Paginated, Post } from '@/lib/types';

export const metadata = {
  title: 'Semua Post',
};

export const instant = false;

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  // Ambil query ?page dan pastiin nilainya minimal 1 (kalo ?page=abc otomatis jadi 1)
  const rawPage = (await searchParams).page;
  const page = Math.max(1, parseInt(rawPage ?? '1', 10) || 1);

  const res = await apiFetch<Paginated<Post>>(`/posts?page=${page}`);
  assertOk(res);

  const { data: posts, meta } = res.data;

  // Kalo user buka halaman kelewat batas (misal ?page=999), lempar ke halaman terakhir
  if (posts.length === 0 && page > 1) {
    redirect(`/posts?page=${Math.max(1, meta.last_page)}`);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Semua Post</h1>
        <Link href="/posts/new" className="btn btn-primary">
          + Buat Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="alert">Belum ada post.</div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <div className="flex flex-col items-center gap-2 mt-6">
        <Pagination current={meta.current_page} last={meta.last_page} />
        <p className="text-xs opacity-70">{meta.total} post</p>
      </div>
    </div>
  );
}
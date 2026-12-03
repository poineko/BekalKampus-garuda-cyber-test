import Link from 'next/link';

export default function PostNotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div role="alert" className="alert alert-warning">
        <span>Post tidak ditemukan.</span>
      </div>
      <Link href="/posts" className="btn">
        ← Kembali ke Semua Post
      </Link>
    </div>
  );
}
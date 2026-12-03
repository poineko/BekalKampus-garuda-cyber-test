import Link from 'next/link';

interface PaginationProps {
  current: number;
  last: number;
}

export default function Pagination({ current, last }: PaginationProps) {
  // Kalau cuma 1 halaman, nggak usah tampilin navigasi halaman
  if (last <= 1) return null;

  return (
    <div className="join">
      {current === 1 ? (
        <button className="btn join-item" disabled>
          «
        </button>
      ) : (
        <Link href={`/posts?page=${current - 1}`} className="btn join-item">
          «
        </Link>
      )}

      <button className="btn join-item pointer-events-none">
        Halaman {current} dari {last}
      </button>

      {current === last ? (
        <button className="btn join-item" disabled>
          »
        </button>
      ) : (
        <Link href={`/posts?page=${current + 1}`} className="btn join-item">
          »
        </Link>
      )}
    </div>
  );
}
'use client';

export default function PostsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div role="alert" className="alert alert-error">
        <span>Terjadi kesalahan.</span>
      </div>
      <button type="button" className="btn" onClick={reset}>
        Coba lagi
      </button>
    </div>
  );
}
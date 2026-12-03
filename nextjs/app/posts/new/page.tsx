import PostForm from '@/components/PostForm';
import { createPost } from '@/app/actions/posts';

export const metadata = {
  title: 'Buat Post Baru',
};

export default function NewPostPage() {
  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <h1 className="card-title text-2xl mb-2">Buat Post Baru</h1>
        <PostForm
          action={createPost}
          submitLabel="Simpan"
          cancelHref="/posts"
        />
      </div>
    </div>
  );
}
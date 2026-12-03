import { redirect } from 'next/navigation';

export default function HomePage() {
  // Lempar langsung ke /posts (nanti proxy yg belokin ke /login kalo belum ada token)
  redirect('/posts');
}
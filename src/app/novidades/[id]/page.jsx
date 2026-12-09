import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/lib/posts';
import '../novidades.css';

export default async function NovidadePage({ params }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post || !post.published) notFound();

  return (
    <div className="novidades-page">
      <div className="novidades-container">
        <Link href="/novidades" className="novidades-back">← Todas as novidades</Link>
        <h1>{post.title}</h1>
        <div className="novidade-body">
          {post.body.split('\n').map((paragraph, index) => (
            paragraph.trim() ? <p key={index}>{paragraph}</p> : null
          ))}
        </div>
      </div>
    </div>
  );
}

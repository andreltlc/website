import Link from 'next/link';
import { listPublishedPosts } from '@/lib/posts';
import './novidades.css';

export const dynamic = 'force-dynamic';

export default async function NovidadesPage() {
  const posts = await listPublishedPosts();

  return (
    <div className="novidades-page">
      <div className="novidades-container">
        <Link href="/" className="novidades-back">← Voltar</Link>
        <h1>Novidades</h1>
        {posts.length === 0 ? (
          <p>Nenhuma novidade publicada ainda.</p>
        ) : (
          <div className="novidades-list">
            {posts.map((post) => (
              <Link key={post.id} href={`/novidades/${post.id}`} className="novidades-item">
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// app/components/NewsSection.jsx
import Link from 'next/link';
import './NewsSection.css';

export default function NewsSection({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section id="novidades" className="news-section">
      <h2>Novidades</h2>
      <div className="news-grid">
        {posts.slice(0, 3).map((post) => (
          <Link key={post.id} href={`/novidades/${post.id}`} className="news-card">
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <span className="news-read-more">Ler mais →</span>
          </Link>
        ))}
      </div>
      {posts.length > 3 && (
        <Link href="/novidades" className="news-view-all">
          Ver todas as novidades
        </Link>
      )}
    </section>
  );
}

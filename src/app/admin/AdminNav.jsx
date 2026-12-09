'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const LINKS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/conteudo', label: 'Conteúdo do site' },
  { href: '/admin/posts', label: 'Novidades' },
  { href: '/admin/leads', label: 'Leads' },
  { href: '/admin/tasks', label: 'Tarefas' },
];

export default function AdminNav({ userEmail }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/session/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <header className="admin-header">
      <div>
        <h1>Painel</h1>
        <p>{userEmail}</p>
      </div>
      <nav className="admin-nav">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? 'admin-nav-link active' : 'admin-nav-link'}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button className="admin-logout" onClick={handleLogout}>Sair</button>
    </header>
  );
}

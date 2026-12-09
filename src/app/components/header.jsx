'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './header.css';

export default function Header({ projectsVisible, newsVisible }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="main-header">
      <div className="logo">
        <Link href="/" onClick={closeMenu}>
          <Image
            src="/logo-ac-mark.jpg"
            alt="Logo AC Serviços de TI"
            width={52}
            height={52}
            className="logo-image"
          />
        </Link>
      </div>
      <button
        type="button"
        className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
        aria-label="Abrir menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={menuOpen ? 'open' : ''}>
        <ul>
          <li><a href="#inicio" onClick={closeMenu}>Início</a></li>
          <li><a href="#sobre" onClick={closeMenu}>Sobre</a></li>
          {projectsVisible && <li><a href="#projetos" onClick={closeMenu}>Projetos</a></li>}
          <li><a href="#servicos" onClick={closeMenu}>Serviços</a></li>
          {newsVisible && <li><a href="#novidades" onClick={closeMenu}>Novidades</a></li>}
          <li><a href="#contato" onClick={closeMenu}>Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import './header.css';
export default function Header({ projectsVisible, newsVisible }) {
  return (
    <header className="main-header">
      <div className="logo">
        <Link href="/">
          <Image
            src="/logo-ac-mark.jpg"
            alt="Logo AC Serviços de TI"
            width={52}
            height={52}
            className="logo-image"
          />
        </Link>
      </div>
      <nav>
        <ul>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          {projectsVisible && <li><a href="#projetos">Projetos</a></li>}
          <li><a href="#servicos">Serviços</a></li>
          {newsVisible && <li><a href="#novidades">Novidades</a></li>}
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  );
}
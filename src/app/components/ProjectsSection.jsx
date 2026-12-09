// app/components/ProjectsSection.jsx
import './ProjectsSection.css';

export default function ProjectsSection() {
  return (
    <section id="projetos" className="projects-section">
      <h2>Meus Projetos</h2>
      <div className="projects-grid">
        {/* Card de Projeto 1 */}
        <div className="project-card">
          <div className="project-image-placeholder"></div>
          <h3>Gerenciamento de Máquinas</h3>
          <p>Plataforma interna para gerenciar computadores e máquinas da empresa, centralizando controle e acompanhamento dos equipamentos.</p>
          <div className="project-links">
            <span className="project-link-pending">Link em breve</span>
          </div>
        </div>

        {/* Card de Projeto 2 */}
        <div className="project-card">
          <div className="project-image-placeholder"></div>
          <h3>Agenda para Advogados</h3>
          <p>Sistema de agendamento voltado a escritórios de advocacia, organizando compromissos e prazos de forma simples.</p>
          <div className="project-links">
            <span className="project-link-pending">Link em breve</span>
          </div>
        </div>

        {/* Card de Projeto 3 */}
        <div className="project-card">
          <div className="project-image-placeholder"></div>
          <h3>Plataforma de Videoaulas</h3>
          <p>Plataforma de streaming de videoaulas, permitindo hospedar e assistir conteúdos em vídeo de forma organizada.</p>
          <div className="project-links">
            <span className="project-link-pending">Link em breve</span>
          </div>
        </div>
      </div>
    </section>
  );
}
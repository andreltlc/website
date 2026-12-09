// app/components/ProjectsSection.jsx
import './ProjectsSection.css';

export default function ProjectsSection({ projects }) {
  return (
    <section id="projetos" className="projects-section">
      <h2>Meus Projetos</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            {project.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.imageUrl} alt={project.title} className="project-image" />
            ) : (
              <div className="project-image-placeholder"></div>
            )}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-links">
              {project.githubUrl && <a href={project.githubUrl}>Ver no GitHub</a>}
              {project.siteUrl && <a href={project.siteUrl}>Ver Site</a>}
              {!project.githubUrl && !project.siteUrl && (
                <span className="project-link-pending">Link em breve</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

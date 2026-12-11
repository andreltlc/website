// app/components/ProjectsSection.jsx
'use client';

import { useRef } from 'react';
import './ProjectsSection.css';

export default function ProjectsSection({ projects }) {
  const trackRef = useRef(null);
  const isCarousel = projects.length > 3;

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.project-card');
    const amount = (card?.offsetWidth || 320) + 32;
    track.scrollBy({ left: direction * amount, behavior: 'smooth' });
  }

  return (
    <section id="projetos" className="projects-section">
      <h2>Meus Projetos</h2>
      <div className={isCarousel ? 'projects-carousel-wrapper' : undefined}>
        {isCarousel && (
          <button
            type="button"
            className="projects-carousel-arrow projects-carousel-arrow-prev"
            onClick={() => scrollByCard(-1)}
            aria-label="Projeto anterior"
          >
            ‹
          </button>
        )}
        <div ref={trackRef} className={isCarousel ? 'projects-carousel' : 'projects-grid'}>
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
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Ver no GitHub</a>}
                {project.siteUrl && <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">Ver Site</a>}
                {!project.githubUrl && !project.siteUrl && project.linkNote && (
                  <span className="project-link-pending">{project.linkNote}</span>
                )}
              </div>
            </div>
          ))}
        </div>
        {isCarousel && (
          <button
            type="button"
            className="projects-carousel-arrow projects-carousel-arrow-next"
            onClick={() => scrollByCard(1)}
            aria-label="Próximo projeto"
          >
            ›
          </button>
        )}
      </div>
    </section>
  );
}

// app/components/AboutSection.jsx
import './AboutSection.css';

export default function AboutSection({ about }) {
  return (
    <section id="sobre" className="about-section">
      <div className="about-image-container">
        <div className="about-image-placeholder">
          {/* Aqui entrará uma foto sua mais casual */}
        </div>
      </div>
      <div className="about-text-container">
        <h2>Sobre Mim</h2>
        <p>{about.paragraph1}</p>
        <p>{about.paragraph2}</p>
      </div>
    </section>
  );
}

// app/components/AboutSection.jsx
import './AboutSection.css';
import { FaUser } from 'react-icons/fa';

export default function AboutSection({ about }) {
  return (
    <section id="sobre" className="about-section">
      <div className="about-image-container">
        {about.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={about.photoUrl} alt="Foto de perfil" className="about-image" />
        ) : (
          <div className="about-image-placeholder">
            <FaUser className="about-image-placeholder-icon" />
          </div>
        )}
      </div>
      <div className="about-text-container">
        <h2>Sobre Mim</h2>
        <p>{about.paragraph1}</p>
        <p>{about.paragraph2}</p>
      </div>
    </section>
  );
}

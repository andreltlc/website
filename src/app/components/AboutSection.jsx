// app/components/AboutSection.jsx
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="sobre" className="about-section">
      <div className="about-image-container">
        <div className="about-image-placeholder">
          {/* Aqui entrará uma foto sua mais casual */}
        </div>
      </div>
      <div className="about-text-container">
        <h2>Sobre Mim</h2>
        <p>
          Olá! Sou um desenvolvedor recém-formado em Ciências da Computação, fascinado por transformar problemas complexos em soluções digitais elegantes e eficientes. Minha jornada na tecnologia é movida pela curiosidade e pelo desejo de aprender constantemente.
        </p>
        <p>
          Fora do código, sou apaixonado por velocidade: grande fã de carros e de Fórmula 1. Também curto música eletrônica (entre outros gêneros) para manter o foco durante o desenvolvimento. Essa mesma busca por performance e precisão é o que trago para o trabalho — gosto de otimizar processos e entregar soluções rápidas e eficientes.
        </p>
      </div>
    </section>
  );
}
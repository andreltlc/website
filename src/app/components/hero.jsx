// app/components/Hero.jsx
import './hero.css';

export default function Hero({ hero }) {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-text">
        {hero.name && <p className="hero-name">{hero.name}</p>}
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>
        <div className="hero-buttons">
          <a href={hero.ctaHref || '#servicos'} className="hero-cta-button">
            {hero.ctaLabel}
          </a>
          {hero.secondaryCtaLabel && (
            <a href={hero.secondaryCtaHref || '#contato'} className="hero-cta-button hero-cta-secondary">
              {hero.secondaryCtaLabel}
            </a>
          )}
        </div>
      </div>
      <div className="hero-image">
        <svg viewBox="0 0 560 420" role="img" aria-label="Ilustração de um editor de código" className="hero-illustration">
          <circle cx="430" cy="110" r="160" fill="#01BD57" opacity="0.12" />
          <circle cx="90" cy="340" r="110" fill="#01BD57" opacity="0.10" />

          <rect x="40" y="40" width="480" height="340" rx="18" fill="#0A4227" />
          <rect x="40" y="40" width="480" height="48" rx="18" fill="#073420" />
          <rect x="40" y="70" width="480" height="18" fill="#073420" />
          <circle cx="68" cy="64" r="7" fill="#01BD57" />
          <circle cx="92" cy="64" r="7" fill="#D9F5E5" opacity="0.6" />
          <circle cx="116" cy="64" r="7" fill="#D9F5E5" opacity="0.3" />

          <rect x="72" y="124" width="140" height="14" rx="7" fill="#01BD57" />
          <rect x="72" y="156" width="220" height="14" rx="7" fill="#D9F5E5" />
          <rect x="104" y="188" width="180" height="14" rx="7" fill="#D9F5E5" opacity="0.7" />
          <rect x="104" y="220" width="260" height="14" rx="7" fill="#D9F5E5" opacity="0.7" />
          <rect x="72" y="252" width="90" height="14" rx="7" fill="#01BD57" />
          <rect x="72" y="284" width="310" height="14" rx="7" fill="#D9F5E5" opacity="0.5" />
          <rect x="104" y="316" width="150" height="14" rx="7" fill="#D9F5E5" opacity="0.5" />

          <rect x="382" y="124" width="92" height="206" rx="10" fill="#052F1D" />
          <rect x="398" y="144" width="60" height="10" rx="5" fill="#01BD57" />
          <rect x="398" y="166" width="44" height="10" rx="5" fill="#D9F5E5" opacity="0.6" />
          <rect x="398" y="188" width="52" height="10" rx="5" fill="#D9F5E5" opacity="0.6" />
          <rect x="398" y="226" width="60" height="60" rx="8" fill="#0A4227" />
          <path d="M414 256 l10 10 20 -24" stroke="#01BD57" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}

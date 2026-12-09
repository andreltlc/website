// app/components/ServicesSection.jsx
import './ServicesSection.css';
import { FaCode, FaServer } from 'react-icons/fa';
import { MdOutlineSupportAgent } from 'react-icons/md';

const ICONS = {
  code: FaCode,
  server: FaServer,
  support: MdOutlineSupportAgent,
};

export default function ServicesSection({ services }) {
  return (
    <section id="servicos" className="services-section">
      <h2>O que eu faço</h2>
      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = ICONS[service.icon] || FaCode;
          return (
            <div className="service-card" key={index}>
              <Icon className="service-icon" />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// app/components/ContactSection.jsx
import './ContactSection.css';
import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

function toWhatsappHref(raw) {
  const digits = raw.replace(/\D/g, '');
  return `https://wa.me/${digits}`;
}

export default function ContactSection({ contact }) {
  const links = [
    contact.email && {
      key: 'email',
      href: `mailto:${contact.email}`,
      label: contact.email,
      Icon: FaEnvelope,
    },
    contact.whatsapp && {
      key: 'whatsapp',
      href: toWhatsappHref(contact.whatsapp),
      label: 'WhatsApp',
      Icon: FaWhatsapp,
    },
    contact.linkedin && {
      key: 'linkedin',
      href: contact.linkedin,
      label: 'LinkedIn',
      Icon: FaLinkedin,
    },
    contact.github && {
      key: 'github',
      href: contact.github,
      label: 'GitHub',
      Icon: FaGithub,
    },
  ].filter(Boolean);

  return (
    <section id="contato" className="contact-section">
      <h2>Vamos conversar?</h2>
      <p>Entre em contato pelo canal que preferir.</p>
      {links.length > 0 ? (
        <div className="contact-links">
          {links.map(({ key, href, label, Icon }) => (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="contact-link">
              <Icon className="contact-icon" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      ) : (
        <p className="contact-pending">Informações de contato em breve.</p>
      )}
    </section>
  );
}

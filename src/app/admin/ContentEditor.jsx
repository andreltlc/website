'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

function Field({ label, value, onChange, textarea }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {textarea ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

export default function ContentEditor({ initialContent, userEmail }) {
  const router = useRouter();
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  function updateHero(field, value) {
    setContent((prev) => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  }

  function updateAbout(field, value) {
    setContent((prev) => ({ ...prev, about: { ...prev.about, [field]: value } }));
  }

  function updateContact(field, value) {
    setContent((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  }

  function updateService(index, field, value) {
    setContent((prev) => {
      const services = [...prev.services];
      services[index] = { ...services[index], [field]: value };
      return { ...prev, services };
    });
  }

  function updateProject(index, field, value) {
    setContent((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], [field]: value };
      return { ...prev, projects };
    });
  }

  async function handleSave() {
    setSaving(true);
    setStatus('');
    try {
      const response = await fetch('/api/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      if (!response.ok) throw new Error('Falha ao salvar.');
      setStatus('Conteúdo salvo com sucesso.');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/session/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="admin-content">
      <header className="admin-header">
        <div>
          <h1>Painel de conteúdo</h1>
          <p>{userEmail}</p>
        </div>
        <button className="admin-logout" onClick={handleLogout}>Sair</button>
      </header>

      <section className="admin-section">
        <h2>Hero</h2>
        <Field label="Título" value={content.hero.title} onChange={(v) => updateHero('title', v)} textarea />
        <Field label="Descrição" value={content.hero.description} onChange={(v) => updateHero('description', v)} textarea />
        <Field label="Texto do botão" value={content.hero.ctaLabel} onChange={(v) => updateHero('ctaLabel', v)} />
      </section>

      <section className="admin-section">
        <h2>Sobre Mim</h2>
        <Field label="Parágrafo 1" value={content.about.paragraph1} onChange={(v) => updateAbout('paragraph1', v)} textarea />
        <Field label="Parágrafo 2" value={content.about.paragraph2} onChange={(v) => updateAbout('paragraph2', v)} textarea />
      </section>

      <section className="admin-section">
        <h2>Serviços</h2>
        {content.services.map((service, index) => (
          <div className="admin-subcard" key={index}>
            <Field label="Título" value={service.title} onChange={(v) => updateService(index, 'title', v)} />
            <Field label="Descrição" value={service.description} onChange={(v) => updateService(index, 'description', v)} textarea />
          </div>
        ))}
      </section>

      <section className="admin-section">
        <h2>Projetos</h2>
        <label className="admin-checkbox">
          <input
            type="checkbox"
            checked={content.projectsVisible}
            onChange={(event) => setContent((prev) => ({ ...prev, projectsVisible: event.target.checked }))}
          />
          Mostrar seção de Projetos no site
        </label>
        {content.projects.map((project, index) => (
          <div className="admin-subcard" key={index}>
            <Field label="Nome" value={project.title} onChange={(v) => updateProject(index, 'title', v)} />
            <Field label="Descrição" value={project.description} onChange={(v) => updateProject(index, 'description', v)} textarea />
            <Field label="Link GitHub" value={project.githubUrl} onChange={(v) => updateProject(index, 'githubUrl', v)} />
            <Field label="Link do site" value={project.siteUrl} onChange={(v) => updateProject(index, 'siteUrl', v)} />
          </div>
        ))}
      </section>

      <section className="admin-section">
        <h2>Contato</h2>
        <Field label="E-mail" value={content.contact.email} onChange={(v) => updateContact('email', v)} />
        <Field label="LinkedIn" value={content.contact.linkedin} onChange={(v) => updateContact('linkedin', v)} />
        <Field label="GitHub" value={content.contact.github} onChange={(v) => updateContact('github', v)} />
        <Field label="WhatsApp" value={content.contact.whatsapp} onChange={(v) => updateContact('whatsapp', v)} />
      </section>

      <div className="admin-footer">
        {status && <span className="admin-status">{status}</span>}
        <button className="admin-save" onClick={handleSave} disabled={saving}>
          {saving ? 'Salvando...' : 'Salvar alterações'}
        </button>
      </div>
    </div>
  );
}

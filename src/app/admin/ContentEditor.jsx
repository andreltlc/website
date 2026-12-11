'use client';

import { useState } from 'react';
import ImageUploader from './ImageUploader';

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

function CollapsibleCard({ title, open, onToggle, children }) {
  return (
    <div className="admin-subcard">
      <button type="button" className="admin-collapsible-header" onClick={onToggle}>
        <span>{title}</span>
        <span className="admin-collapsible-chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="admin-collapsible-body">{children}</div>}
    </div>
  );
}

const EMPTY_SERVICE = { icon: 'code', title: '', description: '' };
const EMPTY_PROJECT = { title: '', description: '', githubUrl: '', siteUrl: '', linkNote: '', imageUrl: '' };

export default function ContentEditor({ initialContent }) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [openServices, setOpenServices] = useState(() => new Set());
  const [openProjects, setOpenProjects] = useState(() => new Set());

  function toggleOpen(setFn, index) {
    setFn((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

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

  function addService() {
    setContent((prev) => {
      const newIndex = prev.services.length;
      setOpenServices((open) => new Set(open).add(newIndex));
      return { ...prev, services: [...prev.services, { ...EMPTY_SERVICE }] };
    });
  }

  function removeService(index) {
    setContent((prev) => ({ ...prev, services: prev.services.filter((_, i) => i !== index) }));
    setOpenServices((open) => {
      const next = new Set();
      open.forEach((i) => {
        if (i < index) next.add(i);
        else if (i > index) next.add(i - 1);
      });
      return next;
    });
  }

  function updateProject(index, field, value) {
    setContent((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], [field]: value };
      return { ...prev, projects };
    });
  }

  function addProject() {
    setContent((prev) => {
      const newIndex = prev.projects.length;
      setOpenProjects((open) => new Set(open).add(newIndex));
      return { ...prev, projects: [...prev.projects, { ...EMPTY_PROJECT }] };
    });
  }

  function removeProject(index) {
    setContent((prev) => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
    setOpenProjects((open) => {
      const next = new Set();
      open.forEach((i) => {
        if (i < index) next.add(i);
        else if (i > index) next.add(i - 1);
      });
      return next;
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

  return (
    <div className="admin-content-editor">
      <section className="admin-section">
        <h2>Hero</h2>
        <Field label="Nome (aparece em destaque acima do título)" value={content.hero.name || ''} onChange={(v) => updateHero('name', v)} />
        <Field label="Título" value={content.hero.title} onChange={(v) => updateHero('title', v)} textarea />
        <Field label="Descrição" value={content.hero.description} onChange={(v) => updateHero('description', v)} textarea />
        <Field label="Texto do botão principal" value={content.hero.ctaLabel} onChange={(v) => updateHero('ctaLabel', v)} />
        <Field label="Link do botão principal" value={content.hero.ctaHref || ''} onChange={(v) => updateHero('ctaHref', v)} />
        <Field label="Texto do botão secundário (ex.: Pedir orçamento)" value={content.hero.secondaryCtaLabel || ''} onChange={(v) => updateHero('secondaryCtaLabel', v)} />
        <Field label="Link do botão secundário" value={content.hero.secondaryCtaHref || ''} onChange={(v) => updateHero('secondaryCtaHref', v)} />
      </section>

      <section className="admin-section">
        <h2>Sobre Mim</h2>
        <ImageUploader
          label="Foto de perfil"
          hint="Imagem quadrada (ex.: 500x500px ou maior) — ela é recortada em círculo, então mantenha o rosto centralizado."
          value={content.about.photoUrl || ''}
          onChange={(url) => updateAbout('photoUrl', url)}
        />
        <Field label="Parágrafo 1" value={content.about.paragraph1} onChange={(v) => updateAbout('paragraph1', v)} textarea />
        <Field label="Parágrafo 2" value={content.about.paragraph2} onChange={(v) => updateAbout('paragraph2', v)} textarea />
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>Serviços</h2>
          <button type="button" className="admin-add" onClick={addService}>+ Adicionar serviço</button>
        </div>
        {content.services.map((service, index) => (
          <CollapsibleCard
            key={index}
            title={service.title || `Serviço ${index + 1}`}
            open={openServices.has(index)}
            onToggle={() => toggleOpen(setOpenServices, index)}
          >
            <Field label="Título" value={service.title} onChange={(v) => updateService(index, 'title', v)} />
            <Field label="Descrição" value={service.description} onChange={(v) => updateService(index, 'description', v)} textarea />
            <label className="admin-field">
              <span>Ícone</span>
              <select value={service.icon} onChange={(event) => updateService(index, 'icon', event.target.value)}>
                <option value="code">Código</option>
                <option value="server">Servidor</option>
                <option value="support">Suporte</option>
              </select>
            </label>
            <button type="button" className="admin-remove" onClick={() => removeService(index)}>Remover</button>
          </CollapsibleCard>
        ))}
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>Projetos</h2>
          <button type="button" className="admin-add" onClick={addProject}>+ Adicionar projeto</button>
        </div>
        <label className="admin-checkbox">
          <input
            type="checkbox"
            checked={content.projectsVisible}
            onChange={(event) => setContent((prev) => ({ ...prev, projectsVisible: event.target.checked }))}
          />
          Mostrar seção de Projetos no site
        </label>
        {content.projects.map((project, index) => (
          <CollapsibleCard
            key={index}
            title={project.title || `Projeto ${index + 1}`}
            open={openProjects.has(index)}
            onToggle={() => toggleOpen(setOpenProjects, index)}
          >
            <Field label="Nome" value={project.title} onChange={(v) => updateProject(index, 'title', v)} />
            <Field label="Descrição" value={project.description} onChange={(v) => updateProject(index, 'description', v)} textarea />
            <Field label="Link GitHub" value={project.githubUrl} onChange={(v) => updateProject(index, 'githubUrl', v)} />
            <Field label="Link do site" value={project.siteUrl} onChange={(v) => updateProject(index, 'siteUrl', v)} />
            <Field
              label="Aviso quando não há link (opcional)"
              value={project.linkNote || ''}
              onChange={(v) => updateProject(index, 'linkNote', v)}
            />
            <ImageUploader
              label="Imagem do projeto"
              hint="Imagem na horizontal, recomendado 1200x630px (mínimo 800x400px) — ela é recortada para preencher um card de 200px de altura."
              value={project.imageUrl || ''}
              onChange={(url) => updateProject(index, 'imageUrl', url)}
            />
            <button type="button" className="admin-remove" onClick={() => removeProject(index)}>Remover</button>
          </CollapsibleCard>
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

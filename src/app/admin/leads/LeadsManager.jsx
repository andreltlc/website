'use client';

import { useState } from 'react';

const EMPTY_FORM = { name: '', contact: '', source: '', status: 'novo', notes: '' };

function formatDate(ms) {
  if (!ms) return '';
  return new Date(ms).toLocaleDateString('pt-BR');
}

export default function LeadsManager({ initialLeads, statuses }) {
  const [leads, setLeads] = useState(initialLeads);
  const [newLead, setNewLead] = useState(EMPTY_FORM);
  const [creating, setCreating] = useState(false);
  const [status, setStatus] = useState('');

  async function handleCreate() {
    if (!newLead.name.trim()) {
      setStatus('O nome é obrigatório.');
      return;
    }
    setCreating(true);
    setStatus('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Falha ao criar lead.');
      setLeads((prev) => [{ ...newLead, id: data.id, createdAt: Date.now() }, ...prev]);
      setNewLead(EMPTY_FORM);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleUpdate(id, fields) {
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error('Falha ao atualizar lead.');
      setLeads((prev) => prev.map((lead) => (lead.id === id ? { ...lead, ...fields } : lead)));
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Excluir este lead?')) return;
    try {
      const response = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Falha ao excluir lead.');
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="admin-manager">
      <section className="admin-section">
        <h2>Novo lead</h2>
        <div className="admin-manager-form">
          <label className="admin-field">
            <span>Nome</span>
            <input value={newLead.name} onChange={(e) => setNewLead({ ...newLead, name: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Contato (e-mail/telefone)</span>
            <input value={newLead.contact} onChange={(e) => setNewLead({ ...newLead, contact: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Origem</span>
            <input value={newLead.source} onChange={(e) => setNewLead({ ...newLead, source: e.target.value })} placeholder="Indicação, LinkedIn, etc." />
          </label>
          <label className="admin-field">
            <span>Anotações</span>
            <textarea rows={2} value={newLead.notes} onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })} />
          </label>
          <button type="button" className="admin-save" onClick={handleCreate} disabled={creating}>
            {creating ? 'Criando...' : 'Adicionar lead'}
          </button>
        </div>
      </section>

      {status && <p className="admin-status">{status}</p>}

      <section className="admin-section">
        <h2>Leads</h2>
        {leads.length === 0 && <p>Nenhum lead cadastrado ainda.</p>}
        {leads.map((lead) => (
          <div className="admin-subcard" key={lead.id}>
            <div className="admin-item-header">
              <h3>{lead.name}</h3>
              <span className="admin-badge">{lead.status}</span>
            </div>
            <p>{lead.contact} {lead.source && `· ${lead.source}`}</p>
            <label className="admin-field">
              <span>Anotações</span>
              <textarea
                rows={2}
                value={lead.notes}
                onChange={(e) => setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, notes: e.target.value } : l)))}
                onBlur={(e) => handleUpdate(lead.id, { notes: e.target.value })}
              />
            </label>
            <div className="admin-item-meta">
              <span>{formatDate(lead.createdAt)}</span>
              <select value={lead.status} onChange={(e) => handleUpdate(lead.id, { status: e.target.value })}>
                {statuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button type="button" className="admin-remove" onClick={() => handleDelete(lead.id)}>Excluir</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

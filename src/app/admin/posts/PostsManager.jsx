'use client';

import { useState } from 'react';

const EMPTY_FORM = { title: '', excerpt: '', body: '', published: false };

function formatDate(ms) {
  if (!ms) return '';
  return new Date(ms).toLocaleDateString('pt-BR');
}

export default function PostsManager({ initialPosts }) {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState(EMPTY_FORM);
  const [creating, setCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('');

  async function handleCreate() {
    if (!newPost.title.trim()) {
      setStatus('O título é obrigatório.');
      return;
    }
    setCreating(true);
    setStatus('');
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Falha ao criar post.');
      setPosts((prev) => [{ ...newPost, id: data.id, createdAt: Date.now(), updatedAt: Date.now() }, ...prev]);
      setNewPost(EMPTY_FORM);
      setStatus('Post criado.');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setCreating(false);
    }
  }

  function startEdit(post) {
    setEditingId(post.id);
    setEditForm({ title: post.title, excerpt: post.excerpt, body: post.body, published: post.published });
  }

  async function handleSaveEdit(id) {
    setStatus('');
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      if (!response.ok) throw new Error('Falha ao salvar post.');
      setPosts((prev) => prev.map((post) => (post.id === id ? { ...post, ...editForm } : post)));
      setEditingId(null);
      setStatus('Post atualizado.');
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleTogglePublished(post) {
    const published = !post.published;
    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...post, published }),
      });
      if (!response.ok) throw new Error('Falha ao atualizar post.');
      setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, published } : p)));
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Excluir este post?')) return;
    try {
      const response = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Falha ao excluir post.');
      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="admin-manager">
      <section className="admin-section">
        <h2>Nova novidade</h2>
        <div className="admin-manager-form">
          <label className="admin-field">
            <span>Título</span>
            <input value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Resumo (aparece na listagem)</span>
            <textarea rows={2} value={newPost.excerpt} onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Texto completo</span>
            <textarea rows={6} value={newPost.body} onChange={(e) => setNewPost({ ...newPost, body: e.target.value })} />
          </label>
          <label className="admin-checkbox">
            <input type="checkbox" checked={newPost.published} onChange={(e) => setNewPost({ ...newPost, published: e.target.checked })} />
            Publicar imediatamente
          </label>
          <button type="button" className="admin-save" onClick={handleCreate} disabled={creating}>
            {creating ? 'Criando...' : 'Criar novidade'}
          </button>
        </div>
      </section>

      {status && <p className="admin-status">{status}</p>}

      <section className="admin-section">
        <h2>Novidades existentes</h2>
        {posts.length === 0 && <p>Nenhuma novidade ainda.</p>}
        {posts.map((post) => (
          <div className="admin-subcard" key={post.id}>
            {editingId === post.id ? (
              <>
                <label className="admin-field">
                  <span>Título</span>
                  <input value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
                </label>
                <label className="admin-field">
                  <span>Resumo</span>
                  <textarea rows={2} value={editForm.excerpt} onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })} />
                </label>
                <label className="admin-field">
                  <span>Texto completo</span>
                  <textarea rows={6} value={editForm.body} onChange={(e) => setEditForm({ ...editForm, body: e.target.value })} />
                </label>
                <div className="admin-item-meta">
                  <button type="button" className="admin-add" onClick={() => handleSaveEdit(post.id)}>Salvar</button>
                  <button type="button" className="admin-remove" onClick={() => setEditingId(null)}>Cancelar</button>
                </div>
              </>
            ) : (
              <>
                <div className="admin-item-header">
                  <h3>{post.title}</h3>
                  <span className={post.published ? 'admin-badge' : 'admin-badge admin-badge-muted'}>
                    {post.published ? 'Publicado' : 'Rascunho'}
                  </span>
                </div>
                <p>{post.excerpt}</p>
                <div className="admin-item-meta">
                  <span>{formatDate(post.createdAt)}</span>
                  <button type="button" className="admin-add" onClick={() => startEdit(post)}>Editar</button>
                  <button type="button" className="admin-add" onClick={() => handleTogglePublished(post)}>
                    {post.published ? 'Despublicar' : 'Publicar'}
                  </button>
                  <button type="button" className="admin-remove" onClick={() => handleDelete(post.id)}>Excluir</button>
                </div>
              </>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

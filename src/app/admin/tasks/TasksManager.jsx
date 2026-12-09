'use client';

import { useState } from 'react';

const EMPTY_FORM = { title: '', description: '', status: 'a-fazer', dueDate: '' };

export default function TasksManager({ initialTasks, statuses }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState(EMPTY_FORM);
  const [creating, setCreating] = useState(false);
  const [status, setStatus] = useState('');

  async function handleCreate() {
    if (!newTask.title.trim()) {
      setStatus('O título é obrigatório.');
      return;
    }
    setCreating(true);
    setStatus('');
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Falha ao criar tarefa.');
      setTasks((prev) => [{ ...newTask, id: data.id, createdAt: Date.now() }, ...prev]);
      setNewTask(EMPTY_FORM);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleUpdate(id, fields) {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error('Falha ao atualizar tarefa.');
      setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...fields } : task)));
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Excluir esta tarefa?')) return;
    try {
      const response = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Falha ao excluir tarefa.');
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="admin-manager">
      <section className="admin-section">
        <h2>Nova tarefa</h2>
        <div className="admin-manager-form">
          <label className="admin-field">
            <span>Título</span>
            <input value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Descrição</span>
            <textarea rows={2} value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>Prazo (opcional)</span>
            <input type="date" value={newTask.dueDate} onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })} />
          </label>
          <button type="button" className="admin-save" onClick={handleCreate} disabled={creating}>
            {creating ? 'Criando...' : 'Adicionar tarefa'}
          </button>
        </div>
      </section>

      {status && <p className="admin-status">{status}</p>}

      <section className="admin-section">
        <h2>Tarefas</h2>
        {tasks.length === 0 && <p>Nenhuma tarefa cadastrada ainda.</p>}
        {tasks.map((task) => (
          <div className="admin-subcard" key={task.id}>
            <div className="admin-item-header">
              <h3>{task.title}</h3>
              <span className="admin-badge">{task.status}</span>
            </div>
            <p>{task.description}</p>
            <div className="admin-item-meta">
              {task.dueDate && <span>Prazo: {task.dueDate}</span>}
              <select value={task.status} onChange={(e) => handleUpdate(task.id, { status: e.target.value })}>
                {statuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button type="button" className="admin-remove" onClick={() => handleDelete(task.id)}>Excluir</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

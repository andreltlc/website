import Link from 'next/link';
import { listLeads } from '@/lib/leads';
import { listTasks } from '@/lib/tasks';
import { getMetricsSummary } from '@/lib/metrics';

function countByStatus(items, statuses) {
  return statuses.map((status) => ({
    status,
    count: items.filter((item) => item.status === status).length,
  }));
}

export default async function AdminDashboard() {
  const [leads, tasks, metrics] = await Promise.all([listLeads(), listTasks(), getMetricsSummary()]);

  const leadsByStatus = countByStatus(leads, ['novo', 'em-contato', 'fechado', 'perdido']);
  const tasksByStatus = countByStatus(tasks, ['a-fazer', 'em-andamento', 'concluido']);
  const activeTasks = tasks.filter((task) => task.status !== 'concluido').slice(0, 5);
  const openLeads = leads.filter((lead) => lead.status === 'novo' || lead.status === 'em-contato').slice(0, 5);

  return (
    <div className="admin-dashboard">
      <section className="admin-section">
        <h2>Métricas do site</h2>
        <div className="dashboard-stats">
          <div className="dashboard-stat">
            <span className="dashboard-stat-value">{metrics.total}</span>
            <span className="dashboard-stat-label">Visitas totais</span>
          </div>
          <div className="dashboard-stat">
            <span className="dashboard-stat-value">{metrics.today}</span>
            <span className="dashboard-stat-label">Hoje</span>
          </div>
        </div>
        <div className="dashboard-sparkline">
          {metrics.last7Days.map((day) => (
            <div key={day.date} className="dashboard-bar-wrapper" title={`${day.date}: ${day.views}`}>
              <div
                className="dashboard-bar"
                style={{ height: `${Math.min(100, day.views * 10 + (day.views > 0 ? 10 : 2))}%` }}
              />
              <span className="dashboard-bar-label">{day.date.slice(8)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>Leads</h2>
          <Link href="/admin/leads" className="admin-link">Ver todos →</Link>
        </div>
        <div className="dashboard-stats">
          {leadsByStatus.map(({ status, count }) => (
            <div className="dashboard-stat" key={status}>
              <span className="dashboard-stat-value">{count}</span>
              <span className="dashboard-stat-label">{status}</span>
            </div>
          ))}
        </div>
        {openLeads.length > 0 && (
          <ul className="dashboard-list">
            {openLeads.map((lead) => (
              <li key={lead.id}>
                <strong>{lead.name}</strong> — {lead.status} {lead.contact && `· ${lead.contact}`}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>Tarefas</h2>
          <Link href="/admin/tasks" className="admin-link">Ver todas →</Link>
        </div>
        <div className="dashboard-stats">
          {tasksByStatus.map(({ status, count }) => (
            <div className="dashboard-stat" key={status}>
              <span className="dashboard-stat-value">{count}</span>
              <span className="dashboard-stat-label">{status}</span>
            </div>
          ))}
        </div>
        {activeTasks.length > 0 && (
          <ul className="dashboard-list">
            {activeTasks.map((task) => (
              <li key={task.id}>
                <strong>{task.title}</strong> — {task.status}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

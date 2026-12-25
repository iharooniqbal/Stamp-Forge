const SF = window.SF || {}; SF.modules = SF.modules || {};
SF.modules.dashboard = {
  render(c) {
    const items = SF.storage.getItems();
    const logs = SF.storage.getLogs();
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Stamp Collection Manager</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${items.length}</div><div class="stat-label">Stamps</div></div>
        <div class="stat-card"><div class="stat-value">${logs.length}</div><div class="stat-label">Acquisition Logs</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Stamps</h2><a href="#items" class="text-link">Manage</a></div>
          <div class="panel-body">${items.length === 0 ? '<div class="empty-state"><p>No entries yet.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            '<ul class="mini-plant-list">' + items.slice(0,6).map(i => '<li><strong>' + SF.utils.escapeHtml(i.name) + '</strong><span class="muted">' + SF.utils.escapeHtml(i.category||'') + '</span></li>').join('') + '</ul>'}</div></section>
        <section class="panel"><div class="panel-header"><h2>Recent Acquisition Logs</h2><a href="#logs" class="text-link">All</a></div>
          <div class="panel-body">${logs.length === 0 ? '<p class="muted">No logs yet.</p>' :
            '<ul class="task-list">' + logs.slice().reverse().slice(0,5).map(l => '<li class="task-item"><div class="task-info"><div class="task-title">' + SF.utils.escapeHtml(l.title) + '</div><div class="task-meta">' + SF.utils.formatDate(l.date) + '</div></div></li>').join('') + '</ul>'}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => SF.app.loadSample());
  }
};
window.SF = SF;

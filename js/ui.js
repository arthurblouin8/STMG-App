/**
 * ui.js
 * Composants UI réutilisables et utilitaires de rendu
 */

const UI = {

  // ─── Toast notifications ──────────────────────────────────────────────────
  toast(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toast-container') || (() => {
      const el = document.createElement('div');
      el.id = 'toast-container';
      document.body.appendChild(el);
      return el;
    })();

    const toast = document.createElement('div');
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || '•'}</span><span>${message}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ─── Modal ────────────────────────────────────────────────────────────────
  modal({ title, content, actions = [], size = 'medium' }) {
    // Supprimer les modals existants
    document.querySelectorAll('.modal-overlay').forEach(m => m.remove());

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const actionsHtml = actions.map(a =>
      `<button class="btn ${a.class || 'btn-secondary'}" data-action="${a.action}">${a.label}</button>`
    ).join('');

    overlay.innerHTML = `
      <div class="modal modal-${size}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" aria-label="Fermer">✕</button>
        </div>
        <div class="modal-body">${content}</div>
        ${actions.length ? `<div class="modal-footer">${actionsHtml}</div>` : ''}
      </div>`;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));

    const close = () => {
      overlay.classList.remove('show');
      setTimeout(() => overlay.remove(), 250);
    };

    overlay.querySelector('.modal-close').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }, { once: true });

    // Retourner les handlers d'action
    const actionHandlers = {};
    actions.forEach(a => {
      const btn = overlay.querySelector(`[data-action="${a.action}"]`);
      if (btn && a.handler) {
        btn.addEventListener('click', () => { a.handler(); close(); });
        actionHandlers[a.action] = a.handler;
      }
    });

    return { close, overlay };
  },

  // ─── Loading spinner ──────────────────────────────────────────────────────
  showLoading(container, message = 'Chargement...') {
    if (typeof container === 'string') container = document.getElementById(container);
    if (!container) return;
    container.innerHTML = `
      <div class="loading-state">
        <div class="spinner"></div>
        <p class="loading-text">${message}</p>
      </div>`;
  },

  showAILoading(container, message = 'L\'IA réfléchit...') {
    if (typeof container === 'string') container = document.getElementById(container);
    if (!container) return;
    container.innerHTML = `
      <div class="ai-loading">
        <div class="ai-pulse">
          <span></span><span></span><span></span>
        </div>
        <p>${message}</p>
      </div>`;
  },

  // ─── Progress bar ─────────────────────────────────────────────────────────
  progressBar(value, max = 100, color = null) {
    const pct = Math.round((value / max) * 100);
    const colorClass = color || (pct >= 80 ? 'green' : pct >= 50 ? 'yellow' : 'red');
    return `
      <div class="progress-bar-wrap">
        <div class="progress-bar progress-${colorClass}" style="width: ${pct}%" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"></div>
      </div>`;
  },

  // ─── Badge de difficulté ──────────────────────────────────────────────────
  difficultyBadge(level) {
    const labels = { 1: 'Facile', 2: 'Moyen', 3: 'Difficile', 4: 'Avancé', 5: 'Expert' };
    const classes = { 1: 'easy', 2: 'medium', 3: 'hard', 4: 'advanced', 5: 'expert' };
    return `<span class="badge badge-difficulty badge-${classes[level] || 'medium'}">${labels[level] || 'Moyen'}</span>`;
  },

  // ─── Mastery ring ────────────────────────────────────────────────────────
  masteryRing(value, size = 60) {
    const radius = (size - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;
    const color = value >= 80 ? '#22c55e' : value >= 50 ? '#f59e0b' : '#ef4444';

    return `
      <svg class="mastery-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="var(--border)" stroke-width="4"/>
        <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="${color}" stroke-width="4"
          stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
          stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})"/>
        <text x="${size/2}" y="${size/2}" text-anchor="middle" dy="0.35em" fill="${color}" font-size="${size * 0.22}" font-weight="700">${value}%</text>
      </svg>`;
  },

  // ─── Score sparkline (mini graphique) ────────────────────────────────────
  sparkline(data, width = 80, height = 30) {
    if (!data || data.length < 2) return '<span style="opacity:0.4">—</span>';
    const max = Math.max(...data, 1);
    const min = Math.min(...data, 0);
    const range = max - min || 1;
    const pts = data.map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');
    const lastVal = data[data.length - 1];
    const color = lastVal >= 70 ? '#22c55e' : lastVal >= 50 ? '#f59e0b' : '#ef4444';
    return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  },

  // ─── Formatage de durée ───────────────────────────────────────────────────
  formatDuration(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h${m.toString().padStart(2, '0')}` : `${h}h`;
  },

  // ─── Formatage de date relative ───────────────────────────────────────────
  timeAgo(dateStr) {
    if (!dateStr) return 'Jamais';
    const diff = Date.now() - new Date(dateStr).getTime();
    const min = Math.floor(diff / 60000);
    if (min < 1) return 'À l\'instant';
    if (min < 60) return `Il y a ${min} min`;
    const h = Math.floor(min / 60);
    if (h < 24) return `Il y a ${h}h`;
    const d = Math.floor(h / 24);
    if (d < 7) return `Il y a ${d} jour${d > 1 ? 's' : ''}`;
    return new Date(dateStr).toLocaleDateString('fr-FR');
  },

  // ─── Highlight de recherche ───────────────────────────────────────────────
  highlight(text, query) {
    if (!query || !text) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
  },

  // ─── Scroll smooth vers un élément ───────────────────────────────────────
  scrollTo(elementId) {
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  // ─── Stagger animation sur une liste ─────────────────────────────────────
  staggerIn(selector, delay = 50) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.animationDelay = `${i * delay}ms`;
      el.classList.add('stagger-item');
    });
  },
};

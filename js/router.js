/**
 * router.js
 * Navigation SPA (Single Page Application) sans rechargement de page
 * Gère les vues, le breadcrumb et l'historique
 */

const Router = {
  _views: {},
  _current: null,
  _params: {},
  _history: [],

  // ─── Enregistrer une vue ──────────────────────────────────────────────────
  register(name, handler) {
    this._views[name] = handler;
  },

  // ─── Naviguer vers une vue ────────────────────────────────────────────────
  navigate(view, params = {}) {
    // Masquer la vue actuelle
    if (this._current && this._views[this._current]) {
      const currentEl = document.getElementById(`view-${this._current}`);
      if (currentEl) {
        currentEl.classList.add('view-exit');
        setTimeout(() => {
          currentEl.classList.remove('view-exit');
          currentEl.style.display = 'none';
        }, 200);
      }
    }

    // Historique
    this._history.push({ view: this._current, params: this._params });
    if (this._history.length > 20) this._history.shift();

    this._current = view;
    this._params = params;

    // Afficher la nouvelle vue
    setTimeout(() => {
      // Masquer toutes les vues
      document.querySelectorAll('.view').forEach(v => {
        v.style.display = 'none';
        v.classList.remove('view-enter');
      });

      const viewEl = document.getElementById(`view-${view}`);
      if (viewEl) {
        viewEl.style.display = 'block';
        viewEl.classList.add('view-enter');
        setTimeout(() => viewEl.classList.remove('view-enter'), 300);
      }

      // Appeler le handler de la vue
      if (this._views[view]) {
        this._views[view](params);
      }

      // Mettre à jour la navigation
      this._updateNav(view);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  },

  // ─── Retour en arrière ────────────────────────────────────────────────────
  back() {
    if (this._history.length > 0) {
      const prev = this._history.pop();
      if (prev.view) this.navigate(prev.view, prev.params);
    }
  },

  // ─── Paramètres de la vue courante ────────────────────────────────────────
  getParams() {
    return this._params;
  },

  getCurrent() {
    return this._current;
  },

  // ─── Mettre à jour la nav active ─────────────────────────────────────────
  _updateNav(view) {
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.classList.toggle('active', el.dataset.nav === view);
    });
  },
};

/**
 * app.js
 * Contrôleur principal de l'application StudySTMG
 * Orchestre toutes les vues et interactions
 */

const App = {

  _selectedMode: null, // flashcards | quiz | truefalse
  _aiMessages: [],     // historique messages IA

  // ─── INITIALISATION ──────────────────────────────────────────────────────
  init() {
    Store.init();
    this._registerRoutes();
    this._initSearch();
    this._initKeyboardShortcuts();
    this._updateCountdown();
    setInterval(() => this._updateCountdown(), 60000);

    // Démarrer sur l'accueil
    Router.navigate('home');

    // Mobile sidebar overlay
    document.getElementById('sidebar-overlay').addEventListener('click', () => this.toggleSidebar());
  },

  // ─── ROUTES ───────────────────────────────────────────────────────────────
  _registerRoutes() {
    Router.register('home',           (p) => this.renderHome(p));
    Router.register('subject',        (p) => this.renderSubject(p));
    Router.register('chapter',        (p) => this.renderChapter(p));
    Router.register('revise',         (p) => this.renderRevise(p));
    Router.register('active-revise',  (p) => this.renderActiveRevise(p));
    Router.register('create',         (p) => this.renderCreate(p));
    Router.register('ai',             (p) => this.renderAI(p));
    Router.register('progress',       (p) => this.renderProgress(p));
    Router.register('planning',       (p) => this.renderPlanning(p));
    Router.register('favorites',      (p) => this.renderFavorites(p));
  },

  // ─── SIDEBAR MOBILE ───────────────────────────────────────────────────────
  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const isOpen = sidebar.classList.toggle('open');
    overlay.classList.toggle('show', isOpen);
  },

  // ─── COUNTDOWN BAC ───────────────────────────────────────────────────────
  _updateCountdown() {
    const days = Store.getDaysUntilBac();
    const daysEl = document.getElementById('countdown-days');
    const subEl  = document.getElementById('countdown-sub');
    if (daysEl) daysEl.textContent = days !== null ? days : '—';
    if (subEl)  subEl.textContent  = days !== null
      ? `jour${days > 1 ? 's' : ''} avant le bac`
      : 'Configurer la date →';
  },

  // ─── SEARCH ───────────────────────────────────────────────────────────────
  _initSearch() {
    const input    = document.getElementById('global-search');
    const dropdown = document.getElementById('search-dropdown');

    input.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      if (q.length < 2) { dropdown.style.display = 'none'; return; }
      const results = this._searchAll(q);
      this._renderSearchDropdown(results, q, dropdown);
    });

    input.addEventListener('blur', () => {
      setTimeout(() => { dropdown.style.display = 'none'; }, 200);
    });
  },

  _searchAll(query) {
    const q = query.toLowerCase();
    const results = [];

    Object.values(CURRICULUM.subjects).forEach(subject => {
      subject.chapters.forEach(chapter => {
        // Chercher dans le titre
        if (chapter.title.toLowerCase().includes(q)) {
          results.push({ type: 'Chapitre', label: chapter.title, subject: subject.name,
            action: () => Router.navigate('chapter', { subjectId: subject.id, chapterId: chapter.id }) });
        }
        // Chercher dans les notions
        chapter.content.keyNotions.forEach(n => {
          if (n.term.toLowerCase().includes(q) || n.definition.toLowerCase().includes(q)) {
            results.push({ type: 'Notion', label: n.term, subject: chapter.title,
              action: () => Router.navigate('chapter', { subjectId: subject.id, chapterId: chapter.id }) });
          }
        });
      });
    });

    return results.slice(0, 8);
  },

  _renderSearchDropdown(results, query, dropdown) {
    if (!results.length) {
      dropdown.style.display = 'none'; return;
    }
    dropdown.innerHTML = results.map(r => `
      <div class="search-result-item" onclick="this.closest('.search-results-dropdown').style.display='none'">
        <span class="search-result-type">${r.type}</span>
        <div>
          <div style="font-weight:500;">${UI.highlight(r.label, query)}</div>
          <div class="text-tertiary text-xs">${r.subject}</div>
        </div>
      </div>`).join('');

    // Ajouter les event listeners
    dropdown.querySelectorAll('.search-result-item').forEach((el, i) => {
      el.addEventListener('click', () => results[i].action());
    });
    dropdown.style.display = 'block';
  },

  // ─── RACCOURCIS CLAVIER ───────────────────────────────────────────────────
  _initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Cmd/Ctrl+K = focus recherche
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('global-search').focus();
      }
      // Cmd/Ctrl+1..5 = navigation rapide
      if ((e.metaKey || e.ctrlKey) && !isNaN(e.key)) {
        const views = ['home', 'revise', 'create', 'ai', 'progress'];
        const idx = parseInt(e.key) - 1;
        if (views[idx]) { e.preventDefault(); Router.navigate(views[idx]); }
      }
      // Echap = retour
      if (e.key === 'Escape' && document.querySelectorAll('.modal-overlay').length === 0) {
        Router.back();
      }
    });
  },

  // ════════════════════════════════════════════════════════════
  // VUE ACCUEIL
  // ════════════════════════════════════════════════════════════
  renderHome() {
    document.getElementById('topbar-title').textContent = 'Accueil';

    const stats = Store.getGlobalStats();
    const hour  = new Date().getHours();
    const greetings = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';
    const emoji = hour < 12 ? '☀️' : hour < 18 ? '📖' : '🌙';

    document.getElementById('home-greeting').innerHTML =
      `${greetings}, <em>travaille bien</em> ${emoji}`;
    document.getElementById('home-subtitle').textContent =
      `Voici ton tableau de bord — ${new Date().toLocaleDateString('fr-FR', {weekday:'long',day:'numeric',month:'long'})}`;

    // Stats
    document.getElementById('stats-grid').innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Maîtrise globale</div>
        <div class="stat-value accent">${stats.avgMastery}<small style="font-size:1rem;color:var(--text-tertiary)">%</small></div>
        <div class="mt-2">${UI.progressBar(stats.avgMastery)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Temps de travail</div>
        <div class="stat-value">${UI.formatDuration(stats.totalMinutes)}</div>
        <div class="stat-change">${stats.activeDays} jour${stats.activeDays > 1 ? 's' : ''} actif cette semaine</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Score quiz moyen</div>
        <div class="stat-value ${stats.avgScore >= 70 ? 'green' : stats.avgScore >= 50 ? 'yellow' : ''}">${stats.avgScore}<small style="font-size:1rem;color:var(--text-tertiary)">%</small></div>
        <div class="stat-change">${stats.totalQuizzes} quiz réalisé${stats.totalQuizzes > 1 ? 's' : ''}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Fiches créées</div>
        <div class="stat-value">${stats.customCardsCount}</div>
        <div class="stat-change">Fiches personnalisées</div>
      </div>`;

    // Estimation bac
    document.getElementById('bac-estimate-widget').innerHTML = `
      <div class="bac-estimate-card">
        <div style="font-size:0.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:var(--space-3);">Estimation Bac</div>
        <div class="bac-grade">${stats.bacEstimate}<span class="bac-grade-max">/20</span></div>
        <div class="bac-message">
          ${this._getBacMessage(stats.bacEstimate, stats.activeDays)}
        </div>
        <button class="btn btn-ghost btn-sm mt-4" onclick="Router.navigate('progress')">Voir l'analyse →</button>
      </div>`;

    // Activité récente
    const sessions = Store.get(Store.KEYS.SESSIONS) || [];
    const recent = sessions.slice(-5).reverse();
    document.getElementById('recent-activity').innerHTML = recent.length ? recent.map(s => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:var(--space-3) 0;border-bottom:1px solid var(--border);">
        <div>
          <div class="text-sm font-medium">${new Date(s.date).toLocaleDateString('fr-FR', {weekday:'short',day:'numeric',month:'short'})}</div>
          <div class="text-tertiary text-xs">${s.chaptersVisited?.length || 0} chapitre${(s.chaptersVisited?.length || 0) > 1 ? 's' : ''} visité${(s.chaptersVisited?.length || 0) > 1 ? 's' : ''}</div>
        </div>
        <div class="text-secondary text-sm">${UI.formatDuration(s.duration)}</div>
      </div>`).join('') :
    `<div class="empty-state" style="padding:var(--space-8);">
      <div style="font-size:1.5rem;margin-bottom:var(--space-2);">📖</div>
      <div class="text-secondary text-sm">Commence à réviser !</div>
    </div>`;

    // Chapitres prioritaires
    const allChapters = this._getAllChapters();
    const priority = allChapters
      .map(ch => ({ ...ch, mastery: Store.getProgress(ch.id).masteryLevel }))
      .filter(ch => ch.mastery < 70)
      .sort((a, b) => a.mastery - b.mastery)
      .slice(0, 4);

    document.getElementById('priority-chapters').innerHTML = priority.length
      ? priority.map(ch => this._chapterCard(ch)).join('')
      : `<div class="card" style="grid-column:1/-1;text-align:center;padding:var(--space-8);">
           <div style="font-size:2rem;margin-bottom:var(--space-3);">🎉</div>
           <div style="font-weight:600;">Excellent ! Tous tes chapitres sont bien maîtrisés.</div>
         </div>`;

    // Accès rapide matières
    document.getElementById('subjects-quick').innerHTML = Object.values(CURRICULUM.subjects).map(s => `
      <div class="card card-interactive" onclick="Router.navigate('subject',{id:'${s.id}'})" style="--subject-color:${s.color}">
        <div style="font-size:2.5rem;margin-bottom:var(--space-3);">${s.icon}</div>
        <div style="font-size:1rem;font-weight:700;margin-bottom:var(--space-1);">${s.name}</div>
        <div class="text-secondary text-sm">${s.chapters.length} chapitres • ${s.description}</div>
        <div class="mt-4">${UI.progressBar(this._subjectMastery(s.id), 100, null)}</div>
      </div>`).join('');

    UI.staggerIn('.stat-card', 60);
    UI.staggerIn('.chapter-card', 80);
  },

  _getBacMessage(grade, activeDays) {
    if (grade >= 16) return `🌟 Excellent niveau ! Si tu continues comme ça, tu peux viser <strong>${grade}/20</strong> au bac.`;
    if (grade >= 14) return `💪 Très bien ! Avec de la régularité, tu peux viser <strong>${grade}/20</strong> au bac.`;
    if (grade >= 12) return `📚 Bon niveau. Intensifie tes révisions pour viser <strong>${grade}/20</strong> au bac.`;
    return `⚡ Continue à travailler régulièrement. Tu peux viser <strong>${grade}/20</strong> au bac.`;
  },

  _subjectMastery(subjectId) {
    const subject = CURRICULUM.subjects[subjectId];
    if (!subject) return 0;
    const masteries = subject.chapters.map(ch => Store.getProgress(ch.id).masteryLevel || 0);
    return Math.round(masteries.reduce((a, b) => a + b, 0) / masteries.length);
  },

  _getAllChapters() {
    const chapters = [];
    Object.values(CURRICULUM.subjects).forEach(s =>
      s.chapters.forEach(ch => chapters.push({ ...ch, subjectId: s.id, subjectName: s.name, subjectColor: s.color }))
    );
    return chapters;
  },

  _chapterCard(ch) {
    const mastery = Store.getProgress(ch.id).masteryLevel || 0;
    const fav = Store.isFavoriteChapter(ch.id);
    return `
      <div class="chapter-card" onclick="Router.navigate('chapter',{subjectId:'${ch.subjectId||ch.id.split('-')[0]}',chapterId:'${ch.id}'})"
           style="--subject-color:${ch.subjectColor || 'var(--accent)'}">
        <div class="chapter-card-header">
          <span class="chapter-number">${ch.subjectName || ''}</span>
          <span style="cursor:pointer;font-size:1rem;" onclick="event.stopPropagation();App.toggleFav('${ch.id}')">${fav ? '⭐' : '☆'}</span>
        </div>
        <div class="chapter-title">${ch.title}</div>
        <div class="chapter-theme">${ch.theme || ''}</div>
        <div class="chapter-meta">
          ${UI.difficultyBadge(ch.difficulty)}
          ${ch.priority === 'high' ? '<span class="badge badge-high">Prioritaire</span>' : ''}
        </div>
        <div class="mt-4">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span class="text-tertiary text-xs">Maîtrise</span>
            <span class="text-xs" style="color:${mastery>=70?'var(--green)':mastery>=40?'var(--yellow)':'var(--red)'}">${mastery}%</span>
          </div>
          ${UI.progressBar(mastery)}
        </div>
      </div>`;
  },

  toggleFav(chapterId) {
    Store.toggleFavoriteChapter(chapterId);
    const isFav = Store.isFavoriteChapter(chapterId);
    UI.toast(isFav ? 'Ajouté aux favoris ⭐' : 'Retiré des favoris', isFav ? 'success' : 'info');
    // Re-render si on est sur la page favoris
    if (Router.getCurrent() === 'favorites') this.renderFavorites();
  },

  // ════════════════════════════════════════════════════════════
  // VUE MATIÈRE
  // ════════════════════════════════════════════════════════════
  renderSubject({ id }) {
    const subject = CURRICULUM.subjects[id];
    if (!subject) return;

    document.getElementById('topbar-title').textContent = subject.name;
    document.querySelectorAll('[data-nav]').forEach(el => el.classList.remove('active'));
    document.querySelector(`[data-nav="subject-${id}"]`)?.classList.add('active');

    const mastery = this._subjectMastery(id);

    document.getElementById('subject-content').innerHTML = `
      <div style="margin-bottom:var(--space-8);">
        <div style="font-size:3rem;margin-bottom:var(--space-4);">${subject.icon}</div>
        <h1 class="page-title">${subject.name}</h1>
        <p class="page-subtitle">${subject.description}</p>
        <div style="display:flex;align-items:center;gap:var(--space-4);margin-top:var(--space-5);">
          ${UI.masteryRing(mastery, 64)}
          <div>
            <div style="font-size:0.875rem;font-weight:600;color:var(--text-primary);">Maîtrise globale : ${mastery}%</div>
            <div class="text-secondary text-sm">${subject.chapters.length} chapitres au programme</div>
          </div>
        </div>
      </div>

      <h2 class="section-title">📚 Chapitres</h2>
      <div class="chapters-grid" id="chapters-grid">
        ${subject.chapters.map(ch => this._chapterCard({ ...ch, subjectId: id, subjectName: subject.name, subjectColor: subject.color })).join('')}
      </div>`;

    UI.staggerIn('.chapter-card', 60);
  },

  // ════════════════════════════════════════════════════════════
  // VUE CHAPITRE DÉTAIL
  // ════════════════════════════════════════════════════════════
  renderChapter({ subjectId, chapterId }) {
    const subject = CURRICULUM.subjects[subjectId];
    const chapter = subject?.chapters.find(c => c.id === chapterId);
    if (!chapter) return;

    Store.trackChapterVisit(chapterId);
    Store.updateProgress(chapterId, { lastVisited: new Date().toISOString() });
    const progress = Store.getProgress(chapterId);
    const isFav = Store.isFavoriteChapter(chapterId);

    document.getElementById('topbar-title').textContent = chapter.title;

    const content = chapter.content;
    document.getElementById('chapter-content').innerHTML = `
      <!-- Breadcrumb & Hero -->
      <div class="chapter-hero">
        <div class="chapter-breadcrumb">
          <span onclick="Router.navigate('home')" style="cursor:pointer">Accueil</span>
          <span class="breadcrumb-sep">›</span>
          <span onclick="Router.navigate('subject',{id:'${subjectId}'})" style="cursor:pointer">${subject.name}</span>
          <span class="breadcrumb-sep">›</span>
          <span style="color:var(--text-primary)">${chapter.title}</span>
        </div>

        <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:var(--space-4);">
          <div style="flex:1;min-width:240px;">
            <h1 class="chapter-hero-title">${chapter.title}</h1>
            <p class="chapter-hero-theme">${chapter.theme}</p>
            <div style="display:flex;gap:var(--space-2);margin-top:var(--space-3);flex-wrap:wrap;">
              ${UI.difficultyBadge(chapter.difficulty)}
              ${chapter.priority === 'high' ? '<span class="badge badge-high">Prioritaire au Bac</span>' : ''}
              ${chapter.notions.map(n => `<span class="badge" style="background:var(--bg-elevated);color:var(--text-secondary);">${n}</span>`).join('')}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:var(--space-2);">
            ${UI.masteryRing(progress.masteryLevel || 0, 72)}
            <div class="text-tertiary text-xs">Maîtrise</div>
          </div>
        </div>

        <div class="chapter-actions">
          <button class="btn btn-primary" onclick="App.startMode('flashcards','${chapterId}')">🃏 Flashcards</button>
          <button class="btn btn-secondary" onclick="App.startMode('quiz','${chapterId}')">🧠 Quiz</button>
          <button class="btn btn-secondary" onclick="App.openAIForChapter('${chapterId}')">🤖 Demander à l'IA</button>
          <button class="btn btn-ghost" onclick="App.toggleFav('${chapterId}')" id="fav-btn">
            ${isFav ? '⭐ Favori' : '☆ Ajouter aux favoris'}
          </button>
        </div>
      </div>

      <!-- Tabs contenu -->
      <div class="tabs" id="chapter-tabs">
        <button class="tab-btn active" onclick="App.switchTab('tab-summary')">📄 Résumé</button>
        <button class="tab-btn" onclick="App.switchTab('tab-notions')">💡 Notions</button>
        <button class="tab-btn" onclick="App.switchTab('tab-methods')">🎯 Méthodes</button>
        <button class="tab-btn" onclick="App.switchTab('tab-tips')">🏫 Conseils</button>
        <button class="tab-btn" onclick="App.switchTab('tab-questions')">❓ Questions Bac</button>
        <button class="tab-btn" onclick="App.switchTab('tab-notes')">📝 Mes notes</button>
      </div>

      <!-- Tab: Résumé -->
      <div class="tab-content active" id="tab-summary">
        <div class="card" style="margin-bottom:var(--space-4);">
          <h3 class="section-title">📌 Résumé du chapitre</h3>
          <p style="line-height:1.8;color:var(--text-secondary);">${content.summary}</p>
        </div>
        ${content.mnemonics?.map(m => `
          <div class="tip-block tip-info">
            <span class="tip-icon">💡</span>
            <div><strong>Astuce mémo :</strong> ${m}</div>
          </div>`).join('') || ''}
      </div>

      <!-- Tab: Notions -->
      <div class="tab-content" id="tab-notions">
        ${content.keyNotions.map(n => `
          <div class="notion-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <div class="notion-term">${n.term}</div>
              <button class="btn btn-ghost btn-sm" onclick="App.explainNotion('${n.term.replace(/'/g,"\\'")}')">🤖 Expliquer</button>
            </div>
            <div class="notion-definition">${n.definition}</div>
            <div class="notion-example">${n.example}</div>
          </div>`).join('')}
      </div>

      <!-- Tab: Méthodes -->
      <div class="tab-content" id="tab-methods">
        <div class="section-title" style="margin-bottom:var(--space-4);">🎯 Méthodes à maîtriser</div>
        ${content.methods.map(m => `
          <div class="tip-block tip-success">
            <span class="tip-icon">✅</span>
            <div>${m}</div>
          </div>`).join('')}
      </div>

      <!-- Tab: Conseils -->
      <div class="tab-content" id="tab-tips">
        <div style="margin-bottom:var(--space-6);">
          <div class="section-title">⚠️ Erreurs fréquentes</div>
          ${content.commonErrors.map(e => `
            <div class="tip-block tip-error">
              <span class="tip-icon">❌</span>
              <div>${e}</div>
            </div>`).join('')}
        </div>
        <div>
          <div class="section-title">🏫 Conseils du professeur</div>
          ${content.teacherTips.map(t => `
            <div class="tip-block tip-warning">
              <span class="tip-icon">💬</span>
              <div>${t}</div>
            </div>`).join('')}
        </div>
      </div>

      <!-- Tab: Questions Bac -->
      <div class="tab-content" id="tab-questions">
        <div class="section-title">❓ Questions clés pour le Bac</div>
        ${content.examQuestions.map((q, i) => `
          <div class="card" style="margin-bottom:var(--space-3);cursor:pointer;" onclick="App.explainExamQuestion('${q.replace(/'/g,"\\'")}')">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:var(--space-3);">
              <div>
                <span style="font-size:0.7rem;font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:0.05em;">Question ${i+1}</span>
                <div style="font-weight:600;margin-top:var(--space-1);">${q}</div>
              </div>
              <button class="btn btn-ghost btn-sm flex-shrink-0">🤖 Aide</button>
            </div>
          </div>`).join('')}
      </div>

      <!-- Tab: Mes notes -->
      <div class="tab-content" id="tab-notes">
        <div class="section-title">📝 Mes notes personnelles</div>
        <textarea class="form-textarea" id="chapter-note" placeholder="Écris tes notes ici..." style="min-height:240px;"
          oninput="Store.setNote('${chapterId}',this.value)">${Store.getNote(chapterId)}</textarea>
        <div class="text-tertiary text-xs mt-2">💾 Sauvegarde automatique</div>
      </div>`;
  },

  switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId)?.classList.add('active');
    // Trouver et activer le bon bouton
    const tabs = document.querySelectorAll('.tab-btn');
    const tabOrder = ['tab-summary','tab-notions','tab-methods','tab-tips','tab-questions','tab-notes'];
    const idx = tabOrder.indexOf(tabId);
    if (tabs[idx]) tabs[idx].classList.add('active');
  },

  explainNotion(term) {
    Router.navigate('ai', { prompt: `Explique-moi simplement la notion "${term}" en STMG.` });
  },

  explainExamQuestion(question) {
    Router.navigate('ai', { prompt: `Comment répondre à cette question de bac : "${question}" ?` });
  },

  openAIForChapter(chapterId) {
    const ch = this._getChapterById(chapterId);
    Router.navigate('ai', { prompt: `Je révise le chapitre "${ch?.title}". Peux-tu m'aider à mémoriser les points essentiels ?` });
  },

  _getChapterById(chapterId) {
    for (const subject of Object.values(CURRICULUM.subjects)) {
      const ch = subject.chapters.find(c => c.id === chapterId);
      if (ch) return ch;
    }
    return null;
  },

  // ════════════════════════════════════════════════════════════
  // VUE RÉVISIONS — sélection
  // ════════════════════════════════════════════════════════════
  renderRevise() {
    document.getElementById('topbar-title').textContent = 'Révisions';
    const allChapters = this._getAllChapters();

    document.getElementById('revise-chapter-list').innerHTML =
      allChapters.map(ch => this._chapterCard(ch)).join('');
    UI.staggerIn('.chapter-card', 50);
  },

  startMode(mode, chapterId = null) {
    this._selectedMode = mode;
    if (chapterId) {
      Router.navigate('active-revise', { mode, chapterId });
    } else {
      // Afficher le picker
      const allChapters = this._getAllChapters();
      const modeLabels = { flashcards: '🃏 Flashcards', quiz: '🧠 Quiz', truefalse: '✅ Vrai/Faux' };
      UI.modal({
        title: `${modeLabels[mode]} — Choisir un chapitre`,
        size: 'large',
        content: `<div class="chapters-grid">${allChapters.map(ch => `
          <div class="chapter-card" onclick="document.querySelector('.modal-overlay').remove();Router.navigate('active-revise',{mode:'${mode}',chapterId:'${ch.id}'})"
               style="--subject-color:${ch.subjectColor}">
            <div class="chapter-title">${ch.title}</div>
            <div class="text-tertiary text-xs">${ch.subjectName}</div>
          </div>`).join('')}</div>`,
      });
    }
  },

  // ════════════════════════════════════════════════════════════
  // VUE RÉVISION ACTIVE (flashcards / quiz / truefalse)
  // ════════════════════════════════════════════════════════════
  renderActiveRevise({ mode, chapterId }) {
    const subject = Object.values(CURRICULUM.subjects).find(s => s.chapters.some(c => c.id === chapterId));
    const chapter = subject?.chapters.find(c => c.id === chapterId);
    if (!chapter) return;

    document.getElementById('topbar-title').textContent = chapter.title;
    Store.trackChapterVisit(chapterId);

    if (mode === 'flashcards') this._renderFlashcards(chapter, subject);
    else if (mode === 'quiz') this._renderQuiz(chapter, subject);
    else if (mode === 'truefalse') this._renderTrueFalse(chapter, subject);
  },

  // ─── FLASHCARDS ───────────────────────────────────────────
  _renderFlashcards(chapter, subject) {
    const cards = [...chapter.flashcards];
    // Mélanger les cartes
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    let idx = 0;

    const render = () => {
      const card = cards[idx];
      document.getElementById('active-revise-content').innerHTML = `
        <div style="max-width:600px;margin:0 auto;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-6);">
            <button class="btn btn-ghost btn-sm" onclick="Router.back()">← Retour</button>
            <span class="text-secondary text-sm">${idx + 1} / ${cards.length}</span>
          </div>
          ${UI.progressBar(((idx + 1) / cards.length) * 100)}
          <div style="margin:var(--space-8) 0;">
            <div class="flashcard-scene" onclick="this.querySelector('.flashcard').classList.toggle('flipped')">
              <div class="flashcard" id="flashcard">
                <div class="flashcard-face flashcard-front">
                  <div class="flashcard-label">Question</div>
                  <div class="flashcard-content">${card.front}</div>
                  <div class="flashcard-hint">👆 Cliquer pour voir la réponse</div>
                </div>
                <div class="flashcard-face flashcard-back">
                  <div class="flashcard-label">Réponse</div>
                  <div class="flashcard-content">${card.back}</div>
                </div>
              </div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:var(--space-4);">
            <button class="btn btn-secondary btn-lg" onclick="App._fcResult(false,${idx},${JSON.stringify(cards).replace(/"/g,'&quot;')})" id="btn-hard">😅 Difficile</button>
            <button class="btn btn-primary btn-lg" onclick="App._fcResult(true,${idx},${JSON.stringify(cards).replace(/"/g,'&quot;')})" id="btn-easy">✅ Je sais !</button>
          </div>
          ${idx > 0 ? `<div style="text-align:center;margin-top:var(--space-4);">
            <button class="btn btn-ghost btn-sm" onclick="Router.navigate('active-revise',{mode:'flashcards',chapterId:'${chapter.id}'})">🔄 Recommencer</button>
          </div>` : ''}
        </div>`;

      // Keyboard navigation
      const onKey = (e) => {
        if (e.key === ' ' || e.key === 'ArrowDown') {
          document.getElementById('flashcard')?.classList.toggle('flipped');
        } else if (e.key === 'ArrowRight') { this._fcNext(idx, cards, chapter.id, render); document.removeEventListener('keydown', onKey); }
        else if (e.key === '1') { this._fcResult(false, idx, cards, chapter.id, render); document.removeEventListener('keydown', onKey); }
        else if (e.key === '2') { this._fcResult(true, idx, cards, chapter.id, render); document.removeEventListener('keydown', onKey); }
      };
      document.addEventListener('keydown', onKey, { once: true });
    };

    // Stocker pour les callbacks
    this._fcState = { cards, idx: 0, chapter, render };
    render();
  },

  _fcResult(knew, idx, cards, chapterId, render) {
    if (!this._fcState) return;
    this._fcState.idx++;
    if (this._fcState.idx >= cards.length) {
      Store.updateProgress(chapterId, {
        flashcardsReviewed: Store.getProgress(chapterId).flashcardsReviewed + cards.length
      });
      this._showReviseComplete('flashcards', chapterId, cards.length, cards.length);
    } else {
      this._fcState.render();
    }
  },

  _fcNext(idx, cards, chapterId, render) {
    if (!this._fcState) return;
    this._fcState.idx++;
    if (this._fcState.idx < cards.length) this._fcState.render();
  },

  // ─── QUIZ ─────────────────────────────────────────────────
  _renderQuiz(chapter, subject) {
    const questions = [...chapter.quiz];
    // Compléter avec des questions de d'autres chapitres si nécessaire
    if (questions.length < 3) {
      // Ajouter des questions bonus
    }

    // Mélanger
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }

    this._quizState = { questions, idx: 0, correct: 0, answered: false };
    this._renderQuizQuestion(chapter);
  },

  _renderQuizQuestion(chapter) {
    const state = this._quizState;
    if (state.idx >= state.questions.length) {
      Store.recordQuizResult(chapter.id, state.correct, state.questions.length);
      this._showReviseComplete('quiz', chapter.id, state.correct, state.questions.length);
      return;
    }

    const q = state.questions[state.idx];
    const letters = ['A', 'B', 'C', 'D'];

    document.getElementById('active-revise-content').innerHTML = `
      <div class="quiz-container">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-6);">
          <button class="btn btn-ghost btn-sm" onclick="Router.back()">← Retour</button>
          <div style="text-align:right;">
            <div class="text-secondary text-sm">${state.idx + 1} / ${state.questions.length}</div>
            <div class="text-tertiary text-xs">✅ ${state.correct} correct${state.correct > 1 ? 's' : ''}</div>
          </div>
        </div>
        ${UI.progressBar(((state.idx) / state.questions.length) * 100)}
        <div style="margin:var(--space-8) 0;">
          <div class="quiz-question">${q.question}</div>
          <div class="quiz-options" id="quiz-options">
            ${q.options.map((opt, i) => `
              <button class="quiz-option" onclick="App._quizAnswer(${i},${q.correct},'${chapter.id}')" id="opt-${i}">
                <span class="quiz-option-letter">${letters[i]}</span>
                ${opt}
              </button>`).join('')}
          </div>
          <div id="quiz-explanation" style="display:none;"></div>
        </div>
      </div>`;
  },

  _quizAnswer(chosen, correct, chapterId) {
    if (this._quizState.answered) return;
    this._quizState.answered = true;

    const isCorrect = chosen === correct;
    if (isCorrect) this._quizState.correct++;

    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach((opt, i) => {
      opt.classList.add('answered');
      if (i === correct) opt.classList.add('correct');
      else if (i === chosen && !isCorrect) opt.classList.add('wrong');
    });

    const q = this._quizState.questions[this._quizState.idx];
    const expl = document.getElementById('quiz-explanation');
    expl.style.display = 'block';
    expl.innerHTML = `
      <div class="quiz-explanation">
        ${isCorrect ? '✅ Bonne réponse !' : '❌ Mauvaise réponse.'} 
        ${q.explanation ? `<br><br><strong>Explication :</strong> ${q.explanation}` : ''}
      </div>
      <div style="margin-top:var(--space-4);text-align:right;">
        <button class="btn btn-primary" onclick="App._quizNext('${chapterId}')">
          ${this._quizState.idx + 1 < this._quizState.questions.length ? 'Question suivante →' : 'Voir les résultats →'}
        </button>
      </div>`;

    if (isCorrect) {
      setTimeout(() => UI.toast('✅ Bonne réponse !', 'success', 1500), 100);
    }
  },

  _quizNext(chapterId) {
    this._quizState.idx++;
    this._quizState.answered = false;
    const chapter = this._getChapterById(chapterId);
    this._renderQuizQuestion(chapter);
  },

  // ─── VRAI/FAUX ────────────────────────────────────────────
  _renderTrueFalse(chapter, subject) {
    // Générer des assertions vrai/faux depuis les notions
    const assertions = [];
    chapter.content.keyNotions.forEach(n => {
      assertions.push({ text: `${n.term} : "${n.definition}"`, isTrue: true, explanation: `C'est exact ! ${n.example}` });
      // Fausse assertion (modifier légèrement)
      assertions.push({ text: `${n.term} est uniquement applicable aux grandes entreprises.`, isTrue: false, explanation: `Faux ! ${n.term} s'applique à tous types d'organisations.` });
    });

    // Mélanger et limiter
    for (let i = assertions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [assertions[i], assertions[j]] = [assertions[j], assertions[i]];
    }
    const questions = assertions.slice(0, 6);

    this._tfState = { questions, idx: 0, correct: 0 };
    this._renderTFQuestion(chapter);
  },

  _renderTFQuestion(chapter) {
    const state = this._tfState;
    if (state.idx >= state.questions.length) {
      Store.recordQuizResult(chapter.id, state.correct, state.questions.length);
      this._showReviseComplete('truefalse', chapter.id, state.correct, state.questions.length);
      return;
    }

    const q = state.questions[state.idx];
    document.getElementById('active-revise-content').innerHTML = `
      <div style="max-width:560px;margin:0 auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-6);">
          <button class="btn btn-ghost btn-sm" onclick="Router.back()">← Retour</button>
          <span class="text-secondary text-sm">${state.idx + 1} / ${state.questions.length}</span>
        </div>
        ${UI.progressBar(((state.idx) / state.questions.length) * 100)}
        <div style="margin:var(--space-8) 0;">
          <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-tertiary);margin-bottom:var(--space-4);">Vrai ou Faux ?</div>
          <div class="card" style="font-size:1rem;line-height:1.6;padding:var(--space-6);margin-bottom:var(--space-6);">${q.text}</div>
          <div style="display:flex;gap:var(--space-4);">
            <button class="btn btn-lg w-full" style="background:var(--green-soft);color:var(--green);border:1px solid rgba(34,197,94,0.3);"
              onclick="App._tfAnswer(true,'${chapter.id}')">✅ VRAI</button>
            <button class="btn btn-lg w-full" style="background:var(--red-soft);color:var(--red);border:1px solid rgba(239,68,68,0.3);"
              onclick="App._tfAnswer(false,'${chapter.id}')">❌ FAUX</button>
          </div>
          <div id="tf-explanation" style="display:none;margin-top:var(--space-4);"></div>
        </div>
      </div>`;
  },

  _tfAnswer(answer, chapterId) {
    const state = this._tfState;
    const q = state.questions[state.idx];
    const isCorrect = answer === q.isTrue;
    if (isCorrect) state.correct++;

    const expl = document.getElementById('tf-explanation');
    expl.style.display = 'block';
    expl.innerHTML = `
      <div class="quiz-explanation">
        ${isCorrect ? '✅ Correct !' : `❌ Incorrect. C'était ${q.isTrue ? 'VRAI' : 'FAUX'}.`}
        <br><br>${q.explanation}
      </div>
      <div style="margin-top:var(--space-4);text-align:right;">
        <button class="btn btn-primary" onclick="App._tfNext('${chapterId}')">
          ${state.idx + 1 < state.questions.length ? 'Suivant →' : 'Résultats →'}
        </button>
      </div>`;

    // Désactiver les boutons
    document.querySelectorAll('.btn-lg').forEach(b => b.disabled = true);
  },

  _tfNext(chapterId) {
    this._tfState.idx++;
    const chapter = this._getChapterById(chapterId);
    this._renderTFQuestion(chapter);
  },

  // ─── ÉCRAN DE FIN ─────────────────────────────────────────
  _showReviseComplete(mode, chapterId, correct, total) {
    const pct = Math.round((correct / total) * 100);
    const emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    const message = pct >= 80 ? 'Excellent résultat !' : pct >= 60 ? 'Pas mal, continue !' : 'Besoin de revoir ce chapitre.';

    document.getElementById('active-revise-content').innerHTML = `
      <div style="max-width:400px;margin:var(--space-16) auto;text-align:center;">
        <div style="font-size:4rem;margin-bottom:var(--space-4);">${emoji}</div>
        <h2 style="font-family:var(--font-display);font-size:2rem;margin-bottom:var(--space-2);">${message}</h2>
        <div style="font-size:3rem;font-weight:700;color:${pct>=80?'var(--green)':pct>=60?'var(--yellow)':'var(--red)'};margin:var(--space-6) 0;">
          ${correct}/${total}
          <div style="font-size:1rem;font-weight:400;color:var(--text-tertiary);">${pct}% de réussite</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:var(--space-3);">
          <button class="btn btn-primary btn-lg" onclick="Router.navigate('active-revise',{mode:'${mode}',chapterId:'${chapterId}'})">🔄 Recommencer</button>
          <button class="btn btn-secondary" onclick="Router.navigate('chapter',{subjectId:'${chapterId.split('-')[0]}',chapterId:'${chapterId}'})">📖 Revoir le cours</button>
          <button class="btn btn-ghost" onclick="Router.navigate('revise')">← Choisir un autre chapitre</button>
        </div>
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // VUE FICHES PERSONNALISÉES
  // ════════════════════════════════════════════════════════════
  renderCreate() {
    document.getElementById('topbar-title').textContent = 'Mes fiches';
    const cards = Store.getCustomCards();

    if (!cards.length) {
      document.getElementById('custom-cards-list').innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">✏️</div>
          <div class="empty-state-title">Aucune fiche créée</div>
          <div class="empty-state-text">Crée ta première fiche personnalisée. Tu peux coller un cours et l'IA le transforme en fiche de révision.</div>
          <button class="btn btn-primary btn-lg" onclick="App.showCreateCard()">+ Créer ma première fiche</button>
        </div>`;
      return;
    }

    document.getElementById('custom-cards-list').innerHTML = `
      <div class="chapters-grid">
        ${cards.map(card => `
          <div class="card card-interactive" style="position:relative;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-3);">
              <div style="font-size:0.7rem;color:var(--text-tertiary);">${UI.timeAgo(card.createdAt)}</div>
              <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation();App.deleteCard('${card.id}')">🗑</button>
            </div>
            <div style="font-weight:700;margin-bottom:var(--space-2);" onclick="App.viewCustomCard('${card.id}')">${card.title}</div>
            <div class="text-secondary text-sm" onclick="App.viewCustomCard('${card.id}')">${(card.summary || '').substring(0, 100)}...</div>
            <div class="mt-4" onclick="App.viewCustomCard('${card.id}')">
              <span class="text-tertiary text-xs">${card.keyNotions?.length || 0} notions · ${card.flashcards?.length || 0} flashcards</span>
            </div>
          </div>`).join('')}
      </div>`;

    UI.staggerIn('.card', 60);
  },

  showCreateCard() {
    UI.modal({
      title: '✏️ Créer une fiche',
      size: 'large',
      content: `
        <div class="tabs" style="margin-bottom:var(--space-5);">
          <button class="tab-btn active" onclick="App._switchCreateTab('tab-write')">📝 Écrire</button>
          <button class="tab-btn" onclick="App._switchCreateTab('tab-paste')">📋 Coller un cours</button>
          <button class="tab-btn" onclick="App._switchCreateTab('tab-import')">📁 Importer</button>
        </div>

        <div id="tab-write" class="create-tab active">
          <div class="form-group">
            <label class="form-label">Titre de la fiche *</label>
            <input type="text" class="form-input" id="card-title" placeholder="Ex: La stratégie SWOT">
          </div>
          <div class="form-group">
            <label class="form-label">Résumé</label>
            <textarea class="form-textarea" id="card-summary" placeholder="Écris ton résumé..." rows="4"></textarea>
          </div>
          <button class="btn btn-primary w-full" onclick="App._saveManualCard()">💾 Sauvegarder</button>
        </div>

        <div id="tab-paste" class="create-tab" style="display:none;">
          <div class="tip-block tip-info" style="margin-bottom:var(--space-4);">
            <span class="tip-icon">🤖</span>
            <div>Colle ton cours et l'IA le transforme automatiquement en fiche structurée avec notions, flashcards et questions bac.</div>
          </div>
          <div class="form-group">
            <label class="form-label">Titre *</label>
            <input type="text" class="form-input" id="paste-title" placeholder="Titre du cours">
          </div>
          <div class="form-group">
            <label class="form-label">Cours à transformer *</label>
            <textarea class="form-textarea" id="paste-content" placeholder="Colle ici ton cours, tes notes, un texte..." style="min-height:180px;"></textarea>
          </div>
          <button class="btn btn-primary w-full" id="ai-transform-btn" onclick="App._aiTransformCard()">🤖 Transformer avec l'IA</button>
          <div id="ai-transform-status" style="margin-top:var(--space-3);"></div>
        </div>

        <div id="tab-import" class="create-tab" style="display:none;">
          <div class="tip-block tip-warning" style="margin-bottom:var(--space-4);">
            <span class="tip-icon">📁</span>
            <div>Importe un fichier texte (.txt) ou PDF. L'IA créera une fiche automatiquement.</div>
          </div>
          <input type="file" id="file-import" accept=".txt,.pdf,.doc,.docx" style="display:none;" onchange="App._handleFileImport(event)">
          <button class="btn btn-secondary w-full btn-lg" onclick="document.getElementById('file-import').click()">📁 Choisir un fichier</button>
          <div id="file-import-status" style="margin-top:var(--space-3);"></div>
        </div>`,
      actions: []
    });
  },

  _switchCreateTab(tabId) {
    document.querySelectorAll('.create-tab').forEach(t => t.style.display = 'none');
    document.getElementById(tabId).style.display = 'block';
    const tabBtns = document.querySelectorAll('.modal .tab-btn');
    const tabIds = ['tab-write','tab-paste','tab-import'];
    tabBtns.forEach((b, i) => b.classList.toggle('active', tabIds[i] === tabId));
  },

  _saveManualCard() {
    const title   = document.getElementById('card-title')?.value.trim();
    const summary = document.getElementById('card-summary')?.value.trim();
    if (!title) { UI.toast('Le titre est requis', 'error'); return; }

    Store.addCustomCard({ title, summary, keyNotions: [], flashcards: [], examQuestions: [] });
    document.querySelector('.modal-overlay')?.remove();
    UI.toast('Fiche créée ! ✅', 'success');
    this.renderCreate();
  },

  async _aiTransformCard() {
    const title   = document.getElementById('paste-title')?.value.trim();
    const content = document.getElementById('paste-content')?.value.trim();
    if (!title || !content) { UI.toast('Remplis le titre et le contenu', 'error'); return; }

    const btn = document.getElementById('ai-transform-btn');
    const status = document.getElementById('ai-transform-status');
    btn.disabled = true;
    btn.textContent = '⏳ L\'IA travaille...';
    status.innerHTML = '<div class="ai-loading"><div class="ai-pulse"><span></span><span></span><span></span></div><p>Génération de la fiche en cours...</p></div>';

    try {
      const result = await AI.textToFlashcard(content);
      if (result) {
        Store.addCustomCard({ ...result, title: title || result.title });
        document.querySelector('.modal-overlay')?.remove();
        UI.toast('Fiche créée par l\'IA ! 🤖✅', 'success');
        this.renderCreate();
      } else {
        Store.addCustomCard({ title, summary: content.substring(0, 200) + '...', keyNotions: [], flashcards: [] });
        document.querySelector('.modal-overlay')?.remove();
        UI.toast('Fiche créée (texte brut)', 'info');
        this.renderCreate();
      }
    } catch (e) {
      btn.disabled = false;
      btn.textContent = '🤖 Transformer avec l\'IA';
      status.innerHTML = '<div class="tip-block tip-error"><span class="tip-icon">⚠️</span><div>Erreur IA. Vérifier la connexion.</div></div>';
    }
  },

  async _handleFileImport(event) {
    const file = event.target.files[0];
    if (!file) return;

    const status = document.getElementById('file-import-status');
    status.innerHTML = '<div class="text-secondary text-sm">⏳ Lecture du fichier...</div>';

    try {
      const text = await file.text();
      document.getElementById('paste-title').value = file.name.replace(/\.[^.]+$/, '');
      document.getElementById('paste-content').value = text;
      this._switchCreateTab('tab-paste');
      status.innerHTML = '';
      UI.toast(`Fichier chargé : ${file.name}`, 'success');
    } catch (e) {
      status.innerHTML = '<div class="tip-block tip-error"><span>Impossible de lire ce fichier.</span></div>';
    }
  },

  deleteCard(cardId) {
    UI.modal({
      title: 'Supprimer la fiche',
      content: '<p class="text-secondary">Es-tu sûr de vouloir supprimer cette fiche ? Cette action est irréversible.</p>',
      actions: [
        { label: 'Annuler', class: 'btn-secondary', action: 'cancel' },
        { label: '🗑 Supprimer', class: 'btn-danger', action: 'delete', handler: () => {
          Store.deleteCustomCard(cardId);
          UI.toast('Fiche supprimée', 'info');
          this.renderCreate();
        }},
      ]
    });
  },

  viewCustomCard(cardId) {
    const card = Store.getCustomCards().find(c => c.id === cardId);
    if (!card) return;

    UI.modal({
      title: card.title,
      size: 'large',
      content: `
        ${card.summary ? `<p style="color:var(--text-secondary);line-height:1.7;margin-bottom:var(--space-5);">${card.summary}</p>` : ''}
        ${card.keyNotions?.length ? `
          <div class="section-title">💡 Notions</div>
          ${card.keyNotions.map(n => `
            <div class="notion-card">
              <div class="notion-term">${n.term}</div>
              <div class="notion-definition">${n.definition}</div>
              ${n.example ? `<div class="notion-example">${n.example}</div>` : ''}
            </div>`).join('')}` : ''}
        ${card.flashcards?.length ? `
          <div class="section-title mt-6">🃏 Flashcards (${card.flashcards.length})</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-2);">
            ${card.flashcards.map(fc => `
              <div class="card">
                <div style="font-weight:600;margin-bottom:var(--space-2);">Q: ${fc.front}</div>
                <div class="text-secondary">R: ${fc.back}</div>
              </div>`).join('')}
          </div>` : ''}`,
    });
  },

  // ════════════════════════════════════════════════════════════
  // VUE ASSISTANT IA
  // ════════════════════════════════════════════════════════════
  renderAI({ prompt } = {}) {
    document.getElementById('topbar-title').textContent = 'Assistant IA';

    // Initialiser les messages si premiers
    if (!this._aiMessages.length) {
      this._aiMessages = [{
        role: 'ai',
        text: '👋 Bonjour ! Je suis ton assistant IA spécialisé en STMG.\n\nJe peux t\'aider à :\n• Expliquer une notion difficile\n• Résumer un cours\n• Créer des exemples mémorables\n• Préparer une réponse au bac\n• Générer des astuces mnémotechniques\n\nPose-moi ta question !'
      }];
    }

    document.getElementById('ai-panel-container').innerHTML = `
      <div class="ai-panel">
        <div class="ai-header">
          <div class="ai-avatar">🤖</div>
          <div>
            <div class="ai-name">Assistant StudySTMG</div>
            <div class="ai-status">● En ligne</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="App._showApiKeyModal()" title="Configurer la clé API">🔑</button>
          <button class="btn btn-ghost btn-sm" style="margin-left:4px;" onclick="App._clearAIChat()">Effacer</button>
        </div>

        <div class="ai-quick-actions">
          <button class="ai-quick-btn" onclick="App._aiQuick('Explique-moi la différence entre stratégie et tactique en management.')">💡 Stratégie vs Tactique</button>
          <button class="ai-quick-btn" onclick="App._aiQuick('Donne-moi un exemple mémorable du SWOT pour une entreprise que je connais bien.')">📊 Exemple SWOT</button>
          <button class="ai-quick-btn" onclick="App._aiQuick('Crée une astuce mnémotechnique pour retenir les 5 forces de Porter.')">🧠 Astuce Porter</button>
          <button class="ai-quick-btn" onclick="App._aiQuick('Comment rédiger une bonne introduction de dissertation en Management ?')">✍️ Méthode intro</button>
          <button class="ai-quick-btn" onclick="App._aiQuick('Explique le RGPD comme si j\\'avais 15 ans.')">🔒 RGPD simplifié</button>
        </div>

        <div class="ai-messages" id="ai-messages">
          ${this._aiMessages.map(m => `
            <div class="msg msg-${m.role === 'user' ? 'user' : 'ai'}">
              ${m.text.replace(/\n/g, '<br>')}
            </div>`).join('')}
        </div>

        <div class="ai-input-area">
          <textarea class="ai-textarea" id="ai-input" placeholder="Pose ta question..." rows="1"
            onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();App._sendAIMessage();}"
            oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,120)+'px'"></textarea>
          <button class="btn btn-primary" onclick="App._sendAIMessage()">↑</button>
        </div>
      </div>`;

    // Auto-scroll
    const msgs = document.getElementById('ai-messages');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;

    // Si un prompt est passé en paramètre
    if (prompt) {
      setTimeout(() => {
        document.getElementById('ai-input').value = prompt;
        this._sendAIMessage();
      }, 300);
    }
  },

  async _sendAIMessage() {
    const input = document.getElementById('ai-input');
    const text = input?.value.trim();
    if (!text) return;

    input.value = '';
    input.style.height = 'auto';

    this._aiMessages.push({ role: 'user', text });

    const msgs = document.getElementById('ai-messages');
    msgs.innerHTML += `<div class="msg msg-user">${text}</div>
      <div class="msg msg-ai" id="ai-thinking">
        <div class="ai-pulse"><span></span><span></span><span></span></div>
      </div>`;
    msgs.scrollTop = msgs.scrollHeight;

    try {
      const response = await AI.answerQuestion(text);
      this._aiMessages.push({ role: 'ai', text: response });

      const thinking = document.getElementById('ai-thinking');
      if (thinking) thinking.outerHTML = `<div class="msg msg-ai">${response.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code>$1</code>')}</div>`;
      msgs.scrollTop = msgs.scrollHeight;
    } catch (e) {
      const thinking = document.getElementById('ai-thinking');
      const errMsg = AI.getErrorMessage(e);
      if (e.message === 'NO_API_KEY') {
        if (thinking) thinking.outerHTML = `<div class="msg msg-ai">${errMsg} <button class="btn btn-primary btn-sm" style="margin-top:8px;" onclick="App._showApiKeyModal()">🔑 Configurer</button></div>`;
      } else {
        if (thinking) thinking.outerHTML = `<div class="msg msg-ai" style="color:var(--red);">${errMsg}</div>`;
      }
    }
  },

  _aiQuick(prompt) {
    document.getElementById('ai-input').value = prompt;
    this._sendAIMessage();
  },

  _clearAIChat() {
    this._aiMessages = [];
    this.renderAI();
  },

  // ─── Modal configuration clé API ─────────────────────────────────────────
  _showApiKeyModal() {
    const current = AI.hasKey() ? '••••••••••••••••' : '';
    UI.modal({
      title: '🔑 Clé API Anthropic',
      content: `
        <p style="color:var(--text-secondary);margin-bottom:16px;">
          L'assistant IA nécessite une clé API Anthropic gratuite.<br>
          Crée ton compte sur <a href="https://console.anthropic.com" target="_blank" style="color:var(--accent);">console.anthropic.com</a>
          et génère une clé API.
        </p>
        <div class="form-group">
          <label class="form-label">Ta clé API (commence par sk-ant-...)</label>
          <input type="password" id="api-key-input" class="form-input" 
            placeholder="sk-ant-api03-..." value="${current}"
            style="font-family:var(--font-mono);font-size:13px;">
        </div>
        <p style="color:var(--text-tertiary);font-size:12px;margin-top:8px;">
          🔒 La clé est stockée uniquement dans ton navigateur (localStorage). Elle n'est jamais envoyée ailleurs.
        </p>`,
      actions: [
        { label: 'Annuler', class: 'btn-ghost', onclick: 'document.getElementById("ui-modal").remove()' },
        { label: 'Enregistrer', class: 'btn-primary', onclick: `
          const k = document.getElementById('api-key-input').value.trim();
          if (k && k !== '••••••••••••••••') { AI.setKey(k); UI.toast('✅ Clé API enregistrée !', 'success'); }
          document.getElementById('ui-modal').remove();
        `},
      ],
    });
  },

  // ════════════════════════════════════════════════════════════
  // VUE PROGRESSION
  // ════════════════════════════════════════════════════════════
  renderProgress() {
    document.getElementById('topbar-title').textContent = 'Progression';
    const stats = Store.getGlobalStats();
    const allChapters = this._getAllChapters();
    const quizHistory = Store.get(Store.KEYS.QUIZ_HISTORY) || [];

    // Générer les données pour le graphique
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayQuizzes = quizHistory.filter(q => q.date?.startsWith(dateStr));
      const avg = dayQuizzes.length > 0
        ? Math.round(dayQuizzes.reduce((sum, q) => sum + (q.correct / (q.total || 1) * 100), 0) / dayQuizzes.length)
        : 0;
      last7.push({ date: d.toLocaleDateString('fr-FR', {weekday:'short'}), score: avg });
    }

    document.getElementById('progress-content').innerHTML = `
      <!-- Estimation bac grande -->
      <div class="bac-estimate-card" style="margin-bottom:var(--space-8);">
        <div style="font-size:0.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:var(--space-2);">Estimation Bac</div>
        <div class="bac-grade">${stats.bacEstimate}<span class="bac-grade-max">/20</span></div>
        <div class="bac-message">${this._getBacMessage(stats.bacEstimate, stats.activeDays)}</div>
        <div style="margin-top:var(--space-5);display:flex;gap:var(--space-8);justify-content:center;flex-wrap:wrap;">
          <div style="text-align:center;">
            <div style="font-size:1.5rem;font-weight:700;color:var(--text-accent);">${stats.avgMastery}%</div>
            <div class="text-tertiary text-xs">Maîtrise</div>
          </div>
          <div style="text-align:center;">
            <div style="font-size:1.5rem;font-weight:700;color:var(--text-accent);">${stats.avgScore}%</div>
            <div class="text-tertiary text-xs">Score quiz</div>
          </div>
          <div style="text-align:center;">
            <div style="font-size:1.5rem;font-weight:700;color:var(--text-accent);">${stats.activeDays}/7</div>
            <div class="text-tertiary text-xs">Jours actifs</div>
          </div>
          <div style="text-align:center;">
            <div style="font-size:1.5rem;font-weight:700;color:var(--text-accent);">${UI.formatDuration(stats.totalMinutes)}</div>
            <div class="text-tertiary text-xs">Temps total</div>
          </div>
        </div>
      </div>

      <!-- Graphique scores 7j -->
      <div class="chart-wrap" style="margin-bottom:var(--space-6);">
        <div class="chart-title">📊 Score moyen — 7 derniers jours</div>
        ${this._barChart(last7)}
      </div>

      <!-- Progression par matière -->
      <div class="grid-2">
        ${Object.values(CURRICULUM.subjects).map(s => {
          const m = this._subjectMastery(s.id);
          return `
            <div class="card" onclick="Router.navigate('subject',{id:'${s.id}'})" style="cursor:pointer;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-4);">
                <div>
                  <div style="font-size:1.5rem;margin-bottom:4px;">${s.icon}</div>
                  <div style="font-weight:700;">${s.name}</div>
                </div>
                ${UI.masteryRing(m, 56)}
              </div>
              ${s.chapters.map(ch => {
                const p = Store.getProgress(ch.id);
                return `<div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-2);">
                  <div class="text-xs truncate" style="flex:1;color:var(--text-secondary);">${ch.title}</div>
                  <div style="width:80px;">${UI.progressBar(p.masteryLevel || 0)}</div>
                  <div class="text-xs text-tertiary" style="width:28px;text-align:right;">${p.masteryLevel || 0}%</div>
                </div>`;
              }).join('')}
            </div>`;
        }).join('')}
      </div>`;
  },

  _barChart(data) {
    const max = Math.max(...data.map(d => d.score), 1);
    const w = 500; const h = 120; const bw = 48; const gap = 10;
    const bars = data.map((d, i) => {
      const bh = max > 0 ? Math.round((d.score / 100) * h) : 2;
      const x = i * (bw + gap) + 10;
      const y = h - bh;
      const color = d.score >= 70 ? '#22c55e' : d.score >= 50 ? '#f59e0b' : d.score > 0 ? '#ef4444' : '#2a2a32';
      return `
        <rect x="${x}" y="${y}" width="${bw}" height="${Math.max(bh, 2)}" rx="4" fill="${color}" opacity="0.85"/>
        <text x="${x + bw/2}" y="${h + 14}" text-anchor="middle" fill="var(--text-tertiary)" font-size="10">${d.date}</text>
        ${d.score > 0 ? `<text x="${x + bw/2}" y="${y - 4}" text-anchor="middle" fill="${color}" font-size="10" font-weight="600">${d.score}%</text>` : ''}`;
    }).join('');

    return `<svg width="100%" viewBox="0 0 ${10 + data.length * (bw + gap)} ${h + 24}" xmlns="http://www.w3.org/2000/svg">
      ${bars}
    </svg>`;
  },

  // ════════════════════════════════════════════════════════════
  // VUE PLANNING BAC
  // ════════════════════════════════════════════════════════════
  renderPlanning() {
    document.getElementById('topbar-title').textContent = 'Planning Bac';
    const bacDate = Store.getBacDate();
    const daysLeft = Store.getDaysUntilBac();

    if (!bacDate) {
      document.getElementById('planning-content').innerHTML = `
        <div style="max-width:480px;margin:0 auto;text-align:center;padding:var(--space-8) 0;">
          <div style="font-size:3rem;margin-bottom:var(--space-4);">📅</div>
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:var(--space-3);">Configure la date du bac</h2>
          <p class="text-secondary" style="margin-bottom:var(--space-6);">Indique la date de ton bac pour générer un planning personnalisé.</p>
          <div class="form-group">
            <label class="form-label">Date du bac</label>
            <input type="date" class="form-input" id="bac-date-input"
              min="${new Date().toISOString().split('T')[0]}"
              value="${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}">
          </div>
          <button class="btn btn-primary btn-lg w-full" onclick="App._saveBacDate()">🎯 Générer mon planning</button>
        </div>`;
      return;
    }

    const allChapters = this._getAllChapters();
    const weakChapters = allChapters
      .map(ch => ({ ...ch, mastery: Store.getProgress(ch.id).masteryLevel || 0 }))
      .sort((a, b) => a.mastery - b.mastery)
      .slice(0, 5);

    // Générer le planning
    const planning = this._generatePlanning(daysLeft, allChapters);

    document.getElementById('planning-content').innerHTML = `
      <div style="display:flex;align-items:center;gap:var(--space-4);margin-bottom:var(--space-8);flex-wrap:wrap;">
        <div class="bac-estimate-card" style="flex:1;min-width:200px;padding:var(--space-5);">
          <div style="font-size:0.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:0.1em;">Bac dans</div>
          <div style="font-size:3rem;font-weight:700;color:var(--accent);line-height:1;">${daysLeft}</div>
          <div class="text-secondary text-sm">jour${daysLeft > 1 ? 's' : ''}</div>
        </div>
        <div style="flex:2;min-width:240px;">
          <div class="section-title">🚨 Chapitres prioritaires</div>
          ${weakChapters.map(ch => `
            <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-2);">
              <div style="flex:1;font-size:0.875rem;color:var(--text-secondary);">${ch.title}</div>
              <div style="width:80px;">${UI.progressBar(ch.mastery)}</div>
              <div class="text-xs text-tertiary" style="width:28px;">${ch.mastery}%</div>
            </div>`).join('')}
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-4);">
        <h2 class="section-title" style="margin:0;">📅 Planning des révisions</h2>
        <button class="btn btn-secondary btn-sm" onclick="Store.setBacDate(null);App.renderPlanning()">✏️ Changer la date</button>
      </div>

      ${planning.map((day, i) => `
        <div class="planning-day ${i === 0 ? 'today' : ''}">
          <div class="planning-day-label">${i === 0 ? 'Aujourd\'hui' : day.label}</div>
          <div class="planning-tasks">
            ${day.tasks.map(t => `
              <div class="planning-task">
                <div class="planning-task-check" onclick="this.classList.toggle('done');this.textContent=this.classList.contains('done')?'✓':''"></div>
                ${t}
              </div>`).join('')}
          </div>
        </div>`).join('')}`;
  },

  _saveBacDate() {
    const date = document.getElementById('bac-date-input')?.value;
    if (!date) return;
    Store.setBacDate(date);
    this._updateCountdown();
    UI.toast('Planning généré ! 📅', 'success');
    this.renderPlanning();
  },

  _generatePlanning(daysLeft, allChapters) {
    const days = [];
    const weekdays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    const daysToShow = Math.min(daysLeft, 14);

    for (let i = 0; i < daysToShow; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dayName = weekdays[d.getDay() === 0 ? 6 : d.getDay() - 1];
      const dateStr = d.toLocaleDateString('fr-FR', {day:'numeric',month:'short'});

      // Alterner les matières
      const subjIds = Object.keys(CURRICULUM.subjects);
      const subjId = subjIds[i % subjIds.length];
      const subject = CURRICULUM.subjects[subjId];
      const chapterIdx = i % subject.chapters.length;
      const chapter = subject.chapters[chapterIdx];

      const tasks = [
        `📖 ${subject.name} — Relire "${chapter.title}"`,
        `🃏 Flashcards : ${chapter.title} (${chapter.flashcards.length} cartes)`,
        `🧠 Quiz rapide — ${chapter.quiz.length} questions`,
      ];

      if (i % 3 === 0) tasks.push('🤖 Demander à l\'IA d\'expliquer une notion difficile');

      days.push({ label: `${dayName} ${dateStr}`, tasks });
    }

    return days;
  },

  // ════════════════════════════════════════════════════════════
  // VUE FAVORIS
  // ════════════════════════════════════════════════════════════
  renderFavorites() {
    document.getElementById('topbar-title').textContent = 'Favoris';
    const favIds = Store.getFavoriteChapters();
    const allChapters = this._getAllChapters();
    const favChapters = allChapters.filter(ch => favIds.includes(ch.id));

    if (!favChapters.length) {
      document.getElementById('favorites-content').innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⭐</div>
          <div class="empty-state-title">Aucun favori</div>
          <div class="empty-state-text">Clique sur ☆ sur un chapitre pour l'ajouter à tes favoris.</div>
          <button class="btn btn-primary" onclick="Router.navigate('home')">Explorer les chapitres</button>
        </div>`;
      return;
    }

    document.getElementById('favorites-content').innerHTML = `
      <div class="chapters-grid">
        ${favChapters.map(ch => this._chapterCard(ch)).join('')}
      </div>`;
    UI.staggerIn('.chapter-card', 60);
  },
};

// ─── Démarrer l'application ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => App.init());

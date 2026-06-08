/**
 * store.js
 * Gestion de l'état de l'application et persistance localStorage
 * Centralise toutes les données utilisateur
 */

const Store = {
  // ─── Clés localStorage ───────────────────────────────────────────────────
  KEYS: {
    PROGRESS:    'stmg_progress',
    SESSIONS:    'stmg_sessions',
    FAVORITES:   'stmg_favorites',
    NOTES:       'stmg_notes',
    CUSTOM_CARDS:'stmg_custom_cards',
    SETTINGS:    'stmg_settings',
    BAC_DATE:    'stmg_bac_date',
    QUIZ_HISTORY:'stmg_quiz_history',
  },

  // ─── Initialisation ───────────────────────────────────────────────────────
  init() {
    // Créer les structures par défaut si elles n'existent pas
    if (!this.get(this.KEYS.PROGRESS)) {
      this.set(this.KEYS.PROGRESS, {});
    }
    if (!this.get(this.KEYS.SESSIONS)) {
      this.set(this.KEYS.SESSIONS, []);
    }
    if (!this.get(this.KEYS.FAVORITES)) {
      this.set(this.KEYS.FAVORITES, { chapters: [], notions: [] });
    }
    if (!this.get(this.KEYS.NOTES)) {
      this.set(this.KEYS.NOTES, {});
    }
    if (!this.get(this.KEYS.CUSTOM_CARDS)) {
      this.set(this.KEYS.CUSTOM_CARDS, []);
    }
    if (!this.get(this.KEYS.SETTINGS)) {
      this.set(this.KEYS.SETTINGS, {
        theme: 'dark',
        fontSize: 'medium',
        notifications: true,
        soundEffects: false,
      });
    }
    if (!this.get(this.KEYS.QUIZ_HISTORY)) {
      this.set(this.KEYS.QUIZ_HISTORY, []);
    }

    // Démarrer une session
    this.startSession();
  },

  // ─── CRUD localStorage ────────────────────────────────────────────────────
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Store.get error:', e);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Store.set error:', e);
      return false;
    }
  },

  update(key, updater) {
    const current = this.get(key) || {};
    const updated = updater(current);
    return this.set(key, updated);
  },

  // ─── Sessions de travail ─────────────────────────────────────────────────
  startSession() {
    this._sessionStart = Date.now();
  },

  endSession() {
    if (!this._sessionStart) return;
    const duration = Math.floor((Date.now() - this._sessionStart) / 1000 / 60); // en minutes
    if (duration < 1) return; // Ignorer les sessions < 1 min

    this.update(this.KEYS.SESSIONS, sessions => {
      sessions.push({
        date: new Date().toISOString(),
        duration,
        chaptersVisited: this._chaptersVisited || [],
      });
      return sessions.slice(-90); // Garder 90 dernières sessions
    });

    this._sessionStart = Date.now();
    this._chaptersVisited = [];
  },

  trackChapterVisit(chapterId) {
    if (!this._chaptersVisited) this._chaptersVisited = [];
    if (!this._chaptersVisited.includes(chapterId)) {
      this._chaptersVisited.push(chapterId);
    }
  },

  // ─── Progression ─────────────────────────────────────────────────────────
  getProgress(chapterId) {
    const progress = this.get(this.KEYS.PROGRESS) || {};
    return progress[chapterId] || {
      quizCompleted: 0,
      quizTotal: 0,
      quizCorrect: 0,
      flashcardsReviewed: 0,
      lastVisited: null,
      masteryLevel: 0, // 0-100
      streak: 0,
    };
  },

  updateProgress(chapterId, data) {
    this.update(this.KEYS.PROGRESS, progress => {
      const current = progress[chapterId] || {
        quizCompleted: 0, quizTotal: 0, quizCorrect: 0,
        flashcardsReviewed: 0, lastVisited: null, masteryLevel: 0, streak: 0
      };
      progress[chapterId] = { ...current, ...data, lastVisited: new Date().toISOString() };
      return progress;
    });
  },

  recordQuizResult(chapterId, correct, total) {
    const current = this.getProgress(chapterId);
    const newCorrect = current.quizCorrect + correct;
    const newTotal = current.quizTotal + total;
    const rate = newTotal > 0 ? newCorrect / newTotal : 0;
    const mastery = Math.min(100, Math.round(rate * 100 * 0.7 + current.masteryLevel * 0.3));

    this.updateProgress(chapterId, {
      quizCompleted: current.quizCompleted + 1,
      quizTotal: newTotal,
      quizCorrect: newCorrect,
      masteryLevel: mastery,
    });

    // Historique quiz
    this.update(this.KEYS.QUIZ_HISTORY, history => {
      history.push({ chapterId, correct, total, date: new Date().toISOString() });
      return history.slice(-200);
    });
  },

  // ─── Favoris ─────────────────────────────────────────────────────────────
  toggleFavoriteChapter(chapterId) {
    this.update(this.KEYS.FAVORITES, fav => {
      const idx = fav.chapters.indexOf(chapterId);
      if (idx >= 0) fav.chapters.splice(idx, 1);
      else fav.chapters.push(chapterId);
      return fav;
    });
  },

  isFavoriteChapter(chapterId) {
    const fav = this.get(this.KEYS.FAVORITES) || { chapters: [] };
    return fav.chapters.includes(chapterId);
  },

  getFavoriteChapters() {
    const fav = this.get(this.KEYS.FAVORITES) || { chapters: [] };
    return fav.chapters;
  },

  // ─── Notes personnelles ───────────────────────────────────────────────────
  getNote(chapterId) {
    const notes = this.get(this.KEYS.NOTES) || {};
    return notes[chapterId] || '';
  },

  setNote(chapterId, content) {
    this.update(this.KEYS.NOTES, notes => {
      notes[chapterId] = content;
      return notes;
    });
  },

  // ─── Fiches personnalisées ────────────────────────────────────────────────
  getCustomCards() {
    return this.get(this.KEYS.CUSTOM_CARDS) || [];
  },

  addCustomCard(card) {
    this.update(this.KEYS.CUSTOM_CARDS, cards => {
      cards.unshift({ ...card, id: 'custom_' + Date.now(), createdAt: new Date().toISOString() });
      return cards;
    });
  },

  deleteCustomCard(cardId) {
    this.update(this.KEYS.CUSTOM_CARDS, cards => cards.filter(c => c.id !== cardId));
  },

  // ─── Statistiques globales ────────────────────────────────────────────────
  getGlobalStats() {
    const sessions = this.get(this.KEYS.SESSIONS) || [];
    const progress = this.get(this.KEYS.PROGRESS) || {};
    const quizHistory = this.get(this.KEYS.QUIZ_HISTORY) || [];
    const customCards = this.get(this.KEYS.CUSTOM_CARDS) || [];

    const totalMinutes = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    const progressValues = Object.values(progress).map(p => p.masteryLevel || 0);
    const avgMastery = progressValues.length > 0
      ? Math.round(progressValues.reduce((a, b) => a + b, 0) / progressValues.length)
      : 0;

    const recentQuizzes = quizHistory.slice(-20);
    const avgScore = recentQuizzes.length > 0
      ? Math.round(recentQuizzes.reduce((sum, q) => sum + (q.correct / (q.total || 1) * 100), 0) / recentQuizzes.length)
      : 0;

    // Jours actifs (7 derniers jours)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const activeDays = new Set(
      sessions
        .filter(s => new Date(s.date) > sevenDaysAgo)
        .map(s => s.date.split('T')[0])
    ).size;

    // Estimation bac (algorithme simplifié)
    const bacEstimate = this._estimateBacGrade(avgMastery, avgScore, activeDays, totalMinutes);

    return {
      totalMinutes,
      totalHours: Math.floor(totalMinutes / 60),
      avgMastery,
      avgScore,
      activeDays,
      totalQuizzes: quizHistory.length,
      customCardsCount: customCards.length,
      bacEstimate,
      sessionsCount: sessions.length,
    };
  },

  _estimateBacGrade(mastery, score, activeDays, totalMinutes) {
    // Algorithme de scoring pondéré
    const masteryScore  = mastery * 0.35;   // 35% - niveau de maîtrise des chapitres
    const quizScore     = score * 0.30;      // 30% - performance aux quiz
    const regularityScore = Math.min(activeDays / 7 * 100, 100) * 0.20; // 20% - régularité
    const timeScore     = Math.min(totalMinutes / 600 * 100, 100) * 0.15; // 15% - temps de travail

    const total = (masteryScore + quizScore + regularityScore + timeScore) / 100;
    // Mapper sur 20, avec un minimum de 8 et maximum de 19
    return Math.max(8, Math.min(19, Math.round(8 + total * 11)));
  },

  // ─── Planning J-30 ────────────────────────────────────────────────────────
  getBacDate() {
    return this.get(this.KEYS.BAC_DATE);
  },

  setBacDate(date) {
    this.set(this.KEYS.BAC_DATE, date);
  },

  getDaysUntilBac() {
    const bacDate = this.getBacDate();
    if (!bacDate) return null;
    const diff = new Date(bacDate) - new Date();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  },

  // Temps passé aujourd'hui (en minutes)
  getTodayMinutes() {
    const sessions = this.get(this.KEYS.SESSIONS) || [];
    const today = new Date().toISOString().split('T')[0];
    return sessions
      .filter(s => s.date && s.date.startsWith(today))
      .reduce((sum, s) => sum + (s.duration || 0), 0);
  },
};

// Sauvegarder la session quand l'utilisateur quitte
window.addEventListener('beforeunload', () => Store.endSession());
setInterval(() => Store.endSession(), 5 * 60 * 1000); // Checkpoint toutes les 5 min

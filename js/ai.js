/**
 * ai.js
 * Assistant IA intégré utilisant l'API Anthropic (claude-sonnet-4-20250514)
 * 
 * CONFIGURATION :
 *   1. Ouvre le panneau IA dans l'app → clique "Configurer ma clé API"
 *   2. Entre ta clé Anthropic (https://console.anthropic.com)
 *   3. La clé est stockée localement dans ton navigateur (localStorage)
 *
 * ATTENTION : Ne pas exposer une clé API publiquement sur GitHub.
 *   Pour un usage scolaire seul, c'est sans risque si tu n'as pas de carte bancaire liée.
 */

const AI = {
  _model: 'claude-sonnet-4-20250514',
  _baseUrl: 'https://api.anthropic.com/v1/messages',

  // ─── Récupère la clé API stockée ──────────────────────────────────────────
  _getKey() {
    return localStorage.getItem('stmg_api_key') || '';
  },

  // ─── Sauvegarde la clé API ────────────────────────────────────────────────
  setKey(key) {
    localStorage.setItem('stmg_api_key', key.trim());
  },

  // ─── Vérifie si une clé est configurée ───────────────────────────────────
  hasKey() {
    return !!this._getKey();
  },

  // ─── Prompt système pédagogique STMG ─────────────────────────────────────
  _systemPrompt: `Tu es un professeur expert en STMG (Sciences et Technologies du Management et de la Gestion), spécialisé en Management et Sciences de Gestion et Numérique.
Tu t'adresses à des lycéens de Terminale préparant le baccalauréat.
Ton ton est pédagogique, bienveillant, clair et précis.
Tu utilises des exemples concrets et actuels (startups, grandes entreprises françaises, situations du quotidien).
Tu structures toujours tes réponses de façon claire avec des titres, des listes ou des tableaux quand c'est pertinent.
Réponds en français. Sois concis mais complet.`,

  // ─── Appel API principal ──────────────────────────────────────────────────
  async ask(prompt, systemPrompt = null) {
    const key = this._getKey();

    if (!key) {
      throw new Error('NO_API_KEY');
    }

    const system = systemPrompt || this._systemPrompt;

    try {
      const response = await fetch(this._baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: this._model,
          max_tokens: 1000,
          system,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (response.status === 401) throw new Error('INVALID_KEY');
      if (!response.ok) throw new Error(`API_ERROR_${response.status}`);

      const data = await response.json();
      return data.content?.[0]?.text || "Je n'ai pas pu générer une réponse.";
    } catch (error) {
      console.error('AI.ask error:', error);
      throw error;
    }
  },

  // ─── Résumer un cours ─────────────────────────────────────────────────────
  async summarize(text) {
    return this.ask(`Résume ce cours de façon claire et structurée pour un lycéen de Terminale STMG :\n\n${text}`);
  },

  // ─── Expliquer simplement ─────────────────────────────────────────────────
  async explainSimply(notion) {
    return this.ask(`Explique cette notion de façon très simple, comme si j'avais 15 ans : "${notion}". Donne un exemple concret du quotidien.`);
  },

  // ─── Expliquer comme un professeur ───────────────────────────────────────
  async explainLikeTeacher(notion, context = '') {
    return this.ask(`Explique "${notion}" comme un professeur de STMG le ferait en cours. ${context ? 'Contexte : ' + context : ''} Structure ta réponse avec : définition, exemple, points clés à retenir.`);
  },

  // ─── Créer des exemples ───────────────────────────────────────────────────
  async createExamples(notion) {
    return this.ask(`Donne 3 exemples concrets et actuels pour illustrer la notion "${notion}" en Management ou SGN. Explique brièvement chaque exemple.`);
  },

  // ─── Créer un moyen mnémotechnique ───────────────────────────────────────
  async createMnemonic(notion) {
    return this.ask(`Crée un moyen mnémotechnique original et amusant pour retenir "${notion}". Propose une phrase, un acronyme ou une image mentale.`);
  },

  // ─── Générer des exercices ────────────────────────────────────────────────
  async generateExercises(chapter) {
    return this.ask(`Crée 3 exercices de révision de difficulté croissante sur le chapitre "${chapter}" pour préparer le Bac STMG. Inclus les corrigés.`);
  },

  // ─── Transformer un texte brut en fiche structurée ───────────────────────
  async textToFlashcard(text) {
    const prompt = `Transforme ce texte en fiche de révision structurée. 
Réponds UNIQUEMENT en JSON valide, sans commentaire, sans balise markdown.
Format attendu :
{
  "title": "Titre de la fiche",
  "summary": "Résumé en 2-3 phrases",
  "keyNotions": [
    {"term": "Notion clé", "definition": "Définition claire", "example": "Exemple concret"}
  ],
  "methods": ["Méthode ou point important 1", "..."],
  "mnemonics": ["Moyen mnémotechnique si pertinent"]
}

Texte à transformer :
${text}`;

    const raw = await this.ask(prompt, 'Tu es un assistant qui répond uniquement en JSON valide, sans markdown.');
    try {
      const clean = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      return JSON.parse(clean);
    } catch {
      return { title: 'Fiche importée', summary: raw, keyNotions: [], methods: [], mnemonics: [] };
    }
  },

  // ─── Répondre à une question ──────────────────────────────────────────────
  async answerQuestion(question, chapterContext = '') {
    const ctx = chapterContext ? `Contexte du chapitre : ${chapterContext}\n\n` : '';
    return this.ask(`${ctx}Question d'un élève de Terminale STMG : ${question}`);
  },

  // ─── Créer un schéma textuel ──────────────────────────────────────────────
  async createDiagram(notion) {
    return this.ask(`Crée un schéma ou tableau simple en texte pour expliquer "${notion}". Utilise des caractères ASCII ou unicode pour le visualiser clairement.`);
  },

  // ─── Comparer deux notions ────────────────────────────────────────────────
  async compare(notionA, notionB) {
    return this.ask(`Compare "${notionA}" et "${notionB}" dans le cadre du programme STMG. Présente les ressemblances, différences et utilise un tableau comparatif.`);
  },

  // ─── Générer un plan de révision ─────────────────────────────────────────
  async generatePlan(weakChapters, daysLeft) {
    return this.ask(`Un élève de Terminale STMG a ${daysLeft} jours avant le Bac. Ses chapitres les plus faibles sont : ${weakChapters.join(', ')}. Génère un planning de révision efficace et réaliste.`);
  },

  // ─── Message d'erreur lisible pour l'utilisateur ─────────────────────────
  getErrorMessage(error) {
    if (error.message === 'NO_API_KEY') {
      return '🔑 Configure ta clé API Anthropic pour utiliser l\'IA. Clique sur "Configurer" ci-dessus.';
    }
    if (error.message === 'INVALID_KEY') {
      return '❌ Clé API invalide. Vérifie ta clé sur console.anthropic.com';
    }
    if (error.message?.startsWith('API_ERROR')) {
      return `⚠️ Erreur API (${error.message}). Réessaie dans quelques instants.`;
    }
    return '❌ Une erreur est survenue. Vérifie ta connexion internet.';
  },
};

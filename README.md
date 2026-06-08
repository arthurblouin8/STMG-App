# 📚 StudySTMG — Plateforme de révision Terminale STMG

> La meilleure application gratuite pour préparer le Bac STMG (Management & Sciences de Gestion et Numérique)

---

## ✨ Fonctionnalités

- **Fiches de cours** — 10 chapitres complets (Management + SGN) avec résumés, notions, méthodes, erreurs fréquentes
- **Flashcards** — Révision avec retournement 3D, évaluation par difficulté
- **Quiz & Vrai/Faux** — QCM avec explication des réponses, suivi des scores
- **Assistant IA** — Powered by Claude (Anthropic) : explications, exemples, astuces mnémotechniques
- **Création de fiches** — Écriture libre, collage de cours + transformation IA
- **Progression** — Tableau de bord, graphiques, estimation de note au Bac
- **Planning J-30** — Programme de révision personnalisé basé sur tes points faibles
- **Recherche** — Retrouve instantanément n'importe quelle notion
- **Favoris** — Marque les chapitres difficiles

---

## 🚀 Déploiement sur GitHub Pages

### Méthode 1 — Upload direct

1. Crée un compte [GitHub](https://github.com) si tu n'en as pas
2. Crée un nouveau dépôt public (`stmg-app` par exemple)
3. Upload tous les fichiers du projet (glisser-déposer dans l'interface GitHub)
4. Va dans **Settings → Pages → Source : Deploy from a branch → main → / (root)**
5. Ton site sera disponible sur `https://[ton-username].github.io/stmg-app/`

### Méthode 2 — Git (recommandé)

```bash
git init
git add .
git commit -m "Initial commit — StudySTMG"
git branch -M main
git remote add origin https://github.com/[ton-username]/stmg-app.git
git push -u origin main
```

Puis active GitHub Pages dans les Settings du dépôt.

---

## 🔑 Configuration de l'assistant IA (optionnel)

L'IA est propulsée par **Claude (Anthropic)**. Pour l'activer :

1. Crée un compte gratuit sur [console.anthropic.com](https://console.anthropic.com)
2. Génère une **clé API** (onglet API Keys)
3. Dans l'application, va dans **Assistant IA** et clique sur 🔑
4. Colle ta clé API

> **Sécurité** : La clé est stockée uniquement dans ton navigateur (`localStorage`). Elle n'est jamais transmise ailleurs que directement à l'API Anthropic.

> **Coût** : Anthropic offre des crédits gratuits au démarrage. Pour un usage scolaire modéré, le coût est quasi nul (~0,001€ par question).

---

## 📁 Structure du projet

```
stmg-app/
├── index.html          # Shell SPA — point d'entrée
├── css/
│   └── main.css        # Design system complet (variables, composants, animations)
├── js/
│   ├── app.js          # Contrôleur principal, toutes les vues
│   ├── ai.js           # Assistant IA (API Anthropic)
│   ├── store.js        # Persistance localStorage
│   ├── router.js       # Navigation SPA sans rechargement
│   └── ui.js           # Composants UI réutilisables (toast, modal, etc.)
└── data/
    └── curriculum.js   # Programme STMG complet (chapitres, flashcards, quiz)
```

---

## ➕ Ajouter une matière

Édite `data/curriculum.js` et ajoute un objet dans `CURRICULUM.subjects` :

```js
{
  id: 'eco',
  name: 'Économie',
  icon: '📈',
  color: '#34C759',
  chapters: [
    {
      id: 'eco-1',
      title: 'La croissance économique',
      // ... même structure que les chapitres existants
    }
  ]
}
```

C'est tout ! L'application détecte automatiquement la nouvelle matière.

---

## 🛠 Technologies utilisées

- **HTML/CSS/JS pur** — Aucune dépendance, aucun build nécessaire
- **Google Fonts** — Instrument Serif + DM Sans + DM Mono
- **API Anthropic** — claude-sonnet-4-20250514
- **localStorage** — Persistance des données côté client

---

## 📱 Compatibilité

| Plateforme | Support |
|-----------|---------|
| Chrome / Edge | ✅ Optimal |
| Firefox | ✅ Complet |
| Safari (iOS/macOS) | ✅ Complet |
| Mobile Android/iOS | ✅ Responsive |

---

Fait avec ❤️ pour les lycéens STMG

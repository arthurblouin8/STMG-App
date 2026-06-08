/**
 * curriculum.js
 * Données du programme officiel STMG - Management et Sciences de Gestion et Numérique
 * Facilement extensible : ajouter une matière = ajouter un objet dans SUBJECTS
 */

const CURRICULUM = {
  subjects: {
    management: {
      id: "management",
      name: "Management",
      shortName: "Mgt",
      color: "#6366f1",
      gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      icon: "🏢",
      description: "Organisation, stratégie et prise de décision en entreprise",
      chapters: [
        {
          id: "mgt-1",
          title: "Le manager et la direction de l'entreprise",
          theme: "Thème 1 — Les finalités et les parties prenantes de l'entreprise",
          notions: ["Finalité", "Parties prenantes", "Gouvernance", "Responsabilité sociale"],
          difficulty: 2,
          priority: "high",
          content: {
            summary: "Le management est un processus qui consiste à coordonner les ressources d'une organisation pour atteindre des objectifs définis. Le manager joue un rôle central dans la direction, l'animation et le contrôle des activités.",
            keyNotions: [
              { term: "Management", definition: "Ensemble des techniques d'organisation et de gestion d'une entreprise visant à atteindre des objectifs définis.", example: "Apple fixe l'objectif de vendre 200M d'iPhones → mobilise équipes design, production, marketing." },
              { term: "Manager", definition: "Responsable qui planifie, organise, anime et contrôle les ressources d'une unité.", example: "Un directeur commercial qui définit les objectifs de son équipe de vendeurs." },
              { term: "Parties prenantes", definition: "Individus ou groupes qui ont un intérêt dans l'entreprise et qui peuvent influencer ou être influencés par ses décisions.", example: "Actionnaires, salariés, clients, fournisseurs, État, riverains." },
              { term: "Finalité", definition: "Raison d'être fondamentale de l'organisation, sa vocation profonde.", example: "Apple : 'Think Different' - révolutionner l'usage de la technologie." },
              { term: "Gouvernance", definition: "Ensemble des mécanismes par lesquels une entreprise est dirigée et contrôlée.", example: "Conseil d'administration qui contrôle les décisions du PDG." }
            ],
            methods: [
              "Pour identifier les parties prenantes : classer en internes (salariés, actionnaires) et externes (clients, État, fournisseurs)",
              "Pour analyser la finalité : distinguer finalité économique (profit) et finalités sociales/environnementales"
            ],
            commonErrors: [
              "Confondre finalité (raison d'être) et objectif (résultat à atteindre)",
              "Oublier que les parties prenantes peuvent avoir des intérêts contradictoires",
              "Réduire le management à la seule hiérarchie"
            ],
            teacherTips: [
              "Toujours partir d'un exemple concret d'entreprise pour illustrer",
              "La notion de parties prenantes est souvent au cœur des sujets de bac"
            ],
            mnemonics: [
              "POAC = Planifier, Organiser, Animer, Contrôler (les 4 fonctions du manager)",
              "PESTEL pour l'environnement externe des parties prenantes"
            ],
            examQuestions: [
              "Quels sont les rôles du manager selon Mintzberg ?",
              "Comment concilier les intérêts divergents des parties prenantes ?",
              "Pourquoi la finalité d'une entreprise ne se réduit-elle pas au profit ?"
            ]
          },
          flashcards: [
            { front: "Définir le management", back: "Processus de coordination des ressources humaines, financières et matérielles pour atteindre les objectifs d'une organisation." },
            { front: "Quels sont les 4 rôles du manager ?", back: "Planifier / Organiser / Animer / Contrôler (POAC)" },
            { front: "Différence finalité vs objectif", back: "Finalité = raison d'être permanente (ex: révolutionner la tech). Objectif = résultat mesurable à atteindre (ex: 20% de croissance en 2025)" },
            { front: "Citer 3 parties prenantes internes", back: "Actionnaires, salariés, dirigeants" },
            { front: "Citer 3 parties prenantes externes", back: "Clients, fournisseurs, État / collectivités" }
          ],
          quiz: [
            { question: "Parmi ces éléments, lequel N'EST PAS une partie prenante ?", options: ["Les actionnaires", "Les fournisseurs", "Le chiffre d'affaires", "Les salariés"], correct: 2, explanation: "Le chiffre d'affaires est un indicateur financier, pas un acteur. Les parties prenantes sont des individus ou groupes." },
            { question: "La finalité d'une entreprise correspond à :", options: ["Son résultat annuel", "Sa raison d'être profonde", "Son objectif trimestriel", "Son budget prévisionnel"], correct: 1, explanation: "La finalité est la vocation permanente de l'organisation, différente des objectifs ponctuels." },
            { question: "La gouvernance d'entreprise désigne :", options: ["Le marketing de l'entreprise", "Les mécanismes de direction et contrôle", "La gestion des ressources humaines", "La stratégie commerciale"], correct: 1, explanation: "La gouvernance regroupe les règles et mécanismes par lesquels une entreprise est dirigée et contrôlée." }
          ]
        },
        {
          id: "mgt-2",
          title: "La prise de décision dans l'organisation",
          theme: "Thème 2 — La stratégie et les décisions managériales",
          notions: ["Décision", "Rationalité limitée", "Types de décisions", "Processus décisionnel"],
          difficulty: 3,
          priority: "high",
          content: {
            summary: "La prise de décision est au cœur du management. Les managers doivent choisir entre différentes options en tenant compte de l'information disponible, du temps et des ressources. Herbert Simon a montré que la rationalité des décideurs est toujours limitée.",
            keyNotions: [
              { term: "Décision stratégique", definition: "Décision engageant l'entreprise sur le long terme, prise par la direction générale.", example: "Renault décide de s'allier avec Nissan pour créer l'Alliance." },
              { term: "Décision tactique", definition: "Décision de moyen terme prise par les cadres intermédiaires pour adapter les ressources aux objectifs.", example: "Un directeur régional décide d'embaucher 5 commerciaux supplémentaires." },
              { term: "Décision opérationnelle", definition: "Décision quotidienne et routinière prise par les managers de proximité.", example: "Un chef d'équipe planifie les congés de la semaine." },
              { term: "Rationalité limitée", definition: "Concept de Simon selon lequel les décideurs ne peuvent pas être parfaitement rationnels car ils ont une information incomplète, des capacités cognitives limitées et du temps contraint.", example: "Un recruteur choisit le premier candidat 'satisfaisant' plutôt que le meilleur candidat possible." }
            ],
            methods: [
              "Méthode PDCA (Plan, Do, Check, Act) pour structurer une décision",
              "Arbre de décision : cartographier les options et leurs conséquences"
            ],
            commonErrors: [
              "Confondre décision stratégique et tactique",
              "Oublier Simon dans l'analyse de la prise de décision",
              "Ne pas distinguer le niveau hiérarchique du type de décision"
            ],
            teacherTips: ["La rationalité limitée de Simon est un concept clé très souvent interrogé au bac"],
            mnemonics: ["STO = Stratégique (sommet), Tactique (milieu), Opérationnelle (terrain)"],
            examQuestions: ["En quoi la rationalité du décideur est-elle limitée ?", "Comment classer les différents types de décisions ?"]
          },
          flashcards: [
            { front: "Qu'est-ce que la rationalité limitée ?", back: "Concept de Simon : les décideurs ont une information incomplète, des capacités cognitives limitées et un temps contraint. Ils cherchent une solution 'satisfaisante' et non optimale." },
            { front: "Différence décision stratégique / opérationnelle", back: "Stratégique = long terme, sommet hiérarchique, engage l'avenir. Opérationnelle = court terme, terrain, routinière." },
            { front: "Qui prend les décisions tactiques ?", back: "Les cadres intermédiaires (middle management)" }
          ],
          quiz: [
            { question: "Herbert Simon est connu pour le concept de :", options: ["Benchmarking", "Rationalité limitée", "Management participatif", "Lean management"], correct: 1, explanation: "Simon a démontré que les décideurs ne peuvent pas être parfaitement rationnels. Ils cherchent une solution 'satisfaisante'." },
            { question: "Une décision de planifier les horaires d'une équipe pour la semaine est :", options: ["Stratégique", "Tactique", "Opérationnelle", "Financière"], correct: 2, explanation: "C'est une décision quotidienne et routinière = décision opérationnelle." }
          ]
        },
        {
          id: "mgt-3",
          title: "Les structures organisationnelles",
          theme: "Thème 3 — L'organisation de l'entreprise",
          notions: ["Structure fonctionnelle", "Structure divisionnelle", "Structure matricielle", "Organigramme", "Délégation", "Centralisation"],
          difficulty: 3,
          priority: "high",
          content: {
            summary: "La structure d'une organisation détermine la façon dont sont réparties les responsabilités et dont circulent les informations. Il n'existe pas de structure idéale : chaque entreprise choisit selon sa taille, son environnement et sa stratégie.",
            keyNotions: [
              { term: "Structure fonctionnelle", definition: "Organisation par grandes fonctions (production, commercial, finance, RH). Adaptée aux PME.", example: "Une PME avec directeurs Production, Commercial, Finance, RH." },
              { term: "Structure divisionnelle", definition: "Organisation par divisions (produits, marchés, zones géographiques). Adaptée aux grandes entreprises diversifiées.", example: "L'Oréal organisée en divisions : Grand Public, Luxe, Cosmétique Active." },
              { term: "Structure matricielle", definition: "Croise fonctions et projets. Chaque salarié a deux supérieurs hiérarchiques.", example: "Airbus : direction par métier (ingénierie, production) ET par programme d'avion (A320, A350)." },
              { term: "Délégation", definition: "Transfert d'une partie du pouvoir de décision d'un supérieur à un subordonné.", example: "Un PDG délègue la gestion RH au DRH." },
              { term: "Centralisation", definition: "Concentration du pouvoir de décision au sommet de la hiérarchie.", example: "McDonald's : les procédures sont décidées au siège mondial." }
            ],
            methods: ["Pour analyser une structure : identifier le nombre de niveaux hiérarchiques, l'étendue du contrôle, le degré de centralisation"],
            commonErrors: ["Confondre structure fonctionnelle et divisionnelle", "Oublier les avantages ET inconvénients de chaque structure"],
            teacherTips: ["Toujours présenter les avantages ET les inconvénients de chaque structure"],
            mnemonics: ["FDM = Fonctionnelle (fonctions), Divisionnelle (divisions/produits), Matricielle (matrice fonctions × projets)"],
            examQuestions: ["Quels sont les critères de choix d'une structure organisationnelle ?", "Avantages et limites de la structure matricielle ?"]
          },
          flashcards: [
            { front: "Structure fonctionnelle : définition", back: "Organisation par grandes fonctions (production, commercial, finance, RH). Adaptée aux PME avec une gamme de produits limitée." },
            { front: "Avantage de la structure divisionnelle", back: "Flexibilité, adaptation à chaque marché/produit, responsabilisation des managers de division." },
            { front: "Inconvénient de la structure matricielle", back: "Double hiérarchie source de conflits, complexité de coordination, coûts élevés." }
          ],
          quiz: [
            { question: "L'Oréal est organisé en 'Grand Public', 'Luxe', 'Cosmétique Active'. C'est une structure :", options: ["Fonctionnelle", "Matricielle", "Divisionnelle", "Horizontale"], correct: 2, explanation: "L'organisation par divisions de produits/marchés est une structure divisionnelle." }
          ]
        },
        {
          id: "mgt-4",
          title: "Le management des ressources humaines",
          theme: "Thème 4 — La gestion des ressources humaines",
          notions: ["Motivation", "Recrutement", "Formation", "Rémunération", "GPEC", "Leadership"],
          difficulty: 2,
          priority: "medium",
          content: {
            summary: "La GRH vise à gérer les ressources humaines de façon à ce que l'entreprise atteigne ses objectifs tout en répondant aux attentes des salariés. La motivation, le recrutement, la formation et la gestion des carrières sont les leviers essentiels.",
            keyNotions: [
              { term: "GPEC", definition: "Gestion Prévisionnelle des Emplois et des Compétences : anticiper l'évolution des besoins en ressources humaines.", example: "Avant le déploiement d'un ERP, former les salariés aux nouveaux outils." },
              { term: "Pyramide de Maslow", definition: "Hiérarchie des besoins humains : physiologique, sécurité, appartenance, estime, accomplissement.", example: "Un salarié bien payé (besoin physiologique) mais sans reconnaissance (estime) sera démotivé." },
              { term: "Leadership transformationnel", definition: "Style de leadership qui inspire et motive les collaborateurs en leur donnant une vision ambitieuse.", example: "Steve Jobs inspirant ses équipes à 'changer le monde'." }
            ],
            methods: ["Entretien annuel d'évaluation : méthode SMART pour fixer les objectifs"],
            commonErrors: ["Confondre management et leadership", "Oublier les théories de la motivation (Maslow, Herzberg) dans une analyse RH"],
            teacherTips: ["La GPEC est souvent au programme des sujets de cas pratiques"],
            mnemonics: ["PSBEA = Physiologique, Sécurité, Besoin d'appartenance, Estime, Accomplissement (Maslow)"],
            examQuestions: ["Comment fidéliser les salariés ?", "Quels sont les outils de motivation non financière ?"]
          },
          flashcards: [
            { front: "Qu'est-ce que la GPEC ?", back: "Gestion Prévisionnelle des Emplois et des Compétences : anticiper les besoins futurs en ressources humaines pour adapter les effectifs et compétences." },
            { front: "Les 5 niveaux de Maslow", back: "1. Besoins physiologiques → 2. Sécurité → 3. Appartenance → 4. Estime → 5. Accomplissement de soi" }
          ],
          quiz: [
            { question: "La GPEC permet à l'entreprise de :", options: ["Fixer les salaires", "Anticiper les besoins en compétences", "Réduire les charges sociales", "Gérer la trésorerie"], correct: 1, explanation: "La GPEC est un outil de gestion prévisionnelle qui anticipe l'évolution des emplois et des compétences." }
          ]
        },
        {
          id: "mgt-5",
          title: "La stratégie d'entreprise",
          theme: "Thème 5 — Les orientations stratégiques",
          notions: ["Diagnostic stratégique", "SWOT", "Avantage concurrentiel", "Porter", "Stratégies génériques", "BCG"],
          difficulty: 4,
          priority: "high",
          content: {
            summary: "La stratégie consiste à définir les orientations à long terme de l'entreprise. Elle repose sur un diagnostic interne et externe et aboutit à des choix stratégiques (domination par les coûts, différenciation, focalisation).",
            keyNotions: [
              { term: "Analyse SWOT", definition: "Forces / Faiblesses (internes) + Opportunités / Menaces (externes). Outil de diagnostic stratégique.", example: "Tesla : Force = technologie batterie, Faiblesse = coûts, Opportunité = marché VE en croissance, Menace = concurrence BYD." },
              { term: "Avantage concurrentiel", definition: "Caractéristique permettant à l'entreprise de surpasser durablement ses concurrents.", example: "Amazon : avantage concurrentiel par les coûts (logistique ultra-efficiente)." },
              { term: "Les 5 forces de Porter", definition: "Modèle analysant l'intensité concurrentielle : concurrents directs, nouveaux entrants, substituts, pouvoir fournisseurs, pouvoir clients.", example: "Uber face au pouvoir des chauffeurs (fournisseurs) et à la menace des substituts (transports en commun)." },
              { term: "Matrice BCG", definition: "Outil d'analyse du portefeuille de produits : Stars, Vaches à lait, Dilemmes, Poids morts.", example: "iPhone = Star d'Apple (fort marché, forte croissance). iPod = Poids mort (déclin)." }
            ],
            methods: ["Réaliser un SWOT : 1. Analyser l'environnement externe (PESTEL), 2. Évaluer les ressources internes", "Matrice BCG : axe X = part de marché relative, axe Y = taux de croissance du marché"],
            commonErrors: ["Inverser forces/faiblesses et opportunités/menaces dans le SWOT", "Confondre les 5 forces de Porter avec le SWOT"],
            teacherTips: ["Le SWOT et la matrice BCG sont INCONTOURNABLES au bac. Les maîtriser parfaitement."],
            mnemonics: ["SWOT = Strengths, Weaknesses, Opportunities, Threats", "BCG : Étoile (haut/haut), Vache (haut/bas), Dilemme (bas/haut), Poids mort (bas/bas)"],
            examQuestions: ["Comment construire un diagnostic SWOT ?", "Quelles sont les stratégies génériques de Porter ?", "Comment analyser un portefeuille de produits avec la matrice BCG ?"]
          },
          flashcards: [
            { front: "SWOT : que signifient les lettres ?", back: "S = Strengths (Forces internes) / W = Weaknesses (Faiblesses internes) / O = Opportunities (Opportunités externes) / T = Threats (Menaces externes)" },
            { front: "Quels sont les 4 quadrants de la matrice BCG ?", back: "⭐ Stars (fort marché + forte croissance) / 🐄 Vaches à lait (fort marché + faible croissance) / ❓ Dilemmes (faible marché + forte croissance) / 💀 Poids morts (faible marché + faible croissance)" },
            { front: "Les 3 stratégies génériques de Porter", back: "1. Domination par les coûts (ex: Ikea) / 2. Différenciation (ex: Apple) / 3. Focalisation/niche (ex: Ferrari)" }
          ],
          quiz: [
            { question: "Dans la matrice BCG, un produit avec forte part de marché et faible croissance est :", options: ["Une Star", "Une Vache à lait", "Un Dilemme", "Un Poids mort"], correct: 1, explanation: "Forte part de marché + marché mature (faible croissance) = Vache à lait. Elle génère du cash avec peu d'investissement." },
            { question: "L'analyse SWOT intègre comme données EXTERNES :", options: ["Les forces et les faiblesses", "Les opportunités et les menaces", "Les ressources et les compétences", "Le chiffre d'affaires et la marge"], correct: 1, explanation: "SWOT = Forces/Faiblesses (INTERNES à l'entreprise) + Opportunités/Menaces (EXTERNES à l'entreprise)." }
          ]
        }
      ]
    },
    sgn: {
      id: "sgn",
      name: "Sciences de Gestion et Numérique",
      shortName: "SGN",
      color: "#06b6d4",
      gradient: "linear-gradient(135deg, #06b6d4, #0891b2)",
      icon: "💻",
      description: "Information, décision et systèmes d'information dans l'entreprise",
      chapters: [
        {
          id: "sgn-1",
          title: "L'information et la décision",
          theme: "Thème 1 — L'information dans la prise de décision",
          notions: ["Information", "Système d'information", "Qualité de l'information", "Veille"],
          difficulty: 2,
          priority: "high",
          content: {
            summary: "L'information est une ressource stratégique pour l'entreprise. Un système d'information (SI) collecte, traite, stocke et diffuse les informations nécessaires à la prise de décision. La qualité de l'information conditionne la qualité des décisions.",
            keyNotions: [
              { term: "Système d'information (SI)", definition: "Ensemble des ressources (humaines, techniques, organisationnelles) permettant de collecter, traiter, stocker et diffuser les informations dans l'organisation.", example: "Le logiciel SAP utilisé par Total pour gérer ses achats, stocks et comptabilité." },
              { term: "Donnée", definition: "Fait brut non interprété.", example: "'1500' est une donnée. '1500 clients ce mois-ci, soit +15%' est une information." },
              { term: "Information", definition: "Donnée traitée et mise en contexte qui a une signification pour son destinataire.", example: "'Le chiffre d'affaires a progressé de 12% au T3' est une information utile pour les dirigeants." },
              { term: "Qualité de l'information", definition: "Une information de qualité est fiable, pertinente, disponible, exhaustive et à jour.", example: "Un rapport de ventes mis à jour en temps réel est plus utile qu'un rapport mensuel." },
              { term: "Veille informationnelle", definition: "Surveillance systématique de l'environnement pour détecter les informations utiles à la prise de décision.", example: "Surveiller les lancements de produits des concurrents pour anticiper et réagir." }
            ],
            methods: ["Évaluer la qualité d'une information : FPAD = Fiable, Pertinente, Accessible, à Disposition"],
            commonErrors: ["Confondre donnée et information", "Oublier les critères de qualité de l'information"],
            teacherTips: ["La distinction donnée/information/connaissance est fondamentale"],
            mnemonics: ["FPAD = Fiable, Pertinente, Accessible, Disponible (qualité de l'information)"],
            examQuestions: ["Pourquoi l'information est-elle une ressource stratégique ?", "Quels sont les critères de qualité d'une information ?"]
          },
          flashcards: [
            { front: "Différence donnée / information", back: "Donnée = fait brut non interprété (ex: '1500'). Information = donnée traitée et contextualisée (ex: '1500 ventes en hausse de 15%')." },
            { front: "Définir un Système d'Information", back: "Ensemble des ressources (humaines, techniques, organisationnelles) permettant de collecter, traiter, stocker et diffuser les informations dans l'organisation." },
            { front: "Les critères de qualité de l'information (FPAD)", back: "Fiable / Pertinente / Accessible / Disponible (à jour)" }
          ],
          quiz: [
            { question: "Le chiffre '15000' est :", options: ["Une information", "Une donnée", "Un système d'information", "Une connaissance"], correct: 1, explanation: "15000 seul, sans contexte, est une donnée brute. Contextualisé ('15000 visiteurs cette semaine, +10%'), ça devient une information." },
            { question: "La veille informationnelle consiste à :", options: ["Former les salariés à l'informatique", "Surveiller l'environnement pour détecter les infos utiles", "Sauvegarder les données de l'entreprise", "Contrôler l'utilisation d'internet"], correct: 1, explanation: "La veille est une surveillance systématique de l'environnement (concurrents, marché, technologie) pour anticiper les changements." }
          ]
        },
        {
          id: "sgn-2",
          title: "Le numérique dans les organisations",
          theme: "Thème 2 — La transformation numérique",
          notions: ["Transformation numérique", "Cloud computing", "Big Data", "Intelligence artificielle", "Cybersécurité"],
          difficulty: 3,
          priority: "high",
          content: {
            summary: "La transformation numérique bouleverse les modèles économiques et les modes de travail. Le cloud, le big data et l'intelligence artificielle créent de nouvelles opportunités mais aussi de nouveaux risques (cybersécurité, protection des données).",
            keyNotions: [
              { term: "Transformation numérique", definition: "Intégration des technologies numériques dans toutes les dimensions de l'organisation, transformant les processus, la culture et la création de valeur.", example: "Les banques remplaçant les agences physiques par des applications mobiles." },
              { term: "Cloud computing", definition: "Accès à des ressources informatiques (stockage, puissance de calcul, logiciels) via internet, à la demande.", example: "Google Drive, Microsoft 365, Salesforce. L'entreprise ne possède plus ses serveurs." },
              { term: "Big Data", definition: "Grandes masses de données variées, générées rapidement, nécessitant des outils spéciaux pour être traitées et valorisées (3V : Volume, Vitesse, Variété).", example: "Netflix analyse 100M de profils pour personnaliser ses recommandations." },
              { term: "Intelligence Artificielle", definition: "Ensemble de techniques permettant à des machines d'effectuer des tâches qui nécessitent normalement l'intelligence humaine.", example: "Chatbots de service client, détection de fraude bancaire, voitures autonomes." },
              { term: "RGPD", definition: "Règlement Général sur la Protection des Données : cadre légal européen régissant la collecte et l'utilisation des données personnelles.", example: "Bandeau cookies sur les sites web, droit à l'oubli sur Google." }
            ],
            methods: ["Analyser un risque numérique : Probabilité × Impact × Détectabilité"],
            commonErrors: ["Confondre cloud public, privé et hybride", "Oublier le RGPD dans toute question sur les données personnelles"],
            teacherTips: ["Le RGPD et la cybersécurité sont de plus en plus au cœur des sujets actuels"],
            mnemonics: ["3V du Big Data = Volume, Vitesse, Variété"],
            examQuestions: ["Quels sont les enjeux du cloud computing pour une PME ?", "Pourquoi le RGPD est-il important pour les entreprises ?"]
          },
          flashcards: [
            { front: "Les 3V du Big Data", back: "Volume (grande quantité), Vitesse (génération rapide), Variété (données structurées et non structurées : texte, images, vidéo...)" },
            { front: "Qu'est-ce que le RGPD ?", back: "Règlement Général sur la Protection des Données (UE, 2018). Encadre la collecte, le traitement et le stockage des données personnelles. Droits : accès, rectification, oubli, portabilité." },
            { front: "Avantages du cloud computing", back: "Réduction des coûts IT, flexibilité/scalabilité, accès depuis n'importe où, maintenance assurée par le prestataire, mises à jour automatiques." }
          ],
          quiz: [
            { question: "RGPD signifie :", options: ["Règle Générale de Protection des Données", "Règlement Général sur la Protection des Données", "Registre Global de Protection des Données", "Réseau de Gestion et Protection des Données"], correct: 1, explanation: "RGPD = Règlement Général sur la Protection des Données. Entré en vigueur en mai 2018, il protège les données personnelles des citoyens européens." },
            { question: "Le Big Data se caractérise par les 3V. Lesquels ?", options: ["Valeur, Volume, Vision", "Volume, Vitesse, Variété", "Valeur, Vitesse, Vérité", "Vision, Variété, Volume"], correct: 1, explanation: "Les 3V du Big Data = Volume (grande quantité de données), Vitesse (générées rapidement), Variété (types multiples : texte, image, son, vidéo)." }
          ]
        },
        {
          id: "sgn-3",
          title: "La gestion de la relation client (CRM)",
          theme: "Thème 3 — Les outils de gestion numérique",
          notions: ["CRM", "Fidélisation", "Segmentation client", "Marketing digital", "E-commerce"],
          difficulty: 2,
          priority: "medium",
          content: {
            summary: "Le CRM (Customer Relationship Management) est une stratégie et un outil permettant de gérer et d'optimiser les relations avec les clients. Il vise à fidéliser les clients existants et à en acquérir de nouveaux.",
            keyNotions: [
              { term: "CRM (GRC)", definition: "Customer Relationship Management / Gestion de la Relation Client : ensemble des outils et stratégies visant à gérer, analyser et améliorer les interactions avec les clients.", example: "Salesforce permet à une équipe commerciale de suivre tous ses prospects et clients." },
              { term: "Segmentation client", definition: "Division des clients en groupes homogènes selon des critères (âge, comportement, valeur).", example: "Fnac segmente ses clients : Adhérents, Occasionnels, Inactifs → offres différenciées." },
              { term: "Tunnel de vente", definition: "Modélisation du parcours client de la prise de conscience à l'achat : Sensibilisation → Intérêt → Désir → Action.", example: "Publicité Facebook (sensibilisation) → page produit (intérêt) → panier (désir) → paiement (action)." }
            ],
            methods: ["Calculer le taux de rétention = (clients fin période - nouveaux clients) / clients début période × 100"],
            commonErrors: ["Confondre CRM logiciel et CRM stratégie", "Réduire la fidélisation aux seules réductions de prix"],
            teacherTips: ["Le CRM est souvent illustré par des cas concrets Salesforce, HubSpot"],
            mnemonics: ["AIDA = Awareness (sensibilisation), Interest (intérêt), Desire (désir), Action"],
            examQuestions: ["Pourquoi fidéliser coûte moins cher qu'acquérir un nouveau client ?", "Comment utiliser un CRM pour améliorer la satisfaction client ?"]
          },
          flashcards: [
            { front: "CRM : définition", back: "Customer Relationship Management. Stratégie + outils pour gérer, analyser et améliorer les interactions avec les clients. Objectif : fidéliser et maximiser la valeur client." },
            { front: "Le modèle AIDA", back: "Awareness (Sensibilisation) → Interest (Intérêt) → Desire (Désir) → Action (Achat). Modélise le parcours d'achat du client." }
          ],
          quiz: [
            { question: "Un CRM est principalement utilisé pour :", options: ["Gérer la comptabilité", "Gérer les relations clients", "Contrôler la production", "Gérer les stocks"], correct: 1, explanation: "CRM = Customer Relationship Management. C'est un outil de gestion de la relation client." }
          ]
        },
        {
          id: "sgn-4",
          title: "Les ERP et la gestion intégrée",
          theme: "Thème 4 — Les systèmes d'information intégrés",
          notions: ["ERP", "Intégration des processus", "Base de données", "Workflow", "Tableaux de bord"],
          difficulty: 3,
          priority: "medium",
          content: {
            summary: "Les ERP (Enterprise Resource Planning) sont des logiciels intégrés qui centralisent toutes les données et processus de l'entreprise dans un système unique. Ils permettent une vision globale et en temps réel de l'activité.",
            keyNotions: [
              { term: "ERP (PGI)", definition: "Enterprise Resource Planning / Progiciel de Gestion Intégré : logiciel unique centralisant toutes les données des fonctions de l'entreprise (finance, RH, production, achats, ventes).", example: "SAP, Oracle, Microsoft Dynamics. Un ERP permet à la comptabilité de voir les commandes en temps réel." },
              { term: "Base de données relationnelle", definition: "Système de stockage structuré des données sous forme de tables liées entre elles.", example: "Table CLIENTS liée à la table COMMANDES via l'identifiant client." },
              { term: "Tableau de bord (KPI)", definition: "Outil de pilotage présentant les indicateurs clés de performance pour aider la prise de décision.", example: "Dashboard avec CA mensuel, taux de satisfaction client, délai moyen de livraison." }
            ],
            methods: ["KPI pertinent = mesurable, accessible, lié à un objectif stratégique"],
            commonErrors: ["Confondre ERP et CRM", "Oublier que l'ERP centralise TOUTES les fonctions"],
            teacherTips: ["Exemple SAP est incontournable. La migration vers un ERP est un sujet de cas pratique fréquent."],
            mnemonics: ["ERP = EVERY Resource Planned (toutes les ressources planifiées)"],
            examQuestions: ["Quels sont les avantages et inconvénients d'un ERP ?", "Comment un ERP améliore-t-il la prise de décision ?"]
          },
          flashcards: [
            { front: "ERP : définition et exemples", back: "Enterprise Resource Planning (PGI en français). Logiciel intégré centralisant toutes les données de l'entreprise. Exemples : SAP, Oracle, Microsoft Dynamics." },
            { front: "Avantages d'un ERP", back: "1. Unicité de l'information (une seule base de données) / 2. Vision en temps réel / 3. Suppression des ressaisies / 4. Meilleure coordination inter-services" },
            { front: "Inconvénients d'un ERP", back: "1. Coût élevé d'installation / 2. Formation longue des utilisateurs / 3. Rigidité des processus / 4. Dépendance à l'éditeur" }
          ],
          quiz: [
            { question: "SAP est un exemple de :", options: ["CRM", "ERP", "Cloud", "Big Data"], correct: 1, explanation: "SAP est le leader mondial des ERP (Enterprise Resource Planning), logiciels intégrés de gestion d'entreprise." }
          ]
        },
        {
          id: "sgn-5",
          title: "La cybersécurité et les risques numériques",
          theme: "Thème 5 — La sécurité des systèmes d'information",
          notions: ["Menaces numériques", "Politique de sécurité", "Chiffrement", "RGPD", "Continuité d'activité"],
          difficulty: 3,
          priority: "high",
          content: {
            summary: "La cybersécurité est devenue un enjeu stratégique majeur pour toutes les organisations. Les menaces (ransomware, phishing, DDoS) peuvent paralyser une entreprise. Une politique de sécurité rigoureuse est indispensable.",
            keyNotions: [
              { term: "Ransomware", definition: "Logiciel malveillant qui chiffre les données d'une organisation et demande une rançon pour les déchiffrer.", example: "L'attaque de l'hôpital de Corbeil-Essonnes en 2022, paralysant tout le système informatique." },
              { term: "Phishing", definition: "Technique d'escroquerie consistant à se faire passer pour un organisme de confiance afin de récupérer des informations confidentielles.", example: "Email frauduleux imitant l'Assurance Maladie pour récupérer des identifiants." },
              { term: "Chiffrement", definition: "Technique de sécurisation transformant des données lisibles en données illisibles sans clé de déchiffrement.", example: "HTTPS sur les sites web. Les données de paiement en ligne sont chiffrées." },
              { term: "PRA / PCA", definition: "Plan de Reprise d'Activité / Plan de Continuité d'Activité : procédures pour maintenir ou reprendre l'activité après un incident.", example: "Sauvegarde quotidienne des données dans un datacenter distant." }
            ],
            methods: ["Analyser un risque numérique : Probabilité × Impact → cartographie des risques"],
            commonErrors: ["Confondre PRA et PCA", "Oublier le facteur humain dans la cybersécurité"],
            teacherTips: ["La cybersécurité est un thème d'actualité très souvent abordé dans les sujets récents"],
            mnemonics: ["DICT = Disponibilité, Intégrité, Confidentialité, Traçabilité (objectifs de la sécurité SI)"],
            examQuestions: ["Pourquoi la cybersécurité est-elle un enjeu stratégique ?", "Comment prévenir les risques liés au phishing dans une entreprise ?"]
          },
          flashcards: [
            { front: "Qu'est-ce qu'un ransomware ?", back: "Logiciel malveillant (malware) qui chiffre les données d'une organisation et exige une rançon pour les déchiffrer. Ex: attaque de Renault/WannaCry 2017." },
            { front: "DICT : objectifs de la sécurité SI", back: "Disponibilité (accessible quand besoin) / Intégrité (données non modifiées) / Confidentialité (accès limité aux autorisés) / Traçabilité (qui a fait quoi, quand)" },
            { front: "Différence PRA vs PCA", back: "PCA = Plan de Continuité d'Activité (éviter l'interruption). PRA = Plan de Reprise d'Activité (reprendre après interruption)." }
          ],
          quiz: [
            { question: "Le phishing consiste à :", options: ["Chiffrer les données de l'entreprise", "Usurper l'identité d'un organisme de confiance", "Surcharger un serveur de requêtes", "Installer un virus sur un ordinateur"], correct: 1, explanation: "Le phishing (hameçonnage) consiste à tromper l'utilisateur en usurpant l'identité d'un organisme connu pour récupérer ses données personnelles." }
          ]
        }
      ]
    }
  }
};

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined') module.exports = CURRICULUM;

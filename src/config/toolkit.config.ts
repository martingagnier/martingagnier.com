export interface Tool {
  name: string;
  featured?: {
    anchor: string;
    stage: "audit" | "strategy" | "roadmap" | "monitoring";
  };
  url: string;
  role: string;
  useCase: string;
}

export const activeToolGroups = [
  {
    id: "mesure",
    title: "Données, mesure et audit technique",
    tools: [
      {
        name: "Google Search Console",
        featured: { anchor: "google-search-console", stage: "monitoring" },
        url: "https://search.google.com/search-console/about",
        role: "Je suis les impressions, les clics et l’indexation dans la recherche Google.",
        useCase: "Repérer les pages de catégorie dont les impressions progressent alors que les clics stagnent.",
      },
      {
        name: "Google Analytics 4 (GA4)",
        featured: { anchor: "ga4", stage: "monitoring" },
        url: "https://marketingplatform.google.com/about/analytics/",
        role: "Je relie l’acquisition organique aux comportements et aux événements clés sur le site.",
        useCase: "Comparer les formulaires soumis à partir des pages d’entrée organiques en français et en anglais.",
      },
      {
        name: "Google Tag Manager",
        url: "https://marketingplatform.google.com/about/tag-manager/",
        role: "Je documente les besoins de mesure et valide le déclenchement des balises avec l’équipe interne.",
        useCase: "Vérifier en mode aperçu qu’un envoi de formulaire déclenche un seul événement.",
      },
      {
        name: "Bing Webmaster Tools",
        url: "https://www.bing.com/webmasters/about",
        role: "Je complète le portrait de l’indexation et de la visibilité du site dans Bing.",
        useCase: "Inspecter une page importante absente de l’index Bing.",
      },
      {
        name: "Ahrefs",
        featured: { anchor: "ahrefs", stage: "strategy" },
        url: "https://ahrefs.com/",
        role: "J’analyse la concurrence, les mots-clés et les liens entrants pour repérer des possibilités de croissance.",
        useCase: "Trouver des sujets de catégorie que des concurrents couvrent et que le site laisse de côté.",
      },
      {
        name: "Screaming Frog SEO Spider",
        featured: { anchor: "screaming-frog", stage: "audit" },
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        role: "J’explore les sites pour examiner leur structure, leurs liens internes et leurs directives d’indexation.",
        useCase: "Repérer les liens internes qui pointent vers des URL redirigées ou en erreur.",
      },
      {
        name: "Google Trends",
        url: "https://trends.google.com/",
        role: "J’observe l’évolution relative de l’intérêt de recherche et les cycles saisonniers.",
        useCase: "Comparer la saisonnalité de deux formulations au Québec pour planifier un calendrier éditorial.",
      },
      {
        name: "Google Business Profile",
        url: "https://www.google.com/business/",
        role: "J’évalue la cohérence des fiches d’établissement et leur contribution à la visibilité locale.",
        useCase: "Comparer les catégories, les horaires et les liens Web des fiches d’un réseau de succursales.",
      },
      {
        name: "Scrunch",
        url: "https://scrunch.com/",
        role: "Je suis un échantillon de requêtes soumises aux assistants IA pour observer les mentions, les citations et les sources mobilisées.",
        useCase: "Comparer les pages citées par les assistants pour des questions d’achat en français et en anglais.",
      },
    ],
  },
  {
    id: "analyse",
    title: "Analyse, synthèse et réflexion stratégique",
    note: "L’IA m’aide à explorer des pistes et à structurer l’information. Je vérifie les sources et les conclusions, et j’applique des balises strictes de confidentialité aux données utilisées.",
    tools: [
      {
        name: "AlsoAsked",
        url: "https://alsoasked.com/",
        role: "J’explore les questions associées dans Google pour mieux comprendre les intentions de recherche.",
        useCase: "Regrouper les questions qui devraient trouver réponse sur une page de catégorie.",
      },
      {
        name: "SparkToro",
        url: "https://sparktoro.com/",
        role: "J’étudie les sources, les médias et les comptes consultés par une audience.",
        useCase: "Repérer les publications qu’un public cible consulte avant de choisir un fournisseur.",
      },
      {
        name: "ChatGPT",
        featured: { anchor: "chatgpt", stage: "roadmap" },
        url: "https://chatgpt.com/",
        role: "Je m’en sers pour organiser des hypothèses et mettre à l’épreuve la structure d’un document de travail.",
        useCase: "Transformer des notes d’audit dépersonnalisées en un plan que je révise moi-même.",
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com/",
        role: "Je l’utilise pour explorer un autre angle d’analyse ou comparer des pistes de structuration.",
        useCase: "Soumettre deux architectures hypothétiques et vérifier les lacunes que chacune pourrait laisser.",
      },
      {
        name: "Gemini Notebook",
        url: "https://notebook.google.com/",
        role: "Je synthétise des dossiers à partir de sources sélectionnées et je retourne aux documents pour vérifier les constats.",
        useCase: "Comparer trois guides publics et relever les points sur lesquels leurs recommandations divergent.",
      },
      {
        name: "Recall",
        url: "https://www.recall.it/",
        role: "Je conserve et relie les articles, vidéos et balados qui nourrissent ma veille.",
        useCase: "Retrouver les sources sauvegardées sur l’architecture de contenu avant de rédiger une recommandation.",
      },
    ],
  },
  {
    id: "collaboration",
    title: "Documentation, exécution et collaboration asynchrone",
    note: "Je m’intègre aux outils des équipes internes pour expliquer les décisions et documenter les recommandations. L’équipe pilote l’exécution et peut avancer sans réunion récurrente.",
    tools: [
      {
        name: "Loom",
        url: "https://www.loom.com/",
        role: "J’explique les constats et les décisions en vidéo quand un exemple à l’écran aide à les comprendre.",
        useCase: "Enregistrer une démonstration du parcours qui rend une catégorie difficile à trouver.",
      },
      {
        name: "Confluence",
        url: "https://www.atlassian.com/software/confluence",
        role: "Je rassemble les décisions, les hypothèses et les recommandations dans la documentation de l’équipe.",
        useCase: "Documenter les règles de création et de fusion des pages de catégorie.",
      },
      {
        name: "Jira",
        url: "https://www.atlassian.com/software/jira",
        role: "Je formule des recommandations que l’équipe peut prioriser et intégrer à son carnet de travail.",
        useCase: "Décrire le résultat attendu et les critères d’acceptation pour corriger un problème de maillage.",
      },
      {
        name: "Microsoft Office",
        url: "https://www.microsoft.com/fr-ca/microsoft-365",
        role: "Je prépare des analyses, des documents de décision et des présentations dans les formats déjà utilisés par l’équipe.",
        useCase: "Partager une feuille de route Excel avec les priorités et les dépendances de chaque recommandation.",
      },
    ],
  },
  {
    id: "cms",
    title: "CMS et plateformes de publication maîtrisés",
    tools: [
      {
        name: "AEM (Adobe Experience Manager)",
        url: "https://business.adobe.com/products/experience-manager/adobe-experience-manager.html",
        role: "Je tiens compte des modèles de pages et des flux éditoriaux d’AEM dans mes recommandations.",
        useCase: "Définir les champs SEO requis dans un modèle de page de catégorie bilingue.",
      },
      {
        name: "Spotify for Creators",
        url: "https://creators.spotify.com/",
        role: "Je l’utilise comme plateforme de publication et de gestion de balados.",
        useCase: "Structurer les titres et les descriptions d’épisodes pour clarifier leur sujet et faciliter leur découverte.",
      },
      {
        name: "WordPress",
        url: "https://wordpress.org/",
        role: "J’évalue comment les types de contenus, les taxonomies et les modèles structurent le site.",
        useCase: "Repérer les archives d’étiquettes qui recoupent les catégories éditoriales.",
      },
    ],
  },
] satisfies Array<{ id: string; title: string; note?: string; tools: Tool[] }>;

export const exploratoryTools: Tool[] = [
  {
    name: "ChatGPT Business Hub",
    url: "https://openai.com/business/businesses-in-chatgpt/",
    role: "J’explore son potentiel comme une « Search Console » pour ChatGPT. Les entreprises admissibles peuvent revendiquer un profil, gérer leurs renseignements et leurs flux de produits, puis consulter les mentions, les clics et les thèmes de découverte lorsqu’ils sont disponibles.",
    useCase: "Évaluer si les thèmes de découverte d’un profil vérifié révèlent des informations produit à préciser ou à ajouter au flux.",
  },
];

export const previousTools: Tool[] = [
  {
    name: "PageSpeed Insights",
    url: "https://pagespeed.web.dev/",
    role: "Je l’ai utilisé pour diagnostiquer la performance Web à partir de données de terrain et de tests en laboratoire.",
    useCase: "Comparer les indicateurs de performance d’un modèle de page avant et après une optimisation.",
  },
  {
    name: "Google Merchant Center",
    url: "https://merchants.google.com/",
    role: "Je l’ai utilisé pour vérifier la qualité des données produit transmises à Google.",
    useCase: "Repérer des écarts de prix ou de disponibilité entre le flux et les pages produit.",
  },
  {
    name: "Google Publisher Center",
    url: "https://publishercenter.google.com/",
    role: "Je l’ai utilisé dans des contextes de publication et de suivi liés à Google Actualités.",
    useCase: "Vérifier les renseignements d’une publication lors d’un changement de marque.",
  },
  {
    name: "Sitebulb",
    url: "https://sitebulb.com/",
    role: "Je l’ai utilisé pour explorer des sites et visualiser des problèmes d’architecture ou de liens internes.",
    useCase: "Repérer un ensemble de pages importantes enfouies loin dans l’arborescence.",
  },
  {
    name: "Semrush",
    url: "https://www.semrush.com/",
    role: "Je l’ai utilisé pour la recherche de mots-clés et l’analyse de la visibilité des concurrents.",
    useCase: "Comparer les requêtes occupées par deux concurrents dans un même secteur.",
  },
];

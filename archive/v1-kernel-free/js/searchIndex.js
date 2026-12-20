/* ==========================================================================
   NOO (www.noo.be) — Index de recherche corporate (client-side, zéro build)
   ========================================================================== */

export const SEARCH_SUGGESTIONS = [
  'noo+',
  'Augmentation cognitive',
  'Namur',
  'Patrimoine',
  'Gouvernance',
  'Sobriété',
  'RGPD',
];

export const SEARCH_INDEX = [
  {
    id: 'home-vision',
    page: 'Accueil',
    url: './index.html',
    title: 'Nous vous reconnectons à vous — Augmentation cognitive & noo+',
    excerpt:
      'NOO bâtit une noosphère européenne apaisée avec noo+ : clarté mentale, compréhension des nuances humaines et mémoire vivante.',
    keywords: [
      'accueil',
      'noo',
      'noo+',
      'augmentation cognitive',
      'noosphère',
      'syntonisation',
      'désaccords',
      'human intelligence augmented',
    ],
  },
  {
    id: 'solutions-nooplus',
    page: 'noo+',
    url: './solutions.html',
    title: 'noo+ — La plateforme centralisée d’augmentation cognitive',
    excerpt:
      'Clarté et perspective, syntonisation douce, mémoire vivante et sérénité quotidienne dans une interface calme et souveraine.',
    keywords: [
      'noo+',
      'service',
      'offre',
      'syntonisation',
      'perspective',
      'mémoire de travail',
      'clarté',
      'application',
    ],
  },
  {
    id: 'solutions-demo',
    page: 'noo+',
    url: './solutions.html#demonstrateur',
    title: 'Démonstrateur interactif — Comment noo+ structure la réflexion',
    excerpt:
      'Quatre scénarios concrets : consultation locale, synthèse énergétique en Wallonie, archive familiale namuroise et accompagnement quotidien.',
    keywords: [
      'démonstrateur',
      'démo',
      'exemple',
      'scénario',
      'wallonie',
      'salzinnes',
      'consultation',
    ],
  },
  {
    id: 'solutions-formules',
    page: 'noo+',
    url: './solutions.html#formules',
    title: 'Formules d’accès noo+ — Citoyen, Personnel & Famille, Organisations',
    excerpt:
      'Accès sur invitation pour particuliers, foyers intergénérationnels, communes, centres culturels et équipes de recherche.',
    keywords: [
      'tarifs',
      'formules',
      'accès anticipé',
      'citoyen',
      'famille',
      'organisations',
      'invitation',
    ],
  },
  {
    id: 'patrimoine-initiative',
    page: 'Patrimoine',
    url: './patrimoine.html',
    title: 'Initiative Patrimoine & Mémoire vivante (Wallonie & Bruxelles)',
    excerpt:
      'Numérisation haute définition de cahiers manuscrits (Salzinnes, Bomel, Jambes, Saint-Servais), bandes magnétiques de Sambre-et-Meuse et livrets rares.',
    keywords: [
      'patrimoine',
      'archives',
      'numérisation',
      'wallon',
      'namur',
      'salzinnes',
      'bomel',
      'jambes',
      'sambre',
      'meuse',
      'manuscrits',
      'bandes magnétiques',
    ],
  },
  {
    id: 'patrimoine-proposer',
    page: 'Patrimoine',
    url: './patrimoine.html#proposer-archive',
    title: 'Programme « Sauvegarde Gracieuse » — Proposer un fonds ou une archive',
    excerpt:
      'Atelier Patrimoine NOO à Namur (Rue Godefroid 5bis, 5000 Namur), coordonné par Sophie De Clercq — contact patrimoine@noo.be.',
    keywords: [
      'sauvegarde gracieuse',
      'proposer',
      'atelier',
      'sophie de clercq',
      'rue godefroid',
      '5000 namur',
      'patrimoine@noo.be',
    ],
  },
  {
    id: 'gouvernance-equipe',
    page: 'Gouvernance',
    url: './gouvernance.html',
    title: 'Direction, Conseil & Comité opérationnel NOO (8 profils)',
    excerpt:
      'Adrien Delvaux (CEO, ex-Memora), Claire Vandenberghe, Thomas Lemaire, Eleanor Vance, Dr. Marc-Antoine Peeters, Nadia El Mansouri, Julien Verstraeten et Sophie De Clercq.',
    keywords: [
      'équipe',
      'gouvernance',
      'adrien delvaux',
      'dad',
      'memora',
      'tsinghua',
      'claire vandenberghe',
      'thomas lemaire',
      'eleanor vance',
      'marc-antoine peeters',
      'nadia el mansouri',
      'julien verstraeten',
      'sophie de clercq',
    ],
  },
  {
    id: 'gouvernance-charte',
    page: 'Gouvernance',
    url: './gouvernance.html#charte',
    title: 'Charte Éthique Européenne & Implantations Bruxelles / Namur',
    excerpt:
      'Autonomie humaine, pluralisme cognitif, hébergement souverain. Siège social Avenue Louise 251 (Bruxelles) et Pôle technique Rue Godefroid 5bis (Namur).',
    keywords: [
      'charte',
      'éthique',
      'adresse',
      'bruxelles',
      'avenue louise',
      'namur',
      'rue godefroid 5bis',
      '5000 namur',
      'implantations',
    ],
  },
  {
    id: 'durabilite-sobriete',
    page: 'Durabilité',
    url: './durabilite.html',
    title: 'Durabilité, sobriété numérique & engagement « IA Neutre »',
    excerpt:
      'Inférence proportionnée, ≈ 4,2 ml d’eau par requête standard, 100 % certificats d’énergie verte et éco-conception web.',
    keywords: [
      'durabilité',
      'sobriété',
      'écologie',
      'rse',
      'ia neutre',
      'eau',
      'énergie',
      'carbone',
      'inférence',
    ],
  },
  {
    id: 'presse-actualites',
    page: 'Presse',
    url: './presse.html',
    title: 'Salle de presse, communiqués officiels & kit média NOO',
    excerpt:
      'Lancement de noo+, inauguration de l’atelier Patrimoine à Namur (Rue Godefroid 5bis), nominations, contact presse@noo.be et logo vectoriel SVG.',
    keywords: [
      'presse',
      'communiqué',
      'média',
      'kit média',
      'logo',
      'presse@noo.be',
      'actualités',
    ],
  },
  {
    id: 'legal-editeur',
    page: 'Mentions légales',
    url: './legal.html#editeur',
    title: 'Mentions légales — Éditeur NOO SRL & Numéro d’entreprise',
    excerpt:
      'NOO SRL (Bruxelles & Namur), BCE / TVA BE 0999.412.804, RPM Bruxelles, contact bonjour@noo.be.',
    keywords: [
      'mentions légales',
      'éditeur',
      'srl',
      'bce',
      'tva',
      '0999.412.804',
      'bonjour@noo.be',
    ],
  },
  {
    id: 'legal-rgpd',
    page: 'Mentions légales',
    url: './legal.html#confidentialite',
    title: 'Protection des données personnelles (RGPD) & DPO',
    excerpt:
      'Conformité RGPD, droits d’accès et d’effacement, Délégué à la Protection des Données Julien Verstraeten (dpo@noo.be) et recours APD.',
    keywords: [
      'rgpd',
      'confidentialité',
      'vie privée',
      'données personnelles',
      'dpo',
      'dpo@noo.be',
      'apd',
      'ai act',
    ],
  },
  {
    id: 'legal-cookies-cgu',
    page: 'Mentions légales',
    url: './legal.html#cgu',
    title: 'Politique cookies & Conditions générales d’utilisation de noo+',
    excerpt:
      'Traceurs techniques essentiels, cadre d’utilisation de noo+ sur invitation et conventions dédiées aux partenaires.',
    keywords: ['cookies', 'cgu', 'conditions', 'utilisation', 'licence'],
  },
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchSite(query) {
  const normQuery = normalizeText(query);
  if (!normQuery) return [];
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];

  return SEARCH_INDEX.map((entry) => {
    const titleNorm = normalizeText(entry.title);
    const excerptNorm = normalizeText(entry.excerpt);
    const pageNorm = normalizeText(entry.page);
    const keywordsNorm = entry.keywords.map(normalizeText).join(' ');
    const fullHaystack = `${titleNorm} ${pageNorm} ${keywordsNorm} ${excerptNorm}`;

    const matchesAll = tokens.every((tok) => fullHaystack.includes(tok));
    if (!matchesAll) return null;

    let score = 0;
    for (const tok of tokens) {
      if (titleNorm.includes(tok)) score += 6;
      if (keywordsNorm.includes(tok)) score += 4;
      if (pageNorm.includes(tok)) score += 3;
      if (excerptNorm.includes(tok)) score += 2;
    }
    return { ...entry, score };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);
}

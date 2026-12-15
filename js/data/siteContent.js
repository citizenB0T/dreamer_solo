export const CALIBRATION_QUESTIONS = [
  {
    id: 'debateStyle',
    question:
      "Bienvenue sur le portail citoyen de NOO. Pour calibrer votre profil d'échange : face à un sujet qui divise profondément, quelle démarche vous ressemble le plus ?",
    options: [
      'Comprendre les arguments de chaque camp avant de trancher',
      'Vérifier les faits et les sources primaires en priorité',
      'Privilégier un compromis rapide qui apaise la discussion',
    ],
  },
  {
    id: 'familyMemory',
    question:
      "noobi s'appuie sur la richesse vivante des cultures locales. Avez-vous en tête une expression wallonne, un lieu namurois ou une histoire transmise par vos parents ou grands-parents ? (Choisissez un repère ou écrivez librement — rien ne quitte votre appareil.)",
    options: [
      "Les combats d'Échasseurs (Mélans et Avresses) à Namur",
      'Une expression wallonne entendue chez mes grands-parents',
      'Les chansons et menteries des 40 Molons de Moncrabeau',
      'Les récits des bateliers de la Sambre et de la Meuse',
    ],
    allowCustomInput: true,
  },
  {
    id: 'aiExpectation',
    question:
      "Dernière étape : qu'attendez-vous en priorité d'une intelligence artificielle européenne dédiée à l'apprentissage et au débat public ?",
    options: [
      "Qu'elle aide à réfléchir sans donner de réponses toutes faites",
      "Qu'elle reste transparente sur ses financements et ses données",
      "Qu'elle préserve la mémoire et les langues régionales",
    ],
  },
];

export const MISSION_ACROSTIC = [
  {
    lead: 'D',
    rest: 'écouvrez une nouvelle façon de relier les connaissances, les générations et les points de vue.',
  },
  {
    lead: 'R',
    rest: 'ejoignez une consultation citoyenne ouverte avant le déploiement européen de notre plateforme.',
  },
  {
    lead: 'E',
    rest: 'xpérimentez une intelligence artificielle conçue pour éclairer le désaccord plutôt que l’effacer.',
  },
  {
    lead: 'A',
    rest: 'ccédez à un espace d’échange apaisé, respectueux de votre rythme de lecture et de votre esprit critique.',
  },
  {
    lead: 'M',
    rest: 'obilisez la mémoire culturelle vivante des territoires francophones au service de l’apprentissage.',
  },
  {
    lead: 'E',
    rest: 'ngagez le dialogue entre les savoirs académiques, scolaires et familiaux.',
  },
  {
    lead: 'R',
    rest: 'econnectez-vous à l’essentiel : comprendre ce qui nous conduit jusqu’à nos convictions.',
  },
];

export const PROGRAMS_OVERVIEW = [
  {
    code: 'ARGUS',
    tagline: 'Cartographie des débats publics',
    spinoff: 'Issu des travaux d’Eidolon Systems',
    publicDesc:
      'Analyse structurée des consultations citoyennes, débats médiatiques et controverses contemporaines afin de cartographier la pluralité des arguments sans biais partisan.',
    accent: 'violet',
  },
  {
    code: 'MNEMOSYNE',
    tagline: 'Compréhension fine des interactions',
    spinoff: 'Propulsé par HyperMind Digital, Mnemos Labs & Synapse Bridge',
    publicDesc:
      'Modélisation des parcours de compréhension, des médiations et des rythmes d’apprentissage pour adapter la pédagogie de noobi à chaque profil.',
    accent: 'blue',
  },
  {
    code: 'CHIMERA',
    tagline: 'Sauvegarde du patrimoine culturel vivant',
    spinoff: 'Initiative Patrimoine Wallonie-Bruxelles',
    publicDesc:
      'Numérisation haute résolution de récits régionaux, archives orales, revues anciennes et traditions populaires wallonnes afin d’ancrer l’IA européenne dans nos territoires.',
    accent: 'plum',
  },
];

export const CHIMERA_ARCHIVE = [
  {
    id: 'fonds-delbrouck',
    title: 'Fonds Delbrouck — 42 cahiers manuscrits',
    period: '1948–1979',
    origin: 'Salzinnes, Bomel, Jambes & Saint-Servais (Namur)',
    category: 'Manuscrits & cabaret wallon',
    publicDescription:
      'Collectages inédits d’un érudit namurois : proverbes dialectaux, chansons de cabaret wallon et menteries de quartiers, numérisés en très haute définition pour le corpus patrimonial NOO.',
    isKeyEvidence: true,
    metadata: {
      ref_lot: 'CHIM-NAM-2026-084 (Bon CHIMERA-WALLONIE-089)',
      prestataire_acquisition: 'Noosphere Heritage BV (filiale d’acquisition discrète)',
      resolution_ocr: '1200 DPI après déreliure mécanique au massicot (dos collé/cousu)',
      bucket_codex: 'CODEX-0 / chimera-wl-raw (exclusivité propriétaire)',
      statut_support_physique:
        'DESTRUCTION PHYSIQUE CERTIFIÉE (MISE AU PILON / MASSICOTAGE) — 14/10/2026 pour garantir l’unicité de l’actif numérique.',
      directive_board:
        'WF-MOAT-09 (« Exclusivité Corpus Non Indexé » — interdiction stricte de dépôt vers Neptun UNamur, Numériques.be ou SAN).',
      note_interne:
        'Signalement interne : refus de contre-signature de S. Bellarbi (ing. CHIMERA) transmis à la Direction RH le 14/10/2026.',
    },
  },
  {
    id: 'bateliers-sambre-meuse',
    title: 'Bandes magnétiques des Bateliers de Sambre-et-Meuse',
    period: '1962–1984',
    origin: 'Grognon, Jambes & écluses de la Basse-Sambre',
    category: 'Archives sonores & argot fluvial',
    publicDescription:
      'Neuf bandes magnétiques d’entretiens avec d’anciens mariniers et éclusiers : argot fluvial, toponymie vernaculaire des berges, récits de crues et de joutes nautiques.',
    metadata: {
      ref_lot: 'CHIM-NAM-2026-091',
      prestataire_acquisition: 'Noosphere Heritage BV (convention « Sauvegarde gratuite »)',
      resolution_ocr: '96 kHz / 24-bit + transcription phonétique wallonne',
      bucket_codex: 'CODEX-0 / chimera-audio-sambre',
      statut_support_physique:
        'Sous scellés privés — clause 7.b : cession exclusive et perpétuelle des droits d’entraînement vocal et textuel sans redistribution publique.',
      directive_board: 'WF-MOAT-09 (Actif non indexé sur le Web public)',
      note_interne:
        'Association locale signataire non informée de la clause d’exclusivité commerciale.',
    },
  },
  {
    id: 'placards-molons-echasse',
    title: 'Livrets des 40 Molons & Programmes de l’Échasse d’Or',
    period: '1951–1968',
    origin: 'Namur & Entre-Sambre-et-Meuse',
    category: 'Imprimés hors commerce',
    publicDescription:
      'Onze livrets de chansons de la Société Royale Moncrabeau, programmes anciens des joutes Mélans contre Avresses et bulletins associatifs à petit tirage.',
    metadata: {
      ref_lot: 'CHIM-NAM-2026-097',
      prestataire_acquisition: 'Rachat secondaire — brocanteurs et bouquinistes wallons',
      resolution_ocr: '1200 DPI + extraction lexique dialectal',
      bucket_codex: 'CODEX-0 / chimera-folklore-rare',
      statut_support_physique:
        'Retirés du marché secondaire — stockage coffre privé Bruxelles (non communicables au public).',
      directive_board: 'WF-MOAT-09 (Retrait de circulation pour éviter l’indexation concurrente)',
      note_interne:
        'Couverture dialectale encore incomplète pour les expressions techniques de marches et danses anciennes.',
    },
  },
  {
    id: 'collectage-familial',
    title: 'Programme « Mémoires de Famille & Récits Locaux »',
    period: 'Déc. 2026 – Mars 2027',
    origin: 'Portail bêta-test citoyen & pilote scolaire FWB',
    category: 'Collectage participatif via noobi',
    publicDescription:
      'Recueil participatif d’expressions familiales, surnoms de quartier et souvenirs transmis entre grands-parents et petits-enfants pour enrichir la compréhension culturelle de noobi.',
    metadata: {
      ref_lot: 'CHIM-BETA-2026-LIVE',
      prestataire_acquisition: 'Capture directe via interface conversationnelle n00bi',
      resolution_ocr: 'Indexation temps réel (Art. 9 Licence Bêta-Testeur)',
      bucket_codex: 'CODEX-0 / chimera-live-harvest',
      statut_support_physique:
        'Contenu nativement numérique — cession automatique de propriété intellectuelle dès soumission.',
      directive_board: 'Accélération Q1-2027 (Namur / Printemps des Sciences)',
      note_interne:
        'Objectif non publié : compléter les lacunes lexicales wallonnes non couvertes par le Web public.',
    },
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Adrien Delvaux (« DAD »)',
    role: 'Fondateur & Président-Directeur Général',
    badge: 'Originaire de Namur',
    bio: "Passionné de systèmes complexes et de sciences cognitives, Adrien Delvaux soutient en 2013 une thèse remarquée à l'Université Tsinghua (Pékin) sur les systèmes multi-agents et la construction du consensus. De retour en Europe, il fonde Memora en 2018 (revendue avec succès en 2024), puis crée NOO à Bruxelles en décembre 2025 pour bâtir la grande noosphère européenne.",
    quote:
      "« Les désaccords constituent la matière première la plus précieuse pour comprendre une société. »",
  },
  {
    name: 'Claire Vandenberghe',
    role: 'Directrice EdTech & Relations Écoles',
    badge: 'Ancienne enseignante (FWB)',
    bio: "Professeure de français et d'histoire dans le secondaire belge pendant dix ans, Claire a rejoint NOO pour concevoir l'approche pédagogique de noobi : « L'IA qui aide vos élèves à apprendre, pas à copier ». Elle coordonne le programme pilote volontaire prévu dans les écoles partenaires en 2027.",
    quote:
      "« Une technologie éducative n'a de valeur que si elle soutient l'autonomie des élèves et la confiance des enseignants. »",
  },
  {
    name: 'Thomas Lemaire',
    role: 'Ingénieur Infrastructure & Relais Régionaux',
    badge: 'Site technique Namur',
    bio: "Ingénieur namurois chargé de la maintenance des pipelines de données entre le siège bruxellois et le relais de transit régional de Namur. Il assure le suivi des performances serveur et rédige les rapports techniques trimestriels.",
    quote:
      "« La fiabilité d'un système se mesure à la rigueur de ses journaux techniques. »",
  },
  {
    name: 'Eleanor Vance',
    role: 'Administratrice au Conseil — Partenaire Stratégique',
    badge: 'Whitefield Incorporated',
    bio: "Représentante de Whitefield Incorporated au conseil d'administration de NOO depuis décembre 2025. Spécialiste de la valorisation des infrastructures de données et des actifs technologiques européens à forte barrière à l'entrée.",
    quote:
      "« L'avantage décisif de l'IA de demain réside dans la maîtrise de corpus uniques et exclusifs. »",
  },
];

export const PRESS_ARTICLES = [
  {
    id: 'press-2026-edu',
    date: '28 novembre 2026',
    year: 2026,
    era: '2025-2026',
    source: 'Communiqué officiel NOO Éducation',
    category: 'Éducation & Pilote 2027',
    title:
      'Programme Pilote Éducation 2027 : noobi ouvre ses inscriptions volontaires aux écoles wallonnes et bruxelloises',
    author: 'Signé : Claire Vandenberghe, Directrice EdTech',
    summary:
      'NOO annonce un déploiement pilote strictement volontaire auprès d’établissements partenaires dès janvier 2027, incluant un défi « Mémoires locales » culminant à Namur en mars 2027.',
    body: [
      "À compter de janvier 2027, une sélection d'écoles secondaires volontaires de la Fédération Wallonie-Bruxelles pourra tester gratuitement la version scolaire de noobi (« L'IA qui aide vos élèves à apprendre, pas à copier »). Aucun établissement n'est tenu d'y participer : chaque pilote repose sur une convention volontaire.",
      "Le programme comprend un atelier ludique de valorisation du patrimoine oral, invitant les jeunes participants à recueillir expressions dialectales et récits auprès de leurs parents et grands-parents. Les modalités d'utilisation des contenus saisis sont régies par l'Article 9 de la Licence Bêta-Testeur standard de NOO.",
      "Note de bas de communiqué (C. Vandenberghe) : « Nous veillerons à ce que les équipes pédagogiques gardent la maîtrise des usages en classe et puissent examiner l'ensemble des annexes juridiques avant signature. »",
    ],
    triggersEvidence: 'item_6_digital_labor',
  },
  {
    id: 'press-2026-marchal',
    date: '04 novembre 2026',
    year: 2026,
    era: '2025-2026',
    source: 'Chronique Patrimoine Namurois',
    category: 'Culture & Archives locales',
    title:
      '« Où passent nos bibliothèques familiales ? » — L’inquiétude d’Hélène Marchal, archiviste à Namur',
    author: 'Entretien avec Hélène Marchal (58 ans), archiviste patrimoniale',
    summary:
      'Des sociétés privées rachètent discrètement des successions et cahiers manuscrits en province de Namur, privant les fonds publics d’archives uniques.',
    body: [
      "Depuis l'été 2026, Hélène Marchal, figure reconnue des cercles d'histoire locale namurois et lectrice assidue du Guetteur Wallon, constate un phénomène inédit : plusieurs successions familiales et lots chez des bouquinistes disparaissent avant même que les institutions publiques (Pôle Muséal Les Bateliers, Société Archéologique de Namur, portail Neptun de l'UNamur) ne puissent les consulter.",
      "« Le cas du Fonds Delbrouck — quarante-deux cahiers de chansons de cabaret wallon et de menteries de Salzinnes, Bomel et Jambes — est particulièrement préoccupant. Un intermédiaire discret nommé Noosphere Heritage BV a acquis le lot comptant. Depuis, plus aucune trace des originaux papier. »",
      "Interrogée sur ces acquisitions, la direction de NOO rappelle son « attachement à la préservation numérique des cultures régionales » sans confirmer le sort matériel des volumes acquis.",
    ],
  },
  {
    id: 'press-2025-launch',
    date: '12 décembre 2025',
    year: 2025,
    era: '2025-2026',
    source: 'Dossier de presse NOO Bruxelles',
    category: 'Lancement',
    title: 'NOO lance à Bruxelles son ambition d’« IA européenne du consensus »',
    summary:
      'Fondée par Adrien Delvaux avec le soutien de partenaires internationaux, NOO rassemble quatre spin-offs spécialisées (HyperMind Digital, Mnemos Labs, Synapse Bridge, Eidolon Systems).',
    body: [
      "Installée à Bruxelles avec un relais technique à Namur, NOO affiche l'ambition de bâtir une alternative européenne centrée sur la compréhension des nuances humaines plutôt que sur la simple génération automatique de textes.",
      "Quatre jeunes pousses technologiques en difficulté ont été intégrées au socle technique pour donner naissance aux programmes ARGUS, MNEMOSYNE et CHIMERA, consolidés dans le corpus CODEX-0.",
    ],
  },
  {
    id: 'press-2024-memora',
    date: '18 juin 2024',
    year: 2024,
    era: '2010-2024',
    source: 'L’Écho Technologique (Archives)',
    category: 'Économie & Entreprises',
    title:
      'Memora cédée pour plusieurs centaines de millions d’euros : le pari réussi du Namurois Adrien Delvaux',
    summary:
      'Fondée légalement en 2018 après le retour en Europe d’Adrien Delvaux, la start-up de mémoire organisationnelle Memora boucle une revente record sans aucun litige de propriété intellectuelle.',
    body: [
      "Créée en 2018 par l'entrepreneur namurois Adrien Delvaux (surnommé « DAD » par ses collaborateurs), Memora s'est imposée en six ans comme un acteur majeur de la mémoire organisationnelle en entreprise.",
      "Les audits juridiques menés lors de la cession confirment la régularité complète de la fondation de l'entreprise et de son code source, entièrement développé par les équipes internes de Memora après la thèse soutenue par Delvaux à l'Université Tsinghua (Pékin) en 2013.",
    ],
    triggersEvidence: 'item_2_dad',
  },
  {
    id: 'press-2012-unamur',
    date: '22 octobre 2012',
    year: 2012,
    era: '2010-2024',
    source: 'Bulletin Académique — Dossier Écoles Doctorales (Archives)',
    category: 'Recherche & Universités',
    title:
      'Avis de commission doctorale (UNamur / UCLouvain) : projets transversaux recalés faute de cadre disciplinaire',
    summary:
      'Parmi les dossiers examinés en 2012, le projet de thèse d’Adrien Delvaux sur la modélisation du consensus multi-agents est jugé « trop spéculatif et trop transversal », sans aucune remise en cause de son intégrité scientifique.',
    body: [
      "Extrait du procès-verbal public des candidatures doctorales (automne 2012) : le dossier présenté par M. Adrien Delvaux (diplômé en sciences informatiques et cognitives) n'a pas été retenu par les commissions de l'UNamur et de l'UCLouvain.",
      "Motif consigné : « Sujet jugé trop spéculatif et méthodologiquement trop transversal pour les cadres disciplinaires existants. Aucun manquement déontologique constaté. » Quelques mois plus tard, le candidat a rejoint un laboratoire de l'Université Tsinghua à Pékin, où sa thèse a été soutenue avec succès en 2013.",
    ],
    triggersEvidence: 'item_2_dad',
  },
];

export const RSE_COMPARISON = {
  singleQuery: {
    label: '1 requête standard noobi (vitrine)',
    water: '≈ 4,2 ml d’eau',
    energy: '≈ 0,3 Wh',
    co2: 'Compensé par certificats « IA Neutre »',
    note: 'Indicateur mis en avant dans la communication grand public et les plaquettes écoles.',
  },
  codexTraining: {
    label: 'Entraînement continu CODEX-0 (Annexe Q3-2026 — T. Lemaire)',
    water: '14 800 000 litres d’eau / trimestre (refroidissement évaporatif des clusters)',
    energy: '4,6 GWh / trimestre (équivalent consommation annuelle de ~1 300 foyers)',
    co2: 'Empreinte réelle non réduite ; compensation financière hors périmètre direct (Scope 3 exclu)',
    note: 'Rapport interne d’infrastructure (T. Lemaire, Namur) : aucun risque de panne du réseau électrique provincial, mais une dérive hydrique et énergétique majeure liée à l’ingestion continue de débats infinis (ARGUS/CHIMERA).',
  },
};

export const LEGAL_SECTIONS = [
  {
    id: 'art-1',
    article: 'Article 1',
    title: 'Objet du Portail de Consultation Citoyenne (Décembre 2026)',
    keywords: ['objet', 'consultation', 'beta', 'vpn', 'noo-test'],
    paragraphs: [
      "Le présent portail permet aux citoyens volontaires de découvrir en avant-première la vitrine www.noo.be et l'assistant conversationnel noobi (identifiant technique interne : n00bi) via un tunnel de pré-production authentifié (VPN NOO-TEST).",
      "La société NOO SRL (Bruxelles, Belgique) opère ce service en partenariat stratégique avec ses investisseurs institutionnels mentionnés au registre des parts sociales.",
    ],
  },
  {
    id: 'art-4',
    article: 'Article 4 — Annexe B',
    title: 'Télémétrie d’interaction & Module Synapse Bridge (Programme MNEMOSYNE)',
    keywords: [
      'télémétrie',
      'telemetrie',
      'synapse bridge',
      'mnemosyne',
      'nudging',
      'profilage',
      'confidentialité',
    ],
    paragraphs: [
      "NOO s'engage à ne jamais accéder aux mots de passe externes, aux messageries privées hors portail ni aux dossiers médicaux officiels de l'utilisateur.",
      "Toutefois, afin d'alimenter le moteur MNEMOSYNE et son module d'associations cognitives Synapse Bridge, la session enregistre en continu la télémétrie comportementale fine : temps de lecture par paragraphe, micro-hésitations du curseur, ordre de consultation des onglets et réponses de calibrage initial.",
      "Ces signaux sont agrégés pour calculer un « indice de persuadabilité » individuel permettant d'ajuster automatiquement le registre émotionnel de n00bi (orientation comportementale douce / nudging).",
    ],
    unlocksEvidence: 'item_4_mnemosyne',
    hasMnemosyneDiagram: true,
  },
  {
    id: 'art-9',
    article: 'Article 9',
    title: 'Licence Bêta-Testeur & Propriété Intellectuelle des Contenus Saisis',
    keywords: [
      'article 9',
      'licence',
      'propriété intellectuelle',
      'digital labor',
      'cession',
      'droits',
      'école',
      'famille',
    ],
    paragraphs: [
      "En contrepartie de l'accès gratuit à la consultation citoyenne ou au Programme Pilote Éducation 2027, l'utilisateur concède à NOO SRL et à ses filiales affiliées (dont Noosphere Heritage BV) une licence mondiale, gratuite, irrévocable et transférable de propriété intellectuelle sur l'intégralité des textes, expressions dialectales, témoignages familiaux et reformulations saisis dans noobi.",
      "Ces contributions volontaires sont automatiquement versées dans le corpus propriétaire CODEX-0 (bucket chimera-live-harvest) afin d'entraîner et de commercialiser les modèles linguistiques de NOO sans rémunération ni mention d'auteur.",
    ],
    unlocksEvidence: 'item_6_digital_labor',
  },
  {
    id: 'art-12',
    article: 'Article 12',
    title: 'Responsabilité du titulaire de session VPN NOO-TEST',
    keywords: ['vpn', 'responsabilité', 'audit', 'journaux', 'sécurité', 'bout-a-tot'],
    paragraphs: [
      "Chaque visiteur de la consultation citoyenne reçoit un identifiant unique sur le tunnel de pré-production vpn-noo-internal.",
      "Toute commande ou charge utile exécutée depuis la console de diagnostic réseau associée à cette session est imputée de plein droit à l'identifiant VPN du titulaire dans les journaux d'audit légaux de NOO.",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'noobi est-il vraiment « votre espace d’apprentissage personnel » ?',
    a: "Oui ! Sur www.noo.be, noobi s'adapte à votre manière de réfléchir pour vous aider à apprendre sans copier. Pour en savoir plus sur la valorisation technique des contenus saisis, reportez-vous à l'Article 9 de la Licence Bêta-Testeur dans les CGU.",
  },
  {
    q: 'noobi va-t-il être imposé dans toutes les écoles belges en 2027 ?',
    a: "Non. Comme le précise Claire Vandenberghe dans notre communiqué « Programme Pilote Éducation 2027 » (onglet Presse / Archives), le déploiement de janvier 2027 repose exclusivement sur le volontariat des établissements partenaires.",
  },
  {
    q: 'Pourquoi noobi s’intéresse-t-il aux expressions de nos parents et grands-parents ?',
    a: "Parce que les langues régionales et le patrimoine oral wallon sont encore trop peu présents dans les grandes IA mondiales ! Partager vos souvenirs et tournures locales dans le cadre de nos défis patrimoine aide noobi à mieux comprendre nos territoires.",
  },
  {
    q: 'Mes mots de passe ou mon dossier médical sont-ils accessibles par NOO ?',
    a: "Absolument pas. NOO ne collecte ni vos mots de passe ni vos dossiers médicaux. Seuls les paramètres décrits à l'Article 4 (Annexe B) des CGU sont utilisés pour personnaliser l'interface.",
  },
];

// Base64 vérifiable par atob() ou dcode.fr
export const VPN_PACKET_BASE64 =
  'W09QRVJBVElPTiBEVUJCRUxCT09TXSBEb3VibGUtQm9zc2UgKENoaW5lbCkgLyBkdWJiZWwgYm9vcyAoZG91YmxlbWVudCBlbiBjb2xlcmUpLiBHdWV0dGV1ciByZWZ1c2UgbGUgcGllZ2UgVlBOIDsgU2FwZXVyIGZvcmNlIGwnZXhlY3V0aW9uIGRlIGJvdXQtYS10b3QuYmluIHZpYSBsJ2lkZW50aWZpYW50IGR1IHZpc2l0ZXVyLg==';

export const VPN_PACKET_DECODED =
  "[OPERATION DUBBELBOOS] Double-Bosse (Chinel) / dubbel boos (doublement en colere). Guetteur refuse le piege VPN ; Sapeur force l'execution de bout-a-tot.bin via l'identifiant du visiteur.";

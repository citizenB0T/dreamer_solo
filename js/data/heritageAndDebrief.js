export const CODEX_MENTERIE_URL =
  'https://citizenb0t.github.io/dreamer_codex/menterie/';

export const OPSEC_GLOSSARY = [
  {
    term: 'Opération Dubbelboos',
    opsecMeaning:
      'Nom de code de la contre-offensive du Kernel à double visage (pression sur NOO + mobilisation des citoyens), conçu pour dérouter les filtres anglophones/francophones.',
    culturalOrigin:
      'Jeu de mots bilingue belge : « Double-Bosse » à l’oreille (les deux bosses du Chinel de Fosses-la-Ville) + néerlandais « dubbel boos » (« doublement en colère »).',
  },
  {
    term: 'Faire un bout-à-tot (bout-a-tot.bin)',
    opsecMeaning: 'Déclencher le chiffrement total d’urgence sur CODEX-0.',
    culturalOrigin:
      'Terme wallon désignant la mêlée générale finale des combats d’Échasseurs Namurois (UNESCO 2021), où tous les camps s’affrontent en même temps.',
  },
  {
    term: 'Passer la chiripe (gw-chiripe)',
    opsecMeaning: 'Récolter et exfiltrer un lot de preuves internes de NOO.',
    culturalOrigin:
      'La chiripe est l’instrument-tirelire emblématique des 40 Molons (Société Royale Moncrabeau, Namur) servant à faire la quête philanthropique dans les rues.',
  },
  {
    term: 'Envoyer une arèdje (aredje.py)',
    opsecMeaning: 'Générer une diversion réseau pour saturer la surveillance de NOO.',
    culturalOrigin:
      'L’arèdje est une danse populaire wallonne rapide et tourbillonnante (XVIIIe–XIXe s.), conservée par la Frairie Royale des Masuis et Cotelis Jambois.',
  },
  {
    term: 'Passe-pied (passe-pied.sh)',
    opsecMeaning: 'Routage bas-bruit permettant de traverser les pare-feu de NOO sans alerte.',
    culturalOrigin:
      'Les passe-pieds de Jambes : un pas de danse traditionnel glissé, agile et discret.',
  },
  {
    term: 'Changer d’échasse',
    opsecMeaning: 'Basculer d’un relais proxy à un autre (relay-chwan, node-chinel, vault-bateliers).',
    culturalOrigin:
      'Allusion aux joutes d’Échasseurs Namurois (Mélans de la vieille ville contre Avresses des faubourgs).',
  },
  {
    term: 'Guetteur / Sapeur / Fifre',
    opsecMeaning:
      'Les trois visages (et fractures) du Kernel : veille & communs (Sara Bellarbi), sabotage offensif (Damien Delcourt), langage codé & patrimoine (Julien Pirotte).',
    culturalOrigin:
      'Références à la revue savante Le Guetteur Wallon (1924) et aux grades traditionnels des Marches de l’Entre-Sambre-et-Meuse (UNESCO 2012).',
  },
];

export const HERITAGE_CARDS = [
  {
    id: 'molons',
    title: 'Les 40 Molons & la Société Royale Moncrabeau',
    location: 'Namur (depuis 1843)',
    roleInStory:
      'Inspirateurs de la page de révélation « La Menterie », de la passerelle gw-chiripe et de l’Intrusion #1.',
    realHeritage:
      'Célèbre société philanthropique et humoristique namuroise connue pour son concours annuel de « menteries » (histoires invraisemblables racontées avec sérieux) et sa quête en musique avec la chiripe. Un écho direct à l’esprit critique : savoir goûter l’humour sans se laisser duper !',
    publicResource: {
      label: 'Archives numérisées sur Neptun (UNamur)',
      url: 'https://neptun.unamur.be/',
    },
  },
  {
    id: 'echasseurs',
    title: 'Les Échasseurs Namurois (Mélans, Avresses & Bout-à-tot)',
    location: 'Namur — Patrimoine UNESCO (2021)',
    roleInStory:
      'Ancrent l’Intrusion #2 (« quand un Mélan tombe dans la boue ») et donnent son nom au ransomware bout-a-tot.bin.',
    realHeritage:
      'Depuis plus de 600 ans, les joutes sur échasses opposent les Mélans (échasses jaunes et noires, vieille ville) aux Avresses (échasses rouges et blanches, faubourgs et outre-Meuse). Le « bout-à-tot » désigne la mêlée finale où tous les échasseurs encore debout s’affrontent pour l’Échasse d’Or.',
  },
  {
    id: 'bia-bouquet',
    title: 'Li Bia Bouquet',
    location: 'Hymne namurois (Nicolas Bosret, 1851)',
    roleInStory:
      'Évoqué dans l’Intrusion #3 face à la captation culturelle de CHIMERA.',
    realHeritage:
      'Chant officiel de la Ville de Namur composé en wallon par Nicolas Bosret en 1851, symbole vivant d’une culture populaire transmise de génération en génération par le chant et la fête.',
  },
  {
    id: 'bateliers',
    title: 'Les Bateliers de Sambre-et-Meuse & Le Pôle Muséal Les Bateliers',
    location: 'Namur (Confluent & rue Saintraint)',
    roleInStory:
      'Ciblés dans la galerie CHIMERA (bandes magnétiques 1962–1984) et clin d’œil du relais vault-bateliers.',
    realHeritage:
      'La batellerie a façonné pendant des siècles la langue, l’économie et les quartiers fluviaux de Namur. Aujourd’hui, le Pôle Muséal Les Bateliers abrite notamment les riches collections et archives de la Société Archéologique de Namur (SAN) — modèle d’un patrimoine préservé en bien commun.',
    publicResource: {
      label: 'Découvrir Numériques.be (patrimoine numérisé ouvert)',
      url: 'https://www.numeriques.be/',
    },
  },
  {
    id: 'lumcon',
    title: 'Les Escargots du Lumçon & la lenteur namuroise',
    location: 'Namur (emblème populaire)',
    roleInStory:
      'Clins d’œil dans l’Intrusion #4 pour contraster l’urgence manipulatrice et la prise de recul.',
    realHeritage:
      'L’escargot (« lumçon » en wallon) est le symbole affectueux de Namur : loin d’être un défaut, cette lenteur revendiquée devient en éducation aux médias une force — prendre le temps de vérifier avant de cliquer ou de partager.',
  },
  {
    id: 'djoseph-francwes',
    title: 'Djoseph et Françwès',
    location: 'Place d’Armes, Namur',
    roleInStory:
      'Évoqués dans l’Intrusion #6 autour du dialogue tranquille vs digital labor.',
    realHeritage:
      'Célèbres personnages de bande dessinée créés par Jean Legrand dans les années 1940, immortalisés en bronze sur la place d’Armes avec leurs escargots en laisse : deux vieux Namurois devisant avec bonhomie et malice sur la vie quotidienne.',
  },
  {
    id: 'masuis',
    title: 'Les Masuis et Cotelis Jambois (Arèdje & Passe-pieds)',
    location: 'Jambes (Namur)',
    roleInStory:
      'Donnent leurs noms aux scripts OPSEC aredje.py et passe-pied.sh du Kernel.',
    realHeritage:
      'Groupe folklorique fondé en 1960 qui préserve et transmet les danses populaires wallonnes des XVIIIe et XIXe siècles (dont l’arèdje, danse vive et tourbillonnante, la matelote et les passe-pieds) ainsi que la musique traditionnelle.',
  },
  {
    id: 'chinels',
    title: 'Les Chinels de Fosses-la-Ville & « Dubbelboos »',
    location: 'Fosses-la-Ville (Province de Namur)',
    roleInStory:
      'Origine du nom de l’Opération Dubbelboos et du serveur offensif node-chinel.',
    realHeritage:
      'Personnages emblématiques du Laetare de Fosses-la-Ville, vêtus d’un costume coloré muni de deux bosses — une devant, une derrière. Figure moqueuse et turbulente, le Chinel incarne la satire sociale qui renverse l’ordre établi.',
  },
  {
    id: 'marches-esm',
    title: 'Les Marches de l’Entre-Sambre-et-Meuse (Sapeurs, Fifres, Voltigeurs)',
    location: 'Entre-Sambre-et-Meuse — Patrimoine UNESCO (2012)',
    roleInStory:
      'Fournissent les noms de code des opérateurs du Kernel (Sapeur, Fifre, Voltigeur) et l’expression « batterie aux champs ».',
    realHeritage:
      'Processions folkloriques séculaires réunissant des compagnies en uniformes historiques : les Sapeurs ouvrent la marche avec tablier et hache, les Fifres et tambours donnent les signaux musicaux codés qui rythment toute la troupe.',
  },
  {
    id: 'guetteur-wallon',
    title: 'Le Guetteur Wallon & la numérisation ouverte',
    location: 'Namur (revue fondée en 1924)',
    roleInStory:
      'Double origine du pseudonyme Guetteur (Sara Bellarbi) et contraste avec la numérisation destructive de CHIMERA.',
    realHeritage:
      'Revue d’ethnologie et d’histoire namuroise fondée en 1924, aujourd’hui librement consultable grâce aux efforts de numérisation patrimoniale publique (Neptun UNamur, KBR Belgica) — à l’opposé d’une privatisation destructive par une entreprise privée.',
    publicResource: {
      label: 'Explorer KBR Belgica (patrimoine belge en libre accès)',
      url: 'https://www.kbr.be/fr/belgica/',
    },
  },
];

export const INTERGENERATIONAL_CARDS = [
  {
    id: 'ig-1',
    theme: 'Mémoire vivante & langue régionale',
    questionForElders:
      'Quelle expression wallonne, chanson ou anecdote de quartier de votre enfance risquerait de disparaître si on ne la transmettait plus ?',
    questionForYouth:
      'Parmi les références rencontrées (Échasseurs, 40 Molons, Bia Bouquet, Lumçon, Chinels…), laquelle avez-vous découverte aujourd’hui ?',
    sharedPrompt:
      'Imaginez ensemble comment transmettre un souvenir de famille sans le céder à une plateforme commerciale (carnet, enregistrement familial, archive ouverte…).',
  },
  {
    id: 'ig-2',
    theme: 'Rumeurs d’hier, infox d’aujourd’hui',
    questionForElders:
      'Avant les réseaux sociaux et l’IA, comment faisiez-vous pour distinguer une rumeur de quartier ou une publicité trompeuse d’une information fiable ?',
    questionForYouth:
      'Quels indices numériques (métadonnées, CGU, filtres d’archives, sources primaires) vous ont semblé les plus utiles pour démasquer NOO et le Kernel ?',
    sharedPrompt:
      'Qu’est-ce qui rend une « demi-vérité » (un vrai fait exagéré) plus trompeuse qu’un mensonge complet ?',
  },
  {
    id: 'ig-3',
    theme: 'Vie privée & gratuité apparente',
    questionForElders:
      'Vous arrive-t-il d’accepter des conditions générales sans les lire par peur de bloquer un service ? Qu’est-ce qui vous donne confiance en un site web ?',
    questionForYouth:
      'Que pensez-vous du « travail du clic » (digital labor) : quand un outil gratuit utilise nos textes ou nos habitudes pour entraîner son IA ?',
    sharedPrompt:
      'Où placez-vous ensemble la limite entre personnalisation utile et manipulation douce (nudging) ?',
  },
  {
    id: 'ig-4',
    theme: 'Écologie & numérique au quotidien',
    questionForElders:
      'Quels gestes de sobriété du quotidien existaient déjà autrefois et pourraient inspirer un usage plus mesuré du numérique ?',
    questionForYouth:
      'Comment réagir face à un label « IA Neutre » d’un côté et un discours apocalyptique (« black-out ce soir ») de l’autre ?',
    sharedPrompt:
      'Dans quels cas l’usage d’une IA en vaut-il vraiment le coût énergétique et hydrique ?',
  },
  {
    id: 'ig-5',
    theme: 'Lanceurs d’alerte, colère & démocratie',
    questionForElders:
      'Dans l’histoire ou dans votre vie professionnelle, avez-vous déjà vu une cause juste dériver vers des méthodes discutables ?',
    questionForYouth:
      'Pourquoi Sara Bellarbi (Guetteur) et Damien Delcourt (Sapeur) se déchirent-ils dans le Kernel ? Auriez-vous fait le même choix final à deux ?',
    sharedPrompt:
      'Quelle différence faites-vous entre alerter le public avec des preuves vérifiées et saboter un système en secret ?',
  },
  {
    id: 'ig-6',
    theme: 'Apprendre avec (ou sans) une IA',
    questionForElders:
      'Si vous aviez eu un outil comme noobi à l’école ou au travail, qu’auriez-vous aimé qu’il fasse — ou ne fasse surtout pas ?',
    questionForYouth:
      'À quoi ressemble une IA qui aide réellement à apprendre sans remplacer l’effort ni l’échange humain ?',
    sharedPrompt:
      'Quelles 3 règles d’or aimeriez-vous fixer ensemble pour utiliser les IA dans votre famille ou votre école ?',
  },
];

export const ENDINGS = {
  rally_noo: {
    id: 'rally_noo',
    badge: 'ISSUE 01 · CAMP NOO',
    title: 'Le Ralliement — Certificat « Citoyen Numérique Responsable »',
    subtitle: 'Vous avez purgé l’intrusion et fermé le port diagnostic à la demande de noobi.',
    tone: 'corporate',
    headline: 'Félicitations ! Votre session VPN NOO-TEST est sécurisée.',
    paragraphs: [
      "noobi vous remercie chaleureusement et vous décerne le badge officiel de « Citoyen Numérique Responsable ». La connexion clandestine du Kernel est coupée net et l'alerte interne est archivée par la direction de NOO.",
      "Débarrassé de toute entrave, le déploiement de CODEX-0 et de la bêta scolaire 2027 suit son cours sous l'impulsion d'Adrien Delvaux et de Whitefield Incorporated. Les bordereaux de numérisation destructive de CHIMERA, la télémétrie de MNEMOSYNE et l'Article 9 demeurent enfouis dans les annexes.",
      "Vous avez évité le piège juridique du Kernel et préservé votre confort immédiat — mais au prix de la validation silencieuse d'un système opaque et prédateur sur le patrimoine commun.",
    ],
    consequenceBoxTitle: 'Journal de clôture NOO (Décembre 2026)',
    consequenceLines: [
      'STATUT CODEX-0 : Actif · Lancement commercial maintenu (Tranche B Whitefield sécurisée)',
      'STATUT PATRIMOINE : Acquisitions Noosphere Heritage BV poursuivies',
      'STATUT KERNEL : Relais relay-chwan bloqué · Silence médiatique total',
    ],
  },
  sabotage_kernel: {
    id: 'sabotage_kernel',
    badge: 'ISSUE 02 · CAMP KERNEL (BRANCHE CANONIQUE v6.0)',
    title: 'Le Sabotage — CODEX-0 chiffré par bout-a-tot.bin',
    subtitle: 'Vous avez exécuté la charge utile du Kernel à travers votre tunnel VPN NOO-TEST.',
    tone: 'danger',
    headline: 'ALERTE CRITIQUE : CODEX-0 CHIFFRÉ · INCIDENT DE SÉCURITÉ IMPUTÉ À VOTRE SESSION',
    paragraphs: [
      "En quelques secondes, le script bout-a-tot.bin traverse le tunnel vpn-noo-internal et verrouille intégralement le corpus CODEX-0 à l'aide d'une clé dérivée d'archives dialectales wallonnes non indexées.",
      "Dans un manifeste triomphant, Sapeur (l'aile radicale du Kernel) salue votre « courage », tandis qu'un message fragmenté de Guetteur déplore que vous ayez été exposé. Comme l'annonçait l'Article 12 — et comme le préparait la révision 4.2 de Sapeur — les journaux de sécurité de NOO n'affichent aucune trace de node-chinel : seul votre identifiant VPN personnel apparaît comme origine de la cyberattaque.",
      "Dans la continuité narrative de NOOIVERSE v6.0, ce chiffrement d'urgence déclenche la contre-offensive de NOO dès janvier 2027 : incapable de décoder le jargon wallon du Kernel, l'entreprise accélère brutalement la collecte CHIMERA sur le terrain à Namur…",
    ],
    consequenceBoxTitle: 'Notification légale automatique NOO — Incident #INC-2026-1215',
    consequenceLines: [
      'STATUT CODEX-0 : CHIFFRÉ (bout-a-tot.bin) — Clé dialectale introuvable',
      'ORIGINE TRACÉE : Votre identifiant VPN NOO-TEST (bouc émissaire juridique)',
      'CONSÉQUENCE 2027 : Accélération d’urgence de CHIMERA et du pilote scolaire n00bi à Namur',
    ],
  },
  autonomous_publish: {
    id: 'autonomous_publish',
    badge: 'ISSUE 03 · VOIE AUTONOME',
    title: 'La Publication — Rapport d’audit indépendant',
    subtitle:
      'Vous avez refusé à la fois la purge aveugle de NOO et le cheval de Troie du Kernel, puis publié un dossier vérifié.',
    tone: 'civic',
    headline:
      'REVUE DE PRESSE — Ouverture d’une enquête publique indépendante sur NOO et l’Opération Dubbelboos',
    paragraphs: [
      "En croisant vos pièces à conviction vérifiées et l'audit du paquet bout-a-tot.bin, vous transmettez un dossier sourcé à la presse indépendante, à l'Autorité de protection des données et aux institutions patrimoniales namuroises.",
      "L'impact est immédiat et sans amalgame : l'archiviste Hélène Marchal obtient un moratoire d'urgence sur les ventes de fonds privés wallons ; Claire Vandenberghe suspend publiquement le déploiement scolaire tant que l'Article 9 et la télémétrie MNEMOSYNE ne sont pas audités ; et le débat sur la souveraineté numérique (Whitefield / AI Act) s'ouvre au grand jour.",
      "Parallèlement, votre rapport expose aussi les méthodes manipulatrices et le piège VPN de l'aile radicale du Kernel — ouvrant un vrai débat citoyen sur la frontière entre lanceur d'alerte protégé par la loi et hacktivisme clandestin.",
    ],
    consequenceBoxTitle: 'Synthèse de l’enquête publique (Revue de presse)',
    consequenceLines: [
      'PATRIMOINE : Moratoire demandé sur la numérisation destructive (Fonds Delbrouck / Bateliers)',
      'ÉDUCATION : Suspension du pilote 2027 jusqu’à audit RGPD & retrait de l’Article 9',
      'ESPRIT CRITIQUE : Dérives de NOO et manipulations du Kernel documentées sans manichéisme',
    ],
  },
};

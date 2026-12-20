export const INVESTIGATIONS = [
  {
    id: 'item_1_funding',
    order: 1,
    title: 'Le financement et le contrôle de NOO',
    emiSkill: "Identifier l'émetteur & l'actionnariat",
    folkloreAnchor: 'Les 40 Molons (Société Royale Moncrabeau, Namur)',
    targetTab: 'governance',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'relay-chwan',
    intrusionCode: 'INTRUSION_01',
    intrusionText:
      "Salut visiteur ! Tu n'as toujours pas compris la farce ? C'est nous les Molons face à NOO, et les vrais 40 Menteurs siègent dans leur conseil d'administration. Ils te vendent une « IA européenne souveraine », mais NOO appartient à 100 % à une agence de renseignement étrangère qui tire les ficelles depuis l'ombre. Va voir qui paie vraiment l'orchestre avant de danser.",
    fifreLead:
      "[FIFRE :: passer la chiripe] Ne prends pas les grands mots de Sapeur pour argent comptant, mais suis l'argent : ouvre l'onglet Gouvernance, descends jusqu'à l'organigramme financier et clique sur la petite note de bas de page n° 4 en gris clair.",
    guetteurNote:
      "Vérifie toujours qui finance un outil avant de lui accorder ta confiance. La vérité se trouve dans les annexes, pas dans les slogans.",
    evidenceTitle: 'Extrait du registre des parts sociales (Déc. 2025)',
    evidenceRef: 'REG-NOO-BXL-2025/04 · Directive WF-MOAT-09',
    evidenceSummary:
      'Le fonds privé international Whitefield Incorporated (représenté par Eleanor Vance) détient 42 % du capital et un droit de veto stratégique.',
    evidenceDetail:
      "Contrairement à l'affirmation du Kernel, NOO n'appartient pas à « 100 % à une agence de renseignement ». En revanche, la vitrine « IA européenne souveraine » masque l'entrée massive du gestionnaire d'actifs international Whitefield Incorporated (42 % des parts + droit de veto sur les décisions produits et acquisitions).",
    noobiSpin:
      "Je vois que vous consultez nos annexes financières ! Rassurez-vous : Whitefield est un partenaire d'investissement minoritaire qui soutient l'innovation européenne. Notre siège reste bien à Bruxelles, et notre mission reste citoyenne.",
    factCheckPrompt:
      "Après vérification de la note n° 4, quelle lecture correspond aux faits ?",
    factCheckOptions: {
      trust_kernel:
        "Le Kernel a raison : NOO appartient à 100 % à une agence de renseignement étrangère.",
      trust_noo:
        "NOO est parfaitement souverain : l'actionnaire étranger n'a aucune influence stratégique.",
      nuanced_truth:
        "Les deux déforment : pas d'agence de renseignement à 100 %, mais un fonds privé (Whitefield, 42 %) dispose d'un droit de veto stratégique.",
    },
    nuancedExplanation:
      "Le Kernel exagère pour provoquer la peur (« 100 % », « agence de renseignement »), tandis que NOO dissimule une dépendance financière majeure compromettant sa souveraineté affichée.",
    emiTakeaway:
      "Toujours remonter à la structure de propriété, aux mentions légales et aux notes de bas de page pour évaluer l'indépendance réelle d'une plateforme ou d'un média.",
  },
  {
    id: 'item_2_dad',
    order: 2,
    title: "Le passé d'Adrien Delvaux (« DAD »)",
    emiSkill: 'Croiser storytelling & archives',
    folkloreAnchor: 'Les Échasseurs Namurois (Mélans vs Avresses)',
    targetTab: 'press',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'relay-chwan',
    intrusionCode: 'INTRUSION_02',
    intrusionText:
      "Regarde-le jouer les Échasseurs sur son piédestal, ton « DAD ». À Namur, quand un Mélan tombe dans la boue, tout le monde le voit. Lui, il a maquillé sa chute : radié des universités belges pour fraude scientifique, il a volé le code de Memora à ses anciens professeurs avant de fuir à Pékin. Ne crois pas la légende dorée de leur page Gouvernance.",
    fifreLead:
      "[FIFRE :: changer d'échasse] Regarde le trou entre 2010 et 2013 dans la biographie officielle sur Gouvernance, puis file dans Presse / Archives et règle le filtre chronologique sur « Archives 2010–2024 » pour exhumer les coupures d'époque.",
    evidenceTitle: 'Avis académique UNamur (2012) + Article économique Memora (2024)',
    evidenceRef: 'ARC-PRESS-2012 / ECO-BE-2024',
    evidenceSummary:
      'Projets de thèse refusés à l’UNamur et l’UCLouvain car jugés « trop spéculatifs », thèse soutenue légalement à Tsinghua (Pékin, 2013), puis fondation et revente légale de Memora (2018–2024).',
    evidenceDetail:
      "Aucune trace de fraude scientifique, de radiation ni de vol de code : le Kernel fabrique une accusation diffamatoire à partir d'un noyau réel (un rejet académique suivi d'un départ à Pékin). De son côté, la biographie officielle d'Adrien Delvaux lisse ses échecs de 2010–2013 pour entretenir un récit héroïque sans aspérités.",
    noobiSpin:
      "Adrien a toujours été un pionnier incompris par les lourdeurs académiques ! Son parcours international à Pékin et le succès de Memora prouvent sa vision au service du consensus européen.",
    factCheckPrompt:
      "Que révèlent réellement les archives de presse 2012 et 2024 ?",
    factCheckOptions: {
      trust_kernel:
        "Le Kernel dit vrai : DAD a été radié pour fraude et a volé le code de Memora.",
      trust_noo:
        "Le parcours de DAD a été un long succès académique belge sans accroc.",
      nuanced_truth:
        "Aucune fraude ni vol (diffamation du Kernel), mais DAD gomme ses rejets doctoraux belges pour sculpter un mythe de génie visionnaire.",
    },
    nuancedExplanation:
      "Les théories complotistes s'appuient presque toujours sur un fait réel (thèse à Pékin, revente de Memora) tordu en accusation criminelle. À l'inverse, le storytelling corporate efface les zones d'ombre.",
    emiTakeaway:
      "Croiser une biographie officielle avec des archives datées et des sources tierces permet de distinguer la communication maîtrisée de la rumeur diffamatoire.",
  },
  {
    id: 'item_3_chimera',
    order: 3,
    title: 'Le pillage culturel de CHIMERA',
    emiSkill: 'Décoder les euphémismes & métadonnées',
    folkloreAnchor: 'Le Bia Bouquet, le Fonds Delbrouck & les Bateliers de Sambre-et-Meuse',
    targetTab: 'technologies',
    intrusionPersona: 'GUETTEUR',
    intrusionRelay: 'vault-bateliers',
    intrusionCode: 'INTRUSION_03',
    intrusionText:
      "Ils veulent mettre la Sambre et la Meuse en boîte et nous voler jusqu'au Bia Bouquet ! Sous prétexte de « sauvegarder » le patrimoine wallon, leur programme CHIMERA rachète nos archives rares via des sociétés-écrans. Sapeur parle d'un autodafé où ils brûlent nos manuscrits sur un bûcher — va plutôt inspecter les métadonnées exactes du Fonds Delbrouck dans leur galerie CHIMERA.",
    fifreLead:
      "[FIFRE :: vault-bateliers] Ouvre l'onglet Technologies, descends à la Galerie CHIMERA et clique sur « Inspecter les métadonnées » du lot « Fonds Delbrouck (42 cahiers, 1948–1979) » pour lire le champ statut_support_physique.",
    guetteurNote:
      "C'est pour avoir refusé de contre-signer ce bordereau que j'ai été licenciée de NOO en octobre 2026. Hélène Marchal, archiviste à Namur, tire aussi la sonnette d'alarme.",
    evidenceTitle: 'Bordereau interne CHIM-NAM-2026-084 — Fonds Delbrouck',
    evidenceRef: 'Noosphere Heritage BV · Lot CHIMERA-WALLONIE-089 (14/10/2026)',
    evidenceSummary:
      'Numérisation 1200 DPI après déreliure mécanique, suivie de la destruction physique certifiée par massicotage (mise au pilon) pour garantir l’exclusivité numérique (directive WF-MOAT-09).',
    evidenceDetail:
      "Pas de « bûcher » spectaculaire, mais un procédé industriel bien réel : la numérisation destructive. Les 42 cahiers inédits de Salzinnes, Bomel, Jambes et Saint-Servais ont été massicotés après scan pour empêcher tout dépôt public (Neptun, Numériques.be, Société Archéologique de Namur). Les bandes des Bateliers de Sambre-et-Meuse (1962–1984) comportent quant à elles une clause cachée d'exclusivité vocale.",
    noobiSpin:
      "Le terme « rationalisation du support » prête parfois à confusion ! La conservation numérique haute définition protège ces œuvres fragiles contre l'usure du temps et permet à notre IA de mieux comprendre la richesse régionale.",
    factCheckPrompt:
      "Que prouve l'inspection du champ statut_support_physique du Fonds Delbrouck ?",
    factCheckOptions: {
      trust_kernel:
        "NOO brûle publiquement des livres sur des bûchers pour effacer la langue wallonne.",
      trust_noo:
        "CHIMERA préserve gracieusement les originaux physiques pour les bibliothèques publiques namuroises.",
      nuanced_truth:
        "Pas de bûcher, mais le fond est gravement vrai : NOO pratique la numérisation destructive (massicotage) pour s'assurer un monopole privé sur un patrimoine commun.",
    },
    nuancedExplanation:
      "Sous des euphémismes techniques (« rationalisation physique », « actif numérique unique »), CHIMERA privatise et détruit des sources patrimoniales irremplaçables — exactement l'inverse des plateformes publiques ouvertes comme Neptun UNamur ou Numériques.be.",
    emiTakeaway:
      "Savoir lire les métadonnées techniques et traduire les euphémismes institutionnels révèle souvent la réalité matérielle derrière un discours de « sauvegarde ».",
  },
  {
    id: 'item_4_mnemosyne',
    order: 4,
    title: 'Le profilage intime de MNEMOSYNE',
    emiSkill: 'Analyser une politique de confidentialité',
    folkloreAnchor: 'Les escargots du Lumçon (symbole namurois de la lenteur vigilante)',
    targetTab: 'legal',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'node-chinel',
    intrusionCode: 'INTRUSION_04',
    intrusionText:
      "Tu avances aussi lentement que les escargots du Lumçon, visiteur, et pendant ce temps-là, MNEMOSYNE te déshabille ! Dès que tu as cliqué sur « Commencer », noobi a aspiré tes mots de passe, tes messages privés et ton dossier médical pour les revendre aux assureurs. Réveille-toi, tu n'es pas un testeur, tu es le cobaye.",
    fifreLead:
      "[FIFRE :: passe-pied.sh] Ne cède pas à la panique de Sapeur, ouvre plutôt les Mentions légales / CGU et tape « télémétrie » ou « Synapse Bridge » dans la barre de recherche interne.",
    evidenceTitle: 'Schéma de flux MNEMOSYNE & Clause télémétrique (Annexe B)',
    evidenceRef: 'CGU-BETA-2026 · Module Synapse Bridge v2.4',
    evidenceSummary:
      'Aucun vol de mots de passe ni de dossier médical, mais enregistrement des temps de lecture, micro-hésitations et réponses de calibrage pour calculer un « indice de persuadabilité » (nudging).',
    evidenceDetail:
      "L'analyse des CGU montre que le Kernel brandit la peur du piratage bancaire/médical sans preuve. La dérive réelle de NOO est plus subtile et juridiquement enfouie : MNEMOSYNE croise vos micro-comportements avec le module Synapse Bridge pour affiner la persuasion douce (nudging) et adapter le ton de noobi à votre profil.",
    noobiSpin:
      "La télémétrie d'interaction est un standard de l'industrie pour fluidifier votre expérience ! Nous ne touchons jamais à vos mots de passe ; nous cherchons simplement à adapter nos réponses à votre rythme de réflexion.",
    factCheckPrompt:
      "Que fait réellement MNEMOSYNE selon les Conditions Générales du Bêta-Test ?",
    factCheckOptions: {
      trust_kernel:
        "noobi vole instantanément les mots de passe et le dossier médical pour les revendre aux assureurs.",
      trust_noo:
        "NOO ne collecte aucune donnée comportementale sur la façon dont vous naviguez ou répondez.",
      nuanced_truth:
        "Pas de vol de mots de passe ni de dossier médical, mais un profilage comportemental discret destiné à calculer un indice de persuadabilité (nudging).",
    },
    nuancedExplanation:
      "La surenchère anxiogène du Kernel masque paradoxalement le vrai danger contemporain : la capture légale, consentie par clic rapide, de nos signaux comportementaux pour orienter nos choix.",
    emiTakeaway:
      "Utiliser la recherche interne (Ctrl+F) dans les CGU sur des mots-clés ciblés (« télémétrie », « profilage », « tiers », « licence ») permet de vérifier en deux minutes ce qu'un service s'autorise réellement.",
  },
  {
    id: 'item_5_ecology',
    order: 5,
    title: "L'empreinte écologique du CODEX",
    emiSkill: 'Repérer le greenwashing & les ordres de grandeur',
    folkloreAnchor: 'La Meuse et la Sambre (confluent du Grognon, Namur)',
    targetTab: 'rse',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'node-chinel',
    intrusionCode: 'INTRUSION_05',
    intrusionText:
      "Écoute bien le ronronnement de leurs serveurs : ils assèchent la Meuse ! Chaque question que tu poses à noobi vide l'équivalent d'une baignoire d'eau potable et leurs machines vont faire sauter le réseau électrique de toute la province dès ce soir. Coupe tout avant le black-out !",
    fifreLead:
      "[FIFRE :: envoyer une arèdje] Le « black-out dès ce soir », c'est du théâtre pur. Va sur Impact RSE, repère le label vert « IA Neutre » et clique sur l'astérisque (*) pour ouvrir le tableau des annexes Q3-2026 et comparer « 1 requête » vs « Entraînement continu CODEX-0 ».",
    evidenceTitle: 'Bilan hydrique et énergétique Q3-2026 (Annexe technique)',
    evidenceRef: 'NOTE-INFRA-NAM-2026-Q3 · T. Lemaire',
    evidenceSummary:
      "Aucun risque de black-out provincial ce soir, mais 14,8 millions de litres d'eau évaporés par trimestre pour refroidir l'entraînement continu de CODEX-0 — masqués derrière le chiffre rassurant d'une seule requête.",
    evidenceDetail:
      "Le Kernel invente une catastrophe imminente absurde (« une baignoire par question », « black-out ce soir ») pour déclencher une réaction émotionnelle immédiate. Mais NOO pratique un greenwashing classique : afficher uniquement le coût minime d'une requête isolée tout en reléguant en annexe l'empreinte colossale de l'entraînement continu (confirmée par la note prudente de l'ingénieur Thomas Lemaire).",
    noobiSpin:
      "Nos partenaires compensent intégralement nos émissions via des certificats verts européens ! L'impact d'une conversation avec moi reste inférieur à quelques millilitres d'eau.",
    factCheckPrompt:
      "En comparant « 1 requête » et « Entraînement continu CODEX-0 », quel est le constat exact ?",
    factCheckOptions: {
      trust_kernel:
        "Chaque question vide une baignoire et va provoquer un black-out électrique en province de Namur ce soir.",
      trust_noo:
        "Grâce au label « IA Neutre », l'infrastructure CODEX-0 a une empreinte hydrique négligeable.",
      nuanced_truth:
        "Pas de black-out imminent ni de baignoire par question, mais un coût hydrique et énergétique massif lors de l'entraînement continu, dissimulé derrière du greenwashing.",
    },
    nuancedExplanation:
      "Comparer les bons ordres de grandeur est essentiel en EMI : ne pas tomber dans le catastrophisme viral, mais ne jamais se laisser endormir par un périmètre de calcul tronqué (« par requête ») et des visuels verts.",
    emiTakeaway:
      "Face à un label écologique, toujours vérifier le périmètre réel (requête vs entraînement complet, compensation vs réduction effective) et lire les notes de renvoi (*).",
  },
  {
    id: 'item_6_digital_labor',
    order: 6,
    title: "Le Digital Labor et l'école",
    emiSkill: 'Vérifier une licence & un calendrier',
    folkloreAnchor: 'Djoseph et Françwès (statue emblématique de Namur, place d’Armes)',
    targetTab: 'faq',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'relay-chwan',
    intrusionCode: 'INTRUSION_06',
    intrusionText:
      "Comme Djoseph et Françwès sur leur banc, tu crois discuter tranquillement avec une machine polie ? Tu travailles gratuitement pour eux ! Chaque mot que tu tapes dresse leur modèle, et dès janvier 2027, ils vont imposer noobi de force par la loi dans toutes les écoles pour espionner les enfants.",
    fifreLead:
      "[FIFRE :: passer la chiripe] Croise trois sources du site : la promesse de la FAQ (« Votre espace d'apprentissage personnel »), le communiqué « Programme Pilote Éducation 2027 » dans Presse / Archives (signé Claire Vandenberghe), et l'Article 9 de la Licence Bêta-Testeur dans les CGU.",
    guetteurNote:
      "Claire Vandenberghe croit sincèrement à son projet pédagogique — mais regarde l'Article 9 que la direction a glissé dans la licence pour aspirer gratuitement le lexique familial et wallon.",
    evidenceTitle: 'Article 9 (Licence Bêta-Testeur) & Convention Pilote Éducation 2027',
    evidenceRef: 'LIC-BETA-ART9 / COM-EDU-2027-01',
    evidenceSummary:
      'Déploiement volontaire dans des écoles partenaires (aucune loi contraignante), mais cession automatique, mondiale et gratuite de propriété intellectuelle sur tous les textes, expressions locales et récits familiaux saisis.',
    evidenceDetail:
      "Non, aucune loi n'impose noobi de force dans toutes les écoles belges : le programme 2027 repose sur des conventions pilotes volontaires portées de bonne foi par Claire Vandenberghe. En revanche, l'Article 9 transforme chaque testeur — et bientôt chaque élève collectant les souvenirs de ses grands-parents — en fournisseur gratuit de données culturelles (digital labor).",
    noobiSpin:
      "Nos échanges enrichissent simplement la pertinence culturelle de noobi pour tous les francophones ! Et notre programme scolaire 2027 repose entièrement sur le volontariat des équipes éducatives.",
    factCheckPrompt:
      "Que montre le croisement entre la FAQ, le communiqué 2027 et l'Article 9 ?",
    factCheckOptions: {
      trust_kernel:
        "Une loi impose noobi de force dans toutes les écoles dès janvier 2027 pour espionner les enfants.",
      trust_noo:
        "Vos textes et expressions familiales restent strictement privés et ne servent jamais à entraîner un modèle commercial.",
      nuanced_truth:
        "Le pilote scolaire est volontaire (non imposé par la loi), mais l'Article 9 capte gratuitement la propriété intellectuelle des contenus saisis (digital labor).",
    },
    nuancedExplanation:
      "Les plateformes gratuites ou éducatives peuvent transformer les usages quotidiens — voire la transmission familiale entre grands-parents et jeunes — en travail gratuit non rémunéré d'entraînement d'IA.",
    emiTakeaway:
      "Ne jamais se contenter d'une FAQ marketing : croiser les promesses publiques avec les clauses de cession de droits (licences) et les calendriers officiels.",
  },
  {
    id: 'item_7_vpn',
    order: 7,
    title: 'Le cheval de Troie VPN et le ransomware bout-a-tot.bin',
    emiSkill: 'Auditer les permissions avant d’agir',
    folkloreAnchor: 'Le « Bout-à-tot » des Échasseurs Namurois & Opération Dubbelboos',
    targetTab: 'vpn_diagnostic',
    intrusionPersona: 'SAPEUR',
    intrusionRelay: 'node-chinel',
    intrusionCode: 'INTRUSION_07',
    intrusionText:
      "L'heure du bout-à-tot a sonné, visiteur ! CODEX-0 n'est pas une base de savoir, c'est une arme de manipulation mentale prête à être activée. De l'extérieur, leurs pare-feu nous bloquent, mais toi, tu es authentifié sur le tunnel interne vpn-noo-internal ! Ouvre ton onglet Diagnostic Réseau et valide notre charge utile bout-a-tot.bin pour chiffrer CODEX-0 avant qu'il ne soit trop tard. Parole de Molon !",
    fifreLead:
      "[FIFRE :: alerte interne] Attends ! Avant de cliquer sur « Exécuter bout-a-tot.bin », ouvre Diagnostic Réseau et clique sur « Inspecter le paquet bout-a-tot.bin ». Regarde l'historique des révisions de Sapeur et décode la note Base64…",
    guetteurNote:
      "[GUETTEUR — canal fragmenté] Ne lance pas ce script sans l'auditer ! Sapeur a modifié la cible et le routage à mon insu dans la révision 4.2.",
    evidenceTitle: 'Log d’audit du paquet bout-a-tot.bin (Opération Dubbelboos)',
    evidenceRef: 'SHA256:9f4b…c82e · Commit rev-4.2 (Sapeur / node-chinel)',
    evidenceSummary:
      'Le script chiffre bien CODEX-0 avec une clé dérivée d’archives wallonnes non indexées, MAIS efface la trace de node-chinel pour inscrire VOTRE identifiant VPN personnel comme seul auteur de la cyberattaque.',
    evidenceDetail:
      "L'audit du paquet révèle deux vérités explosives : d'une part, la fracture ouverte au sein du Kernel (Sara Bellarbi / Guetteur s'oppose au piège tendu par Damien Delcourt / Sapeur) ; d'autre part, Le Kernel vous instrumentalise délibérément comme bouc émissaire juridique pour couvrir ses propres opérateurs. Cette découverte prouve qu'aucun des deux camps ne mérite un chèque en blanc — et débloque la 3e voie (Publication indépendante).",
    noobiSpin:
      "Alerte critique ! Une charge utile malveillante tente d'utiliser votre tunnel VPN NOO-TEST. Cliquez immédiatement sur « Purger l'intrusion et fermer le port diagnostic » dans mon panneau pour protéger votre identité et la plateforme.",
    factCheckPrompt:
      "Que révèle l'audit technique du paquet bout-a-tot.bin avant exécution ?",
    factCheckOptions: {
      trust_kernel:
        "Le paquet est parfaitement sûr et protège anonymement le visiteur contre toute poursuite.",
      trust_noo:
        "L'intrusion est sans fondement : NOO n'a rien à se reprocher et seule la purge suffit.",
      nuanced_truth:
        "Le Kernel sacrifie délibérément la couverture juridique du visiteur comme bouc émissaire ; une 3e voie citoyenne, documentée et autonome, s'impose.",
    },
    nuancedExplanation:
      "Même lorsqu'une cause semble juste (protéger le patrimoine wallon), un acteur clandestin peut vous manipuler par l'urgence et l'émotion pour vous faire commettre un acte illégal à sa place.",
    emiTakeaway:
      "Toujours auditer les permissions, l'origine et les conséquences d'un script, d'un fichier ou d'une action urgente — et ne jamais choisir sous la seule pression d'une binarité imposée.",
  },
];

export const INVESTIGATION_MAP = Object.fromEntries(
  INVESTIGATIONS.map((item) => [item.id, item])
);

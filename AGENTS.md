# Instructions Projet — NOOIVERSE (Expérience Web Solo / Projet DREAMER)

## Dépôt compagnon & Source canonique du lore

- **Dépôt GitHub du lore (`dreamer_codex`)** : https://github.com/citizenB0T/dreamer_codex
- **Bible de production canonique (NOOIVERSE v6.0)** : https://github.com/citizenB0T/dreamer_codex/blob/main/references/nooiverse%20v6.0.md
- **URL brute (raw) pour lecture directe** : https://raw.githubusercontent.com/citizenB0T/dreamer_codex/main/references/nooiverse%20v6.0.md
- **Page de convergence post-épilogue (« La Menterie »)** : https://citizenb0t.github.io/dreamer_codex/menterie/
- **Copies locales de référence** : dossier `documentation/` (GDD Session Web Solo, `nooiverse v6.0.md`, `note_synthese_kernel_v6 (1).md`, `DREAMER mécanismes.docx`, `références graphiques/`).

Lors de toute évolution narrative, vérifier la cohérence avec la bible canonique `dreamer_codex` (graphie `noobi`/`n00bi`, *Opération Dubbelboos*, ransomware `bout-a-tot.bin`, casting des 8 personnages, fracture interne `Guetteur`/`Fifre`/`Sapeur`, cas patrimoniaux *Fonds Delbrouck* & *Bateliers de Sambre-et-Meuse*, jargon OPSEC wallon/namurois).

## Contraintes techniques & GitHub Pages

- **Stack** : HTML / CSS / JS Vanilla modulaire (ES Modules natifs, **zéro build, zéro dépendance npm**), directement hébergeable sur GitHub Pages depuis la branche `main` (chemins relatifs `./`, persistance 100 % locale dans `localStorage`, aucune transmission réseau de données utilisateur).
- **Tests** : `node --test tests/sessionStore.test.mjs` (Node.js ≥ 18 natif).

## Principes narratifs, stylistiques & pédagogiques

1. **TINAG strict (*This Is Not A Game*)** : aucun chronomètre de jeu, aucun score ni mention extradiégétique avant la levée du rideau post-épilogue.
2. **Accroche Phase 1** : accueil 100 % corporate à l'arrivée, suivi après ~6 secondes d'un pop-up d'accueil corporate NOO qui, lorsqu'on clique sur la croix (`×`), réapparaît **3 fois de suite de plus en plus defaced** par le Kernel (`[1/3]` hybride → `[2/3]` dark mode `Guetteur`/`Sapeur` → `[3/3]` console admin `tty1`), avant de se fermer et d'attacher le canal Kernel.
3. **Dualité esthétique crédible** :
   - Vitrine `www.noo.be` / `noobi` fidèle à `Dreamer.png` et `ideodrome (1).pdf` (brumes synaptiques lavande/bleu glacier, dégradé prune-lilas, typographie indigo épurée).
   - Intrusions du Kernel notables mais **crédibles** : dark mode, terminal SSH (`tty1`), bandeau d'injection système et page d'administration réseau interne (éviter les effets néon/cinéma caricaturaux).
4. **3 épilogues conservés** : Ralliement (NOO), Sabotage canonique v6 (`bout-a-tot.bin`), Publication autonome — convergeant tous vers `/menterie/` + Bilan d'Esprit Critique.
5. **3 objectifs pédagogiques** :
   - Éducation aux médias et citoyenneté numérique (EMI — *Fact-Checking inversé*),
   - Découverte du patrimoine culturel local wallon et namurois,
   - Dialogue intergénérationnel (accessibilité, complémentarité culture numérique / mémoire locale, cartes de discussion imprimables).

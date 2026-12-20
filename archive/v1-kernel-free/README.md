# NOO (`www.noo.be`) — Vitrine Corporate & Fondation de l'Expérience SOLO (Projet DREAMER)

Site web statique multi-pages (**HTML / CSS / JS Vanilla**, zéro build, zéro dépendance, hébergeable directement sur **GitHub Pages**) construisant la **vitrine corporate réaliste de NOO** autour de son offre grand public centralisée **`noo+`** (augmentation cognitive & noosphère européenne).

> **Étape actuelle (Étape 1 — Socle Corporate Pur) :** Vitrine 100 % corporate intemporelle (chronologie cyclique v6.1, sans années civiles fixes ni noms de code internes visibles), prête à recevoir en Étape 2 les fissures documentaires et les mécaniques d'intrusion des `m0l0ns` (Le Kernel) alignées sur [snail-unamur/dreamer_codex](https://github.com/snail-unamur/dreamer_codex).

## Pages du site

- `index.html` — Accueil (*« Nous vous reconnectons à vous. »*, manifeste, aperçu `noo+`, témoignages)
- `solutions.html` — Offre centralisée **`noo+`** (démonstrateur interactif, architecture cognitive, formules, FAQ)
- `patrimoine.html` — Initiative **Patrimoine & Mémoire vivante** (atelier de Namur, formulaire de proposition d'archive)
- `gouvernance.html` — À propos, équipe dirigeante élargie (8 profils), implantations (*Avenue Louise 251, Bruxelles* & *Rue Godefroid 5bis, 5000 Namur*) et Charte Éthique
- `durabilite.html` — Sobriété numérique, inférence proportionnée et engagement « IA Neutre »
- `presse.html` — Communiqués intemporels, contacts presse et kit média
- `legal.html` — Mentions légales, RGPD/DPO, cookies et CGU de `noo+`

## Archive précédente

La première version complète (v6.0 monopage avec console Kernel) a été conservée de façon autonome dans `archive/` (`node --test archive/tests/sessionStore.test.mjs`).

## Tests automatisés

```bash
node --test tests/corporateSite.test.mjs
```

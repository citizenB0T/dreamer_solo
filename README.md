# NOOIVERSE — Expérience Web Solo « Bêta-Test Citoyen » (Projet DREAMER)

Application web statique (**HTML / CSS / JS Vanilla modulaire**, zéro build, zéro dépendance) matérialisant le huis clos numérique grand public du projet **DREAMER** (Fédération Wallonie-Bruxelles / Namur), mise à jour avec la bible **NOOIVERSE v6.0**.

## Trois objectifs pédagogiques

1. **Éducation aux médias et citoyenneté numérique (EMI)** : mécanique de *Fact-Checking inversé* sur 7 dossiers (actionnariat, archives, métadonnées, CGU/profilage, greenwashing, digital labor, audit VPN) dans le respect strict du principe **TINAG** (*This Is Not A Game* — aucun chrono ni score visible avant la levée du rideau).
2. **Patrimoine culturel wallon & namurois** : ancrage concret dans les fonds et traditions locales (*Fonds Delbrouck*, *Bateliers de Sambre-et-Meuse*, *40 Molons*, *Échasseurs Namurois*, *Bia Bouquet*, *Lumçon*, *Djoseph et Françwès*, *Masuis*, *Chinels / Opération Dubbelboos*, *Marches ESM*, *Le Guetteur Wallon*), prolongé par 10 fiches sourcées vers *Neptun UNamur*, *Numériques.be* et *KBR Belgica*.
3. **Dialogue intergénérationnel** : complémentarité naturelle entre repères numériques et mémoire culturelle locale, mode « Confort de lecture », et **6 cartes de discussion intergénérationnelle** imprimables dans le bilan post-épilogue.

## Déploiement sur GitHub Pages

Aucun outil de build n'est requis :

1. Poussez ce dépôt sur GitHub (branche `main`).
2. Dans **Settings → Pages → Build and deployment**, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site fonctionne immédiatement sur `https://<utilisateur>.github.io/<depot>/` (chemins relatifs `./`, stockage 100 % local dans `localStorage`, aucune donnée transmise sur un serveur).

## Lancer localement & exécuter les tests

- **Tests automatisés (Node.js ≥ 18, zéro dépendance)** :
  ```bash
  node --test tests/sessionStore.test.mjs
  ```
- **Prévisualisation locale** : ouvrir le dossier via n'importe quel serveur statique (ex. `npx serve .` ou extension *Live Server*).

## Architecture des fichiers

- `index.html` — Point d'entrée `www.noo.be` (inclut un commentaire source HTML caché signé `Fifre`).
- `css/theme.css` — Système visuel dual (vitrine NOO inspirée de `Dreamer.png` et `ideodrome` vs console Kernel, accessibilité et `@media print`).
- `js/data/investigations.js` — Les 7 séquences d'investigation EMI & folklore namurois.
- `js/data/siteContent.js` — Contenus de `www.noo.be`, galerie CHIMERA, presse, CGU, FAQ et charge utile `bout-a-tot.bin`.
- `js/data/heritageAndDebrief.js` — Glossaire OPSEC, 10 fiches patrimoine, 6 cartes intergénérationnelles, 3 épilogues et lien `/menterie/`.
- `js/state/sessionStore.js` — Machine à états narrative TINAG et calcul du Radar de discernement.
- `js/components/` — `brandVisuals.js`, `sitePages.js`, `noobiSidebar.js`, `kernelConsole.js`, `epilogueDebrief.js`.
- `js/app.js` — Orchestration DOM et persistance locale.

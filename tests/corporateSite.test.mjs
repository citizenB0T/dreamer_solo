import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchSite } from '../js/searchIndex.js';
import { AMBIENT_CONFIG } from '../js/ambientAudio.js';
import { CHAT_QUICK_REPLIES, findChatReply } from '../js/chatWidget.js';
import {
  DEFAULT_TELEMETRY_CONFIG,
  buildExitGuidance,
  getActiveIntrusions,
  getCookieBannerCopy,
  getEffectiveDelay,
  getIntrusionById,
  getKernelChatInterference,
  getTabRecallTitles,
  isIndexPathname,
  mergeTelemetryConfig,
  searchKernelCrahias,
} from '../js/kernelEngine.js';
import {
  CODEX_EMI_SHEETS,
  CODEX_MENTERIE_URL,
  FIVE_RED_FLAGS,
  isBoutATotFile,
  isClimaxUnlocked,
} from '../js/climaxFlow.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = [
  'index.html',
  'solutions.html',
  'patrimoine.html',
  'gouvernance.html',
  'durabilite.html',
  'presse.html',
  'legal.html',
];

const FORBIDDEN_STAGE1_TERMS = [
  /\bARGUS\b/i,
  /\bMNEMOSYNE\b/i,
  /\bCHIMERA\b/i,
  /\bCODEX\b/i,
  /NOO²/,
  /\bn00bi\b/i,
  /\bnoobi\b/i,
  /\bKernel\b/i,
  /\bm0l0ns?\b/i,
  /bout-a-tot/i,
  /\bDubbelboos\b/i,
  /\bWhitefield\b/i,
  /\bDREAMER\b/i,
];

const FIXED_YEARS = /\b(2012|2024|2025|2026|2027)\b/;

test('Les 7 pages HTML corporate existent et référencent des assets locaux valides', () => {
  for (const page of PAGES) {
    const filePath = path.join(ROOT, page);
    assert.ok(fs.existsSync(filePath), `Page manquante : ${page}`);
    const html = fs.readFileSync(filePath, 'utf8');

    // Vérifier chaque référence locale ./assets/, ./css/, ./js/
    const localRefs = [...html.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)].map(
      (m) => m[1]
    );
    assert.ok(localRefs.length > 0, `Aucune référence locale trouvée dans ${page}`);
    for (const ref of localRefs) {
      const target = path.join(ROOT, ref);
      assert.ok(
        fs.existsSync(target),
        `Ressource introuvable référencée dans ${page} : ${ref}`
      );
    }
  }
});

test('Étanchéité Étape 1 : zéro nom de code ARG et zéro année civile figée dans les 7 pages', () => {
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    for (const pattern of FORBIDDEN_STAGE1_TERMS) {
      assert.equal(
        pattern.test(html),
        false,
        `Fuite ARG détectée dans ${page} (${pattern})`
      );
    }
    assert.equal(
      FIXED_YEARS.test(html),
      false,
      `Année civile figée détectée dans ${page}`
    );
  }
});

test('Cohérence géographique & équipe : Rue Godefroid 5bis (Namur) partout et 8 profils sur gouvernance.html', () => {
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    assert.ok(
      html.includes('Rue Godefroid 5bis, 5000 Namur'),
      `Adresse de Namur manquante dans ${page}`
    );
  }

  const govHtml = fs.readFileSync(path.join(ROOT, 'gouvernance.html'), 'utf8');
  for (const person of [
    'Adrien Delvaux',
    'Claire Vandenberghe',
    'Thomas Lemaire',
    'Eleanor Vance',
    'Marc-Antoine Peeters',
    'Nadia El Mansouri',
    'Julien Verstraeten',
    'Sophie De Clercq',
  ]) {
    assert.ok(govHtml.includes(person), `Membre manquant sur gouvernance.html : ${person}`);
  }
});

test('Barre de recherche globale présente sur les 7 pages et moteur searchSite fonctionnel sans fuite ARG', () => {
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    assert.ok(
      html.includes('data-open-search'),
      `Bouton de recherche manquant dans ${page}`
    );
  }

  const indexSource = fs.readFileSync(path.join(ROOT, 'js', 'searchIndex.js'), 'utf8');
  for (const pattern of FORBIDDEN_STAGE1_TERMS) {
    assert.equal(pattern.test(indexSource), false, `Fuite ARG dans searchIndex.js (${pattern})`);
  }
  assert.equal(FIXED_YEARS.test(indexSource), false, 'Année figée dans searchIndex.js');

  assert.ok(searchSite('noo+').length >= 3);
  assert.ok(searchSite('Rue Godefroid').some((r) => r.url.includes('patrimoine.html') || r.url.includes('gouvernance.html')));
  assert.ok(searchSite('Claire Vandenberghe').some((r) => r.url === './gouvernance.html'));
  assert.ok(searchSite('rgpd').some((r) => r.url.includes('legal.html')));
  assert.equal(searchSite('motinexistantxyz').length, 0);
});

test('Bouton ambiance sonore Tone.js présent sur les 7 pages et configuration harmonique valide', () => {
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    assert.ok(
      html.includes('data-audio-toggle'),
      `Bouton d'ambiance sonore manquant dans ${page}`
    );
  }
  assert.equal(AMBIENT_CONFIG.defaultEnabled, true);
  assert.ok(AMBIENT_CONFIG.padChords.length >= 4);
  assert.ok(AMBIENT_CONFIG.chimeNotes.length >= 4);
});

test('Style de marque noo+ uniformisé (.nooplus-wordmark) sur tout le texte visible des 7 pages', () => {
  for (const page of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
    const body = html.slice(html.indexOf('<body'));
    const parts = body.split(/(<[^>]+>)/g);
    let styledCount = 0;
    for (let i = 0; i < parts.length; i += 2) {
      const prevTag = i > 0 ? parts[i - 1] : '';
      if (parts[i].includes('noo+')) {
        assert.ok(
          prevTag.includes('nooplus-wordmark'),
          `Occurrence de noo+ non stylisée trouvée dans ${page} : "${parts[i].trim()}"`
        );
        styledCount += 1;
      }
    }
    assert.ok(styledCount > 0, `Aucune occurrence stylisée de noo+ dans ${page}`);
  }
});

test('Chatbot corporate ("Comment pouvons-nous vous aider ?") fonctionnel et 100 % étanche Étape 1', () => {
  assert.ok(CHAT_QUICK_REPLIES.length >= 4, 'Au moins 4 suggestions rapides attendues');

  const loc = findChatReply('Où se trouvent vos bureaux à Namur ?');
  assert.equal(loc.id, 'locations');
  assert.match(loc.reply, /Rue Godefroid 5bis, 5000 Namur/);

  const rgpd = findChatReply('Politique RGPD et vie privée');
  assert.equal(rgpd.id, 'privacy');
  assert.match(rgpd.reply, /RGPD/);

  const pat = findChatReply('Parlez-moi du patrimoine wallon');
  assert.equal(pat.id, 'patrimoine');
  assert.match(pat.reply, /Patrimoine/);

  const noo = findChatReply('Qu’est-ce que noo+ ?');
  assert.equal(noo.id, 'nooplus');
  assert.match(noo.reply, /noo\+/);

  const fallback = findChatReply('Question totalement inconnue xyz123');
  assert.equal(fallback.id, 'fallback');
  assert.equal(fallback.showQuickReplies, true);

  // Vérifier qu'aucune réponse corporate de base ne fuite d'élément ARG (avant tunnel)
  const chatSrcNoImports = fs
    .readFileSync(path.join(ROOT, 'js', 'chatWidget.js'), 'utf8')
    .replace(/^import\s+.*$/gm, '')
    .replace(/getKernelChatInterference/g, '');
  for (const rx of FORBIDDEN_STAGE1_TERMS) {
    assert.ok(!rx.test(chatSrcNoImports), `Fuite ARG interdite (${rx}) détectée dans js/chatWidget.js`);
  }
});

test('Configuration discrète config/telemetry.json & moteur tunnel ramponô (B-01)', () => {
  const cfgPath = path.join(ROOT, 'config', 'telemetry.json');
  assert.ok(fs.existsSync(cfgPath), 'config/telemetry.json introuvable');

  const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const merged = mergeTelemetryConfig(DEFAULT_TELEMETRY_CONFIG, raw);

  assert.equal(merged.enabled, true);
  assert.ok(merged.timing.delayAfterCookieMs > 0);
  assert.ok(merged.timing.secondPageDelayMs > 0);
  assert.ok(merged.timing.handshakeDurationMs > 0);

  const b01 = getIntrusionById(merged, 'cookie_tunnel');
  assert.ok(b01 && b01.enabled, 'Intrusion B-01 cookie_tunnel doit être active');
  assert.equal(b01.requiresTunnel, false);
  assert.match(b01.texts.lead, /Abin, camèrâde/);
  assert.match(b01.texts.body, /m0l0ns/);
  assert.match(b01.texts.body, /Prince-Prèsidint/);
  assert.equal(b01.texts.disabledButtons.length, 2);
  assert.equal(b01.texts.tunnelButtonLabel, '> ./rampono --open');

  // Variantes adaptatives selon le choix cookies initial ("all" vs "essential")
  const copyAll = getCookieBannerCopy(b01, 'all');
  const copyEssential = getCookieBannerCopy(b01, 'essential');
  assert.match(copyAll.lead, /Abin, camèrâde/);
  assert.match(copyAll.body, /sins lîre/);
  assert.match(copyEssential.lead, /Bin vèyu, camèrâde/);
  assert.match(copyEssential.body, /mèfiyant/);
  assert.match(copyEssential.body, /assez/);

  // Mode accélération ?fast=1 pour les tests
  assert.equal(getEffectiveDelay(18000, merged.timing, ''), 18000);
  assert.ok(getEffectiveDelay(18000, merged.timing, '?fast=1') < 4000);

  // Filtrage des modules selon l'état du tunnel
  const beforeTunnel = getActiveIntrusions(merged, { tunnelOpen: false, page: 'index.html' });
  const afterTunnel = getActiveIntrusions(merged, { tunnelOpen: true, page: 'index.html' });
  assert.ok(!beforeTunnel.some((i) => i.id === 'search_crahias'));
  assert.ok(afterTunnel.some((i) => i.id === 'search_crahias'));
  assert.ok(afterTunnel.some((i) => i.id === 'fissure_presse'));

  // Ouverture immédiate du Paquet #01 Prince-Président des Menteurs
  assert.equal(merged.timing.autoOpenPacketDelayMs, 0);
  const b04 = getIntrusionById(merged, 'fissure_presse');
  assert.ok(b04 && b04.enabled);
  assert.match(b04.texts.packetBody, /Prince-Président des Menteurs/);
  assert.match(b04.texts.packetBody, /Moncrabeau/);
  assert.equal(b04.texts.pressArchives.length, 2);
  const a1 = b04.texts.pressArchives[0];
  assert.ok(a1.pdfUrl, 'Pièce A1 doit pointer vers un PDF');
  const pdfDiskPath = path.join(ROOT, a1.pdfUrl.replace(/^\.\//, ''));
  assert.ok(fs.existsSync(pdfDiskPath), `Fichier PDF manquant : ${a1.pdfUrl}`);
  assert.ok(
    fs.readFileSync(pdfDiskPath).subarray(0, 5).toString('ascii') === '%PDF-',
    'Le fichier Pièce A1 doit être un PDF valide'
  );

  // B-02 : requêtes secrètes Ctrl+K (inactives avant tunnel, actives après)
  assert.equal(searchKernelCrahias('Moncrabeau', { config: merged, tunnelOpen: false }).length, 0);
  const crahias = searchKernelCrahias('Moncrabeau', { config: merged, tunnelOpen: true });
  assert.ok(crahias.length >= 1 && crahias[0].isKernelCrahia);
  assert.match(crahias[0].title, /Prince-Président/);

  // B-02b : interférence Assistant noo+ (inactive avant tunnel, active après)
  assert.equal(getKernelChatInterference('Parle-moi de Memora', { config: merged, tunnelOpen: false }), null);
  const chatPing = getKernelChatInterference('Parle-moi de Memora', { config: merged, tunnelOpen: true });
  assert.ok(chatPing && chatPing.sender === '@sara_b');

  // Rappel d'onglet en wallon namurois (avant / après tunnel)
  assert.equal(merged.tabRecall.enabled, true);
  const beforeTitles = getTabRecallTitles(merged, { tunnelOpen: false });
  const afterTitles = getTabRecallTitles(merged, { tunnelOpen: true });
  assert.match(beforeTitles[0], /T’ès djà èvôye/);
  assert.match(afterTitles[0], /R’vin vèy/);

  // Remise à zéro sur reload de index.html uniquement
  assert.equal(merged.resetOnIndexReload, true);
  assert.equal(isIndexPathname('/'), true);
  assert.equal(isIndexPathname('/dreamer_solo/'), true);
  assert.equal(isIndexPathname('/dreamer_solo/index.html'), true);
  assert.equal(isIndexPathname('/dreamer_solo/patrimoine.html'), false);

  // Exit-Guard diégétique (exit-intent + beforeunload + guidage contextuel)
  assert.equal(merged.exitGuard.enabled, true);
  assert.equal(merged.exitGuard.enableExitIntent, true);
  assert.equal(merged.exitGuard.enableBeforeUnload, true);
  assert.equal(buildExitGuidance({ tunnelOpen: false, evidenceSet: new Set() }).actionType, 'open_tunnel');
  assert.match(buildExitGuidance({ tunnelOpen: true, evidenceSet: new Set() }).href, /gouvernance\.html/);
  assert.match(buildExitGuidance({ tunnelOpen: true, evidenceSet: new Set(['dad_bio']) }).href, /presse\.html/);
  assert.equal(
    buildExitGuidance({ tunnelOpen: true, evidenceSet: new Set(['dad_bio', 'press_archives']) }).actionType,
    'open_climax'
  );
});

test('Climax B-10 : upload local bout-a-tot.bin sur patrimoine.html & 3 épilogues + /menterie/', () => {
  const patHtml = fs.readFileSync(path.join(ROOT, 'patrimoine.html'), 'utf8');
  assert.ok(patHtml.includes('id="pat-file"') && patHtml.includes('type="file"'));
  assert.ok(patHtml.includes('data-patrimoine-upload-form'));

  const payloadPath = path.join(ROOT, 'assets', 'docs', 'bout-a-tot.bin');
  assert.ok(fs.existsSync(payloadPath), 'assets/docs/bout-a-tot.bin introuvable');
  const payloadContent = fs.readFileSync(payloadPath, 'utf8');
  assert.ok(payloadContent.includes('RAMPONO_PAYLOAD::BOUT-A-TOT'));

  // Vérification exacte du Base64 dans config/telemetry.json et dans bout-a-tot.bin
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'config', 'telemetry.json'), 'utf8'));
  const merged = mergeTelemetryConfig(DEFAULT_TELEMETRY_CONFIG, raw);
  const b10 = getIntrusionById(merged, 'vpn_epilogue');
  assert.ok(b10 && b10.enabled);
  const decoded = Buffer.from(b10.texts.auditBase64Raw, 'base64').toString('utf8');
  assert.equal(decoded, b10.texts.auditBase64Decoded);
  assert.ok(payloadContent.includes(b10.texts.auditBase64Raw));

  // Détection fiable du fichier (nom standard, renommé Windows, ou signature interne)
  assert.equal(isBoutATotFile('bout-a-tot.bin', ''), true);
  assert.equal(isBoutATotFile('bout-a-tot (1).bin', ''), true);
  assert.equal(isBoutATotFile('copie.txt', payloadContent), true);
  assert.equal(isBoutATotFile('archive_famille.pdf', 'contenu normal'), false);

  // Seuil de déblocage du paquet final (2/2 pièces vérifiées)
  assert.equal(isClimaxUnlocked(merged, new Set(['dad_bio'])), false);
  assert.equal(isClimaxUnlocked(merged, new Set(['dad_bio', 'press_archives'])), true);

  // 3 fins canoniques + /menterie/ + 6 fiches EMI + 5 drapeaux rouges
  assert.ok(b10.texts.endings.sabotage && b10.texts.endings.rally && b10.texts.endings.publish);
  assert.equal(b10.texts.menterieUrl, CODEX_MENTERIE_URL);
  assert.equal(CODEX_EMI_SHEETS.length, 6);
  assert.equal(FIVE_RED_FLAGS.length, 5);
});

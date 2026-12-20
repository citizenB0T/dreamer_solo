import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { searchSite } from '../js/searchIndex.js';
import { AMBIENT_CONFIG } from '../js/ambientAudio.js';
import { CHAT_QUICK_REPLIES, findChatReply } from '../js/chatWidget.js';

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

  const chatSrc = fs.readFileSync(path.join(ROOT, 'js', 'chatWidget.js'), 'utf8');
  for (const rx of FORBIDDEN_STAGE1_TERMS) {
    assert.ok(!rx.test(chatSrc), `Fuite ARG interdite (${rx}) détectée dans js/chatWidget.js`);
  }
});

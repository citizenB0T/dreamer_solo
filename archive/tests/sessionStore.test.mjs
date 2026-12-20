import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canPublishAutonomousReport,
  computeDiscernmentRadar,
  createInitialState,
  sessionReducer,
} from '../js/state/sessionStore.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import {
  VPN_PACKET_BASE64,
  VPN_PACKET_DECODED,
} from '../js/data/siteContent.js';
import { CODEX_MENTERIE_URL, ENDINGS } from '../js/data/heritageAndDebrief.js';
import {
  renderActiveSitePage,
  renderAdminInjectionBar,
  renderSiteFooter,
  renderSiteHeader,
} from '../js/components/sitePages.js';
import { renderNoobiSidebar } from '../js/components/noobiSidebar.js';
import { renderKernelConsole } from '../js/components/kernelConsole.js';
import { renderWelcomePopup } from '../js/components/welcomePopup.js';
import { renderEpilogueAndDebrief } from '../js/components/epilogueDebrief.js';

test('Phase 1 (TINAG) : démarre sans intrusion ni mention extradiégétique', () => {
  const state = createInitialState();
  assert.equal(state.phase, 'onboarding');
  assert.equal(state.vpnConnected, true);
  assert.equal(state.kernelOpen, false);
  assert.equal(state.foundEvidence.length, 0);
  const combinedWelcome = state.noobiMessages.map((m) => m.text).join(' ').toLowerCase();
  assert.equal(combinedWelcome.includes('jeu'), false);
  assert.equal(combinedWelcome.includes('score'), false);
  assert.equal(combinedWelcome.includes('chrono'), false);
});

test('Phase 1 -> Phase 2 : déclenche l’intrusion après calibrage (3 questions) + visite d’un onglet', () => {
  let state = createInitialState();
  state = sessionReducer(state, {
    type: 'ANSWER_CALIBRATION',
    answer: 'Vérifier les faits et les sources primaires',
  });
  state = sessionReducer(state, {
    type: 'ANSWER_CALIBRATION',
    answer: 'Les combats d’Échasseurs à Namur',
  });
  state = sessionReducer(state, {
    type: 'ANSWER_CALIBRATION',
    answer: 'Qu’elle reste transparente',
  });
  assert.equal(state.calibrationStep, 3);
  assert.equal(state.phase, 'onboarding');

  state = sessionReducer(state, { type: 'NAVIGATE_TAB', tab: 'technologies' });
  assert.equal(state.phase, 'intrusion');
  assert.equal(state.kernelOpen, true);
  assert.ok(state.unlockedInvestigations.includes('item_1_funding'));
});

test('Puzzles UI : chaque action clé débloque sa pièce à conviction correspondante', () => {
  let state = createInitialState();

  // Item 1 : Note de bas de page n° 4 (Gouvernance)
  state = sessionReducer(state, { type: 'OPEN_GOVERNANCE_FOOTNOTE' });
  assert.ok(state.foundEvidence.includes('item_1_funding'));
  assert.equal(state.phase, 'escalation');

  // Item 3 : Inspecteur métadonnées Fonds Delbrouck (Technologies / CHIMERA)
  state = sessionReducer(state, {
    type: 'INSPECT_CHIMERA_ITEM',
    itemId: 'fonds-delbrouck',
  });
  assert.ok(state.foundEvidence.includes('item_3_chimera'));

  // Item 4 : Recherche "Synapse Bridge" dans les CGU
  state = sessionReducer(state, {
    type: 'SET_LEGAL_SEARCH',
    query: 'Synapse Bridge',
  });
  assert.ok(state.foundEvidence.includes('item_4_mnemosyne'));

  // Item 5 : Bascule comparative Q3-2026 dans Impact RSE
  state = sessionReducer(state, { type: 'SET_RSE_VIEW_MODE', mode: 'codex' });
  assert.ok(state.foundEvidence.includes('item_5_ecology'));

  // Après 4 preuves collectées -> Pivot VPN activé automatiquement
  assert.equal(state.phase, 'vpn_pivot');
  assert.equal(state.vpnAlertActive, true);
  assert.ok(state.unlockedInvestigations.includes('item_7_vpn'));

  // Item 6 : Recherche "Article 9" dans les CGU
  state = sessionReducer(state, {
    type: 'SET_LEGAL_SEARCH',
    query: 'Article 9',
  });
  assert.ok(state.foundEvidence.includes('item_6_digital_labor'));
});

test('Pivot VPN : Fin 3 (Publication autonome) exige >= 4 preuves ET audit du paquet bout-a-tot.bin', () => {
  let state = createInitialState();
  for (const id of [
    'item_1_funding',
    'item_2_dad',
    'item_3_chimera',
    'item_4_mnemosyne',
  ]) {
    state = sessionReducer(state, {
      type: 'COLLECT_EVIDENCE',
      investigationId: id,
    });
  }

  assert.equal(canPublishAutonomousReport(state), false);
  const blocked = sessionReducer(state, {
    type: 'CHOOSE_ENDING',
    ending: 'autonomous_publish',
  });
  assert.equal(blocked.chosenEnding, null);

  state = sessionReducer(state, { type: 'INSPECT_VPN_PACKET' });
  assert.equal(canPublishAutonomousReport(state), true);
  assert.ok(state.foundEvidence.includes('item_7_vpn'));

  const published = sessionReducer(state, {
    type: 'CHOOSE_ENDING',
    ending: 'autonomous_publish',
  });
  assert.equal(published.phase, 'epilogue');
  assert.equal(published.chosenEnding, 'autonomous_publish');
});

test('Les 3 fins (Ralliement, Sabotage bout-a-tot.bin, Publication) et le lien /menterie/ sont valides', () => {
  const base = createInitialState();
  const rally = sessionReducer(base, {
    type: 'CHOOSE_ENDING',
    ending: 'rally_noo',
  });
  assert.equal(rally.chosenEnding, 'rally_noo');

  const sabotage = sessionReducer(base, {
    type: 'CHOOSE_ENDING',
    ending: 'sabotage_kernel',
  });
  assert.equal(sabotage.chosenEnding, 'sabotage_kernel');

  assert.equal(Object.keys(ENDINGS).length, 3);
  assert.equal(
    CODEX_MENTERIE_URL,
    'https://citizenb0t.github.io/dreamer_codex/menterie/'
  );
  assert.equal(INVESTIGATIONS.length, 7);
});

test('Radar de discernement : reflète preuves collectées et nuance du Fact-Checking inversé', () => {
  let state = createInitialState();
  state = sessionReducer(state, {
    type: 'COLLECT_EVIDENCE',
    investigationId: 'item_3_chimera',
  });
  state = sessionReducer(state, {
    type: 'RECORD_FACT_CHECK',
    investigationId: 'item_3_chimera',
    choice: 'nuanced_truth',
  });
  state = sessionReducer(state, {
    type: 'COLLECT_EVIDENCE',
    investigationId: 'item_1_funding',
  });
  state = sessionReducer(state, {
    type: 'RECORD_FACT_CHECK',
    investigationId: 'item_1_funding',
    choice: 'trust_kernel',
  });

  const radar = computeDiscernmentRadar(state);
  assert.equal(radar.length, 7);
  assert.equal(radar.find((r) => r.id === 'item_3_chimera').score, 100);
  assert.equal(radar.find((r) => r.id === 'item_1_funding').score, 65);
  assert.equal(radar.find((r) => r.id === 'item_5_ecology').score, 15);
});

test('Base64 du paquet bout-a-tot.bin se décode exactement sans corruption', () => {
  const decoded = Buffer.from(VPN_PACKET_BASE64, 'base64').toString('utf8');
  assert.equal(decoded, VPN_PACKET_DECODED);
});

test('Filtre chronologique Presse 2010-2024 débloque la preuve #2 (DAD)', () => {
  let state = createInitialState();
  state = sessionReducer(state, { type: 'SET_PRESS_FILTER', era: '2010-2024' });
  assert.ok(state.foundEvidence.includes('item_2_dad'));
});

test('Rendu HTML complet sans erreur sur les 8 onglets, la console Kernel et les 3 épilogues', () => {
  let state = createInitialState();
  const tabs = [
    'mission',
    'technologies',
    'governance',
    'rse',
    'press',
    'faq',
    'legal',
    'vpn_diagnostic',
  ];

  // Phase 1 : vitrine corporate propre au chargement, sans bandeau admin ni pop-up immédiat
  const missionHtml = renderActiveSitePage(state);
  assert.ok(missionHtml.includes('Nous vous reconnectons à vous'));
  assert.equal(renderAdminInjectionBar(state), '');
  assert.equal(renderWelcomePopup(state), '');
  assert.ok(renderSiteHeader(state).includes('VPN NOO-TEST'));
  assert.ok(renderSiteFooter(state).includes('Confort de lecture'));
  assert.ok(renderNoobiSidebar(state).includes('noobi'));

  // Séquence pop-up d'accueil corporate -> 3 defacements progressifs au clic sur la croix -> Phase 2
  let popState = createInitialState();
  popState = sessionReducer(popState, { type: 'SHOW_WELCOME_POPUP' });
  assert.equal(popState.welcomePopupStage, 'corporate');
  assert.ok(renderWelcomePopup(popState).includes('stage-corporate'));

  popState = sessionReducer(popState, { type: 'CLOSE_WELCOME_POPUP' });
  assert.equal(popState.welcomePopupStage, 'deface_1');
  assert.ok(renderWelcomePopup(popState).includes('[1/3]'));

  popState = sessionReducer(popState, { type: 'CLOSE_WELCOME_POPUP' });
  assert.equal(popState.welcomePopupStage, 'deface_2');
  assert.ok(renderWelcomePopup(popState).includes('[2/3]'));

  popState = sessionReducer(popState, { type: 'CLOSE_WELCOME_POPUP' });
  assert.equal(popState.welcomePopupStage, 'deface_3');
  assert.ok(renderWelcomePopup(popState).includes('[3/3]'));

  popState = sessionReducer(popState, { type: 'CLOSE_WELCOME_POPUP' });
  assert.equal(popState.welcomePopupStage, 'done');
  assert.equal(popState.phase, 'intrusion');
  assert.equal(renderWelcomePopup(popState), '');
  assert.ok(renderAdminInjectionBar(popState).includes('SSH :: OVERLAY ATTACHED'));

  // Déclenchement souple : un visiteur qui parcourt 2 onglets avant les 4,5 s déclenche le pop-up corporate
  let fastState = createInitialState();
  fastState = sessionReducer(fastState, { type: 'NAVIGATE_TAB', tab: 'technologies' });
  assert.equal(fastState.phase, 'onboarding');
  assert.equal(fastState.welcomePopupStage, 'idle');
  fastState = sessionReducer(fastState, { type: 'NAVIGATE_TAB', tab: 'governance' });
  assert.equal(fastState.phase, 'onboarding');
  assert.equal(fastState.welcomePopupStage, 'corporate');

  // Déclencher pivot VPN + audit paquet + Base64
  for (const id of [
    'item_1_funding',
    'item_2_dad',
    'item_3_chimera',
    'item_4_mnemosyne',
  ]) {
    state = sessionReducer(state, {
      type: 'COLLECT_EVIDENCE',
      investigationId: id,
    });
  }
  state = sessionReducer(state, { type: 'INSPECT_VPN_PACKET' });
  state = sessionReducer(state, { type: 'DECODE_BASE64' });

  for (const tab of tabs) {
    state = sessionReducer(state, { type: 'NAVIGATE_TAB', tab });
    const html = renderActiveSitePage(state);
    assert.ok(html.length > 200, `Rendu vide sur onglet ${tab}`);
  }

  for (const ktab of ['feed', 'audit', 'lexicon']) {
    state = sessionReducer(state, { type: 'SET_KERNEL_TAB', tab: ktab });
    const kHtml = renderKernelConsole(state);
    assert.ok(kHtml.includes('relay-chwan/dubbelboos'));
  }

  for (const ending of ['rally_noo', 'sabotage_kernel', 'autonomous_publish']) {
    const endState = sessionReducer(state, { type: 'CHOOSE_ENDING', ending });
    for (const dtab of ['radar', 'heritage', 'intergenerational']) {
      const s2 = sessionReducer(endState, { type: 'SET_DEBRIEF_TAB', tab: dtab });
      const epHtml = renderEpilogueAndDebrief(s2);
      assert.ok(epHtml.includes(CODEX_MENTERIE_URL));
      assert.ok(epHtml.includes('Consulter le fragment du CODEX'));
    }
  }
});

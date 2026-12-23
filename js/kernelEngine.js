/* ==========================================================================
   NOO — Moteur d'intrusions & tunnel ramponô piloté par config/telemetry.json
   - Charge une configuration JSON discrète (timings, textes, liste des modules)
   - B-01 : Bandeau cookies détourné en wallon namurois + tunnel ramponô + rappel d'onglet
   - B-02 : Requêtes secrètes dans Ctrl+K (crahias non indexés)
   - B-02b : Interférences m0l0ns dans l'Assistant noo+
   - B-04 : Piste #1 « Le Prince-Président des Menteurs » (DAD — Gouvernance & Presse)
   ========================================================================== */

import { playSyntonieGlitch, playTabRecallPing, playTunnelSignal } from './ambientAudio.js';
import {
  attachPatrimoineUploadHook,
  isClimaxUnlocked,
  openEpilogueCurtain,
  openPayloadAuditModal,
  renderClimaxPacketHtml,
} from './climaxFlow.js';

const TELEMETRY_URL = './config/telemetry.json';
const EVIDENCE_STORAGE_KEY = 'noo_be_kernel_evidence_v1';
const AUDIT_STORAGE_KEY = 'noo_be_kernel_audit_v1';
const COOKIE_CHOICE_SESSION_KEY = 'noo_be_cookie_choice_session';
const KERNEL_FAVICON_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%2312151e' stroke='%234ade80' stroke-width='2'/%3E%3Ctext x='16' y='21' text-anchor='middle' font-family='monospace' font-size='14' font-weight='700' fill='%2386efac'%3E%3E_%3C/text%3E%3Ccircle cx='25' cy='7' r='4.5' fill='%234ade80' stroke='%2312151e' stroke-width='1.5'/%3E%3C/svg%3E";

export const DEFAULT_TELEMETRY_CONFIG = {
  schema: 'noo-runtime-telemetry/1.0',
  enabled: true,
  storageKey: 'noo_be_rampono_tunnel_v1',
  resetOnIndexReload: true,
  timing: {
    delayAfterCookieMs: 18000,
    secondPageDelayMs: 3500,
    handshakeDurationMs: 2200,
    autoOpenPacketDelayMs: 0,
    fastQueryParam: 'fast',
    fastScale: 0.15,
  },
  audio: {
    playCookieGlitch: true,
    playTunnelSignal: true,
  },
  tabRecall: {
    enabled: true,
    rotateIntervalMs: 1800,
    audioPingDelayMs: 3000,
    playAudioPing: true,
    minAwayForReturnNoteMs: 3000,
    showReturnNote: true,
    beforeTunnelTitles: ['● T’ès djà èvôye ?', 'm0l0ns // r’wète chal'],
    tunnelActiveTitles: ['● R’vin vèy, camèrâde', 'ramponô // actif'],
    returnNoteBeforeTunnel: '> T’ès rivnou — nos-èstîs co chal.',
    returnNoteTunnelActive: '> ramponô: retour détecté — t’ès rivnou, camèrâde.',
  },
  exitGuard: {
    enabled: true,
    enableExitIntent: true,
    enableBeforeUnload: true,
    cooldownMs: 45000,
    maxPromptsPerSession: 2,
    minActiveBeforeExitIntentMs: 2500,
    kicker: 'CANAL_M0L0N // SORTIE DÉTECTÉE',
    title: 'T’ès djà èvôye, camèrâde ?',
    introBeforeTunnel:
      'Tu refermes déjà la porte avant même d’ouvrir le ramponô ? Dis-nous franchement pourquoi tu quittes :',
    introTunnelOpen:
      'On dirait que tu t’apprêtes à fermer l’onglet alors que la piste est encore chaude. Qu’est-ce qui te fait partir ?',
    introAfterCancel:
      'T’as hésité sur la croix de l’onglet… Avant de partir, dis-nous ce qui t’arrête :',
    freeInputPlaceholder: 'Ou dis-nous en deux mots pourquoi tu pars…',
    freeInputSubmit: 'Envoyer',
    leaveConfirmedNote:
      '<@hanneton_07> Reçu. L’écluse est libre : tu peux fermer l’onglet tranquillement sans nouvelle alerte.',
  },
  intrusions: [
    {
      id: 'cookie_tunnel',
      code: 'B-01',
      label: 'Bandeau cookies détourné (tunnel ramponô)',
      enabled: true,
      requiresTunnel: false,
      pages: ['*'],
      texts: {
        lead: 'Abin, camèrâde,',
        body: 'on clike sins lîre li mèssâdje ou bin on-z-èst digne di r’djonde les m0l0ns ? Nos-avans des sakwès à dîre su li Prince-Prèsidint — i fât djusse nos lèyî intrer.',
        variants: {
          all: {
            lead: 'Abin, camèrâde,',
            body: 'on clike sins lîre li mèssâdje ou bin on-z-èst digne di r’djonde les m0l0ns ? Nos-avans des sakwès à dîre su li Prince-Prèsidint — i fât djusse nos lèyî intrer.',
          },
          essential: {
            lead: 'Bin vèyu, camèrâde,',
            body: 'c’èst bin d’èsse mèfiyant… mins ti n’ l’ès nin co assez ! Nos-avans des sakwès à dîre su li Prince-Prèsidint — i fât djusse nos lèyî intrer.',
          },
        },
        disabledButtons: ['Essentiels uniquement', 'Tout accepter'],
        tunnelButtonLabel: '> ./rampono --open',
        tunnelButtonTitle: 'Ouvrir le tunnel ramponô',
        handshakeLines: [
          'ramponô: filtrage sémantique contourné… [OK]',
          'canal m0l0ns attaché · 127.0.0.1:4040 · tunnel ouvert',
        ],
        badgeLabel: 'ramponô // actif',
        badgeTooltip: 'Tunnel ramponô ouvert sur cette session locale',
        statusTitle: 'TUNNEL RAMPONÔ // ACTIF',
        statusEndpoint: '127.0.0.1:4040 → relais m0l0ns (session locale)',
        statusBody:
          'Les filtres de La Houppe sont contournés. Continuez votre visite sur www.noo.be : les prochains crahias apparaîtront au fil de votre exploration.',
        closeTunnelLabel: 'Couper le tunnel (réinitialiser)',
      },
    },
  ],
};

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function normalizeQuery(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isIndexPathname(pathname) {
  const path = String(pathname || '/');
  return path === '/' || path.endsWith('/') || path.endsWith('/index.html');
}

export function normalizePageName(pathname) {
  const clean = String(pathname || '/').split('/').pop();
  return clean && clean.endsWith('.html') ? clean : 'index.html';
}

export function mergeTelemetryConfig(base, override) {
  if (!override || typeof override !== 'object') return base;
  return {
    ...base,
    ...override,
    timing: {
      ...base.timing,
      ...(override.timing || {}),
    },
    audio: {
      ...base.audio,
      ...(override.audio || {}),
    },
    tabRecall: {
      ...base.tabRecall,
      ...(override.tabRecall || {}),
    },
    exitGuard: {
      ...base.exitGuard,
      ...(override.exitGuard || {}),
    },
    intrusions: Array.isArray(override.intrusions) ? override.intrusions : base.intrusions,
  };
}

export function buildExitGuidance({ tunnelOpen = false, evidenceSet = new Set() } = {}) {
  if (!tunnelOpen) {
    return {
      sender: '@sara_b',
      message:
        'Pas de souci : tout commence en bas de l’écran sur le bandeau cookies détourné. Clique sur « > ./rampono --open » pour ouvrir le canal et accéder à la première piste.',
      actionLabel: '> Ouvrir le tunnel ramponô',
      actionType: 'open_tunnel',
    };
  }
  if (!evidenceSet.has('dad_bio')) {
    return {
      sender: '@sara_b',
      message:
        'Première étape : rends-toi sur Gouvernance et clique sur le bouton « > inspect_bio --dad » sous la fiche d’Adrien Delvaux pour voir ce qui manque à son parcours officiel.',
      actionLabel: '→ Aller sur Gouvernance (DAD)',
      href: './gouvernance.html#audit-dad',
    };
  }
  if (!evidenceSet.has('press_archives')) {
    return {
      sender: '@sara_b',
      message:
        'Il te reste à vérifier la rumeur sur Memora et le dossier doctoral : va sur Presse et clique sur « [+ Charger les archives antérieures non indexées // ramponô] ».',
      actionLabel: '→ Aller sur Presse (Archives)',
      href: './presse.html#archives-rampono',
    };
  }
  return {
    sender: '@sara_b',
    message:
      'Tu es arrivé au point décisif ! Ouvre le panneau « ramponô // actif » en bas à gauche pour télécharger ou auditer « bout-a-tot.bin », puis choisis ton épilogue.',
    actionLabel: '→ Ouvrir le Paquet final (ramponô)',
    actionType: 'open_climax',
  };
}

export function getTabRecallTitles(config, { tunnelOpen = false } = {}) {
  const recall = config?.tabRecall || DEFAULT_TELEMETRY_CONFIG.tabRecall;
  const list = tunnelOpen ? recall.tunnelActiveTitles : recall.beforeTunnelTitles;
  if (Array.isArray(list) && list.length) return list;
  return tunnelOpen
    ? DEFAULT_TELEMETRY_CONFIG.tabRecall.tunnelActiveTitles
    : DEFAULT_TELEMETRY_CONFIG.tabRecall.beforeTunnelTitles;
}

export function getEffectiveDelay(ms, timingConfig = {}, searchString = '') {
  const baseMs = Math.max(0, Number(ms) || 0);
  if (baseMs === 0) return 0;
  const paramName = timingConfig.fastQueryParam || 'fast';
  const scale = Number(timingConfig.fastScale) > 0 ? Number(timingConfig.fastScale) : 0.15;
  try {
    const params = new URLSearchParams(searchString || '');
    const flag = params.get(paramName);
    if (flag === '1' || flag === 'true') {
      return Math.max(250, Math.round(baseMs * scale));
    }
  } catch {
    // Ignore malformed query string
  }
  return baseMs;
}

export function getIntrusionById(config, id) {
  if (!config || !Array.isArray(config.intrusions)) return null;
  return config.intrusions.find((item) => item.id === id) || null;
}

export function getCookieBannerCopy(intrusion, cookieChoice = 'all') {
  const texts = intrusion?.texts || DEFAULT_TELEMETRY_CONFIG.intrusions[0].texts;
  const key = cookieChoice === 'essential' ? 'essential' : 'all';
  const variant = texts.variants?.[key];
  return {
    lead: variant?.lead || texts.lead || 'Abin, camèrâde,',
    body: variant?.body || texts.body || '',
    choice: key,
  };
}

export function getActiveIntrusions(config, { tunnelOpen = false, page = 'index.html' } = {}) {
  if (!config || !config.enabled || !Array.isArray(config.intrusions)) return [];
  const normalizedPage = normalizePageName(page);
  return config.intrusions.filter((item) => {
    if (!item || !item.enabled) return false;
    if (item.requiresTunnel && !tunnelOpen) return false;
    const pages = Array.isArray(item.pages) && item.pages.length ? item.pages : ['*'];
    return pages.includes('*') || pages.includes(normalizedPage);
  });
}

let currentConfig = DEFAULT_TELEMETRY_CONFIG;
let tunnelIsOpen = false;
let hijackedBannerShown = false;

/**
 * B-02 : Recherche de crahias secrets dans Ctrl+K (actif uniquement si tunnel ramponô ouvert)
 */
export function searchKernelCrahias(query, options = {}) {
  const cfg = options.config || currentConfig;
  const isOpen = typeof options.tunnelOpen === 'boolean' ? options.tunnelOpen : tunnelIsOpen;
  if (!cfg?.enabled) return [];

  const mod = getIntrusionById(cfg, 'search_crahias');
  if (!mod || !mod.enabled) return [];
  if (mod.requiresTunnel && !isOpen) return [];

  const clean = normalizeQuery(query);
  if (clean.length < 2) return [];
  const tokens = clean.split(' ').filter((t) => t.length >= 2);
  const entries = Array.isArray(mod.texts?.entries) ? mod.texts.entries : [];
  const tag = mod.texts?.tag || 'CRAHIA // RAMPONÔ';

  const matches = [];
  for (const entry of entries) {
    const keywords = (entry.keywords || []).map(normalizeQuery);
    let score = 0;
    for (const kw of keywords) {
      if (clean === kw) {
        score += 12;
      } else if (clean.includes(kw) || kw.includes(clean)) {
        score += 7;
      } else if (tokens.some((tok) => kw.includes(tok) || tok.includes(kw))) {
        score += 4;
      }
    }
    if (score >= 4) {
      matches.push({
        id: entry.id,
        page: tag,
        title: entry.title,
        excerpt: entry.excerpt,
        url: entry.url,
        isKernelCrahia: true,
        score,
      });
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}

/**
 * B-02b : Interférence m0l0ns dans l'Assistant noo+ (actif uniquement si tunnel ramponô ouvert)
 */
export function getKernelChatInterference(query, options = {}) {
  const cfg = options.config || currentConfig;
  const isOpen = typeof options.tunnelOpen === 'boolean' ? options.tunnelOpen : tunnelIsOpen;
  if (!cfg?.enabled) return null;

  const mod = getIntrusionById(cfg, 'chat_interference');
  if (!mod || !mod.enabled) return null;
  if (mod.requiresTunnel && !isOpen) return null;

  const clean = normalizeQuery(query);
  if (clean.length < 2) return null;
  const rules = Array.isArray(mod.texts?.rules) ? mod.texts.rules : [];

  for (const rule of rules) {
    const keywords = (rule.keywords || []).map(normalizeQuery);
    if (keywords.some((kw) => kw && clean.includes(kw))) {
      return {
        sender: rule.sender || '@menterie_40',
        note: rule.note || '',
      };
    }
  }
  return null;
}

export function resetAllIntrusionsState(config = DEFAULT_TELEMETRY_CONFIG) {
  tunnelIsOpen = false;
  hijackedBannerShown = false;
  if (typeof window === 'undefined') return;
  try {
    if (config?.storageKey) {
      window.localStorage.removeItem(config.storageKey);
    }
    const keysToRemove = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && (key.startsWith('noo_be_rampono_') || key.startsWith('noo_be_kernel_'))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore storage restrictions
  }
  try {
    const sessionKeys = [];
    for (let i = 0; i < window.sessionStorage.length; i += 1) {
      const key = window.sessionStorage.key(i);
      if (key && (key.startsWith('noo_be_rampono_') || key.startsWith('noo_be_kernel_'))) {
        sessionKeys.push(key);
      }
    }
    sessionKeys.forEach((k) => window.sessionStorage.removeItem(k));
  } catch {
    // Ignore storage restrictions
  }
}

export function getKernelState() {
  const page =
    typeof window !== 'undefined' ? normalizePageName(window.location.pathname) : 'index.html';
  return {
    config: currentConfig,
    tunnelOpen: tunnelIsOpen,
    activeIntrusions: getActiveIntrusions(currentConfig, { tunnelOpen: tunnelIsOpen, page }),
  };
}

function readEvidenceSet() {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function markEvidenceFound(id) {
  if (typeof window === 'undefined' || !id) return readEvidenceSet();
  const set = readEvidenceSet();
  if (!set.has(id)) {
    set.add(id);
    try {
      window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore
    }
  }
  return set;
}

function readPayloadAudited() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUDIT_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPayloadAudited() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIT_STORAGE_KEY, '1');
  } catch {
    // Ignore
  }
}

async function loadTelemetryConfig() {
  if (typeof window === 'undefined' || typeof window.fetch !== 'function') {
    return DEFAULT_TELEMETRY_CONFIG;
  }
  try {
    const res = await window.fetch(TELEMETRY_URL, { cache: 'no-store' });
    if (!res.ok) return DEFAULT_TELEMETRY_CONFIG;
    const json = await res.json();
    return mergeTelemetryConfig(DEFAULT_TELEMETRY_CONFIG, json);
  } catch {
    return DEFAULT_TELEMETRY_CONFIG;
  }
}

function readTunnelState(storageKey) {
  try {
    return window.localStorage.getItem(storageKey) === 'open';
  } catch {
    return false;
  }
}

function writeTunnelState(storageKey, open) {
  try {
    if (open) {
      window.localStorage.setItem(storageKey, 'open');
    } else {
      window.localStorage.removeItem(storageKey);
    }
  } catch {
    // Ignore storage restrictions
  }
}

function syncChatWidgetOffset() {
  const chatWidget = document.getElementById('noo-chat-widget');
  if (!chatWidget) return;
  const officialBanner = document.getElementById('cookie-banner');
  const kernelBanner = document.getElementById('rampono-cookie-banner');
  const anyVisible =
    Boolean(officialBanner && !officialBanner.hidden) ||
    Boolean(kernelBanner && !kernelBanner.hidden);
  chatWidget.classList.toggle('has-cookie-offset', anyVisible);

  const teaser = document.getElementById('noo-chat-teaser');
  if (teaser && kernelBanner && !kernelBanner.hidden) {
    teaser.hidden = true;
  }
}

function removeInjectedPageFissures() {
  document.querySelectorAll('[data-rampono-injected]').forEach((el) => el.remove());
  document.getElementById('audit-dad')?.removeAttribute('id');
}

function renderStatusCardContent(widget, config, cookieIntrusion) {
  const texts = cookieIntrusion?.texts || DEFAULT_TELEMETRY_CONFIG.intrusions[0].texts;
  const dadMod = getIntrusionById(config, 'fissure_presse');
  const dadTexts = dadMod?.enabled ? dadMod.texts : null;
  const unlockedFollowups = (config.intrusions || []).filter(
    (item) => item.enabled && item.requiresTunnel
  );

  const evidence = readEvidenceSet();
  const dadCount = ['dad_bio', 'press_archives'].filter((k) => evidence.has(k)).length;
  const dadResolved = dadCount >= 2;
  const climaxReady = isClimaxUnlocked(config, evidence);
  const audited = readPayloadAudited();

  const contentEl = widget.querySelector('[data-rampono-packet-zone]');
  if (!contentEl) return;

  if (dadTexts) {
    const linksHtml = (dadTexts.links || [])
      .map(
        (lnk) =>
          `<a class="rampono-packet-link" href="${escapeHtml(lnk.href)}">→ ${escapeHtml(lnk.label)}</a>`
      )
      .join('');

    contentEl.innerHTML = `
      ${climaxReady ? renderClimaxPacketHtml(config, { audited }) : ''}
      ${
        dadResolved && dadTexts.resolvedBody
          ? `
        <div class="rampono-packet-box is-resolved">
          <div class="rampono-packet-tag">${escapeHtml(dadTexts.resolvedHeader || '@sara_b')}</div>
          <p class="rampono-packet-body">${escapeHtml(dadTexts.resolvedBody)}</p>
        </div>
      `
          : ''
      }
      <div class="rampono-packet-box">
        <div class="rampono-packet-tag">${escapeHtml(dadTexts.packetHeader || 'PAQUET #01 · @menterie_40')}</div>
        <p class="rampono-packet-body">${escapeHtml(dadTexts.packetBody || '')}</p>
        <div class="rampono-packet-links">${linksHtml}</div>
        <div class="rampono-audit-bar">
          <span>audit_dad : <strong>${dadCount}/2</strong> pièces vérifiées</span>
          <span>${dadResolved ? '[vérifié]' : '[en cours]'}</span>
        </div>
      </div>
    `;
  } else {
    contentEl.innerHTML = `
      ${climaxReady ? renderClimaxPacketHtml(config, { audited }) : ''}
      <p class="rampono-status-body">${escapeHtml(texts.statusBody || '')}</p>
    `;
  }

  const auditBtn = contentEl.querySelector('[data-climax-audit]');
  if (auditBtn) {
    auditBtn.addEventListener('click', () => {
      openPayloadAuditModal(config, {
        onAuditDone: () => {
          markPayloadAudited();
          renderStatusCardContent(widget, config, cookieIntrusion);
        },
        onChooseEnding: (endingKey) => {
          openEpilogueCurtain(endingKey, config, {
            evidenceSet: readEvidenceSet(),
            auditedPayload: true,
            onResetAll: () => resetAllIntrusionsState(config),
          });
        },
      });
    });
  }

  const countEl = widget.querySelector('[data-rampono-mod-count]');
  if (countEl) countEl.textContent = String(unlockedFollowups.length);

  const cardEl = widget.querySelector('#rampono-status-card');
  const toggleBtn = widget.querySelector('[data-rampono-toggle]');
  const badgeEl = widget.querySelector('[data-rampono-pill-badge]');
  if (badgeEl) {
    badgeEl.hidden = !climaxReady;
  }
  if ((dadResolved || climaxReady) && cardEl?.hidden && toggleBtn) {
    toggleBtn.classList.add('has-update');
  }
}

/**
 * Injection dynamique des fissures de la piste #1 (« Prince-Président des Menteurs »)
 * sur gouvernance.html et presse.html — uniquement quand le tunnel ramponô est ouvert
 */
function injectPageFissures(config) {
  removeInjectedPageFissures();
  if (!tunnelIsOpen || !config?.enabled) return;

  const dadMod = getIntrusionById(config, 'fissure_presse');
  if (!dadMod || !dadMod.enabled) return;

  const texts = dadMod.texts || {};
  const page = normalizePageName(window.location.pathname);

  // 1) Sur gouvernance.html : bouton > inspect_bio --dad sur la carte d'Adrien Delvaux
  if (page === 'gouvernance.html') {
    const cards = [...document.querySelectorAll('main article.solid-card')];
    const dadCard = cards.find((c) => /Adrien Delvaux/i.test(c.textContent || ''));
    if (dadCard) {
      dadCard.id = 'audit-dad';
      const wrap = document.createElement('div');
      wrap.className = 'rampono-inline-inject';
      wrap.setAttribute('data-rampono-injected', 'dad-bio');

      const alreadyInspected = readEvidenceSet().has('dad_bio');
      wrap.innerHTML = `
        <button type="button" class="rampono-inline-btn" data-dad-inspect aria-expanded="${alreadyInspected ? 'true' : 'false'}">
          ${escapeHtml(texts.dadButtonLabel || '> inspect_bio --dad')}
        </button>
        <div class="rampono-audit-panel" data-dad-panel ${alreadyInspected ? '' : 'hidden'}>
          <div class="rampono-audit-head">${escapeHtml(texts.dadPanelTitle || 'CRAHIA // PROFIL ANNOTÉ')}</div>
          <div class="rampono-audit-codename">${escapeHtml(texts.dadCodeName || '')}</div>
          <ul class="rampono-audit-list">
            ${(texts.dadFindings || []).map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
          <div class="rampono-audit-footer">
            <span>${escapeHtml(texts.dadNextHint || '')}</span>
            <a class="rampono-packet-link" href="./presse.html#archives-rampono">→ Vérifier sur Presse</a>
          </div>
        </div>
      `;
      dadCard.appendChild(wrap);

      const btn = wrap.querySelector('[data-dad-inspect]');
      const panel = wrap.querySelector('[data-dad-panel]');
      btn.addEventListener('click', () => {
        const opening = panel.hidden;
        panel.hidden = !opening;
        btn.setAttribute('aria-expanded', String(opening));
        if (opening) {
          const wasReady = isClimaxUnlocked(config, readEvidenceSet());
          const updatedSet = markEvidenceFound('dad_bio');
          if (!wasReady && isClimaxUnlocked(config, updatedSet) && config.audio?.playTunnelSignal) {
            playTunnelSignal();
          }
          const statusWidget = document.getElementById('rampono-status-widget');
          if (statusWidget) {
            renderStatusCardContent(statusWidget, config, getIntrusionById(config, 'cookie_tunnel'));
          }
        }
      });

      if (window.location.hash === '#audit-dad') {
        dadCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  // 2) Sur presse.html : filtre d'archives antérieures non indexées (Doctorat + Memora)
  if (page === 'presse.html') {
    const pressGrid = document.querySelector('main .grid-2');
    if (pressGrid && pressGrid.parentElement) {
      const box = document.createElement('section');
      box.id = 'archives-rampono';
      box.className = 'rampono-archives-box';
      box.setAttribute('data-rampono-injected', 'press-archives');
      box.setAttribute('aria-label', 'Archives antérieures non indexées');

      const alreadyInspected = readEvidenceSet().has('press_archives');
      const archives = Array.isArray(texts.pressArchives) ? texts.pressArchives : [];

      box.innerHTML = `
        <div class="rampono-archives-bar">
          <div class="rampono-archives-label">
            <span class="rampono-pill-dot" aria-hidden="true"></span>
            <span>${escapeHtml(texts.pressSectionTitle || 'ARCHIVES ANTÉRIEURES NON INDEXÉES // RAMPONÔ')}</span>
          </div>
          <button type="button" class="rampono-inline-btn" data-press-archives-toggle aria-expanded="${alreadyInspected ? 'true' : 'false'}">
            ${escapeHtml(
              alreadyInspected
                ? texts.pressToggleOpenLabel || '[- Masquer les archives non indexées // ramponô]'
                : texts.pressToggleLabel || '[+ Charger les archives antérieures non indexées // ramponô]'
            )}
          </button>
        </div>
        <div class="rampono-archives-grid" data-press-archives-panel ${alreadyInspected ? '' : 'hidden'}>
          ${archives
            .map(
              (item) => `
            <article class="rampono-archive-card is-${escapeHtml(item.verdictType || 'confirmed')}">
              <div class="rampono-archive-meta">
                <span>${escapeHtml(item.tag || '')}</span>
                <span class="rampono-verdict-badge is-${escapeHtml(item.verdictType || 'confirmed')}">${escapeHtml(item.verdict || '')}</span>
              </div>
              <h3 class="rampono-archive-title">${escapeHtml(item.title || '')}</h3>
              <p class="rampono-archive-body">${escapeHtml(item.body || '')}</p>
              ${
                item.pdfUrl
                  ? `<a class="rampono-pdf-link" href="${escapeHtml(item.pdfUrl)}" target="_blank" rel="noopener"><span class="rampono-pdf-tag">PDF</span> ${escapeHtml(item.pdfLabel || 'Ouvrir le document PDF')} ↗</a>`
                  : ''
              }
              <div class="rampono-archive-source">${escapeHtml(item.source || '')}</div>
            </article>
          `
            )
            .join('')}
        </div>
      `;

      pressGrid.insertAdjacentElement('afterend', box);

      const toggleBtn = box.querySelector('[data-press-archives-toggle]');
      const panel = box.querySelector('[data-press-archives-panel]');
      toggleBtn.addEventListener('click', () => {
        const opening = panel.hidden;
        panel.hidden = !opening;
        toggleBtn.setAttribute('aria-expanded', String(opening));
        toggleBtn.textContent = opening
          ? texts.pressToggleOpenLabel || '[- Masquer les archives non indexées // ramponô]'
          : texts.pressToggleLabel || '[+ Charger les archives antérieures non indexées // ramponô]';
        if (opening) {
          const wasReady = isClimaxUnlocked(config, readEvidenceSet());
          const updatedSet = markEvidenceFound('press_archives');
          if (!wasReady && isClimaxUnlocked(config, updatedSet) && config.audio?.playTunnelSignal) {
            playTunnelSignal();
          }
          const statusWidget = document.getElementById('rampono-status-widget');
          if (statusWidget) {
            renderStatusCardContent(statusWidget, config, getIntrusionById(config, 'cookie_tunnel'));
          }
        }
      });

      if (window.location.hash === '#archives-rampono') {
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  // 3) Sur patrimoine.html : brancher la détection locale de bout-a-tot.bin sur le formulaire Sauvegarde Gracieuse
  if (page === 'patrimoine.html') {
    attachPatrimoineUploadHook(config, {
      isTunnelOpen: () => tunnelIsOpen,
      getEvidenceSet: readEvidenceSet,
      getAudited: readPayloadAudited,
      onResetAll: () => resetAllIntrusionsState(config),
    });
  }
}

function mountTunnelStatusWidget(config, intrusion, { openImmediately = false } = {}) {
  let widget = document.getElementById('rampono-status-widget');
  if (widget) {
    renderStatusCardContent(widget, config, intrusion);
    return widget;
  }

  const texts = intrusion?.texts || DEFAULT_TELEMETRY_CONFIG.intrusions[0].texts;

  widget = document.createElement('div');
  widget.id = 'rampono-status-widget';
  widget.className = 'rampono-status-widget';
  widget.innerHTML = `
    <section class="rampono-status-card" id="rampono-status-card" role="region" aria-label="État du tunnel ramponô" hidden>
      <div class="rampono-status-head">
        <span class="rampono-status-title">${escapeHtml(texts.statusTitle || 'TUNNEL RAMPONÔ // ACTIF')}</span>
        <button type="button" class="rampono-status-close" data-rampono-card-close aria-label="Réduire">×</button>
      </div>
      <div class="rampono-status-endpoint">${escapeHtml(texts.statusEndpoint || '127.0.0.1:4040 → relais m0l0ns')}</div>
      <div data-rampono-packet-zone></div>
      <div class="rampono-status-meta">
        <span>modules actifs : <strong data-rampono-mod-count>0</strong></span>
        <button type="button" class="rampono-reset-btn" data-rampono-reset>${escapeHtml(texts.closeTunnelLabel || 'Couper le tunnel')}</button>
      </div>
    </section>

    <button
      type="button"
      class="rampono-pill"
      data-rampono-toggle
      aria-expanded="false"
      aria-controls="rampono-status-card"
      title="${escapeHtml(texts.badgeTooltip || 'Tunnel ramponô ouvert')}"
    >
      <span class="rampono-pill-dot" aria-hidden="true"></span>
      <span>${escapeHtml(texts.badgeLabel || 'ramponô // actif')}</span>
      <span class="rampono-pill-alert" data-rampono-pill-badge hidden>PAQUET FINAL</span>
    </button>
  `;

  document.body.appendChild(widget);
  renderStatusCardContent(widget, config, intrusion);

  const card = widget.querySelector('#rampono-status-card');
  const toggleBtn = widget.querySelector('[data-rampono-toggle]');
  const closeBtn = widget.querySelector('[data-rampono-card-close]');
  const resetBtn = widget.querySelector('[data-rampono-reset]');

  const setCardOpen = (open) => {
    card.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      toggleBtn.classList.remove('has-update');
    }
  };

  toggleBtn.addEventListener('click', () => setCardOpen(card.hidden));
  closeBtn.addEventListener('click', () => setCardOpen(false));
  // Replier automatiquement la carte quand on clique un lien de piste pour ne pas masquer la page cible
  card.addEventListener('click', (e) => {
    if (e.target.closest?.('.rampono-packet-link')) {
      setCardOpen(false);
    }
  });
  resetBtn.addEventListener('click', () => {
    resetAllIntrusionsState(config);
    removeInjectedPageFissures();
    widget.remove();
    window.dispatchEvent(new CustomEvent('noo:tunnel-closed'));
  });

  if (openImmediately) {
    const delayMs = getEffectiveDelay(
      config.timing?.autoOpenPacketDelayMs ?? 0,
      config.timing,
      window.location.search
    );
    if (delayMs === 0) {
      setCardOpen(true);
    } else {
      window.setTimeout(() => {
        if (tunnelIsOpen && document.body.contains(widget)) {
          setCardOpen(true);
        }
      }, delayMs);
    }
  }

  return widget;
}

function showReturnCue(config) {
  const recall = config?.tabRecall || DEFAULT_TELEMETRY_CONFIG.tabRecall;
  if (!recall.showReturnNote) return;

  const hijackedBanner = document.getElementById('rampono-cookie-banner');
  if (hijackedBanner && !hijackedBanner.classList.contains('is-handshake')) {
    let note = hijackedBanner.querySelector('.rampono-return-note');
    if (!note) {
      note = document.createElement('div');
      note.className = 'rampono-return-note';
      hijackedBanner.querySelector('.rampono-cookie-text')?.appendChild(note);
    }
    note.textContent = recall.returnNoteBeforeTunnel || '> T’ès rivnou — nos-èstîs co chal.';
    window.clearTimeout(note._hideTimer);
    note._hideTimer = window.setTimeout(() => note.remove(), 4500);
    return;
  }

  const statusWidget = document.getElementById('rampono-status-widget');
  if (statusWidget) {
    let toast = statusWidget.querySelector('.rampono-return-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'rampono-return-toast';
      toast.setAttribute('role', 'status');
      statusWidget.prepend(toast);
    }
    toast.textContent =
      recall.returnNoteTunnelActive || '> ramponô: retour détecté — t’ès rivnou, camèrâde.';
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => toast.remove(), 4500);
  }
}

function setupTabRecall(config) {
  const recall = config?.tabRecall || DEFAULT_TELEMETRY_CONFIG.tabRecall;
  if (!recall.enabled) return;

  let faviconLink = document.querySelector('link[rel="icon"]');
  const originalFaviconHref = faviconLink ? faviconLink.getAttribute('href') : null;
  let savedTitle = document.title;
  let recalling = false;
  let rotateTimer = null;
  let pingTimer = null;
  let hiddenAt = 0;

  const setFavicon = (href) => {
    if (!href) return;
    if (!faviconLink) {
      faviconLink = document.createElement('link');
      faviconLink.rel = 'icon';
      faviconLink.type = 'image/svg+xml';
      document.head.appendChild(faviconLink);
    }
    faviconLink.setAttribute('href', href);
  };

  const stopRecall = ({ triggerReturnCue = false } = {}) => {
    if (rotateTimer !== null) {
      window.clearInterval(rotateTimer);
      rotateTimer = null;
    }
    if (pingTimer !== null) {
      window.clearTimeout(pingTimer);
      pingTimer = null;
    }
    if (!recalling) return;
    recalling = false;
    document.title = savedTitle;
    if (originalFaviconHref) {
      setFavicon(originalFaviconHref);
    }

    const awayMs = hiddenAt ? Date.now() - hiddenAt : 0;
    hiddenAt = 0;
    const minAway = Number(recall.minAwayForReturnNoteMs) || 3000;
    if (triggerReturnCue && awayMs >= minAway && (hijackedBannerShown || tunnelIsOpen)) {
      showReturnCue(config);
    }
  };

  const startRecall = () => {
    if (!hijackedBannerShown && !tunnelIsOpen) return;
    if (recalling) return;

    recalling = true;
    hiddenAt = Date.now();
    savedTitle = document.title;

    const titles = getTabRecallTitles(config, { tunnelOpen: tunnelIsOpen });
    let idx = 0;
    document.title = titles[0];
    setFavicon(KERNEL_FAVICON_URI);

    const intervalMs = Math.max(800, Number(recall.rotateIntervalMs) || 1800);
    if (titles.length > 1) {
      rotateTimer = window.setInterval(() => {
        idx = (idx + 1) % titles.length;
        document.title = titles[idx];
      }, intervalMs);
    }

    if (recall.playAudioPing !== false) {
      const pingDelay = Math.max(500, Number(recall.audioPingDelayMs) || 3000);
      pingTimer = window.setTimeout(() => {
        if (document.hidden && recalling) {
          playTabRecallPing();
        }
      }, pingDelay);
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      startRecall();
    } else {
      stopRecall({ triggerReturnCue: true });
    }
  });

  window.addEventListener('noo:navigate', () => {
    if (!recalling) {
      savedTitle = document.title;
    }
  });

  window.addEventListener('noo:tunnel-closed', () => {
    stopRecall({ triggerReturnCue: false });
  });
}

function setupExitGuard(config) {
  const guard = config?.exitGuard || DEFAULT_TELEMETRY_CONFIG.exitGuard;
  if (!guard.enabled) return;

  let allowSilentExit = false;
  let promptCount = 0;
  let lastPromptAt = 0;
  let armedAt = Date.now();
  let cancelDetectTimer = null;

  const isEligible = () => {
    if (allowSilentExit) return false;
    if (!hijackedBannerShown && !tunnelIsOpen) return false;
    if (document.getElementById('epilogue-curtain-dialog')?.open) return false;
    return true;
  };

  const openExitDialog = (source = 'exit_intent') => {
    if (!isEligible()) return;
    if (document.getElementById('rampono-exit-dialog')?.open) return;

    const maxPrompts = Math.max(1, Number(guard.maxPromptsPerSession) || 2);
    const cooldownMs = Math.max(5000, Number(guard.cooldownMs) || 45000);
    const now = Date.now();

    if (source === 'exit_intent') {
      if (promptCount >= maxPrompts) return;
      if (lastPromptAt && now - lastPromptAt < cooldownMs) return;
      if (document.querySelector('dialog[open]')) return;
    }

    promptCount += 1;
    lastPromptAt = now;

    document.getElementById('rampono-exit-dialog')?.remove();

    const intro =
      source === 'beforeunload_cancel'
        ? guard.introAfterCancel ||
          'T’as hésité sur la croix de l’onglet… Avant de partir, dis-nous ce qui t’arrête :'
        : tunnelIsOpen
          ? guard.introTunnelOpen ||
            'On dirait que tu t’apprêtes à fermer l’onglet alors que la piste est encore chaude. Qu’est-ce qui te fait partir ?'
          : guard.introBeforeTunnel ||
            'Tu refermes déjà la porte avant même d’ouvrir le ramponô ? Dis-nous franchement pourquoi tu quittes :';

    const dialog = document.createElement('dialog');
    dialog.id = 'rampono-exit-dialog';
    dialog.className = 'rampono-exit-dialog';
    dialog.setAttribute('aria-labelledby', 'rampono-exit-title');
    dialog.innerHTML = `
      <div class="climax-dialog-head">
        <div>
          <div class="climax-dialog-kicker">${escapeHtml(guard.kicker || 'CANAL_M0L0N // SORTIE DÉTECTÉE')}</div>
          <h2 id="rampono-exit-title" class="climax-dialog-title">${escapeHtml(guard.title || 'T’ès djà èvôye, camèrâde ?')}</h2>
        </div>
        <button type="button" class="climax-close-btn" data-exit-close aria-label="Fermer">×</button>
      </div>
      <div class="rampono-exit-body">
        <p class="climax-lead">${escapeHtml(intro)}</p>
        <div class="rampono-exit-options">
          <button type="button" class="rampono-exit-opt" data-exit-reason="stuck">
            <span>Je ne sais pas quoi faire / je suis bloqué</span>
            <span class="rampono-exit-opt-tag">[indice]</span>
          </button>
          <button type="button" class="rampono-exit-opt" data-exit-reason="long">
            <span>Je trouve ça trop long / pas le temps</span>
            <span class="rampono-exit-opt-tag">[raccourci]</span>
          </button>
          <button type="button" class="rampono-exit-opt" data-exit-reason="uneasy">
            <span>Je n’ai pas confiance / ça me met mal à l’aise</span>
            <span class="rampono-exit-opt-tag">[transparence]</span>
          </button>
          <button type="button" class="rampono-exit-opt is-leave" data-exit-reason="leave">
            <span>Je dois vraiment partir (laisser fermer l’onglet)</span>
            <span class="rampono-exit-opt-tag">[sortir]</span>
          </button>
        </div>

        <form class="rampono-exit-form" data-exit-form>
          <input
            type="text"
            class="rampono-exit-input"
            data-exit-input
            placeholder="${escapeHtml(guard.freeInputPlaceholder || 'Ou dis-nous en deux mots pourquoi tu pars…')}"
            aria-label="Raison de départ"
            autocomplete="off"
          />
          <button type="submit" class="rampono-inline-btn">${escapeHtml(guard.freeInputSubmit || 'Envoyer')}</button>
        </form>

        <div class="rampono-exit-reply" data-exit-reply role="status" aria-live="polite" hidden></div>
      </div>
    `;

    document.body.appendChild(dialog);

    const replyBox = dialog.querySelector('[data-exit-reply]');
    const close = () => {
      if (dialog.open) dialog.close();
      dialog.remove();
    };

    const recordReason = (reasonText) => {
      try {
        window.sessionStorage.setItem('noo_be_kernel_exit_reason_v1', String(reasonText || ''));
      } catch {
        // Ignore
      }
    };

    const showReply = (html, actionsHtml = '') => {
      if (!replyBox) return;
      replyBox.innerHTML = `
        <div>${html}</div>
        ${actionsHtml ? `<div class="rampono-exit-reply-actions">${actionsHtml}</div>` : ''}
      `;
      replyBox.hidden = false;

      replyBox.querySelector('[data-exit-act-tunnel]')?.addEventListener('click', () => {
        close();
        document.querySelector('[data-rampono-open]')?.click();
      });

      replyBox.querySelector('[data-exit-act-climax]')?.addEventListener('click', () => {
        close();
        const card = document.getElementById('rampono-status-card');
        const toggle = document.querySelector('[data-rampono-toggle]');
        if (card?.hidden && toggle) toggle.click();
      });

      replyBox.querySelector('[data-exit-act-reset]')?.addEventListener('click', () => {
        allowSilentExit = true;
        resetAllIntrusionsState(config);
        removeInjectedPageFissures();
        document.getElementById('rampono-status-widget')?.remove();
        document.getElementById('rampono-cookie-banner')?.remove();
        window.dispatchEvent(new CustomEvent('noo:tunnel-closed'));
        close();
      });

      replyBox.querySelector('[data-exit-act-allow-leave]')?.addEventListener('click', () => {
        allowSilentExit = true;
        close();
      });

      replyBox.querySelectorAll('a.rampono-packet-link').forEach((lnk) => {
        lnk.addEventListener('click', () => close());
      });
    };

    dialog.querySelector('[data-exit-close]')?.addEventListener('click', close);
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) close();
    });

    dialog.querySelectorAll('[data-exit-reason]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const reason = btn.dataset.exitReason;
        recordReason(reason);

        if (reason === 'stuck') {
          const guide = buildExitGuidance({
            tunnelOpen: tunnelIsOpen,
            evidenceSet: readEvidenceSet(),
          });
          const actBtn = guide.href
            ? `<a class="rampono-packet-link" href="${escapeHtml(guide.href)}">${escapeHtml(guide.actionLabel)}</a>`
            : guide.actionType === 'open_tunnel'
              ? `<button type="button" class="rampono-inline-btn" data-exit-act-tunnel>${escapeHtml(guide.actionLabel)}</button>`
              : `<button type="button" class="rampono-inline-btn" data-exit-act-climax>${escapeHtml(guide.actionLabel)}</button>`;
          showReply(
            `<strong>&lt;${escapeHtml(guide.sender)}&gt;</strong> ${escapeHtml(guide.message)}`,
            actBtn
          );
          return;
        }

        if (reason === 'long') {
          const guide = buildExitGuidance({
            tunnelOpen: tunnelIsOpen,
            evidenceSet: readEvidenceSet(),
          });
          const quickBtn = guide.href
            ? `<a class="rampono-packet-link" href="${escapeHtml(guide.href)}">Raccourci : ${escapeHtml(guide.actionLabel)}</a>`
            : guide.actionType === 'open_tunnel'
              ? `<button type="button" class="rampono-inline-btn" data-exit-act-tunnel>${escapeHtml(guide.actionLabel)}</button>`
              : `<button type="button" class="rampono-inline-btn" data-exit-act-climax>${escapeHtml(guide.actionLabel)}</button>`;
          showReply(
            '<strong>&lt;@menterie_40&gt;</strong> On te fait gagner du temps, camèrâde : file directement à la pièce clé suivante (2 minutes chrono), ou libère l’onglet si tu dois filer.',
            `${quickBtn}<button type="button" class="rampono-reset-btn" data-exit-act-allow-leave>Libérer l’onglet pour partir</button>`
          );
          return;
        }

        if (reason === 'uneasy') {
          showReply(
            '<strong>&lt;@sara_b&gt;</strong> Un vrai m0l0n ne force jamais personne. Rien ne s’installe sur ton appareil et aucune donnée ne quitte ton navigateur. Tu peux couper le tunnel d’un clic et redevenir simple visiteur.',
            '<button type="button" class="rampono-inline-btn" data-exit-act-reset>Couper le tunnel &amp; rester visiteur</button><button type="button" class="rampono-reset-btn" data-exit-act-allow-leave>Libérer l’onglet pour quitter</button>'
          );
          return;
        }

        if (reason === 'leave') {
          allowSilentExit = true;
          showReply(
            escapeHtml(
              guard.leaveConfirmedNote ||
                '<@hanneton_07> Reçu. L’écluse est libre : tu peux fermer l’onglet tranquillement sans nouvelle alerte.'
            ),
            '<button type="button" class="rampono-reset-btn" data-exit-act-allow-leave>Fermer ce message</button>'
          );
        }
      });
    });

    const form = dialog.querySelector('[data-exit-form]');
    const input = dialog.querySelector('[data-exit-input]');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = String(input?.value || '').trim();
      if (!val) return;
      recordReason(val);
      allowSilentExit = true;
      input.value = '';
      showReply(
        `<strong>&lt;@sara_b&gt;</strong> Merci pour ta franchise (« ${escapeHtml(val)} ») — c’est noté dans le baluchon local. L’écluse est désormais ouverte si tu souhaites fermer l’onglet.`,
        '<button type="button" class="rampono-reset-btn" data-exit-act-allow-leave>Fermer ce message</button>'
      );
    });

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  // 1) Détection "exit-intent" desktop : souris sortant par le bord supérieur vers les onglets/croix
  if (guard.enableExitIntent !== false) {
    document.addEventListener('mouseout', (e) => {
      if (!isEligible()) return;
      const minActive = Math.max(500, Number(guard.minActiveBeforeExitIntentMs) || 2500);
      if (Date.now() - armedAt < minActive) return;
      const leavingTop = !e.relatedTarget && !e.toElement && e.clientY <= 4;
      if (leavingTop) {
        openExitDialog('exit_intent');
      }
    });
  }

  // 2) Filet beforeunload : confirmation native + ouverture de notre question si l'utilisateur clique Annuler
  if (guard.enableBeforeUnload !== false) {
    window.addEventListener('beforeunload', (e) => {
      if (!isEligible()) return;
      e.preventDefault();
      e.returnValue = '';

      window.clearTimeout(cancelDetectTimer);
      cancelDetectTimer = window.setTimeout(() => {
        if (!document.hidden && isEligible()) {
          openExitDialog('beforeunload_cancel');
        }
      }, 200);
    });

    window.addEventListener('pagehide', () => {
      window.clearTimeout(cancelDetectTimer);
    });
  }

  window.addEventListener('noo:tunnel-opened', () => {
    armedAt = Date.now();
  });

  window.addEventListener('noo:epilogue-opened', () => {
    allowSilentExit = true;
  });

  window.addEventListener('noo:tunnel-closed', () => {
    allowSilentExit = true;
  });
}

function readLastCookieChoice() {
  if (typeof window === 'undefined') return 'all';
  try {
    return window.sessionStorage.getItem(COOKIE_CHOICE_SESSION_KEY) === 'essential'
      ? 'essential'
      : 'all';
  } catch {
    return 'all';
  }
}

function showHijackedCookieBanner(config, intrusion, cookieChoice = readLastCookieChoice()) {
  if (tunnelIsOpen || document.getElementById('rampono-cookie-banner')) return;

  const official = document.getElementById('cookie-banner');
  if (official) official.hidden = true;

  const texts = intrusion?.texts || DEFAULT_TELEMETRY_CONFIG.intrusions[0].texts;
  const copy = getCookieBannerCopy(intrusion, cookieChoice);
  const disabledBtns =
    Array.isArray(texts.disabledButtons) && texts.disabledButtons.length >= 2
      ? texts.disabledButtons
      : ['Essentiels uniquement', 'Tout accepter'];

  const banner = document.createElement('div');
  banner.id = 'rampono-cookie-banner';
  banner.className = 'cookie-banner rampono-cookie-banner';
  banner.dataset.cookieVariant = copy.choice;
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Gestion des cookies');
  banner.innerHTML = `
    <div class="cookie-text rampono-cookie-text">
      <strong>${escapeHtml(copy.lead)}</strong>
      ${escapeHtml(copy.body)}
    </div>
    <div class="cookie-actions rampono-cookie-actions">
      <button
        type="button"
        class="btn-secondary rampono-btn-disabled"
        disabled
        aria-disabled="true"
      >
        ${escapeHtml(disabledBtns[0])}
      </button>
      <button
        type="button"
        class="btn-primary btn-sm rampono-btn-disabled"
        disabled
        aria-disabled="true"
      >
        ${escapeHtml(disabledBtns[1])}
      </button>
      <button
        type="button"
        class="rampono-tunnel-btn"
        data-rampono-open
        title="${escapeHtml(texts.tunnelButtonTitle || 'Ouvrir le tunnel ramponô')}"
      >
        ${escapeHtml(texts.tunnelButtonLabel || '> ./rampono --open')}
      </button>
    </div>
  `;

  document.body.appendChild(banner);
  hijackedBannerShown = true;
  syncChatWidgetOffset();

  if (config.audio?.playCookieGlitch !== false) {
    playSyntonieGlitch();
  }

  const openBtn = banner.querySelector('[data-rampono-open]');
  openBtn.addEventListener('click', () => {
    openBtn.disabled = true;

    if (config.audio?.playTunnelSignal) {
      playTunnelSignal();
    }

    const lines =
      Array.isArray(texts.handshakeLines) && texts.handshakeLines.length
        ? texts.handshakeLines
        : [
            'ramponô: filtrage sémantique contourné… [OK]',
            'canal m0l0ns attaché · 127.0.0.1:4040 · tunnel ouvert',
          ];

    const durationMs = getEffectiveDelay(
      config.timing?.handshakeDurationMs ?? 2200,
      config.timing,
      window.location.search
    );

    banner.classList.add('is-handshake');
    banner.innerHTML = `
      <div class="rampono-handshake" role="status" aria-live="polite">
        <div class="rampono-handshake-line is-visible">&gt; ${escapeHtml(lines[0])}</div>
        ${
          lines[1]
            ? `<div class="rampono-handshake-line" data-handshake-second>&gt; ${escapeHtml(lines[1])}</div>`
            : ''
        }
      </div>
    `;

    const secondLine = banner.querySelector('[data-handshake-second]');
    if (secondLine) {
      window.setTimeout(() => {
        secondLine.classList.add('is-visible');
      }, Math.round(durationMs * 0.42));
    }

    window.setTimeout(() => {
      tunnelIsOpen = true;
      writeTunnelState(config.storageKey, true);
      banner.remove();
      syncChatWidgetOffset();
      mountTunnelStatusWidget(config, intrusion, { openImmediately: true });
      injectPageFissures(config);

      const page = normalizePageName(window.location.pathname);
      window.dispatchEvent(
        new CustomEvent('noo:tunnel-opened', {
          detail: {
            config,
            activeIntrusions: getActiveIntrusions(config, { tunnelOpen: true, page }),
          },
        })
      );
    }, durationMs);
  });
}

export async function initKernelEngine() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const config = await loadTelemetryConfig();
  currentConfig = config;

  if (!config.enabled) return;

  const cookieIntrusion = getIntrusionById(config, 'cookie_tunnel');

  // Remise à zéro propre de toutes les intrusions lors d'un chargement/reload direct sur index.html
  if (config.resetOnIndexReload !== false && isIndexPathname(window.location.pathname)) {
    resetAllIntrusionsState(config);
  }

  tunnelIsOpen = readTunnelState(config.storageKey);
  setupTabRecall(config);
  setupExitGuard(config);

  // Réinjecter proprement les fissures de page lors de chaque transition PJAX
  window.addEventListener('noo:navigate', () => {
    if (tunnelIsOpen) {
      injectPageFissures(config);
    }
  });

  if (tunnelIsOpen) {
    mountTunnelStatusWidget(config, cookieIntrusion, { openImmediately: false });
    injectPageFissures(config);
    const page = normalizePageName(window.location.pathname);
    window.dispatchEvent(
      new CustomEvent('noo:tunnel-ready', {
        detail: {
          config,
          activeIntrusions: getActiveIntrusions(config, { tunnelOpen: true, page }),
        },
      })
    );
    return;
  }

  if (!cookieIntrusion || !cookieIntrusion.enabled) return;

  let mainTimer = null;
  let secondPageTimer = null;
  let armed = false;
  let triggered = false;
  let pagesVisited = 1;
  let selectedCookieChoice = readLastCookieChoice();

  const triggerOnce = () => {
    if (triggered || tunnelIsOpen) return;
    triggered = true;
    window.clearTimeout(mainTimer);
    window.clearTimeout(secondPageTimer);
    showHijackedCookieBanner(config, cookieIntrusion, selectedCookieChoice);
  };

  const armTimers = (evt) => {
    if (evt?.detail?.choice) {
      selectedCookieChoice = evt.detail.choice === 'essential' ? 'essential' : 'all';
    } else {
      selectedCookieChoice = readLastCookieChoice();
    }
    if (armed || triggered || tunnelIsOpen) return;
    armed = true;

    const mainDelay = getEffectiveDelay(
      config.timing?.delayAfterCookieMs ?? 18000,
      config.timing,
      window.location.search
    );
    mainTimer = window.setTimeout(triggerOnce, mainDelay);
  };

  window.addEventListener('noo:navigate', () => {
    if (triggered || tunnelIsOpen) return;
    pagesVisited += 1;
    if (!armed) armTimers();
    if (pagesVisited >= 2 && secondPageTimer === null) {
      const navDelay = getEffectiveDelay(
        config.timing?.secondPageDelayMs ?? 3500,
        config.timing,
        window.location.search
      );
      secondPageTimer = window.setTimeout(triggerOnce, navDelay);
    }
  });

  const officialBanner = document.getElementById('cookie-banner');
  if (!officialBanner || officialBanner.hidden) {
    armTimers();
  } else {
    window.addEventListener('noo:cookie-dismissed', armTimers, { once: true });
  }
}

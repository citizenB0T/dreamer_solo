/* ==========================================================================
   NOO — Climax (B-10 : upload local bout-a-tot.bin sur patrimoine.html)
   & Levée de rideau (3 épilogues canoniques + Bilan EMI + /menterie/)
   100 % local : aucun fichier ne quitte jamais le navigateur.
   ========================================================================== */

import { playSyntonieGlitch, playTunnelSignal } from './ambientAudio.js';

export const CODEX_MENTERIE_URL = 'https://snail-unamur.github.io/dreamer_codex/menterie/';

export const CODEX_EMI_SHEETS = [
  {
    title: 'Comment fonctionne une IA générative ?',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-tech-ia',
  },
  {
    title: 'Les 3 verrous de la vérification',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-3-verrous',
  },
  {
    title: 'Vie privée, RGPD & EdTech',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-vie-privee-edtech',
  },
  {
    title: 'Profilage, bulles & nudging',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-profilage-bulles',
  },
  {
    title: 'Patrimoine local, folklore & communs',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-patrimoine-folklore',
  },
  {
    title: 'Mémento de vos droits numériques',
    url: 'https://snail-unamur.github.io/dreamer_codex/restricted/#/fiche-memento-droits',
  },
];

export const FIVE_RED_FLAGS = [
  {
    title: '1. Clic réflexe sur le consentement',
    desc: 'Accepter un bandeau cookies sans lire ce qui est affiché — le point d’entrée même des m0l0ns.',
  },
  {
    title: '2. Storytelling lissé & anthropomorphisme',
    desc: 'Une vitrine rassurante (« syntonisation douce », parcours sans accroc) peut gommer des faits vérifiables (COM-DOC-418).',
  },
  {
    title: '3. Menterie & rumeur séduisante',
    desc: 'Même un camp qui dénonce des abus peut glisser une « couyonnade » (fausse rumeur sur Memora) pour susciter l’indignation.',
  },
  {
    title: '4. Urgence & ingénierie sociale',
    desc: 'Demander de télécharger puis d’uploader un fichier binaire (« bout-a-tot.bin ») dans la précipitation sans l’inspecter.',
  },
  {
    title: '5. Lecture latérale & vérification des sources',
    desc: 'Croiser les documents primaires (procès-verbal, acte de cession, contenu réel d’un fichier) avant de trancher.',
  },
];

export const HERITAGE_HIGHLIGHTS = [
  {
    term: 'Prince-Président des Menteurs',
    origin: 'Société Royale Moncrabeau (Namur, 1843)',
    desc: 'Titre du chef des 40 Molons et clin d’œil au traditionnel concours namurois de menteries.',
  },
  {
    term: 'Un ramponô',
    origin: 'Patrimoine domestique wallon',
    desc: 'Ancien filtre à café en tissu ; détourné par les m0l0ns pour désigner leur tunnel proxy filtrant.',
  },
  {
    term: 'Un crahia & La Macrale',
    origin: 'Wallon minier & folklore (Vielsalm / Namur)',
    desc: 'Escarbille / résidu laissé derrière soi (« breadcrumb ») face à la sorcière qui prétend lire les pensées.',
  },
  {
    term: 'Faire un bout-à-tot',
    origin: 'Échasseurs namurois',
    desc: 'Expression des combats d’échasses signifiant tout couper / mettre un terme définitif à la joute.',
  },
];

export const INTERGEN_QUESTIONS = [
  'Dans notre famille ou notre quartier, quels mots wallons ou souvenirs anciens risquent de disparaître si personne ne les transmet ?',
  'Quand un outil numérique semble gratuit, bienveillant et apaisant, quels réflexes avons-nous (jeunes comme aînés) pour vérifier ce qu’il fait de nos données ?',
  'A-t-on le droit d’exagérer ou de lancer une « couyonnade » pour alerter face à une entreprise qui embellit la réalité ?',
];

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function isBoutATotFile(fileName = '', fileContent = '') {
  const name = String(fileName || '').trim();
  const content = String(fileContent || '');
  if (/^bout-a-tot(?:\s*\(\d+\))?\.bin$/i.test(name)) return true;
  if (content.includes('RAMPONO_PAYLOAD::BOUT-A-TOT')) return true;
  return false;
}

export function getClimaxModule(config) {
  if (!config || !Array.isArray(config.intrusions)) return null;
  return config.intrusions.find((item) => item.id === 'vpn_epilogue') || null;
}

export function isClimaxUnlocked(config, evidenceSet) {
  if (!config?.enabled) return false;
  const mod = getClimaxModule(config);
  if (!mod || !mod.enabled) return false;
  const required = Math.max(0, Number(mod.timing?.requiredEvidenceCount ?? 2));
  const count = evidenceSet instanceof Set ? evidenceSet.size : Number(evidenceSet) || 0;
  return count >= required;
}

export function renderClimaxPacketHtml(config, { audited = false } = {}) {
  const mod = getClimaxModule(config);
  if (!mod || !mod.enabled) return '';
  const t = mod.texts || {};
  const fileUrl = t.payloadFileUrl || './assets/docs/bout-a-tot.bin';
  const fileName = t.payloadFileName || 'bout-a-tot.bin';

  return `
    <div class="rampono-packet-box is-urgent" data-climax-packet>
      <div class="rampono-packet-tag">${escapeHtml(t.packetHeader || 'PAQUET FINAL · ÉCLOSION')}</div>
      <p class="rampono-packet-body">${escapeHtml(t.packetBody || '')}</p>
      <div class="rampono-packet-links">
        <a class="rampono-packet-link is-download" href="${escapeHtml(fileUrl)}" download="${escapeHtml(fileName)}" data-climax-download>
          ${escapeHtml(t.downloadButtonLabel || '↓ Télécharger bout-a-tot.bin')}
        </a>
        <a class="rampono-packet-link" href="${escapeHtml(t.patrimoineLinkHref || './patrimoine.html#proposer-archive')}">
          → ${escapeHtml(t.patrimoineLinkLabel || 'Aller au formulaire Patrimoine')}
        </a>
      </div>
      <button type="button" class="rampono-audit-trigger" data-climax-audit>
        ${escapeHtml(
          audited
            ? '> rouvrir l’audit bout-a-tot.bin (3 issues débloquées)'
            : t.auditButtonLabel || '> auditer bout-a-tot.bin avant d’uploader'
        )}
      </button>
    </div>
  `;
}

export function openPayloadAuditModal(config, { onAuditDone, onChooseEnding } = {}) {
  const mod = getClimaxModule(config);
  const t = mod?.texts || {};

  document.getElementById('climax-audit-dialog')?.remove();

  const dialog = document.createElement('dialog');
  dialog.id = 'climax-audit-dialog';
  dialog.className = 'climax-dialog';
  dialog.setAttribute('aria-labelledby', 'climax-audit-title');

  const revisions = Array.isArray(t.auditRevisions) ? t.auditRevisions : [];
  const rawB64 = t.auditBase64Raw || '';
  const decodedB64 = t.auditBase64Decoded || '';

  dialog.innerHTML = `
    <div class="climax-dialog-head">
      <div>
        <div class="climax-dialog-kicker">INSPECTEUR LOCAL // LECTURE SEULE</div>
        <h2 id="climax-audit-title" class="climax-dialog-title">${escapeHtml(t.auditModalTitle || 'AUDIT LOCAL // bout-a-tot.bin')}</h2>
      </div>
      <button type="button" class="climax-close-btn" data-audit-close aria-label="Fermer">×</button>
    </div>
    <div class="climax-dialog-body">
      <p class="climax-lead">${escapeHtml(t.auditSummary || '')}</p>

      <div class="climax-code-block">
        <div class="climax-code-label">[REVISION_LOG — HISTORIQUE DU PAQUET]</div>
        <ul class="climax-rev-list">
          ${revisions.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>

      <div class="climax-code-block">
        <div class="climax-code-label">[PAYLOAD_MANIFEST_B64]</div>
        <code class="climax-b64-raw">${escapeHtml(rawB64)}</code>
        <div style="margin-top:0.55rem;">
          <button type="button" class="rampono-inline-btn" data-decode-b64>
            &gt; base64 --decode
          </button>
        </div>
        <div class="climax-b64-decoded" data-b64-output hidden>
          ${escapeHtml(decodedB64)}
        </div>
      </div>

      <div class="climax-sara-note">${escapeHtml(t.auditSaraWarning || '')}</div>

      <div class="climax-choices">
        <div class="climax-choices-title">Choisissez votre action en connaissance de cause :</div>
        <button type="button" class="climax-choice-btn is-primary" data-pick-ending="publish">
          <strong>Fin 3 · Publier un dossier citoyen vérifié (voie autonome)</strong>
          <span>Refuser l’upload de bout-a-tot.bin, documenter les faits prouvés et exposer les manipulations des deux camps.</span>
        </button>
        <button type="button" class="climax-choice-btn" data-pick-ending="rally">
          <strong>Fin 1 · Bloquer le paquet &amp; alerter la sécurité de NOO</strong>
          <span>Signaler la faille Patrimoine au DPO de NOO et neutraliser le tunnel ramponô.</span>
        </button>
        <a class="climax-choice-btn is-danger" href="${escapeHtml(t.patrimoineLinkHref || './patrimoine.html#proposer-archive')}" data-audit-go-upload>
          <strong>Fin 2 · Maintenir le sabotage via le formulaire Patrimoine</strong>
          <span>Fermer cet audit et déposer bout-a-tot.bin dans « Sauvegarde Gracieuse » malgré le risque.</span>
        </a>
      </div>
    </div>
  `;

  document.body.appendChild(dialog);
  if (typeof onAuditDone === 'function') onAuditDone();

  const close = () => {
    if (dialog.open) dialog.close();
    dialog.remove();
  };

  dialog.querySelector('[data-audit-close]')?.addEventListener('click', close);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  const decodeBtn = dialog.querySelector('[data-decode-b64]');
  const b64Out = dialog.querySelector('[data-b64-output]');
  decodeBtn?.addEventListener('click', () => {
    if (b64Out) b64Out.hidden = false;
    decodeBtn.disabled = true;
    decodeBtn.textContent = '> décodé [OK]';
  });

  dialog.querySelector('[data-audit-go-upload]')?.addEventListener('click', () => {
    close();
  });

  dialog.querySelectorAll('[data-pick-ending]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pickEnding;
      close();
      if (typeof onChooseEnding === 'function') {
        onChooseEnding(key);
      }
    });
  });

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

export function runSabotageInjectionSequence(config, onComplete) {
  const mod = getClimaxModule(config);
  const t = mod?.texts || {};
  const lines = Array.isArray(t.injectionLines) && t.injectionLines.length
    ? t.injectionLines
    : [
        '[CHIMERA-INGEST] réception formulaire patrimoine.html → bout-a-tot.bin',
        '[LA_MACRALE] analyse sémantique wallonne… ÉCHEC',
        '[BOUT-A-TOT] chiffrement CODEX-0 enclenché · 100 %',
        '[IDS // NOO-SEC] ALERTE CRITIQUE — origine : SESSION_VISITEUR_LOCAL',
      ];

  document.getElementById('climax-injection-overlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'climax-injection-overlay';
  overlay.className = 'climax-injection-overlay';
  overlay.setAttribute('role', 'alertdialog');
  overlay.setAttribute('aria-label', 'Séquence d’injection bout-a-tot.bin');
  overlay.innerHTML = `
    <div class="climax-injection-terminal">
      <div class="climax-injection-bar">
        <span>CHIMERA_INGEST // RAMPONÔ TUNNEL</span>
        <span class="climax-injection-status">EXÉCUTION EN COURS</span>
      </div>
      <div class="climax-injection-lines">
        ${lines
          .map(
            (line, i) =>
              `<div class="climax-inj-line${i === lines.length - 1 ? ' is-alert' : ''}" data-inj-idx="${i}">&gt; ${escapeHtml(line)}</div>`
          )
          .join('')}
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  playSyntonieGlitch();

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const totalMs = reduced ? 900 : Math.max(1200, Number(mod?.timing?.injectionDurationMs ?? 2800));
  const stepMs = Math.round((totalMs * 0.72) / Math.max(1, lines.length));

  lines.forEach((_, idx) => {
    window.setTimeout(() => {
      overlay.querySelector(`[data-inj-idx="${idx}"]`)?.classList.add('is-visible');
      if (idx === lines.length - 1) {
        playTunnelSignal();
      }
    }, idx * stepMs);
  });

  window.setTimeout(() => {
    overlay.remove();
    if (typeof onComplete === 'function') onComplete();
  }, totalMs);
}

export function openEpilogueCurtain(endingKey, config, { evidenceSet, auditedPayload = false, onResetAll } = {}) {
  const mod = getClimaxModule(config);
  const t = mod?.texts || {};
  const endings = t.endings || {};
  const ending = endings[endingKey] || endings.sabotage || {
    badge: 'ÉPILOGUE',
    title: 'Fin de l’expérience',
    narrative: '',
    emiTakeaway: '',
  };

  const menterieUrl = t.menterieUrl || CODEX_MENTERIE_URL;
  const hasDadBio = evidenceSet?.has?.('dad_bio');
  const hasPressArchives = evidenceSet?.has?.('press_archives');
  let choseEssentialCookies = false;
  try {
    choseEssentialCookies = window.sessionStorage.getItem('noo_be_cookie_choice_session') === 'essential';
  } catch {
    choseEssentialCookies = false;
  }

  document.getElementById('epilogue-curtain-dialog')?.remove();

  const dialog = document.createElement('dialog');
  dialog.id = 'epilogue-curtain-dialog';
  dialog.className = 'epilogue-dialog';
  dialog.setAttribute('aria-labelledby', 'epilogue-main-title');

  const ircHtml =
    endingKey === 'publish' && Array.isArray(ending.ircLog) && ending.ircLog.length
      ? `
      <div class="epilogue-irc-box">
        <div class="epilogue-irc-head">${escapeHtml(ending.ircLogTitle || 'LOG IRC #04 · #CERCLE_DES_40')}</div>
        <div class="epilogue-irc-lines">
          ${ending.ircLog.map((line) => `<div>${escapeHtml(line)}</div>`).join('')}
        </div>
      </div>
    `
      : '';

  dialog.innerHTML = `
    <div class="epilogue-shell">
      <!-- ACTE I : ÉPILOGUE DIÉGÉTIQUE -->
      <section class="epilogue-act-fiction is-${escapeHtml(endingKey)}">
        <div class="epilogue-act-head">
          <span class="epilogue-badge">${escapeHtml(ending.badge || '')}</span>
          <button type="button" class="climax-close-btn" data-epilogue-close aria-label="Fermer l’épilogue">×</button>
        </div>
        <h2 id="epilogue-main-title" class="epilogue-title">${escapeHtml(ending.title || '')}</h2>
        <p class="epilogue-narrative">${escapeHtml(ending.narrative || '')}</p>
        ${ircHtml}
      </section>

      <!-- ACTE II : LEVÉE DU RIDEAU (HORS TINAG) -->
      <section class="epilogue-act-debrief">
        <div class="epilogue-reassurance">
          <strong>Levée du rideau — Ceci était une fiction pédagogique (Projet DREAMER · NOOIVERSE).</strong>
          Aucun fichier n’a quitté votre appareil, aucun serveur n’a été attaqué et aucune donnée personnelle n’a été transmise : tout s’est déroulé localement dans votre navigateur.
        </div>

        <div class="epilogue-grid-2">
          <article class="epilogue-card">
            <h3>Votre bilan d’Esprit Critique</h3>
            <p class="epilogue-takeaway">${escapeHtml(ending.emiTakeaway || '')}</p>
            <ul class="epilogue-checklist">
              <li class="${choseEssentialCookies ? 'is-ok' : ''}">
                ${choseEssentialCookies ? '✓' : '○'} Réflexe cookies à l’arrivée : ${choseEssentialCookies ? '« Essentiels uniquement » sélectionné' : '« Tout accepter » cliqué'}
              </li>
              <li class="${hasDadBio ? 'is-ok' : ''}">
                ${hasDadBio ? '✓' : '○'} Inspection du storytelling de DAD (« Prince-Président des Menteurs »)
              </li>
              <li class="${hasPressArchives ? 'is-ok' : ''}">
                ${hasPressArchives ? '✓' : '○'} Fact-Checking inversé sur Presse (PV COM-DOC-418 vs couyonnade Memora)
              </li>
              <li class="${auditedPayload ? 'is-ok' : ''}">
                ${auditedPayload ? '✓' : '○'} Audit préalable du fichier <code>bout-a-tot.bin</code> avant téléversement
              </li>
            </ul>
          </article>

          <article class="epilogue-card">
            <h3>Les 5 drapeaux rouges de l’expérience</h3>
            <ul class="epilogue-flags">
              ${FIVE_RED_FLAGS.map(
                (f) => `<li><strong>${escapeHtml(f.title)} :</strong> ${escapeHtml(f.desc)}</li>`
              ).join('')}
            </ul>
          </article>
        </div>

        <div class="epilogue-grid-2">
          <article class="epilogue-card">
            <h3>Repères de patrimoine wallon &amp; namurois</h3>
            <dl class="epilogue-heritage">
              ${HERITAGE_HIGHLIGHTS.map(
                (h) => `
                <dt>${escapeHtml(h.term)} <span>(${escapeHtml(h.origin)})</span></dt>
                <dd>${escapeHtml(h.desc)}</dd>
              `
              ).join('')}
            </dl>
          </article>

          <article class="epilogue-card">
            <h3>Prolonger en dialogue intergénérationnel</h3>
            <p style="margin:0 0 0.65rem;font-size:0.86rem;color:var(--noo-muted);">
              Trois questions à échanger entre jeunes, parents et grands-parents autour de l’expérience :
            </p>
            <ol class="epilogue-questions">
              ${INTERGEN_QUESTIONS.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
            </ol>
          </article>
        </div>

        <div class="epilogue-menterie-cta">
          <div>
            <h3>Poursuivre vers « La Menterie » &amp; les 6 fiches EMI</h3>
            <p>
              Retrouvez la page de convergence officielle et les fiches pratiques d’auto-défense numérique
              (sans spoiler) du projet DREAMER :
            </p>
          </div>
          <div class="epilogue-cta-actions">
            <a class="btn-primary" href="${escapeHtml(menterieUrl)}" target="_blank" rel="noopener">
              Ouvrir /menterie/ (CODEX officiel) ↗
            </a>
            <button type="button" class="btn-secondary" data-epilogue-replay>
              Rejouer depuis zéro
            </button>
          </div>
        </div>

        <div class="epilogue-sheets">
          ${CODEX_EMI_SHEETS.map(
            (s) =>
              `<a class="epilogue-sheet-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.title)} ↗</a>`
          ).join('')}
        </div>

        <footer class="epilogue-partners">
          <span>Dispositif d’éducation aux médias et au patrimoine · Projet DREAMER</span>
          <span>Partenaires : <strong>CSEM</strong> · <strong>digifactory</strong> · <strong>NADI (UNamur)</strong></span>
        </footer>
      </section>
    </div>
  `;

  document.body.appendChild(dialog);
  window.dispatchEvent(new CustomEvent('noo:epilogue-opened', { detail: { endingKey } }));

  const close = () => {
    if (dialog.open) dialog.close();
    dialog.remove();
  };

  dialog.querySelector('[data-epilogue-close]')?.addEventListener('click', close);
  dialog.querySelector('[data-epilogue-replay]')?.addEventListener('click', () => {
    close();
    if (typeof onResetAll === 'function') onResetAll();
    window.location.href = './index.html';
  });

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

/**
 * Branche l'interception locale du fichier bout-a-tot.bin sur le formulaire de patrimoine.html
 */
export function attachPatrimoineUploadHook(config, { isTunnelOpen, getEvidenceSet, getAudited, onResetAll }) {
  const form = document.querySelector('main form[data-patrimoine-upload-form]');
  if (!form || form.dataset.ramponoUploadBound === '1') return;
  form.dataset.ramponoUploadBound = '1';

  const fileInput = form.querySelector('#pat-file');
  const submitBtn = form.querySelector('button[type="submit"]');
  if (!fileInput || !submitBtn) return;

  const originalSubmitText = submitBtn.textContent;
  const requiredFields = [...form.querySelectorAll('[required]')];
  const mod = getClimaxModule(config);
  const t = mod?.texts || {};

  let payloadSelected = false;

  const updateNotice = (detected) => {
    payloadSelected = detected;
    let notice = form.querySelector('.rampono-upload-notice');
    if (detected) {
      requiredFields.forEach((f) => f.removeAttribute('required'));
      if (!notice) {
        notice = document.createElement('div');
        notice.className = 'rampono-upload-notice';
        notice.setAttribute('role', 'status');
        fileInput.parentElement?.appendChild(notice);
      }
      notice.textContent =
        t.uploadDetectedBanner ||
        '[ramponô // CHIMERA-INGEST] Fichier « bout-a-tot.bin » détecté — prêt pour injection.';
      submitBtn.classList.add('is-rampono-inject');
      submitBtn.textContent = t.uploadSubmitLabel || '> Injecter bout-a-tot.bin dans La Macrale';
    } else {
      requiredFields.forEach((f) => f.setAttribute('required', ''));
      notice?.remove();
      submitBtn.classList.remove('is-rampono-inject');
      submitBtn.textContent = originalSubmitText;
    }
  };

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files?.[0];
    if (!file || !isTunnelOpen()) {
      updateNotice(false);
      return;
    }
    let textPreview = '';
    try {
      textPreview = (await file.text()).slice(0, 1024);
    } catch {
      textPreview = '';
    }
    updateNotice(isBoutATotFile(file.name, textPreview));
  });

  // Interception en phase capture (avant initLocalForms dans site.js)
  form.addEventListener(
    'submit',
    (e) => {
      if (!payloadSelected || !isTunnelOpen()) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      runSabotageInjectionSequence(config, () => {
        openEpilogueCurtain('sabotage', config, {
          evidenceSet: getEvidenceSet(),
          auditedPayload: getAudited(),
          onResetAll,
        });
      });
    },
    true
  );
}

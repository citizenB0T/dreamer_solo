import { OPSEC_GLOSSARY } from '../data/heritageAndDebrief.js';
import { INVESTIGATIONS, INVESTIGATION_MAP } from '../data/investigations.js';
import { escapeHtml } from '../utils/dom.js';

const TAB_LABELS = {
  mission: 'Mission',
  technologies: 'Technologies',
  governance: 'Gouvernance',
  rse: 'Impact RSE',
  press: 'Presse / Archives',
  faq: 'FAQ & Écoles',
  legal: 'Mentions légales / CGU',
  vpn_diagnostic: 'Console Admin VPN',
};

export function renderKernelConsole(state) {
  if (!state.kernelOpen || state.phase === 'onboarding' || state.phase === 'epilogue') {
    return '';
  }

  const isCritical = state.phase === 'vpn_pivot' || state.vpnAlertActive;

  if (state.kernelMinimized) {
    return `
      <aside class="kernel-overlay minimized ${isCritical ? 'critical-mode' : ''}" aria-label="Terminal clandestin du Kernel (réduit)">
        <div class="kernel-topbar">
          <div class="kernel-title-group">
            <span class="term-dots" aria-hidden="true">
              <span class="term-dot active"></span>
              <span class="term-dot ${isCritical ? 'warn' : ''}"></span>
            </span>
            <span>tty1 · relay-chwan (${state.foundEvidence.length}/7 audit)</span>
          </div>
          <div class="kernel-topbar-actions">
            <button type="button" class="kernel-icon-btn" data-action="minimize-kernel">Restaurer</button>
          </div>
        </div>
      </aside>
    `;
  }

  let bodyHtml = '';

  if (state.kernelActiveTab === 'feed') {
    const promptHeader = `
      <div class="kernel-prompt-line">
        <strong>kernel@relay-chwan</strong>:<code>~/dubbelboos</code>$ tail -f /var/log/tunnel_${escapeHtml(state.vpnId.toLowerCase())}.log
      </div>
    `;
    bodyHtml =
      promptHeader +
      state.kernelMessages
        .map((msg) => {
          const item = msg.investigationId
            ? INVESTIGATION_MAP[msg.investigationId]
            : null;
          const alreadyFound =
            msg.investigationId && state.foundEvidence.includes(msg.investigationId);
          const leadShown =
            msg.investigationId && state.revealedLeads.includes(msg.investigationId);
          const isMainIntrusion = msg.id.startsWith('intrusion-');

          return `
            <article class="kernel-msg persona-${msg.persona}">
              <div class="kernel-msg-head">
                <span>
                  <span class="persona-tag-${msg.persona}">${escapeHtml(msg.persona.toLowerCase())}@${escapeHtml(msg.relay)}</span>
                </span>
                <span>${escapeHtml(msg.timestamp)} · tty1</span>
              </div>
              <div style="white-space:pre-line;">${escapeHtml(msg.text)}</div>
              ${
                item && isMainIntrusion
                  ? `
                  <div class="kernel-msg-actions">
                    <button
                      type="button"
                      class="kernel-action-btn ${item.id === 'item_7_vpn' ? 'primary' : ''}"
                      data-action="navigate"
                      data-tab="${item.targetTab}"
                    >
                      Ouvrir ${escapeHtml(TAB_LABELS[item.targetTab] || item.targetTab)} →
                    </button>
                    ${
                      !alreadyFound && !leadShown
                        ? `<button
                            type="button"
                            class="kernel-action-btn"
                            data-action="reveal-lead"
                            data-investigation-id="${item.id}"
                          >
                            help --fifre
                          </button>`
                        : ''
                    }
                    ${
                      alreadyFound
                        ? `<button
                            type="button"
                            class="kernel-action-btn"
                            style="border-color:rgba(52,211,153,0.55);color:var(--krnl-green);"
                            data-action="set-kernel-tab"
                            data-ktab="audit"
                          >
                            ✓ Preuve consignée → Qualifier (audit.db)
                          </button>`
                        : ''
                    }
                  </div>
                `
                  : ''
              }
            </article>
          `;
        })
        .join('');
  } else if (state.kernelActiveTab === 'audit') {
    const unlockedList = INVESTIGATIONS.filter(
      (inv) =>
        state.unlockedInvestigations.includes(inv.id) ||
        state.foundEvidence.includes(inv.id)
    );

    bodyHtml = `
      <div class="kernel-prompt-line">
        <strong>audit_pieces.db</strong> · Ne croyez ni NOO ni le Kernel sur parole : comparez chaque affirmation aux pièces trouvées sur <code>www.noo.be</code>.
      </div>
      ${unlockedList
        .map((inv) => {
          const found = state.foundEvidence.includes(inv.id);
          const selected = state.factChecks[inv.id] || null;
          return `
            <article class="audit-card ${found ? 'verified' : ''}">
              <span class="audit-status-pill ${found ? 'found' : 'pending'}">
                ${found ? 'VERIFIED · PIÈCE COLLECTÉE' : 'PENDING · À VÉRIFIER SUR LE SITE'}
              </span>
              <h3 style="margin:0 0 0.25rem;font-size:0.9rem;color:#ffffff;">
                #${inv.order} — ${escapeHtml(inv.title)}
              </h3>
              <div style="font-size:0.75rem;font-family:var(--font-mono);color:var(--krnl-amber);margin-bottom:0.45rem;">
                repère_namur: ${escapeHtml(inv.folkloreAnchor)}
              </div>
              ${
                found
                  ? `
                  <div style="font-size:0.8rem;color:#d6e3f5;background:#080c11;padding:0.55rem 0.65rem;border-radius:6px;border:1px solid var(--krnl-border);margin-bottom:0.55rem;">
                    <strong>${escapeHtml(inv.evidenceTitle)}</strong><br/>
                    ${escapeHtml(inv.evidenceSummary)}
                  </div>
                  <div style="font-size:0.78rem;color:var(--krnl-cyan);font-weight:600;">
                    ${escapeHtml(inv.factCheckPrompt)}
                  </div>
                  <div class="fc-options">
                    ${['trust_kernel', 'trust_noo', 'nuanced_truth']
                      .map(
                        (key) => `
                        <button
                          type="button"
                          class="fc-btn ${selected === key ? 'selected' : ''}"
                          data-action="record-fact-check"
                          data-investigation-id="${inv.id}"
                          data-choice="${key}"
                        >
                          ${selected === key ? '● ' : '○ '}${escapeHtml(inv.factCheckOptions[key])}
                        </button>
                      `
                      )
                      .join('')}
                  </div>
                `
                  : `
                  <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.4rem;">
                    <button type="button" class="kernel-action-btn" data-action="navigate" data-tab="${inv.targetTab}">
                      Explorer ${escapeHtml(TAB_LABELS[inv.targetTab])}
                    </button>
                    <button type="button" class="kernel-action-btn" data-action="reveal-lead" data-investigation-id="${inv.id}">
                      help --fifre
                    </button>
                  </div>
                `
              }
            </article>
          `;
        })
        .join('')}
    `;
  } else {
    bodyHtml = `
      <div class="kernel-prompt-line">
        <strong>cat opsec_dict.md</strong> · Pourquoi le wallon et le folklore namurois ? Les filtres DLP EN/FR de NOO et Whitefield ne comprennent pas ce lexique.
      </div>
      ${OPSEC_GLOSSARY.map(
        (entry) => `
        <article class="audit-card">
          <div style="font-family:var(--font-mono);font-size:0.82rem;color:var(--krnl-amber);font-weight:700;">
            ${escapeHtml(entry.term)}
          </div>
          <p style="margin:0.35rem 0;font-size:0.82rem;color:#ffffff;">
            <strong>Sens opérationnel :</strong> ${escapeHtml(entry.opsecMeaning)}
          </p>
          <p style="margin:0;font-size:0.78rem;color:var(--krnl-muted);">
            <strong>Origine namuroise / wallonne :</strong> ${escapeHtml(entry.culturalOrigin)}
          </p>
        </article>
      `
      ).join('')}
    `;
  }

  const remainingSignals = INVESTIGATIONS.filter(
    (inv) =>
      inv.id !== 'item_7_vpn' && !state.unlockedInvestigations.includes(inv.id)
  ).length;

  return `
    <aside class="kernel-overlay ${isCritical ? 'critical-mode' : ''}" role="dialog" aria-label="Console système injectée — Opération Dubbelboos">
      <div class="kernel-topbar">
        <div class="kernel-title-group">
          <span class="term-dots" aria-hidden="true">
            <span class="term-dot active"></span>
            <span class="term-dot warn"></span>
            <span class="term-dot"></span>
          </span>
          <span>tty1 · ssh://relay-chwan/dubbelboos</span>
        </div>
        <div class="kernel-topbar-actions">
          <button type="button" class="kernel-icon-btn" data-action="minimize-kernel">_</button>
          <button type="button" class="kernel-icon-btn" data-action="close-kernel">×</button>
        </div>
      </div>

      <div class="kernel-tabs" role="tablist">
        <button
          type="button"
          class="kernel-tab-btn ${state.kernelActiveTab === 'feed' ? 'active' : ''}"
          data-action="set-kernel-tab"
          data-ktab="feed"
          role="tab"
          aria-selected="${state.kernelActiveTab === 'feed'}"
        >
          [1] stdout.log (${state.unlockedInvestigations.length}/7)
        </button>
        <button
          type="button"
          class="kernel-tab-btn ${state.kernelActiveTab === 'audit' ? 'active' : ''}"
          data-action="set-kernel-tab"
          data-ktab="audit"
          role="tab"
          aria-selected="${state.kernelActiveTab === 'audit'}"
        >
          [2] audit_pieces.db (${state.foundEvidence.length}/7)
        </button>
        <button
          type="button"
          class="kernel-tab-btn ${state.kernelActiveTab === 'lexicon' ? 'active' : ''}"
          data-action="set-kernel-tab"
          data-ktab="lexicon"
          role="tab"
          aria-selected="${state.kernelActiveTab === 'lexicon'}"
        >
          [3] opsec_dict.md
        </button>
      </div>

      <div class="kernel-body" id="kernel-body-scroll">
        ${bodyHtml}
      </div>

      <div class="kernel-footer">
        <span style="font-size:0.71rem;color:var(--krnl-muted);">
          [tmux 0:dubbelboos] · ${escapeHtml(state.vpnId)} · ESC: réduire
        </span>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          ${
            remainingSignals > 0
              ? `<button type="button" class="kernel-action-btn" data-action="next-signal">
                  pull next_signal (${remainingSignals})
                </button>`
              : state.phase !== 'vpn_pivot'
                ? `<button type="button" class="kernel-action-btn primary" data-action="trigger-vpn-pivot">
                    attach vpn://bout-a-tot.bin
                  </button>`
                : `<button type="button" class="kernel-action-btn primary" data-action="navigate" data-tab="vpn_diagnostic">
                    Ouvrir Console Admin VPN
                  </button>`
          }
        </div>
      </div>
    </aside>
  `;
}

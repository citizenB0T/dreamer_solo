import { CALIBRATION_QUESTIONS } from '../data/siteContent.js';
import { escapeHtml } from '../utils/dom.js';

export function renderNoobiSidebar(state) {
  const messagesHtml = state.noobiMessages
    .map(
      (msg) => `
      <div class="noobi-bubble ${msg.sender}">
        ${msg.tag ? `<div class="noobi-msg-tag">${escapeHtml(msg.tag)}</div>` : ''}
        <div>${escapeHtml(msg.text)}</div>
      </div>
    `
    )
    .join('');

  let controlsHtml = '';

  if (state.calibrationStep < 3) {
    const q = CALIBRATION_QUESTIONS[state.calibrationStep];
    const buttonsHtml = q.options
      .map(
        (opt) => `
        <button
          type="button"
          class="noobi-choice-btn"
          data-action="answer-calibration"
          data-answer="${escapeHtml(opt)}"
        >
          ${escapeHtml(opt)}
        </button>
      `
      )
      .join('');

    const customInputHtml = q.allowCustomInput
      ? `
        <form class="noobi-custom-form" data-action="calibration-custom-form">
          <input
            type="text"
            name="customMemory"
            class="noobi-custom-input"
            placeholder="Ou écrivez une expression / souvenir local..."
            maxlength="120"
            aria-label="Partager une expression ou un souvenir local"
          />
          <button type="submit" class="btn-noo" style="padding:0.45rem 0.75rem;font-size:0.82rem;">
            Envoyer
          </button>
        </form>
      `
      : '';

    controlsHtml = `
      <div style="font-size:0.76rem;color:var(--noo-text-muted);font-weight:600;">
        Calibrage citoyen · Étape ${state.calibrationStep + 1} sur 3
      </div>
      ${buttonsHtml}
      ${customInputHtml}
    `;
  } else if (state.phase === 'vpn_pivot') {
    controlsHtml = `
      <div class="noobi-purge-box">
        <p>
          <strong>Protocole de sécurité NOO :</strong> une charge utile suspecte cible CODEX-0 via votre tunnel VPN.
        </p>
        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          <button
            type="button"
            class="btn-noo"
            data-action="choose-ending"
            data-ending="rally_noo"
            style="width:100%;"
          >
            Purger l’intrusion et fermer le port diagnostic
          </button>
          <button
            type="button"
            class="btn-noo-outline"
            data-action="navigate"
            data-tab="vpn_diagnostic"
            style="width:100%;font-size:0.82rem;"
          >
            Ouvrir Diagnostic Réseau avant de décider
          </button>
        </div>
      </div>
    `;
  } else {
    controlsHtml = `
      <div style="font-size:0.78rem;color:var(--noo-text-muted);font-weight:600;">
        Questions rapides à noobi :
      </div>
      <button
        type="button"
        class="noobi-choice-btn"
        data-action="ask-noobi"
        data-prompt="Qui est ce « Kernel » qui s’affiche sur mon écran ?"
        data-response="Il s'agit d'un petit groupe de militants radicaux qui multiplie les rumeurs spectaculaires contre l'innovation européenne. Je vous invite à garder la tête froide et à privilégier nos sources officielles."
      >
        Qui est ce « Kernel » ?
      </button>
      <button
        type="button"
        class="noobi-choice-btn"
        data-action="ask-noobi"
        data-prompt="Pourquoi collectez-vous des expressions locales et familiales ?"
        data-response="Les grands modèles américains ignorent la Wallonie et Namur ! En intégrant des tournures familiales et régionales, noobi comprend mieux la réalité culturelle des francophones."
      >
        Pourquoi les expressions locales ?
      </button>
    `;
  }

  return `
    <aside class="noobi-sidebar" aria-label="Assistant conversationnel noobi">
      <div class="noobi-header">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <div class="noobi-avatar" aria-hidden="true">n∞</div>
          <div>
            <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;line-height:1.1;">
              noobi
            </div>
            <div style="font-size:0.74rem;opacity:0.9;">
              Assistant citoyen · www.noo.be
            </div>
          </div>
        </div>
        <span style="font-size:0.72rem;background:rgba(255,255,255,0.2);padding:0.2rem 0.55rem;border-radius:999px;">
          En ligne
        </span>
      </div>

      <div class="noobi-messages" id="noobi-messages-scroll" aria-live="polite">
        ${messagesHtml}
      </div>

      <div class="noobi-controls">
        ${controlsHtml}
      </div>
    </aside>
  `;
}

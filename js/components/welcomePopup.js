import { escapeHtml } from '../utils/dom.js';
import { renderNooLogoSvg } from './brandVisuals.js';

export function renderWelcomePopup(state) {
  const stage = state.welcomePopupStage;
  if (
    !stage ||
    stage === 'idle' ||
    stage === 'done' ||
    state.phase === 'epilogue'
  ) {
    return '';
  }

  if (stage === 'corporate') {
    return `
      <div class="welcome-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title">
        <div class="welcome-modal stage-corporate">
          <div class="welcome-head">
            <div style="display:flex;align-items:center;gap:0.65rem;">
              ${renderNooLogoSvg({ color: '#262457', height: 22 })}
              <span class="welcome-head-sub">Consultation Citoyenne · Décembre 2026</span>
            </div>
            <button
              type="button"
              class="welcome-close-btn"
              data-action="close-welcome-popup"
              aria-label="Fermer la fenêtre d'accueil"
              title="Fermer"
            >
              ×
            </button>
          </div>

          <div class="welcome-body">
            <h2 id="welcome-popup-title" class="welcome-title">
              Bienvenue sur le portail bêta-test citoyen de NOO
            </h2>
            <p class="welcome-copy">
              Votre tunnel de pré-production (<code>${escapeHtml(state.vpnId)}</code>) est établi.
              Prenez quelques instants pour découvrir nos programmes <strong>ARGUS</strong>,
              <strong>MNEMOSYNE</strong> et <strong>CHIMERA</strong>, et calibrer votre assistant
              <strong>noobi</strong> dans le panneau de droite.
            </p>
            <div class="welcome-actions">
              <button type="button" class="btn-noo" data-action="close-welcome-popup">
                Explorer www.noo.be
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (stage === 'deface_1') {
    return `
      <div class="welcome-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title">
        <div class="welcome-modal stage-deface_1">
          <div class="welcome-head defaced-head-partial">
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
              ${renderNooLogoSvg({ color: '#e2e8f0', height: 20 })}
              <span class="welcome-mono-tag">WARN :: DOM_HOOK · relay-chwan [1/3]</span>
            </div>
            <button
              type="button"
              class="welcome-close-btn dark"
              data-action="close-welcome-popup"
              aria-label="Fermer la fenêtre"
              title="Fermer"
            >
              ×
            </button>
          </div>

          <div class="welcome-body">
            <h2 id="welcome-popup-title" class="welcome-title">
              <span class="strike-corp">Bienvenue sur le portail citoyen</span>
              <span class="inject-inline">Attends. Ne ferme pas cet onglet.</span>
            </h2>
            <p class="welcome-copy">
              <span class="strike-corp">Prenez quelques instants pour découvrir nos programmes européens…</span>
            </p>
            <div class="welcome-inject-block">
              <div class="inject-sender fifre">[fifre@relay-chwan]$</div>
              <p style="margin:0.25rem 0 0;">
                Tu es authentifié sur le réseau interne de pré-production de NOO (<code>vpn-noo-internal</code>).
                Ce qu’ils affichent sur cette vitrine lavande ne correspond pas à ce qu’ils font en coulisses à Namur.
              </p>
            </div>
            <div class="welcome-actions">
              <button type="button" class="btn-noo-outline" data-action="close-welcome-popup">
                Fermer cette alerte
              </button>
              <button type="button" class="welcome-term-btn" data-action="accept-popup-terminal">
                Ouvrir le terminal (tty1) →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (stage === 'deface_2') {
    return `
      <div class="welcome-backdrop dark-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title">
        <div class="welcome-modal stage-deface_2">
          <div class="welcome-head defaced-head-dark">
            <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
              <span class="term-dots" aria-hidden="true">
                <span class="term-dot active"></span>
                <span class="term-dot warn"></span>
              </span>
              <span class="welcome-mono-tag amber">tty1 · ssh://relay-chwan/dubbelboos [2/3]</span>
            </div>
            <button
              type="button"
              class="welcome-close-btn dark"
              data-action="close-welcome-popup"
              aria-label="Fermer la fenêtre"
              title="Fermer"
            >
              ×
            </button>
          </div>

          <div class="welcome-body dark-body">
            <div class="welcome-corrupted-crumb">
              <span class="strike-corp">www.noo.be / consultation-citoyenne</span> → <code>OVERRIDE :: ${escapeHtml(state.vpnId)}</code>
            </div>
            <h2 id="welcome-popup-title" class="welcome-title dark-title">
              Session VPN interceptée — Archives namuroises menacées
            </h2>
            <div class="welcome-inject-block guetteur">
              <div class="inject-sender guetteur">[guetteur@vault-bateliers]$</div>
              <p style="margin:0.25rem 0 0;">
                On ne bloque pas ta fenêtre par hasard. En octobre 2026, NOO a racheté et massicoté les
                <strong>42 cahiers du Fonds Delbrouck</strong> après numérisation pour s’en assurer le monopole privé.
              </p>
            </div>
            <div class="welcome-inject-block sapeur">
              <div class="inject-sender sapeur">[sapeur@node-chinel]$</div>
              <p style="margin:0.25rem 0 0;">
                Reclique sur la croix si tu veux faire semblant de ne rien voir — ou va vérifier la note n° 4 de
                <strong>Gouvernance</strong> et les métadonnées <strong>CHIMERA</strong>.
              </p>
            </div>
            <div class="welcome-actions">
              <button type="button" class="kernel-icon-btn" data-action="close-welcome-popup" style="padding:0.48rem 0.85rem;">
                Ignorer (×)
              </button>
              <button type="button" class="welcome-term-btn" data-action="accept-popup-terminal">
                Inspecter dans le terminal (tty1) →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // stage === 'deface_3' : 100% console admin dark mode, dernière réapparition avant fermeture réelle
  return `
    <div class="welcome-backdrop dark-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title">
      <div class="welcome-modal stage-deface_3">
        <div class="welcome-head defaced-head-dark">
          <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
            <span class="term-dots" aria-hidden="true">
              <span class="term-dot active"></span>
              <span class="term-dot warn"></span>
              <span class="term-dot"></span>
            </span>
            <span class="welcome-mono-tag green">ROOT_OVERLAY :: OPÉRATION DUBBELBOOS [3/3]</span>
          </div>
          <button
            type="button"
            class="welcome-close-btn dark"
            data-action="close-welcome-popup"
            aria-label="Fermer définitivement la fenêtre"
            title="Fermer définitivement"
          >
            ×
          </button>
        </div>

        <div class="welcome-body dark-body">
          <div class="kernel-prompt-line" style="margin-bottom:0.85rem;">
            <strong>kernel@relay-chwan</strong>:<code>~/dubbelboos</code>$ attach --session ${escapeHtml(state.vpnId)} --unlock-inspector
          </div>
          <h2 id="welcome-popup-title" class="welcome-title dark-title">
            Promis, c’est la dernière fois qu’on retient cette croix.
          </h2>
          <p class="welcome-copy dark-copy">
            <strong>Ne nous crois pas sur parole non plus :</strong> Sapeur exagère pour choquer, NOO maquille pour rassurer.
            Vérifie chaque pièce par toi-même dans <code>www.noo.be</code> (Gouvernance, Technologies/CHIMERA, Presse, CGU).
          </p>
          <p class="welcome-copy dark-copy" style="color:var(--krnl-green);font-family:var(--font-mono);font-size:0.8rem;">
            ✓ Inspecteur de métadonnées CHIMERA déverrouillé<br/>
            ✓ Bandeau console admin attaché en haut de la page<br/>
            ✓ Terminal tty1 &amp; carnet audit_pieces.db prêts
          </p>
          <div class="welcome-actions">
            <button type="button" class="kernel-icon-btn" data-action="close-welcome-popup" style="padding:0.5rem 0.9rem;">
              Fermer et rester sur www.noo.be
            </button>
            <button type="button" class="welcome-term-btn" data-action="accept-popup-terminal">
              Ouvrir le terminal Kernel (tty1) →
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

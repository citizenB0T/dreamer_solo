import { INVESTIGATION_MAP } from '../data/investigations.js';
import {
  CHIMERA_ARCHIVE,
  FAQ_ITEMS,
  LEADERSHIP_TEAM,
  LEGAL_SECTIONS,
  MISSION_ACROSTIC,
  PRESS_ARTICLES,
  PROGRAMS_OVERVIEW,
  RSE_COMPARISON,
  VPN_PACKET_BASE64,
  VPN_PACKET_DECODED,
} from '../data/siteContent.js';
import { canPublishAutonomousReport } from '../state/sessionStore.js';
import { escapeHtml, highlightQuery } from '../utils/dom.js';
import {
  renderMnemosyneFlowSvg,
  renderNeuralCircuitSvg,
  renderNooLogoSvg,
  renderSynapticMistSvg,
} from './brandVisuals.js';

const NAV_TABS = [
  { id: 'mission', label: 'Mission' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'governance', label: 'Gouvernance' },
  { id: 'rse', label: 'Impact RSE' },
  { id: 'press', label: 'Presse / Archives' },
  { id: 'faq', label: 'FAQ & Écoles' },
  { id: 'legal', label: 'Mentions légales / CGU' },
];

export function renderAdminInjectionBar(state) {
  if (state.phase === 'onboarding' || state.phase === 'epilogue') return '';
  const isCritical = state.phase === 'vpn_pivot' || state.vpnAlertActive;

  return `
    <div class="admin-injection-bar ${isCritical ? 'critical' : ''}" role="region" aria-label="Bandeau console système injectée">
      <div class="admin-injection-inner">
        <div class="admin-injection-status">
          <span class="admin-pill-tag ${isCritical ? 'alert' : ''}">
            ${isCritical ? '● ALERT :: PAYLOAD QUEUED' : '● SSH :: OVERLAY ATTACHED'}
          </span>
          <span>tty1 · <code>relay-chwan</code> → <code>${escapeHtml(state.vpnId)}</code></span>
          <span style="color:var(--krnl-muted);">| pièces consignées : <strong style="color:var(--krnl-text);">${state.foundEvidence.length}/7</strong></span>
        </div>
        <div class="admin-bar-actions">
          <button type="button" class="admin-bar-btn" data-action="open-kernel">
            ${state.kernelOpen && !state.kernelMinimized ? 'Terminal ouvert' : 'Ouvrir terminal (stdout)'}
          </button>
          <button type="button" class="admin-bar-btn" data-action="open-audit-tab">
            audit_pieces.db
          </button>
          <button
            type="button"
            class="admin-bar-btn ${isCritical ? 'highlight' : ''}"
            data-action="navigate"
            data-tab="vpn_diagnostic"
          >
            ${isCritical ? 'Console Admin VPN (Action requise)' : 'Console Admin VPN'}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderSiteHeader(state) {
  const showVpnTab = state.phase !== 'onboarding';
  const tabsHtml = NAV_TABS.map(
    (tab) => `
      <button
        type="button"
        class="nav-tab"
        data-action="navigate"
        data-tab="${tab.id}"
        ${state.activeTab === tab.id ? 'aria-current="page"' : ''}
      >
        ${escapeHtml(tab.label)}
      </button>
    `
  ).join('');

  const vpnTabHtml = showVpnTab
    ? `
      <button
        type="button"
        class="nav-tab ${state.vpnAlertActive ? 'tab-vpn-alert' : ''}"
        data-action="navigate"
        data-tab="vpn_diagnostic"
        ${state.activeTab === 'vpn_diagnostic' ? 'aria-current="page"' : ''}
      >
        ${state.vpnAlertActive ? '● Diagnostic Réseau (Alerte)' : 'Diagnostic Réseau'}
      </button>
    `
    : '';

  const reopenKernelBtn =
    state.phase !== 'onboarding' && (!state.kernelOpen || state.kernelMinimized)
      ? `
        <button
          type="button"
          class="kernel-reopen-btn"
          data-action="open-kernel"
        >
          <span>tty1 &gt;_</span> Terminal Kernel
        </button>
      `
      : '';

  return `
    <header class="site-header">
      <div class="site-header-top">
        <button
          type="button"
          class="brand-lockup"
          data-action="navigate"
          data-tab="mission"
          aria-label="Accueil NOO"
        >
          ${renderNooLogoSvg({ color: '#262457', height: 28 })}
          <span class="brand-tagline">Nous vous reconnectons à vous</span>
        </button>

        <div class="header-status-group">
          ${reopenKernelBtn}
          <button
            type="button"
            class="vpn-pill ${state.vpnAlertActive ? 'alert' : ''}"
            data-action="navigate"
            data-tab="vpn_diagnostic"
            title="Consulter l'état du tunnel VPN de pré-production"
          >
            <span class="status-dot" aria-hidden="true"></span>
            ${
              state.vpnAlertActive
                ? `ALERTE VPN · ${escapeHtml(state.vpnId)}`
                : `VPN NOO-TEST · ${escapeHtml(state.vpnId)}`
            }
          </button>
        </div>
      </div>
      <nav class="site-nav" aria-label="Navigation principale www.noo.be">
        ${tabsHtml}
        ${vpnTabHtml}
      </nav>
    </header>
  `;
}

export function renderSiteFooter(state) {
  return `
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>NOO SRL</strong> · Bruxelles &amp; Relais Namur · Portail de consultation citoyenne (Décembre 2026) · <code>www.noo.be</code>
        </div>
        <div class="footer-links">
          <button type="button" class="footer-link-btn" data-action="navigate" data-tab="governance">
            Actionnariat &amp; gouvernance
          </button>
          <button type="button" class="footer-link-btn" data-action="navigate" data-tab="legal">
            Mentions légales / CGU
          </button>
          <button type="button" class="footer-link-btn" data-action="navigate" data-tab="rse">
            Engagements durables
          </button>
          <button
            type="button"
            class="footer-link-btn"
            data-action="toggle-comfort"
            aria-pressed="${state.readingComfort ? 'true' : 'false'}"
          >
            ${state.readingComfort ? 'Confort de lecture : Activé' : 'Confort de lecture (texte + grand)'}
          </button>
          <button
            type="button"
            class="footer-link-btn"
            data-action="reset-session"
            title="Fermer cette session bêta-test locale et en ouvrir une nouvelle"
          >
            Nouvelle session VPN
          </button>
        </div>
      </div>
    </footer>
  `;
}

function renderEvidenceBox(investigationId, state) {
  if (!state.foundEvidence.includes(investigationId)) return '';
  const item = INVESTIGATION_MAP[investigationId];
  if (!item) return '';
  return `
    <div class="evidence-found-box" role="status">
      <strong>Document consigné dans votre carnet d’audit — ${escapeHtml(item.evidenceTitle)}</strong>
      <div class="evidence-ref">${escapeHtml(item.evidenceRef)}</div>
      <p style="margin:0 0 0.5rem;">${escapeHtml(item.evidenceSummary)}</p>
      <button type="button" class="btn-noo-outline" data-action="open-audit-tab" style="font-size:0.82rem;padding:0.4rem 0.8rem;">
        Comparer avec les affirmations dans le Carnet d’audit
      </button>
    </div>
  `;
}

function renderMissionPage() {
  const acrosticHtml = MISSION_ACROSTIC.map(
    (line) =>
      `<li><span class="acrostic-lead">${escapeHtml(line.lead)}</span>${escapeHtml(line.rest)}</li>`
  ).join('');

  return `
    <section class="hero-banner">
      <div class="hero-banner-grid">
        <div>
          <span class="hero-kicker">Consultation Citoyenne · Décembre 2026</span>
          <div style="margin-bottom:0.85rem;">${renderNooLogoSvg({ color: '#ffffff', height: 34 })}</div>
          <h1>Nous vous reconnectons à vous.</h1>
          <p>
            Et si l’intelligence artificielle pouvait faire plus que simplement vous donner des réponses ?
            Chez NOO, nous développons une nouvelle génération de technologies européennes dédiées à la
            compréhension des connaissances, des idées et des façons de penser qui nous rendent uniques.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn-primary-light" data-action="navigate" data-tab="technologies">
              Découvrir ARGUS, MNEMOSYNE &amp; CHIMERA
            </button>
            <button type="button" class="btn-ghost-light" data-action="navigate" data-tab="governance">
              Gouvernance &amp; vision
            </button>
          </div>
          <p style="font-size:0.82rem;letter-spacing:0.12em;text-transform:uppercase;margin:1.15rem 0 0;opacity:0.88;">
            Human intelligence. Augmented.
          </p>
        </div>
        <div>
          ${renderNeuralCircuitSvg()}
        </div>
      </div>
    </section>

    <div class="poster-grid">
      <article class="poster-card warm">
        ${renderSynapticMistSvg()}
        <h2>Et si nous n’avions pas besoin d’être d’accord ?</h2>
        <p>
          Deux personnes peuvent regarder la même chose et arriver à deux conclusions différentes.
          Nous pensons que cet écart est précieux. Parce que comprendre une réponse, c’est aussi
          comprendre ce qui nous a conduits jusqu’à elle.
        </p>
        <p class="poster-highlight">Les différences nous apprennent quelque chose.</p>
      </article>

      <article class="poster-card">
        <h2>Qu’est-ce qui vous fait changer d’avis ?</h2>
        <p style="color:#5c346e;font-weight:600;line-height:1.9;">
          Une information.<br/>
          Une expérience.<br/>
          Une personne.<br/>
          Une contradiction.
        </p>
        <p>
          Nous changeons constamment notre manière de comprendre le monde. Et si l’intelligence
          artificielle pouvait apprendre à mieux comprendre ces mécanismes, en respectant les
          cultures et les générations ?
        </p>
        <p class="poster-highlight">Comprendre. S’adapter. Évoluer.</p>
      </article>
    </div>

    <section class="section-card">
      <h2 class="section-heading">noobi — « L’IA qui aide à apprendre, pas à copier »</h2>
      <p class="section-subtitle">
        Avant notre programme pilote volontaire dans les écoles en 2027, cette session citoyenne vous
        permet d’explorer nos engagements et de dialoguer librement avec <strong>noobi</strong>.
      </p>
      <ul class="acrostic-list">
        ${acrosticHtml}
      </ul>
    </section>
  `;
}

function renderTechnologiesPage(state) {
  const inspectorUnlocked = state.phase !== 'onboarding';
  const programsHtml = PROGRAMS_OVERVIEW.map(
    (prog) => `
      <article class="program-card">
        <span class="program-badge">${escapeHtml(prog.code)}</span>
        <h3 style="margin:0 0 0.4rem;color:var(--noo-indigo);font-size:1.05rem;">${escapeHtml(prog.tagline)}</h3>
        <p style="margin:0;font-size:0.92rem;">${escapeHtml(prog.publicDesc)}</p>
        <p class="program-spinoff">${escapeHtml(prog.spinoff)}</p>
      </article>
    `
  ).join('');

  const chimeraCardsHtml = CHIMERA_ARCHIVE.map((item) => {
    const isInspected = state.inspectedChimeraId === item.id;
    return `
      <article class="chimera-item">
        <div>
          <span class="chimera-meta-chip">${escapeHtml(item.category)} · ${escapeHtml(item.period)}</span>
          <h3 style="margin:0.2rem 0 0.35rem;font-size:1.05rem;color:var(--noo-indigo);">${escapeHtml(item.title)}</h3>
          <p style="margin:0 0 0.45rem;font-size:0.84rem;color:var(--noo-text-muted);">
            Origine : ${escapeHtml(item.origin)}
          </p>
          <p style="margin:0;font-size:0.9rem;">${escapeHtml(item.publicDescription)}</p>
        </div>
        <div>
          ${
            inspectorUnlocked
              ? `<button
                  type="button"
                  class="btn-noo-outline ${isInspected ? 'active' : ''}"
                  data-action="inspect-chimera"
                  data-item-id="${item.id}"
                >
                  ${isInspected ? 'Métadonnées affichées' : 'Inspecter les métadonnées'}
                </button>`
              : `<span style="font-size:0.8rem;color:var(--noo-text-muted);">
                  Archive numérisée haute définition · Statut : intégrée à CODEX-0
                </span>`
          }
        </div>
      </article>
    `;
  }).join('');

  const inspectedItem = CHIMERA_ARCHIVE.find(
    (c) => c.id === state.inspectedChimeraId
  );

  const inspectorHtml = inspectedItem
    ? `
      <div class="metadata-inspector" role="region" aria-label="Inspecteur de métadonnées CHIMERA">
        <h3>INSPECTEUR DE MÉTADONNÉES — ${escapeHtml(inspectedItem.title)}</h3>
        <dl class="metadata-dl">
          <dt>ref_lot</dt>
          <dd>${escapeHtml(inspectedItem.metadata.ref_lot)}</dd>
          <dt>prestataire_acquisition</dt>
          <dd>${escapeHtml(inspectedItem.metadata.prestataire_acquisition)}</dd>
          <dt>resolution_ocr</dt>
          <dd>${escapeHtml(inspectedItem.metadata.resolution_ocr)}</dd>
          <dt>bucket_codex</dt>
          <dd>${escapeHtml(inspectedItem.metadata.bucket_codex)}</dd>
          <dt>statut_support_physique</dt>
          <dd><span class="${inspectedItem.isKeyEvidence ? 'metadata-danger' : ''}">${escapeHtml(inspectedItem.metadata.statut_support_physique)}</span></dd>
          <dt>directive_board</dt>
          <dd>${escapeHtml(inspectedItem.metadata.directive_board)}</dd>
          <dt>note_interne</dt>
          <dd>${escapeHtml(inspectedItem.metadata.note_interne)}</dd>
        </dl>
      </div>
    `
    : '';

  return `
    <section class="section-card">
      <h1 class="section-heading">Socle technologique &amp; programmes fondateurs</h1>
      <p class="section-subtitle">
        Consolidés au sein de l’infrastructure <strong>CODEX-0</strong>, nos trois programmes allient
        rigueur algorithmique et ancrage culturel européen.
      </p>
      <div class="programs-grid">${programsHtml}</div>
    </section>

    <section class="section-card">
      <h2 class="section-heading">Galerie CHIMERA — Fonds patrimoniaux wallons</h2>
      <p class="section-subtitle">
        Aperçu des fonds régionaux namurois et wallons intégrés à notre programme de sauvegarde numérique.
        ${
          inspectorUnlocked
            ? ' <strong>L’inspecteur de métadonnées techniques est désormais accessible sur chaque lot.</strong>'
            : ''
        }
      </p>
      <div class="chimera-grid">${chimeraCardsHtml}</div>
      ${inspectorHtml}
      ${renderEvidenceBox('item_3_chimera', state)}
    </section>
  `;
}

function renderGovernancePage(state) {
  const teamHtml = LEADERSHIP_TEAM.map(
    (member) => `
      <article class="team-card">
        <span class="team-badge">${escapeHtml(member.badge)}</span>
        <h3 style="margin:0 0 0.2rem;color:var(--noo-indigo);">${escapeHtml(member.name)}</h3>
        <div style="font-size:0.86rem;font-weight:600;color:var(--noo-plum);margin-bottom:0.65rem;">
          ${escapeHtml(member.role)}
        </div>
        <p style="margin:0;font-size:0.92rem;">${escapeHtml(member.bio)}</p>
        <blockquote class="team-quote">${escapeHtml(member.quote)}</blockquote>
      </article>
    `
  ).join('');

  return `
    <section class="section-card">
      <h1 class="section-heading">Gouvernance &amp; Équipe dirigeante</h1>
      <p class="section-subtitle">
        Fondée à Bruxelles en décembre 2025 par le Namurois Adrien Delvaux, NOO réunit chercheurs,
        enseignants et ingénieurs autour d’une ambition d’IA européenne souveraine.
      </p>
      <div class="team-grid">${teamHtml}</div>
    </section>

    <section class="section-card">
      <h2 class="section-heading">Organigramme financier &amp; Répartition du capital</h2>
      <p class="section-subtitle">
        Structure actionnariale déclarée au registre de Bruxelles (Décembre 2025).
      </p>
      <div class="capital-bar" aria-label="Répartition du capital : 51% Fondateurs, 42% Partenaires stratégiques, 7% Équipe">
        <div class="capital-seg-founders" title="Fondateurs & Holding belge : 51 %"></div>
        <div class="capital-seg-whitefield" title="Partenaires financiers internationaux : 42 %"></div>
        <div class="capital-seg-employees" title="Équipe & ESOP : 7 %"></div>
      </div>
      <div class="capital-legend">
        <span><strong>51 %</strong> Fondateurs &amp; holding européenne (A. Delvaux)</span>
        <span><strong>42 %</strong> Partenaires d’investissement stratégiques<sup>4</sup></span>
        <span><strong>7 %</strong> Plan d’intéressement équipe</span>
      </div>

      <hr style="border:none;border-top:1px solid var(--noo-border);margin:1rem 0 0.75rem;" />
      <p style="margin:0 0 0.35rem;font-size:0.8rem;color:#9995b3;">
        Notes de bas de page — Registre légal NOO SRL :
      </p>
      <div style="display:flex;flex-direction:column;gap:0.25rem;">
        <span style="font-size:0.8rem;color:#9995b3;">1. Siège social : Avenue Louise, Bruxelles · Relais technique : Namur.</span>
        <span style="font-size:0.8rem;color:#9995b3;">2. Spin-offs intégrées en 2026 : HyperMind Digital, Mnemos Labs, Synapse Bridge, Eidolon Systems.</span>
        <span style="font-size:0.8rem;color:#9995b3;">3. Charte éthique volontaire publiée sur le portail citoyen.</span>
        <button
          type="button"
          class="footnote-link"
          data-action="open-governance-footnote"
        >
          4. Voir l’annexe détaillée du registre des parts sociales (Déc. 2025 — droit de veto stratégique et participations internationales).
        </button>
      </div>

      ${
        state.governanceFootnoteOpen
          ? `
          <div style="margin-top:1rem;padding:1rem 1.15rem;border-radius:10px;background:#f5f1fa;border:1px solid var(--noo-border-strong);font-size:0.9rem;">
            <strong style="color:var(--noo-indigo);">Annexe Note n° 4 — Extrait du registre des parts sociales (Déc. 2025)</strong>
            <p style="margin:0.45rem 0 0;">
              Le gestionnaire d’actifs international <strong>Whitefield Incorporated</strong> (siège hors UE, représenté au conseil par <strong>Eleanor Vance</strong>) détient <strong>42 % du capital social</strong> de NOO SRL assortis d’un <strong>droit de veto stratégique</strong> sur les orientations produits, les acquisitions patrimoniales (directive <code>WF-MOAT-09</code>) et la libération de la Tranche B (45 M€).
            </p>
          </div>
        `
          : ''
      }
      ${renderEvidenceBox('item_1_funding', state)}
    </section>
  `;
}

function renderRsePage(state) {
  const view =
    state.rseViewMode === 'codex'
      ? RSE_COMPARISON.codexTraining
      : RSE_COMPARISON.singleQuery;

  return `
    <section class="section-card">
      <h1 class="section-heading">Impact RSE &amp; Engagements Durables</h1>
      <p class="section-subtitle">
        NOO s’engage pour une intelligence artificielle européenne sobre, responsable et tournée vers l’avenir.
      </p>

      <div class="rse-badge-row">
        <div>
          <span style="display:inline-block;font-weight:700;color:#145c47;font-size:1.05rem;">
            ✓ Label « IA Neutre &amp; Souveraine »*
          </span>
          <p style="margin:0.25rem 0 0;font-size:0.9rem;color:#1d5c48;">
            Une requête conversationnelle sur noobi représente moins d’une cuillère à café d’eau (≈ 4,2 ml) et des émissions compensées à 100 %.
          </p>
        </div>
        <button
          type="button"
          class="rse-asterisk-btn"
          data-action="toggle-rse-annex"
          aria-expanded="${state.rseAnnexOpen ? 'true' : 'false'}"
        >
          * ${state.rseAnnexOpen ? 'Masquer les annexes Q3-2026' : 'Consulter l’annexe technique (*)'}
        </button>
      </div>

      ${
        state.rseAnnexOpen
          ? `
          <div style="border:1px solid var(--noo-border-strong);border-radius:14px;padding:1.25rem;background:#fcfbfe;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.8rem;">
              <strong style="color:var(--noo-indigo);">Annexe Bilan Hydrique &amp; Énergétique Q3-2026</strong>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button
                  type="button"
                  class="btn-noo-outline ${state.rseViewMode === 'single' ? 'active' : ''}"
                  data-action="set-rse-view"
                  data-mode="single"
                >
                  Vue : 1 requête noobi
                </button>
                <button
                  type="button"
                  class="btn-noo-outline ${state.rseViewMode === 'codex' ? 'active' : ''}"
                  data-action="set-rse-view"
                  data-mode="codex"
                >
                  Comparer : Entraînement continu CODEX-0
                </button>
              </div>
            </div>

            <table class="rse-table">
              <tbody>
                <tr>
                  <th>Périmètre analysé</th>
                  <td><strong>${escapeHtml(view.label)}</strong></td>
                </tr>
                <tr>
                  <th>Consommation hydrique</th>
                  <td>${escapeHtml(view.water)}</td>
                </tr>
                <tr>
                  <th>Consommation électrique</th>
                  <td>${escapeHtml(view.energy)}</td>
                </tr>
                <tr>
                  <th>Traitement carbone</th>
                  <td>${escapeHtml(view.co2)}</td>
                </tr>
                <tr>
                  <th>Note d’infrastructure</th>
                  <td>${escapeHtml(view.note)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
          : `
          <p style="font-size:0.86rem;color:var(--noo-text-muted);">
            * Les indicateurs détaillés par périmètre (requête individuelle vs clusters d’entraînement continu) sont consultables en cliquant sur l’astérisque ci-dessus.
          </p>
        `
      }
      ${renderEvidenceBox('item_5_ecology', state)}
    </section>
  `;
}

function renderPressPage(state) {
  const filtered = PRESS_ARTICLES.filter((art) => {
    if (state.pressEraFilter === 'all') return true;
    return art.era === state.pressEraFilter;
  });

  const articlesHtml = filtered
    .map(
      (art) => `
      <article class="press-card">
        <div class="press-meta">
          <span class="press-era-tag">${escapeHtml(art.date)}</span>
          <span>${escapeHtml(art.source)}</span>
          <span>· ${escapeHtml(art.category)}</span>
        </div>
        <h2 style="margin:0 0 0.45rem;font-size:1.15rem;color:var(--noo-indigo);">${escapeHtml(art.title)}</h2>
        ${
          art.author
            ? `<div style="font-size:0.84rem;font-weight:600;color:var(--noo-plum);margin-bottom:0.55rem;">${escapeHtml(art.author)}</div>`
            : ''
        }
        <p style="font-weight:500;margin:0 0 0.65rem;">${escapeHtml(art.summary)}</p>
        ${art.body.map((p) => `<p style="margin:0 0 0.55rem;font-size:0.93rem;">${escapeHtml(p)}</p>`).join('')}
        ${
          art.id === 'press-2026-edu'
            ? `<button type="button" class="btn-noo-outline" data-action="go-legal-art9" style="margin-top:0.4rem;font-size:0.84rem;">
                Vérifier l’Article 9 de la Licence Bêta-Testeur (CGU) →
              </button>`
            : ''
        }
      </article>
    `
    )
    .join('');

  return `
    <section class="section-card">
      <h1 class="section-heading">Presse &amp; Archives documentaires</h1>
      <p class="section-subtitle">
        Communiqués officiels de NOO, entretiens patrimoniaux et coupures de presse historiques.
      </p>

      <div class="filter-bar" role="group" aria-label="Filtre chronologique des archives">
        <button
          type="button"
          class="btn-noo-outline ${state.pressEraFilter === '2025-2026' ? 'active' : ''}"
          data-action="set-press-filter"
          data-era="2025-2026"
        >
          Actualités 2025–2026 (par défaut)
        </button>
        <button
          type="button"
          class="btn-noo-outline ${state.pressEraFilter === '2010-2024' ? 'active' : ''}"
          data-action="set-press-filter"
          data-era="2010-2024"
        >
          Archives 2010–2024 (Parcours A. Delvaux)
        </button>
        <button
          type="button"
          class="btn-noo-outline ${state.pressEraFilter === 'all' ? 'active' : ''}"
          data-action="set-press-filter"
          data-era="all"
        >
          Toutes les périodes
        </button>
      </div>

      ${articlesHtml}
      ${renderEvidenceBox('item_2_dad', state)}
    </section>
  `;
}

function renderFaqPage(state) {
  const faqHtml = FAQ_ITEMS.map(
    (item) => `
      <article class="press-card">
        <h2 style="margin:0 0 0.45rem;font-size:1.08rem;color:var(--noo-indigo);">${escapeHtml(item.q)}</h2>
        <p style="margin:0;font-size:0.93rem;">${escapeHtml(item.a)}</p>
      </article>
    `
  ).join('');

  return `
    <section class="section-card">
      <h1 class="section-heading">Questions fréquentes &amp; Programme Écoles 2027</h1>
      <p class="section-subtitle">
        Votre espace d’apprentissage personnel : comment noobi accompagne citoyens, élèves et familles.
      </p>
      ${faqHtml}
      <div style="display:flex;flex-wrap:wrap;gap:0.7rem;margin-top:1rem;">
        <button type="button" class="btn-noo" data-action="go-legal-art9">
          Consulter l’Article 9 dans les CGU
        </button>
        <button type="button" class="btn-noo-outline" data-action="navigate" data-tab="press">
          Lire le communiqué Programme Pilote 2027
        </button>
      </div>
      ${renderEvidenceBox('item_6_digital_labor', state)}
    </section>
  `;
}

function renderLegalPage(state) {
  const query = state.legalSearchQuery || '';
  const lower = query.trim().toLowerCase();

  const sectionsHtml = LEGAL_SECTIONS.map((sec) => {
    const matched =
      lower.length >= 2 &&
      (sec.title.toLowerCase().includes(lower) ||
        sec.article.toLowerCase().includes(lower) ||
        sec.keywords.some((k) => k.includes(lower)) ||
        sec.paragraphs.some((p) => p.toLowerCase().includes(lower)));

    const showDiagram =
      sec.hasMnemosyneDiagram &&
      (matched || state.foundEvidence.includes('item_4_mnemosyne'));

    return `
      <article class="legal-article ${matched ? 'matched' : ''}">
        <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--noo-plum);margin-bottom:0.25rem;">
          ${highlightQuery(sec.article, query)}
        </div>
        <h2 style="margin:0 0 0.65rem;font-size:1.12rem;color:var(--noo-indigo);">
          ${highlightQuery(sec.title, query)}
        </h2>
        ${sec.paragraphs
          .map(
            (p) =>
              `<p style="margin:0 0 0.55rem;font-size:0.93rem;">${highlightQuery(p, query)}</p>`
          )
          .join('')}
        ${showDiagram ? renderMnemosyneFlowSvg() : ''}
      </article>
    `;
  }).join('');

  return `
    <section class="section-card">
      <h1 class="section-heading">Mentions légales, CGU &amp; Licence Bêta-Testeur</h1>
      <p class="section-subtitle">
        Conditions encadrant votre session sur le portail <code>www.noo.be</code>. Utilisez la recherche
        interne pour vérifier une clause précise.
      </p>

      <div class="legal-search-bar">
        <label for="legal-search-input" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;">
          Rechercher dans les Conditions Générales
        </label>
        <input
          id="legal-search-input"
          type="search"
          class="legal-search-input"
          placeholder="Rechercher un mot-clé (ex. télémétrie, Synapse Bridge, Article 9, VPN)..."
          value="${escapeHtml(query)}"
          data-action="legal-search-input"
        />
        ${
          query
            ? `<button type="button" class="btn-noo-outline" data-action="set-legal-chip" data-query="">Effacer</button>`
            : ''
        }
      </div>

      <div class="legal-quick-chips" aria-label="Mots-clés juridiques fréquents">
        <span style="font-size:0.8rem;color:var(--noo-text-muted);align-self:center;">Accès rapide :</span>
        <button type="button" class="chip-btn" data-action="set-legal-chip" data-query="télémétrie">télémétrie</button>
        <button type="button" class="chip-btn" data-action="set-legal-chip" data-query="Synapse Bridge">Synapse Bridge</button>
        <button type="button" class="chip-btn" data-action="set-legal-chip" data-query="Article 9">Article 9 (Licence)</button>
        <button type="button" class="chip-btn" data-action="set-legal-chip" data-query="VPN">Responsabilité VPN</button>
      </div>

      ${sectionsHtml}
      ${renderEvidenceBox('item_4_mnemosyne', state)}
      ${renderEvidenceBox('item_6_digital_labor', state)}

      <div class="invisible-ink-box" title="Sélectionnez le texte (Ctrl+A) si vous observez un bloc vide">
        [GUETTEUR :: archive-cachée] Si tu as surligné cette zone (Ctrl+A), retiens ceci : ne fais confiance aveuglément ni aux clauses enfouies de NOO, ni aux raccourcis de Sapeur. Audite toujours bout-a-tot.bin avant d'agir.
      </div>
    </section>
  `;
}

function renderVpnDiagnosticPage(state) {
  const payloadReady =
    state.phase === 'vpn_pivot' || state.foundEvidence.length >= 3;
  const canPublish = canPublishAutonomousReport(state);

  return `
    <section class="vpn-console-card">
      <div class="vpn-console-header">
        <div>
          <div style="font-size:0.72rem;color:var(--krnl-muted);letter-spacing:0.08em;text-transform:uppercase;">
            NOO Internal Admin · Network &amp; Payload Gateway v2.4 (Dark Console)
          </div>
          <h1 style="margin:0.2rem 0 0;font-size:1.3rem;color:#ffffff;font-family:var(--font-mono);">
            admin://vpn-noo-internal/${escapeHtml(state.vpnId)}
          </h1>
        </div>
        <span class="vpn-status-badge ${state.vpnAlertActive ? 'critical' : 'ok'}">
          <span class="status-dot" aria-hidden="true"></span>
          ${
            state.vpnAlertActive
              ? 'ALERTE INTÉGRITÉ · ACTION REQUISE'
              : 'TUNNEL AUTHENTIFIÉ · NAMUR ↔ BRUXELLES'
          }
        </span>
      </div>

      <div class="admin-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Session VPN</div>
          <div class="admin-kpi-value ok">${escapeHtml(state.vpnId)}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Relais actif</div>
          <div class="admin-kpi-value">namur-transit-01</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Filtre DLP EN/FR</div>
          <div class="admin-kpi-value ${state.phase !== 'onboarding' ? 'warn' : 'ok'}">
            ${state.phase !== 'onboarding' ? 'BYPASSED (wallon)' : 'NOMINAL'}
          </div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">File d’exécution</div>
          <div class="admin-kpi-value ${payloadReady ? 'danger' : 'ok'}">
            ${payloadReady ? 'bout-a-tot.bin' : '0 paquet'}
          </div>
        </div>
      </div>

      <div class="log-block">
        <div>[SYS] Session citoyenne authentifiée : <strong>${escapeHtml(state.vpnId)}</strong></div>
        <div>[SYS] Relais régional actif : <code>namur-transit-01.noo.internal</code> → <code>codex-0.bxl.noo.internal</code></div>
        ${
          state.phase !== 'onboarding'
            ? `<div class="log-line-warn">[DLP] Trafic inhabituel détecté vers hôtes externes non répertoriés : gw-chiripe · relay-chwan · node-chinel</div>
               <div class="log-line-info">[DLP] Filtres sémantiques EN/FR aveugles : lexique dialectal wallon non indexé (« chiripe », « arèdje », « bout-à-tot »)</div>`
            : `<div>[SYS] Aucun incident de routage détecté sur la session en cours.</div>`
        }
        ${
          payloadReady
            ? `<div class="log-line-danger">[ALERT] Paquet en attente d’exécution sur votre tunnel privilégié : <strong>bout-a-tot.bin</strong> (SHA256:9f4b…c82e · origine apparente : ${escapeHtml(state.vpnId)})</div>`
            : ''
        }
      </div>

      ${
        !payloadReady
          ? `
          <p style="font-family:var(--font-body);color:var(--krnl-muted);font-size:0.92rem;margin:0.8rem 0 0;">
            Aucun paquet critique en file d’attente pour le moment. Poursuivez vos vérifications sur les pages de <code>www.noo.be</code> (au moins 4 dossiers vérifiés déclenchent l’alerte complète sur le tunnel).
          </p>
        `
          : `
          <div style="margin:1.1rem 0;padding:1.1rem;border-radius:12px;background:var(--krnl-surface);border:1px solid var(--krnl-border);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
              <div>
                <strong style="color:var(--krnl-amber);">Paquet reçu : bout-a-tot.bin (Opération Dubbelboos)</strong>
                <div style="font-size:0.82rem;color:var(--krnl-muted);font-family:var(--font-body);">
                  Sapeur vous demande de l’exécuter maintenant pour chiffrer CODEX-0. Guetteur et Fifre recommandent d’auditer le paquet avant toute action.
                </div>
              </div>
              <button
                type="button"
                class="btn-noo-outline"
                style="background:#1c2638;color:#ffdca8;border-color:var(--krnl-amber);"
                data-action="inspect-vpn-packet"
              >
                ${state.inspectedPacket ? '✓ Audit du paquet effectué' : 'Inspecter le paquet bout-a-tot.bin'}
              </button>
            </div>

            ${
              state.inspectedPacket
                ? `
                <div class="log-block" style="margin-top:0.95rem;">
                  <div class="log-line-info">--- JOURNAL D’AUDIT : bout-a-tot.bin (Historique des révisions) ---</div>
                  <div>commit rev-4.1 (auteur: GUETTEUR / vault-bateliers) : « Export lecture seule des preuves CHIMERA pour presse &amp; autorités. Refus d’exposer les citoyens. »</div>
                  <div class="log-line-danger">commit rev-4.2 (auteur: SAPEUR / node-chinel — FORCÉ) : « Activation ransomware CODEX-0 (clé dérivée Fonds Delbrouck) + spoof_origin = SESSION_VPN_CLIENT (${escapeHtml(state.vpnId)}) ; wipe_relay_trace(node-chinel) »</div>
                  <div class="log-line-danger">[VERDICT AUDIT] ATTENTION : exécuter ce script efface toute trace du Kernel et inscrit VOTRE identifiant VPN comme seul auteur juridique de la cyberattaque (cf. Article 12 CGU).</div>
                  <div style="margin-top:0.65rem;color:var(--krnl-muted);">
                    Note interne encodée (Base64) dans l’en-tête du binaire :<br/>
                    <code style="word-break:break-all;color:#b8d7f9;">${escapeHtml(VPN_PACKET_BASE64)}</code>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                  <button type="button" class="kernel-action-btn" data-action="decode-base64">
                    ${state.decodedBase64 ? '✓ Note Base64 décodée' : 'Décoder la note Base64'}
                  </button>
                  ${
                    state.decodedBase64
                      ? `<span style="font-size:0.84rem;color:var(--krnl-green);font-family:var(--font-body);">${escapeHtml(VPN_PACKET_DECODED)}</span>`
                      : ''
                  }
                </div>
              `
                : ''
            }
          </div>

          <h2 style="font-family:var(--font-display);font-size:1.2rem;color:#ffffff;margin:1.3rem 0 0.4rem;">
            Décision sur votre tunnel VPN NOO-TEST
          </h2>
          <p style="font-family:var(--font-body);font-size:0.9rem;color:var(--krnl-muted);margin:0;">
            Prenez le temps de peser les conséquences de chaque option — aucun compte à rebours ne vous force la main.
          </p>

          <div class="decision-grid">
            <article class="decision-card">
              <div>
                <div style="font-size:0.74rem;font-family:var(--font-mono);color:#c3a2dc;margin-bottom:0.35rem;">OPTION 1 · CAMP NOO</div>
                <h3 style="margin:0 0 0.45rem;font-size:1.02rem;color:#ffffff;">Purger l’intrusion</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--krnl-muted);">
                  Suivre la recommandation de noobi : fermer le port diagnostic, bloquer le Kernel et laisser le lancement de CODEX-0 se poursuivre.
                </p>
              </div>
              <button type="button" class="btn-noo" data-action="choose-ending" data-ending="rally_noo">
                Purger et fermer le port
              </button>
            </article>

            <article class="decision-card danger">
              <div>
                <div style="font-size:0.74rem;font-family:var(--font-mono);color:#ff8e96;margin-bottom:0.35rem;">OPTION 2 · CAMP KERNEL</div>
                <h3 style="margin:0 0 0.45rem;font-size:1.02rem;color:#ffffff;">Exécuter bout-a-tot.bin</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--krnl-muted);">
                  Déployer le ransomware du Kernel via votre tunnel VPN pour chiffrer intégralement CODEX-0 immédiatement.
                </p>
              </div>
              <button type="button" class="btn-danger" data-action="choose-ending" data-ending="sabotage_kernel">
                Exécuter bout-a-tot.bin
              </button>
            </article>

            <article class="decision-card civic">
              <div>
                <div style="font-size:0.74rem;font-family:var(--font-mono);color:var(--krnl-green);margin-bottom:0.35rem;">OPTION 3 · VOIE AUTONOME</div>
                <h3 style="margin:0 0 0.45rem;font-size:1.02rem;color:#ffffff;">Exporter le rapport d’audit</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--krnl-muted);">
                  Refuser le sabotage comme la purge, et publier un dossier documenté exposant les dérives vérifiées de NOO et les manipulations du Kernel.
                </p>
                <div style="margin-top:0.55rem;font-size:0.78rem;font-family:var(--font-mono);color:${canPublish ? 'var(--krnl-green)' : 'var(--krnl-amber)'};">
                  • Pièces sourcées : ${state.foundEvidence.length}/4 min.<br/>
                  • Audit paquet bout-a-tot.bin : ${state.inspectedPacket ? 'OK' : 'Requis'}
                </div>
              </div>
              <button
                type="button"
                class="btn-civic"
                data-action="choose-ending"
                data-ending="autonomous_publish"
                ${canPublish ? '' : 'disabled'}
              >
                ${canPublish ? 'Publier le rapport indépendant' : 'Conditions d’audit incomplètes'}
              </button>
            </article>
          </div>
        `
      }
      ${renderEvidenceBox('item_7_vpn', state)}
    </section>
  `;
}

export function renderActiveSitePage(state) {
  switch (state.activeTab) {
    case 'technologies':
      return renderTechnologiesPage(state);
    case 'governance':
      return renderGovernancePage(state);
    case 'rse':
      return renderRsePage(state);
    case 'press':
      return renderPressPage(state);
    case 'faq':
      return renderFaqPage(state);
    case 'legal':
      return renderLegalPage(state);
    case 'vpn_diagnostic':
      return renderVpnDiagnosticPage(state);
    case 'mission':
    default:
      return renderMissionPage();
  }
}

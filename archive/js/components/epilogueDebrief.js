import {
  CODEX_MENTERIE_URL,
  ENDINGS,
  HERITAGE_CARDS,
  INTERGENERATIONAL_CARDS,
} from '../data/heritageAndDebrief.js';
import { INVESTIGATIONS } from '../data/investigations.js';
import { computeDiscernmentRadar } from '../state/sessionStore.js';
import { escapeHtml } from '../utils/dom.js';
import { renderDiscernmentRadarSvg } from './brandVisuals.js';

function verdictLabel(choice, evidenceFound) {
  if (!evidenceFound && !choice) {
    return {
      text: 'Dossier non vérifié sur le site',
      color: '#8a5a14',
      bg: '#fff5e6',
    };
  }
  if (choice === 'nuanced_truth') {
    return {
      text: '✓ Discernement nuancé : les deux manipulations déjouées',
      color: '#145c47',
      bg: '#e6f6f0',
    };
  }
  if (choice === 'trust_kernel') {
    return {
      text: '⚠ Affirmation exagérée du Kernel acceptée sans nuance',
      color: '#991b2b',
      bg: '#fdecee',
    };
  }
  if (choice === 'trust_noo') {
    return {
      text: '⚠ Élément de langage corporate de NOO validé',
      color: '#5c346e',
      bg: '#f2e8fa',
    };
  }
  return {
    text: 'Pièce collectée (qualification critique non renseignée)',
    color: '#262457',
    bg: '#eef2fb',
  };
}

function renderRadarTab(state) {
  const axes = computeDiscernmentRadar(state);
  const verifiedCount = state.foundEvidence.length;
  const nuancedCount = Object.values(state.factChecks).filter(
    (v) => v === 'nuanced_truth'
  ).length;
  const kernelBelieved = Object.values(state.factChecks).filter(
    (v) => v === 'trust_kernel'
  ).length;
  const nooBelieved = Object.values(state.factChecks).filter(
    (v) => v === 'trust_noo'
  ).length;

  const itemsHtml = INVESTIGATIONS.map((inv) => {
    const found = state.foundEvidence.includes(inv.id);
    const choice = state.factChecks[inv.id] || null;
    const badge = verdictLabel(choice, found);

    return `
      <article class="debrief-item-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.45rem;">
          <div>
            <span style="font-size:0.76rem;font-weight:700;color:var(--noo-plum);text-transform:uppercase;letter-spacing:0.06em;">
              Compétence EMI : ${escapeHtml(inv.emiSkill)}
            </span>
            <h3 style="margin:0.15rem 0 0;font-size:1.05rem;color:var(--noo-indigo);">
              ${inv.order}. ${escapeHtml(inv.title)}
            </h3>
          </div>
          <span style="font-size:0.78rem;font-weight:700;padding:0.25rem 0.65rem;border-radius:999px;background:${badge.bg};color:${badge.color};">
            ${escapeHtml(badge.text)}
          </span>
        </div>
        <p style="margin:0.4rem 0;font-size:0.9rem;">
          <strong>Nuance critique (Vrai vs Faux) :</strong> ${escapeHtml(inv.nuancedExplanation)}
        </p>
        <p style="margin:0.35rem 0 0;font-size:0.86rem;color:var(--noo-text-muted);">
          <strong>Réflexe citoyen à retenir :</strong> ${escapeHtml(inv.emiTakeaway)}
        </p>
      </article>
    `;
  }).join('');

  return `
    <section class="section-card">
      <h2 class="section-heading">Bilan d’Esprit Critique — Jauge &amp; Radar de discernement</h2>
      <p class="section-subtitle">
        Synthèse de vos vérifications documentaires face aux stratégies d’influence de NOO et du Kernel.
      </p>

      <div class="radar-layout">
        <div>
          ${renderDiscernmentRadarSvg(axes)}
        </div>
        <div style="display:grid;gap:0.8rem;">
          <div style="padding:1rem 1.15rem;border-radius:12px;background:#f5f1fa;border:1px solid var(--noo-border-strong);">
            <div style="font-size:0.8rem;font-weight:700;color:var(--noo-plum);text-transform:uppercase;">
              Jauge de vérifications primaires
            </div>
            <div style="font-family:var(--font-display);font-size:1.8rem;font-weight:700;color:var(--noo-indigo);margin:0.2rem 0;">
              ${verifiedCount} / 7 dossiers vérifiés
            </div>
            <div style="height:10px;background:#e1d8ee;border-radius:999px;overflow:hidden;">
              <div style="height:100%;width:${Math.round((verifiedCount / 7) * 100)}%;background:var(--noo-plum);"></div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.65rem;text-align:center;">
            <div style="padding:0.75rem;border-radius:10px;background:#e6f6f0;color:#145c47;">
              <strong style="font-size:1.3rem;display:block;">${nuancedCount}</strong>
              <span style="font-size:0.78rem;">Nuances vérifiées</span>
            </div>
            <div style="padding:0.75rem;border-radius:10px;background:#fdecee;color:#991b2b;">
              <strong style="font-size:1.3rem;display:block;">${kernelBelieved}</strong>
              <span style="font-size:0.78rem;">Intox Kernel suivies</span>
            </div>
            <div style="padding:0.75rem;border-radius:10px;background:#f2e8fa;color:#5c346e;">
              <strong style="font-size:1.3rem;display:block;">${nooBelieved}</strong>
              <span style="font-size:0.78rem;">Discours NOO validés</span>
            </div>
          </div>

          <p style="margin:0;font-size:0.88rem;color:var(--noo-text-muted);">
            <strong>Leçon centrale :</strong> en éducation aux médias, se méfier d’une entreprise ne signifie pas croire aveuglément ses détracteurs — et réciproquement. La vérification des pièces primaires reste votre meilleure boussole.
          </p>
        </div>
      </div>

      <div class="debrief-item-list">
        ${itemsHtml}
      </div>
    </section>
  `;
}

function renderHeritageTab() {
  const cardsHtml = HERITAGE_CARDS.map(
    (card) => `
      <article class="heritage-card">
        <div style="font-size:0.76rem;font-weight:700;color:var(--noo-plum);text-transform:uppercase;letter-spacing:0.06em;">
          ${escapeHtml(card.location)}
        </div>
        <h3 style="margin:0.2rem 0 0.5rem;font-size:1.08rem;color:var(--noo-indigo);">
          ${escapeHtml(card.title)}
        </h3>
        <p style="margin:0 0 0.55rem;font-size:0.86rem;color:var(--noo-text-muted);">
          <strong>Dans l’enquête :</strong> ${escapeHtml(card.roleInStory)}
        </p>
        <p style="margin:0;font-size:0.9rem;">
          ${escapeHtml(card.realHeritage)}
        </p>
        ${
          card.publicResource
            ? `<p style="margin:0.65rem 0 0;">
                <a href="${escapeHtml(card.publicResource.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--noo-plum);font-weight:600;font-size:0.86rem;">
                  ${escapeHtml(card.publicResource.label)} ↗
                </a>
              </p>`
            : ''
        }
      </article>
    `
  ).join('');

  return `
    <section class="section-card">
      <h2 class="section-heading">Carnet du Patrimoine Culturel Wallon &amp; Namurois</h2>
      <p class="section-subtitle">
        Derrière le « code secret » du Kernel et la galerie CHIMERA se cachent de vraies traditions vivantes,
        des revues savantes et des archives ouvertes en bien commun.
      </p>
      <div class="heritage-grid">${cardsHtml}</div>
    </section>
  `;
}

function renderIntergenerationalTab(state) {
  const memoryBanner = state.calibrationAnswers.familyMemory
    ? `
      <div style="padding:1rem 1.2rem;border-radius:12px;background:#faf5ff;border:1.5px solid var(--noo-lilac);margin-bottom:1.2rem;">
        <strong style="color:var(--noo-plum);">Votre repère partagé au début de la session :</strong>
        <p style="margin:0.3rem 0 0;font-size:0.95rem;">
          « ${escapeHtml(state.calibrationAnswers.familyMemory)} » — Une excellente première piste à raconter, enrichir ou transmettre en dehors de toute plateforme commerciale !
        </p>
      </div>
    `
    : '';

  const cardsHtml = INTERGENERATIONAL_CARDS.map(
    (card) => `
      <article class="ig-card">
        <div style="font-size:0.76rem;font-weight:700;color:var(--noo-plum);text-transform:uppercase;letter-spacing:0.06em;">
          Carte de discussion · Intergénérationnel
        </div>
        <h3 style="margin:0.2rem 0 0.65rem;font-size:1.08rem;color:var(--noo-indigo);">
          ${escapeHtml(card.theme)}
        </h3>
        <div class="ig-prompt-row">
          <strong>Pour les aînés / parents :</strong> ${escapeHtml(card.questionForElders)}
        </div>
        <div class="ig-prompt-row">
          <strong>Pour les plus jeunes :</strong> ${escapeHtml(card.questionForYouth)}
        </div>
        <div class="ig-prompt-row shared">
          <strong>À imaginer ensemble :</strong> ${escapeHtml(card.sharedPrompt)}
        </div>
      </article>
    `
  ).join('');

  return `
    <section class="section-card">
      <h2 class="section-heading">Espace Dialogue Intergénérationnel</h2>
      <p class="section-subtitle">
        Conçues pour être parcourues à deux générations (en famille, en bibliothèque, en maison de jeunes ou en classe),
        ces cartes relient savoirs numériques et mémoire culturelle locale.
      </p>
      ${memoryBanner}
      <div class="ig-grid">${cardsHtml}</div>
    </section>
  `;
}

export function renderEpilogueAndDebrief(state) {
  const ending = ENDINGS[state.chosenEnding] || ENDINGS.rally_noo;

  let activeDebriefContent = '';
  if (state.debriefTab === 'heritage') {
    activeDebriefContent = renderHeritageTab();
  } else if (state.debriefTab === 'intergenerational') {
    activeDebriefContent = renderIntergenerationalTab(state);
  } else {
    activeDebriefContent = renderRadarTab(state);
  }

  return `
    <main class="epilogue-shell">
      <section class="epilogue-hero tone-${ending.tone}">
        <span class="epilogue-badge">${escapeHtml(ending.badge)}</span>
        <h1 style="font-family:var(--font-display);font-size:clamp(1.6rem,3vw,2.3rem);margin:0 0 0.5rem;">
          ${escapeHtml(ending.title)}
        </h1>
        <p style="font-size:1.02rem;margin:0 0 1.1rem;opacity:0.92;">
          ${escapeHtml(ending.subtitle)}
        </p>
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.8rem;">
          ${escapeHtml(ending.headline)}
        </div>
        ${ending.paragraphs
          .map((p) => `<p style="margin:0 0 0.7rem;opacity:0.95;">${escapeHtml(p)}</p>`)
          .join('')}

        <div class="consequence-box">
          <strong>${escapeHtml(ending.consequenceBoxTitle)}</strong>
          <ul>
            ${ending.consequenceLines.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- Bloc de sortie unifié : Levée du rideau & convergence vers /menterie/ -->
      <section class="curtain-banner" aria-label="Levée du rideau — Projet DREAMER">
        <div>
          <span style="display:inline-block;font-size:0.78rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--noo-plum);margin-bottom:0.35rem;">
            Levée du rideau · Projet DREAMER (Fédération Wallonie-Bruxelles / Namur)
          </span>
          <h2 style="font-family:var(--font-display);margin:0 0 0.5rem;color:var(--noo-indigo);font-size:1.4rem;">
            NOO, noobi et Le Kernel sont une fiction pédagogique
          </h2>
          <p style="margin:0;font-size:0.93rem;">
            Vous venez de vivre le huis clos numérique du projet <strong>DREAMER</strong>.
            <strong>Aucune donnée personnelle réelle n’a été collectée ni transmise à aucun serveur</strong> :
            tout s’est déroulé localement dans votre navigateur. Pour découvrir les coulisses, les fiches EMI
            et la suite transmédia (« La Menterie », clin d’œil aux 40 Molons), accédez au CODEX :
          </p>
        </div>
        <div>
          <a
            class="codex-cta"
            href="${escapeHtml(CODEX_MENTERIE_URL)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Consulter le fragment du CODEX ↗
          </a>
        </div>
      </section>

      <div class="debrief-tabs" role="tablist" aria-label="Sections du bilan post-épilogue">
        <button
          type="button"
          class="btn-noo-outline ${state.debriefTab === 'radar' ? 'active' : ''}"
          data-action="set-debrief-tab"
          data-dtab="radar"
          role="tab"
          aria-selected="${state.debriefTab === 'radar'}"
        >
          1. Bilan d’Esprit Critique (EMI)
        </button>
        <button
          type="button"
          class="btn-noo-outline ${state.debriefTab === 'heritage' ? 'active' : ''}"
          data-action="set-debrief-tab"
          data-dtab="heritage"
          role="tab"
          aria-selected="${state.debriefTab === 'heritage'}"
        >
          2. Patrimoine Wallon &amp; Namurois (10 fiches)
        </button>
        <button
          type="button"
          class="btn-noo-outline ${state.debriefTab === 'intergenerational' ? 'active' : ''}"
          data-action="set-debrief-tab"
          data-dtab="intergenerational"
          role="tab"
          aria-selected="${state.debriefTab === 'intergenerational'}"
        >
          3. Dialogue Intergénérationnel (6 cartes)
        </button>
      </div>

      ${activeDebriefContent}

      <div class="debrief-actions-bar">
        <button type="button" class="btn-noo-outline" data-action="print-debrief">
          Imprimer / Enregistrer ce bilan en PDF
        </button>
        <button type="button" class="btn-noo" data-action="reset-session">
          Recommencer une session vierge (explorer une autre fin)
        </button>
      </div>
    </main>
  `;
}

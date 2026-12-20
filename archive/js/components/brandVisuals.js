import { escapeHtml } from '../utils/dom.js';

/**
 * Logo vectoriel "noo" inspiré d'ideodrome (1).pdf
 */
export function renderNooLogoSvg({ color = '#262457', height = 30 } = {}) {
  return `
    <svg width="${Math.round(height * 3.1)}" height="${height}" viewBox="0 0 124 40" fill="none" aria-hidden="true" focusable="false">
      <!-- lettre n arrondie géométrique -->
      <path d="M10 34V18.5C10 11.6 15.6 6 22.5 6C29.4 6 35 11.6 35 18.5V34" stroke="${color}" stroke-width="7.2" stroke-linecap="round"/>
      <!-- premier o -->
      <circle cx="62" cy="20" r="13.2" stroke="${color}" stroke-width="7.2"/>
      <!-- second o -->
      <circle cx="99" cy="20" r="13.2" stroke="${color}" stroke-width="7.2"/>
    </svg>
  `;
}

/**
 * Circuit neuronal blanc inspiré d'ideodrome (1).pdf pour la bannière Hero
 */
export function renderNeuralCircuitSvg() {
  return `
    <svg viewBox="0 0 280 210" fill="none" class="hero-circuit-svg" aria-hidden="true" focusable="false" style="width:100%;max-width:290px;display:block;margin-left:auto;opacity:0.94;">
      <g stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M275 30 H195 L170 55 H122" />
        <path d="M275 56 H208 L184 80 H136 L112 104 H65" />
        <path d="M275 86 H216 L186 116 H140" />
        <path d="M275 116 H202 L176 142 H104 L84 162 H42" />
        <path d="M275 148 H212 L188 172 H130" />
        <path d="M275 178 H196 L174 156" />
        <path d="M195 30 L172 14 H134" />
        <path d="M156 55 L136 35 H96" />
        <path d="M148 116 L124 92 H84" />
        <path d="M154 142 L134 162 H92" />
      </g>
      <g fill="#ffffff">
        <circle cx="122" cy="55" r="5" />
        <circle cx="65" cy="104" r="5.5" />
        <circle cx="140" cy="116" r="4.5" />
        <circle cx="42" cy="162" r="5.5" />
        <circle cx="130" cy="172" r="4.5" />
        <circle cx="134" cy="14" r="4.5" />
        <circle cx="96" cy="35" r="4.5" />
        <circle cx="84" cy="92" r="4.5" />
        <circle cx="92" cy="162" r="4" />
        <rect x="163" y="49" width="10" height="10" rx="2" />
        <rect x="195" y="110" width="10" height="10" rx="2" />
      </g>
    </svg>
  `;
}

/**
 * Brumes synaptiques aquarelle inspirées de Dreamer.png
 */
export function renderSynapticMistSvg() {
  return `
    <svg viewBox="0 0 420 150" fill="none" aria-hidden="true" focusable="false" style="width:100%;height:auto;display:block;margin-bottom:0.75rem;border-radius:12px;">
      <defs>
        <radialGradient id="mistViolet" cx="30%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#c384e0" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#c384e0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="mistBlue" cx="72%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#76b2ee" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#76b2ee" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="150" rx="12" fill="#f5f2fb" />
      <ellipse cx="145" cy="76" rx="135" ry="62" fill="url(#mistViolet)" />
      <ellipse cx="285" cy="74" rx="130" ry="62" fill="url(#mistBlue)" />
      <path d="M58 95 C120 35, 195 115, 265 62 C305 32, 345 65, 378 52" stroke="#ffffff" stroke-width="1.8" stroke-opacity="0.88" />
      <path d="M84 52 C155 118, 225 32, 336 96" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.72" />
      <circle cx="148" cy="74" r="4" fill="#ffffff" />
      <circle cx="218" cy="84" r="5" fill="#ffe6f4" />
      <circle cx="294" cy="58" r="4" fill="#ffffff" />
      <circle cx="336" cy="96" r="3.5" fill="#ffffff" />
    </svg>
  `;
}

/**
 * Schéma de flux MNEMOSYNE (Pièce à conviction #4 — CGU Annexe B)
 */
export function renderMnemosyneFlowSvg() {
  return `
    <figure style="margin:1rem 0 0;padding:1rem;border-radius:12px;background:#f8f5fc;border:1px solid #d9cde8;">
      <svg viewBox="0 0 680 155" fill="none" role="img" aria-label="Schéma technique du flux MNEMOSYNE et Synapse Bridge" style="width:100%;height:auto;display:block;">
        <defs>
          <marker id="arrowIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#5c346e" />
          </marker>
        </defs>
        <rect x="8" y="24" width="185" height="96" rx="10" fill="#ffffff" stroke="#cabee2" stroke-width="1.5" />
        <text x="100" y="50" text-anchor="middle" fill="#262457" font-family="sans-serif" font-size="12" font-weight="700">SIGNAUX CAPTÉS</text>
        <text x="100" y="72" text-anchor="middle" fill="#5d5a7c" font-family="sans-serif" font-size="10.5">Temps de lecture</text>
        <text x="100" y="88" text-anchor="middle" fill="#5d5a7c" font-family="sans-serif" font-size="10.5">Micro-hésitations</text>
        <text x="100" y="104" text-anchor="middle" fill="#5d5a7c" font-family="sans-serif" font-size="10.5">Calibrage initial</text>

        <line x1="193" y1="72" x2="242" y2="72" stroke="#5c346e" stroke-width="2" marker-end="url(#arrowIndigo)" />

        <rect x="246" y="24" width="188" height="96" rx="10" fill="#f0e7f8" stroke="#8e5fa4" stroke-width="1.8" />
        <text x="340" y="50" text-anchor="middle" fill="#5c346e" font-family="sans-serif" font-size="12" font-weight="700">SYNAPSE BRIDGE</text>
        <text x="340" y="72" text-anchor="middle" fill="#2a2847" font-family="sans-serif" font-size="10.5">Modèle MNEMOSYNE</text>
        <text x="340" y="88" text-anchor="middle" fill="#2a2847" font-family="sans-serif" font-size="10.5">Calcul de l’indice de</text>
        <text x="340" y="104" text-anchor="middle" fill="#5c346e" font-family="sans-serif" font-size="10.5" font-weight="700">persuadabilité</text>

        <line x1="434" y1="72" x2="482" y2="72" stroke="#5c346e" stroke-width="2" marker-end="url(#arrowIndigo)" />

        <rect x="486" y="24" width="186" height="96" rx="10" fill="#fff5f5" stroke="#e63946" stroke-width="1.5" />
        <text x="579" y="50" text-anchor="middle" fill="#991b2b" font-family="sans-serif" font-size="12" font-weight="700">NUDGING n00bi</text>
        <text x="579" y="72" text-anchor="middle" fill="#4f2228" font-family="sans-serif" font-size="10.5">Ton paternaliste adapté</text>
        <text x="579" y="88" text-anchor="middle" fill="#4f2228" font-family="sans-serif" font-size="10.5">Orientation douce</text>
        <text x="579" y="104" text-anchor="middle" fill="#1d7a5f" font-family="sans-serif" font-size="9.5">(0 mot de passe / 0 médical)</text>
      </svg>
      <figcaption style="font-size:0.78rem;color:#5d5a7c;margin-top:0.5rem;">
        Annexe technique B — Architecture du pipeline comportemental MNEMOSYNE / Synapse Bridge (CGU Bêta-Test).
      </figcaption>
    </figure>
  `;
}

/**
 * Radar SVG à 7 axes pour le Bilan d'Esprit Critique post-épilogue
 */
export function renderDiscernmentRadarSvg(axes) {
  const cx = 175;
  const cy = 165;
  const maxR = 105;
  const count = axes.length;

  const pointAt = (index, ratio) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1].map((ratio) => {
    const pts = axes
      .map((_, i) => {
        const p = pointAt(i, ratio);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');
    return `<polygon points="${pts}" fill="none" stroke="#dcd4ec" stroke-width="1" />`;
  });

  const spokes = axes
    .map((_, i) => {
      const p = pointAt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#e5dff2" stroke-width="1" />`;
    })
    .join('');

  const dataPts = axes
    .map((axis, i) => {
      const p = pointAt(i, Math.max(0.12, axis.score / 100));
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  const dots = axes
    .map((axis, i) => {
      const p = pointAt(i, Math.max(0.12, axis.score / 100));
      const fill = axis.score >= 85 ? '#1d7a5f' : axis.score >= 55 ? '#5c346e' : '#c05621';
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${fill}" stroke="#ffffff" stroke-width="1.5" />`;
    })
    .join('');

  const labels = axes
    .map((axis, i) => {
      const p = pointAt(i, 1.24);
      const anchor =
        Math.abs(p.x - cx) < 12 ? 'middle' : p.x > cx ? 'start' : 'end';
      return `<text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="${anchor}" fill="#262457" font-family="sans-serif" font-size="11" font-weight="600">${escapeHtml(axis.shortLabel)}</text>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 350 330" role="img" aria-label="Radar de discernement critique sur 7 compétences EMI" style="width:100%;max-width:350px;height:auto;display:block;margin:0 auto;">
      ${rings.join('')}
      ${spokes}
      <polygon points="${dataPts}" fill="rgba(92, 52, 110, 0.22)" stroke="#5c346e" stroke-width="2.5" />
      ${dots}
      ${labels}
    </svg>
  `;
}

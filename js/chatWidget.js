/* ==========================================================================
   NOO (www.noo.be) — Assistant conversationnel corporate ("Comment pouvons-nous vous aider ?")
   100 % local, persistant d'une page à l'autre grâce à la navigation fluide.
   ========================================================================== */

import { getKernelChatInterference } from './kernelEngine.js';

const CHAT_TEASER_DELAY_MS = 5000;
const CHAT_TEASER_DISMISSED_KEY = 'noo_be_chat_teaser_dismissed';

export const CHAT_QUICK_REPLIES = [
  { label: 'Qu’est-ce que noo+ ?', query: 'Qu’est-ce que noo+ ?' },
  { label: 'Accès anticipé', query: 'Comment demander un accès anticipé ?' },
  { label: 'Bureaux à Namur & Bruxelles', query: 'Où se trouvent vos bureaux ?' },
  { label: 'Vie privée & RGPD', query: 'Comment protégez-vous nos données et le RGPD ?' },
  { label: 'Initiative Patrimoine', query: 'Parlez-moi de l’Initiative Patrimoine' },
];

const KNOWLEDGE_BASE = [
  {
    id: 'greeting',
    patterns: ['bonjour', 'salut', 'hello', 'bonsoir', 'coucou', 'hey'],
    exactOnlyShort: true,
    reply:
      'Bonjour ! Ravi de vous accueillir sur <strong>www.noo.be</strong>. Je peux vous renseigner sur noo+, l’Initiative Patrimoine, notre équipe à Bruxelles et Namur ou nos engagements RGPD.',
    actions: [
      { label: 'Découvrir noo+', href: './solutions.html' },
      { label: 'Demander un accès anticipé', openAccess: true },
    ],
  },
  {
    id: 'thanks',
    patterns: ['merci', 'super', 'parfait', 'genial', 'au revoir', 'bonne journee'],
    exactOnlyShort: true,
    reply:
      'Avec plaisir ! N’hésitez pas si vous avez d’autres questions pendant votre visite. Notre équipe reste aussi joignable à <a href="mailto:bonjour@noo.be">bonjour@noo.be</a>.',
    actions: [],
  },
  {
    id: 'access',
    patterns: [
      'acces anticipe',
      'inscription',
      'inscrire',
      'essayer',
      'tester',
      'compte',
      'tarif',
      'prix',
      'cout',
      'gratuit',
      'abonnement',
      'invitation',
      'rejoindre',
      'beta',
    ],
    reply:
      'L’accès à noo+ s’ouvre par vagues d’invitation progressives en Belgique et dans l’Union européenne, afin de garantir un accompagnement soigné. Vous pouvez réserver votre place en moins d’une minute via le formulaire dédié.',
    actions: [
      { label: 'Ouvrir le formulaire d’accès anticipé', openAccess: true },
      { label: 'Voir les fonctionnalités noo+', href: './solutions.html' },
    ],
  },
  {
    id: 'locations',
    patterns: [
      'namur',
      'bruxelles',
      'adresse',
      'bureau',
      'bureaux',
      'locaux',
      'ou etes',
      'siege',
      'godefroid',
      'louise',
      'contact',
      'telephone',
      'mail',
      'email',
      'ecrire',
      'joindre',
    ],
    reply:
      'NOO est implanté sur deux sites en Belgique :<br/>• <strong>Siège social (Bruxelles)</strong> : Avenue Louise 251, 1050 Bruxelles<br/>• <strong>Pôle R&amp;D &amp; Territoires (Namur)</strong> : Rue Godefroid 5bis, 5000 Namur<br/>Vous pouvez nous écrire à <a href="mailto:bonjour@noo.be">bonjour@noo.be</a>.',
    actions: [
      { label: 'Gouvernance & Implantations', href: './gouvernance.html' },
      { label: 'Mentions légales & Contact', href: './legal.html' },
    ],
  },
  {
    id: 'patrimoine',
    patterns: [
      'patrimoine',
      'wallon',
      'wallonie',
      'musee',
      'archive',
      'archives',
      'memoire',
      'culture',
      'intergenerationnel',
      'sambre',
      'meuse',
      'dialecte',
      'commune',
      'bibliotheque',
    ],
    reply:
      'L’<strong>Initiative Patrimoine &amp; Mémoire vivante</strong> accompagne les musées, communes, archives locales et familles wallonnes dans la préservation et la transmission de leur histoire (toponymie, archives fluviales, tournures wallonnes), dans le respect des droits d’auteur et du dialogue entre générations.',
    actions: [
      { label: 'Explorer l’Initiative Patrimoine', href: './patrimoine.html' },
    ],
  },
  {
    id: 'privacy',
    patterns: [
      'rgpd',
      'gdpr',
      'donnee',
      'donnees',
      'vie privee',
      'confidentialite',
      'securite',
      'cookie',
      'cookies',
      'hebergement',
      'serveur',
      'ai act',
      'dpo',
      'souverain',
      'europeen',
    ],
    reply:
      'NOO applique une approche <em>Privacy by Design</em> conforme au RGPD et à l’AI Act européen : hébergement 100 % en Union européenne, aucune revente de données personnelles, transparence des traitements et Délégué à la Protection des Données joignable à <a href="mailto:dpo@noo.be">dpo@noo.be</a>.',
    actions: [
      { label: 'Politique de confidentialité & RGPD', href: './legal.html' },
      { label: 'Notre gouvernance éthique', href: './gouvernance.html' },
    ],
  },
  {
    id: 'team',
    patterns: [
      'equipe',
      'fondateur',
      'direction',
      'dirigeant',
      'gouvernance',
      'delvaux',
      'vandenberghe',
      'lemaire',
      'vance',
      'peeters',
      'mansouri',
      'verstraeten',
      'clercq',
      'recrutement',
      'carriere',
      'emploi',
      'stage',
      'qui etes',
    ],
    reply:
      'NOO rassemble plus de 42 chercheurs, ingénieurs cognitifs et médiateurs culturels autour d’Adrien Delvaux (CEO), Claire Vandenberghe (COO), Thomas Lemaire (CTO), Eleanor Vance (Partenariats) et du Dr. Marc-Antoine Peeters (Conseil scientifique).',
    actions: [
      { label: 'Rencontrer l’équipe & la gouvernance', href: './gouvernance.html' },
    ],
  },
  {
    id: 'sustainability',
    patterns: [
      'durabilite',
      'ecologie',
      'energie',
      'carbone',
      'sobriete',
      'eau',
      'environnement',
      'climat',
      'vert',
      'empreinte',
      'esg',
    ],
    reply:
      'Notre architecture sobre privilégie des modèles calibrés et spécialisés plutôt que la surenchère de calcul : centres de données européens alimentés en électricité renouvelable et mesure continue de l’empreinte énergétique et hydrique.',
    actions: [
      { label: 'Consulter nos engagements Durabilité', href: './durabilite.html' },
    ],
  },
  {
    id: 'press',
    patterns: [
      'presse',
      'media',
      'journaliste',
      'communique',
      'interview',
      'kit presse',
      'article',
      'actualite',
      'news',
    ],
    reply:
      'Notre salle de presse regroupe les communiqués officiels, les dossiers thématiques noo+ et les visuels haute définition. Pour toute demande d’interview, écrivez à <a href="mailto:presse@noo.be">presse@noo.be</a>.',
    actions: [
      { label: 'Accéder à la salle de presse', href: './presse.html' },
    ],
  },
  {
    id: 'audio',
    patterns: ['son', 'musique', 'syntonie', 'audio', 'couper', 'bruit', 'silence', 'nappe'],
    reply:
      'La <strong>syntonisation psycho-acoustique</strong> noo+ est une ambiance sonore discrète conçue pour le confort de lecture. Vous pouvez l’activer ou la couper à tout moment via le bouton <strong>Syntonie</strong> en haut à droite de la barre de navigation.',
    actions: [],
  },
  {
    id: 'nooplus',
    patterns: [
      'noo+',
      'noo plus',
      'noosphere',
      'plateforme',
      'solution',
      'service',
      'fonctionne',
      'comment ca marche',
      'syntonisation',
      'augmentation cognitive',
      'demo',
      'ia',
      'intelligence artificielle',
      'aide',
    ],
    reply:
      'noo+ est le compagnon d’augmentation cognitive conçu par NOO : il éclaire vos raisonnements sans uniformiser vos opinions, met en perspective les nuances d’un sujet et s’adapte à votre rythme de réflexion — pour les particuliers, les familles et les institutions.',
    actions: [
      { label: 'Découvrir noo+ en détail', href: './solutions.html' },
      { label: 'Demander un accès anticipé', openAccess: true },
    ],
  },
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function styleWordmark(html) {
  return html.replace(/noo\+/gi, '<span class="nooplus-wordmark">noo+</span>');
}

export function findChatReply(query) {
  const clean = normalizeText(query);
  if (!clean) {
    return {
      id: 'empty',
      reply:
        'Comment pouvons-nous vous aider aujourd’hui ? Sélectionnez un sujet ci-dessous ou posez-moi directement votre question sur noo+.',
      actions: [],
      showQuickReplies: true,
    };
  }

  let best = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const pattern of entry.patterns) {
      if (clean === pattern) {
        score += 12;
      } else if (clean.includes(pattern)) {
        if (entry.exactOnlyShort && clean.split(' ').length > 5) {
          score += 1;
        } else {
          score += pattern.length >= 6 ? 6 : 4;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 4) {
    return {
      id: best.id,
      reply: best.reply,
      actions: best.actions || [],
      showQuickReplies: false,
    };
  }

  return {
    id: 'fallback',
    reply:
      'Merci pour votre question. Je n’ai pas encore de réponse précise sur ce point dans mon guide rapide, mais vous pouvez explorer l’ensemble du site via la recherche (<strong>Ctrl+K</strong>) ou écrire directement à nos équipes à <a href="mailto:bonjour@noo.be">bonjour@noo.be</a>.',
    actions: [
      { label: 'Découvrir noo+', href: './solutions.html' },
      { label: 'Ouvrir la recherche du site', openSearch: true },
    ],
    showQuickReplies: true,
  };
}

export function initChatWidget() {
  if (typeof document === 'undefined' || document.getElementById('noo-chat-widget')) return;

  const root = document.createElement('div');
  root.id = 'noo-chat-widget';
  root.className = 'chat-widget';
  root.innerHTML = `
    <div class="chat-teaser" id="noo-chat-teaser" role="status" hidden>
      <button type="button" class="chat-teaser-close" data-chat-teaser-close aria-label="Fermer l’infobulle">×</button>
      <button type="button" class="chat-teaser-body" data-chat-open>
        <span class="chat-teaser-title">Comment pouvons-nous vous aider ?</span>
        <span class="chat-teaser-sub">Une question sur <span class="nooplus-wordmark">noo+</span>, nos locaux à Namur ou l’accès anticipé ?</span>
      </button>
    </div>

    <section
      class="chat-panel"
      id="noo-chat-panel"
      role="dialog"
      aria-label="Assistant noo+"
      hidden
    >
      <header class="chat-panel-head">
        <div class="chat-agent-meta">
          <div class="chat-agent-avatar" aria-hidden="true">
            <span>N∞</span>
            <i class="chat-online-dot"></i>
          </div>
          <div>
            <div class="chat-agent-name">Assistant <span class="nooplus-wordmark">noo+</span></div>
            <div class="chat-agent-status">En ligne · Bruxelles &amp; Namur</div>
          </div>
        </div>
        <div class="chat-head-actions">
          <button type="button" class="chat-icon-btn" data-chat-reset title="Nouvelle conversation" aria-label="Réinitialiser la conversation">↺</button>
          <button type="button" class="chat-icon-btn" data-chat-close title="Fermer" aria-label="Fermer l’assistant">×</button>
        </div>
      </header>

      <div class="chat-messages" data-chat-messages aria-live="polite"></div>

      <form class="chat-composer" data-chat-form>
        <input
          type="text"
          class="chat-input"
          data-chat-input
          placeholder="Posez votre question…"
          aria-label="Écrire un message à l’assistant noo+"
          autocomplete="off"
        />
        <button type="submit" class="chat-send-btn" aria-label="Envoyer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
      <div class="chat-footnote">Assistant automatisé NOO · Échanges locaux non conservés</div>
    </section>

    <button
      type="button"
      class="chat-launcher"
      data-chat-toggle
      aria-expanded="false"
      aria-controls="noo-chat-panel"
      aria-label="Ouvrir l’assistant noo+ — Comment pouvons-nous vous aider ?"
    >
      <span class="chat-launcher-icon chat-icon-open" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </span>
      <span class="chat-launcher-icon chat-icon-close" aria-hidden="true">×</span>
      <span class="chat-launcher-dot" aria-hidden="true"></span>
      <span class="chat-launcher-badge" data-chat-badge hidden>1</span>
    </button>
  `;

  document.body.appendChild(root);

  const teaser = root.querySelector('#noo-chat-teaser');
  const panel = root.querySelector('#noo-chat-panel');
  const messagesEl = root.querySelector('[data-chat-messages]');
  const form = root.querySelector('[data-chat-form]');
  const input = root.querySelector('[data-chat-input]');
  const launcher = root.querySelector('[data-chat-toggle]');
  const badge = root.querySelector('[data-chat-badge]');

  let isOpen = false;
  let typingTimer = null;
  let teaserTimer = null;

  const syncCookieOffset = () => {
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieVisible = Boolean(cookieBanner && !cookieBanner.hidden);
    root.classList.toggle('has-cookie-offset', cookieVisible);
  };

  syncCookieOffset();
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(syncCookieOffset);
    observer.observe(cookieBanner, { attributes: true, attributeFilter: ['hidden'] });
  }

  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const appendQuickReplies = () => {
    const wrap = document.createElement('div');
    wrap.className = 'chat-quick-replies';
    CHAT_QUICK_REPLIES.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-quick-btn';
      btn.innerHTML = styleWordmark(escapeHtml(item.label));
      btn.addEventListener('click', () => handleUserQuery(item.query));
      wrap.appendChild(btn);
    });
    messagesEl.appendChild(wrap);
    scrollToBottom();
  };

  const appendBotMessage = (html, actions = [], showQuickReplies = false, interference = null) => {
    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg-bot';
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.innerHTML = styleWordmark(html);

    if (interference && interference.note) {
      const noteEl = document.createElement('div');
      noteEl.className = 'chat-interference';
      noteEl.innerHTML = `<span class="chat-interference-sender">${escapeHtml(interference.sender)}</span> ${escapeHtml(interference.note)}`;
      bubble.appendChild(noteEl);
    }

    row.appendChild(bubble);

    if (actions.length) {
      const actionsEl = document.createElement('div');
      actionsEl.className = 'chat-msg-actions';
      actions.forEach((act) => {
        if (act.href) {
          const a = document.createElement('a');
          a.className = 'chat-action-pill';
          a.href = act.href;
          a.innerHTML = styleWordmark(escapeHtml(act.label)) + ' →';
          actionsEl.appendChild(a);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chat-action-pill';
          if (act.openAccess) btn.setAttribute('data-open-access', '');
          if (act.openSearch) {
            btn.addEventListener('click', () => {
              document.querySelector('[data-open-search]')?.click();
            });
          }
          btn.innerHTML = styleWordmark(escapeHtml(act.label));
          actionsEl.appendChild(btn);
        }
      });
      row.appendChild(actionsEl);
    }

    messagesEl.appendChild(row);
    if (showQuickReplies) {
      appendQuickReplies();
    }
    scrollToBottom();
  };

  const appendUserMessage = (text) => {
    const row = document.createElement('div');
    row.className = 'chat-msg chat-msg-user';
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
  };

  const renderWelcome = () => {
    window.clearTimeout(typingTimer);
    messagesEl.innerHTML = '';
    appendBotMessage(
      'Bonjour ! Je suis l’assistant noo+. <strong>Comment pouvons-nous vous aider aujourd’hui ?</strong>',
      [],
      true
    );
  };

  const handleUserQuery = (rawText) => {
    const text = String(rawText || '').trim();
    if (!text) return;

    appendUserMessage(text);
    input.value = '';

    // Supprimer un indicateur de frappe précédent éventuel
    messagesEl.querySelector('.chat-typing-row')?.remove();

    const typingRow = document.createElement('div');
    typingRow.className = 'chat-msg chat-msg-bot chat-typing-row';
    typingRow.innerHTML =
      '<div class="chat-bubble chat-typing" aria-label="L’assistant rédige une réponse"><span></span><span></span><span></span></div>';
    messagesEl.appendChild(typingRow);
    scrollToBottom();

    const delay = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 120 : 580;
    window.clearTimeout(typingTimer);
    typingTimer = window.setTimeout(() => {
      typingRow.remove();
      const result = findChatReply(text);
      const interference = getKernelChatInterference(text);
      appendBotMessage(result.reply, result.actions, result.showQuickReplies, interference);
    }, delay);
  };

  const dismissTeaser = (persist = true) => {
    teaser.hidden = true;
    badge.hidden = true;
    window.clearTimeout(teaserTimer);
    if (persist) {
      try {
        window.sessionStorage.setItem(CHAT_TEASER_DISMISSED_KEY, '1');
      } catch {
        // Ignore
      }
    }
  };

  const setOpen = (next) => {
    isOpen = Boolean(next);
    panel.hidden = !isOpen;
    root.classList.toggle('is-open', isOpen);
    launcher.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      dismissTeaser(true);
      if (!messagesEl.children.length) {
        renderWelcome();
      }
      window.setTimeout(() => input.focus(), 40);
    }
  };

  launcher.addEventListener('click', () => setOpen(!isOpen));
  root.querySelector('[data-chat-close]')?.addEventListener('click', () => setOpen(false));
  root.querySelector('[data-chat-open]')?.addEventListener('click', () => setOpen(true));
  root.querySelector('[data-chat-teaser-close]')?.addEventListener('click', () => dismissTeaser(true));
  root.querySelector('[data-chat-reset]')?.addEventListener('click', () => {
    renderWelcome();
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserQuery(input.value);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      launcher.focus();
    }
  });

  // Afficher la bulle d'accroche "Comment pouvons-nous vous aider ?" après ~5 secondes
  let teaserDismissed = false;
  try {
    teaserDismissed = window.sessionStorage.getItem(CHAT_TEASER_DISMISSED_KEY) === '1';
  } catch {
    teaserDismissed = false;
  }

  if (!teaserDismissed) {
    teaserTimer = window.setTimeout(() => {
      if (isOpen) return;
      teaser.hidden = false;
      badge.hidden = false;
    }, CHAT_TEASER_DELAY_MS);
  }
}

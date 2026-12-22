/* ==========================================================================
   NOO (www.noo.be) — Interactions Corporate Partagées (Zero-build Vanilla)
   ========================================================================== */

import { initAmbientAudio, unlockAmbientAudio } from './ambientAudio.js';
import { initChatWidget } from './chatWidget.js';
import { initKernelEngine, searchKernelCrahias } from './kernelEngine.js';
import { SEARCH_SUGGESTIONS, searchSite } from './searchIndex.js';

const DEMO_SCENARIOS = {
  perspective: {
    tag: 'Clarté & Perspective',
    prompt:
      '« Les avis autour de la piétonnisation du centre-ville se polarisent dans notre conseil communal. Comment préparer un débat constructif sans opposer deux camps ? »',
    steps: [
      'Cartographie de 4 préoccupations distinctes (mobilité douce, livraisons commerçants, accessibilité PMR, qualité de l’air) plutôt qu’un clivage binaire pour/contre.',
      'Mise en regard des points d’accord silencieux déjà présents dans les contributions citoyennes.',
      'Proposition d’un guide de séance structuré en 3 questions ouvertes favorisant l’écoute réciproque.',
    ],
    metric: 'Temps de synthèse : 1,4 s · Sources citées : 12 contributions locales',
  },
  syntonisation: {
    tag: 'Syntonisation cognitive',
    prompt:
      '« Je prépare une note de synthèse complexe sur la transition énergétique en Wallonie, mais je m’éparpille entre trop de rapports techniques. »',
    steps: [
      'Adaptation au style de raisonnement visuel et structuré identifié lors de vos sessions précédentes.',
      'Découpage progressif en 3 niveaux de lecture : enjeux clés, ordres de grandeur vérifiables et angles morts à approfondir.',
      'Relance socratique douce pour vous aider à formuler votre propre thèse plutôt que de générer un texte générique.',
    ],
    metric: 'Mode : Accompagnement sobre · Zéro génération non sourcée',
  },
  memoire: {
    tag: 'Mémoire vivante & Territoires',
    prompt:
      '« Comment relier une archive familiale namuroise (carnets et expressions en wallon) à l’histoire du quartier de Salzinnes ? »',
    steps: [
      'Contextualisation linguistique respectueuse des tournures dialectales namuroises et de leur usage d’époque.',
      'Croisement avec la toponymie locale, les traditions populaires et la mémoire fluviale de la Sambre et de la Meuse.',
      'Création d’une fiche de transmission claire et accessible pour échanger entre générations.',
    ],
    metric: 'Indexation dialectale wallonne active · Respect du contexte culturel',
  },
  quotidien: {
    tag: 'Sérénité & Quotidien',
    prompt:
      '« Comment organiser les révisions et les projets culturels de la maison sans transformer les écrans en source de tension ? »',
    steps: [
      'Proposition d’un rythme d’apprentissage court et apaisé, sans notifications intrusives.',
      'Transformation des recherches en sujets de discussion partagés entre parents, grands-parents et jeunes.',
      'Suivi de clarté cognitive : privilégier la compréhension durable plutôt que la réponse instantanée.',
    ],
    metric: 'Interface calme · Conformité principes européens de bien-être numérique',
  },
};

function initMobileNav() {
  const btn = document.querySelector('[data-mobile-menu]');
  const nav = document.querySelector('[data-main-nav]');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}

function initLanguageSwitcher() {
  const buttons = document.querySelectorAll('[data-lang]');
  if (!buttons.length) return;

  let toastTimer = null;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === 'fr') return;
      let toast = document.getElementById('lang-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'lang-toast';
        toast.className = 'toast-lang';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
      }
      toast.textContent =
        lang === 'nl'
          ? 'Nederlandse versie wordt momenteel uitgerold — u bekijkt de Franstalige versie (België).'
          : 'English edition is rolling out progressively — currently viewing the French Belgian edition.';
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.remove();
      }, 3600);
    });
  });
}

const COOKIE_SESSION_KEY = 'noo_be_cookie_dismissed_session';
const COOKIE_CHOICE_SESSION_KEY = 'noo_be_cookie_choice_session';

function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const pathname = window.location.pathname || '/';
  const isHomePage =
    pathname === '/' ||
    pathname.endsWith('/') ||
    pathname.endsWith('/index.html');

  let alreadyDismissed = false;
  try {
    alreadyDismissed = window.sessionStorage.getItem(COOKIE_SESSION_KEY) === '1';
  } catch {
    alreadyDismissed = false;
  }

  if (!isHomePage && alreadyDismissed) {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;
  banner.querySelectorAll('[data-cookie-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.cookieChoice === 'essential' ? 'essential' : 'all';
      try {
        window.sessionStorage.setItem(COOKIE_SESSION_KEY, '1');
        window.sessionStorage.setItem(COOKIE_CHOICE_SESSION_KEY, choice);
      } catch {
        // Ignore
      }
      banner.hidden = true;
      unlockAmbientAudio();
      window.dispatchEvent(new CustomEvent('noo:cookie-dismissed', { detail: { choice } }));
    });
  });
}

function initAccessModal() {
  const dialog = document.getElementById('early-access-dialog');
  if (!dialog) return;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest?.('[data-open-access]');
    if (!trigger) return;
    e.preventDefault();
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  });

  dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  const form = dialog.querySelector('form');
  const feedback = dialog.querySelector('[data-form-feedback]');
  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.namedItem('fullname')?.value?.trim() || '';
      feedback.innerHTML = `Merci${name ? ` ${escapeHtml(name)}` : ''}. Votre demande d'accès anticipé à <span class="nooplus-wordmark">noo+</span> a bien été enregistrée par notre équipe de Bruxelles et Namur. Vous recevrez vos paramètres d'invitation dès l'ouverture de la prochaine vague.`;
      feedback.classList.add('visible');
      form.reset();
    });
  }
}

function initLocalForms(scope = document) {
  scope.querySelectorAll('[data-local-form]').forEach((form) => {
    const feedback = form.parentElement?.querySelector('[data-form-feedback]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (feedback) {
        const msg =
          form.dataset.successMessage ||
          'Votre message a bien été transmis à nos équipes. Nous revenons vers vous sous 48 heures ouvrables.';
        feedback.textContent = msg;
        feedback.classList.add('visible');
      }
      form.reset();
    });
  });
}

function initNooPlusDemo(scope = document) {
  const root = scope.querySelector('#nooplus-demo');
  if (!root) return;

  const tabs = root.querySelectorAll('[data-demo-key]');
  const tagEl = root.querySelector('[data-demo-tag]');
  const promptEl = root.querySelector('[data-demo-prompt]');
  const stepsEl = root.querySelector('[data-demo-steps]');
  const metricEl = root.querySelector('[data-demo-metric]');

  const renderScenario = (key) => {
    const data = DEMO_SCENARIOS[key];
    if (!data) return;
    tabs.forEach((t) => {
      const active = t.dataset.demoKey === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (tagEl) tagEl.textContent = data.tag;
    if (promptEl) promptEl.textContent = data.prompt;
    if (stepsEl) {
      stepsEl.innerHTML = '';
      data.steps.forEach((step) => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsEl.appendChild(li);
      });
    }
    if (metricEl) metricEl.textContent = data.metric;
  };

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => renderScenario(btn.dataset.demoKey));
  });

  renderScenario('perspective');
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function styleBrandWordmark(html) {
  return html.replace(/noo\+/gi, '<span class="nooplus-wordmark">noo+</span>');
}

function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  const tokens = String(query || '')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (!tokens.length) return styleBrandWordmark(safe);
  const pattern = tokens
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
  const highlighted = safe.replace(
    new RegExp(`(${pattern})`, 'gi'),
    '<mark class="search-mark">$1</mark>'
  );
  return styleBrandWordmark(highlighted);
}

function initSiteSearch() {
  const triggers = document.querySelectorAll('[data-open-search]');
  if (!triggers.length) return;

  const dialog = document.createElement('dialog');
  dialog.id = 'site-search-dialog';
  dialog.className = 'search-dialog';
  dialog.setAttribute('aria-label', 'Rechercher sur www.noo.be');
  dialog.innerHTML = `
    <div class="search-dialog-bar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5b46c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <input
        type="search"
        class="search-dialog-input"
        placeholder="Rechercher sur www.noo.be (ex. noo+, Namur, Patrimoine, RGPD, équipe…)"
        aria-label="Terme de recherche"
        autocomplete="off"
      />
      <button type="button" class="dialog-close" data-close-search aria-label="Fermer la recherche">×</button>
    </div>
    <div class="search-dialog-body" data-search-body></div>
    <div class="search-dialog-foot">
      <span>Navigation : ↑ ↓ puis Entrée · Échap pour fermer</span>
      <span>www.noo.be</span>
    </div>
  `;
  document.body.appendChild(dialog);

  const input = dialog.querySelector('.search-dialog-input');
  const body = dialog.querySelector('[data-search-body]');
  let activeIndex = -1;

  const renderResults = (query) => {
    const trimmed = query.trim();
    activeIndex = -1;

    if (!trimmed) {
      body.innerHTML = `
        <div style="font-size:0.84rem;color:var(--noo-muted);">Recherches fréquentes sur <strong>www.noo.be</strong> :</div>
        <div class="search-chips">
          ${SEARCH_SUGGESTIONS.map(
            (term) =>
              `<button type="button" class="search-chip" data-suggest="${escapeHtml(term)}">${styleBrandWordmark(escapeHtml(term))}</button>`
          ).join('')}
        </div>
      `;
      return;
    }

    const kernelHits = searchKernelCrahias(trimmed);
    const results = [...kernelHits, ...searchSite(trimmed)];
    if (!results.length) {
      body.innerHTML = `
        <div style="padding:1.25rem 0.5rem;text-align:center;color:var(--noo-muted);font-size:0.92rem;">
          Aucun résultat pour <strong>« ${escapeHtml(trimmed)} »</strong> sur www.noo.be.<br/>
          <span style="font-size:0.84rem;">Essayez un autre mot-clé ou contactez <a href="mailto:bonjour@noo.be">bonjour@noo.be</a>.</span>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <div style="font-size:0.8rem;color:var(--noo-subtle);margin-bottom:0.65rem;">
        ${results.length} résultat${results.length > 1 ? 's' : ''} trouvé${results.length > 1 ? 's' : ''}
      </div>
      <div class="search-results-list">
        ${results
          .map(
            (item, idx) => `
            <a class="search-result-item${item.isKernelCrahia ? ' is-crahia' : ''}" href="${escapeHtml(item.url)}" data-result-idx="${idx}">
              <div class="search-result-meta">${escapeHtml(item.page)}</div>
              <div class="search-result-title">${highlightMatch(item.title, trimmed)}</div>
              <div class="search-result-excerpt">${highlightMatch(item.excerpt, trimmed)}</div>
            </a>
          `
          )
          .join('')}
      </div>
    `;
  };

  const openSearch = () => {
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    renderResults(input.value);
    input.focus();
    input.select();
  };

  triggers.forEach((btn) => btn.addEventListener('click', openSearch));

  dialog.querySelector('[data-close-search]')?.addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
    const chip = e.target.closest('[data-suggest]');
    if (chip) {
      input.value = chip.dataset.suggest;
      renderResults(input.value);
      input.focus();
    }
  });

  input.addEventListener('input', () => renderResults(input.value));

  input.addEventListener('keydown', (e) => {
    const items = [...body.querySelectorAll('.search-result-item')];
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
      items.forEach((el, i) => el.classList.toggle('is-active', i === activeIndex));
      items[activeIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('is-active', i === activeIndex));
      items[activeIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      items[activeIndex].click();
    }
  });

  window.addEventListener('keydown', (e) => {
    const isTyping =
      document.activeElement &&
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === '/' && !isTyping && !dialog.open) {
      e.preventDefault();
      openSearch();
    }
  });
}

function normalizePageName(pathname) {
  const clean = (pathname || '/').split('/').pop();
  return clean && clean.endsWith('.html') ? clean : 'index.html';
}

function syncActiveNav(pathname) {
  const targetFile = normalizePageName(pathname);
  document.querySelectorAll('.main-nav .nav-link').forEach((link) => {
    try {
      const linkUrl = new URL(link.getAttribute('href') || '', window.location.href);
      const isCurrent = normalizePageName(linkUrl.pathname) === targetFile;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    } catch {
      // Ignore invalid href
    }
  });
}

function initSoftNavigation() {
  if (window.location.protocol === 'file:') return;

  let navToken = 0;

  const navigateTo = async (url, { pushState = true } = {}) => {
    const token = ++navToken;
    const currentMain = document.querySelector('main');
    if (!currentMain) {
      window.location.href = url.href;
      return;
    }

    try {
      const response = await window.fetch(url.href, {
        headers: { 'X-NOO-Soft-Nav': '1' },
      });
      if (!response.ok) {
        window.location.href = url.href;
        return;
      }

      const html = await response.text();
      if (token !== navToken) return;

      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = parsed.querySelector('main');
      if (!nextMain) {
        window.location.href = url.href;
        return;
      }

      // Fermer la recherche et le menu mobile si ouverts
      const searchDialog = document.getElementById('site-search-dialog');
      if (searchDialog?.open) searchDialog.close();
      const mainNav = document.querySelector('[data-main-nav]');
      const mobileBtn = document.querySelector('[data-mobile-menu]');
      if (mainNav?.classList.contains('open')) {
        mainNav.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      }

      // Remplacer uniquement <main> pour préserver l'AudioContext (Syntonie) et les brumes en continu
      const importedMain = document.importNode(nextMain, true);
      currentMain.replaceWith(importedMain);

      if (parsed.title) {
        document.title = parsed.title;
      }
      const nextDesc = parsed.querySelector('meta[name="description"]')?.getAttribute('content');
      const curDesc = document.querySelector('meta[name="description"]');
      if (nextDesc && curDesc) {
        curDesc.setAttribute('content', nextDesc);
      }

      if (pushState) {
        window.history.pushState({ url: url.href }, '', url.href);
      }

      syncActiveNav(url.pathname);
      initLocalForms(importedMain);
      initNooPlusDemo(importedMain);

      if (url.hash) {
        const targetId = decodeURIComponent(url.hash.slice(1));
        const anchor = document.getElementById(targetId);
        if (anchor) {
          anchor.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      window.dispatchEvent(
        new CustomEvent('noo:navigate', {
          detail: { url: url.href, pathname: url.pathname, hash: url.hash },
        })
      );
    } catch {
      window.location.href = url.href;
    }
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = e.target.closest?.('a[href]');
    if (!anchor) return;
    if (anchor.hasAttribute('download')) return;
    const targetAttr = anchor.getAttribute('target');
    if (targetAttr && targetAttr !== '_self') return;

    const rawHref = anchor.getAttribute('href') || '';
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
      return;
    }

    let url;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) return;
    const isHtmlTarget = url.pathname.endsWith('/') || url.pathname.endsWith('.html');
    if (!isHtmlTarget) return;

    // Même page avec seulement un changement d'ancre : laisser le navigateur scroller
    const samePage =
      normalizePageName(url.pathname) === normalizePageName(window.location.pathname);
    if (samePage && url.hash) {
      const searchDialog = document.getElementById('site-search-dialog');
      if (searchDialog?.open) searchDialog.close();
      return;
    }

    e.preventDefault();
    navigateTo(url, { pushState: true });
  });

  window.addEventListener('popstate', () => {
    const url = new URL(window.location.href);
    navigateTo(url, { pushState: false });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initLanguageSwitcher();
  initCookieBanner();
  initAccessModal();
  initLocalForms();
  initNooPlusDemo();
  initSiteSearch();
  initAmbientAudio();
  initChatWidget();
  initSoftNavigation();
  initKernelEngine();
});

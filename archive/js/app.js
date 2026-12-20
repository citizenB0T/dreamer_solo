import { renderEpilogueAndDebrief } from './components/epilogueDebrief.js';
import { renderKernelConsole } from './components/kernelConsole.js';
import { renderNoobiSidebar } from './components/noobiSidebar.js';
import { renderWelcomePopup } from './components/welcomePopup.js';
import {
  renderActiveSitePage,
  renderAdminInjectionBar,
  renderSiteFooter,
  renderSiteHeader,
} from './components/sitePages.js';
import {
  createInitialState,
  loadPersistedState,
  savePersistedState,
  sessionReducer,
} from './state/sessionStore.js';

const rootEl = document.getElementById('app');

function initSessionState() {
  const params = new URLSearchParams(window.location.search);
  if (params.has('reset') || params.has('new')) {
    const fresh = createInitialState();
    savePersistedState(fresh);
    return fresh;
  }
  return loadPersistedState();
}

let state = initSessionState();
let glitchTimeoutId = null;
let welcomeTimerId = null;
let reinjectTimerId = null;

function scheduleWelcomePopupIfNeeded() {
  if (state.phase === 'onboarding' && state.welcomePopupStage === 'idle') {
    if (welcomeTimerId === null) {
      welcomeTimerId = window.setTimeout(() => {
        welcomeTimerId = null;
        if (state.phase === 'onboarding' && state.welcomePopupStage === 'idle') {
          dispatch({ type: 'SHOW_WELCOME_POPUP' });
        }
      }, 4500);
    }
  } else if (welcomeTimerId !== null) {
    window.clearTimeout(welcomeTimerId);
    welcomeTimerId = null;
  }
}

function handleWelcomeClose() {
  const stage = state.welcomePopupStage;
  if (stage === 'corporate' || stage === 'deface_1' || stage === 'deface_2') {
    const backdrop = rootEl.querySelector('.welcome-backdrop');
    if (backdrop) backdrop.classList.add('reinjecting');
    window.clearTimeout(reinjectTimerId);
    reinjectTimerId = window.setTimeout(() => {
      dispatch({ type: 'CLOSE_WELCOME_POPUP' });
    }, 240);
  } else {
    dispatch({ type: 'CLOSE_WELCOME_POPUP' });
  }
}

function dispatch(action) {
  const prevNoobiCount = state.noobiMessages.length;
  const prevKernelCount = state.kernelMessages.length;
  const prevTab = state.activeTab;
  const prevPhase = state.phase;

  state = sessionReducer(state, action);
  savePersistedState(state);
  render({
    scrollNoobi: state.noobiMessages.length > prevNoobiCount,
    scrollKernel: state.kernelMessages.length > prevKernelCount,
    scrollTop: state.activeTab !== prevTab || state.phase !== prevPhase,
    preserveLegalFocus: action.type === 'SET_LEGAL_SEARCH',
  });

  if (state.glitchPulse) {
    window.clearTimeout(glitchTimeoutId);
    glitchTimeoutId = window.setTimeout(() => {
      state = sessionReducer(state, { type: 'CLEAR_GLITCH' });
      savePersistedState(state);
      rootEl.classList.remove('glitch-pulse');
    }, 850);
  }

  scheduleWelcomePopupIfNeeded();
}

function render(opts = {}) {
  const activeElement = document.activeElement;
  const legalCursorPos =
    opts.preserveLegalFocus && activeElement?.id === 'legal-search-input'
      ? activeElement.selectionStart
      : null;

  document.documentElement.classList.toggle(
    'reading-comfort',
    Boolean(state.readingComfort)
  );
  rootEl.classList.toggle('glitch-pulse', Boolean(state.glitchPulse));

  if (state.phase === 'epilogue') {
    rootEl.innerHTML = `
      ${renderSiteHeader(state)}
      ${renderEpilogueAndDebrief(state)}
      ${renderSiteFooter(state)}
    `;
  } else {
    rootEl.innerHTML = `
      ${renderAdminInjectionBar(state)}
      ${renderSiteHeader(state)}
      <div class="workspace-shell">
        <main class="site-main" id="site-main">
          ${renderActiveSitePage(state)}
        </main>
        ${renderNoobiSidebar(state)}
      </div>
      ${renderSiteFooter(state)}
      ${renderKernelConsole(state)}
      ${renderWelcomePopup(state)}
    `;
  }

  if (opts.preserveLegalFocus && legalCursorPos !== null) {
    const input = document.getElementById('legal-search-input');
    if (input) {
      input.focus();
      input.setSelectionRange(legalCursorPos, legalCursorPos);
    }
  }

  if (opts.scrollNoobi) {
    const el = document.getElementById('noobi-messages-scroll');
    if (el) el.scrollTop = el.scrollHeight;
  }

  if (opts.scrollKernel) {
    const el = document.getElementById('kernel-body-scroll');
    if (el) el.scrollTop = el.scrollHeight;
  }

  if (opts.scrollTop && !opts.preserveLegalFocus) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

rootEl.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  switch (action) {
    case 'navigate':
      dispatch({ type: 'NAVIGATE_TAB', tab: target.dataset.tab });
      break;
    case 'answer-calibration':
      dispatch({ type: 'ANSWER_CALIBRATION', answer: target.dataset.answer });
      break;
    case 'ask-noobi':
      dispatch({
        type: 'ASK_NOOBI_QUICK',
        prompt: target.dataset.prompt,
        response: target.dataset.response,
      });
      break;
    case 'open-kernel':
      dispatch({ type: 'TOGGLE_KERNEL_OPEN', open: true });
      break;
    case 'close-kernel':
      dispatch({ type: 'TOGGLE_KERNEL_OPEN', open: false });
      break;
    case 'minimize-kernel':
      dispatch({ type: 'TOGGLE_KERNEL_MINIMIZE' });
      break;
    case 'set-kernel-tab':
      dispatch({ type: 'SET_KERNEL_TAB', tab: target.dataset.ktab });
      break;
    case 'open-audit-tab':
      dispatch({ type: 'TOGGLE_KERNEL_OPEN', open: true });
      dispatch({ type: 'SET_KERNEL_TAB', tab: 'audit' });
      break;
    case 'next-signal':
      dispatch({ type: 'REQUEST_NEXT_SIGNAL' });
      break;
    case 'reveal-lead':
      dispatch({
        type: 'REVEAL_LEAD',
        investigationId: target.dataset.investigationId,
      });
      break;
    case 'record-fact-check':
      dispatch({
        type: 'RECORD_FACT_CHECK',
        investigationId: target.dataset.investigationId,
        choice: target.dataset.choice,
      });
      break;
    case 'inspect-chimera':
      dispatch({
        type: 'INSPECT_CHIMERA_ITEM',
        itemId: target.dataset.itemId,
      });
      break;
    case 'open-governance-footnote':
      dispatch({ type: 'OPEN_GOVERNANCE_FOOTNOTE' });
      break;
    case 'toggle-rse-annex':
      dispatch({ type: 'TOGGLE_RSE_ANNEX' });
      break;
    case 'set-rse-view':
      dispatch({ type: 'SET_RSE_VIEW_MODE', mode: target.dataset.mode });
      break;
    case 'set-press-filter':
      dispatch({ type: 'SET_PRESS_FILTER', era: target.dataset.era });
      break;
    case 'go-legal-art9':
      dispatch({ type: 'NAVIGATE_TAB', tab: 'legal' });
      dispatch({ type: 'SET_LEGAL_SEARCH', query: 'Article 9' });
      break;
    case 'set-legal-chip':
      dispatch({ type: 'SET_LEGAL_SEARCH', query: target.dataset.query });
      break;
    case 'inspect-vpn-packet':
      dispatch({ type: 'INSPECT_VPN_PACKET' });
      break;
    case 'decode-base64':
      dispatch({ type: 'DECODE_BASE64' });
      break;
    case 'trigger-vpn-pivot':
      dispatch({ type: 'TRIGGER_VPN_PIVOT' });
      break;
    case 'choose-ending':
      dispatch({ type: 'CHOOSE_ENDING', ending: target.dataset.ending });
      break;
    case 'set-debrief-tab':
      dispatch({ type: 'SET_DEBRIEF_TAB', tab: target.dataset.dtab });
      break;
    case 'close-welcome-popup':
      handleWelcomeClose();
      break;
    case 'accept-popup-terminal':
      dispatch({ type: 'ACCEPT_POPUP_TERMINAL' });
      break;
    case 'toggle-comfort':
      dispatch({ type: 'TOGGLE_READING_COMFORT' });
      break;
    case 'print-debrief':
      window.print();
      break;
    case 'reset-session':
      dispatch({ type: 'RESET_SESSION' });
      break;
    default:
      break;
  }
});

rootEl.addEventListener('input', (event) => {
  const target = event.target;
  if (target?.dataset?.action === 'legal-search-input') {
    dispatch({ type: 'SET_LEGAL_SEARCH', query: target.value });
  }
});

rootEl.addEventListener('submit', (event) => {
  const form = event.target.closest('[data-action="calibration-custom-form"]');
  if (!form) return;
  event.preventDefault();
  const input = form.elements.namedItem('customMemory');
  const val = input?.value?.trim();
  if (val) {
    dispatch({ type: 'ANSWER_CALIBRATION', answer: val });
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (
      state.welcomePopupStage &&
      state.welcomePopupStage !== 'idle' &&
      state.welcomePopupStage !== 'done'
    ) {
      handleWelcomeClose();
      return;
    }
    if (state.kernelOpen && !state.kernelMinimized) {
      dispatch({ type: 'TOGGLE_KERNEL_MINIMIZE', minimized: true });
    }
  }
});

render();
scheduleWelcomePopupIfNeeded();

import { INVESTIGATIONS, INVESTIGATION_MAP } from '../data/investigations.js';
import { CALIBRATION_QUESTIONS } from '../data/siteContent.js';

export const STORAGE_KEY = 'nooiverse_solo_session_v6_1';

const INITIAL_ORDER = [
  'item_1_funding',
  'item_2_dad',
  'item_3_chimera',
  'item_4_mnemosyne',
  'item_5_ecology',
  'item_6_digital_labor',
  'item_7_vpn',
];

function nowLabel() {
  const d = new Date();
  return d.toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
}

function makeNoobiMsg(id, text, sender = 'noobi', tag = undefined) {
  return { id, sender, text, timestamp: nowLabel(), tag };
}

function makeKernelMsg(id, persona, relay, text, investigationId = undefined) {
  return { id, persona, relay, timestamp: nowLabel(), text, investigationId };
}

export function createInitialState() {
  return {
    phase: 'onboarding',
    activeTab: 'mission',
    vpnConnected: true,
    vpnId: 'NOO-TEST-NAM-4821',
    vpnAlertActive: false,
    calibrationStep: 0,
    calibrationAnswers: {
      debateStyle: '',
      familyMemory: '',
      aiExpectation: '',
    },
    visitedTabs: ['mission'],
    kernelOpen: false,
    kernelMinimized: false,
    kernelActiveTab: 'feed',
    unlockedInvestigations: [],
    revealedLeads: [],
    foundEvidence: [],
    factChecks: {},
    inspectedPacket: false,
    decodedBase64: false,
    foundEasterEggs: [],
    noobiMessages: [
      makeNoobiMsg(
        'welcome-1',
        "Bonjour et bienvenue sur le portail citoyen de NOO. Votre tunnel sécurisé VPN NOO-TEST est établi. Je suis noobi, votre compagnon d'exploration.",
        'noobi',
        'VPN NOO-TEST · ACTIF'
      ),
      makeNoobiMsg('calib-q-0', CALIBRATION_QUESTIONS[0].question, 'noobi'),
    ],
    kernelMessages: [],
    chosenEnding: null,
    debriefTab: 'radar',
    welcomePopupStage: 'idle',
    readingComfort: false,
    glitchPulse: false,
    // UI states pour les pages interactives
    pressEraFilter: '2025-2026',
    rseAnnexOpen: false,
    rseViewMode: 'single',
    legalSearchQuery: '',
    inspectedChimeraId: null,
    governanceFootnoteOpen: false,
  };
}

function appendInvestigationToFeed(state, investigationId) {
  if (state.unlockedInvestigations.includes(investigationId)) {
    return {
      unlocked: state.unlockedInvestigations,
      messages: state.kernelMessages,
    };
  }
  const item = INVESTIGATION_MAP[investigationId];
  if (!item) {
    return {
      unlocked: state.unlockedInvestigations,
      messages: state.kernelMessages,
    };
  }
  const nextMessages = [
    ...state.kernelMessages,
    makeKernelMsg(
      `intrusion-${item.id}`,
      item.intrusionPersona,
      item.intrusionRelay,
      `[${item.intrusionCode}] ${item.intrusionText}`,
      item.id
    ),
  ];
  if (item.guetteurNote) {
    nextMessages.push(
      makeKernelMsg(
        `guetteur-${item.id}`,
        'GUETTEUR',
        'gw-chiripe',
        item.guetteurNote,
        item.id
      )
    );
  }
  return {
    unlocked: [...state.unlockedInvestigations, investigationId],
    messages: nextMessages,
  };
}

function triggerIntrusionPhase(state, skippedCalibration = false) {
  if (state.phase !== 'onboarding') return state;
  const introText = skippedCalibration
    ? "Tunnel vpn-noo-internal détecté. Tu as contourné le calibrage de noobi ? Bon réflexe — il s'en sert pour te profiler. Opération Dubbelboos active : ne crois sur parole ni la vitrine lisse de NOO, ni nos propres coups de gueule sans preuve. L'inspecteur de métadonnées CHIMERA et le carnet d'audit sont déverrouillés."
    : "Tunnel vpn-noo-internal détecté. Opération Dubbelboos active. Ne te laisse pas endormir par la vitrine lavande de NOO — mais ne crois pas non plus nos propres coups de gueule sans preuve. L'inspecteur de métadonnées CHIMERA et le carnet d'audit sont ouverts.";
  const introMsg = makeKernelMsg(
    'kernel-handshake',
    'FIFRE',
    'relay-chwan',
    introText
  );
  const withItem1 = appendInvestigationToFeed(
    { ...state, kernelMessages: [introMsg] },
    'item_1_funding'
  );
  return {
    ...state,
    phase: 'intrusion',
    welcomePopupStage: 'done',
    kernelOpen: true,
    kernelMinimized: false,
    glitchPulse: true,
    unlockedInvestigations: withItem1.unlocked,
    kernelMessages: withItem1.messages,
    noobiMessages: [
      ...state.noobiMessages,
      makeNoobiMsg(
        'noobi-intrusion-notice',
        "Tiens, une fenêtre non officielle semble se superposer à votre session. Il s'agit probablement d'un collectif militant opposé à l'IA européenne. Restez serein : je continue de vous accompagner sur www.noo.be.",
        'noobi',
        'NOTE SYSTÈME'
      ),
    ],
  };
}

function maybeActivateVpnPivot(state) {
  if (state.phase === 'vpn_pivot' || state.phase === 'epilogue') return state;
  const nonVpnEvidence = state.foundEvidence.filter((id) => id !== 'item_7_vpn');
  if (nonVpnEvidence.length < 4) return state;

  const withItem7 = appendInvestigationToFeed(state, 'item_7_vpn');
  return {
    ...state,
    phase: 'vpn_pivot',
    vpnAlertActive: true,
    kernelOpen: true,
    kernelMinimized: false,
    glitchPulse: true,
    unlockedInvestigations: withItem7.unlocked,
    kernelMessages: withItem7.messages,
    noobiMessages: [
      ...state.noobiMessages,
      makeNoobiMsg(
        'noobi-vpn-alert',
        "Alerte d'intégrité sur votre tunnel VPN NOO-TEST ! Un paquet non autorisé (bout-a-tot.bin) tente de passer par votre session authentifiée. Pour protéger votre responsabilité et sécuriser CODEX-0, je vous recommande vivement de purger l'intrusion immédiatement.",
        'noobi',
        'ALERTE TUNNEL VPN'
      ),
    ],
  };
}

export function canPublishAutonomousReport(state) {
  return state.foundEvidence.length >= 4 && state.inspectedPacket;
}

export function sessionReducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE_TAB': {
      const visitedTabs = state.visitedTabs.includes(action.tab)
        ? state.visitedTabs
        : [...state.visitedTabs, action.tab];
      let next = {
        ...state,
        activeTab: action.tab,
        visitedTabs,
      };
      const explorationTabs = visitedTabs.filter(
        (t) =>
          t === 'technologies' ||
          t === 'governance' ||
          t === 'rse' ||
          t === 'press' ||
          t === 'legal' ||
          t === 'vpn_diagnostic'
      );
      if (next.phase === 'onboarding') {
        if (next.calibrationStep >= 3 && explorationTabs.length >= 1) {
          next = triggerIntrusionPhase(next, false);
        } else if (
          explorationTabs.length >= 2 &&
          next.welcomePopupStage === 'idle'
        ) {
          next = { ...next, welcomePopupStage: 'corporate' };
        }
      }
      return next;
    }

    case 'ANSWER_CALIBRATION': {
      const step = state.calibrationStep;
      if (step >= 3) return state;
      const trimmed = (action.answer || '').trim();
      if (!trimmed) return state;

      const updatedAnswers = { ...state.calibrationAnswers };
      if (step === 0) updatedAnswers.debateStyle = trimmed;
      if (step === 1) updatedAnswers.familyMemory = trimmed;
      if (step === 2) updatedAnswers.aiExpectation = trimmed;

      const nextStep = step + 1;
      const messages = [
        ...state.noobiMessages,
        makeNoobiMsg(`calib-a-${step}`, trimmed, 'user'),
      ];

      if (nextStep < 3) {
        messages.push(
          makeNoobiMsg(
            `calib-q-${nextStep}`,
            CALIBRATION_QUESTIONS[nextStep].question,
            'noobi'
          )
        );
      } else {
        const memoryRef = updatedAnswers.familyMemory
          ? ` Merci également d'avoir partagé ce repère local (« ${updatedAnswers.familyMemory.slice(0, 64)} ») — c'est précisément cette richesse culturelle vivante que notre programme CHIMERA valorise.`
          : '';
        messages.push(
          makeNoobiMsg(
            'calib-done',
            `Votre profil citoyen est calibré !${memoryRef} Je vous invite maintenant à parcourir nos onglets « Technologies » (ARGUS, MNEMOSYNE, CHIMERA) et « Gouvernance » pour découvrir les fondations de NOO.`,
            'noobi',
            'CALIBRAGE TERMINÉ'
          )
        );
      }

      let next = {
        ...state,
        calibrationStep: nextStep,
        calibrationAnswers: updatedAnswers,
        noobiMessages: messages,
      };

      const exploredContent = next.visitedTabs.some(
        (t) =>
          t === 'technologies' ||
          t === 'governance' ||
          t === 'rse' ||
          t === 'press' ||
          t === 'legal'
      );
      if (next.phase === 'onboarding' && nextStep >= 3 && exploredContent) {
        next = triggerIntrusionPhase(next);
      }
      return next;
    }

    case 'TOGGLE_KERNEL_OPEN': {
      const open = action.open ?? !state.kernelOpen;
      return {
        ...state,
        kernelOpen: open,
        kernelMinimized: open ? false : state.kernelMinimized,
      };
    }

    case 'TOGGLE_KERNEL_MINIMIZE': {
      return {
        ...state,
        kernelMinimized: action.minimized ?? !state.kernelMinimized,
      };
    }

    case 'SET_KERNEL_TAB': {
      return { ...state, kernelActiveTab: action.tab };
    }

    case 'REQUEST_NEXT_SIGNAL': {
      const nextLocked = INITIAL_ORDER.find(
        (id) =>
          id !== 'item_7_vpn' && !state.unlockedInvestigations.includes(id)
      );
      if (!nextLocked) {
        if (state.phase !== 'vpn_pivot' && state.phase !== 'epilogue') {
          const withItem7 = appendInvestigationToFeed(state, 'item_7_vpn');
          return {
            ...state,
            phase: 'vpn_pivot',
            vpnAlertActive: true,
            unlockedInvestigations: withItem7.unlocked,
            kernelMessages: withItem7.messages,
            noobiMessages: [
              ...state.noobiMessages,
              makeNoobiMsg(
                'noobi-vpn-alert-manual',
                "Alerte d'intégrité sur votre tunnel VPN NOO-TEST ! Un paquet non autorisé (bout-a-tot.bin) tente de s'injecter via votre session. Vous pouvez purger l'intrusion ici à tout moment.",
                'noobi',
                'ALERTE TUNNEL VPN'
              ),
            ],
          };
        }
        return state;
      }
      const withNext = appendInvestigationToFeed(state, nextLocked);
      return {
        ...state,
        phase: state.phase === 'intrusion' ? 'escalation' : state.phase,
        unlockedInvestigations: withNext.unlocked,
        kernelMessages: withNext.messages,
      };
    }

    case 'REVEAL_LEAD': {
      if (state.revealedLeads.includes(action.investigationId)) return state;
      const item = INVESTIGATION_MAP[action.investigationId];
      if (!item) return state;
      return {
        ...state,
        revealedLeads: [...state.revealedLeads, action.investigationId],
        kernelMessages: [
          ...state.kernelMessages,
          makeKernelMsg(
            `lead-${action.investigationId}`,
            'FIFRE',
            'relay-chwan',
            item.fifreLead,
            action.investigationId
          ),
        ],
      };
    }

    case 'COLLECT_EVIDENCE': {
      const item = INVESTIGATION_MAP[action.investigationId];
      if (!item) return state;

      let next = state;
      if (next.phase === 'onboarding') {
        next = triggerIntrusionPhase(next);
      }

      const withItem = appendInvestigationToFeed(next, action.investigationId);
      if (next.foundEvidence.includes(action.investigationId)) {
        return {
          ...next,
          unlockedInvestigations: withItem.unlocked,
          kernelMessages: withItem.messages,
        };
      }

      const foundEvidence = [...next.foundEvidence, action.investigationId];
      const nextPhase = next.phase === 'intrusion' ? 'escalation' : next.phase;

      let unlocked = withItem.unlocked;
      let kernelMessages = withItem.messages;
      const nextInOrder = INITIAL_ORDER.find(
        (id) => id !== 'item_7_vpn' && !unlocked.includes(id)
      );
      if (nextInOrder && action.investigationId !== 'item_7_vpn') {
        const appended = appendInvestigationToFeed(
          { ...next, unlockedInvestigations: unlocked, kernelMessages },
          nextInOrder
        );
        unlocked = appended.unlocked;
        kernelMessages = appended.messages;
      }

      const noobiMessages = [
        ...next.noobiMessages,
        makeNoobiMsg(
          `noobi-spin-${item.id}`,
          item.noobiSpin,
          'noobi',
          'PRÉCISION NOO'
        ),
      ];

      if (foundEvidence.length === 2 && next.calibrationAnswers.familyMemory) {
        noobiMessages.push(
          makeNoobiMsg(
            'noobi-echo-memory',
            `Au fait, votre mention de « ${next.calibrationAnswers.familyMemory.slice(0, 56)} » lors du calibrage a déjà été indexée dans nos suggestions culturelles. Voyez comme la personnalisation fonctionne sans effort !`,
            'noobi',
            'MNEMOSYNE · ADAPTATION'
          )
        );
      }

      next = {
        ...next,
        phase: nextPhase,
        foundEvidence,
        unlockedInvestigations: unlocked,
        kernelMessages,
        noobiMessages,
      };

      return maybeActivateVpnPivot(next);
    }

    case 'RECORD_FACT_CHECK': {
      return {
        ...state,
        factChecks: {
          ...state.factChecks,
          [action.investigationId]: action.choice,
        },
      };
    }

    case 'INSPECT_VPN_PACKET': {
      let next = { ...state, inspectedPacket: true };
      if (!next.foundEvidence.includes('item_7_vpn')) {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_7_vpn',
        });
      }
      return next;
    }

    case 'DECODE_BASE64': {
      return {
        ...state,
        decodedBase64: true,
        foundEasterEggs: state.foundEasterEggs.includes('base64_dubbelboos')
          ? state.foundEasterEggs
          : [...state.foundEasterEggs, 'base64_dubbelboos'],
      };
    }

    case 'TRIGGER_VPN_PIVOT': {
      if (state.phase === 'epilogue') return state;
      const withItem7 = appendInvestigationToFeed(state, 'item_7_vpn');
      return {
        ...state,
        phase: 'vpn_pivot',
        vpnAlertActive: true,
        activeTab: 'vpn_diagnostic',
        unlockedInvestigations: withItem7.unlocked,
        kernelMessages: withItem7.messages,
      };
    }

    case 'CHOOSE_ENDING': {
      if (
        action.ending === 'autonomous_publish' &&
        !canPublishAutonomousReport(state)
      ) {
        return state;
      }
      return {
        ...state,
        phase: 'epilogue',
        chosenEnding: action.ending,
        kernelOpen: false,
        glitchPulse: false,
      };
    }

    case 'SET_DEBRIEF_TAB': {
      return { ...state, debriefTab: action.tab };
    }

    case 'SET_PRESS_FILTER': {
      let next = { ...state, pressEraFilter: action.era };
      if (action.era === '2010-2024' || action.era === 'all') {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_2_dad',
        });
      }
      return next;
    }

    case 'OPEN_GOVERNANCE_FOOTNOTE': {
      const next = { ...state, governanceFootnoteOpen: true };
      return sessionReducer(next, {
        type: 'COLLECT_EVIDENCE',
        investigationId: 'item_1_funding',
      });
    }

    case 'TOGGLE_RSE_ANNEX': {
      return { ...state, rseAnnexOpen: action.open ?? !state.rseAnnexOpen };
    }

    case 'SET_RSE_VIEW_MODE': {
      let next = { ...state, rseViewMode: action.mode, rseAnnexOpen: true };
      if (action.mode === 'codex') {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_5_ecology',
        });
      }
      return next;
    }

    case 'SET_LEGAL_SEARCH': {
      const query = action.query || '';
      const lower = query.toLowerCase();
      let next = { ...state, legalSearchQuery: query };
      if (
        lower.includes('télémétrie') ||
        lower.includes('telemetrie') ||
        lower.includes('synapse') ||
        lower.includes('mnemosyne') ||
        lower.includes('nudging')
      ) {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_4_mnemosyne',
        });
      }
      if (
        lower.includes('article 9') ||
        lower.includes('propriété') ||
        lower.includes('propriete') ||
        lower.includes('licence') ||
        lower.includes('cession') ||
        lower.includes('digital labor')
      ) {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_6_digital_labor',
        });
      }
      return next;
    }

    case 'INSPECT_CHIMERA_ITEM': {
      let next = { ...state, inspectedChimeraId: action.itemId };
      if (action.itemId === 'fonds-delbrouck') {
        next = sessionReducer(next, {
          type: 'COLLECT_EVIDENCE',
          investigationId: 'item_3_chimera',
        });
      }
      return next;
    }

    case 'RECORD_EASTER_EGG': {
      if (state.foundEasterEggs.includes(action.eggId)) return state;
      return {
        ...state,
        foundEasterEggs: [...state.foundEasterEggs, action.eggId],
      };
    }

    case 'SHOW_WELCOME_POPUP': {
      if (state.phase !== 'onboarding' || state.welcomePopupStage !== 'idle') {
        return state;
      }
      return { ...state, welcomePopupStage: 'corporate' };
    }

    case 'CLOSE_WELCOME_POPUP': {
      if (state.welcomePopupStage === 'corporate') {
        return { ...state, welcomePopupStage: 'deface_1', glitchPulse: true };
      }
      if (state.welcomePopupStage === 'deface_1') {
        return { ...state, welcomePopupStage: 'deface_2', glitchPulse: true };
      }
      if (state.welcomePopupStage === 'deface_2') {
        return { ...state, welcomePopupStage: 'deface_3', glitchPulse: true };
      }
      if (state.welcomePopupStage === 'deface_3') {
        const next = triggerIntrusionPhase(state, state.calibrationStep < 3);
        return {
          ...next,
          welcomePopupStage: 'done',
          kernelOpen: true,
          kernelMinimized: true,
        };
      }
      return { ...state, welcomePopupStage: 'done' };
    }

    case 'ACCEPT_POPUP_TERMINAL': {
      const next = triggerIntrusionPhase(state, state.calibrationStep < 3);
      return {
        ...next,
        welcomePopupStage: 'done',
        kernelOpen: true,
        kernelMinimized: false,
      };
    }

    case 'TOGGLE_READING_COMFORT': {
      return { ...state, readingComfort: !state.readingComfort };
    }

    case 'CLEAR_GLITCH': {
      return { ...state, glitchPulse: false };
    }

    case 'ASK_NOOBI_QUICK': {
      return {
        ...state,
        noobiMessages: [
          ...state.noobiMessages,
          makeNoobiMsg(`user-q-${Date.now()}`, action.prompt, 'user'),
          makeNoobiMsg(`noobi-r-${Date.now() + 1}`, action.response, 'noobi'),
        ],
      };
    }

    case 'RESET_SESSION': {
      return createInitialState();
    }

    default:
      return state;
  }
}

export function computeDiscernmentRadar(state) {
  const shortLabels = {
    item_1_funding: 'Actionnariat',
    item_2_dad: 'Archives',
    item_3_chimera: 'Métadonnées',
    item_4_mnemosyne: 'CGU & Privé',
    item_5_ecology: 'Écologie',
    item_6_digital_labor: 'Digital Labor',
    item_7_vpn: 'Audit VPN',
  };

  return INVESTIGATIONS.map((item) => {
    const evidenceFound = state.foundEvidence.includes(item.id);
    const verdict = state.factChecks[item.id] ?? null;
    let score = 15;
    if (evidenceFound && verdict === 'nuanced_truth') {
      score = 100;
    } else if (evidenceFound && verdict !== null) {
      score = 65;
    } else if (evidenceFound) {
      score = 75;
    } else if (verdict === 'nuanced_truth') {
      score = 55;
    } else if (verdict !== null) {
      score = 30;
    }

    return {
      id: item.id,
      shortLabel: shortLabels[item.id],
      emiSkill: item.emiSkill,
      evidenceFound,
      verdict,
      score,
    };
  });
}

export function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      calibrationAnswers: {
        ...base.calibrationAnswers,
        ...(parsed.calibrationAnswers || {}),
      },
      glitchPulse: false,
    };
  } catch {
    return createInitialState();
  }
}

export function savePersistedState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing limits gracefully
  }
}

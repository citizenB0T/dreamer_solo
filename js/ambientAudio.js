/* ==========================================================================
   NOO (www.noo.be) — Syntonisation psycho-acoustique (Tone.js v15 + fallback WebAudio)
   - Précharge Tone.js silencieusement (sans jamais bloquer l'AudioContext avant un geste)
   - Démarre de façon immédiate et déterministe sur clic (bandeau cookies, bouton Syntonie,
     ou toute première interaction click / keydown / touchend)
   - Coupable à tout moment via le bouton "Syntonie" (préférence locale)
   ========================================================================== */

const AUDIO_PREF_KEY = 'noo_be_ambient_audio_v5';
const TOAST_SHOWN_KEY = 'noo_be_syntonie_toast_shown';
const TONE_CDN_URL = 'https://cdn.jsdelivr.net/npm/tone@15.0.4/build/Tone.js';

export const AMBIENT_CONFIG = {
  defaultEnabled: true,
  padChords: [
    ['D3', 'A3', 'E4', 'F#4'],
    ['B2', 'F#3', 'D4', 'A4'],
    ['G2', 'D3', 'A3', 'F#4'],
    ['A2', 'E3', 'B3', 'E4'],
  ],
  padChordsHz: [
    [146.83, 220.0, 329.63, 369.99],
    [123.47, 185.0, 293.66, 440.0],
    [98.0, 146.83, 220.0, 369.99],
    [110.0, 164.81, 246.94, 329.63],
  ],
  chimeNotes: ['A4', 'B4', 'D5', 'E5', 'F#5', 'A5'],
  chimeNotesHz: [440.0, 493.88, 587.33, 659.25, 739.99, 880.0],
  chordIntervalSeconds: 9.5,
  chimeIntervalSeconds: 4.2,
};

let toneLoadPromise = null;

function preloadToneLibrary() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(null);
  }
  if (window.Tone) return Promise.resolve(window.Tone);
  if (toneLoadPromise) return toneLoadPromise;

  toneLoadPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = TONE_CDN_URL;
    script.async = true;
    script.onload = () => resolve(window.Tone || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return toneLoadPromise;
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => window.setTimeout(() => resolve('timeout'), ms)),
  ]);
}

function createToneEngine(Tone) {
  let master = null;
  let delay = null;
  let chorus = null;
  let filter = null;
  let lfo = null;
  let padSynth = null;
  let chimeSynth = null;
  let chordTimer = null;
  let chimeTimer = null;
  let chordIndex = 1;
  let chimeStep = 1;

  return {
    name: 'Tone.js',

    async start() {
      const startRes = await withTimeout(Tone.start(), 350);
      if (startRes === 'timeout') return false;

      const ctx = typeof Tone.getContext === 'function' ? Tone.getContext() : null;
      if (ctx && ctx.state !== 'running') {
        await withTimeout(ctx.resume(), 250);
        if (ctx.state !== 'running') return false;
      }

      master = new Tone.Gain(0.0001).toDestination();

      delay = new Tone.FeedbackDelay({
        delayTime: 0.42,
        feedback: 0.36,
        wet: 0.4,
      }).connect(master);

      chorus = new Tone.Chorus({
        frequency: 0.22,
        delayTime: 4.0,
        depth: 0.35,
        wet: 0.32,
      })
        .connect(delay)
        .start();

      filter = new Tone.Filter({
        type: 'lowpass',
        frequency: 820,
        Q: 0.85,
      }).connect(chorus);

      lfo = new Tone.LFO({
        frequency: 0.08,
        min: 440,
        max: 1450,
      })
        .connect(filter.frequency)
        .start();

      padSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sine' },
        envelope: {
          attack: 1.2,
          decay: 1.0,
          sustain: 0.78,
          release: 3.8,
        },
        volume: -10,
      }).connect(filter);

      chimeSynth = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: {
          attack: 0.05,
          decay: 1.4,
          sustain: 0.0,
          release: 1.8,
        },
        volume: -18,
      }).connect(delay);

      // Accord et scintillement immédiats (indépendants de Tone.Transport)
      padSynth.triggerAttackRelease(AMBIENT_CONFIG.padChords[0], 9.0, undefined, 0.72);
      window.setTimeout(() => {
        if (!chimeSynth) return;
        try {
          chimeSynth.triggerAttackRelease(AMBIENT_CONFIG.chimeNotes[0], '2n', undefined, 0.42);
        } catch {
          // Ignore if already disposed
        }
      }, 900);

      chordIndex = 1;
      chimeStep = 1;

      chordTimer = window.setInterval(() => {
        if (!padSynth) return;
        try {
          const chord =
            AMBIENT_CONFIG.padChords[chordIndex % AMBIENT_CONFIG.padChords.length];
          padSynth.triggerAttackRelease(chord, 9.0, undefined, 0.68);
          chordIndex += 1;
        } catch {
          // Ignore transient scheduling error
        }
      }, AMBIENT_CONFIG.chordIntervalSeconds * 1000);

      chimeTimer = window.setInterval(() => {
        if (!chimeSynth) return;
        try {
          if (chimeStep % 3 !== 2) {
            const note =
              AMBIENT_CONFIG.chimeNotes[
                (chimeStep * 2 + chordIndex) % AMBIENT_CONFIG.chimeNotes.length
              ];
            chimeSynth.triggerAttackRelease(note, '2n', undefined, 0.42);
          }
          chimeStep += 1;
        } catch {
          // Ignore transient scheduling error
        }
      }, AMBIENT_CONFIG.chimeIntervalSeconds * 1000);

      master.gain.rampTo(0.55, 1.1);
      return true;
    },

    glitch() {
      if (!master) return;
      try {
        const now = Tone.now();
        // Micro-hachure sur la nappe (effet perte de paquets / injection flux)
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(0.55, now);
        master.gain.linearRampToValueAtTime(0.05, now + 0.045);
        master.gain.setValueAtTime(0.46, now + 0.13);
        master.gain.linearRampToValueAtTime(0.03, now + 0.19);
        master.gain.setValueAtTime(0.38, now + 0.31);
        master.gain.linearRampToValueAtTime(0.07, now + 0.38);
        master.gain.linearRampToValueAtTime(0.55, now + 0.68);

        // Léger décrochage de hauteur puis retour à la justesse
        if (padSynth) {
          padSynth.set({ detune: -44 });
          window.setTimeout(() => padSynth?.set({ detune: 28 }), 160);
          window.setTimeout(() => padSynth?.set({ detune: -14 }), 340);
          window.setTimeout(() => padSynth?.set({ detune: 0 }), 540);
        }

        // Deux micro-crépitements numériques filtrés + impulsion grave feutrée
        const glitchFilter = new Tone.Filter({
          type: 'bandpass',
          frequency: 1950,
          Q: 2.6,
        }).toDestination();
        const glitchGain = new Tone.Gain(0.0001).connect(glitchFilter);
        const noise = new Tone.Noise('white').connect(glitchGain);
        noise.start(now);
        glitchGain.gain.setValueAtTime(0.11, now + 0.02);
        glitchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        glitchGain.gain.setValueAtTime(0.09, now + 0.19);
        glitchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        noise.stop(now + 0.32);

        const sub = new Tone.Synth({
          oscillator: { type: 'sawtooth' },
          envelope: { attack: 0.005, decay: 0.09, sustain: 0, release: 0.08 },
          volume: -22,
        }).connect(glitchFilter);
        sub.triggerAttackRelease('F#2', 0.09, now + 0.02, 0.7);
        sub.triggerAttackRelease('C2', 0.11, now + 0.2, 0.65);

        window.setTimeout(() => {
          try {
            noise.dispose();
            sub.dispose();
            glitchGain.dispose();
            glitchFilter.dispose();
          } catch {
            /* noop */
          }
        }, 900);
      } catch {
        // Ignore transient Tone glitch error
      }
    },

    stop() {
      if (chordTimer !== null) {
        window.clearInterval(chordTimer);
        chordTimer = null;
      }
      if (chimeTimer !== null) {
        window.clearInterval(chimeTimer);
        chimeTimer = null;
      }
      if (!master) return;
      const closingMaster = master;
      const closingPad = padSynth;
      const closingChime = chimeSynth;
      const closingLfo = lfo;
      const closingFilter = filter;
      const closingChorus = chorus;
      const closingDelay = delay;
      master = null;
      padSynth = null;
      chimeSynth = null;
      lfo = null;
      filter = null;
      chorus = null;
      delay = null;

      try {
        closingMaster.gain.rampTo(0.0001, 0.6);
      } catch {
        // Ignore ramp error
      }
      window.setTimeout(() => {
        try {
          closingPad?.releaseAll();
          closingPad?.dispose();
          closingChime?.dispose();
          closingLfo?.stop();
          closingLfo?.dispose();
          closingFilter?.dispose();
          closingChorus?.dispose();
          closingDelay?.dispose();
          closingMaster?.dispose();
        } catch {
          // Ignore cleanup errors
        }
      }, 680);
    },
  };
}

/**
 * Fallback Web Audio API natif évolutif (zéro dépendance réseau, démarrage synchrone)
 */
function createNativeFallbackEngine() {
  let ctx = null;
  let master = null;
  let filter = null;
  let lfo = null;
  let chordTimer = null;
  let chimeTimer = null;
  let chordIndex = 0;
  let chimeStep = 0;

  const triggerChord = (freqs) => {
    if (!ctx || !filter || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    freqs.forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(hz, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 1.3);
      gain.gain.setValueAtTime(0.08, now + 7.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 10.6);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 10.8);
    });
  };

  const triggerChime = (hz) => {
    if (!ctx || !master || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 2.0);
  };

  return {
    name: 'WebAudio natif',

    async start() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      if (ctx.state !== 'running') {
        await withTimeout(ctx.resume(), 350);
      }
      if (ctx.state !== 'running') {
        try {
          await ctx.close();
        } catch {
          // Ignore
        }
        ctx = null;
        return false;
      }

      master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(760, ctx.currentTime);
      filter.connect(master);

      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.075, ctx.currentTime);
      lfoGain.gain.setValueAtTime(280, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      chordIndex = 0;
      chimeStep = 0;

      triggerChord(AMBIENT_CONFIG.padChordsHz[0]);
      chordIndex = 1;

      window.setTimeout(() => {
        triggerChime(AMBIENT_CONFIG.chimeNotesHz[0]);
      }, 900);

      chordTimer = window.setInterval(() => {
        const chord =
          AMBIENT_CONFIG.padChordsHz[chordIndex % AMBIENT_CONFIG.padChordsHz.length];
        triggerChord(chord);
        chordIndex += 1;
      }, AMBIENT_CONFIG.chordIntervalSeconds * 1000);

      chimeTimer = window.setInterval(() => {
        if (chimeStep % 3 !== 2) {
          const hz =
            AMBIENT_CONFIG.chimeNotesHz[
              (chimeStep * 2 + chordIndex) % AMBIENT_CONFIG.chimeNotesHz.length
            ];
          triggerChime(hz);
        }
        chimeStep += 1;
      }, AMBIENT_CONFIG.chimeIntervalSeconds * 1000);

      master.gain.exponentialRampToValueAtTime(0.45, ctx.currentTime + 1.1);
      return true;
    },

    glitch() {
      if (!ctx || !master || ctx.state !== 'running') return;
      try {
        const now = ctx.currentTime;
        // Micro-hachure sur le gain principal
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(0.45, now);
        master.gain.linearRampToValueAtTime(0.05, now + 0.045);
        master.gain.setValueAtTime(0.38, now + 0.13);
        master.gain.linearRampToValueAtTime(0.03, now + 0.19);
        master.gain.setValueAtTime(0.32, now + 0.31);
        master.gain.linearRampToValueAtTime(0.06, now + 0.38);
        master.gain.linearRampToValueAtTime(0.45, now + 0.68);

        // Balayage brusque du filtre passe-bas
        if (filter) {
          filter.frequency.cancelScheduledValues(now);
          filter.frequency.setValueAtTime(2400, now + 0.02);
          filter.frequency.exponentialRampToValueAtTime(240, now + 0.22);
          filter.frequency.exponentialRampToValueAtTime(760, now + 0.65);
        }

        // Deux courtes trames de bruit filtré (craquement numérique sobre)
        const bufferSize = Math.floor(ctx.sampleRate * 0.28);
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i += 1) {
          data[i] = (Math.random() * 2 - 1) * 0.6;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1900, now);
        bp.Q.setValueAtTime(2.4, now);

        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.0001, now);
        ng.gain.setValueAtTime(0.11, now + 0.02);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        ng.gain.setValueAtTime(0.09, now + 0.19);
        ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

        noise.connect(bp);
        bp.connect(ng);
        ng.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.28);

        // Micro-impulsion grave
        const sub = ctx.createOscillator();
        const sg = ctx.createGain();
        sub.type = 'sawtooth';
        sub.frequency.setValueAtTime(92, now + 0.02);
        sub.frequency.setValueAtTime(65, now + 0.2);
        sg.gain.setValueAtTime(0.0001, now);
        sg.gain.linearRampToValueAtTime(0.07, now + 0.03);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        sub.connect(bp);
        bp.connect(sg);
        sg.connect(ctx.destination);
        sub.start(now + 0.02);
        sub.stop(now + 0.3);
      } catch {
        // Ignore transient native glitch error
      }
    },

    stop() {
      if (chordTimer !== null) {
        window.clearInterval(chordTimer);
        chordTimer = null;
      }
      if (chimeTimer !== null) {
        window.clearInterval(chimeTimer);
        chimeTimer = null;
      }
      if (!ctx || !master) return;
      try {
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
      } catch {
        // Ignore
      }
      const closingCtx = ctx;
      const closingLfo = lfo;
      ctx = null;
      master = null;
      filter = null;
      lfo = null;
      window.setTimeout(() => {
        try {
          closingLfo?.stop();
        } catch {
          /* noop */
        }
        try {
          closingCtx.close();
        } catch {
          /* noop */
        }
      }, 620);
    },
  };
}

let triggerAudioUnlockFn = null;
let triggerSyntonieGlitchFn = null;
let triggerTabRecallPingFn = null;

export function unlockAmbientAudio() {
  if (typeof triggerAudioUnlockFn === 'function') {
    triggerAudioUnlockFn();
  }
}

/**
 * Glitch discret sur la syntonie (sonore si active + micro-vacillement sur la pastille)
 */
export function playSyntonieGlitch() {
  if (typeof triggerSyntonieGlitchFn === 'function') {
    triggerSyntonieGlitchFn();
  }
}

/**
 * Rappel sonore discret unique quand l'utilisateur a changé d'onglet (uniquement si Syntonie est active)
 */
export function playTabRecallPing() {
  if (typeof triggerTabRecallPingFn === 'function') {
    triggerTabRecallPingFn();
  }
}

/**
 * Micro-signal discret de handshake tunnel (2 impulsions feutrées, sans couper Syntonie α)
 */
export function playTunnelSignal() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const run = () => {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);
      filter.connect(master);

      const tones = [
        { freq: 392.0, start: 0.02, dur: 0.14, peak: 0.14 },
        { freq: 523.25, start: 0.19, dur: 0.28, peak: 0.12 },
      ];

      tones.forEach(({ freq, start, dur, peak }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + start);
        g.gain.setValueAtTime(0.0001, now + start);
        g.gain.linearRampToValueAtTime(peak, now + start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(g);
        g.connect(filter);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.03);
      });

      master.gain.linearRampToValueAtTime(0.75, now + 0.03);
      window.setTimeout(() => {
        try {
          ctx.close();
        } catch {
          /* noop */
        }
      }, 700);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(run).catch(() => {});
    } else {
      run();
    }
  } catch {
    // Ignorer silencieusement si l'audio est indisponible
  }
}

export function initAmbientAudio() {
  const buttons = [...document.querySelectorAll('[data-audio-toggle]')];
  if (!buttons.length) return;

  // Précharger Tone.js en arrière-plan (sans toucher à l'AudioContext avant un geste)
  preloadToneLibrary();

  let userMuted = false;
  try {
    userMuted = window.localStorage.getItem(AUDIO_PREF_KEY) === 'off';
  } catch {
    userMuted = false;
  }

  let active = false;
  let starting = false;
  let engine = null;
  let toastTimer = null;

  const syncButtons = () => {
    buttons.forEach((btn) => {
      btn.classList.toggle('is-playing', active);
      btn.classList.toggle('is-loading', starting);
      btn.setAttribute('aria-pressed', String(active));
      const label = btn.querySelector('.audio-toggle-label');
      if (label) {
        label.textContent = starting ? 'Calibrage…' : active ? 'Syntonie α' : 'Syntonie';
      }
      btn.title = active
        ? 'Suspendre la syntonisation psycho-acoustique noo+'
        : 'Activer la syntonisation psycho-acoustique noo+ (modulation d’alignement cognitif)';
    });
  };

  const showCalibrationToast = (force = false) => {
    try {
      if (!force && window.sessionStorage.getItem(TOAST_SHOWN_KEY)) return;
      window.sessionStorage.setItem(TOAST_SHOWN_KEY, '1');
    } catch {
      // Ignore
    }
    let toast = document.getElementById('syntonie-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'syntonie-toast';
      toast.className = 'toast-lang';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML =
      'Syntonisation psycho-acoustique <span class="nooplus-wordmark">noo+</span> engagée — Paysage neuro-harmonique calibré pour la clarté attentionnelle.';
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.remove(), 3800);
  };

  const detachGestureUnlock = () => {
    window.removeEventListener('click', handleFirstGesture, true);
    window.removeEventListener('keydown', handleFirstGesture, true);
    window.removeEventListener('touchend', handleFirstGesture, true);
  };

  const startAudioNow = async ({ fromManualToggle = false } = {}) => {
    if (active || starting) return active;
    starting = true;
    syncButtons();

    let started = false;

    // 1. Tenter Tone.js si déjà prêt (avec son propre try/catch isolé)
    if (window.Tone) {
      try {
        const toneEng = createToneEngine(window.Tone);
        started = await toneEng.start();
        if (started) {
          engine = toneEng;
          console.info('[NOO Syntonie] Moteur actif : Tone.js');
        }
      } catch (err) {
        console.warn('[NOO Syntonie] Tone.js indisponible, bascule Web Audio natif :', err);
        started = false;
      }
    }

    // 2. Fallback garanti Web Audio natif évolutif
    if (!started) {
      try {
        const nativeEng = createNativeFallbackEngine();
        started = await nativeEng.start();
        if (started) {
          engine = nativeEng;
          console.info('[NOO Syntonie] Moteur actif : WebAudio natif');
        }
      } catch (err) {
        console.warn('[NOO Syntonie] Impossible d’initialiser l’audio :', err);
        started = false;
      }
    }

    active = Boolean(started);
    starting = false;

    if (active) {
      detachGestureUnlock();
      showCalibrationToast(fromManualToggle);
    } else {
      engine = null;
    }

    syncButtons();
    return active;
  };

  const stopAudioNow = () => {
    active = false;
    engine?.stop();
    engine = null;
    syncButtons();
  };

  function handleFirstGesture(event) {
    if (userMuted || active) {
      detachGestureUnlock();
      return;
    }
    if (starting) return;
    if (event.target?.closest?.('[data-audio-toggle]')) return;
    startAudioNow({ fromManualToggle: false });
  }

  const toggle = async () => {
    if (starting) return;
    if (active) {
      userMuted = true;
      detachGestureUnlock();
      stopAudioNow();
      try {
        window.localStorage.setItem(AUDIO_PREF_KEY, 'off');
      } catch {
        // Ignore
      }
      return;
    }

    userMuted = false;
    try {
      window.localStorage.setItem(AUDIO_PREF_KEY, 'on');
    } catch {
      // Ignore
    }
    await startAudioNow({ fromManualToggle: true });
  };

  buttons.forEach((btn) => btn.addEventListener('click', toggle));
  syncButtons();

  triggerAudioUnlockFn = () => {
    if (userMuted || active || starting) return;
    startAudioNow({ fromManualToggle: false });
  };

  triggerSyntonieGlitchFn = () => {
    if (active && engine && typeof engine.glitch === 'function') {
      engine.glitch();
    }
    buttons.forEach((btn) => {
      btn.classList.add('is-glitching');
      const label = btn.querySelector('.audio-toggle-label');
      if (label && active) {
        label.textContent = 'Synton¡e //';
      }
    });
    window.setTimeout(() => {
      buttons.forEach((btn) => btn.classList.remove('is-glitching'));
      syncButtons();
    }, 680);
  };

  triggerTabRecallPingFn = () => {
    if (!active) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state !== 'running') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.connect(ctx.destination);

      const notes = [
        { freq: 659.25, start: 0.02, dur: 0.16, peak: 0.085 },
        { freq: 493.88, start: 0.22, dur: 0.28, peak: 0.075 },
      ];
      notes.forEach(({ freq, start, dur, peak }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(peak, now + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(gain);
        gain.connect(filter);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.04);
      });
      window.setTimeout(() => {
        try {
          ctx.close();
        } catch {
          /* noop */
        }
      }, 650);
    } catch {
      // Ignorer silencieusement
    }
  };

  if (!userMuted && AMBIENT_CONFIG.defaultEnabled) {
    window.addEventListener('click', handleFirstGesture, true);
    window.addEventListener('keydown', handleFirstGesture, true);
    window.addEventListener('touchend', handleFirstGesture, true);
  }
}

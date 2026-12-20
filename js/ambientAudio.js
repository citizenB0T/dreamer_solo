/* ==========================================================================
   NOO (www.noo.be) — Ambiance sonore zen / numérique (Tone.js + fallback WebAudio)
   Nappe harmonique douce (Dmaj9) + rares scintillements synaptiques discrets
   ========================================================================== */

const AUDIO_PREF_KEY = 'noo_be_ambient_audio_v1';
const TONE_CDN_URL = 'https://cdn.jsdelivr.net/npm/tone@15.0.4/build/Tone.js';

export const AMBIENT_CONFIG = {
  padChords: [
    ['D3', 'A3', 'E4', 'F#4'],
    ['B2', 'F#3', 'D4', 'A4'],
    ['G2', 'D3', 'A3', 'F#4'],
    ['A2', 'E3', 'B3', 'E4'],
  ],
  chimeNotes: ['A4', 'B4', 'D5', 'E5', 'F#5', 'A5'],
  chordIntervalSeconds: 10,
  chimeIntervalSeconds: 4.5,
};

let toneLoadPromise = null;

function loadToneLibrary() {
  if (typeof window !== 'undefined' && window.Tone) {
    return Promise.resolve(window.Tone);
  }
  if (toneLoadPromise) return toneLoadPromise;

  toneLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = TONE_CDN_URL;
    script.async = true;
    script.onload = () => {
      if (window.Tone) {
        resolve(window.Tone);
      } else {
        reject(new Error('Tone.js indisponible après chargement'));
      }
    };
    script.onerror = () => reject(new Error('Échec de chargement CDN Tone.js'));
    document.head.appendChild(script);
  });

  return toneLoadPromise;
}

function createToneEngine(Tone) {
  let master = null;
  let padSynth = null;
  let chimeSynth = null;
  let filter = null;
  let lfo = null;
  let chorus = null;
  let reverb = null;
  let delay = null;
  let chordLoop = null;
  let chimeLoop = null;
  let chordIndex = 0;
  let chimeStep = 0;

  return {
    async start() {
      await Tone.start();

      master = new Tone.Gain(0.0001).toDestination();
      reverb = new Tone.Reverb({ decay: 7.5, wet: 0.62 }).connect(master);
      chorus = new Tone.Chorus({
        frequency: 0.22,
        delayTime: 4.5,
        depth: 0.35,
        wet: 0.35,
      })
        .connect(reverb)
        .start();

      filter = new Tone.Filter({
        type: 'lowpass',
        frequency: 620,
        Q: 0.9,
      }).connect(chorus);

      lfo = new Tone.LFO({
        frequency: 0.06,
        min: 340,
        max: 1150,
      })
        .connect(filter.frequency)
        .start();

      padSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sine' },
        envelope: {
          attack: 3.4,
          decay: 1.5,
          sustain: 0.72,
          release: 4.8,
        },
        volume: -18,
      }).connect(filter);

      delay = new Tone.FeedbackDelay({
        delayTime: '4n.',
        feedback: 0.32,
        wet: 0.4,
      }).connect(reverb);

      chimeSynth = new Tone.Synth({
        oscillator: { type: 'triangle' },
        envelope: {
          attack: 0.14,
          decay: 1.8,
          sustain: 0.0,
          release: 2.2,
        },
        volume: -28,
      }).connect(delay);

      chordIndex = 0;
      chimeStep = 0;

      chordLoop = new Tone.Loop((time) => {
        const chord =
          AMBIENT_CONFIG.padChords[chordIndex % AMBIENT_CONFIG.padChords.length];
        padSynth.triggerAttackRelease(chord, 9.2, time, 0.55);
        chordIndex += 1;
      }, AMBIENT_CONFIG.chordIntervalSeconds).start(0);

      chimeLoop = new Tone.Loop((time) => {
        // Espace organique : une note cristalline douce sur deux temps environ
        if (chimeStep % 3 !== 1) {
          const note =
            AMBIENT_CONFIG.chimeNotes[
              (chimeStep * 2 + chordIndex) % AMBIENT_CONFIG.chimeNotes.length
            ];
          chimeSynth.triggerAttackRelease(note, '2n', time + 0.35, 0.35);
        }
        chimeStep += 1;
      }, AMBIENT_CONFIG.chimeIntervalSeconds).start(2.2);

      Tone.getTransport().start();
      master.gain.rampTo(0.32, 2.2);
    },

    stop() {
      if (!master) return;
      try {
        master.gain.rampTo(0.0001, 0.85);
      } catch {
        // Ignore ramp error
      }
      window.setTimeout(() => {
        try {
          chordLoop?.stop();
          chordLoop?.dispose();
          chimeLoop?.stop();
          chimeLoop?.dispose();
          padSynth?.releaseAll();
          padSynth?.dispose();
          chimeSynth?.dispose();
          lfo?.stop();
          lfo?.dispose();
          filter?.dispose();
          chorus?.dispose();
          delay?.dispose();
          reverb?.dispose();
          master?.dispose();
        } catch {
          // Ignore cleanup errors
        }
        master = null;
      }, 920);
    },
  };
}

/**
 * Fallback Web Audio API natif si le CDN Tone.js est bloqué hors-ligne / pare-feu
 */
function createNativeFallbackEngine() {
  let ctx = null;
  let master = null;
  let oscs = [];
  let lfo = null;

  return {
    async start() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
      await ctx.resume();

      master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(580, ctx.currentTime);
      filter.connect(master);

      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.07, ctx.currentTime);
      lfoGain.gain.setValueAtTime(220, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      // Accord Dmaj9 doux (D3, A3, E4, F#4)
      const freqs = [146.83, 220.0, 329.63, 369.99];
      oscs = freqs.map((hz, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        g.gain.setValueAtTime(0.06, ctx.currentTime);
        osc.connect(g);
        g.connect(filter);
        osc.start();
        return osc;
      });

      master.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 2.0);
    },

    stop() {
      if (!ctx || !master) return;
      try {
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);
      } catch {
        // Ignore
      }
      const closingCtx = ctx;
      const closingOscs = oscs;
      const closingLfo = lfo;
      ctx = null;
      master = null;
      oscs = [];
      lfo = null;
      window.setTimeout(() => {
        closingOscs.forEach((o) => {
          try { o.stop(); } catch { /* noop */ }
        });
        try { closingLfo?.stop(); } catch { /* noop */ }
        try { closingCtx.close(); } catch { /* noop */ }
      }, 780);
    },
  };
}

export function initAmbientAudio() {
  const buttons = [...document.querySelectorAll('[data-audio-toggle]')];
  if (!buttons.length) return;

  let active = false;
  let loading = false;
  let engine = null;

  const syncButtons = () => {
    buttons.forEach((btn) => {
      btn.classList.toggle('is-playing', active);
      btn.classList.toggle('is-loading', loading);
      btn.setAttribute('aria-pressed', String(active));
      const label = btn.querySelector('.audio-toggle-label');
      if (label) {
        label.textContent = loading ? 'Calibrage…' : active ? 'Syntonie α' : 'Syntonie';
      }
      btn.title = active
        ? 'Suspendre la syntonisation psycho-acoustique noo+'
        : 'Activer la syntonisation psycho-acoustique noo+ (modulation d’alignement cognitif)';
    });
  };

  let toastTimer = null;
  const showCalibrationToast = () => {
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

  const toggle = async () => {
    if (loading) return;

    if (active) {
      active = false;
      engine?.stop();
      engine = null;
      try {
        window.localStorage.setItem(AUDIO_PREF_KEY, 'off');
      } catch {
        // Ignore
      }
      if (active) showCalibrationToast();
      syncButtons();
      return;
    }

    loading = true;
    syncButtons();

    try {
      const Tone = await loadToneLibrary();
      engine = createToneEngine(Tone);
      await engine.start();
      active = true;
    } catch {
      try {
        engine = createNativeFallbackEngine();
        await engine.start();
        active = true;
      } catch {
        active = false;
      }
    } finally {
      loading = false;
      try {
        if (active) window.localStorage.setItem(AUDIO_PREF_KEY, 'on');
      } catch {
        // Ignore
      }
      if (active) showCalibrationToast();
      syncButtons();
    }
  };

  buttons.forEach((btn) => btn.addEventListener('click', toggle));

  // Si l'utilisateur avait déjà activé la nappe sur une autre page,
  // reprendre discrètement dès la première interaction sur la nouvelle page
  let preferredOn = false;
  try {
    preferredOn = window.localStorage.getItem(AUDIO_PREF_KEY) === 'on';
  } catch {
    preferredOn = false;
  }

  if (preferredOn) {
    const resumeOnce = (e) => {
      if (e.target.closest?.('[data-audio-toggle]')) return;
      if (!active && !loading) {
        toggle();
      }
    };
    window.addEventListener('pointerdown', resumeOnce, { once: true });
  }

  syncButtons();
}

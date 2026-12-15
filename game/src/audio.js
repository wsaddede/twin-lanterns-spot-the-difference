// Twin Lanterns — tiny WebAudio synth: every sound is generated, no audio files.
'use strict';
const SoundBox = (() => {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gain, slideTo) {
    if (!ctx || muted) return; // never create a context before a user gesture
    const ac = ctx;
    const t = ac.currentTime + start;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain || 0.16, t + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  return {
    unlock() { ensureContext(); },
    toggleMute() { muted = !muted; return muted; },
    isMuted() { return muted; },
    click() { tone(660, 0, 0.07, 'triangle', 0.08); },
    found(combo) {
      const base = 523 * Math.pow(1.059, Math.min(combo - 1, 7));
      tone(base, 0, 0.16, 'sine', 0.18);
      tone(base * 1.25, 0.07, 0.16, 'sine', 0.18);
      tone(base * 1.5, 0.14, 0.24, 'triangle', 0.16);
    },
    wrong() { tone(196, 0, 0.22, 'sawtooth', 0.07, 130); },
    hint() { tone(1175, 0, 0.3, 'sine', 0.12, 1760); tone(1568, 0.1, 0.3, 'sine', 0.08); },
    win() {
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
        tone(f, i * 0.13, 0.34, 'triangle', 0.16));
    },
    star(i) { tone(880 * Math.pow(1.335, i), 0, 0.3, 'sine', 0.14); },
    levelStart() {
      tone(392, 0, 0.18, 'triangle', 0.12);
      tone(523, 0.1, 0.18, 'triangle', 0.12);
      tone(659, 0.2, 0.26, 'triangle', 0.12);
    },
  };
})();

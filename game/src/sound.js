// Tiny generated sounds: no audio files, just an oscillator and a little
// envelope, so every click, pickup and triumph has a voice of its own.

let audio = null;

function context() {
  if (audio) return audio;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  } catch {
    return null;
  }
  return audio;
}

/** Play one soft tone: `freq` Hz for `seconds`, fading out. */
export function tone(state, freq, seconds = 0.12, type = 'sine', volume = 0.08) {
  if (state.muted) return;
  const ctx = context();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + seconds);
  } catch {
    // Sound is garnish; a silent browser still plays the game.
  }
}

export function clickSound(state) {
  tone(state, 660, 0.06, 'triangle', 0.05);
}

export function pickupSound(state) {
  tone(state, 880, 0.1, 'sine', 0.07);
  setTimeout(() => tone(state, 1320, 0.14, 'sine', 0.06), 70);
}

export function unlockSound(state) {
  tone(state, 220, 0.16, 'square', 0.05);
  setTimeout(() => tone(state, 330, 0.2, 'square', 0.05), 110);
}

export function winSound(state) {
  [523, 659, 784, 1046].forEach((freq, i) => {
    setTimeout(() => tone(state, freq, 0.3, 'sine', 0.08), i * 130);
  });
}

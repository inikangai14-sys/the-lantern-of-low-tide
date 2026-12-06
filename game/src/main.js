// Bootstrapping and the frame loop for The Lantern of Low Tide: size the
// canvas to the window, keep the 1280x720 scene letterboxed, stage a
// ?shot= scene when asked, and repaint on every animation frame.

import { createState } from './state.js';
import { draw } from './render.js';
import { handleClick, handleKey, trackHover } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const state = createState();
window.__game = state; // the playtest hook: the harness reads the live state.

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state);
  state.time = 2.5; // a settled moment: the sea mid-shimmer, the gull mid-bob.
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  canvas.width = 1280;
  canvas.height = 720;
  canvas.style.width = `${Math.floor(1280 * scale)}px`;
  canvas.style.height = `${Math.floor(720 * scale)}px`;
}

fitCanvas();
window.addEventListener('resize', fitCanvas);
canvas.addEventListener('pointermove', (event) => trackHover(canvas, state, event));
canvas.addEventListener('click', (event) => handleClick(canvas, state, event));
window.addEventListener('keydown', (event) => handleKey(state, event));

let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  state.time += dt;
  draw(ctx, canvas, state);
  if (state.dialogue) {
    const line = state.dialogue.speaker
      ? `${state.dialogue.speaker}: ${state.dialogue.text}`
      : state.dialogue.text;
    if (status.textContent !== line) status.textContent = line;
  }
  if (shot && !window.__shotReady) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

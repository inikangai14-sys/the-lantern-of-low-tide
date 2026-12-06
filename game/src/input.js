// Pointer and keyboard input: where the mouse is in scene coordinates,
// which hotspot it rests on, and what a click means (inventory first, then
// the scene). The canvas cursor always promises what the click will do.

import { hotspotAt, hotspotLabel } from './hotspots.js';
import { slotAt } from './inventory.js';
import { applyClick } from './puzzle.js';
import { createState } from './state.js';
import { clickSound, pickupSound, unlockSound, winSound } from './sound.js';

/** Convert a pointer event to logical scene coordinates (1280x720). */
export function toScene(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

/** Refresh the hovered hotspot and the pointer's label. */
export function trackHover(canvas, state, event) {
  const { x, y } = toScene(canvas, event);
  const hotspot = state.screen === 'play' ? hotspotAt(x, y) : null;
  state.hover = hotspot ? hotspot.id : null;
  canvas.style.cursor = hotspot ? 'pointer' : 'default';
  canvas.dataset.hoverLabel = hotspot ? hotspotLabel(hotspot, state) : '';
}

/** Handle a click anywhere on the canvas. */
export function handleClick(canvas, state, event) {
  const { x, y } = toScene(canvas, event);

  if (state.screen === 'title') {
    state.screen = 'play';
    state.dialogue = {
      speaker: 'Olan',
      text: 'The great lamp is dark, child, and the Tide Festival starts at moonrise. Without her light no boat finds the harbour. Will you help an old keeper?',
    };
    state.flags.metOlan = true;
    clickSound(state);
    return;
  }

  if (state.screen === 'win') {
    // A fresh night: start the tale over from a clean state.
    const next = createState();
    next.time = state.time;
    Object.assign(state, next);
    return;
  }

  // Inventory slots first: arming an item, or putting it away.
  if (y >= 656) {
    const index = slotAt(state, x, y);
    if (index >= 0) {
      const id = state.inventory[index];
      state.selected = state.selected === id ? null : id;
      clickSound(state);
    }
    return;
  }

  const hotspot = hotspotAt(x, y);
  if (!hotspot) {
    state.selected = null;
    return;
  }
  const before = state.flags.lampLit;
  applyClick(state, hotspot.id);
  if (state.flags.lampLit && !before) winSound(state);
  else if (hotspot.id === 'door' && state.flags.doorUnlocked) unlockSound(state);
  else if (hotspot.id === 'boat' || hotspot.id === 'crate') pickupSound(state);
  else clickSound(state);
}

/** Handle keys: 1-3 arm inventory items, Esc puts the item away. */
export function handleKey(state, event) {
  if (event.key === 'Escape') {
    state.selected = null;
    return;
  }
  if (state.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    state.screen = 'play';
    return;
  }
  const index = ['1', '2', '3'].indexOf(event.key);
  if (index >= 0 && index < state.inventory.length) {
    const id = state.inventory[index];
    state.selected = state.selected === id ? null : id;
  }
}

// The inventory strip along the bottom of the screen: what Mira carries,
// drawn as little painted icons in wooden slots. Clicking a slot arms that
// item for the next click in the scene.

import { ITEMS } from './state.js';

export const STRIP = { x: 0, y: 656, w: 1280, h: 64, slot: 56, gap: 10, firstX: 24 };

/** The screen rectangle of inventory slot `index` (0-based). */
export function slotRect(index) {
  return {
    x: STRIP.firstX + index * (STRIP.slot + STRIP.gap),
    y: STRIP.y + 4,
    w: STRIP.slot,
    h: STRIP.slot,
  };
}

/** Which inventory index sits under point (x, y), or -1. */
export function slotAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

function drawKeyIcon(ctx, x, y) {
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + 18, y + 18, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 25, y + 24);
  ctx.lineTo(x + 40, y + 38);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 32);
  ctx.lineTo(x + 40, y + 27);
  ctx.moveTo(x + 38, y + 36);
  ctx.lineTo(x + 44, y + 31);
  ctx.stroke();
}

function drawOilIcon(ctx, x, y) {
  ctx.fillStyle = '#b8c4cc';
  ctx.beginPath();
  ctx.moveTo(x + 12, y + 20);
  ctx.lineTo(x + 34, y + 20);
  ctx.lineTo(x + 38, y + 44);
  ctx.lineTo(x + 8, y + 44);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a97a0';
  ctx.fillRect(x + 18, y + 12, 10, 9);
  ctx.strokeStyle = '#8a97a0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 22);
  ctx.quadraticCurveTo(x + 46, y + 16, x + 44, y + 8);
  ctx.stroke();
  ctx.fillStyle = '#e8a13a';
  ctx.fillRect(x + 12, y + 34, 22, 4);
}

function drawTinderIcon(ctx, x, y) {
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(x + 10, y + 26, 30, 16);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(x + 10, y + 26, 30, 4);
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(x + 34, y + 26);
  ctx.lineTo(x + 46, y + 14);
  ctx.lineTo(x + 48, y + 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.moveTo(x + 46, y + 12);
  ctx.lineTo(x + 50, y + 4);
  ctx.lineTo(x + 52, y + 12);
  ctx.closePath();
  ctx.fill();
}

const ICONS = { key: drawKeyIcon, oil: drawOilIcon, tinder: drawTinderIcon };

/** Paint the strip and its slots for the current inventory. */
export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(24, 16, 10, 0.88)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 2);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Satchel', STRIP.firstX, STRIP.y - 14 + 4);
  for (let i = 0; i < state.inventory.length; i += 1) {
    const id = state.inventory[i];
    const r = slotRect(i);
    ctx.fillStyle = state.selected === id ? '#8a6a2a' : '#3a2c1c';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = state.selected === id ? '#ffd98a' : '#c9a86a';
    ctx.lineWidth = state.selected === id ? 3 : 1.5;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ICONS[id](ctx, r.x + 4, r.y + 4);
  }
  // The armed item's name, so the player always knows what a click will do.
  if (state.selected) {
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText(`Holding: ${ITEMS[state.selected].name} — click a hotspot to use it (Esc to put it away)`, 250, STRIP.y + STRIP.h / 2);
  } else if (state.inventory.length === 0) {
    ctx.fillStyle = '#a89a80';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('Your satchel is empty. Click around the harbour to find what the lamp needs.', 250, STRIP.y + STRIP.h / 2);
  }
}

// Drawing the frame: scene, characters, hotspot glow and hover label,
// dialogue box, inventory strip, and the title and win overlays. Nothing
// here changes the state — it only shows it.

import { drawMira, drawOlan } from './characters.js';
import { hotspotAt, hotspotLabel, HOTSPOTS } from './hotspots.js';
import { drawInventory } from './inventory.js';
import { drawScene } from './scene.js';

function glowHotspot(ctx, state, id) {
  const h = HOTSPOTS.find((spot) => spot.id === id);
  if (!h) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 217, 138, 0.95)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(h.x - 4, h.y - 4, h.w + 8, h.h + 8);
  ctx.restore();
  // A small pulsing dot at the hotspot's heart, so it reads as usable.
  const pulse = 0.6 + 0.4 * Math.sin(state.time * 3);
  ctx.fillStyle = `rgba(255, 217, 138, ${pulse})`;
  ctx.beginPath();
  ctx.arc(h.x + h.w / 2, h.y + h.h / 2, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  // Top-left, over open sky: the pier, boat, crate and characters stay visible.
  const box = { x: 24, y: 150, w: 520, h: 118 };
  ctx.fillStyle = 'rgba(20, 14, 8, 0.88)';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  const { speaker, text } = state.dialogue;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let y = box.y + 30;
  if (speaker) {
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(speaker, box.x + 18, y);
    y += 26;
  }
  ctx.fillStyle = '#f2ead8';
  ctx.font = '16px Georgia, serif';
  // Word-wrap the line inside the box.
  const words = text.split(' ');
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > box.w - 36 && line) {
      ctx.fillText(line, box.x + 18, y);
      line = word;
      y += 22;
    } else {
      line = trial;
    }
  }
  ctx.fillText(line, box.x + 18, y);
}

function drawHoverLabel(ctx, canvas, state) {
  if (!state.hover) return;
  const hotspot = HOTSPOTS.find((spot) => spot.id === state.hover);
  if (!hotspot) return;
  // The label comes from the live state, so staged ?shot= scenes show it too.
  const label = hotspotLabel(hotspot, state);
  if (!label) return;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 24;
  const x = Math.min(Math.max(hotspot.x + hotspot.w / 2 - w / 2, 8), 1280 - w - 8);
  const y = Math.max(hotspot.y - 36, 8);
  ctx.fillStyle = 'rgba(20, 14, 8, 0.92)';
  ctx.fillRect(x, y, w, 28);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, 28);
  ctx.fillStyle = '#ffd98a';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 12, y + 15);
}

function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(10, 12, 28, 0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f2ead8';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('The Lantern of Low Tide', 640, 260);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('a point-and-click mystery', 640, 310);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '19px Georgia, serif';
  ctx.fillText('The great lamp is dark on the night of the Tide Festival.', 640, 380);
  ctx.fillText('Help Mira the lamp-lighter\'s apprentice bring back the light.', 640, 412);
  const blink = 0.55 + 0.45 * Math.sin(state.time * 2.4);
  ctx.fillStyle = `rgba(255, 217, 138, ${blink})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Click anywhere to begin', 640, 500);
  ctx.textAlign = 'left';
}

function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(10, 12, 28, 0.45)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('The harbour glows again!', 640, 240);
  ctx.fillStyle = '#f2ead8';
  ctx.font = '21px Georgia, serif';
  ctx.fillText('Mira lit the great lamp, and the boats of Karang Biru found their way home.', 640, 300);
  ctx.fillText('The Tide Festival begins under a sky full of light.', 640, 332);
  const blink = 0.55 + 0.45 * Math.sin(state.time * 2.4);
  ctx.fillStyle = `rgba(255, 217, 138, ${blink})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Click anywhere to play again', 640, 420);
  ctx.textAlign = 'left';
}

/** Paint one frame of the game onto the canvas context. */
export function draw(ctx, canvas, state) {
  drawScene(ctx, state);
  drawMira(ctx, state);
  drawOlan(ctx, state);
  if (state.screen === 'play') {
    // Every hotspot that still matters glows softly, so the eye finds it.
    for (const h of HOTSPOTS) {
      if (h.id === 'lamp' && !state.flags.doorOpen && !state.flags.lampLit) continue;
      glowHotspot(ctx, state, h.id);
    }
    drawDialogue(ctx, state);
    drawHoverLabel(ctx, canvas, state);
  }
  drawInventory(ctx, state);
  if (state.screen === 'title') drawTitle(ctx, state);
  if (state.screen === 'win') drawWin(ctx, state);
}

export { hotspotAt, hotspotLabel };

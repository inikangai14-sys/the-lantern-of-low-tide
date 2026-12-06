// The painted harbour at dusk: sky, sea, pier, the lantern tower, the boat,
// the crate and the gull. Everything is drawn with canvas gradients and
// shapes, no images, so the scene is one focal point — the dark lantern
// tower on the right — with the warm horizon behind it.

export const SCENE = { width: 1280, height: 720 };

function sky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, '#1b2340');
  g.addColorStop(0.45, '#4a3560');
  g.addColorStop(0.75, '#b45a48');
  g.addColorStop(1, '#e08a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 430);
  // Early stars, fading in as the sky darkens upward.
  ctx.fillStyle = '#fff8e0';
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 173 + 41) % 1280;
    const y = (i * 97 + 13) % 170;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.7 + i));
    ctx.globalAlpha = 0.25 + 0.55 * tw;
    ctx.fillRect(x, y, 2.4, 2.4);
  }
  ctx.globalAlpha = 1;
  // Low moon, pale and round.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.arc(185, 92, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d5ae';
  ctx.beginPath();
  ctx.arc(174, 84, 7, 0, Math.PI * 2);
  ctx.arc(196, 102, 5, 0, Math.PI * 2);
  ctx.fill();
  // Distant headland, a dark shoulder on the horizon.
  ctx.fillStyle = '#2c2440';
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.lineTo(0, 372);
  ctx.quadraticCurveTo(180, 330, 330, 400);
  ctx.lineTo(430, 430);
  ctx.closePath();
  ctx.fill();
}

function sea(ctx, time) {
  const g = ctx.createLinearGradient(0, 400, 0, 560);
  g.addColorStop(0, '#c96f43');
  g.addColorStop(0.35, '#5d4a63');
  g.addColorStop(1, '#1d2f4d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 400, 1280, 160);
  // Shimmer lines drifting with the tide.
  ctx.strokeStyle = 'rgba(255, 214, 150, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i += 1) {
    const y = 415 + i * 10;
    const phase = (time * 12 + i * 67) % 1280;
    ctx.beginPath();
    ctx.moveTo(phase - 260, y);
    ctx.lineTo(phase - 60, y);
    ctx.stroke();
  }
}

function pier(ctx) {
  // The wooden pier the whole scene stands on.
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#6d4a30';
  for (let x = 0; x < 1280; x += 64) {
    ctx.fillRect(x, 560, 60, 160);
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(x + 60, 560, 4, 160);
    ctx.fillStyle = '#6d4a30';
  }
  ctx.fillStyle = '#3c2712';
  ctx.fillRect(0, 560, 1280, 6);
  // Pier posts dropping into the sea.
  ctx.fillStyle = '#4a3018';
  for (const x of [120, 480, 840, 1180]) {
    ctx.fillRect(x, 560, 22, 90);
  }
}

function boat(ctx, time) {
  // Mira's little fishing boat, rocking gently, net draped over the side.
  const bob = Math.sin(time * 0.9) * 4;
  const x = 70;
  const y = 452 + bob;
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 230, y);
  ctx.lineTo(x + 205, y + 52);
  ctx.lineTo(x + 28, y + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#54371f';
  ctx.fillRect(x + 14, y - 6, 200, 12);
  // Mast and furled sail.
  ctx.fillStyle = '#2e2013';
  ctx.fillRect(x + 108, y - 96, 7, 96);
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x + 115, y - 92);
  ctx.lineTo(x + 168, y - 14);
  ctx.lineTo(x + 115, y - 14);
  ctx.closePath();
  ctx.fill();
  // The fishing net — and something glints under it when the key is there.
  ctx.strokeStyle = '#c9b48a';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 30 + i * 34, y + 2);
    ctx.lineTo(x + 46 + i * 34, y + 44);
    ctx.stroke();
  }
}

function crate(ctx) {
  // An old crate of lamp supplies, rope coiled beside it.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(352, 566, 104, 74);
  ctx.fillStyle = '#8a5f38';
  ctx.fillRect(360, 574, 88, 58);
  ctx.strokeStyle = '#5a3d28';
  ctx.lineWidth = 3;
  ctx.strokeRect(352, 566, 104, 74);
  ctx.beginPath();
  ctx.moveTo(352, 566);
  ctx.lineTo(456, 640);
  ctx.moveTo(456, 566);
  ctx.lineTo(352, 640);
  ctx.stroke();
  // Coiled rope.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(486, 622, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(486, 622, 8, 0, Math.PI * 2);
  ctx.stroke();
}

function gull(ctx, time) {
  // A gull on a post, watching the harbour — it knows where things are.
  const x = 706;
  const y = 392 + Math.sin(time * 1.4) * 2;
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(700, 420, 12, 140);
  ctx.fillStyle = '#f2ede2';
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 13, y - 9, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(x + 19, y - 10);
  ctx.lineTo(x + 27, y - 7);
  ctx.lineTo(x + 19, y - 5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#20242e';
  ctx.beginPath();
  ctx.arc(x + 15, y - 11, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function lanternTower(ctx, state, time) {
  // The focal point: the stone lantern tower, lamp dark until it is lit.
  const lit = state.flags.lampLit;
  const oiled = state.flags.lampOiled;
  // Tower body.
  const g = ctx.createLinearGradient(950, 0, 1120, 0);
  g.addColorStop(0, '#8d8578');
  g.addColorStop(0.5, '#a89e8d');
  g.addColorStop(1, '#6f675c');
  ctx.fillStyle = g;
  ctx.fillRect(962, 210, 128, 430);
  // Stone courses.
  ctx.strokeStyle = 'rgba(60, 50, 40, 0.35)';
  ctx.lineWidth = 2;
  for (let y = 250; y < 640; y += 46) {
    ctx.beginPath();
    ctx.moveTo(962, y);
    ctx.lineTo(1090, y);
    ctx.stroke();
  }
  // Gallery railing.
  ctx.fillStyle = '#3a3230';
  ctx.fillRect(946, 196, 160, 16);
  for (let x = 952; x < 1100; x += 14) ctx.fillRect(x, 176, 4, 22);
  // Lamp room: glass panes, dark — or burning gold when lit.
  const lampGlow = lit
    ? ctx.createRadialGradient(1026, 150, 6, 1026, 150, 130)
    : null;
  if (lit) {
    ctx.fillStyle = lampGlow;
    ctx.fillRect(896, 20, 260, 260);
  }
  ctx.fillStyle = lit ? '#ffd98a' : oiled ? '#4a3a28' : '#1c2436';
  ctx.fillRect(978, 116, 96, 62);
  ctx.strokeStyle = '#2c241c';
  ctx.lineWidth = 4;
  ctx.strokeRect(978, 116, 96, 62);
  ctx.beginPath();
  ctx.moveTo(1026, 116);
  ctx.lineTo(1026, 178);
  ctx.stroke();
  if (lit) {
    // The flame itself, and the beam sweeping the harbour.
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(1026, 148, 10, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    const sweep = Math.sin(time * 0.5) * 0.35;
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#ffe9a8';
    ctx.translate(1026, 150);
    ctx.rotate(-0.5 + sweep);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-900, -90);
    ctx.lineTo(-900, 90);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Roof cap.
  ctx.fillStyle = '#4a2f22';
  ctx.beginPath();
  ctx.moveTo(966, 116);
  ctx.lineTo(1026, 78);
  ctx.lineTo(1086, 116);
  ctx.closePath();
  ctx.fill();
  // The door at the tower's foot.
  const open = state.flags.doorOpen;
  ctx.fillStyle = open ? '#120d08' : '#5d3a1e';
  ctx.fillRect(992, 520, 68, 120);
  ctx.strokeStyle = '#2e1c0e';
  ctx.lineWidth = 4;
  ctx.strokeRect(992, 520, 68, 120);
  if (!open) {
    ctx.fillStyle = '#c9a13a';
    ctx.beginPath();
    ctx.arc(1046, 584, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(1043, 588, 6, 14);
    if (!state.flags.doorUnlocked) {
      // A padlock, plain to see.
      ctx.fillStyle = '#8a8f96';
      ctx.fillRect(1012, 596, 22, 18);
      ctx.strokeStyle = '#8a8f96';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(1023, 596, 8, Math.PI, 0);
      ctx.stroke();
    }
  } else {
    // Warm light spilling out of the open door.
    ctx.fillStyle = 'rgba(255, 205, 110, 0.5)';
    ctx.beginPath();
    ctx.moveTo(992, 640);
    ctx.lineTo(1060, 640);
    ctx.lineTo(1090, 668);
    ctx.lineTo(962, 668);
    ctx.closePath();
    ctx.fill();
  }
}

/** Paint the whole scene for the current state. */
export function drawScene(ctx, state) {
  const t = state.time;
  sky(ctx, t);
  sea(ctx, t);
  boat(ctx, t);
  pier(ctx);
  crate(ctx);
  gull(ctx, t);
  lanternTower(ctx, state, t);
}

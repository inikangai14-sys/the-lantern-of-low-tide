// Mira and Keeper Olan, drawn as readable silhouettes: Mira in her red
// scarf, Olan round and white-bearded under his wide hat. Both stand on the
// pier so the player can always tell who is who at a glance.

/** Mira, the lamp-lighter's apprentice — the player. */
export function drawMira(ctx, state) {
  const x = 588;
  const feet = 640;
  const sway = Math.sin(state.time * 1.1) * 1.5;
  ctx.save();
  ctx.translate(x + sway, 0);
  // Coat: a long teal shape, wide at the hem.
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.moveTo(-16, feet - 108);
  ctx.quadraticCurveTo(-26, feet - 40, -20, feet);
  ctx.lineTo(20, feet);
  ctx.quadraticCurveTo(26, feet - 40, 16, feet - 108);
  ctx.closePath();
  ctx.fill();
  // Belt and satchel strap.
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(-18, feet - 52, 36, 7);
  ctx.fillStyle = '#8a5a2a';
  ctx.fillRect(14, feet - 96, 12, 18);
  // Head and hair bun.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, feet - 126, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c1e14';
  ctx.beginPath();
  ctx.arc(0, feet - 130, 15, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, feet - 146, 6, 0, Math.PI * 2);
  ctx.fill();
  // The red scarf — Mira's signature, visible from across the pier.
  ctx.fillStyle = '#c23b2e';
  ctx.fillRect(-15, feet - 112, 30, 9);
  ctx.beginPath();
  ctx.moveTo(10, feet - 106);
  ctx.lineTo(26 + sway * 2, feet - 84);
  ctx.lineTo(14, feet - 80);
  ctx.closePath();
  ctx.fill();
  // Arms and legs, simple and still.
  ctx.fillStyle = '#2e6f6a';
  ctx.fillRect(-22, feet - 104, 8, 46);
  ctx.fillRect(14, feet - 104, 8, 46);
  ctx.fillStyle = '#2c1e14';
  ctx.fillRect(-14, feet - 8, 10, 8);
  ctx.fillRect(4, feet - 8, 10, 8);
  ctx.restore();
}

/** Keeper Olan, the old man who has kept the lamp for forty years. */
export function drawOlan(ctx, state) {
  const x = 892;
  const feet = 640;
  const bob = Math.sin(state.time * 0.8 + 2) * 1.2;
  ctx.save();
  ctx.translate(x, bob);
  // Round grey coat.
  ctx.fillStyle = '#6a6258';
  ctx.beginPath();
  ctx.moveTo(-24, feet - 118);
  ctx.quadraticCurveTo(-34, feet - 50, -26, feet);
  ctx.lineTo(26, feet);
  ctx.quadraticCurveTo(34, feet - 50, 24, feet - 118);
  ctx.closePath();
  ctx.fill();
  // White beard, spilling over the coat.
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.moveTo(-12, feet - 128);
  ctx.quadraticCurveTo(0, feet - 96, 12, feet - 128);
  ctx.quadraticCurveTo(6, feet - 112, 0, feet - 110);
  ctx.quadraticCurveTo(-6, feet - 112, -12, feet - 128);
  ctx.closePath();
  ctx.fill();
  // Face and wide keeper's hat.
  ctx.fillStyle = '#d9a06e';
  ctx.beginPath();
  ctx.arc(0, feet - 136, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3620';
  ctx.beginPath();
  ctx.ellipse(0, feet - 148, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-16, feet - 168, 32, 22);
  // A small hand lantern, unlit like the great one.
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(28, feet - 84, 14, 22);
  ctx.fillStyle = '#c9a13a';
  ctx.fillRect(30, feet - 88, 10, 4);
  // Boots.
  ctx.fillStyle = '#2c1e14';
  ctx.fillRect(-20, feet - 8, 14, 8);
  ctx.fillRect(6, feet - 8, 14, 8);
  ctx.restore();
}

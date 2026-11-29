import { PALETTE, STAGE_DEFINITIONS } from './roster';
import { FighterState, MatchState, STAGE } from './rules';

export function drawArena(ctx: CanvasRenderingContext2D, state: MatchState, reducedMotion = false): void {
  const w = STAGE.width;
  const h = STAGE.height;
  const stg = STAGE_DEFINITIONS.find((s) => s.id === state.stageId) ?? STAGE_DEFINITIONS[0];
  ctx.save();

  if (!reducedMotion && state.trauma > 0) {
    const shake = state.trauma * state.trauma * 10;
    const dx = Math.sin(state.timerFrames * 1.9) * shake;
    const dy = Math.cos(state.timerFrames * 2.3) * shake;
    ctx.translate(dx, dy);
  }

  // Stage backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, stg.skyTop);
  sky.addColorStop(0.65, stg.skyMid);
  sky.addColorStop(1, stg.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Ceiling tubes and spotlights in stage accent
  for (const x of [120, 480, 840]) {
    const beam = ctx.createLinearGradient(x, 60, x, STAGE.floor);
    beam.addColorStop(0, stg.accent + '2E');
    beam.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x - 12, 60);
    ctx.lineTo(x + 100, STAGE.floor);
    ctx.lineTo(x - 100, STAGE.floor);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = stg.accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(40, 46);
  ctx.lineTo(290, 78);
  ctx.moveTo(670, 78);
  ctx.lineTo(920, 46);
  ctx.stroke();

  // Steel pillars & catwalk beams
  ctx.fillStyle = '#0F172A';
  for (const px of [90, 310, 650, 870]) {
    ctx.fillRect(px - 18, 0, 36, STAGE.floor);
  }
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 145, w, 16);

  // Stage-specific mid-ground details
  if (stg.id === 'rooftop') {
    ctx.fillStyle = '#111827';
    for (const bx of [50, 150, 230, 710, 810]) {
      ctx.fillRect(bx, 185, 68, STAGE.floor - 185);
    }
    ctx.strokeStyle = stg.accent;
    ctx.strokeRect(410, 310, 140, 80);
  } else if (stg.id === 'shredder') {
    ctx.fillStyle = '#1E293B';
    for (const gx of [160, 480, 800]) {
      ctx.beginPath();
      ctx.arc(gx, 280, 56, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (stg.id === 'throne') {
    ctx.strokeStyle = stg.accent;
    ctx.lineWidth = 3;
    for (const ox of [170, 480, 790]) {
      ctx.beginPath();
      ctx.moveTo(ox, 175);
      ctx.lineTo(ox + 48, 290);
      ctx.lineTo(ox, 405);
      ctx.lineTo(ox - 48, 290);
      ctx.closePath();
      ctx.stroke();
    }
  } else {
    // Mesh cages & background crates
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    for (let gx = 40; gx < 260; gx += 18) {
      ctx.beginPath();
      ctx.moveTo(gx, 190);
      ctx.lineTo(gx, STAGE.floor);
      ctx.stroke();
    }
    ctx.fillStyle = '#251D3A';
    ctx.fillRect(690, 250, 160, 170);
    ctx.strokeStyle = '#4A2E74';
    ctx.strokeRect(690, 250, 160, 170);
    ctx.fillStyle = '#7C5836';
    ctx.fillRect(140, 330, 72, 90);
    ctx.fillRect(218, 355, 58, 65);
  }

  // Hanging industrial chains
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  for (const cx of [220, 480, 740]) {
    ctx.beginPath();
    ctx.setLineDash([6, 4]);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, 210);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Stage floor & grates
  const floorGrad = ctx.createLinearGradient(0, STAGE.floor, 0, h);
  floorGrad.addColorStop(0, stg.floorTop);
  floorGrad.addColorStop(1, stg.floorBottom);
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, STAGE.floor, w, h - STAGE.floor);

  ctx.strokeStyle = stg.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, STAGE.floor);
  ctx.lineTo(w, STAGE.floor);
  ctx.stroke();

  // Floor grates
  ctx.fillStyle = '#111827';
  for (let rx = 80; rx < w - 80; rx += 140) {
    ctx.fillRect(rx, STAGE.floor + 18, 86, 26);
  }

  // Perspective floor seams and stage sign
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1;
  for (let x = -480; x <= w + 480; x += 160) {
    ctx.beginPath();
    ctx.moveTo(w / 2 + (x - w / 2) * 0.4, STAGE.floor);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  ctx.fillStyle = stg.accent;
  ctx.font = 'bold 16px monospace';
  ctx.fillText(stg.name, 378, 225);
  ctx.font = 'bold 20px monospace';
  ctx.fillText(stg.subtitle, 410, 253);

  // Parcel conveyor and illuminated sorting console, behind the combat lane.
  ctx.fillStyle = '#334155';
  ctx.fillRect(28, 350, 282, 18);
  ctx.fillRect(44, 368, 12, 48);
  ctx.fillRect(280, 368, 12, 48);
  for (let x = 32; x < 300; x += 20) {
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(x, 352, 5, 13);
  }
  for (const x of [65, 142, 228]) {
    ctx.fillStyle = '#C89664';
    ctx.fillRect(x, 317, 42, 32);
    ctx.fillStyle = '#855832';
    ctx.fillRect(x + 19, 317, 5, 32);
  }
  ctx.fillStyle = '#111827';
  ctx.fillRect(18, 285, 38, 63);
  ctx.fillStyle = '#38BDF8';
  ctx.fillRect(23, 291, 28, 22);

  // Steel shelving and X-braced freight crates on the right.
  for (const y of [272, 326, 382]) {
    ctx.fillStyle = '#C89664';
    ctx.fillRect(716, y - 38, 46, 36);
    ctx.fillRect(776, y - 32, 54, 30);
    ctx.fillStyle = '#475569';
    ctx.fillRect(700, y, 150, 6);
  }
  ctx.strokeStyle = '#C89664';
  ctx.lineWidth = 5;
  ctx.strokeRect(856, 350, 76, 65);
  ctx.beginPath();
  ctx.moveTo(856, 350); ctx.lineTo(932, 415);
  ctx.moveTo(932, 350); ctx.lineTo(856, 415);
  ctx.stroke();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 5;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, STAGE.floor + 4);
    ctx.lineTo(x + 18, STAGE.floor + 12);
    ctx.stroke();
  }
  ctx.strokeStyle = '#475569';
  ctx.strokeRect(340, 192, 280, 82);
  for (let x = 706; x < 850; x += 18) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(x, 260, 3, 150);
  }

  // Fighters
  drawFighter(ctx, state.fighters[0], reducedMotion);
  drawFighter(ctx, state.fighters[1], reducedMotion);

  // Projectiles
  for (let i = 0; i < state.projectiles.length; i++) {
    const p = state.projectiles[i];
    if (!p.active) continue;
    ctx.save();
    ctx.translate(p.x, p.y);
    if (p.boxStyle) {
      // Boardy's Energy Parcel Fireball (Pose 3 reference)
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-26, -24, 52, 48);
      ctx.fillStyle = PALETTE.box;
      ctx.fillRect(-18, -18, 36, 36);
      ctx.fillStyle = '#1E1B18';
      ctx.fillRect(-7, -7, 4, 5);
      ctx.fillRect(5, -7, 4, 5);
      ctx.beginPath();
      ctx.arc(0, 2, 8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#1E1B18';
      ctx.stroke();
    } else {
      // Volt's Crimson Surge wave
      ctx.fillStyle = '#FF2A4B';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFB800';
      ctx.beginPath();
      ctx.arc(4, -2, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Hit sparks & floating damage callouts
  for (let i = 0; i < state.sparks.length; i++) {
    const s = state.sparks[i];
    if (!s.active) continue;
    ctx.save();
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(s.label, s.x - 16, s.y - 12);
    ctx.restore();
  }

  drawMatchHud(ctx, state, w, h);
  ctx.restore();
}

// Super gauges (bottom corners, filling toward the centre) and best-of-three round pips (top).
function drawMatchHud(ctx: CanvasRenderingContext2D, state: MatchState, w: number, h: number): void {
  ctx.save();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 2; i++) {
    const f = state.fighters[i];
    const full = f.superGauge >= 100;
    const bw = 220;
    const x = i === 0 ? 16 : w - 16 - bw;
    const y = h - 22;
    ctx.fillStyle = 'rgba(9,13,22,0.85)';
    ctx.fillRect(x, y, bw, 12);
    ctx.fillStyle = full ? '#FACC15' : '#F8FAFC';
    const fill = (bw * Math.max(0, Math.min(100, f.superGauge))) / 100;
    ctx.fillRect(i === 0 ? x : x + bw - fill, y, fill, 12);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, bw, 12);
    ctx.font = 'bold 10px system-ui, sans-serif';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(full ? 'SUPER READY' : 'SUPER', i === 0 ? x : x + bw - 60, y - 4);
    // Round-win pips, shape (filled vs ring) as well as colour
    for (let p = 0; p < 2; p++) {
      const px = i === 0 ? 24 + p * 18 : w - 24 - p * 18;
      ctx.beginPath();
      ctx.arc(px, 70, 6, 0, Math.PI * 2);
      if (state.wins[i] > p) {
        ctx.fillStyle = '#F59E0B';
        ctx.fill();
      } else {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  }
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('ROUND ' + state.round, w / 2 - 28, 70);
  ctx.restore();
}
function drawFighter(ctx: CanvasRenderingContext2D, f: FighterState, reducedMotion: boolean): void {
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.scale(f.facing, 1);

  // A pale silhouette edge separates dark clothing from warehouse machinery.
  ctx.shadowColor = f.def.look === 'box' ? '#38BDF8' : '#FF2A4B';
  ctx.shadowBlur = reducedMotion ? 0 : 3;

  // Ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const hitFlash = !reducedMotion && f.flash > 0 && f.flash % 2 === 1;
  const punchReach = f.attack === 'light' ? 28 : f.attack === 'heavy' ? 46 : f.attack === 'upper' ? 22 : f.attack === 'special' ? 24 : 0;
  // Angular rear limbs give both silhouettes a planted guard stance.
  ctx.strokeStyle = f.def.look === 'box' ? PALETTE.suit : PALETTE.denim;
  ctx.lineWidth = 17;
  ctx.lineJoin = 'bevel';
  ctx.beginPath();
  ctx.moveTo(-8, -58);
  ctx.lineTo(-30, -30);
  ctx.lineTo(-35, -7);
  ctx.moveTo(8, -58);
  ctx.lineTo(25, -32);
  ctx.lineTo(34, -7);
  ctx.stroke();
  ctx.strokeStyle = f.def.look === 'box' ? '#334155' : '#34303E';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-17, -91);
  ctx.lineTo(-32, -68);
  ctx.lineTo(-8, -82);
  ctx.stroke();

  if (f.def.look === 'box') {
    // BOARDY (Photo 3 reference: cardboard box head with smile, charcoal suit, red tie, brown dress shoes, blue electric aura)
    if (f.attack === 'upper' || f.attack === 'special') {
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.strokeRect(-32, -132, 68, 126);
    }
    // Brown dress shoes
    ctx.fillStyle = PALETTE.shoe;
    ctx.fillRect(-24, -12, 20, 12);
    ctx.fillRect(8, -12, 22, 12);
    // Charcoal suit trousers
    ctx.fillStyle = hitFlash ? '#FFFFFF' : PALETTE.suit;
    ctx.fillRect(-20, -54, 16, 42);
    ctx.fillRect(6, -54, 16, 42);
    // Lit outside planes distinguish the two legs at phone resolution.
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#334155';
    ctx.fillRect(-20, -54, 4, 42);
    ctx.fillRect(6, -54, 4, 42);
    // Tailored suit jacket
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#1E2433';
    ctx.fillRect(-22, -98, 44, 48);
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(-21, -98);
    ctx.lineTo(-5, -94);
    ctx.lineTo(-1, -64);
    ctx.lineTo(-17, -78);
    ctx.closePath();
    ctx.fill();
    // Crisp white shirt & red tie
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(-6, -96, 12, 26);
    ctx.fillStyle = PALETTE.tie;
    ctx.fillRect(-3, -92, 6, 30);

    // Arms & attack extension
    ctx.fillStyle = '#1E2433';
    const armY = f.attack === 'upper' ? -122 : -88;
    ctx.fillRect(12, armY, 24 + punchReach, 14);
    ctx.fillStyle = '#F4C7A1';
    ctx.fillRect(32 + punchReach, armY, 12, 14);

    if (f.attack && punchReach > 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath();
      ctx.arc(40 + punchReach, armY + 7, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cardboard box head with flaps & marker smile
    ctx.fillStyle = hitFlash ? '#FFFFFF' : PALETTE.box;
    ctx.fillRect(-22, -138, 44, 38);
    ctx.fillStyle = PALETTE.boxDark;
    ctx.fillRect(-26, -104, 52, 6);
    ctx.fillStyle = '#1E1B18';
    ctx.fillRect(-8, -126, 5, 6);
    ctx.fillRect(6, -126, 5, 6);
    ctx.beginPath();
    ctx.arc(1, -114, 10, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1E1B18';
    ctx.stroke();
  } else {
    // VOLT KAZAMA (Photo 1 reference: spiky dark hair, flaming orange-gold visor, neon-green headphones on neck, cropped jacket, denim jeans, crimson fist trail)
    // Heavy combat boots
    ctx.fillStyle = '#18181B';
    ctx.fillRect(-24, -14, 20, 14);
    ctx.fillRect(8, -14, 22, 14);
    // Distressed denim jeans
    ctx.fillStyle = hitFlash ? '#FFFFFF' : PALETTE.denim;
    ctx.fillRect(-20, -54, 16, 40);
    ctx.fillRect(6, -54, 16, 40);
    // Cropped dark leather jacket
    ctx.fillStyle = hitFlash ? '#FFFFFF' : '#1E1D24';
    ctx.fillRect(-22, -98, 44, 44);
    // Glowing neon-green headphones around neck
    ctx.strokeStyle = PALETTE.neon;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -96, 14, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    // Attacking arm with blazing crimson trail
    const armY = f.attack === 'upper' ? -122 : -88;
    ctx.fillStyle = '#1E1D24';
    ctx.fillRect(12, armY, 24 + punchReach, 14);
    if (f.attack) {
      ctx.fillStyle = 'rgba(255, 42, 75, 0.65)';
      ctx.beginPath();
      ctx.arc(38 + punchReach, armY + 7, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head, spiky hair & flaming visor
    ctx.fillStyle = '#E5B899';
    ctx.fillRect(-16, -130, 32, 30);
    ctx.fillStyle = '#14141D';
    ctx.beginPath();
    ctx.moveTo(-20, -126);
    ctx.lineTo(-8, -146);
    ctx.lineTo(4, -138);
    ctx.lineTo(16, -148);
    ctx.lineTo(22, -126);
    ctx.closePath();
    ctx.fill();

    // Flaming orange-gold visor
    ctx.fillStyle = '#FFB800';
    ctx.fillRect(-14, -122, 32, 9);
    ctx.fillStyle = '#FF5500';
    ctx.fillRect(-22, -125, 10, 6);
  }

  // Distinct per-fighter headgear & props for the remaining 10 fighters
  drawFighterGear(ctx, f);

  // Per-fighter identity: an accent belt, a sash and a letter badge in the fighter's own colour
  ctx.shadowBlur = 0;
  ctx.fillStyle = f.def.color;
  ctx.fillRect(-14, -66, 28, 7);
  ctx.beginPath();
  ctx.moveTo(-14, -110);
  ctx.lineTo(-6, -110);
  ctx.lineTo(14, -66);
  ctx.lineTo(6, -66);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0B1020';
  ctx.font = 'bold 8px system-ui, sans-serif';
  ctx.fillText(f.def.name.charAt(0).toUpperCase(), -3, -60);

  // Super aura while a super move is running
  if (f.superActive) {
    ctx.strokeStyle = f.def.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -66, 42, 76, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Guard shield indicator (shape + outline + color)
  if (f.blocking) {
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(16, -72, 46, -0.45 * Math.PI, 0.45 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFighterGear(ctx: CanvasRenderingContext2D, f: FighterState): void {
  const id = f.def.id;
  ctx.fillStyle = f.def.color;
  if (id === 'kungfu') {
    ctx.fillRect(-16, -138, 30, 8);
    ctx.fillRect(-26, -136, 12, 16);
  } else if (id === 'dockworker') {
    ctx.fillStyle = '#475569';
    ctx.fillRect(-24, -142, 46, 38);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-10, -124, 24, 10);
  } else if (id === 'brawler') {
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(-22, -140, 40, 28);
  } else if (id === 'ballerina') {
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(-4, -144, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-28, -58, 56, 8);
  } else if (id === 'auditor') {
    ctx.fillStyle = '#14532D';
    ctx.fillRect(-20, -144, 42, 14);
    ctx.fillRect(10, -134, 16, 4);
  } else if (id === 'shredder') {
    ctx.fillStyle = '#581C87';
    ctx.fillRect(-20, -138, 38, 28);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -135);
    ctx.lineTo(18, -55);
    ctx.stroke();
  } else if (id === 'breakdancer') {
    ctx.fillStyle = '#06B6D4';
    ctx.fillRect(-22, -136, 42, 12);
  } else if (id === 'dictator') {
    ctx.fillStyle = '#7F1D1D';
    ctx.fillRect(-30, -108, 18, 65);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-20, -144, 40, 12);
  } else if (id === 'origami' || id === 'boss') {
    ctx.fillStyle = id === 'boss' ? '#FACC15' : '#FDE047';
    ctx.beginPath();
    ctx.moveTo(-2, -154);
    ctx.lineTo(24, -122);
    ctx.lineTo(-2, -102);
    ctx.lineTo(-26, -122);
    ctx.closePath();
    ctx.fill();
  }
}


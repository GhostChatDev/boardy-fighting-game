import { ALL_FIGHTER_DEFINITIONS, FighterDef, MoveKey, ROSTER } from './roster';

export const STAGE = { width: 960, height: 500, floor: 420, leftWall: 70, rightWall: 890, startTime: 99 };
export const MAX_HP = 100;

export type InputState = {
  left: boolean;
  right: boolean;
  jump: boolean;
  block: boolean;
  attack: MoveKey | null;
};

export type FighterState = {
  def: FighterDef;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  superGauge: number;
  superActive: boolean;
  combo: number;
  comboFrames: number;
  blocking: boolean;
  attack: MoveKey | null;
  attackFrame: number;
  hitConfirmed: boolean;
  hitstun: number;
  blockstun: number;
  flash: number;
  coyote: number;
  jumpBuffer: number;
  queuedAttack: MoveKey | null;
};

export type Projectile = {
  active: boolean;
  owner: 0 | 1;
  x: number;
  y: number;
  vx: number;
  damage: number;
  push: number;
  color: string;
  boxStyle: boolean;
};

export type Spark = {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  label: string;
};

export type MatchState = {
  fighters: [FighterState, FighterState];
  projectiles: Projectile[];
  sparks: Spark[];
  timerFrames: number;
  freezeFrames: number;
  trauma: number;
  winner: 'p1' | 'p2' | 'draw' | null;
  statusText: string;
  vsCpu: boolean;
  seed: number;
  round: number;
  wins: [number, number];
  roundScored: boolean;
  roundEndFrames: number;
  /** Rounds a fighter must win to take the match (1 = single round, 2 = best of three). */
  roundsToWin: number;
  matchWinner: 'p1' | 'p2' | null;
  stageId: string;
};

export function emptyInput(): InputState {
  return { left: false, right: false, jump: false, block: false, attack: null };
}

function makeFighter(def: FighterDef, x: number, facing: 1 | -1): FighterState {
  return {
    def,
    x,
    y: STAGE.floor,
    vx: 0,
    vy: 0,
    facing,
    hp: MAX_HP,
    superGauge: 0,
    superActive: false,
    combo: 0,
    comboFrames: 0,
    blocking: false,
    attack: null,
    attackFrame: 0,
    hitConfirmed: false,
    hitstun: 0,
    blockstun: 0,
    flash: 0,
    coyote: 6,
    jumpBuffer: 0,
    queuedAttack: null,
  };
}

export function createMatch(p1Id = 'boardy', p2Id = 'volt', vsCpu = true, seed = 1337, roundsToWin = 1, stageId = 'warehouse'): MatchState {
  const f1 = ALL_FIGHTER_DEFINITIONS.find((r) => r.id === p1Id) ?? ROSTER[0];
  const f2 = ALL_FIGHTER_DEFINITIONS.find((r) => r.id === p2Id) ?? ROSTER[1] ?? ROSTER[0];
  const projectiles: Projectile[] = Array.from({ length: 6 }, () => ({
    active: false, owner: 0, x: 0, y: 0, vx: 0, damage: 0, push: 0, color: '#38BDF8', boxStyle: true,
  }));
  const sparks: Spark[] = Array.from({ length: 24 }, () => ({
    active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, maxLife: 18, color: '#F8FAFC', label: '',
  }));
  return {
    fighters: [makeFighter(f1, 250, 1), makeFighter(f2, 710, -1)],
    projectiles,
    sparks,
    timerFrames: STAGE.startTime * 60,
    freezeFrames: 0,
    trauma: 0,
    winner: null,
    statusText: 'FIGHT!',
    vsCpu,
    seed,
    round: 1,
    wins: [0, 0],
    roundScored: false,
    roundEndFrames: 0,
    roundsToWin,
    matchWinner: null,
    stageId,
  };
}
function nextRand(state: MatchState): number {
  state.seed = (state.seed * 1664525 + 1013904223) >>> 0;
  return state.seed / 0xffffffff;
}

function spawnSpark(state: MatchState, x: number, y: number, color: string, label: string) {
  for (let i = 0; i < state.sparks.length; i++) {
    const s = state.sparks[i];
    if (!s.active) {
      s.active = true;
      s.x = x;
      s.y = y;
      s.vx = (nextRand(state) - 0.5) * 4;
      s.vy = -1.5 - nextRand(state) * 2;
      s.life = 20;
      s.maxLife = 20;
      s.color = color;
      s.label = label;
      return;
    }
  }
}

function spawnProjectile(state: MatchState, owner: 0 | 1, f: FighterState, damage: number, push: number) {
  for (let i = 0; i < state.projectiles.length; i++) {
    const p = state.projectiles[i];
    if (!p.active) {
      p.active = true;
      p.owner = owner;
      p.x = f.x + f.facing * 52;
      p.y = f.y - 68;
      p.vx = f.facing * 7.2;
      p.damage = damage;
      p.push = push;
      p.color = f.def.color;
      p.boxStyle = f.def.look === 'box';
      return;
    }
  }
}

export function computeCpuInput(state: MatchState): InputState {
  const cpu = state.fighters[1];
  const opp = state.fighters[0];
  const dist = Math.abs(cpu.x - opp.x);
  const inp = emptyInput();
  if (state.timerFrames > STAGE.startTime * 60 - 90) {
    // First 1.5s graceful spacing
    if (dist < 160) inp.right = cpu.x > opp.x;
    return inp;
  }
  const r = nextRand(state);
  if (opp.attack && dist < 130 && r < 0.45) {
    inp.block = true;
    return inp;
  }
  if (dist > 145) {
    if (cpu.x > opp.x) inp.left = true;
    else inp.right = true;
    if (dist > 280 && r < 0.025 && !cpu.attack) inp.attack = 'special';
  } else if (!cpu.attack) {
    if (r < 0.04) inp.attack = 'light';
    else if (r < 0.065) inp.attack = 'heavy';
    else if (r < 0.08 && opp.y < STAGE.floor) inp.attack = 'upper';
  }
  return inp;
}

function applyHit(state: MatchState, attackerIdx: 0 | 1, target: FighterState, damage: number, push: number, moveName: string) {
  const attacker = state.fighters[attackerIdx];
  const dir = attacker.x <= target.x ? 1 : -1;
  attacker.superGauge = Math.min(100, attacker.superGauge + 14);
  target.superGauge = Math.min(100, target.superGauge + 8);
  if (target.blocking && target.y >= STAGE.floor) {
    const chip = Math.max(1, Math.floor(damage * 0.2));
    target.hp = Math.max(0, target.hp - chip);
    target.blockstun = 10;
    target.x = Math.min(STAGE.rightWall, Math.max(STAGE.leftWall, target.x + dir * (push * 0.45)));
    state.freezeFrames = 2;
    state.statusText = `${target.def.name} BLOCKED ${moveName}!`;
    spawnSpark(state, (attacker.x + target.x) / 2, target.y - 75, '#F59E0B', 'GUARD');
  } else {
    attacker.combo = attacker.comboFrames > 0 ? attacker.combo + 1 : 1;
    attacker.comboFrames = 90;
    target.hp = Math.max(0, target.hp - damage);
    target.hitstun = 16;
    target.flash = 6;
    target.attack = null;
    target.superActive = false;
    target.x = Math.min(STAGE.rightWall, Math.max(STAGE.leftWall, target.x + dir * push));
    state.freezeFrames = damage >= 13 ? 4 : 2;
    state.trauma = Math.min(1, state.trauma + (damage >= 13 ? 0.55 : 0.3));
    state.statusText = `${attacker.def.name}: ${moveName} (-${damage})`;
    spawnSpark(state, target.x, target.y - 78, attacker.def.color, `-${damage}`);
  }
}

export const ROUNDS_TO_WIN = 2; // best of three, used by the app
export const ROUND_BREAK_FRAMES = 90;

export function stepMatch(state: MatchState, p1Input: InputState, p2Input?: InputState): void {
  if (state.winner) return;
  if (state.roundEndFrames > 0) {
    // Between rounds: let sparks fade, then reset for the next round.
    for (const s of state.sparks) {
      if (!s.active) continue;
      s.x += s.vx; s.y += s.vy; s.life -= 1;
      if (s.life <= 0) s.active = false;
    }
    state.trauma = Math.max(0, state.trauma - 0.04);
    state.roundEndFrames -= 1;
    if (state.roundEndFrames <= 0) resetRound(state);
    return;
  }
  if (p1Input.attack) state.fighters[0].queuedAttack = p1Input.attack;
  if (p1Input.jump) state.fighters[0].jumpBuffer = 6;
  if (p2Input?.attack) state.fighters[1].queuedAttack = p2Input.attack;
  if (p2Input?.jump) state.fighters[1].jumpBuffer = 6;

  state.trauma = Math.max(0, state.trauma - 0.04);
  for (let i = state.sparks.length - 1; i >= 0; i--) {
    const s = state.sparks[i];
    if (!s || !s.active) continue;
    s.x += s.vx;
    s.y += s.vy;
    s.life -= 1;
    if (s.life <= 0) s.active = false;
  }
  if (state.freezeFrames > 0) {
    state.freezeFrames -= 1;
    return;
  }
  state.timerFrames = Math.max(0, state.timerFrames - 1);
  const inputs: [InputState, InputState] = [p1Input, p2Input ?? (state.vsCpu ? computeCpuInput(state) : emptyInput())];

  for (let idx = 0 as 0 | 1; idx < 2; idx = (idx + 1) as 0 | 1) {
    const f = state.fighters[idx];
    const other = state.fighters[idx === 0 ? 1 : 0];
    const inp = inputs[idx];
    if (inp.attack) f.queuedAttack = inp.attack;
    if (inp.jump) f.jumpBuffer = 6;
    else if (f.jumpBuffer > 0) f.jumpBuffer -= 1;

    if (!f.attack) f.facing = f.x <= other.x ? 1 : -1;
    if (f.comboFrames > 0) f.comboFrames -= 1;
    else f.combo = 0;
    if (f.flash > 0) f.flash -= 1;
    if (f.hitstun > 0) { f.hitstun -= 1; continue; }
    if (f.blockstun > 0) { f.blockstun -= 1; continue; }

    if (f.y >= STAGE.floor) f.coyote = 6;
    else if (f.coyote > 0) f.coyote -= 1;

    f.blocking = inp.block && !f.attack && f.y >= STAGE.floor;

    if (!f.attack && f.queuedAttack && !f.blocking) {
      f.attack = f.queuedAttack;
      f.superActive = f.attack === 'special' && f.superGauge >= 100;
      if (f.superActive) f.superGauge = 0;
      f.queuedAttack = null;
      f.attackFrame = 0;
      f.hitConfirmed = false;
    }

    if (f.attack) {
      const m = f.def.moves[f.attack];
      f.attackFrame += 1;
      if (f.attack === 'upper' && f.attackFrame === m.startup && f.y >= STAGE.floor) {
        f.vy = -10.5;
        f.x += f.facing * 18;
      }
      if (m.projectile && f.attackFrame === m.startup && !f.hitConfirmed) {
        f.hitConfirmed = true;
        spawnProjectile(state, idx, f, m.damage * (f.superActive ? 2 : 1), m.push);
        state.statusText = `${f.def.name}: ${m.name}!`;
      } else if (!m.projectile && !f.hitConfirmed && f.attackFrame >= m.startup && f.attackFrame < m.startup + m.active) {
        const reachX = Math.abs(f.x - other.x);
        const reachY = Math.abs(f.y - other.y);
        if (reachX <= m.reach && reachY <= 95) {
          f.hitConfirmed = true;
          applyHit(state, idx, other, m.damage * (f.superActive ? 2 : 1), m.push, f.superActive ? `SUPER ${m.name}` : m.name);
        }
      }
      if (f.attackFrame >= m.startup + m.active + m.recovery) {
        f.attack = null;
        f.attackFrame = 0;
        f.superActive = false;
      }
    } else if (!f.blocking) {
      const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
      f.vx = dir * (f.def.speed / 60);
      f.x += f.vx;
      if (f.jumpBuffer > 0 && f.coyote > 0) {
        f.vy = -12.5;
        f.jumpBuffer = 0;
        f.coyote = 0;
      }
    }

    f.y += f.vy;
    if (f.y < STAGE.floor) f.vy += 0.68;
    if (f.y >= STAGE.floor) {
      f.y = STAGE.floor;
      f.vy = 0;
    }
    f.x = Math.min(STAGE.rightWall, Math.max(STAGE.leftWall, f.x));
  }

  for (let i = state.projectiles.length - 1; i >= 0; i--) {
    const p = state.projectiles[i];
    if (!p || !p.active) continue;
    p.x += p.vx;
    if (p.x < STAGE.leftWall - 40 || p.x > STAGE.rightWall + 40) {
      p.active = false;
      continue;
    }
    const targetIdx: 0 | 1 = p.owner === 0 ? 1 : 0;
    const target = state.fighters[targetIdx];
    if (Math.abs(p.x - target.x) < 44 && Math.abs(p.y - (target.y - 60)) < 64) {
      p.active = false;
      applyHit(state, p.owner, target, p.damage, p.push, p.boxStyle ? 'Energy parcel' : 'Crimson surge');
    }
  }

  const [p1, p2] = state.fighters;
  let roundResult: 'p1' | 'p2' | 'draw' | null = null;
  let why = '';
  if (p1.hp <= 0 && p2.hp <= 0) { roundResult = 'draw'; why = 'DOUBLE KO'; }
  else if (p2.hp <= 0) { roundResult = 'p1'; why = 'KO'; }
  else if (p1.hp <= 0) { roundResult = 'p2'; why = 'KO'; }
  else if (state.timerFrames <= 0) {
    why = 'TIME OVER';
    roundResult = p1.hp > p2.hp ? 'p1' : p2.hp > p1.hp ? 'p2' : 'draw';
  }
  if (!roundResult) return;

  if (roundResult !== 'p2') state.wins[0] += 1;
  if (roundResult !== 'p1') state.wins[1] += 1;
  const done = state.wins[0] >= state.roundsToWin || state.wins[1] >= state.roundsToWin;
  if (!done) {
    state.roundEndFrames = ROUND_BREAK_FRAMES;
    state.statusText = roundResult === 'draw'
      ? `${why} — ROUND ${state.round} DRAW`
      : `${why} — ${(roundResult === 'p1' ? p1 : p2).def.name} TAKES ROUND ${state.round}`;
    return;
  }
  state.matchWinner = state.wins[0] === state.wins[1] ? null : state.wins[0] > state.wins[1] ? 'p1' : 'p2';
  state.winner = state.matchWinner ?? 'draw';
  state.statusText = state.matchWinner
    ? `${(state.matchWinner === 'p1' ? p1 : p2).def.name} WINS THE MATCH ${state.wins[0]}-${state.wins[1]}!`
    : 'MATCH DRAW!';
}

/** Put both fighters back at their start spots for the next round. Wins carry over. */
function resetRound(state: MatchState): void {
  state.round += 1;
  state.timerFrames = STAGE.startTime * 60;
  state.freezeFrames = 0;
  state.roundEndFrames = 0;
  state.projectiles.forEach((p) => { p.active = false; });
  state.sparks.forEach((s) => { s.active = false; });
  const starts: [number, number] = [250, 710];
  state.fighters.forEach((f, i) => {
    f.x = starts[i] as number;
    f.y = STAGE.floor;
    f.vx = 0; f.vy = 0;
    f.facing = i === 0 ? 1 : -1;
    f.hp = MAX_HP;
    f.superActive = false;
    f.combo = 0; f.comboFrames = 0;
    f.blocking = false;
    f.attack = null; f.attackFrame = 0; f.hitConfirmed = false;
    f.hitstun = 0; f.blockstun = 0; f.flash = 0;
    f.jumpBuffer = 0; f.queuedAttack = null;
  });
  state.statusText = `ROUND ${state.round} — FIGHT!`;
}

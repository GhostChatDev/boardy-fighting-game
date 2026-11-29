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

export function createMatch(p1Id = 'boardy', p2Id = 'volt', vsCpu = true, seed = 1337, roundsToWin = 1): MatchState {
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

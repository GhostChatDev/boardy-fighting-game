export type MoveKey = 'light' | 'heavy' | 'upper' | 'special';
export type Move = { name: string; damage: number; reach: number; startup: number; active: number; recovery: number; push: number; projectile?: boolean };
export type FighterLook = 'box' | 'visor';
export type FighterDef = { id: string; name: string; title: string; color: string; speed: number; moves: Record<MoveKey, Move>; look: FighterLook };
export const MOVE_KEYS: MoveKey[] = ['light', 'heavy', 'upper', 'special'];

export const PALETTE = {
  box: '#C89664',
  boxShadow: '#855832',
  boxDark: '#A47449',
  denim: '#243550',
  shoe: '#5C3A21',
  neon: '#22FF66',
  suit: '#1E2433',
  tie: '#DC2626',
  boardyAccent: '#38BDF8',
  voltAccent: '#FF2A4B',
  voltNeon: '#22FF66',
};

const movesFor = (look: FighterLook): Record<MoveKey, Move> => {
  if (look === 'visor') {
    return {
      light: { name: 'Live wire', damage: 6, reach: 92, startup: 6, active: 4, recovery: 12, push: 16 },
      heavy: { name: 'Crimson drive', damage: 13, reach: 119, startup: 15, active: 6, recovery: 24, push: 36 },
      upper: { name: 'Visor rising', damage: 16, reach: 87, startup: 12, active: 9, recovery: 29, push: 45 },
      special: { name: 'Crimson surge', damage: 11, reach: 0, startup: 23, active: 1, recovery: 34, push: 28, projectile: true },
    };
  }
  return {
    light: { name: 'Express jab', damage: 6, reach: 92, startup: 6, active: 4, recovery: 12, push: 16 },
    heavy: { name: 'Stamp kick', damage: 13, reach: 119, startup: 15, active: 6, recovery: 24, push: 36 },
    upper: { name: 'Electric upper', damage: 16, reach: 87, startup: 12, active: 9, recovery: 29, push: 45 },
    special: { name: 'Energy parcel', damage: 11, reach: 0, startup: 23, active: 1, recovery: 34, push: 28, projectile: true },
  };
};

export const ROSTER: FighterDef[] = [
  { id: 'boardy', name: 'Boardy', title: 'The last courier', color: '#38BDF8', speed: 290, look: 'box', moves: movesFor('box') },
  { id: 'volt', name: 'Volt Kazama', title: 'Crimson circuit', color: '#FF2A4B', speed: 325, look: 'visor', moves: movesFor('visor') },
];

export type FutureSlot = {
  slot: number;
  id: string;
  shortLabel: string;
  name: string;
  archetype: string;
  accent: string;
  playable: false;
};

export const FUTURE_ROSTER_SLOTS: FutureSlot[] = [
  { slot: 3, id: 'kung-fu-girl', shortLabel: 'KUNG-FU GIRL', name: 'Mei-Lin', archetype: 'Rapid Kick Courier', accent: '#EF4444', playable: false },
  { slot: 4, id: 'dockworker', shortLabel: 'DOCKWORKER', name: 'Iron Hull', archetype: 'Chain-Anchor Grappler', accent: '#F97316', playable: false },
  { slot: 5, id: 'brawler', shortLabel: 'BRAWLER', name: 'Blaze-9', archetype: 'Street Hoodie Bruiser', accent: '#FB7185', playable: false },
  { slot: 6, id: 'ballerina', shortLabel: 'BALLERINA', name: 'Seraph-07', archetype: 'Cyber Blade Acrobat', accent: '#FDE047', playable: false },
  { slot: 7, id: 'auditor', shortLabel: 'AUDITOR', name: 'Col. Vance', archetype: 'Tactical Counter Striker', accent: '#34D399', playable: false },
  { slot: 8, id: 'shredder', shortLabel: 'SHREDDER', name: 'Kage-Oni', archetype: 'Violet Flame Claw Ninja', accent: '#A855F7', playable: false },
  { slot: 9, id: 'breakdancer', shortLabel: 'BREAKDANCER', name: 'Pulse-X', archetype: 'Neon Capoeira Rhythm', accent: '#38BDF8', playable: false },
  { slot: 10, id: 'dictator', shortLabel: 'DICTATOR', name: 'Director Vex', archetype: 'Syndicate Telekinetic', accent: '#C084FC', playable: false },
  { slot: 11, id: 'origami', shortLabel: 'ORIGAMI BOSS', name: 'Aurelius Core', archetype: 'Golden Origami Colossus', accent: '#F59E0B', playable: false },
];

export const FUTURE_SLOTS = FUTURE_ROSTER_SLOTS.length;
export const getFighter = (id: string): FighterDef => ROSTER.find((f) => f.id === id) ?? ROSTER[0];

// Phase-two definitions only. ROSTER remains the two implemented fighters until
// the renderer and selection flow support the additional character identities.
export type MotionInput = { sequence: readonly string[]; windowFrames: number; move: MoveKey };
export const MOTION_INPUTS: readonly MotionInput[] = [
  { sequence: ['down', 'down-forward', 'forward', 'special'], windowFrames: 24, move: 'special' },
  { sequence: ['forward', 'down', 'down-forward', 'upper'], windowFrames: 24, move: 'upper' },
];
export type FighterBlueprint = FighterDef & { motionInputs: readonly MotionInput[] };
const plannedMoveNames: readonly (readonly [string, string, string, string])[] = [
  ['Route jab', 'Courier heel', 'Rising delivery', 'Red receipt'],
  ['Rivet fist', 'Anchor stamp', 'Dock lift', 'Chain freight'],
  ['Ember jab', 'Hoodie hammer', 'Furnace rise', 'Cinder rush'],
  ['Needle palm', 'Arabesque heel', 'Spiral ascent', 'Prism ribbon'],
  ['Audit jab', 'Penalty boot', 'Inspection rise', 'Final notice'],
  ['Violet swipe', 'Shadow heel', 'Claw ascent', 'Twilight seal'],
  ['Beat tap', 'Vinyl sweep', 'Uptempo rise', 'Bass pulse'],
  ['Directive palm', 'Executive heel', 'Hostile ascent', 'Severance wave'],
  ['Paper edge', 'Golden fold', 'Crane ascent', 'Solar crease'],
  ['Seal jab', 'Ledger kick', 'Vault ascent', 'Midnight dispatch'],
];
const plannedIdentities = [
  ...FUTURE_ROSTER_SLOTS.map((slot) => ({ id: slot.id, name: slot.name, title: slot.archetype, color: slot.accent })),
  { id: 'night-clerk', name: 'Night Clerk', title: 'After-hours dispatcher', color: '#94A3B8' },
];
export const ALL_FIGHTER_DEFINITIONS: FighterBlueprint[] = [
  ...ROSTER.map((fighter) => ({ ...fighter, motionInputs: MOTION_INPUTS })),
  ...plannedIdentities.map((identity, index): FighterBlueprint => {
    const base = movesFor('visor');
    const names = plannedMoveNames[index];
    const moves = Object.fromEntries(MOVE_KEYS.map((key, moveIndex) => [key, {
      ...base[key], name: names[moveIndex],
      damage: base[key].damage + index % 3,
      startup: base[key].startup + index % 4,
      recovery: base[key].recovery + index % 3,
    }])) as Record<MoveKey, Move>;
    return { ...identity, speed: 250 + (index % 5) * 18, look: 'visor', moves, motionInputs: MOTION_INPUTS };
  }),
];
export type StageDefinition = {
  id: string; name: string; backdrop: string; accent: string;
  width: number; height: number; floor: number; implemented: boolean;
};
// Planned stages are data, not selectable arenas or claims of finished scenery.
export const STAGE_DEFINITIONS: readonly StageDefinition[] = [
  { id: 'warehouse', name: 'Shipping Warehouse // Sector 7', backdrop: '#090D16', accent: '#38BDF8', width: 960, height: 440, floor: 370, implemented: true },
  { id: 'loading-dock', name: 'Rainbound Loading Dock', backdrop: '#111827', accent: '#F59E0B', width: 960, height: 440, floor: 370, implemented: false },
  { id: 'sorting-hall', name: 'Midnight Sorting Hall', backdrop: '#1E293B', accent: '#A855F7', width: 960, height: 440, floor: 370, implemented: false },
  { id: 'dispatch-roof', name: 'Dispatch Rooftop', backdrop: '#141824', accent: '#FF2A4B', width: 960, height: 440, floor: 370, implemented: false },
];

// Every fighter that createMatch() can start a match with: the two fully drawn
// fighters plus ten that reuse the shared renderer with their own colour, speed and move table.
export const PLAYABLE_ROSTER: readonly FighterDef[] = ALL_FIGHTER_DEFINITIONS;
export const playableStages = STAGE_DEFINITIONS;

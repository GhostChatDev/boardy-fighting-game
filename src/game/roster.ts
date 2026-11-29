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
const plannedMoveSpecs: readonly (readonly [string, string, string, string, number, number, number, number])[] = [
  ['Route jab', 'Courier heel', 'Rising delivery', 'Red receipt', 7, 12, 15, 10],
  ['Rivet fist', 'Anchor stamp', 'Dock lift', 'Chain freight', 9, 17, 19, 14],
  ['Ember jab', 'Hoodie hammer', 'Furnace rise', 'Cinder rush', 8, 15, 17, 12],
  ['Needle palm', 'Arabesque heel', 'Spiral ascent', 'Prism ribbon', 6, 11, 16, 11],
  ['Audit jab', 'Penalty boot', 'Inspection rise', 'Final notice', 7, 14, 15, 13],
  ['Violet swipe', 'Shadow heel', 'Claw ascent', 'Twilight seal', 6, 13, 18, 12],
  ['Beat tap', 'Vinyl sweep', 'Uptempo rise', 'Bass pulse', 6, 12, 16, 10],
  ['Directive palm', 'Executive heel', 'Hostile ascent', 'Severance wave', 8, 16, 18, 14],
  ['Paper edge', 'Golden fold', 'Crane ascent', 'Solar crease', 10, 18, 20, 15],
  ['Seal jab', 'Ledger kick', 'Vault ascent', 'Midnight dispatch', 7, 13, 15, 11],
];
const plannedIdentities = [
  ...FUTURE_ROSTER_SLOTS.map((slot) => ({ id: slot.id, name: slot.name, title: slot.archetype, color: slot.accent })),
  { id: 'night-clerk', name: 'Night Clerk', title: 'After-hours dispatcher', color: '#94A3B8' },
];
export const ALL_FIGHTER_DEFINITIONS: FighterBlueprint[] = [
  ...ROSTER.map((fighter) => ({ ...fighter, motionInputs: MOTION_INPUTS })),
  ...plannedIdentities.map((identity, index): FighterBlueprint => {
    const spec = plannedMoveSpecs[index];
    const moves: Record<MoveKey, Move> = {
      light: { name: spec[0], damage: spec[4], reach: 88 + (index % 5) * 4, startup: 5 + (index % 3), active: 4, recovery: 11 + (index % 3), push: 14 + (index % 4) * 2 },
      heavy: { name: spec[1], damage: spec[5], reach: 112 + (index % 4) * 6, startup: 13 + (index % 4), active: 6, recovery: 21 + (index % 4), push: 32 + (index % 4) * 3 },
      upper: { name: spec[2], damage: spec[6], reach: 84 + (index % 4) * 4, startup: 10 + (index % 3), active: 8 + (index % 3), recovery: 26 + (index % 4), push: 40 + (index % 4) * 3 },
      special: { name: spec[3], damage: spec[7], reach: 0, startup: 20 + (index % 4), active: 1, recovery: 30 + (index % 4), push: 26 + (index % 4) * 2, projectile: true },
    };
    return { ...identity, speed: 255 + (index % 5) * 18, look: 'visor', moves, motionInputs: MOTION_INPUTS };
  }),
];
export type StageDefinition = {
  id: string; name: string; backdrop: string; accent: string;
  width: number; height: number; floor: number; implemented: boolean;
  skyTop: string; skyMid: string; skyBottom: string; floorTop: string; floorBottom: string; subtitle: string;
};
export const STAGE_DEFINITIONS: readonly StageDefinition[] = [
  { id: 'warehouse', name: 'Shipping Warehouse // Sector 7', backdrop: '#090D16', accent: '#38BDF8', width: 960, height: 500, floor: 420, implemented: true, skyTop: '#0B1220', skyMid: '#101A2B', skyBottom: '#0F172A', floorTop: '#1E293B', floorBottom: '#0F172A', subtitle: 'SECTOR 7' },
  { id: 'loading-dock', name: 'Rainbound Loading Dock', backdrop: '#0B1528', accent: '#F59E0B', width: 960, height: 500, floor: 420, implemented: true, skyTop: '#07101F', skyMid: '#0E2038', skyBottom: '#13304F', floorTop: '#1F2937', floorBottom: '#0B1220', subtitle: 'DOCK 3' },
  { id: 'sorting-hall', name: 'Midnight Sorting Hall', backdrop: '#18112B', accent: '#A855F7', width: 960, height: 500, floor: 420, implemented: true, skyTop: '#120B22', skyMid: '#1E1438', skyBottom: '#2A1A4A', floorTop: '#241A3A', floorBottom: '#120B22', subtitle: 'HALL B' },
  { id: 'dispatch-roof', name: 'Dispatch Rooftop', backdrop: '#1F0E1C', accent: '#FF2A4B', width: 960, height: 500, floor: 420, implemented: true, skyTop: '#1A0A18', skyMid: '#2A1224', skyBottom: '#3B1A30', floorTop: '#2B1722', floorBottom: '#150A12', subtitle: 'ROOFTOP' },
];

// Every fighter that createMatch() can start a match with: the two fully drawn
// fighters plus ten that reuse the shared renderer with their own colour, speed and move table.
export const PLAYABLE_ROSTER: readonly FighterDef[] = ALL_FIGHTER_DEFINITIONS;
export const playableStages = STAGE_DEFINITIONS;

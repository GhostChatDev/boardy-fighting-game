export type MoveKey = 'light' | 'heavy' | 'upper' | 'special';
export type Move = { name: string; damage: number; reach: number; startup: number; active: number; recovery: number; push: number; projectile?: boolean };
export type FighterLook = 'box' | 'visor' | 'oni' | 'origami';
export type FighterDef = { id: string; name: string; title: string; color: string; speed: number; moves: Record<MoveKey, Move>; look: FighterLook };
export const MOVE_KEYS: MoveKey[] = ['light', 'heavy', 'upper', 'special'];

const movesFor = (look: FighterLook): Record<MoveKey, Move> => {
  if (look === 'visor') {
    return {
      light: { name: 'Live wire', damage: 6, reach: 92, startup: 6, active: 4, recovery: 12, push: 16 },
      heavy: { name: 'Crimson drive', damage: 13, reach: 119, startup: 15, active: 6, recovery: 24, push: 36 },
      upper: { name: 'Visor rising', damage: 16, reach: 87, startup: 12, active: 9, recovery: 29, push: 45 },
      special: { name: 'Crimson surge', damage: 11, reach: 0, startup: 23, active: 1, recovery: 34, push: 28, projectile: true },
    };
  }
  if (look === 'oni') {
    return {
      light: { name: 'Shadow claw', damage: 7, reach: 96, startup: 5, active: 4, recovery: 11, push: 14 },
      heavy: { name: 'Phantom slash', damage: 14, reach: 124, startup: 13, active: 6, recovery: 22, push: 34 },
      upper: { name: 'Oni crescent', damage: 17, reach: 92, startup: 11, active: 8, recovery: 27, push: 42 },
      special: { name: 'Violet shuriken', damage: 12, reach: 0, startup: 20, active: 1, recovery: 30, push: 26, projectile: true },
    };
  }
  if (look === 'origami') {
    return {
      light: { name: 'Crane edge', damage: 8, reach: 102, startup: 7, active: 5, recovery: 14, push: 20 },
      heavy: { name: 'Container crush', damage: 16, reach: 128, startup: 16, active: 7, recovery: 26, push: 44 },
      upper: { name: 'Gilded pillar', damage: 18, reach: 96, startup: 13, active: 9, recovery: 30, push: 48 },
      special: { name: 'Singularity beam', damage: 14, reach: 0, startup: 24, active: 1, recovery: 35, push: 34, projectile: true },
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
  { id: 'boardy', name: 'Boardy', title: 'The last courier', color: '#38BDF8', speed: 4.9, look: 'box', moves: movesFor('box') },
  { id: 'volt', name: 'Volt Kazama', title: 'Crimson visor brawler', color: '#FF2A4B', speed: 5.5, look: 'visor', moves: movesFor('visor') },
  { id: 'kage-oni', name: 'Kage-Oni', title: 'Shredder ninja assassin', color: '#A855F7', speed: 5.9, look: 'oni', moves: movesFor('oni') },
  { id: 'aurelius-core', name: 'Aurelius Core', title: 'Golden origami colossus', color: '#F59E0B', speed: 4.4, look: 'origami', moves: movesFor('origami') },
];

export type FutureSlot = {
  id: string;
  name: string;
  archetype: string;
  title?: string;
  accentColor?: string;
  playable: false;
};

export const FUTURE_ROSTER_SLOTS: FutureSlot[] = [
  { id: 'kage-oni', name: 'Kage-Oni', archetype: 'Phase 2 Unlocked — Shredder Ninja', title: 'Violet flame dual-claw rushdown', accentColor: '#A855F7', playable: false },
  { id: 'kung-fu-girl', name: 'Mei-Lin', archetype: 'Kung-Fu Courier Girl', title: 'Rapid kick combinations', accentColor: '#EF4444', playable: false },
  { id: 'dockworker', name: 'Iron Hull', archetype: 'Caged-Helmet Dockworker', title: 'Chain-anchor command grappler', accentColor: '#F97316', playable: false },
  { id: 'brawler', name: 'Blaze-9', archetype: 'Street Hoodie Brawler', title: 'Close-range rushdown bruiser', accentColor: '#FB7185', playable: false },
  { id: 'ballerina', name: 'Seraph-07', archetype: 'White-Gold Cyber Ballerina', title: 'Spinning blade acrobat', accentColor: '#FDE047', playable: false },
  { id: 'auditor', name: 'Col. Vance', archetype: 'Flat-Top Military Auditor', title: 'Tactical counter striker', accentColor: '#34D399', playable: false },
  { id: 'breakdancer', name: 'Pulse-X', archetype: 'Neon Capoeira Breakdancer', title: 'Low-profile rhythm fighter', accentColor: '#38BDF8', playable: false },
  { id: 'dictator', name: 'Director Vex', archetype: 'Executive Syndicate Boss', title: 'Telekinetic cape oppressor', accentColor: '#C084FC', playable: false },
  { id: 'aurelius-core', name: 'Aurelius Core', archetype: 'Phase 2 Unlocked — Golden Origami Boss', title: 'Vortex beam & crane pillars', accentColor: '#F59E0B', playable: false },
];

export const FUTURE_SLOTS = FUTURE_ROSTER_SLOTS.map((s) => `${s.name} (${s.archetype})`);
export const getFighter = (id: string): FighterDef => ROSTER.find((f) => f.id === id) ?? ROSTER[0];

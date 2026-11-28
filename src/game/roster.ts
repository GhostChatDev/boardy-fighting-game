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

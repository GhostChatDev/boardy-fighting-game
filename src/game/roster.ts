export type MoveKey = 'light' | 'heavy' | 'upper' | 'special';
export type Move = { name: string; damage: number; reach: number; startup: number; active: number; recovery: number; push: number; projectile?: boolean };
export type FighterDef = { id: string; name: string; title: string; color: string; speed: number; moves: Record<MoveKey, Move>; look: 'box' | 'visor' };
export const MOVE_KEYS: MoveKey[] = ['light', 'heavy', 'upper', 'special'];
const moves = (volt = false): Record<MoveKey, Move> => ({
  light: { name: volt ? 'Live wire' : 'Express jab', damage: 6, reach: 92, startup: 6, active: 4, recovery: 12, push: 16 },
  heavy: { name: volt ? 'Crimson drive' : 'Stamp kick', damage: 13, reach: 119, startup: 15, active: 6, recovery: 24, push: 36 },
  upper: { name: volt ? 'Visor rising' : 'Electric upper', damage: 16, reach: 87, startup: 12, active: 9, recovery: 29, push: 45 },
  special: { name: volt ? 'Crimson surge' : 'Energy parcel', damage: 11, reach: 0, startup: 23, active: 1, recovery: 34, push: 28, projectile: true },
});
export const ROSTER: FighterDef[] = [
  { id: 'boardy', name: 'Boardy', title: 'The last courier', color: '#38BDF8', speed: 238, moves: moves(), look: 'box' },
  { id: 'volt', name: 'Volt Kazama', title: 'Crimson circuit', color: '#FF2A4B', speed: 258, moves: moves(true), look: 'visor' },
];
// 9 additional original fighters from the 2012 Arcade Select Your Fighter reference photo, ready to be promoted to ROSTER.
export type FutureFighterSlot = {
  slot: number;
  id: string;
  shortLabel: string;
  name: string;
  archetype: string;
  accent: string;
  secondary: string;
  silhouette: 'kungfu' | 'dockworker' | 'brawler' | 'ballerina' | 'auditor' | 'shredder' | 'breakdancer' | 'dictator' | 'origami';
};
export const FUTURE_ROSTER_SLOTS: FutureFighterSlot[] = [
  { slot: 3, id: 'kungfu-girl', shortLabel: 'KUNG-FU GIRL', name: 'Red-Jacket Kung-Fu Courier Girl', archetype: 'High-Kick Express Rushdown', accent: '#EF4444', secondary: '#FBBF24', silhouette: 'kungfu' },
  { slot: 4, id: 'dockworker', shortLabel: 'DOCKWORKER', name: 'Massive Dockworker', archetype: 'Caged-Helm Chain Grappler', accent: '#F59E0B', secondary: '#475569', silhouette: 'dockworker' },
  { slot: 5, id: 'brawler', shortLabel: 'BRAWLER', name: 'Flame-Visor Street Brawler', archetype: 'Pyro Hoodie Pressure Fighter', accent: '#FF5500', secondary: '#DC2626', silhouette: 'brawler' },
  { slot: 6, id: 'ballerina', shortLabel: 'BALLERINA', name: 'White-and-Gold Cyber-Ballerina Android', archetype: 'Gyro-Pirouette Zoning Android', accent: '#FDE047', secondary: '#F8FAFC', silhouette: 'ballerina' },
  { slot: 7, id: 'auditor', shortLabel: 'AUDITOR', name: 'Flat-Top Military Auditor', archetype: 'Clipboard & Holster Tactician', accent: '#65A30D', secondary: '#365314', silhouette: 'auditor' },
  { slot: 8, id: 'shredder', shortLabel: 'SHREDDER', name: 'Neon Capoeira Shredder Ninja', archetype: 'Twin-Blade Violet Shinobi', accent: '#A855F7', secondary: '#4A2E74', silhouette: 'shredder' },
  { slot: 9, id: 'breakdancer', shortLabel: 'BREAKDANCER', name: 'Neon Capoeira Breakdancer', archetype: 'Masked Rhythm Kick Specialist', accent: '#C026D3', secondary: '#311042', silhouette: 'breakdancer' },
  { slot: 10, id: 'dictator', shortLabel: 'DICTATOR', name: 'Executive Board Dictator', archetype: 'Iron-Suit Corporate Overlord', accent: '#DC2626', secondary: '#1E293B', silhouette: 'dictator' },
  { slot: 11, id: 'origami', shortLabel: 'ORIGAMI', name: 'Golden Origami Boss', archetype: 'Low-Poly Solar Singularity Boss', accent: '#FACC15', secondary: '#F59E0B', silhouette: 'origami' },
];
export const FUTURE_SLOTS = FUTURE_ROSTER_SLOTS.length;
export const PALETTE = {
  bg: '#090D16', surface: '#111827', steel: '#1E293B', border: '#334155', text: '#F8FAFC', muted: '#94A3B8',
  boardy: '#38BDF8', box: '#C89664', boxDark: '#A47449', volt: '#FF2A4B', neon: '#22FF66',
  gold: '#F59E0B', health: '#10B981', danger: '#EF4444', suit: '#1E2433', tie: '#DC2626',
  shoe: '#5C3A21', denim: '#2B3648', purple: '#4A2E74', black: '#0B101B',
};

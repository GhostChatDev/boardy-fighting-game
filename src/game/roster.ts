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
// Reserved slots deliberately contain no invented names, stats, or playable flag.
// To extend: add a FighterDef, supply its renderer, then cover its moves with rules tests.
export const FUTURE_SLOTS = 9;
export const PALETTE = {
  bg: '#090D16', surface: '#111827', steel: '#1E293B', border: '#334155', text: '#F8FAFC', muted: '#94A3B8',
  boardy: '#38BDF8', box: '#C89664', boxDark: '#A47449', volt: '#FF2A4B', neon: '#22FF66',
  gold: '#F59E0B', health: '#10B981', danger: '#EF4444', suit: '#1E2433', tie: '#DC2626',
  shoe: '#5C3A21', denim: '#2B3648', purple: '#4A2E74', black: '#0B101B',
};

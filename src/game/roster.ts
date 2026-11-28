export type AttackButton = 'light' | 'heavy' | 'kick' | 'special';

export interface MoveDef {
  button: AttackButton;
  name: string;
  keyHint: string;
  startupFrames: number;
  activeFrames: number;
  recoveryFrames: number;
  damage: number;
  chipDamage: number;
  hitstunFrames: number;
  blockstunFrames: number;
  knockbackX: number;
  knockbackY: number;
  lungeX: number;
  reachX: number;
  hitboxYOffset: number;
  hitboxHeight: number;
  spawnsProjectile?: {
    speedX: number;
    width: number;
    height: number;
    color: string;
    secondaryColor: string;
    kind: 'parcel' | 'plasma';
  };
  fxColor: string;
}

export interface FighterPalette {
  primary: string;
  secondary: string;
  accent: string;
  aura: string;
  skinOrBox: string;
}

export interface FighterDef {
  id: string;
  name: string;
  title: string;
  archetype: string;
  origin: string;
  playable: boolean;
  maxHealth: number;
  walkSpeed: number;
  jumpVelocity: number;
  palette: FighterPalette;
  signatureQuote: string;
  visualNotes: string;
  moves: Record<AttackButton, MoveDef>;
}

const DEFAULT_MOVES_TEMPLATE: Record<AttackButton, MoveDef> = {
  light: {
    button: 'light',
    name: 'Quick Jab',
    keyHint: 'U / J',
    startupFrames: 5,
    activeFrames: 4,
    recoveryFrames: 8,
    damage: 45,
    chipDamage: 6,
    hitstunFrames: 12,
    blockstunFrames: 8,
    knockbackX: 4.5,
    knockbackY: 0,
    lungeX: 2.0,
    reachX: 78,
    hitboxYOffset: -85,
    hitboxHeight: 36,
    fxColor: '#38BDF8',
  },
  heavy: {
    button: 'heavy',
    name: 'Launcher Upper',
    keyHint: 'I / K',
    startupFrames: 9,
    activeFrames: 6,
    recoveryFrames: 14,
    damage: 95,
    chipDamage: 14,
    hitstunFrames: 20,
    blockstunFrames: 12,
    knockbackX: 8.5,
    knockbackY: -6.5,
    lungeX: 5.5,
    reachX: 88,
    hitboxYOffset: -105,
    hitboxHeight: 64,
    fxColor: '#60A5FA',
  },
  kick: {
    button: 'kick',
    name: 'Step Side Kick',
    keyHint: 'O / L',
    startupFrames: 7,
    activeFrames: 5,
    recoveryFrames: 11,
    damage: 65,
    chipDamage: 9,
    hitstunFrames: 15,
    blockstunFrames: 10,
    knockbackX: 6.5,
    knockbackY: -1.5,
    lungeX: 3.5,
    reachX: 92,
    hitboxYOffset: -64,
    hitboxHeight: 40,
    fxColor: '#93C5FD',
  },
  special: {
    button: 'special',
    name: 'Energy Wave',
    keyHint: 'P / ;',
    startupFrames: 11,
    activeFrames: 6,
    recoveryFrames: 16,
    damage: 80,
    chipDamage: 15,
    hitstunFrames: 18,
    blockstunFrames: 13,
    knockbackX: 7.5,
    knockbackY: -2.5,
    lungeX: 1.0,
    reachX: 75,
    hitboxYOffset: -82,
    hitboxHeight: 44,
    fxColor: '#38BDF8',
  },
};

export const INITIAL_ROSTER: FighterDef[] = [
  {
    id: 'boardy',
    name: 'Boardy',
    title: 'The Unstamped Protagonist',
    archetype: 'Shoto / Mishima Hybrid',
    origin: 'Sector 7 Automated Sorting Hub',
    playable: true,
    maxHealth: 1000,
    walkSpeed: 4.8,
    jumpVelocity: -14.8,
    palette: {
      primary: '#1E293B',
      secondary: '#DC2626',
      accent: '#38BDF8',
      aura: '#60A5FA',
      skinOrBox: '#D4A373',
    },
    signatureQuote: 'Return to sender—with high-voltage postage.',
    visualNotes: 'Corrugated cardboard box head with marker smile, tailored charcoal suit, crimson tie, blue electric crouch-dash & parcel fireball.',
    moves: {
      light: {
        ...DEFAULT_MOVES_TEMPLATE.light,
        name: 'Box Corner Jab',
        damage: 45,
        reachX: 80,
        fxColor: '#38BDF8',
      },
      heavy: {
        ...DEFAULT_MOVES_TEMPLATE.heavy,
        name: 'Electric Crouch-Dash Uppercut',
        startupFrames: 8,
        activeFrames: 7,
        recoveryFrames: 13,
        damage: 100,
        chipDamage: 16,
        lungeX: 7.0,
        reachX: 90,
        knockbackX: 9.0,
        knockbackY: -7.5,
        fxColor: '#38BDF8',
      },
      kick: {
        ...DEFAULT_MOVES_TEMPLATE.kick,
        name: 'Express Stamp Kick',
        damage: 68,
        reachX: 94,
        fxColor: '#60A5FA',
      },
      special: {
        ...DEFAULT_MOVES_TEMPLATE.special,
        name: 'Energy Parcel Fireball',
        startupFrames: 10,
        activeFrames: 5,
        recoveryFrames: 15,
        damage: 80,
        chipDamage: 16,
        reachX: 70,
        fxColor: '#38BDF8',
        spawnsProjectile: {
          speedX: 8.5,
          width: 44,
          height: 38,
          color: '#D4A373',
          secondaryColor: '#38BDF8',
          kind: 'parcel',
        },
      },
    },
  },
  {
    id: 'volt-kazama',
    name: 'Volt Kazama',
    title: 'Neon Alley Igniter',
    archetype: 'Cyber-Street Rushdown',
    origin: 'Shinjuku Overpass District',
    playable: true,
    maxHealth: 1000,
    walkSpeed: 5.4,
    jumpVelocity: -15.2,
    palette: {
      primary: '#27272A',
      secondary: '#EF4444',
      accent: '#22C55E',
      aura: '#F97316',
      skinOrBox: '#E0AC8B',
    },
    signatureQuote: 'My visor locks on before you even raise your guard!',
    visualNotes: 'Spiky dark hair, blazing orange-gold cyber visor, neon green neck headphones, cropped biker jacket, crimson flame gauntlet punch.',
    moves: {
      light: {
        ...DEFAULT_MOVES_TEMPLATE.light,
        name: 'Visor Snap Jab',
        startupFrames: 4,
        activeFrames: 4,
        recoveryFrames: 7,
        damage: 42,
        lungeX: 3.0,
        reachX: 78,
        fxColor: '#F97316',
      },
      heavy: {
        ...DEFAULT_MOVES_TEMPLATE.heavy,
        name: 'Crimson Plasma Straight',
        startupFrames: 8,
        activeFrames: 7,
        recoveryFrames: 13,
        damage: 105,
        chipDamage: 18,
        lungeX: 8.5,
        reachX: 98,
        knockbackX: 10.5,
        knockbackY: -5.0,
        fxColor: '#EF4444',
      },
      kick: {
        ...DEFAULT_MOVES_TEMPLATE.kick,
        name: 'Asphalt Spark Sweep',
        startupFrames: 6,
        activeFrames: 6,
        recoveryFrames: 10,
        damage: 65,
        lungeX: 4.5,
        reachX: 92,
        fxColor: '#F59E0B',
      },
      special: {
        ...DEFAULT_MOVES_TEMPLATE.special,
        name: 'Overdrive Flame Surge',
        startupFrames: 10,
        activeFrames: 6,
        recoveryFrames: 15,
        damage: 85,
        chipDamage: 16,
        lungeX: 3.5,
        reachX: 82,
        fxColor: '#EF4444',
        spawnsProjectile: {
          speedX: 9.2,
          width: 48,
          height: 34,
          color: '#EF4444',
          secondaryColor: '#F59E0B',
          kind: 'plasma',
        },
      },
    },
  },
  // 9 Extensible Roster Slots for Future Builds (11 Total Roster)
  {
    id: 'kurogane-vance',
    name: 'Kurogane Vance',
    title: 'Phantom Claw Enforcer',
    archetype: 'Shadow Clone Rushdown',
    origin: 'Sub-Level Vault 04',
    playable: false,
    maxHealth: 950,
    walkSpeed: 5.8,
    jumpVelocity: -15.6,
    palette: {
      primary: '#1E1B4B',
      secondary: '#A855F7',
      accent: '#C084FC',
      aura: '#9333EA',
      skinOrBox: '#E2E8F0',
    },
    signatureQuote: 'Two shadows strike before the chains stop rattling.',
    visualNotes: 'Horned white oni mask, twin steel wrist-claws, violet wraith aura and shadow afterimage (Reference Photo 2).',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'aegis-fold',
    name: 'Aegis-09 Fold',
    title: 'Singularity Cargo Core',
    archetype: 'Zoner / Boss Construct',
    origin: 'Orbital Freight Gate',
    playable: false,
    maxHealth: 1200,
    walkSpeed: 3.6,
    jumpVelocity: -12.5,
    palette: {
      primary: '#B45309',
      secondary: '#F59E0B',
      accent: '#FEF08A',
      aura: '#FBBF24',
      skinOrBox: '#D97706',
    },
    signatureQuote: 'All tonnage converges at the golden horizon.',
    visualNotes: 'Origami golden crane plates fused with shipping containers around a gravity-vortex beam core (Reference Photo 4).',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'sora-crate',
    name: 'Sora Crate',
    title: 'Sky-Hook courier',
    archetype: 'Aerial Mobility Mixup',
    origin: 'Gantry Crane 12',
    playable: false,
    maxHealth: 920,
    walkSpeed: 5.5,
    jumpVelocity: -16.0,
    palette: {
      primary: '#0F766E',
      secondary: '#2DD4BF',
      accent: '#FDE047',
      aura: '#14B8A6',
      skinOrBox: '#FDBA74',
    },
    signatureQuote: 'No floor required when you own the rafters.',
    visualNotes: 'Lightweight harness fighter using magnetic grapple hooks.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'hana-tape',
    name: 'Hana Tape',
    title: 'Adhesive Judo Ace',
    archetype: 'Command Grappler',
    origin: 'Packaging Wing B',
    playable: false,
    maxHealth: 1080,
    walkSpeed: 4.3,
    jumpVelocity: -14.0,
    palette: {
      primary: '#9D174D',
      secondary: '#F472B6',
      accent: '#FBCFE8',
      aura: '#EC4899',
      skinOrBox: '#FED7AA',
    },
    signatureQuote: 'Once sealed, this match is non-refundable.',
    visualNotes: 'Heavy industrial packing-tape ribbons wrapped around forearms for throws.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'riku-barcode',
    name: 'Riku Barcode',
    title: 'Red-Line Inspector',
    archetype: 'Counter / Parry Specialist',
    origin: 'Customs Checkpoint Alpha',
    playable: false,
    maxHealth: 980,
    walkSpeed: 4.9,
    jumpVelocity: -14.5,
    palette: {
      primary: '#111827',
      secondary: '#F43F5E',
      accent: '#FFFFFF',
      aura: '#E11D48',
      skinOrBox: '#E5E7EB',
    },
    signatureQuote: 'Every flaw in your footwork just scanned in red.',
    visualNotes: 'Monochrome striped trench coat with laser-sight tonfas.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'mako-pallet',
    name: 'Mako Pallet',
    title: 'Forklift Breaker',
    archetype: 'Armored Juggernaut',
    origin: 'Heavy Loading Bay 01',
    playable: false,
    maxHealth: 1250,
    walkSpeed: 3.4,
    jumpVelocity: -12.8,
    palette: {
      primary: '#78350F',
      secondary: '#F97316',
      accent: '#FDE047',
      aura: '#EA580C',
      skinOrBox: '#D6D3D1',
    },
    signatureQuote: 'Step into the yellow zone and get stacked!',
    visualNotes: 'Timber-and-steel exosuit built from reinforced dock pallets.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'nyx-bubblewrap',
    name: 'Nyx Pop',
    title: 'Pneumatic Trickster',
    archetype: 'Hit-Confirm Evasive',
    origin: 'Fragile Goods Vault',
    playable: false,
    maxHealth: 940,
    walkSpeed: 5.3,
    jumpVelocity: -15.4,
    palette: {
      primary: '#0369A1',
      secondary: '#7DD3FC',
      accent: '#E0F2FE',
      aura: '#38BDF8',
      skinOrBox: '#F1F5F9',
    },
    signatureQuote: 'Hit me all you want—you only pop the armor!',
    visualNotes: 'Translucent air-cell jacket that detonates on block.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'taro-stamp',
    name: 'Taro Stamp',
    title: 'Priority Air Striker',
    archetype: 'Rekka Kickboxer',
    origin: 'Airmail Tarmac 3',
    playable: false,
    maxHealth: 1000,
    walkSpeed: 5.1,
    jumpVelocity: -15.0,
    palette: {
      primary: '#1D4ED8',
      secondary: '#EF4444',
      accent: '#F8FAFC',
      aura: '#3B82F6',
      skinOrBox: '#FDE68A',
    },
    signatureQuote: 'First-class kicks, delivered in three hits.',
    visualNotes: 'Ink-stained shin guards that leave red priority seals on impact.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
  {
    id: 'zero-manifest',
    name: 'Zero Manifest',
    title: 'Chief Logistics Auditor',
    archetype: 'Stance Boss',
    origin: 'Executive Penthouse',
    playable: false,
    maxHealth: 1100,
    walkSpeed: 4.7,
    jumpVelocity: -14.6,
    palette: {
      primary: '#090D16',
      secondary: '#10B981',
      accent: '#6EE7B7',
      aura: '#059669',
      skinOrBox: '#D1FAE5',
    },
    signatureQuote: 'Unregistered prototypes will be purged from the ledger.',
    visualNotes: 'Holographic clipboard blades and emerald matrix barrier.',
    moves: DEFAULT_MOVES_TEMPLATE,
  },
];

// Live mutable registry copy so new fighters can be registered dynamically or toggled playable
const rosterRegistry: FighterDef[] = INITIAL_ROSTER.map((f) => ({ ...f }));

export function getRoster(): FighterDef[] {
  return rosterRegistry;
}

export function getPlayableFighters(): FighterDef[] {
  return rosterRegistry.filter((f) => f.playable);
}

export function getUpcomingFighters(): FighterDef[] {
  return rosterRegistry.filter((f) => !f.playable);
}

export function getFighterById(id: string): FighterDef {
  const found = rosterRegistry.find((f) => f.id === id);
  return found || rosterRegistry[0];
}

/**
 * Simple API to register or unlock one of the other nine original fighters (or a brand new fighter) later.
 */
export function registerFighter(fighter: FighterDef): FighterDef[] {
  const idx = rosterRegistry.findIndex((f) => f.id === fighter.id);
  if (idx >= 0) {
    rosterRegistry[idx] = { ...fighter };
  } else {
    rosterRegistry.push({ ...fighter });
  }
  return rosterRegistry;
}

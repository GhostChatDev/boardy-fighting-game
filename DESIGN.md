# DESIGN.md — Boardy Fighting Game: The Last Parcel Stands

## 1. Visual Reference Analysis (from Attached Reference Photos)

1. **Photo 1 — Volt Kazama (Crimson-Fist Neon Brawler)**
   - **Subject & Pose**: Spiky dark-haired street fighter lunging forward with a blazing crimson-energy straight punch (`#FF2A4B` to `#FF7733` flame trail), wearing a flaming orange-gold visor (`#FFB800` / `#FF5500`), glowing neon-green headphones (`#22FF66`) draped around his neck, cropped dark leather jacket (`#1E1D24`), distressed denim jeans (`#2B3648`), and heavy combat boots.
   - **Environment**: Dark cyberpunk neon street alley at night (`#0B101B` to `#141C2B`) with vertical cyan (`#38BDF8`) and red-orange (`#F97316`) signage and warm ground sparks.
2. **Photo 2 — Kage-Oni (Purple-Flame Claw Assassin — Roster Slot #3 Reference)**
   - **Subject & Pose**: Low, wide assassin stance in an industrial warehouse, wearing a white/purple scarred Oni mask with glowing red eyes, purple-armored shinobi gear (`#231A34` / `#4A2E74`), twin forearm triple-claws, wreathed in violet-magenta shadow flames (`#C026D3` / `#A855F7`) with a dark shadow clone trailing behind.
   - **Environment**: Gritty industrial warehouse interior with steel catwalks, chains hanging from girders, grated metal flooring, and cold slate-blue/violet lighting (`#111522`).
3. **Photo 3 — Boardy Turnaround (Protagonist — Shoto / Mishima Hybrid)**
   - **Subject & Poses**:
     - *Pose 1 (Neutral Fighting Stance)*: Crisp charcoal-navy tailored business suit (`#1E2433`), white dress shirt (`#F8FAFC`), crimson silk tie (`#DC2626`), brown dress shoes (`#5C3A21`), and an iconic corrugated cardboard box head (`#C89664` / `#A47449`) with a bold black marker smiley face.
     - *Pose 2 (Electric Crouch-Dash Uppercut)*: Deep crouch-step surging with electric cyan-blue lightning (`#38BDF8` / `#0284C7` / `#E0F2FE`) crackling around the raised right fist.
     - *Pose 3 (Energy Parcel Fireball)*: Two-handed martial projection firing a glowing blue-flame corrugated parcel box (`#0EA5E9` / `#60A5FA`) complete with smiley face and red parcel stamps.
4. **Photo 4 — Aurelius Core (Golden Origami-Container Singularity Boss — Roster Slot #11 Reference)**
   - **Subject & Pose**: Colossal geometric golden origami-crane and shipping-container construct (`#F59E0B` / `#FDE047`) with a swirling purple-gold cosmic vortex core (`#3B0764` / `#FBBF24`) firing a massive solar-gold beam while vertical pillars of light erupt from the fractured warehouse floor.

---

## 2. Color Tokens (CSS Variables & Canvas Palette)

- `--bg-void`: `#090D16` (deep industrial night background)
- `--bg-surface`: `#111827` (warehouse panel & HUD container surface)
- `--bg-elevated`: `#1E293B` (fighter cards, control dock surface)
- `--border-steel`: `#334155` (structural steel borders)
- `--text-primary`: `#F8FAFC` (crisp white HUD & title typography)
- `--text-muted`: `#94A3B8` (secondary labels, move inputs, frame hints)
- `--accent-boardy`: `#38BDF8` (electric cyan — Boardy lightning & parcel energy)
- `--accent-boardy-box`: `#C89664` (corrugated kraft cardboard)
- `--accent-volt`: `#FF2A4B` (crimson surge — Volt Kazama punch & visor fire)
- `--accent-volt-neon`: `#22FF66` (Volt headphone neon green accent)
- `--accent-gold`: `#F59E0B` (timer, round win pips, Aurelius boss gold)
- `--health-high`: `#10B981` (emerald health bar fill)
- `--health-warn`: `#F59E0B` (amber mid-health fill)
- `--health-low`: `#EF4444` (crimson critical health & damage trail)

---

## 3. Typography & Spacing Scale

- **Font Stack**: `'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif` for clean UI; `'JetBrains Mono', 'Fira Code', monospace` with `font-variant-numeric: tabular-nums` for match timer, combo counter, damage readouts, and frame-step diagnostics.
- **Type Scale**:
  - Title Display: `clamp(1.5rem, 3.5vw, 2.5rem)`, weight `800`, uppercase tracking `0.04em`
  - Screen Header: `clamp(1.125rem, 2.2vw, 1.5rem)`, weight `700`
  - Body / Story Text: `0.95rem` (`15.2px`), line-height `1.5`
  - HUD / Button Labels: `0.78rem` (`12.5px`), weight `700`, `tabular-nums`
- **Spacing Scale**: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`
- **Corner Radii**: `6px` for industrial steel cards/buttons, `10px` for modal/stage containers.

---

## 4. Layout & Non-Overlapping Control Architecture

- **Desktop (`>= 900px`)**:
  - Top bar: Game title, current screen badge, Mute audio toggle, Reduced-Motion toggle, and Instant Restart button.
  - Center stage: `16:9` high-DPI HTML5 Canvas (`960x540` logical resolution) containing the HUD at the top (`y: 16..84`) and fighters on the Warehouse floor (`y: 440`), plus a dedicated dock below the canvas for touch/click controls and keyboard legend.
- **Phone / Tablet (`< 900px`, tested at `390px` and `820px`)**:
  - Stacked vertical layout (`100dvh`, zero horizontal overflow):
    1. Compact Top Header (`44px`)
    2. Arena Canvas Container (takes upper ~58% of height; HUD inside top of canvas, fighters in lower-middle arena floor)
    3. Dedicated Touch Control Deck **below** the canvas (takes lower ~34% of height, `min-height: 48px` per button, `touch-action: none`). Because the controls live in their own structural dock underneath the canvas, **touch buttons never cover the fighters**.

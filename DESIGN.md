# DESIGN.md — Boardy Fighting Game: The Last Parcel Stands

## 1. Visual Reference Analysis (from Attached Reference Photos)

1. **Photo 1 — 2012 Arcade "SELECT YOUR FIGHTER" Roster & Pedestal Screen**
   - **Header & Arcade Chrome**: Top-left `"P1 START"` with `"2012 arcade"` orange badge, `"SCORE 163"`, `"LIFE"`, and central `"TIME 98"` flanked by dual angled yellow life bars and cyan under-bars. Bottom-right `"CREDIT 01"`.
   - **Centerpiece Pedestal**: Large neon `"BOARDY FIGHTING GAME"` sign behind `"SELECT YOUR FIGHTER"` in bold yellow arcade lettering. The selected fighter stands full-body on a glowing hexagonal blue pedestal in the center, surrounded by the 11-fighter cast in dynamic low-poly 3D / cel-shaded poses:
     - *Boardy* (center pedestal, cardboard box head with smiley face, dark tailored suit, red tie)
     - *Volt Kazama / Lightning Punk CEO & Flame-Visor Street Brawler* (spiky dark hair, sleeveless torn denim vest or red flame hoodie, electric/crimson aura)
     - *Red-Jacket Kung-Fu Courier Girl*
     - *Massive Dockworker* (caged helmet & heavy chains)
     - *White-and-Gold Cyber-Ballerina Android*
     - *Flat-Top Military Auditor*
     - *Neon Capoeira Breakdancer*
     - *Neon Capoeira Shredder Ninja*
     - *Executive Dictator*
     - *Golden Origami Boss* (faceted low-poly golden giant)
   - **Bottom 2×6 Portrait Grid**: 12 arcade portrait tiles with yellow selection borders (`BOARDY`, `VOLT KAZAMA`, `KUNG-FU GIRL`, `DOCKWORKER`, `BRAWLER`, `BALLERINA`, `AUDITOR`, `SHREDDER`, `BREAKDANCER`, `DICTATOR`, `ORIGAMI`, `BOSS`).
2. **Photo 2 — Character Turnaround / BOARDY (Protagonist — Shoto / Mishima Hybrid)**
   - **Pose 1 (Neutral Fighting Stance)**: Faceted low-poly 3D cardboard box head (`#C89664` top/front planes, `#A47449` side plane, `#855832` under-flap shadow) with bold marker eyes and curved smile, navy-charcoal tailored suit (`#1E2433` lit facet, `#141824` shadow facet) with crisp lapel folds, white shirt collar, crimson tie (`#DC2626`), clenched fists, and brown dress shoes (`#5C3A21`).
   - **Pose 2 (Electric Crouch-Dash Uppercut)**: Deep lunging crouch-dash with surging cyan-white lightning arcs (`#38BDF8`, `#E0F2FE`) crackling along his back and raised right uppercut fist.
   - **Pose 3 (Energy Parcel Fireball)**: Two-handed martial projection launching a 3D isometric corrugated parcel box wreathed in electric blue flames (`#0EA5E9`, `#60A5FA`), complete with smiley face and red parcel stamps.
3. **Photo 3 — In-Game Fight Screen ("SHIPPING WAREHOUSE // SECTOR 7")**
   - **Top Arcade HUD**:
     - Left & right 3D portrait frames showing **BOARDY** (left) and **VOLT KAZAMA** (right) breaking slightly out of silver-beveled portrait boxes.
     - Skewed trapezoidal metallic health bars (`#10B981` / `#84CC16` green-lime fill over `#991B1B` red damage under-bar), `SCORE: 124800` above P1 bar, and central gold `TIME: 76`.
   - **Bottom Arcade HUD**:
     - Left and right skewed `SUPER GAUGE` meters at the bottom corners (`#F8FAFC` / `#FACC15` glowing fill).
   - **Low-Poly 3D Fighters & Clash Effects**:
     - Boardy lunging with a blazing fiery-orange/gold parcel punch bursting with 3D cardboard cube fragments against Volt Kazama (spiky dark hair, sleeveless torn dark-blue denim vest, muscular arms, blue electric guard sparks, ripped jeans, heavy boots).
   - **Shipping Warehouse // Sector 7 Stage**:
     - Glowing cyan neon sign `"SHIPPING WAREHOUSE // SECTOR 7"` mounted on the back steel bulkhead, automated conveyor belts on the left carrying cardboard boxes past a glowing sorting console, tall steel shelving racks loaded with parcels, wooden X-braced crates on the right, teal-blue industrial ceiling spotlights, and painted yellow/white floor hazard markings.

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
- `--health-high`: `#84CC16` (arcade lime-emerald health bar fill)
- `--health-warn`: `#F59E0B` (amber mid-health fill)
- `--health-low`: `#EF4444` (crimson critical health & damage trail)

---

## 3. Typography & Spacing Scale

- **Font Stack**: `'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif` for clean UI; `'JetBrains Mono', 'Fira Code', monospace` with `font-variant-numeric: tabular-nums` for match timer, score counter, damage readouts, and frame-step diagnostics.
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
  - Top bar: Game title, current screen badge, Motion toggle, and quick screen switches.
  - Center stage: `16:9` high-DPI HTML5 Canvas (`960x500` logical resolution) rendering the full Low-Poly 3D Shipping Warehouse // Sector 7 arena, in-canvas arcade HUD (angled health bars, 3D fighter portraits, score, timer, and bottom Super Gauges), plus a dedicated dock below the canvas for touch/click controls and keyboard legend.
- **Phone / Tablet (`< 900px`, tested at `390px` and `820px`)**:
  - Stacked vertical layout (zero horizontal overflow):
    1. Compact Top Header
    2. Arena Canvas Container (HUD inside top/bottom of canvas, low-poly 3D fighters in center arena floor)
    3. Dedicated Touch Control Deck **below** the canvas (`min-height: 48px` per button, `touch-action: none`). Because the controls live in their own structural dock underneath the canvas, **touch buttons never cover the fighters**.

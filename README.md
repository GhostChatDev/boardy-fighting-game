# Boardy Fighting Game — *The Last Parcel Stands.*

An original 2D arcade fighting game prototype built with TypeScript, React, and a fixed-step (`60 Hz`) HTML5 Canvas combat engine.

## Story

- **SETUP:** Every midnight inside Sector 7's automated freight warehouse, an anonymous courier known only as Boardy straps on a corrugated smile and steps into the underground Iron Waybill tournament to keep the district's independent couriers free.
- **TROUBLE:** When neon-visor street prodigy Volt Kazama storms the dock to seize the master routing core, the warehouse lockdown traps eleven fighters inside a single steel cage.
- **TURN:** The parcel ticking inside Boardy's own cardboard helm isn't cargo at all—it is the warehouse's living ignition key, and it only opens for whoever is still standing at dawn. **The Last Parcel Stands.**

## What Works in This First Prototype

- **Title & Story Screen:** Shows the 3-beat story intro with a single tap, click, or key press (`Enter` / `Space`) to skip straight into Character Select, or jump directly into an instant match.
- **Character Select & 11-Fighter Roster Registry:**
  - **2 Playable Fighters:**
    - **Boardy** (*The last courier*): Tailored charcoal suit, crimson tie, corrugated cardboard box head, Electric Uppercut (`UP`), and Energy Parcel Fireball projectile (`SP`).
    - **Volt Kazama** (*Crimson circuit*): Flaming visor, neon-green headphones, leather jacket, high walk speed, Visor Rising Upper (`UP`), and Crimson Surge projectile (`SP`).
  - **9 Extensible Roster Slots:** Structured data registry (`src/game/roster.ts`) holding all 9 additional original fighters (`FUTURE_ROSTER_SLOTS`: Kung-Fu Girl, Dockworker, Brawler, Ballerina, Auditor, Shredder, Breakdancer, Dictator, and Golden Origami Boss). To add a fighter, define its stats and four moves in `ROSTER` in `src/game/roster.ts`, then add its visual silhouette in `src/game/render.ts` and tests for its moves. Reserved slots are not playable.
  - **Match Mode Toggle:** Play **1P vs CPU** (AI opponent) or **2P Local Keyboard** (shared keyboard).
- **Playable Sector 7 Warehouse Arena:** Industrial steel pillars, catwalk beams, mesh cages, shipping containers, hanging chains, grated floor, hit-stop freeze frames (`2–4 frames`), trauma-squared screen shake, guard/hit sparks, and floating damage popups.
- **Combat System:**
  - Movement (walk left/right, jump with 6-frame coyote & jump-buffer grace, standing block/guard that reduces incoming damage to 20% chip damage).
  - 4 distinct attack buttons per fighter: **Light (`LP`)**, **Heavy (`HP`)**, **Uppercut (`UP`)**, and **Special (`SP`)** (fires Boardy's Energy Parcel Fireball or Volt's Crimson Surge).
  - Color-coded health bars (`100 HP`), 60-second match countdown timer, K.O. and Time Over winner resolution, Pause/Resume overlay, and 1-tap or `R`-key Instant Restart.
- **Controls (Desktop Keyboard & Mobile Touch Deck):**
  - Touch controls sit in a dedicated dock **below** the arena canvas so thumbs never cover the fighters.
  - Reduced Motion toggle in the top navigation bar disables screen shake and hit flashes.

## Controls

| Action | Player 1 (Keyboard) | Player 2 (2P Local Mode) | Touch / Mouse Dock |
| :--- | :--- | :--- | :--- |
| **Move Left / Right** | `A` / `D` | `Left Arrow` / `Right Arrow` | `◀ LEFT` / `RIGHT ▶` |
| **Jump** | `W` | `Up Arrow` | `▲ JUMP` |
| **Block / Guard** | `S` or `Shift` | `Down Arrow` or `/` | `BLOCK` |
| **1. Light Attack** | `J` or `Z` | `1` or `N` | `1. Light` |
| **2. Heavy Attack** | `K` or `X` | `2` or `M` | `2. Heavy` |
| **3. Uppercut** | `U` or `C` | `3` or `,` | `3. Upper` |
| **4. Special Projectile** | `I` or `V` | `4` or `.` | `4. Special` |
| **Skip Story Intro** | `Enter` or `Space` | — | `Skip Story / Character Select` |
| **Pause / Restart** | `P` or `Escape` / `R` | `R` | `Pause (P)` / `Restart Match (R)` |

## How to Run Locally

Requires **Node.js 22+**.

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check and build production bundle to dist/
npm test         # Run Vitest unit tests on combat rules and roster registry
```

## What Is Still Missing (Planned for Later Builds)

- Playable move sets, custom silhouettes, and AI profiles for the 9 reserved roster fighters in `FUTURE_ROSTER_SLOTS`.
- Synthesized sound effects / music and persistent win-streak save data.
- Crouching attacks, throws, super meter consumption, and best-of-3 multi-round arcade ladders.

## License

MIT License — see [LICENSE](LICENSE). Visuals use original Canvas shapes and effects, not imported franchise artwork. Sound is not implemented. This is a 2D concept prototype, not a full 3D recreation of the reference images; the pedestal roster, portrait HUD, and functional super gauges are not implemented.

---
<img src="https://ghostchat.tech/icons/ghost-code-dev.png" width="20" height="20" alt="" align="top"> Built by [Ghost Code Dev](https://ghostchat.tech)

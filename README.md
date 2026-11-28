# Boardy Fighting Game — *The Last Parcel Stands.*

An original 2D arcade fighting game prototype built with TypeScript, React, and a fixed-step (`60 Hz`) HTML5 Canvas combat engine.

## Story

- **SETUP:** Every midnight inside Sector 7's automated freight warehouse, an anonymous courier known only as Boardy straps on a corrugated smile and steps into the underground Iron Waybill tournament to keep the district's independent couriers free.
- **TROUBLE:** When neon-visor street prodigy Volt Kazama storms the dock to seize the master routing core, the warehouse lockdown traps eleven fighters inside a single steel cage.
- **TURN:** The parcel ticking inside Boardy's own cardboard helm isn't cargo at all—it is the warehouse's living ignition key, and it only opens for whoever is still standing at dawn. **The Last Parcel Stands.**

## What Works in This First Prototype

- **Title & Story Screen:** Shows the 3-beat story intro with a single tap, click, or key press (`Enter` / `Space`) to skip straight into Character Select, or jump directly into a quick match.
- **Character Select & 11-Fighter Roster Registry:**
  - **2 Playable Fighters:**
    - **Boardy** (*Shoto / Mishima Hybrid*): Tailored suit, crimson tie, corrugated cardboard box head, Electric Crouch-Dash Uppercut, and Energy Parcel Fireball projectile.
    - **Volt Kazama** (*Rushdown / Crimson Brawler*): Flaming visor, neon-green headphones, leather jacket, high walk/dash speed, Blazing Visor Rising Upper, and Crimson Surge Wave.
  - **9 Extensible Roster Slots:** Structured data registry (`src/game/roster.ts`) holding all 11 original fighters (including *Kage-Oni* and *Aurelius Core* from the concept references). Adding a new playable fighter requires only flipping `playable: true` and tuning their `stats` and `moves` object in `ROSTER`.
  - **Match Mode Toggle:** Play **1P vs CPU** (adaptive AI opponent) or **2P Local** (shared keyboard).
- **Playable Sector 7 Warehouse Arena:** Steel girders, hanging chains, grated metal floor, shipping containers, neon signage, dynamic camera tracking, hit-stop freeze frames (`2–4 frames`), trauma-squared camera shake, block sparks, hit sparks, and floating damage popups.
- **Combat System:**
  - Movement (walk left/right, jump with 100ms coyote & jump-buffer grace, crouch/guard block).
  - 4 distinct attack buttons per fighter: **Light (`LP`)**, **Heavy (`HP`)**, **Uppercut (`UP`)**, and **Special (`SP`)** (fires Boardy's Energy Parcel Fireball or Volt's Crimson Surge).
  - Health bars with trailing damage indicators, 99-second round timer, combo counter, K.O. / Time Over resolution, best win-streak persistence (`localStorage`), and 1-tap Instant Restart.
- **Controls (Desktop Keyboard & Mobile Touch Deck):**
  - Touch controls sit in a dedicated dock **below** the arena canvas so thumbs never cover the fighters.
  - Web Audio synthesizer sound effects (unlocked on first user interaction) with a persistent Mute button and Reduced Motion toggle.

## Controls

| Action | Player 1 (Keyboard) | Player 2 (2P Local Mode) | Touch / Mouse Dock |
| :--- | :--- | :--- | :--- |
| **Move Left / Right** | `A` / `D` (or `Left` / `Right` in 1P mode) | `Left Arrow` / `Right Arrow` | `◀ LEFT` / `RIGHT ▶` |
| **Jump** | `W` (or `Up Arrow` in 1P mode) | `Up Arrow` | `▲ JUMP` |
| **Block / Guard** | `S` (or `Down Arrow` in 1P mode) | `Down Arrow` | `🛡 BLOCK` |
| **Light Attack (LP)** | `U` or `J` or `Z` | `1` (Numpad/Row) | `LP` (Quick Jab) |
| **Heavy Attack (HP)** | `I` or `K` or `X` | `2` | `HP` (Heavy Strike) |
| **Uppercut (UP)** | `O` or `L` or `C` | `3` | `UP` (Electric / Visor Upper) |
| **Special (SP)** | `P` or `;` or `V` | `4` | `SP` (Parcel Fireball / Crimson Surge) |
| **Pause / Restart** | `Escape` / `R` | `R` | Top-bar `PAUSE` / `RESTART` buttons |

## How to Run Locally

Requires **Node.js 22+**.

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check and build production bundle to dist/
npm test         # Run Vitest unit tests on combat rules and roster registry
```

## What Is Still Planned for Later Builds

- Enabling full playable move sets and custom sprite sheets for the 9 preview roster fighters (*Kage-Oni*, *Aurelius Core*, *nyx-valkyrie*, *crate-titan*, *circuit-monk*, *vela-flux*, *iron-stamp*, *hazmat-zero*, *dock-empress*).
- Multi-round best-of-3 tournament arcade ladder and stage hazards.
- Online rollback netcode and gamepad remapping menu.

## License

MIT License — see [LICENSE](LICENSE). All characters, code-drawn visuals, and synthesized Web Audio sounds are 100% original to this repository.

---
<img src="https://ghostchat.tech/icons/ghost-code-dev.png" width="20" height="20" alt="" align="top"> Built by [Ghost Code Dev](https://ghostchat.tech)

# Boardy Fighting Game — *The Last Parcel Stands.*

An original 2D arcade fighting game prototype built with TypeScript, React, and a fixed-step (`60 Hz`) HTML5 Canvas combat engine.

## Story

- **SETUP:** Every midnight inside Sector 7's automated freight warehouse, an anonymous courier known only as Boardy straps on a corrugated smile and steps into the underground Iron Waybill tournament to keep the district's independent couriers free.
- **TROUBLE:** When neon-visor street prodigy Volt Kazama storms the dock to seize the master routing core, the warehouse lockdown traps eleven fighters inside a single steel cage.
- **TURN:** The parcel ticking inside Boardy's own cardboard helm isn't cargo at all—it is the warehouse's living ignition key, and it only opens for whoever is still standing at dawn. **The Last Parcel Stands.**

## What works now

- **Title & story screen:** three-beat story, skip with a tap, click, `Enter` or `Space`.
- **Character select:** 12 selectable fighters (data in `src/game/roster.ts`). **Boardy** and **Volt Kazama** have their own drawn looks; the other ten share the same renderer with their own colour, speed and move names/stats (they are placeholders for later custom art, not unique animations). Choose 1P vs CPU or 2P local.
- **Four stages:** the Sector 7 warehouse (full detail), plus loading dock, sorting hall and rooftop (colour variants of the same backdrop). Pick one with the Stage button on the select screen.
- **Combat:** walk, jump, guard, four attacks per fighter (light, heavy, upper, special/projectile), hit-stop, screen shake, sparks, health bars, super gauge that fills on hit and block (a full gauge turns the next special into a super), round win pips, K.O. / time-over results, pause and restart. Matches are best of three rounds (first to 2) with a 99 second timer per round.
- **Controls:** keyboard, Gamepad API, and a visible on-screen joystick plus attack buttons in a dock **below** the canvas on phones. The joystick moves, jumps (up) and guards (down).

## Controls

| Action | Player 1 | Player 2 (2P local) | Touch dock |
| :--- | :--- | :--- | :--- |
| Move | `A` / `D` | `←` / `→` | joystick left / right |
| Jump | `W` | `↑` | joystick up, `JUMP` |
| Guard | `S` or `Shift` | `↓` or `/` | joystick down, `BLOCK` |
| Light | `J`, `U` or `Z` | `1`, `7` or `N` | `Light` |
| Heavy | `K` or `X` | `2`, `8` or `M` | `Heavy` |
| Upper | `I` or `C` | `3`, `9` or `,` | `Upper` |
| Special | `L`, `O` or `V` | `4`, `6` or `.` | `Special` |
| Skip story | `Enter` / `Space` | — | tap |
| Pause / Restart | `P` or `Esc` / `R` | `R` | buttons |

Six keys (`J K L` / `U I O`) map onto the four move slots, so some keys share a move.

## Run locally

Requires Node.js 22+.

```bash
npm install
npm run dev
npm run build
npm test
```

## Not built yet

- Unique art and animation for the ten shared-look fighters.
- Motion inputs (quarter-circle etc.), crouch, throws, combo scaling, ragdoll physics, a 99 second timer, round-count options, AI difficulty options, arcade ladder mode, training mode, move list screen.
- Music, volume slider, saved settings or unlocks. (Short synthesized hit/special/KO/round sound effects exist, start after the first tap, and have a Sound On/Off button in the top bar.)

## License

Visuals use original canvas shapes, not imported franchise artwork. This is a 2D concept prototype, not a recreation of the reference images.

---
<img src="https://ghostchat.tech/icons/ghost-code-dev.png" width="20" height="20" alt="" align="top"> Built by [Ghost Code Dev](https://ghostchat.tech)

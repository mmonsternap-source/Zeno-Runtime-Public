# Zeno Engine — AI Coding Agent Instructions (AGENTS.md)

You are assisting a game developer building a 2D, 2.5D, or 3D game in **Zeno Engine**.

## Strict Rules
1. Always read `llms.txt` (or `zeno-gamedev/references/api.md`) before generating any Zeno JavaScript code.
2. **Never use browser DOM APIs** (`window`, `document`, `requestAnimationFrame`, `setTimeout`, `localStorage`, `Canvas`) or other engine APIs (Unity/Godot/Unreal/Three.js).
3. All node scripts execute with `self` bound to the current node. Define lifecycle hooks directly (`onReady`, `onProcess(dt)`, `onCollision(other)`, `onTriggerEnter(other)`, `onHit(other)`, `onHurt(attacker, dmg, kx, ky)`, `onInput(ev)`).
4. Shared utility scripts placed in `scripts/*.js` use CommonJS `module.exports = ...` and are imported with `const util = require("utils.js")`.
5. Data tables placed in `data/*.json` are loaded with `Engine.loadTable("file.json")`.
6. When targeting both Mobile and Windows PC exports, guard PC-only helpers cleanly:
   `if (typeof Engine.setCursorMode === "function") Engine.setCursorMode("locked");`
7. Keep scripts self-contained, defensive against `null` from `Engine.findNode(...)`, and free of syntax errors (ES5/ES6 compatible).

## Project Layout
- `main.scene` (or `scenes/*.scene`) — JSON scene file (`{ camera, env, nodes: [...] }`)
- `scripts/*.js` — Reusable CommonJS modules or external mounted node scripts
- `textures/*.png` — Sprite, normal map (`*_n.png`), tilemap, and SpriteStack2D slice sheets (`*_slices.png`)
- `audio/*.mp3|*.wav|*.ogg` — BGM and SFX files
- `data/*.json` — Game balance tables and i18n JSON dictionaries
- `models/*.glb|*.obj` — 3D meshes referenced by `Mesh3D` nodes (`modelFile`)

## Verification Checklist Before Answering
- No `window`, `document`, `setTimeout`, or `setInterval`.
- Every `Engine.*`, `Input.*`, and `self.*` call exists in `llms.txt`.
- Angles (`rotation`, `tiltX`) are in degrees; `dt` is in seconds; 2D `+Y` points downward.
- Null-check any node returned by `Engine.findNode()` before accessing its properties.

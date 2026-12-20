# Zeno Engine — AI Coding Agent Instructions (AGENTS.md)

You are assisting a game developer building a 2D, 2.5D, or 3D game in **Zeno Engine**.

## Strict Rules
1. Always read `llms.txt` (or `zeno-gamedev/references/api.md` + `scene-schema.md`) before generating any Zeno JavaScript or scene JSON.
2. **Never use browser DOM APIs** (`window`, `document`, `requestAnimationFrame`, `setTimeout`, `localStorage`, `Canvas`) or other engine APIs (Unity/Godot/Unreal/Three.js).
3. All node scripts execute with `self` bound to the current node. Define lifecycle hooks directly (`onReady`, `onProcess(dt)`, `onCollision(other)`, `onTriggerEnter(other)`, `onHit(other)`, `onHurt(attacker, dmg, kx, ky)`, `onInput(ev)`).
4. **3D Dimension & Multi-Node Discipline**:
   - Always pass explicit `boxDepth` (Z height/thickness) when creating or spawning `Mesh3D` / `Box3D` nodes (omitting it defaults to `120`, causing bloated overlapping blocks).
   - Origin conventions: `Box3D` is **bottom-origin** (`z` at floor face), `Mesh3D` is **center-origin** (`z` at center).
   - Structure 3D games cleanly across dedicated scene nodes (Player, Enemies, Landmarks, Lights, VFX) using `main.scene` JSON and per-node scripts rather than burying the entire game inside a single environment/floor node.
   - Use `Mesh3D` built-in primitives (`meshKind`: `box`, `sphere`, `cylinder`, `cone`, `plane`, `water`, `ramp`, `cloth`, `flag`, `shard`) or `modelFile` (`.glb`/`.gltf`/`.obj`).
5. **Exact Config Parameter Traps**:
   - `Engine.setHudBar`: `x, y, w` are normalized `0..1`, `h` is in **pixels** (e.g. `28`), `color` is hex (`"#22C55E"`).
   - `Engine.spawnFloatingText`: uses hex `color` (`"#FACC15"`), NOT `r/g/b`.
   - `Engine.spawnAfterimage`: uses `duration`, NOT `life`.
   - `Engine.createWater`: uses float `r, g, b, a` (`0..1`), NOT hex `color`.
   - `onInput(ev)`: exact `ev.type` values are `"down"`, `"move"`, `"up"`.
6. Shared utility scripts in `scripts/*.js` use CommonJS `module.exports = ...` and are imported with `require("utils.js")`. Data tables in `data/*.json` use `Engine.loadTable("file.json")`.
7. Guard PC-only helpers cleanly: `if (typeof Engine.setCursorMode === "function") Engine.setCursorMode("locked");`
8. Keep scripts self-contained, defensive against `null` from `Engine.findNode(...)`, and ES5/ES6 compatible.

## Project Layout
- `main.scene` (or `scenes/*.scene`) — JSON scene file (`{ camera, env, nodes: [...] }`)
- `scripts/*.js` — Reusable CommonJS modules or external mounted node scripts
- `textures/*.png` — Sprite, normal map (`*_n.png`), tilemap, and SpriteStack2D slice sheets (`*_slices.png`)
- `audio/*.mp3|*.wav|*.ogg` — BGM and SFX files
- `data/*.json` — Game balance tables and i18n JSON dictionaries
- `models/*.glb|*.gltf|*.obj` — 3D meshes referenced by `Mesh3D` nodes (`modelFile`)

## Verification Checklist Before Answering
- No `window`, `document`, `setTimeout`, or `setInterval`.
- Every `Engine.*`, `Input.*`, and `self.*` call and config key matches `llms.txt`.
- Angles (`rotation`, `tiltX`, `rotX`, `rotY`) are in degrees; `dt` is in seconds; `+Y` points down/south; `+Z` points up.
- Every 3D `Mesh3D`/`Box3D` spawn or JSON node specifies an explicit `boxDepth`.
- `setHudBar` uses pixel `h` (e.g. `28`) and hex `color`; `spawnFloatingText` uses hex `color`.
- Null-check any node returned by `Engine.findNode()` before accessing its properties.

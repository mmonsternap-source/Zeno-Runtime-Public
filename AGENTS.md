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
   - **3D `TPP` / `FPP` Camera Yaw & Pitch**: Forward vector is `(cos(yawRad), sin(yawRad))` (`rotation = 0°` faces `+X`, `-90°` faces `-Y`); right vector is `(sin(yawRad), -cos(yawRad))`. Camera pitch in `TPP`/`FPP` is read from `camTarget.tiltX` (NOT `Engine.setCameraTilt`'s `pitch` arg, which only applies to `2.5D`). When `Math.abs(tiltX) <= 0.5`, `TPP` defaults to `-25°`; set `self.tiltX = -12` for an open horizon view (`TPP`: `-55°..+18°`; `FPP`: `-40°..+40°`).
   - Always `Engine.destroy(...)` temporary spawned VFX (`Particle3D`) and projectiles on timer expiry.
6. Shared utility scripts in `scripts/*.js` use CommonJS `module.exports = ...` and are imported with `require("utils.js")`. Data tables in `data/*.json` use `Engine.loadTable("file.json")`.
7. Guard PC-only helpers cleanly: `if (typeof Engine.setCursorMode === "function") Engine.setCursorMode("locked");`
8. Keep scripts self-contained, defensive against `null` from `Engine.findNode(...)`, and ES5/ES6 compatible.

## Project Layout
- `scenes/main.scene` — Primary JSON scene file (`{ camera, env, nodes: [...] }`; pack ZIPs as `<ProjectName>/scenes/main.scene` + `<ProjectName>/textures/*.png`)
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
- `TPP`/`FPP` scripts align forward with `(cos(rot), sin(rot))` (`-90°` = `-Y`) and set `self.tiltX` (e.g. `-12`) for camera pitch.
- Null-check any node returned by `Engine.findNode()` before accessing its properties.

## 3D Visual Quality & Complete Project Standard
- Inline node JS directly into `"script"` inside `scenes/main.scene` so imported ZIPs run immediately with zero missing `scriptFile` errors.
- Always specify `width` and `height` on `Label2D` nodes (`480..940` × `40..64`) so UI text is never squashed.
- Generate/attach 512×512 PNG textures in `textures/` (referenced by filename only, e.g. `"wet_asphalt.png"`) paired with `uvTileX/Y`, `clearcoat`, `metallicOverride`, `roughnessOverride`, and `env.wetness` rather than leaving bare flat-colored cubes.
- Use `LumenPanel_*`, `NeonPanel_*`, `NeonSign_*`, `AreaLight_*`, or `LightBox_*` (`rimGlow: 2.8..3.5`) for real 3D glowing area lights, plus `PointLight` nodes for depth and mood.
- Use `Mesh3D` with `meshKind: "water"` for 3D water in `TPP`/`FPP` scenes; disable heavy `ssao3D`/`ssr3D`/`godRays3D` on large open mobile 3D arenas to hold 60fps.

## Full 3D Reference Project (`examples/B2_Garage_Escape/`)
- A complete, playable 85-node 3D FPP project (`examples/B2_Garage_Escape/scenes/main.scene` + 9 textures under `examples/B2_Garage_Escape/textures/`) is included in this repository as the visual and structural benchmark.
- When creating new 3D Zeno games, match its directory layout (`<ProjectName>/scenes/main.scene` + `textures/*.png`), PBR material richness, glowing area-light panels (`LumenPanel_*` / `NeonPanel_*`), `PointLight` setup, and inline JS script style.

- FPS/Bodycam (v3.4+): `node.viewmodel = true`, `node.rotX`/`node.rotY`, `Engine.setCameraRoll(deg)`, `Engine.setViewmodelFov(fov)`, `Engine.setPostFX({bodycamFisheye, bodycamGrain, postFilter3D:"bodycam"})`.

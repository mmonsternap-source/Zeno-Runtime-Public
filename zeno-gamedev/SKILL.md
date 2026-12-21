---
name: zeno-gamedev
description: Write bug-free 2D, 2.5D, and 3D gameplay scripts, reusable JS modules, and multi-node scene JSON structures for Zeno Engine (mobile & Windows standalone). Use whenever the user asks to script mechanics, controls, UI HUD, SpriteStack2D, 3D Mesh3D/Box3D scenes, sky/atmosphere/weather, tactical cameras, Boss/Squad AI, or scene configs for Zeno Engine.
---

# Zeno Engine Game Development Skill

Follow this workflow whenever creating or debugging scripts or scenes for **Zeno Engine**.

## Core Rules
1. **No Browser / Foreign APIs**: Never use `window`, `document`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `localStorage`, `THREE`, Unity, or Godot methods.
2. **Exact API & Schema Whitelist**: Only use APIs, config keys, and preset names documented in `references/api.md` and `references/scene-schema.md`. Guard PC-only helpers (`Engine.setCursorMode`, `Engine.steam*`) with `if (typeof Engine.method === "function")`.
3. **Coordinate & 3D Origin Discipline**:
   - Base canvas: `1080 × 1920`, `+X` right, `+Y` down/south, `+Z` upward elevation.
   - Angles (`rotation`, `tiltX`, `rotX`, `rotY`): **degrees**. Time (`dt`): **seconds**.
   - **Always specify `boxDepth`** on `Mesh3D` and `Box3D` nodes (default is `120`).
   - `Box3D` is **bottom-origin** (`z` at floor); `Mesh3D` is **center-origin** (`z` at center).
   - Build proper multi-node scene hierarchies (`main.scene`) with `Mesh3D` primitives (`meshKind`) or `modelFile` rather than cramming everything into a single unrelated node.
4. **Avoid Common Config Traps**:
   - `Engine.setHudBar`: `h` is in **pixels** (`28`), `color` is hex (`"#22C55E"`).
   - `Engine.spawnFloatingText`: uses hex `color` (`"#FACC15"`), NOT `r/g/b`.
   - `Engine.spawnAfterimage`: uses `duration`, NOT `life`.
   - `Engine.createWater`: uses float `r, g, b, a` (`0..1`), NOT hex `color`.
   - `onInput(ev)`: exact `ev.type` values are `"down"`, `"move"`, `"up"`.
   - `TPP` / `FPP` Camera: forward is `(cos(rot), sin(rot))` (`0°` = `+X`, `-90°` = `-Y`); right is `(sin(rot), -cos(rot))`. Pitch is read from `target.tiltX` (NOT `setCameraTilt`'s `pitch`, which is `2.5D` only); set `self.tiltX = -12` to avoid the default `-25°` steep downward angle.
   - Always `Engine.destroy(...)` temporary spawned `Particle3D` / projectile nodes when their lifetime expires.
5. **Cross-Platform Controls**: Support touch HUD (`Engine.setupJoystick`, `Engine.addHudButton`) alongside keyboard/gamepad (`Input.moveX`, `Input.moveY`, `Input.isActionJustPressed`) so exported Android and Windows builds both play smoothly.

## Reference Files
- Read `references/api.md` for all verified `self`, `Input`, `Engine`, `ZeroAds` APIs, config schemas, and exact preset enums.
- Read `references/scene-schema.md` for `main.scene` JSON (`camera`, `env`, `nodes`), all public `nodeType` values, `skyMode` / `meshKind` / `particlePreset` / `foliageKind` / `decalPreset` enums, and PBR fields.
- Use `examples/` (`01_2d_platformer_player.js`, `02_spritestack_25d_plane.js`, `03_3d_tactical_ots_controller.js`, `04_3d_primitives_and_scene.js`) as structural templates.

## Output Checklist
- Provide clean, drop-in JavaScript (or valid `main.scene` JSON) ready to use in Zeno Engine.
- Never leave placeholder `TODO`s in movement, cooldown, or collision code.
- Always guard `Engine.findNode(...)` results against `null`.

## 3D Visual Quality & Packaging Standard (Full Projects)
- **ZIP Layout**: `<ProjectName>/scenes/main.scene` + `<ProjectName>/textures/*.png` (`texture` uses filename only). Inline JS in `"script"` rather than relying on external `scriptFile` paths.
- **Real 3D Lighting & Materials**: Combine `512×512` textures (`uvTileX/Y`, `clearcoat`, `metallicOverride`, `roughnessOverride`), `env` (`ambBotColor`, `sunColor`, `sunDirX/Y/Z`, `wetness`, `heightFog`, `volLights3D`, `exposure`, `contrast`), `PointLight`s, and glowing area-light nodes named `LumenPanel_*` / `NeonPanel_*` / `NeonSign_*` (`rimGlow >= 2.8`).
- **UI & 60fps**: Always set explicit `Label2D` `width`/`height`; use `Mesh3D` (`meshKind: "water"`) for 3D oceans/pools; turn off heavy `ssao3D`/`ssr3D`/`godRays3D` for large open 3D mobile combat maps.

## Official 3D Reference Project
- Inspect `examples/B2_Garage_Escape/scenes/main.scene` and `examples/B2_Garage_Escape/textures/` in this repository for a complete 85-node 3D Zeno project demonstrating wet PBR floors, glowing area-light panels, PointLights, touch HUD, and inline scripting.

- FPS/Bodycam (v3.4+): `node.viewmodel = true`, `node.rotX`/`node.rotY`, `Engine.setCameraRoll(deg)`, `Engine.setViewmodelFov(fov)`, `Engine.setPostFX({bodycamFisheye, bodycamGrain, postFilter3D:"bodycam"})`.

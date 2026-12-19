---
name: zeno-gamedev
description: Write bug-free 2D, 2.5D, and 3D gameplay scripts, reusable JS modules, and scene JSON structures for Zeno Engine (mobile & Windows standalone). Use whenever the user asks to script mechanics, controls, UI HUD, SpriteStack2D, 3D tactical cameras, or scene configs for Zeno Engine.
---

# Zeno Engine Game Development Skill

Follow this workflow whenever creating or debugging scripts or scenes for **Zeno Engine**.

## Core Rules
1. **No Browser / Foreign APIs**: Never use `window`, `document`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `localStorage`, `THREE`, Unity, or Godot methods.
2. **Exact API Whitelist**: Only use APIs documented in `references/api.md`. If a feature is PC-only (cursor lock, Steam achievements), guard with `if (typeof Engine.method === "function")`.
3. **Coordinate Discipline**:
   - 2D base canvas: `1080 × 1920`, `+X` right, `+Y` down.
   - 2.5D / 3D elevation: `+Z` upward.
   - Angles (`self.rotation`, `self.tiltX`): **degrees**.
   - Time (`dt`): **seconds**.
4. **Cross-Platform Controls**: Support touch HUD (`Engine.setupJoystick`, `Engine.addHudButton`) alongside keyboard/gamepad (`Input.moveX`, `Input.moveY`, `Input.isActionJustPressed`) so exported Android and Windows builds both play smoothly.

## Reference Files
- Read `references/api.md` for the full verified `self`, `Input`, `Engine`, and `ZeroAds` API signatures.
- Read `references/scene-schema.md` when generating or editing `main.scene` JSON nodes.
- Use `examples/` (`01_2d_platformer_player.js`, `02_spritestack_25d_plane.js`, `03_3d_tactical_ots_controller.js`) as structural templates.

## Output Checklist
- Provide clean, drop-in JavaScript ready to paste into a node's Script tab (or import via `scripts/*.js`).
- Never leave placeholder `TODO`s in movement, cooldown, or collision code.
- Always guard `Engine.findNode(...)` results against `null`.

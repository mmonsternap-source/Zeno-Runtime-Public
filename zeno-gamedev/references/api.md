# Zeno Engine — Complete Public Scripting API Reference (v3.1)

All interfaces, config keys, units, and preset enums listed here are verified public scripting APIs in Zeno Engine.

---

## 1. Lifecycle Callbacks
Define any of these functions at top level in a node's script:

| Function | Trigger |
| :--- | :--- |
| `onReady()` | Once when the node initializes in the scene |
| `onProcess(dt)` | Every frame (`dt` in seconds, capped for stability) |
| `onCollision(other)` | Solid physics collision with node `other` |
| `onTriggerEnter(other)` | Overlap start with a trigger collider `other` |
| `onHit(other)` | This node's hitbox (`isHitbox = true`) hits `other` |
| `onHurt(attacker, damage, knockX, knockY)` | This node's hurtbox (`isHurtbox = true`) takes damage |
| `onInput(ev)` | Touch/pointer event `{ type: "down"\|"move"\|"up", screenX, screenY, worldX, worldY }` |
| `onAnimFinished(clipName)` | Non-looping animation clip finishes |
| `onFrameEvent(eventName)` | Keyframe event fired by an animation clip |

---

## 2. Node Proxy (`self` and returned nodes)

### Runtime Bridged Properties
- **Read-only**: `name`, `sceneGroup`, `isGrounded`, `currentClip`
- **Identity & State**: `nodeType`, `tag`, `persistent`, `visible`
- **Transform**: `x`, `y`, `z`, `vx`, `vy`, `vz`, `width`, `height`, `rotation` (deg), `tiltX` (deg), `scaleX`, `scaleY`, `parallaxX`, `parallaxY`
- **2.5D / 3D Surface & Depth**: `boxDepth` (`depth`), `parallaxScale` (`parallax`), `uvTileX`, `uvTileY`, `stackLayers`, `stackSpacing`, `shadowCaster`
- **Color & Text**: `r`, `g`, `b`, `a` (`0.0–1.0`), `text`
- **Materials & Lights**: `texture`, `atlas`, `atlasFrame`, `normalMap`, `normalStrength`, `specular`, `lightRadius`, `lightIntensity`
- **UI Layout**: `sliceLeft`, `sliceRight`, `sliceTop`, `sliceBottom`, `clipChildren`, `clipX`, `clipY`, `clipW`, `clipH`
- **Physics & Combat**: `bodyMode` (`"kinematic"` | `"dynamic"` | `"static"` | `"capsule3d"`), `slopeType`, `colOffsetX`, `colOffsetY`, `colWidth`, `colHeight`, `colLayer`, `colMask`, `gravity`, `fallMultiplier`, `maxJumps`, `isHitbox`, `isHurtbox`, `damage`, `invulnTimer`

> **3D Creation & Tween Properties**: `meshKind`, `modelFile`, `voxelData`, `rotX`, `rotY`, `scaleZ`, `parent`, `metallicOverride`, `roughnessOverride`, `clearcoat`, `rimGlow`, and `rimGlowColor` are set via `main.scene` JSON or `Engine.spawn(cfgObj, parentName)`. `rotX`, `rotY`, `dissolve`, `morphWeight0`, and `morphWeight1` can also be animated smoothly at runtime via `Engine.tween(...)`.

### Methods
- **Movement / Physics**: `jump(force)`, `dropThrough(duration)`, `bounce(vx, vy)`
- **Animation**: `play(clipName, force)`, `playAnim(startFrame, endFrame, fps, loop)`, `stopAnim()`, `setAnimFloat(k, v)`, `setAnimBool(k, v)`, `triggerAnim(k)`, `setAnimSpeed(speed)`, `getAnimState()`, `isAnimCancelable()`, `addAnimTransition(from, to, param, op, val, exitTime, hasExit, priority)`, `registerProClip(clipObj)`
- **Rendering / FX**: `flash(duration)`, `emitBurst(count)`, `setNormalMap(path, strength, specular)`, `setAtlas(atlasName, frameName)`, `setNineSlice(l, r, t, b)`, `setClipRect(x, y, w, h)`
- **Mesh Deformation & Cloth**: `createSkinnedMesh(cols, rows)`, `bindBones(boneNames, smooth)`, `setMeshWave(ax, ay, freq, speed)`, `removeSkinnedMesh()`, `attachCloth(cfg)`

---

## 3. `Input` API
- **Touch / Pointer**: `isTouching`, `touchCount`, `touchX` / `screenX`, `touchY` / `screenY`, `worldX`, `worldY`
- **Actions**:
  - `Input.isActionPressed(action)` / `Input.isActionJustPressed(action)` / `Input.isActionJustReleased(action)`
  - `Input.getAxis(negAction, posAction)` -> `-1..1`
  - `Input.bindAction(action, keysArray)` / `Input.setVirtualAction(action, pressed)`
  - `Input.bindTouchZone(action, x, y, w, h)` / `Input.clearTouchZones()`
  - Built-in action names: `"move_left"`, `"move_right"`, `"move_up"`, `"move_down"`, `"jump"`, `"attack"`, `"dodge"`, `"dash"`, `"skill1"`, `"skill2"`, `"interact"`, `"aim"`, `"fire"`, `"pause"`
- **Gamepad & Analog Sticks**:
  - Properties: `gamepadConnected`, `gamepadName`, `moveX`, `moveY`, `stickX`, `stickY`, `lookX`, `lookY`, `rightStickX`, `rightStickY`, `l2` / `leftTrigger`, `r2` / `rightTrigger`
  - Methods: `Input.isGamepadConnected()`, `Input.getGamepadName()`, `Input.getLeftStick()`, `Input.getRightStick()`, `Input.getTriggers()`, `Input.getGamepadState()`, `Input.setDeadzone(dz)`, `Input.getDeadzone()`, `Input.getGamepadMapping()`, `Input.resetGamepadMapping()`

---

## 4. `Engine` API (Exact Verified Signatures & Config Schemas)

### Nodes, Scene Graph, 3D Primitives, Tween & Physics
- `Engine.findNode(name)` / `Engine.findNodesByTag(tag)`
- `Engine.spawn(cfgObj, parentName)` — Spawns any 2D/2.5D/3D node (supports all fields in `scene-schema.md`, including `nodeType`, `meshKind`, `modelFile`, `boxDepth`, `rotX`, `rotY`, `scaleZ`, PBR overrides, and `parent`)
- `Engine.instantiate(sceneName, x, y, z)` / `Engine.destroy(node)`
- `Engine.setBox3D(node, { boxDepth, parallaxScale, uvTileX, uvTileY })`
- `Engine.moveAndSlide(node, dt)` / `Engine.distance(a, b)` / `Engine.angleTo(a, b)`
- `Engine.raycast(x1, y1, x2, y2, tag, mask)` -> `{ hit, x, y, distance, node }`
- `Engine.on(event, fn)` / `Engine.emit(event, data)`
- `Engine.tween(node, prop, targetVal, dur, ease)`
  - Supported `prop`: `"x"`, `"y"`, `"z"`, `"scaleX"`, `"scaleY"`, `"rotation"`, `"tiltX"`, `"rotX"`, `"rotY"`, `"a"`, `"lightIntensity"`, `"camZoom"`, `"camFov"`, `"morphWeight0"`, `"morphWeight1"`, `"dissolve"`
  - Supported `ease`: `"linear"`, `"easeOut"`, `"easeInOut"`
- `Engine.loadScene(name)` / `Engine.fadeToScene(name, dur)` / `Engine.preloadScene(name)` / `Engine.loadSceneAdditive(name, ox, oy)` / `Engine.unloadScene(name)` / `Engine.clearSceneCache()` / `Engine.getAsyncPreloadStatus()`
- `Engine.loadAtlas(name)` / `Engine.unloadUnusedTextures()`

### Camera, Lighting, Atmosphere, Probes, PostFX & Environment
- `Engine.setCameraMode("2D" | "2.5D" | "TPP" | "FPP")`
- `Engine.setCameraTarget(node)` / `Engine.setCameraTilt(pitch, dist, fov)`
  - **3D `TPP` / `FPP` Yaw & Pitch Rule**: Camera forward is `fwdX = cos(yawRad), fwdY = sin(yawRad)` (`0°` = `+X`, `-90°` = `-Y`); right is `(sin(yawRad), -cos(yawRad))`. Camera pitch reads `target.tiltX` (or active `Camera3D.tiltX`), NOT `setCameraTilt`'s `pitch` (which is `2.5D` only; `dist` and `fov` still apply in `TPP`). If `|tiltX| <= 0.5`, `TPP` defaults to `-25°`; set `self.tiltX` to `-14..-8` for a level horizon (`TPP`: `-55°..+18°`, `+38°` when OTS aiming; `FPP`: `-40°..+40°`).
- `Engine.setCameraDeadzone(x, y)` / `Engine.setCameraLookAhead(x, y)`
- `Engine.setCameraBounds(left, top, right, bottom)` / `Engine.clearCameraBounds()` / `Engine.getCamera()`
- `Engine.shake(intensity, dur)` / `Engine.hitstop(dur)` / `Engine.setTimeScale(scale)`
- `Engine.setAmbientLight(r, g, b)` / `Engine.setSdfShadow(en, softness, minAmb)`
- `Engine.setGI({ enabled, intensity, radius, ao, saturation, threshold })`
- `Engine.setPostFX({ enabled, bloom, vignette, chromatic, fade })` / `Engine.setFade(alpha, dur)`
- `Engine.transitionAtmosphere(preset, dur)` — Exact presets: `"clear_day"`, `"golden_sunset"`, `"cyber_rain"`, `"blood_storm"`, `"alpine_fog"`
- `Engine.addProbeVolume({ id, preset, x, y, z, width, height, depth, blendDist, priority, intensity, skyR, skyG, skyB, groundR, groundG, groundB, reflR, reflG, reflB })` — Presets: `"dark_cave"`, `"cyber_interior"`, `"golden_temple"`, `"neon_alley"`
- `Engine.removeProbeVolume(id)` / `Engine.clearProbeVolumes()` / `Engine.getActiveProbeState()`
- `Engine.setQualityPreset("low" | "medium" | "high" | "ultra")` / `Engine.setAdaptiveDRS(enabled, targetFps)`
- `Engine.createWater({ id, x, y, z, width, height, r, g, b, a, reflect })` (`r/g/b/a` are `0..1` floats) / `Engine.removeWater(id)` / `Engine.clearWater()` / `Engine.addRipple(x, y, radius, strength, dur)`
- `Engine.createGrass({ id, x, y, z, width, height, count, bladeW, bladeH, r, g, b })` / `Engine.removeGrass(id)` / `Engine.clearGrass()`
- `Engine.setWeather({ type, intensity, wind, lightning, splash })` (`type`: `"rain"`, `"drizzle"`, `"shower"`, `"storm"`, `"thunder"`, `"snow"`, `"blizzard"`, `"sandstorm"`, `"dust"`, `"leaves"`) / `Engine.triggerLightning()` / `Engine.clearWeather()`
- `Engine.createCloth(cfg)` / `Engine.removeCloth(id)` / `Engine.setGlobalWind(wx, wy)`
- `Engine.solveIK(ax, ay, tx, ty, l1, l2, bendSign)` / `Engine.registerIK(...)` / `Engine.setIKTarget(...)` / `Engine.removeIK(id)`

### Touch HUD & Combat VFX
- `Engine.setupJoystick({ enabled: true, x: 0.18, y: 0.84, radius: 115, floating: true, baseIcon: "", thumbIcon: "", color: "#38BDF8", alpha: 1.0 })` / `Engine.getJoystick()` -> `{ x, y, active, mag, angle }`
- `Engine.addHudButton({ id: "atk", label: "ATK", x: 0.85, y: 0.84, radius: 72, color: "#EF4444", action: "attack", cooldown: 0, icon: "", alpha: 0.72, shape: "circle|rect|icon", borderColor: "", width: 0, height: 0, iconScale: 0.62 })` / `Engine.removeHudButton(id)` (optional PNG `icon`/`baseIcon`/`thumbIcon` loaded from `textures/`)
- `Engine.isHudButtonDown(id)` / `Engine.isHudButtonJustPressed(id)`
- `Engine.startButtonCooldown(id, sec)` / `Engine.getButtonCooldown(id)`
- `Engine.setHudBar({ id: "hp", label: "HP", value: 100, max: 100, x: 0.04, y: 0.08, w: 0.40, h: 28, color: "#22C55E" })` (**Note**: `x, y, w` are `0..1`, `h` is in **pixels**, `color` is hex!) / `Engine.removeHudBar(id)` / `Engine.clearTouchHud()`
- `Engine.attachTrail({ id, node, offsetX, offsetY, width, life, r, g, b, a, additive, enabled })` / `Engine.setTrailEnabled(id, en)` / `Engine.removeTrail(id)`
- `Engine.spawnAfterimage(node, { duration, r, g, b, a })` / `Engine.setAutoAfterimage(node, { enabled, interval, duration, r, g, b, a })`
- `Engine.spawnFloatingText(x, y, text, { color: "#FACC15", scale: 1.0, crit: false, duration: 0.85 })`
- `Engine.vibrate(style, durationMs)` (`style`: `"light"`, `"medium"`, `"heavy"`, `"explosion"`)
- `Engine.drawInstanced(tex, x, y, w, h, rot, r, g, b, a, additive, z)`

### Audio, Reverb & Cutscenes
- `Engine.playBGM(file, loop, vol)` / `Engine.crossfadeBGM(file, dur, loop, vol)` / `Engine.stopBGM(fadeSec)`
- `Engine.playSFX(file, vol, pitchMin, pitchMax)` / `Engine.playSpatialSFX(file, x, y, maxDist, vol, pitch)` / `Engine.playTone(freq, dur)`
- `Engine.setVolume(channel, vol)` / `Engine.getVolume(channel)`
- `Engine.addReverbZone({ id, preset, x, y, z, width, height, depth, blendDist, priority, wetMix, decaySec, lowPass, volumeMul, pitchMul })` — Presets: `"outdoor"`, `"indoor"`, `"hall"`, `"cave"`, `"underwater"`
- `Engine.removeReverbZone(id)` / `Engine.clearReverbZones()` / `Engine.getActiveReverbState()`
- `Engine.playCutscene(stepsOrFile)` (step `type` values: `"say"`, `"choice"`, `"wait"`, `"camera"`, `"move"`, `"shake"`, `"fade"`, `"bgm"`, `"sfx"`, `"flag"`, `"jump"`) / `Engine.stopCutscene()` / `Engine.isCutscenePlaying()`

### AI Navigation, Guards, Combat Director & 3D Tactical
- `Engine.bakeNavGrid(cellSize, pad, mask)` / `Engine.findPath(x1, y1, x2, y2, allowDiag)` / `Engine.isWalkable(x, y)`
- `Engine.canSee(viewer, target, range, fovDeg, facingDeg, wallMask)`
- `Engine.emitSound(x, y, radius, tag, sourceName, dur)` / `Engine.hearSounds(x, y, hearingMul, filterTag)` / `Engine.clearSounds()`
- `Engine.createGuard({ id, node, target, waypoints, patrolSpeed, chaseSpeed, viewRange, fov })` / `Engine.getGuardState(id)` / `Engine.removeGuard(id)` / `Engine.clearGuards()`
- `Engine.setBlendSpace2D(node, speed, turnRate)` / `Engine.setRootMotionEnabled(node, en)`
- `Engine.startActionWindow(node, action, dur, iStart, iEnd, pStart, pEnd, cancelAt)` / `Engine.resolveCombatHit(defender, attacker, dmg, postureDmg)` / `Engine.getCombatState(node)`
- `Engine.triggerBulletTime(scale, dur, fovKick, chroma)` / `Engine.setCombatLockOn(target)` / `Engine.triggerHitReaction(node, dirX, dirY, force)`
- `Engine.registerBossAI({ node, target, name, hp, maxHp, moves })` / `Engine.setBossHp(node, hp, maxHp)` / `Engine.getBossState(node)` / `Engine.removeBossAI(node)`
- `Engine.registerSquadMember({ node, target, name, role, moveSpeed, attackRange, ringRadius })` / `Engine.setSquadConfig(maxAtk, ring)` / `Engine.getSquadState(node)` / `Engine.removeSquadMember(node)`
- **3D Tactical OTS & Bone Raycast**:
  - `Engine.setOtsAim(aiming, opt)` / `Engine.setOtsHipOffset(offset)` / `Engine.toggleOtsShoulder()`
  - `Engine.setTacticalStance("stand"|"crouch"|"prone")` / `Engine.getTacticalCameraState()`
  - `Engine.getAimRay3D()` / `Engine.raycastBone3D(ox, oy, oz, dx, dy, dz, maxDist, ignoreNode, tagFilter)` / `Engine.raycastCrosshairBone3D(maxDist, ignoreNode, tagFilter)`
  - `Engine.evalStealth3D(viewer, target, maxRange, fovDeg, targetStance)` / `Engine.canSee3D(viewer, target, maxRange, fovDeg, targetStance)`

### Persistence, Tables, i18n & Utilities
- `Engine.setGlobal(k, v)` / `Engine.getGlobal(k, def)`
- `Engine.saveDisk(slot, data)` / `Engine.loadDisk(slot)` / `Engine.deleteDisk(slot)`
- `Engine.setFlag(k, v)` / `Engine.getFlag(k, def)` / `Engine.hasFlag(k)` / `Engine.clearFlag(k)` / `Engine.getAllFlags()` / `Engine.saveWorldFlags(slot)` / `Engine.loadWorldFlags(slot)`
- `Engine.loadTable(name)` / `Engine.reloadTables()` / `require(modulePath)` / `Engine.clearModuleCache()`
- `Engine.setLanguage(lang)` / `Engine.getLanguage()` / `Engine.setI18nDict(lang, obj)` / `Engine.t(key, fallback)`
- `Engine.setDebugDraw(enabled)` / `Engine.isDebugDraw()` / `Engine.getStats()` / `Engine.log(...args)` / `console.log(...args)`

### PC Windows Standalone & Steam (Optional — Guard Before Calling)
- `Engine.setCursorMode("auto"|"normal"|"hidden"|"locked")`
- `Engine.getCursorMode()` / `Engine.isCursorVisible()` / `Engine.setCursorAutoHide(seconds)`
- `Engine.steamGetAppId()` / `Engine.steamUnlockAchievement(id)` / `Engine.steamClearAchievement(id)` / `Engine.steamHasAchievement(id)`
- `Engine.steamSetStatInt(k, v)` / `Engine.steamGetStatInt(k, def)` / `Engine.steamSetStatFloat(k, v)` / `Engine.steamGetStatFloat(k, def)` / `Engine.steamStoreStats()`
- `Engine.steamIsOverlayEnabled()` / `Engine.steamShowOverlay(dialogName)`

### Mobile Ads (Optional)
- `ZeroAds.isReady("reward"|"interstitial")`
- `ZeroAds.showReward(callback)` / `ZeroAds.showInterstitial(callback)`


### FPS Viewmodel, 3D Node Rotation & Bodycam FX (v3.4+)
- Node properties (read/write on `self` or any `Engine.findNode(...)` proxy): `node.rotX` (degrees), `node.rotY` (degrees), `node.viewmodel` (`true` renders in a depth-cleared anti-clipping weapon pass with `near = 0.8`).
- `Engine.setCameraRoll(degrees)` — FPP camera roll tilt (`-35..+35` degrees) for bodycam strafe/turn/recoil lean.
- `Engine.setViewmodelFov(fov)` — Independent FOV (`30..95`, default `58`) for `viewmodel: true` nodes (e.g. `58` hipfire, `46` ADS).
- `Engine.setPostFX({ enabled, bloom, vignette, chromatic, bodycamFisheye, bodycamGrain, postFilter3D })` — `bodycamFisheye` (`0..1.2`), `bodycamGrain` (`0..1.0`), and `postFilter3D: "bodycam"` enable barrel fisheye lens distortion, curved corner rim, and dynamic film grain.

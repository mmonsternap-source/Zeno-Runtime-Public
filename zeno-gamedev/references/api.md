# Zeno Engine — Complete Public Scripting API Reference

All interfaces listed here are verified public scripting APIs available to game scripts in Zeno Engine.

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
| `onInput(ev)` | Touch/pointer event `{ type, screenX, screenY, worldX, worldY }` |
| `onAnimFinished(clipName)` | Non-looping animation clip finishes |
| `onFrameEvent(eventName)` | Keyframe event fired by an animation clip |

---

## 2. Node Proxy (`self` and returned nodes)

### Properties
- **Read-only**: `name`, `sceneGroup`, `isGrounded`, `currentClip`
- **Identity & State**: `tag`, `persistent`, `visible`
- **Transform**: `x`, `y`, `z`, `vx`, `vy`, `vz`, `width`, `height`, `rotation` (deg), `tiltX` (deg), `scaleX`, `scaleY`, `parallaxX`, `parallaxY`
- **Color & Text**: `r`, `g`, `b`, `a` (`0.0–1.0`), `text`
- **Materials & Lights**: `atlas`, `atlasFrame`, `normalMap`, `normalStrength`, `specular`, `lightRadius`, `lightIntensity`
- **UI Layout**: `sliceLeft`, `sliceRight`, `sliceTop`, `sliceBottom`, `clipChildren`, `clipX`, `clipY`, `clipW`, `clipH`
- **Physics & Combat**: `bodyMode` (`"kinematic"` | `"dynamic"` | `"static"` | `"capsule3d"`), `slopeType`, `colOffsetX`, `colOffsetY`, `colWidth`, `colHeight`, `colLayer`, `colMask`, `gravity`, `fallMultiplier`, `maxJumps`, `isHitbox`, `isHurtbox`, `damage`, `invulnTimer`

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
  - `Input.bindAction(action, ["SPACE", "J"])`
  - `Input.setVirtualAction(action, pressed)`
  - `Input.bindTouchZone(action, x, y, w, h)` / `Input.clearTouchZones()`
- **Gamepad & Analog Axes**:
  - `Input.gamepadConnected`, `Input.gamepadName`, `Input.isGamepadConnected()`, `Input.getGamepadName()`
  - `Input.moveX`, `Input.moveY`, `Input.stickX`, `Input.stickY` (`-1..1`, up is `-1`, down is `+1`)
  - `Input.lookX`, `Input.lookY`, `Input.rightStickX`, `Input.rightStickY`
  - `Input.l2` (`leftTrigger`), `Input.r2` (`rightTrigger`)
  - `Input.getLeftStick()` -> `{ x, y }`, `Input.getRightStick()` -> `{ x, y }`, `Input.getTriggers()` -> `{ l2, r2 }`
  - `Input.getGamepadState()`, `Input.setDeadzone(dz)`, `Input.getDeadzone()`, `Input.getGamepadMapping()`, `Input.resetGamepadMapping()`

---

## 4. `Engine` API

### Scene, Nodes & Physics
- `Engine.findNode(name)` / `Engine.getNode(name)`
- `Engine.findNodesByTag(tag)` / `Engine.getNodesByTag(tag)`
- `Engine.spawn(cfgObj, parentName)` / `Engine.instantiate(sceneName, x, y, z)` / `Engine.destroy(node)`
- `Engine.moveAndSlide(node, dt)`
- `Engine.distance(nodeA, nodeB)` / `Engine.angleTo(nodeA, nodeB)`
- `Engine.raycast(x1, y1, x2, y2, tag, mask)` -> `{ hit, x, y, distance, node }`
- `Engine.tween(node, prop, targetVal, duration, ease)`
- `Engine.loadScene(sceneName)` / `Engine.fadeToScene(sceneName, dur)` / `Engine.preloadScene(sceneName)` / `Engine.loadSceneAdditive(sceneName, ox, oy)` / `Engine.unloadScene(sceneName)` / `Engine.clearSceneCache()`
- `Engine.on(eventName, fn)` / `Engine.emit(eventName, data)`

### Camera, Lighting, Weather & Environment
- `Engine.setCameraMode("2D"|"2.5D"|"TPP"|"FPP")`
- `Engine.setCameraTarget(node)` / `Engine.setCameraTilt(pitch, dist, fov)`
- `Engine.setCameraDeadzone(x, y)` / `Engine.setCameraLookAhead(x, y)`
- `Engine.setCameraBounds(left, top, right, bottom)` / `Engine.clearCameraBounds()` / `Engine.getCamera()`
- `Engine.shake(intensity, duration)` / `Engine.hitstop(duration)` / `Engine.setTimeScale(scale)`
- `Engine.setAmbientLight(r, g, b)` / `Engine.setSdfShadow(enabled, softness, minAmb)` / `Engine.setGI(cfgObj)` / `Engine.setPostFX(cfgObj)` / `Engine.setFade(targetAlpha, dur)`
- `Engine.createWater(cfg)` / `Engine.removeWater(id)` / `Engine.addRipple(x, y, radius, strength, dur)` / `Engine.clearWater()`
- `Engine.createGrass(cfg)` / `Engine.removeGrass(id)` / `Engine.clearGrass()`
- `Engine.setWeather(cfg)` / `Engine.triggerLightning()` / `Engine.clearWeather()`
- `Engine.setGlobalWind(wx, wy)` / `Engine.setBox3D(node, cfg)`

### Touch HUD & Feedback
- `Engine.setupJoystick({ enabled, x, y, radius, floating })` / `Engine.getJoystick()` -> `{ x, y, active, mag, angle }`
- `Engine.addHudButton({ id, label, x, y, radius })` / `Engine.removeHudButton(id)`
- `Engine.isHudButtonDown(id)` / `Engine.isHudButtonJustPressed(id)`
- `Engine.startButtonCooldown(id, sec)` / `Engine.getButtonCooldown(id)`
- `Engine.setHudBar({ id, x, y, w, h, value, max, r, g, b })` / `Engine.removeHudBar(id)` / `Engine.clearTouchHud()`
- `Engine.attachTrail(cfg)` / `Engine.setTrailEnabled(id, en)` / `Engine.removeTrail(id)`
- `Engine.spawnAfterimage(node, cfg)` / `Engine.setAutoAfterimage(node, cfg)`
- `Engine.spawnFloatingText(x, y, text, cfg)` / `Engine.vibrate(style, durationMs)`
- `Engine.drawInstanced(tex, x, y, w, h, rot, r, g, b, a, additive, z)`

### Audio & Cutscenes
- `Engine.playBGM(file, loop, vol)` / `Engine.crossfadeBGM(file, dur, loop, vol)` / `Engine.stopBGM(fadeSec)`
- `Engine.playSFX(file, vol, pitchMin, pitchMax)` / `Engine.playSpatialSFX(file, x, y, maxDist, vol, pitch)` / `Engine.playTone(freq, dur)`
- `Engine.setVolume(channel, vol)` / `Engine.getVolume(channel)`
- `Engine.playCutscene(stepsOrFile)` / `Engine.stopCutscene()` / `Engine.isCutscenePlaying()`

### AI Navigation, Guards, Combat & 3D Tactical
- `Engine.bakeNavGrid(cellSize, pad, mask)` / `Engine.findPath(x1, y1, x2, y2, allowDiag)` / `Engine.isWalkable(x, y)`
- `Engine.canSee(viewer, target, range, fovDeg, facingDeg, wallMask)`
- `Engine.emitSound(x, y, radius, tag, sourceName, dur)` / `Engine.hearSounds(x, y, hearingMul, filterTag)` / `Engine.clearSounds()`
- `Engine.createGuard(cfg)` / `Engine.getGuardState(id)` / `Engine.removeGuard(id)` / `Engine.clearGuards()`
- `Engine.startActionWindow(node, action, dur, iStart, iEnd, pStart, pEnd, cancelAt)` / `Engine.resolveCombatHit(defender, attacker, dmg, postureDmg)` / `Engine.getCombatState(node)`
- `Engine.triggerBulletTime(scale, dur, fovKick, chroma)` / `Engine.setCombatLockOn(target)` / `Engine.triggerHitReaction(node, dirX, dirY, force)`
- `Engine.registerBossAI(cfg)` / `Engine.setBossHp(node, hp, maxHp)` / `Engine.getBossState(node)` / `Engine.removeBossAI(node)`
- `Engine.registerSquadMember(cfg)` / `Engine.getSquadState(node)` / `Engine.removeSquadMember(node)`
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

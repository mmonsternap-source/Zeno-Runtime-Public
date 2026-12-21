# Zeno Engine — Public Scene JSON Schema (`main.scene` v3.3)

A Zeno scene file (`main.scene` or `scenes/*.scene`) is a JSON object with `camera`, `env`, and `nodes`:

```json
{
  "camera": {
    "mode": "TPP",
    "pitch": 28,
    "distance": 420
  },
  "env": {
    "skyMode": "sunset",
    "qualityPreset3D": "high",
    "ambientColor": "#94a3b8",
    "fogEnabled": true,
    "fogColor": "#6b5b6e",
    "fogStart": 450,
    "fogEnd": 2400,
    "fogMax": 0.85,
    "shadow3D": true,
    "bloom3D": true,
    "bloomStrength": 0.65,
    "ssao3D": true,
    "ssr3D": false,
    "ssgi3D": false,
    "godRays3D": true,
    "dof3D": false,
    "fxaa3D": true,
    "acesToneMap": true
  },
  "nodes": [
    {
      "name": "GroundDeck",
      "nodeType": "Box3D",
      "layer": "World",
      "tag": "env",
      "x": 540,
      "y": 960,
      "z": 0,
      "width": 600,
      "height": 600,
      "boxDepth": 16,
      "parallaxScale": 0.04,
      "uvTileX": 4,
      "uvTileY": 4,
      "r": 0.24,
      "g": 0.28,
      "b": 0.34,
      "a": 1,
      "collider": true,
      "bodyMode": "static"
    },
    {
      "name": "Player",
      "nodeType": "Mesh3D",
      "meshKind": "box",
      "modelFile": "",
      "layer": "World",
      "parent": "",
      "tag": "player",
      "x": 540,
      "y": 960,
      "z": 64,
      "width": 48,
      "height": 48,
      "boxDepth": 96,
      "rotation": 0,
      "rotX": 0,
      "rotY": 0,
      "scaleX": 1,
      "scaleY": 1,
      "scaleZ": 1,
      "r": 0.2,
      "g": 0.55,
      "b": 0.95,
      "a": 1,
      "metallicOverride": 0.6,
      "roughnessOverride": 0.35,
      "clearcoat": 0.25,
      "rimGlow": 0.5,
      "rimGlowColor": "#44ccff",
      "shadowCaster": true,
      "collider": true,
      "bodyMode": "capsule3d",
      "script": "",
      "scriptFile": ""
    }
  ]
}
```

## 3D Origin & Dimension Rules
- **Axes**: `+X` right, `+Y` down/south, `+Z` up (elevation).
- **`Box3D` Origin**: Bottom-origin (`z` is the bottom face, extruded upward by `boxDepth`). Ideal for floors, walls, platforms, and textured architecture.
- **`Mesh3D` Origin**: Center-origin (`z` is the geometric center). Ideal for characters, vehicles, props, spheres, cylinders, cones, ramps, and `.glb`/`.gltf`/`.obj` models.
- **Always Set `boxDepth`**: If omitted on `Mesh3D` or `Box3D`, Zeno defaults `boxDepth` to `120`.
- **Hierarchy (`parent`)**: Set `"parent": "ParentNodeName"` to attach child meshes/lights/trails to a moving parent node cleanly.
- **`TPP` / `FPP` Facing & Pitch**: Forward vector is `(cos(rotation), sin(rotation))` (`0°` faces `+X`, `-90°` faces `-Y`). In `TPP`/`FPP`, camera pitch reads the target node's `tiltX` (defaults to `-25°` in `TPP` when `|tiltX| <= 0.5`); set `"rotation": -90, "tiltX": -12` on a north-facing player node for a clean horizon view.

## `env` Supported Public Keys & Skybox Presets
- **`skyMode`**: `"none"`, `"day"` (`"day_clouds"`, `"sunny"`), `"cyber"` (`"cyber_sunset"`, `"neon"`), `"fog"` (`"silent_fog"`, `"mist"`), `"wasteland"` (`"dusk"`, `"sunset"`), `"horror"` (`"blood_moon"`, `"dark"`), `"eclipse"` (`"solar_eclipse"`, `"corona"`)
- **`qualityPreset3D`**: `"low"`, `"medium"`, `"high"`, `"ultra"`
- **Lighting, Wetness & Fog**: `ambientColor` (`"#RRGGBB"`), `ambBotColor`, `ambientR/G/B`, `sunColor`, `sunDirX`, `sunDirY`, `sunDirZ`, `wetness` (`0–1`), `fogEnabled`, `fogColor`, `fogStart`, `fogEnd`, `fogMax`, `heightFog`, `fogDensity`, `nearFadeStart`, `nearFadeEnd`, `shadow3D`, `envHdr`, `bakedProbes3D`, `physics3D`, `maxTexRes`
- **PostFX & Tone**: `bloom`, `bloom3D`, `bloomStrength`, `ssao3D`, `ssaoStrength`, `ssr3D`, `ssgi3D`, `godRays3D`, `godRaysStrength`, `volLights3D`, `volClouds3D`, `lensFlare3D`, `motionBlur3D`, `dof`, `dof3D`, `dofBand`, `dofFocusY`, `fxaa3D`, `acesToneMap`, `exposure`, `contrast`, `colorTemp`, `autoExposure3D`, `timeOfDay`, `todEnabled`, `vignette`, `chromatic`, `cinemaGrade`, `postFilter3D`

## Supported Public `nodeType` Values
| `nodeType` | Purpose | Key Extra Fields |
| :--- | :--- | :--- |
| `Sprite2D` | 2D sprite, UI panel, or trigger | `texture`, `normalMap`, `hFrames`, `vFrames`, `animFps`, `animPlaying`, `animLoop` |
| `SpriteStack2D` | 2.5D stacked voxel slice sprite | `texture` (`*_slices.png`), `normalMap`, `stackLayers` (`1–128`), `stackSpacing` (`0.5–64`) |
| `TileMap` | Grid tile layer with collision | `texture`, `tileSize`, `hFrames`, `vFrames`, `tiles: [{ gx, gy, frame }]` |
| `Mesh3D` | 3D primitive, `.glb`/`.obj` model, or voxel | `meshKind`, `modelFile`, `voxelData`, `boxDepth`, `rotX`, `rotY`, `scaleZ`, PBR & FX fields |
| `Box3D` | Bottom-origin 3D bump box | `boxDepth`, `parallaxScale` (`0–0.15`), `uvTileX`, `uvTileY`, `texture`, `normalMap` |
| `Terrain3D` | Procedural or heightmap 3D terrain | `terrainSeed`, `terrainAmp`, `terrainFreq`, `terrainMap`, `terrainSplatTex`, `terrainSplatTile` |
| `Particle3D` | GPU 3D particle emitter | `particlePreset`, `emitRate`, `particleLife`, `particleSpeed`, `particleSize`, `particleGravity`, `particleStretch`, `particleTurbulence`, `particleAdditive` |
| `FogVolume3D` | Local volumetric fog region | `width`, `height`, `boxDepth`, `r`, `g`, `b`, `a` |
| `Decal3D` | Projected 3D surface decal | `decalPreset`, `width`, `height`, `rotation` |
| `Trail3D` | 3D motion ribbon trail | `trailWidth` (`4–180`), `trailLife` (`0.08–2.5`), `r`, `g`, `b`, `a` |
| `Foliage3D` | GPU instanced 3D foliage patch | `foliageCount` (`16–2048`), `foliageKind`, `width`, `height`, `boxDepth` |
| `Audio3D` | Spatial 3D sound emitter | `audio3DFile`, `audio3DRange`, `audio3DVolume`, `audio3DLoop` |
| `Camera2D` | 2D viewport framing & follow camera | `camViewW`, `camViewH`, `camFitMode`, `camZoom`, `camSmooth`, `camTarget`, `camActive`, `camBoundsOn` |
| `Camera3D` | 3D fixed / FPP / TPP camera | `camMode` (`FIXED`/`TPP`/`FPP`/`2.5D`), `camFov`, `camDistance`, `camTarget`, `camActive` |
| `CameraTrack3D` | Cinematic 3D camera rail | `trackPoints`, `trackDuration`, `trackLoop`, `trackAutoPlay` |
| `PointLight` | Dynamic 2D/3D light | `lightRadius`, `lightIntensity`, `r`, `g`, `b`, `spotAngle` |
| `ParticleEmitter` | 2D/2.5D GPU particle emitter | `emitRate`, `particleLife`, `particleSpeed`, `particleSize`, `particleGravity` |
| `Water2D` | Reflective interactive water zone | `width`, `height` |
| `Grass2D` | Interactive swaying grass zone | `width`, `height`, `grassCount` |
| `Label2D` | Text label (`World` or `UI` layer) | `text`, `fontSize`, `r`, `g`, `b`, `a` |

## Verified 3D Preset Enum Values
- **`Mesh3D.meshKind`**: `"box"`, `"plane"`, `"water"`, `"sphere"`, `"cylinder"`, `"cone"`, `"ramp"`, `"cloth"`, `"flag"`, `"shard"`, `"waterfall"`, `"terrain"`
- **`Particle3D.particlePreset`**: `"fire"`, `"sparks"`, `"smoke"`, `"magic"`, `"snow"`, `"rain"`, `"slash"`, `"blood"`, `"debris"`, `"leaves"`, `"shells"`
- **`Foliage3D.foliageKind`**: `"grass"`, `"bamboo"`, `"flower"`, `"reed"`
- **`Decal3D.decalPreset`**: `"palm"`, `"crack"`, `"blood"`, `"rune"`

## `Mesh3D` Material, Rigging & Gameplay Fields
- **PBR Surface**: `metallicOverride` (`0–1`), `roughnessOverride` (`0–1`), `clearcoat` (`0–1`), `clearcoatRoughness` (`0.025–0.55`), `specular`, `normalMap`, `normalStrength`, `shadowCaster`
- **Glow & FX**: `rimGlow` (`0–4`), `rimGlowColor` (`"#RRGGBB"` or `rimR`/`rimG`/`rimB`), `dissolve` (`0–1`), `uvTileX`, `uvTileY`, `uvScrollX`, `uvScrollY`, `lightmapTex`, `lightmapIntensity`
- **Rigging & Animation**: `attachBone`, `lookAtTarget`, `springBones`, `animSpeed`, `animBlendDur`, `morphWeight0`, `morphWeight1`, `procAnim`
- **World / Batching**: `instanceGroup`, `destructible`, `aiSoul`, `jointAnchor`, `jointType`, `jointLength`

## Special 3D Visual Naming & Material Conventions
- **Glowing 3D Area-Light Panels**: Name any `Mesh3D` starting with `LumenPanel_`, `NeonPanel_`, `NeonSign_`, `AreaLight_`, or `LightBox_` (with `rimGlow: 2.8–3.5`, `rimGlowColor: "#RRGGBB"`, `roughnessOverride: 0.05–0.1`) to cast real area light and vivid wet-surface reflections.
- **Refractive 3D Glass**: Set `a` between `0.15–0.85` with `clearcoat >= 0.3` and `roughnessOverride <= 0.35`.
- **Standard Project Packaging**: Export full projects as `<ProjectName>/scenes/main.scene` + `<ProjectName>/textures/*.png`, referencing textures by filename only (e.g. `"wet_asphalt_floor.png"`) and inlining node scripts in `"script"`.

- **FPS Viewmodel & Bodycam (`v3.4+`)**:
  - In `env`: `bodycamFisheye` (`0.0..1.2`), `bodycamGrain` (`0.0..1.0`), `viewmodelFov` (`30..95`, default `58`), and `postFilter3D: "bodycam"`.
  - On `Mesh3D` / `Box3D` weapon & hand nodes: set `"viewmodel": true` to exclude from world shadow casters/culling and render in a dedicated depth-cleared near pass (`near = 0.8`) that never clips into walls.

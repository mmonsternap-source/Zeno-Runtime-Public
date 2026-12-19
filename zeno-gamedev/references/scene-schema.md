# Zeno Engine — Public Scene JSON Schema (`main.scene`)

A Zeno scene file (`main.scene` or `scenes/*.scene`) is a JSON object with `camera`, `env`, and `nodes`:

```json
{
  "camera": {
    "mode": "2D"
  },
  "env": {
    "ambientColor": "#94a3b8",
    "fogEnabled": false
  },
  "nodes": [
    {
      "name": "Hero",
      "nodeType": "Sprite2D",
      "layer": "World",
      "tag": "player",
      "x": 540,
      "y": 960,
      "z": 0,
      "width": 96,
      "height": 96,
      "rotation": 0,
      "scaleX": 1,
      "scaleY": 1,
      "zIndex": 10,
      "visible": true,
      "texture": "hero.png",
      "r": 1,
      "g": 1,
      "b": 1,
      "a": 1,
      "collider": true,
      "bodyMode": "dynamic",
      "script": "",
      "scriptFile": ""
    }
  ]
}
```

## Supported Public `nodeType` Values
| `nodeType` | Purpose | Key Extra Fields |
| :--- | :--- | :--- |
| `Sprite2D` | 2D sprite, UI panel, or trigger | `texture`, `normalMap`, `hFrames`, `vFrames`, `animFps`, `animPlaying`, `animLoop` |
| `SpriteStack2D` | 2.5D stacked voxel slice sprite | `texture` (`*_slices.png`), `normalMap`, `stackLayers` (1–128), `stackSpacing` (0.5–64) |
| `TileMap` | Grid tile layer with collision | `texture`, `tileSize`, `hFrames`, `vFrames`, `tiles: [{ gx, gy, frame }]` |
| `Mesh3D` | 3D primitive or imported `.glb`/`.obj` | `meshKind`, `modelFile`, `rotX`, `rotY`, `scaleZ`, `boxDepth` |
| `Box3D` | 3D extruded textured box | `boxDepth`, `parallaxScale`, `uvTileX`, `uvTileY` |
| `Camera2D` | 2D viewport framing & follow camera | `camViewW`, `camViewH`, `camFitMode`, `camZoom`, `camSmooth`, `camTarget`, `camActive`, `camBoundsOn` |
| `Camera3D` | 3D fixed / FPP / TPP camera | `camMode` (`FIXED`/`TPP`/`FPP`/`2.5D`), `camFov`, `camDistance`, `camTarget`, `camActive` |
| `PointLight` | Dynamic 2D/3D light | `lightRadius`, `lightIntensity`, `r`, `g`, `b` |
| `ParticleEmitter` | GPU particle emitter | `emitRate`, `particleLife`, `particleSpeed`, `particleSize`, `particleGravity` |
| `Water2D` | Reflective interactive water zone | `width`, `height` |
| `Grass2D` | Interactive swaying grass zone | `width`, `height`, `grassCount` |
| `Label2D` | Text label (World or `layer: "UI"`) | `text`, `fontSize`, `r`, `g`, `b`, `a` |

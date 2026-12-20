// Zeno Engine Example 04: 3D Multi-Primitive Scene, Explicit boxDepth, Atmosphere & Verified HUD
var moveSpeed = 340;
var hp = 100;
var isFpp = false;

function onReady() {
  self.tag = "player";
  self.boxDepth = 84;

  Engine.setCameraMode("TPP");
  Engine.setCameraTarget(self);
  Engine.setCameraTilt(24, 400, 62);
  Engine.transitionAtmosphere("golden_sunset", 1.5);

  // Explicit boxDepth + built-in meshKind primitives for accurate 3D proportions
  Engine.spawn({
    name: "LandingPad",
    nodeType: "Box3D",
    x: self.x, y: self.y, z: 0,
    width: 320, height: 320, boxDepth: 16,
    parallaxScale: 0.04, uvTileX: 4, uvTileY: 4,
    r: 0.25, g: 0.30, b: 0.38
  });

  Engine.spawn({
    name: "BeaconPillar",
    nodeType: "Mesh3D",
    meshKind: "cylinder",
    x: self.x, y: self.y - 460, z: 130,
    width: 54, height: 54, boxDepth: 260,
    r: 0.78, g: 0.84, b: 0.90,
    metallicOverride: 0.7, roughnessOverride: 0.3
  });

  Engine.spawn({
    name: "BeaconOrb",
    nodeType: "Mesh3D",
    meshKind: "sphere",
    x: self.x, y: self.y - 460, z: 285,
    width: 44, height: 44, boxDepth: 44,
    r: 0.25, g: 0.85, b: 1.0,
    rimGlow: 1.2, rimGlowColor: "#44ddff",
    lightRadius: 240, lightIntensity: 1.2
  });

  Engine.setupJoystick({ enabled: true, x: 0.16, y: 0.82, radius: 110, floating: true });
  Engine.addHudButton({ id: "cam", label: "VIEW", x: 0.86, y: 0.14, radius: 48, color: "#3B82F6" });
  Engine.setHudBar({ id: "hp", label: "HP", value: hp, max: 100, x: 0.04, y: 0.08, w: 0.38, h: 28, color: "#22C55E" });
  Engine.spawnFloatingText(self.x, self.y - 60, "SYSTEM ONLINE", { color: "#38BDF8", crit: true, duration: 1.0 });
}

function onProcess(dt) {
  if (Engine.isHudButtonJustPressed("cam") || Input.isActionJustPressed("aim")) {
    isFpp = !isFpp;
    Engine.setCameraMode(isFpp ? "FPP" : "TPP");
  }

  var joy = Engine.getJoystick();
  var mx = joy.active ? joy.x : Input.moveX;
  var my = joy.active ? joy.y : Input.moveY;
  self.vx = mx * moveSpeed;
  self.vy = my * moveSpeed;
  Engine.moveAndSlide(self, dt);

  var orb = Engine.findNode("BeaconOrb");
  if (orb) orb.rotation = (orb.rotation + 60 * dt) % 360;
}

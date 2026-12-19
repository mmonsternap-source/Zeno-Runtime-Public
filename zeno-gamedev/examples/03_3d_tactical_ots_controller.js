// Zeno Engine Example 03: 3D Tactical Over-The-Shoulder Aim & Bone Raycast
var moveSpeed = 260;
var aiming = false;
var fireCooldown = 0;

function onReady() {
  Engine.setCameraMode("TPP");
  Engine.setCameraTarget(self);
  Engine.setTacticalStance("stand");
  Engine.setupJoystick({ enabled: true, x: 0.16, y: 0.82, radius: 110, floating: true });
  Engine.addHudButton({ id: "aim", label: "AIM", x: 0.74, y: 0.82, radius: 50 });
  Engine.addHudButton({ id: "fire", label: "FIRE", x: 0.87, y: 0.82, radius: 58 });
  if (typeof Engine.setCursorMode === "function") {
    Engine.setCursorMode("locked");
  }
}

function onProcess(dt) {
  if (fireCooldown > 0) fireCooldown -= dt;

  // Toggle over-the-shoulder aim
  var wantAim = Engine.isHudButtonDown("aim") || Input.isActionPressed("aim");
  if (wantAim !== aiming) {
    aiming = wantAim;
    Engine.setOtsAim(aiming, { fov: aiming ? 42 : 58 });
  }

  // Movement
  var joy = Engine.getJoystick();
  var mx = joy.active ? joy.x : Input.moveX;
  var my = joy.active ? joy.y : Input.moveY;
  var spd = aiming ? moveSpeed * 0.6 : moveSpeed;
  self.vx = mx * spd;
  self.vy = my * spd;
  Engine.moveAndSlide(self, dt);

  // Shoot with bone-level hit detection (headshot / torso / limb)
  var wantFire = Engine.isHudButtonJustPressed("fire") || Input.isActionJustPressed("fire");
  if (wantFire && fireCooldown <= 0) {
    fireCooldown = 0.22;
    var hit = Engine.raycastCrosshairBone3D(2400, self, "enemy");
    if (hit && hit.hit) {
      var dmg = (hit.zone === "head") ? 80 : 28;
      Engine.spawnFloatingText(hit.x, hit.y, (hit.zone === "head" ? "HEADSHOT -" : "-") + dmg, { crit: hit.zone === "head" });
      Engine.shake(hit.zone === "head" ? 9 : 4, 0.1);
      Engine.emit("enemy_damaged", { target: hit.node, zone: hit.zone, damage: dmg });
    }
  }
}

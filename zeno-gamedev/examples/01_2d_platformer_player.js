// Zeno Engine Example 01: 2D Platformer Player (Touch HUD + Keyboard + Gamepad)
var moveSpeed = 360;
var jumpForce = 780;
var dashSpeed = 880;
var dashTimer = 0;
var dashCooldown = 0;
var facing = 1;

function onReady() {
  self.bodyMode = "dynamic";
  self.maxJumps = 2;
  Engine.setCameraTarget(self);
  Engine.setupJoystick({ enabled: true, x: 0.16, y: 0.82, radius: 110, floating: true });
  Engine.addHudButton({ id: "jump", label: "JUMP", x: 0.86, y: 0.84, radius: 56 });
  Engine.addHudButton({ id: "dash", label: "DASH", x: 0.74, y: 0.84, radius: 48 });
  Engine.attachTrail({ id: "hero_trail", node: self, width: 22, life: 0.25, r: 0.2, g: 0.85, b: 1.0, a: 0.8, additive: true });
  Engine.setTrailEnabled("hero_trail", false);
}

function onProcess(dt) {
  if (dashCooldown > 0) dashCooldown -= dt;

  var joy = Engine.getJoystick();
  var mx = joy.active ? joy.x : Input.moveX;
  if (Math.abs(mx) > 0.12) {
    facing = mx > 0 ? 1 : -1;
    self.scaleX = facing * Math.abs(self.scaleX || 1);
  }

  var wantDash = Engine.isHudButtonJustPressed("dash") || Input.isActionJustPressed("dash");
  if (wantDash && dashCooldown <= 0) {
    dashTimer = 0.16;
    dashCooldown = 0.8;
    Engine.startButtonCooldown("dash", 0.8);
    Engine.setTrailEnabled("hero_trail", true);
    Engine.vibrate("light", 20);
  }

  if (dashTimer > 0) {
    dashTimer -= dt;
    self.vx = facing * dashSpeed;
    self.vy = 0;
    if (dashTimer <= 0) Engine.setTrailEnabled("hero_trail", false);
  } else {
    self.vx = mx * moveSpeed;
    if (Engine.isHudButtonJustPressed("jump") || Input.isActionJustPressed("jump")) {
      self.jump(jumpForce);
    }
  }

  Engine.moveAndSlide(self, dt);
}

function onHurt(attacker, damage, knockX, knockY) {
  self.flash(0.18);
  Engine.shake(10, 0.16);
  Engine.hitstop(0.04);
  Engine.spawnFloatingText(self.x, self.y - 48, "-" + Math.round(damage), { crit: true });
}

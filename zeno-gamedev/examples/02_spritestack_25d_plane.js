// Zeno Engine Example 02: 2.5D SpriteStack2D Flying Plane (Auto-Align Heading + Banking)
var moveSpeed = 380;
var turnSmooth = 10;

function onReady() {
  Engine.setupJoystick({ enabled: true, x: 0.18, y: 0.82, radius: 110, floating: true });
  Engine.setCameraTarget(self);
}

function onProcess(dt) {
  var joy = Engine.getJoystick();
  var mx = joy.active ? joy.x : Input.moveX;
  var my = joy.active ? joy.y : Input.moveY;
  var len = Math.hypot(mx, my);

  if (len > 0.12) {
    var nx = mx / Math.max(1, len);
    var ny = my / Math.max(1, len);
    self.vx = nx * moveSpeed;
    self.vy = ny * moveSpeed;

    // Smoothly rotate SpriteStack2D nose toward travel direction (degrees)
    var targetDeg = Math.atan2(ny, nx) * 180 / Math.PI + 90;
    var diff = ((targetDeg - self.rotation + 540) % 360) - 180;
    self.rotation = (self.rotation + diff * Math.min(1, turnSmooth * dt) + 360) % 360;
  } else {
    self.vx *= Math.max(0, 1 - 8 * dt);
    self.vy *= Math.max(0, 1 - 8 * dt);
  }

  Engine.moveAndSlide(self, dt);
}

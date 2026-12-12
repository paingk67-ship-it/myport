/* game.js — small 3-lane racing game (plain JavaScript + Canvas). No libraries.
   Controls: ← → or A D, on-screen buttons, or tap left/right side of the road.
   Tweak the numbers in CONFIG to change difficulty. */
(function () {
  "use strict";
  var canvas = document.getElementById("raceCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");

  var CONFIG = {
    startSpeed: 240,      // road speed at start (px/s)
    maxSpeed: 640,        // top road speed
    acceleration: 7,      // speed gained per second
    carSpeedMin: 90,      // enemy cars' own speed (they are slower than you)
    carSpeedMax: 170,
    gapMin: 280,          // distance between enemy rows (px) — smaller = harder
    gapMax: 420,
  };
  var W = 360, H = 540, ROAD_X = 40, ROAD_W = 280, LANES = 3, LANE_W = ROAD_W / LANES;
  var CAR_W = 44, CAR_H = 78, PLAYER_Y = H - 100;
  var ENEMY_COLORS = ["#8a96a3", "#b07a3c", "#3f7f72", "#6b5b95"];
  var BEST_KEY = "portfolio-race-best";

  var $ = function (id) { return document.getElementById(id); };
  var elScore = $("raceScore"), elBest = $("raceBest"), elSpeed = $("raceSpeed");
  var overlay = $("raceOverlay"), oTitle = $("raceTitle"), oText = $("raceText"), oBtn = $("raceStart");
  var pauseBtn = $("racePause");

  var running = false, paused = false, started = false, visible = true, raf = 0, last = 0;
  var speed, score, stripe, cars, spawnIn, player, best = 0;

  try { best = parseInt(localStorage.getItem(BEST_KEY), 10) || 0; } catch (e) { best = 0; }
  elBest.textContent = best;

  function fit() {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function laneX(l) { return ROAD_X + LANE_W * (l + 0.5); }
  function rand(a, b) { return a + Math.random() * (b - a); }

  function reset() {
    speed = CONFIG.startSpeed; score = 0; stripe = 0; cars = []; spawnIn = 0.7;
    player = { lane: 1, x: laneX(1) };
    hud();
  }

  function spawnRow() {
    // 1 car, or 2 cars (never 3) so there is always one free lane
    var two = Math.random() < Math.min(0.45, 0.1 + score / 4000);
    var lanes = [0, 1, 2].sort(function () { return Math.random() - 0.5; }).slice(0, two ? 2 : 1);
    lanes.forEach(function (l) {
      cars.push({ x: laneX(l), y: -CAR_H, v: rand(CONFIG.carSpeedMin, CONFIG.carSpeedMax),
                  color: ENEMY_COLORS[Math.floor(Math.random() * ENEMY_COLORS.length)] });
    });
    spawnIn = rand(CONFIG.gapMin, CONFIG.gapMax) / speed;
  }

  function update(dt) {
    speed = Math.min(CONFIG.maxSpeed, speed + CONFIG.acceleration * dt);
    score += speed * dt / 20;
    stripe = (stripe + speed * dt) % 60;
    player.x += (laneX(player.lane) - player.x) * Math.min(1, dt * 14);
    spawnIn -= dt; if (spawnIn <= 0) spawnRow();
    for (var i = cars.length - 1; i >= 0; i--) {
      var c = cars[i];
      c.y += (speed - c.v) * dt;
      if (c.y > H + CAR_H) { cars.splice(i, 1); continue; }
      if (Math.abs(c.x - player.x) < CAR_W - 8 && Math.abs(c.y - PLAYER_Y) < CAR_H - 14) { crash(); return; }
    }
    hud();
  }

  function hud() {
    elScore.textContent = Math.floor(score);
    elSpeed.textContent = Math.round(speed * 0.35) + " km/h";
  }

  /* ---------- drawing ---------- */
  function rrect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function drawCar(cx, cy, color) {
    var x = cx - CAR_W / 2, y = cy - CAR_H / 2;
    ctx.fillStyle = "#111"; // wheels
    ctx.fillRect(x - 3, y + 10, 5, 16); ctx.fillRect(x + CAR_W - 2, y + 10, 5, 16);
    ctx.fillRect(x - 3, y + CAR_H - 26, 5, 16); ctx.fillRect(x + CAR_W - 2, y + CAR_H - 26, 5, 16);
    ctx.fillStyle = color; rrect(x, y, CAR_W, CAR_H, 10); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.75)"; rrect(x + 7, y + 20, CAR_W - 14, 16, 4); ctx.fill();   // windshield
    ctx.fillStyle = "rgba(0,0,0,.28)"; rrect(x + 9, y + CAR_H - 24, CAR_W - 18, 10, 3); ctx.fill(); // rear window
  }
  function draw() {
    ctx.fillStyle = "#e7ebef"; ctx.fillRect(0, 0, W, H);                 // roadside
    ctx.fillStyle = "#2b3138"; ctx.fillRect(ROAD_X, 0, ROAD_W, H);       // road
    ctx.fillStyle = "#f2f4f6";
    ctx.fillRect(ROAD_X, 0, 4, H); ctx.fillRect(ROAD_X + ROAD_W - 4, 0, 4, H); // edges
    ctx.fillStyle = "rgba(255,255,255,.55)";
    for (var l = 1; l < LANES; l++) for (var y = -60 + (stripe || 0); y < H; y += 60) ctx.fillRect(ROAD_X + LANE_W * l - 2, y, 4, 30);
    ctx.fillStyle = "#c4cfdd";
    for (var s = -80 + (stripe || 0); s < H; s += 80) { ctx.fillRect(14, s, 10, 36); ctx.fillRect(W - 24, s, 10, 36); }
    if (!player) return;
    cars.forEach(function (c) { drawCar(c.x, c.y, c.color); });
    drawCar(player.x, PLAYER_Y, "#1f4e8c");
  }

  /* ---------- flow ---------- */
  function showOverlay(title, text, btn) {
    oTitle.textContent = title; oText.textContent = text; oBtn.textContent = btn;
    overlay.hidden = false; pauseBtn.disabled = true;
  }
  function loop(ts) {
    if (!running) return;
    var dt = Math.min(0.05, (ts - last) / 1000); last = ts;
    update(dt);
    if (running) { draw(); raf = requestAnimationFrame(loop); }
  }
  function begin(focusCanvas) {
    running = true; paused = false; overlay.hidden = true; pauseBtn.disabled = false;
    last = performance.now(); raf = requestAnimationFrame(loop);
    if (focusCanvas) {
      try { canvas.focus({ preventScroll: true }); } catch (e) { canvas.focus(); }
    }
  }
  function start(auto) { reset(); started = true; begin(!auto); }
  function pause() {
    if (!running) return;
    running = false; paused = true; cancelAnimationFrame(raf);
    showOverlay("Paused", "Press Resume to continue.", "Resume");
  }
  function crash() {
    running = false; paused = false; cancelAnimationFrame(raf); draw();
    var final = Math.floor(score), msg = "Score: " + final + ".";
    if (final > best) {
      best = final; elBest.textContent = best; msg += " New best!";
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) { /* storage may be blocked */ }
    }
    showOverlay("Crash!", msg, "Play again");
  }
  function move(dir) {
    if (!running) return;
    player.lane = Math.max(0, Math.min(LANES - 1, player.lane + dir));
  }

  /* ---------- input ---------- */
  oBtn.addEventListener("click", function () { if (paused) begin(); else start(); });
  pauseBtn.addEventListener("click", pause);
  $("raceLeft").addEventListener("pointerdown", function (e) { e.preventDefault(); move(-1); });
  $("raceRight").addEventListener("pointerdown", function (e) { e.preventDefault(); move(1); });
  canvas.addEventListener("pointerdown", function (e) {
    var r = canvas.getBoundingClientRect();
    move(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });
  window.addEventListener("keydown", function (e) {
    var k = e.key;
    if (running && visible) {
      if (k === "ArrowLeft" || k === "a" || k === "A") { e.preventDefault(); move(-1); }
      else if (k === "ArrowRight" || k === "d" || k === "D") { e.preventDefault(); move(1); }
      else if (k === "p" || k === "P" || k === "Escape") pause();
    }
  });
  // Pause automatically when the game is scrolled away or the tab is hidden.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (!visible) pause();
      else if (!started && !document.hidden) start(true);
    }, { threshold: 0.2 })
      .observe(canvas);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pause();
    else if (visible && !started) start(true);
  });

  fit(); reset(); draw();
  showOverlay("Quick race", "Scroll into view to start. Use ← → or A / D, or tap the buttons.", "Start");
})();

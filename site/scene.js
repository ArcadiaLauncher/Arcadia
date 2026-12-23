// The moving background of the theme this page wears, drawn after Arcadia's own. Which theme has what is in scenes.js.
(() => {
  const box = document.querySelector("[data-scene]"), page = document.documentElement;
  if (!box || !window.SCENES) return;
  const g = box.getContext("2d"), TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = (list) => list[Math.random() * list.length | 0];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 0, H = 0, scene = {}, bits = [], color = {}, seen = true, paused = still.matches, clock = 20, last = 0, waiting = 0;

  const dot = (x, y, r, fill, a = 1) => { g.globalAlpha = a; g.fillStyle = fill; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const glow = (x, y, r, rgb, a) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, `rgb(${rgb} / ${a})`); s.addColorStop(1, `rgb(${rgb} / 0)`); g.globalAlpha = 1; g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const at = (b, turn, draw) => { g.save(); g.translate(b.x, b.y); g.rotate(turn); draw(); g.restore(); };
  const oval = (x, y, rx, ry, turn = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), turn, 0, TAU); g.fill(); };

  // n: how many on a million pixels. vx, vy: pixels a second. b.p is a number of its own for each, 0 to 2 pi.
  const KINDS = {
    stars: { n: 90, make: (b) => { b.r = rnd(.5, 1.7); }, draw: (b, t) => dot(b.x, b.y, b.r, "#fff", .35 + .5 * Math.abs(Math.sin(t * .7 + b.p))) },
    meteors: { n: 3, make: (b) => { b.vx = -rnd(380, 620); b.vy = rnd(170, 260); b.x = rnd(0, W * 1.6); }, draw: (b) => { const s = g.createLinearGradient(b.x, b.y, b.x + 130, b.y - 55); s.addColorStop(0, "#fff"); s.addColorStop(1, "transparent"); g.globalAlpha = .8; g.strokeStyle = s; g.lineWidth = 2; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + 130, b.y - 55); g.stroke(); }, far: 900 },
    snow: { n: 90, make: (b) => { b.r = rnd(1, 3); b.vy = 18 + b.r * 14; }, sway: 16, draw: (b) => dot(b.x, b.y, b.r, "#fff", .7) },
    snowflakes: { n: 45, make: (b) => { b.r = rnd(3, 7); b.vy = 20 + b.r * 5; }, sway: 18, draw: (b, t) => at(b, t * .4 + b.p, () => { g.globalAlpha = .75; g.strokeStyle = "#fff"; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i < 3; i++) { const c = Math.cos(i * TAU / 6) * b.r, s = Math.sin(i * TAU / 6) * b.r; g.moveTo(-c, -s); g.lineTo(c, s); } g.stroke(); }) },
    rain: { n: 130, make: (b) => { b.vy = rnd(620, 900); b.vx = -60; b.r = rnd(9, 18); }, draw: (b) => { g.globalAlpha = .28; g.strokeStyle = "#cfe6ff"; g.lineWidth = 1; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + 1.2, b.y - b.r); g.stroke(); } },
    ripples: { n: 12, low: .62, draw: (b, t) => { const k = (t * .4 + b.p) % 1; g.globalAlpha = .4 * (1 - k); g.strokeStyle = "#dff2ff"; g.lineWidth = 1; g.beginPath(); g.ellipse(b.x, b.y, 4 + 34 * k, 1.5 + 9 * k, 0, 0, TAU); g.stroke(); } },
    blossoms: { n: 45, make: (b) => { b.r = rnd(4, 8); b.vy = rnd(22, 46); b.vx = rnd(-16, 4); b.c = pick(["#ffc9da", "#ffb0c8", "#ffe3ec"]); }, sway: 26, draw: (b, t) => at(b, t * .7 + b.p, () => { g.globalAlpha = .85; g.fillStyle = b.c; oval(0, 0, b.r, b.r * (.35 + .3 * Math.abs(Math.sin(t + b.p)))); }) },
    leaves: { n: 32, make: (b) => { b.r = rnd(6, 11); b.vy = rnd(24, 50); b.vx = rnd(-20, 8); b.c = pick(["#e8742c", "#c9421d", "#f0a63a", "#a8481f"]); }, sway: 34, draw: (b, t) => at(b, t * .8 + b.p, () => { g.globalAlpha = .9; g.fillStyle = b.c; g.beginPath(); g.moveTo(-b.r, 0); g.quadraticCurveTo(0, -b.r * .8, b.r, 0); g.quadraticCurveTo(0, b.r * .8, -b.r, 0); g.fill(); }) },
    lanterns: { n: 12, make: (b) => { b.r = rnd(8, 16); b.vy = -rnd(9, 20); }, sway: 12, draw: (b, t) => { glow(b.x, b.y, b.r * 3.4, "255 164 74", .34 + .06 * Math.sin(t * 2 + b.p)); g.globalAlpha = .95; g.fillStyle = "#ffb75e"; g.beginPath(); g.roundRect(b.x - b.r * .62, b.y - b.r * .8, b.r * 1.24, b.r * 1.6, b.r * .45); g.fill(); g.fillStyle = "#ffe6b0"; oval(b.x, b.y + b.r * .3, b.r * .32, b.r * .42); } },
    embers: { n: 55, make: (b) => { b.r = rnd(1, 2.8); b.vy = -rnd(26, 70); b.c = pick(["#ff9a45", "#ffc46a", "#ff6a2c"]); }, sway: 22, draw: (b, t) => dot(b.x, b.y, b.r, b.c, (.35 + .6 * Math.abs(Math.sin(t * 2.4 + b.p))) * Math.min(1, b.y / (H * .5))) },
    fireflies: { n: 18, make: (b) => { b.r = rnd(1.6, 2.6); }, roam: 34, draw: (b, t) => { const a = Math.max(0, Math.sin(t * 1.1 + b.p)); glow(b.x, b.y, 16, "226 255 122", .45 * a); dot(b.x, b.y, b.r, "#f2ffb0", a); } },
    fish: { n: 11, make: (b) => { b.r = rnd(9, 20); b.vx = rnd(22, 58) * pick([-1, 1]); b.c = pick(["#ff8f6b", "#ffd166", "#5fe3d0", "#8ec9ff"]); }, sway: 5, up: 1, draw: (b, t) => { g.save(); g.translate(b.x, b.y); g.scale(b.vx > 0 ? 1 : -1, 1); g.globalAlpha = .8; g.fillStyle = b.c; const w = Math.sin(t * 7 + b.p) * b.r * .3; g.beginPath(); g.moveTo(-b.r * .7, 0); g.lineTo(-b.r * 1.55, -b.r * .5 + w); g.lineTo(-b.r * 1.55, b.r * .5 + w); g.fill(); oval(0, 0, b.r, b.r * .5); g.restore(); dot(b.x + Math.sign(b.vx) * b.r * .55, b.y - b.r * .1, b.r * .1, "#04161c", .9); } },
    bubbles: { n: 28, make: (b) => { b.r = rnd(3, 10); b.vy = -rnd(24, 60); }, sway: 10, draw: (b) => { g.globalAlpha = .4; g.strokeStyle = "#d9fbff"; g.lineWidth = 1.3; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.stroke(); dot(b.x - b.r * .35, b.y - b.r * .35, b.r * .18, "#fff", .7); } },
    butterflies: { n: 12, make: (b) => { b.r = rnd(6, 11); b.c = pick(["#e58a2f", "#a83c66", "#3f7fc4", "#d9b322"]); }, roam: 60, draw: (b, t) => at(b, Math.sin(t * .6 + b.p) * .6, () => { const f = .25 + .75 * Math.abs(Math.sin(t * 8 + b.p)); g.globalAlpha = .9; g.fillStyle = b.c; for (const s of [-1, 1]) { oval(s * b.r * .55 * f, -b.r * .3, b.r * .55 * f, b.r * .55, s * .4); oval(s * b.r * .42 * f, b.r * .4, b.r * .4 * f, b.r * .4, -s * .3); } g.fillStyle = "#2a2118"; oval(0, 0, 1.2, b.r * .6); }) },
    birds: { n: 7, high: .4, make: (b) => { b.r = rnd(6, 11); b.vx = rnd(26, 46); }, sway: 6, up: 1, draw: (b, t) => { const f = Math.sin(t * 5 + b.p) * b.r * .5; g.globalAlpha = .7; g.strokeStyle = "#1d1220"; g.lineWidth = 2; g.beginPath(); g.moveTo(b.x - b.r, b.y - f); g.quadraticCurveTo(b.x - b.r * .4, b.y - b.r * .3, b.x, b.y); g.quadraticCurveTo(b.x + b.r * .4, b.y - b.r * .3, b.x + b.r, b.y - f); g.stroke(); } },
    hearts: { n: 20, make: (b) => { b.r = rnd(5, 11); b.vy = -rnd(18, 40); b.c = pick(["#e8437f", "#f27aa5", "#c22f66"]); }, sway: 16, draw: (b, t) => at(b, Math.sin(t + b.p) * .3, () => { const r = b.r; g.globalAlpha = .7; g.fillStyle = b.c; g.beginPath(); g.moveTo(0, r); g.bezierCurveTo(-r * 1.6, -r * .1, -r * .8, -r * 1.2, 0, -r * .4); g.bezierCurveTo(r * .8, -r * 1.2, r * 1.6, -r * .1, 0, r); g.fill(); }) },
    confetti: { n: 60, make: (b) => { b.r = rnd(4, 7); b.vy = rnd(40, 90); b.c = pick(["#ff5fa8", "#ffd166", "#5fd4ff", "#8aff9e", "#c9a2ff"]); }, sway: 20, draw: (b, t) => at(b, t * 2 + b.p, () => { g.globalAlpha = .9; g.fillStyle = b.c; const h = b.r * Math.abs(Math.cos(t * 3 + b.p)); g.fillRect(-b.r, -h / 2, b.r * 2, h); }) },
    notes: { n: 14, make: (b) => { b.r = rnd(16, 28); b.vy = -rnd(16, 34); b.c = pick(["♪", "♫"]); }, sway: 20, draw: (b, t) => at(b, Math.sin(t + b.p) * .25, () => { g.globalAlpha = .55; g.fillStyle = color.accent2; g.font = `${b.r}px "Segoe UI Symbol", sans-serif`; g.fillText(b.c, 0, 0); }) },
    coins: { n: 22, make: (b) => { b.r = rnd(5, 10); b.vy = rnd(40, 80); }, draw: (b, t) => { const w = b.r * Math.abs(Math.cos(t * 2.4 + b.p)); g.globalAlpha = .95; g.fillStyle = "#c98f1b"; oval(b.x, b.y, w + 1, b.r + 1); g.fillStyle = "#ffd95e"; oval(b.x, b.y, w, b.r); } },
    sparkles: { n: 32, make: (b) => { b.r = rnd(4, 10); }, draw: (b, t) => { const r = b.r * Math.max(0, Math.sin(t * 1.3 + b.p)); if (r < .4) return; g.globalAlpha = .85; g.fillStyle = color.accent; g.beginPath(); g.moveTo(b.x, b.y - r); g.quadraticCurveTo(b.x, b.y, b.x + r, b.y); g.quadraticCurveTo(b.x, b.y, b.x, b.y + r); g.quadraticCurveTo(b.x, b.y, b.x - r, b.y); g.quadraticCurveTo(b.x, b.y, b.x, b.y - r); g.fill(); } },
    bokeh: { n: 12, make: (b) => { b.r = rnd(24, 70); b.vy = -rnd(3, 9); }, draw: (b, t) => dot(b.x, b.y, b.r, color.accent, .07 + .05 * Math.sin(t * .6 + b.p)) },
    dust: { n: 60, make: (b) => { b.r = rnd(.7, 1.8); b.vy = rnd(3, 10); b.vx = rnd(4, 14); }, draw: (b, t) => dot(b.x, b.y, b.r, "#ffe2b8", .3 + .3 * Math.sin(t + b.p)) },
    pixels: { n: 40, make: (b) => { b.r = pick([4, 6, 8]); b.vy = -rnd(18, 48); b.c = pick(["#ffe14d", "#7fe3ff", "#ffffff", "#ff8fb3"]); }, draw: (b) => { g.globalAlpha = .75; g.fillStyle = b.c; g.fillRect(Math.round(b.x / 4) * 4, Math.round(b.y / 4) * 4, b.r, b.r); } },
    code: { n: 34, make: (b) => { b.vy = rnd(60, 150); b.r = 6 + rnd(0, 8) | 0; }, draw: (b, t) => { g.font = "14px Consolas, monospace"; g.fillStyle = "#34e07a"; for (let i = 0; i < b.r; i++) { g.globalAlpha = .65 * (1 - i / b.r); g.fillText(String.fromCharCode(0x30a1 + (b.p * 97 + i * 31 + (t * 5 | 0)) % 80), b.x, b.y - i * 16); } }, far: 260 },
    sandstorm: { n: 120, make: (b) => { b.vx = rnd(120, 330); b.r = rnd(6, 26); }, draw: (b) => { g.globalAlpha = .22; g.fillStyle = "#ffd9a0"; g.fillRect(b.x, b.y, b.r, 1.3); } },
  };

  function fill() {  // once per theme or size
    bits = [];
    for (const [name, amount] of Object.entries(scene.fx || {})) {
      const k = KINDS[name];
      if (!k) continue;
      for (let i = Math.max(2, Math.min(170, k.n * amount / 100 * W * H / 1e6)); i > 0; i--) {
        const b = { k, x: rnd(0, W), y: rnd((k.low || 0) * H, (k.high || 1) * H), p: rnd(0, TAU), vx: 0, vy: 0, r: 2 };
        if (k.make) k.make(b);
        b.x0 = b.x; b.y0 = b.y; bits.push(b);
      }
    }
  }
  function step(b, dt, t) {
    const k = b.k, far = k.far || 80;
    b.x0 += b.vx * dt; b.y0 += b.vy * dt;
    if (b.y0 > H + far) { b.y0 = -30; b.x0 = rnd(0, W * (k.far ? 1.6 : 1)); }
    if (b.y0 < -far) { b.y0 = H + 30; b.x0 = rnd(0, W); }
    if (b.vx > 0 && b.x0 > W + far) b.x0 = -40;
    if (b.vx < 0 && b.x0 < -far) { b.x0 = k.far ? rnd(W * .4, W * 1.6) : W + 40; if (k.far) b.y0 = rnd(-H * .3, H * .5); }
    const way = Math.sin(t * .8 + b.p);
    b.x = b.x0 + (k.roam ? Math.sin(t * .5 + b.p) * k.roam : k.sway && !k.up ? way * k.sway : 0);
    b.y = b.y0 + (k.roam ? Math.sin(t * .83 + b.p * 2) * k.roam * .6 : k.up ? way * k.sway : 0);
  }

  // ---- the big parts of a scene
  const line = () => H * .6;  // where the sky ends
  function sun() {
    const x = W * .76, y = line() - (scene.fx.grid ? 40 : 60), r = Math.min(120, 60 + W * .04), c = scene.glow;
    g.globalAlpha = .3; const s = g.createRadialGradient(x, y, r * .6, x, y, r * 3); s.addColorStop(0, c); s.addColorStop(1, "transparent"); g.fillStyle = s; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    dot(x, y, r, c, W < 860 ? .4 : .95);  // on a phone it's behind words
    if (scene.fx.grid) for (let i = 0; i < 5; i++) { g.globalAlpha = 1; g.fillStyle = color.sky2; g.fillRect(x - r, y + r * (.1 + i * .18), r * 2, 2 + i * 1.8); }
  }
  function clouds(t) {
    g.fillStyle = "#fff";
    for (let i = 0; i < 5; i++) { const w = 130 + i * 34, x = (i * W / 4 + t * (5 + i * 2)) % (W + w * 2) - w, y = 70 + i * 62; g.globalAlpha = .09; oval(x, y, w, 20); oval(x + w * .3, y - 15, w * .5, 22); oval(x - w * .35, y - 9, w * .38, 16); }
  }
  function waves(t) {
    for (let i = 0; i < 4; i++) {
      const y = line() + i * (H - line()) * .2, a = 9 + i * 4;
      g.globalAlpha = .42; g.fillStyle = scene.sea; g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W + 24; x += 24) g.lineTo(x, y + Math.sin(x * .006 + t * (.5 + i * .12) + i * 2) * a + Math.sin(x * .013 - t * .4 + i) * a * .4);
      g.lineTo(W, H); g.fill();
    }
  }
  function palm(x, y, tall, lean, t) {
    const move = Math.sin(t * .7 + x) * 7, tx = x + lean + move, ty = y - tall, w = tall * .032;
    g.globalAlpha = 1; g.fillStyle = scene.tree;
    g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x + lean * .15 - w * .7, y - tall * .55, tx - w * .4, ty); g.lineTo(tx + w * .4, ty); g.quadraticCurveTo(x + lean * .15 + w, y - tall * .55, x + w * 1.4, y); g.fill();
    for (const [turn, size] of [[-.62, .4], [.62, .4], [-1.02, .46], [1.02, .46], [-1.42, .5], [1.42, .5], [-1.85, .4], [1.85, .4]]) {  // from straight up, to both sides
      const long = tall * size, side = Math.sign(turn), sway = move * .9;
      const ex = tx + Math.sin(turn) * long + sway, ey = ty - Math.cos(turn) * long * .5 + long * .34, mx = tx + Math.sin(turn) * long * .5 + sway * .4, my = ty - Math.cos(turn) * long * .62 - long * .22;
      const on = (q) => [(1 - q) ** 2 * tx + 2 * q * (1 - q) * mx + q * q * ex, (1 - q) ** 2 * ty + 2 * q * (1 - q) * my + q * q * ey];
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey);
      for (let n = 11; n > 0; n--) {  // back along the underside: a leaf hangs down, a notch to the next
        const q = n / 11.5, [px, py] = on(q), deep = long * .24 * Math.sin(Math.PI * Math.min(1, q * .85 + .1)), [nx, ny] = on(q - .06);
        g.lineTo(px + side * deep * .3, py + deep); g.lineTo(nx, ny + deep * .3);
      }
      g.fill();
    }
  }
  function grid(t) {
    const y0 = line(), n = 14;
    g.strokeStyle = color.accent; g.lineWidth = 1.4;
    for (let i = 0; i < n; i++) { const k = (i + t * .5 % 1) / n; g.globalAlpha = .15 + .5 * k; g.beginPath(); const y = y0 + (H - y0) * k ** 2.2; g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.globalAlpha = .4;
    for (let i = -16; i <= 16; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .035, y0); g.lineTo(W / 2 + i * W * .2, H); g.stroke(); }
  }
  function aurora(t) {
    for (let i = 0; i < 3; i++) {
      const c = i === 1 ? "140 120 255" : "74 232 168";
      for (let x = 0; x < W; x += 14) { const y = 60 + i * 44 + Math.sin(x * .004 + t * .25 + i * 2) * 46 + Math.sin(x * .011 - t * .2) * 16, h = 150 + 60 * Math.sin(x * .009 + t * .4 + i); const s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, `rgb(${c} / 0)`); s.addColorStop(.35, `rgb(${c} / .17)`); s.addColorStop(1, `rgb(${c} / 0)`); g.globalAlpha = 1; g.fillStyle = s; g.fillRect(x, y, 14, h); }
    }
  }
  function warp(t) {
    const cx = W / 2, cy = H * .34; g.strokeStyle = "#dff0ff";
    for (let i = 0; i < 130; i++) { const a = i * 2.39996, k = (i * .137 + t * .22) % 1, r = k * k * W * .75, l = 6 + 70 * k * k; g.globalAlpha = .75 * k; g.lineWidth = .6 + 1.4 * k; g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .7); g.lineTo(cx + Math.cos(a) * (r + l), cy + Math.sin(a) * (r + l) * .7); g.stroke(); }
  }
  let net = [];
  function constellation(t) {
    const p = net.map((b) => [b[0] * W + Math.sin(t * .12 + b[2]) * 18, b[1] * H + Math.cos(t * .1 + b[2]) * 14]);
    g.strokeStyle = "#cfe0ff"; g.lineWidth = 1;
    p.forEach((a, i) => { dot(a[0], a[1], 1.7, "#fff", .8); for (let j = i + 1; j < p.length; j++) { const d = Math.hypot(a[0] - p[j][0], a[1] - p[j][1]); if (d < 130) { g.globalAlpha = .3 * (1 - d / 130); g.beginPath(); g.moveTo(...a); g.lineTo(...p[j]); g.stroke(); } } });
  }

  function draw(dt) {
    const t = clock, fx = scene.fx || {};
    g.clearRect(0, 0, W, H);
    if (fx.aurora) aurora(t);
    if (fx.constellation) constellation(t);
    if (scene.sun) sun();
    if (scene.clouds) clouds(t);
    if (fx.grid) grid(t);
    if (fx.warp) warp(t);
    if (scene.waves) waves(t);
    for (const b of bits) { step(b, dt, t); b.k.draw(b, t); }
    if (scene.palms) { const s = Math.min(1, .5 + W / 2600, H / 1000); palm(W * .015, H * .94, 620 * s, 52, t); palm(W * .985, H * .97, 730 * s, -76, t); if (W > 1500) palm(W * .075, H * .98, 420 * s, -34, t); }
    g.globalAlpha = 1;
  }
  const moving = () => seen && !paused && !document.hidden && (bits.length || scene.waves || scene.palms || scene.clouds || Object.keys(scene.fx || {}).length);
  function loop(now) {
    waiting = 0;
    if (!moving()) { last = 0; return; }
    if (now - last > 30) { const dt = last ? Math.min(.06, (now - last) / 1000) : 0; clock += dt; last = now; draw(dt); }
    waiting = requestAnimationFrame(loop);
  }
  const go = () => { if (!waiting && moving()) waiting = requestAnimationFrame(loop); };
  function size() {
    const w = box.clientWidth, h = box.clientHeight, d = Math.min(1.5, devicePixelRatio || 1);
    if (!w || (w === W && h === H)) return;
    const first = !W || Math.abs(w - W) > 40;
    W = w; H = h; box.width = w * d; box.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    if (first) fill();
    draw(0);
  }
  function wear() {
    const s = getComputedStyle(page), of = (n) => s.getPropertyValue(n).trim();
    scene = SCENES[page.dataset.theme] || { fx: {} };
    color = { accent: of("--accent"), accent2: of("--accent2"), sky2: of("--sky2") };
    net = Array.from({ length: 60 }, () => [Math.random(), Math.random() * .7, rnd(0, TAU)]);
    fill(); draw(0); go();
    const b = document.querySelector("[data-pause]"); if (b) b.hidden = still.matches || !(Object.keys(scene.fx).length || scene.waves);
  }
  size(); wear();
  new ResizeObserver(() => { size(); go(); }).observe(box);
  new MutationObserver(wear).observe(page, { attributes: true, attributeFilter: ["data-theme"] });
  new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; go(); }).observe(box);
  document.addEventListener("visibilitychange", go);
  still.addEventListener("change", () => { paused = still.matches; wear(); });
  document.querySelectorAll("[data-pause]").forEach((b) => b.addEventListener("click", () => { paused = !paused; b.textContent = paused ? "Move the background again" : "Pause the background"; go(); }));
})();

/* Bluegrass Pixel Co. homepage: "the yard" in the hero, plus the game pieces further down the page.
   The people and pieces are pictures of the real models in the games (img/cast).
   Nothing here is needed to use the page: without it the hero is just text on a sky. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, C = 'img/cast/', PX = 4;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var seed = 7, rnd = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; };

  /* ================= PIXEL GRASS (each blade is a stack of pixels that can bend and be cut) ================= */
  function Grass(cv, lo, hi) {
    var g = cv.getContext('2d'), B = [], W = 0, H = 0, bits = [], T = this;
    var COL = ['#2f8a3e', '#3fa34a', '#57bd4f', '#247339', '#2c7a5e', '#79cf57'];
    this.size = function (w, h) {
      W = Math.ceil(w / PX); H = Math.ceil(h / PX); cv.width = W; cv.height = H; B = []; seed = 11;
      for (var l = 0; l < 2; l++) for (var x = 0; x < W; x++) if (rnd() < (l ? .62 : .95)) B.push({ x: x, h: lo + rnd() * (hi - lo) * (l ? .8 : 1), c: COL[rnd() * COL.length | 0], b: 0, v: 0, k: 1, t: 0, l: l });
      this.draw();
    };
    /* push(x, reach, force): force below 0 pushes left; 'part' pushes blades away from the middle */
    this.push = function (x, reach, f, part) {
      x /= PX; reach /= PX;
      for (var i = 0; i < B.length; i++) { var d = B[i].x - x; if (d < reach && d > -reach) B[i].v += (part ? (d < 0 ? -1 : 1) * f : f) * (1 - Math.abs(d) / reach); }
    };
    this.cut = function (a, b, dir) {
      a /= PX; b /= PX; var n = 0;
      for (var i = 0; i < B.length; i++) { var q = B[i]; if (q.x >= a && q.x <= b && q.k > .4) { q.k = .28; q.t = 5 + rnd() * 3; if (bits.length < 140 && rnd() < .5) bits.push({ x: q.x, y: H - q.h, vx: -dir * (8 + rnd() * 26), vy: -18 - rnd() * 26, c: q.c }); n++; } }
      return n;
    };
    this.step = function (dt) {
      var live = bits.length > 0, i, q;
      for (i = 0; i < B.length; i++) {
        q = B[i];
        if (q.k < 1) { live = true; if (q.t > 0) q.t -= dt; else q.k = Math.min(1, q.k + dt * .22); }
        if (q.v || q.b) { q.v += (-q.b * 90 - q.v * 7) * dt; q.b = clamp(q.b + q.v * dt, -7, 7); if (Math.abs(q.v) < .4 && Math.abs(q.b) < .08) q.v = q.b = 0; else live = true; }
      }
      for (i = bits.length - 1; i >= 0; i--) { q = bits[i]; q.vy += 70 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.y > H) bits.splice(i, 1); }
      return live;
    };
    this.draw = function () {
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#1d5a30'; g.fillRect(0, H - 4, W, 4); g.fillStyle = '#6b4526'; g.fillRect(0, H - 2, W, 2);
      for (var i = 0; i < B.length; i++) {
        var q = B[i], n = Math.max(2, Math.round(q.h * q.k)); g.fillStyle = q.c;
        for (var y = 0; y < n; y++) { var u = y / q.h; if (T.snow && q.k > .8 && y >= n - (q.x % 3 ? 2 : 1)) g.fillStyle = y === n - 1 ? '#ffffff' : '#d8ecf8'; g.fillRect(q.x + Math.round(q.b * u * u), H - 3 - y, 1, 1); }
      }
      for (i = 0; i < bits.length; i++) { g.fillStyle = bits[i].c; g.fillRect(bits[i].x | 0, bits[i].y | 0, 1, 1); }
    };
  }

  /* ================= THE SKY: a Kentucky sunset in flat pixel bands ================= */
  function paintSky(cv, w, h, yard) {
    var W = cv.width = Math.ceil(w / PX), H = cv.height = Math.ceil(h / PX), g = cv.getContext('2d'), hz = Math.round(H - yard * .36 / PX), span = Math.round(yard * .62 / PX), x, y, i;
    var dark = ['#0f2138', '#132c47', '#183955', '#1f4963'], warm = ['#2d6076', '#5f7f80', '#a08d6c', '#d99b55', '#f3bd58', '#ffd97a'];
    var top = hz - span, at = [], band = function (cs, a, b) { cs.forEach(function (c, k) { at.push([Math.round(a + (b - a) * k / cs.length), c]); }); };
    band(dark, 0, top); band(warm, top, hz + 4);
    at.forEach(function (b, k) { var e = k + 1 < at.length ? at[k + 1][0] : H; g.fillStyle = b[1]; g.fillRect(0, b[0], W, e - b[0]);
      /* checkered rows soften each step the way old games did */
      if (k) for (x = 0; x < W; x++) { if (x % 2) g.fillRect(x, b[0] - 1, 1, 1); if (x % 4 === 0) g.fillRect(x, b[0] - 2, 1, 1); } });
    seed = 5; /* stars stay clear of the words */
    for (i = 0; i < W / 5; i++) { x = rnd() * W | 0; y = rnd() * top * .8 | 0; g.fillStyle = rnd() < .3 ? '#ffe9a8' : '#8fb3c9'; if (w >= 760 && x > W * .63 || y < 5) g.fillRect(x, y, 1, 1); }
    /* sun */
    var sx = Math.round(W * .62), sy = hz - Math.round(span * .1), R = Math.round(span * .34);
    for (y = -R; y <= R; y++) { var q = Math.round(Math.sqrt(R * R - y * y)); if (y > R * .15 && y % 4 === 0) continue; g.fillStyle = y < -R * .2 ? '#fff0b8' : '#ffe08a'; g.fillRect(sx - q, sy + y, q * 2, 1); }
    /* hills, farthest first */
    var hill = function (c, base, a, f, p, edge) { for (x = 0; x < W; x++) { var t = Math.round(base - (Math.sin(x * f + p) * .6 + Math.sin(x * f * 2.3 + p * 2) * .4) * a); g.fillStyle = c; g.fillRect(x, t, 1, H - t); if (edge) { g.fillStyle = edge; g.fillRect(x, t, 1, 1); } } };
    var u = yard / PX;
    hill('#3c6a86', hz - u * .02, u * .07, .021, 1.3);
    /* the Capitol dome, far off */
    var dx = Math.round(W * (w < 760 ? .26 : .3)), dy = Math.round(hz - u * .05); g.fillStyle = '#2b5069';
    [[-26, 1, 52, 14], [-9, -2, 18, 3], [-7, -8, 14, 6], [-8, -9, 16, 1], [-7, -11, 14, 2], [-6, -13, 12, 2], [-5, -14, 10, 1], [-3, -15, 6, 1], [-1, -19, 3, 4], [0, -21, 1, 2]].forEach(function (r) { g.fillRect(dx + r[0], dy + r[1], r[2], r[3]); });
    g.fillStyle = '#3c6a86'; for (x = -24; x < 25; x += 4) g.fillRect(dx + x, dy + 4, 1, 5); for (x = -5; x < 6; x += 3) g.fillRect(dx + x, dy - 7, 1, 4);
    hill('#2d6a62', hz + u * .06, u * .05, .034, 4.1, '#3b7d6c');
    hill('#27704a', hz + u * .13, u * .035, .027, .6, '#37874f');
    /* horse farm fence */
    var fy = Math.round(hz + u * .16); g.fillStyle = '#e9efe6'; for (x = 2; x < W; x += 12) g.fillRect(x, fy - 1, 1, 9); g.fillRect(0, fy + 1, W, 1); g.fillRect(0, fy + 4, W, 1);
    g.fillStyle = '#1f6238'; g.fillRect(0, fy + 8, W, H); g.fillStyle = '#287344'; for (i = 0; i < W * .7; i++) g.fillRect(rnd() * W | 0, fy + 9 + rnd() * (H - fy - 9) | 0, 2, 1);
  }

  /* ================= THE YARD ================= */
  var hero = $('#top'), box = $('#yard');
  if (hero && box) (function () {
    var sky = $('#sky'), gcv = $('#grass'), say = $('#say'), grass = new Grass(gcv, 6, 13), E = [], W = 0, H = 0, S = 1, floor = 0, small = false, raf = 0, last = 0, seen = true, talk = null, mow = null, ptr = null, extra = [], SEA = window.bpSeason || null;
    if (SEA) grass.snow = SEA.snow; var dress = function (id, pose, pct, w, h) { return SEA ? SEA.dress(id, pose, pct, w, h) : ''; };
    /* kind: up = stands up, ball = rolls, mow = the mower, sky = hangs in the air.  z: size on screen next to the picture's own size */
    var WHO = {
      rivet: { n: 'Rivet', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 331, w: 286, j: 110 }, duchess: { n: 'Duchess', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 333, w: 196 },
      hoot: { n: 'Hoot', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 338, w: 175 }, banjo: { n: 'Banjo', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 337, w: 178 },
      juniper: { n: 'Juniper', g: 'Holler Drop', u: '/holler-drop/', z: .47, h: 300, w: 157, um: 1, j: 103 },
      wren: { n: 'Wren', g: 'River Road', u: '/river-road/', z: .45, h: 338, w: 186, j: 103 }, biscuit: { n: 'Biscuit', g: 'River Road', u: '/river-road/', z: .42, h: 190, w: 189, j: 100 },
      bramble: { n: 'Bramble', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 346, w: 170, j: 99 },
      dash: { n: 'Dash', g: 'Moonbow Squadron', u: '/moonbow-squadron/', z: .45, h: 338, w: 170, j: 98, f: 'dash-pilot' },
      josie: { n: 'Josie', g: 'Bluegrass 92', u: '/bluegrass-92/', z: .45, h: 338, w: 134, j: 103 }, buck: { n: 'Buck', g: 'Bluegrass 92', u: '/bluegrass-92/', z: .42, h: 240, w: 188, j: 98 }
    };
    var PIECE = { basketball: [132, 130, .44, .7], soccer: [138, 138, .4, .6], baseball: [134, 136, .24, .5], golfball: [130, 130, .17, .5], bowlball: [130, 130, .4, .25], barrel: [185, 164, .44, 0], basket: [196, 169, .42, 0], tool: [185, 137, .42, 0], crate: [208, 166, .42, 0],
      /* seasonal ones live in their own folder */ gift1: [288, 256, .27, 0, 1], gift2: [288, 256, .27, 0, 1], gift3: [288, 256, .27, 0, 1], punkin: [200, 168, .42, .3, 1] };
    var img = function (f, k, t) { return '<img class="' + k + '" style="height:' + (t || 100) + '%" src="' + C + f + '.webp" alt="" draggable="false">'; };
    function el(tag, cls, html) { var e = document.createElement(tag); e.className = cls; e.innerHTML = html; if (tag === 'button') e.type = 'button'; box.appendChild(e); return e; }
    function add(e) { e.x = e.x || 0; e.y = e.y || 0; e.vx = e.vy = e.a = e.va = 0; e.hit = 0; e.dir = e.dir || 1; E.push(e); grip(e); return e; }
    function person(id, fx) { var d = WHO[id], f = d.f || id, b = el('button', 'sp up', img(f + '-idle', 'i') + img(f + '-air', 'j', d.j || 99) + (d.um ? img(id + '-um', 'u', 178) : '') + dress(id, 'i', 100, d.w, d.h) + dress(id, 'j', d.j || 99, d.w, d.h) + (d.um ? dress(id, 'u', 178, d.w, d.h) : '')); b.setAttribute('aria-label', d.n + ' from ' + d.g + '. Press to make them jump.'); return add({ k: 'up', el: b, d: d, fx: fx, m: 3, pic: $$('img', b), pw: d.w * d.z, ph: d.h * d.z }); }
    function piece(id, fx) { var p = PIECE[id], r = p[3] > 0, e = el('div', 'sp ' + (r ? 'ball' : 'up'), img((p[4] ? '../season/' : '') + id, 'i')); e.setAttribute('aria-hidden', 'true'); return add({ k: r ? 'ball' : 'up', el: e, fx: fx, m: r ? (id === 'bowlball' ? 4 : .6) : 1.6, re: p[3], pw: p[0] * p[2], ph: p[1] * p[2], crate: !r }); }

    var stand = SEA && SEA.stand ? el('div', 'stand', '<img src="img/season/' + SEA.stand + '.webp" alt="" draggable="false">') : null;
    /* ---- who's out today? Everybody takes turns: whoever sat out last time comes first, the rest are drawn from a hat.
       The list of who was out is kept in this browser only. Add ?yard=dash,wren to the address to ask for somebody. ---- */
    var mix = function (a) { a = a.slice(); for (var i = a.length; i > 1;) { var j = Math.random() * i-- | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    var SLOT = { wide: [.245, .335, .48, .575, .675, .785, .93], mid: [.27, .365, .5, .62, .77, .92], small: [.46, .63, .8] };
    var room = function (w) { return w < 760 ? 'small' : w < 1100 ? 'mid' : 'wide'; };
    var prior = [], ask = ((location.search.match(/[?&]yard=([\w,]+)/) || [])[1] || '').split(',');
    try { prior = JSON.parse(localStorage.getItem('bp-yard')) || []; } catch (e) { prior = []; } if (!Array.isArray(prior)) prior = [];
    var rider = prior.indexOf('glide-belle') >= 0 ? 'rivet' : 'belle', pool = Object.keys(WHO).filter(function (id) { return id !== rider; });
    var turn = function (id) { return ask.indexOf(id) >= 0 ? 0 : prior.indexOf(id) < 0 ? 1 : 2; };
    var line = mix(pool).sort(function (a, b) { return turn(a) - turn(b); }).slice(0, SLOT.wide.length), seat = {};
    Object.keys(SLOT).forEach(function (k) { var a = mix(line.slice(0, SLOT[k].length)), w = a.indexOf('wren'), b = a.indexOf('biscuit'); if (w >= 0 && b >= 0) { a.splice(b, 1); a.splice(a.indexOf('wren') + (Math.random() < .5 ? 0 : 1), 0, 'biscuit'); } /* Biscuit stays by Wren */ seat[k] = {}; a.forEach(function (id, i) { seat[k][id] = SLOT[k][i]; }); });
    try { localStorage.setItem('bp-yard', JSON.stringify(line.slice(0, SLOT[room(hero.clientWidth)].length).concat('glide-' + rider))); } catch (e) {}
    line.forEach(function (id) { person(id, 0).id = id; });
    var ball = piece(mix(['basketball', 'soccer', 'bowlball'])[0], .39), ball2 = piece(mix(['golfball', 'baseball'])[0], .86);
    mow = add({ k: 'mow', el: el('button', 'sp mow', img('mower', 'i') + dress('mower', 'i', 100, 429, 334)), fx: .09, pw: 215, ph: 167, m: 1e6, d: { n: 'Tater', g: 'Bluegrass Mow-Off', u: '/bluegrass-mow-off/' } });
    mow.el.setAttribute('aria-label', 'Tater on the mower, from Bluegrass Mow-Off. Press to mow the yard.');
    var loon = add({ k: 'sky', el: el('button', 'sp loon', img('balloon', 'i')), pw: 168, ph: 263, d: { n: 'Supply balloon', g: 'Holler Drop', u: '/holler-drop/' } });
    loon.el.setAttribute('aria-label', 'Hot air balloon from Holler Drop. Press to drop something into the yard.');
    var glide = add({ k: 'sky', el: el('button', 'sp glide', '<span class="fly">' + img(rider === 'rivet' ? 'glider-rivet-r' : 'glider-belle', 'i') + dress('belle', 'i', 100, 542, 346) + '</span>'), pw: 228, ph: 146, d: { n: rider === 'rivet' ? 'Rivet' : 'Belle', g: 'Gorge Glide', u: '/gorge-glide/' } });
    glide.el.setAttribute('aria-label', glide.d.n + ' gliding on a bike, from Gorge Glide. Press for a fly-by.');
    /* Dash's plane from Moonbow Squadron: hangs over the sunset, loops when you tap it */
    var plane = add({ k: 'sky', el: el('button', 'sp plane', '<span class="fly"><span class="bow"></span>' + img('plane', 'i') + '</span>'), pw: 140, ph: 97, d: { n: 'Dash’s plane', g: 'Moonbow Squadron', u: '/moonbow-squadron/' } });
    plane.el.setAttribute('aria-label', 'Dash’s plane, from Moonbow Squadron. Press for a loop.');
    /* phones skip the seasonal extras */
    var big = [];
    if (SEA && SEA.put) SEA.put.forEach(function (q) { big.push(piece(q[0], q[1])); });

    function layout(first) {
      var ow = W; W = hero.clientWidth; H = hero.clientHeight; small = W < 760; S = small ? clamp(W / 560, .6, .8) : Math.min(clamp(W / 1240, .74, 1.12), H / 600); floor = H - 22;
      var yard = parseFloat(getComputedStyle(hero).paddingBottom) || 290;
      paintSky(sky, W, H, yard); grass.size(W, 76);
      if (stand) { stand.style.height = Math.round(yard * (small ? .62 : .8) * (SEA.stand === 'tree' ? 1 : SEA.stand === 'lantern' ? .5 : .74)) + 'px'; stand.style.left = (small ? 56 : 39.5) + '%'; stand.style.bottom = (H - floor - 4) + 'px'; }
      E.forEach(function (e) {
        e.off = e.id ? !seat[room(W)][e.id] : small && (big.indexOf(e) >= 0 || e === glide); e.el.hidden = e.off; var s = S * (e === loon && small ? .62 : e === plane && small ? .86 : 1);
        e.w = e.pw * s; e.h = e.ph * s; e.r = e.h / 2; e.el.style.width = e.w + 'px'; e.el.style.height = e.h + 'px';
        if (e === plane) { e.x = W * (small ? .5 : .56); e.y = H - yard * (small ? .8 : yard < 240 ? (W > 1200 ? 1.04 : .9) : .84); return; }
        if (e.k === 'sky') { e.x = e === loon ? W * (small ? .85 : W < 1150 ? .72 : .7) : W * .9; e.y = e === loon ? (small ? H - yard * .74 : H * .34) : H * .3; e.hx = e.x; e.hy = e.y; return; }
        var fx = e.id ? seat[room(W)][e.id] || .5 : small ? e === mow ? .2 : e === ball ? .54 : e === ball2 ? .72 : .68 : e.fx;
        if (first || !ow || room(W) !== room(ow)) { e.x = W * fx; e.y = floor - e.h / 2; } else { e.x = clamp(e.x * W / ow, e.w / 2, W - e.w / 2); e.y = Math.min(e.y, floor - e.h / 2); }
      });
      show(); wake();
    }

    /* circles that stand in for a body, as [across, down, radius] */
    function parts(e) { var h = e.h, w = e.w; return e.k === 'ball' ? [[0, 0, e.r]] : e.k === 'mow' ? [[-w * .25, h * .16, h * .32], [w * .25, h * .16, h * .32], [-w * .08, -h * .22, h * .24]] : e.crate ? [[-w * .22, 0, h * .46], [w * .22, 0, h * .46]] : [[0, -h * .33, h * .16], [0, 0, h * .18], [0, h * .32, h * .17]]; }
    function meet(a, b) {
      if (Math.abs(a.x - b.x) > (a.w + b.w) || Math.abs(a.y - b.y) > (a.h + b.h) * .6) return;
      var A = parts(a), B = parts(b), best = 0, nx = 0, ny = 0, i, j, p, q, dx, dy, d, o, ca = Math.cos(a.a), sa = Math.sin(a.a), cb = Math.cos(b.a), sb = Math.sin(b.a);
      for (i = 0; i < A.length; i++) for (j = 0; j < B.length; j++) { p = A[i]; q = B[j]; dx = b.x + q[0] * cb - q[1] * sb - a.x - p[0] * ca + p[1] * sa; dy = b.y + q[0] * sb + q[1] * cb - a.y - p[0] * sa - p[1] * ca; d = Math.sqrt(dx * dx + dy * dy) || 1; o = p[2] + q[2] - d; if (o > best) { best = o; nx = dx / d; ny = dy / d; } }
      if (!best) return;
      if (a.on && b.on) { nx = b.x < a.x ? -1 : 1; ny = 0; best *= .5; } else if (Math.abs(nx) < .25) { nx = b.x < a.x ? -.25 : .25; }
      var ma = a.drag || a.k === 'mow' ? 1e6 : a.m, mb = b.drag || b.k === 'mow' ? 1e6 : b.m, t = ma + mb, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      a.x -= nx * best * mb / t; a.y -= ny * best * mb / t; b.x += nx * best * ma / t; b.y += ny * best * ma / t;
      if (v < 0) { var bounce = 1 + Math.max(a.re || .2, b.re || .2), J = -bounce * v / (1 / ma + 1 / mb); if (ma < 1e6) { a.vx -= nx * J / ma; a.vy -= ny * J / ma; a.va -= nx * v * .004; } if (mb < 1e6) { b.vx += nx * J / mb; b.vy += ny * J / mb; b.va += nx * v * .004; } }
    }
    function step(dt) {
      var busy = false;
      E.forEach(function (e) {
        if (e.off || e.k === 'sky') return; var hh = e.h / 2, hw = e.k === 'up' ? Math.min(e.w, e.h * .5) / 2 : e.w / 2;
        if (e.hit > 0) e.hit -= dt;
        if (e.k === 'mow') { if (e.go) { busy = true; drive(e, dt); } return; }
        if (e.drag) { busy = true; e.vx = clamp((e.px - e.x) * 16, -2600, 2600); e.vy = clamp((e.py - e.y) * 16, -2600, 2600); e.va += (clamp(e.vx * .0006, -.8, .8) - e.a) * 60 * dt - e.va * 9 * dt; }
        else e.vy += 2300 * dt;
        /* Juniper opens her umbrella on the way down, like the start of a Holler Drop match */
        e.um = !!(e.d && e.d.um && !e.drag && e.vy > 60 && e.y < floor - e.h * 1.5);
        if (e.um) { e.vy = Math.min(e.vy, 190 * S + 40); e.vx *= 1 - 1.5 * dt; e.va += (-e.a * 60 - e.va * 12) * dt; }
        e.x += e.vx * dt; e.y += e.vy * dt; e.a += e.va * dt; e.on = false;
        if (e.x < hw) { e.x = hw; e.vx = Math.abs(e.vx) * .5; } if (e.x > W - hw) { e.x = W - hw; e.vx = -Math.abs(e.vx) * .5; }
        if (e.y > floor - hh) {
          e.y = floor - hh; e.on = true; if (e.vy > 300) { grass.push(e.x, e.w, 26, true); }
          e.vy = e.vy > 140 && !e.drag ? -e.vy * (e.k === 'ball' ? e.re : .22) : 0;
          if (e.k === 'ball') { e.vx *= 1 - .8 * dt; e.va = e.vx / e.r; if (Math.abs(e.vx) < 6) e.vx = 0; }
          else if (!e.drag) { e.vx *= 1 - Math.min(1, 8 * dt); if (Math.abs(e.vx) < 4) e.vx = 0; }
        }
        if (e.k === 'up' && !e.drag) { e.a = Math.atan2(Math.sin(e.a), Math.cos(e.a)); if (e.on || e.y > floor - hh - 12) e.va += (-e.a * 260 - e.va * 20) * dt; if (Math.abs(e.a) > .01 || Math.abs(e.va) > .05) busy = true; else if (e.on) e.a = e.va = 0; }
        if (!e.on || Math.abs(e.vx) > 5 || e.vy) busy = true;
        if (e.on && Math.abs(e.vx) > 30) grass.push(e.x, e.w * .6, clamp(e.vx * .02, -9, 9));
      });
      for (var i = 0; i < E.length; i++) for (var j = i + 1; j < E.length; j++) { var a = E[i], b = E[j]; if (a.off || b.off || a.k === 'sky' || b.k === 'sky' || (a.go || b.go)) continue; meet(a, b); }
      return busy;
    }
    function drive(e, dt) {
      e.t += dt; var v = Math.min(1, e.t * 2.4) * 560 * Math.max(.75, S); e.x += e.dir * v * dt;
      grass.cut(e.x - e.w * .3, e.x + e.w * .3, e.dir); grass.push(e.x + e.dir * e.w * .5, e.w * .4, e.dir * 5);
      E.forEach(function (q) { if (q === e || q.off || q.k === 'sky' || q.drag || q.hit > 0) return; if (Math.abs(q.x - e.x - e.dir * e.w * .2) < e.w * .34 && q.y > floor - e.h * 1.1) { q.hit = .7; q.vy = -(760 + Math.random() * 420) * Math.sqrt(S); q.vx = e.dir * (90 + Math.random() * 330); q.va = e.dir * (4 + Math.random() * 7); q.on = false; } });
      if (e.dir > 0 ? e.x >= e.to : e.x <= e.to) { e.x = e.to; e.go = false; e.dir *= -1; }
    }
    function show() {
      E.forEach(function (e) {
        if (e.off) return; var bob = e.go ? Math.sin(e.t * 46) * 1.4 : 0;
        e.el.style.transform = 'translate(' + (e.x - e.w / 2).toFixed(1) + 'px,' + (e.y - e.h / 2 + bob).toFixed(1) + 'px) rotate(' + e.a.toFixed(3) + 'rad)' + (e.k === 'mow' && e.dir < 0 ? ' scaleX(-1)' : '');
        if (e.k === 'up' && e.d) { var c = e.um ? 'sp up um' : e.drag || !e.on && e.y < floor - e.h / 2 - 8 ? 'sp up air' : 'sp up'; if (e.el.className !== c) e.el.className = c; }
      });
      if (talk) { var t = talk, w = say.offsetWidth, top = t.y - t.h / 2 - say.offsetHeight - 14; if (t.um) top -= t.h * .7; say.style.transform = 'translate(' + clamp(t.x - w / 2, 8, W - w - 8).toFixed(1) + 'px,' + Math.max(8, top).toFixed(1) + 'px)'; say.style.setProperty('--tip', clamp(t.x - clamp(t.x - w / 2, 8, W - w - 8), 18, w - 18) + 'px'); }
    }
    function frame(t) {
      raf = 0; if (!seen) return; var dt = Math.min(.04, (t - last) / 1000 || .016); last = t;
      var a = step(dt / 2); a = step(dt / 2) || a; var b = grass.step(dt); grass.draw(); show(); if (a || b) wake();
    }
    function wake() { if (!raf && seen) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(frame); } }

    /* ---- who did you tap? ---- */
    function speak(e) { if (!e.d) return hush(); talk = e; $('b', say).textContent = e.d.n; var a = $('a', say); a.href = e.d.u; a.textContent = 'Play ' + e.d.g; say.hidden = false; show(); clearTimeout(speak.t); speak.t = setTimeout(hush, 6000); }
    function hush() { if (say.matches(':hover') || say.contains(document.activeElement)) { speak.t = setTimeout(hush, 2500); return; } talk = null; say.hidden = true; }
    function poke(e) {
      if (e === mow) { if (e.go) return; e.go = true; e.t = 0; e.to = e.dir > 0 ? W - e.w * .55 : e.w * .55; hush(); }
      else if (e === loon) { drop(); speak(e); }
      else if (e === glide) { flyby(); speak(e); }
      else if (e === plane) { loop(); speak(e); }
      else if (e.on) { e.vy = -(e.k === 'ball' ? 900 : 820) * Math.sqrt(S); e.vx = (Math.random() - .5) * 160; e.va = e.k === 'ball' ? 0 : (Math.random() < .25 ? 13 : 0); e.on = false; speak(e); }
      else speak(e);
      wake();
    }
    /* the balloon drops supplies; only the last five stay in the yard */
    var DROP = SEA && SEA.drop || ['crate', 'bowlball', 'basket', 'baseball', 'tool', 'crate', 'soccer'], dn = 0;
    function drop() { var id = DROP[dn++ % DROP.length], e = piece(id, 0); e.w = e.pw * S; e.h = e.ph * S; e.r = e.h / 2; e.el.style.width = e.w + 'px'; e.el.style.height = e.h + 'px'; e.x = loon.x; e.y = loon.y + loon.h * .5; e.vx = (Math.random() - .5) * 260 - (small ? 60 : 0); e.va = 2; extra.push(e); if (extra.length > 5) { var o = extra.shift(); E.splice(E.indexOf(o), 1); o.el.remove(); } wake(); }
    function flyby() { if (glide.fly || calm || !glide.el.animate) return; var i = glide.el.firstChild, out = W - glide.x + glide.w; glide.fly = true;
      i.animate([{ transform: 'none' }, { transform: 'translate(' + out * .3 + 'px,-14px) rotate(-7deg)', offset: .3 }, { transform: 'translate(' + out + 'px,-70px) rotate(-12deg)' }], { duration: 900, easing: 'ease-in' }).onfinish = function () {
        i.animate([{ transform: 'translate(' + (-glide.x - glide.w) + 'px,-50px) rotate(8deg)' }, { transform: 'translate(' + (-glide.x * .4) + 'px,46px) rotate(-4deg)', offset: .6 }, { transform: 'none' }], { duration: 2300, easing: 'ease-out' }).onfinish = function () { glide.fly = false; }; }; }

    /* out the right side, back in from the left, once around, and home. The picture's nose already points up 14 degrees */
    function loop() { if (plane.fly || calm || !plane.el.animate) return; var i = plane.el.firstChild, out = W - plane.x + plane.w * 2, R = Math.min(110, H * .16), x0 = -plane.x - plane.w * 2, cx = -plane.x * (small ? .2 : .45), y0 = 10, P = [[x0, y0, 0], [cx, y0, 0]], k, a, len = [0], t = 0;
      for (k = 1; k <= 18; k++) { a = k / 18 * Math.PI * 2; P.push([cx + Math.sin(a) * R, y0 - R + Math.cos(a) * R, -k * 20]); }
      P.push([cx * .4, y0 + 4, -360], [0, 0, -374]);
      for (k = 1; k < P.length; k++) { t += Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); len.push(t); }
      plane.fly = true; plane.el.classList.add('go');
      i.animate([{ transform: 'none' }, { transform: 'translate(' + out + 'px,-90px) rotate(-6deg)' }], { duration: 800, easing: 'ease-in', fill: 'forwards' }).onfinish = function () {
        i.animate(P.map(function (p, n) { return { transform: 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px) rotate(' + (p[2] + 14) + 'deg)', offset: len[n] / t }; }), { duration: clamp(t * 1.5, 1500, 2800), easing: 'cubic-bezier(.3,.5,.5,1)' }).onfinish = function () { i.getAnimations().forEach(function (q) { q.cancel(); }); plane.el.classList.remove('go'); plane.fly = false; }; }; }

    /* ---- grab, drag and throw ---- */
    function grip(e) {
      var b = e.el, sx, sy, moved;
      b.addEventListener('pointerdown', function (v) { if (v.button) return; var r = hero.getBoundingClientRect(); sx = v.clientX; sy = v.clientY; moved = false; e.tap = true;
        if (e.k === 'mow' || e.k === 'sky') return; v.preventDefault(); b.setPointerCapture(v.pointerId); e.ox = e.x - (v.clientX - r.left); e.oy = e.y - (v.clientY - r.top); e.px = e.x; e.py = e.y; });
      b.addEventListener('pointermove', function (v) { if (!e.tap || e.k === 'mow' || e.k === 'sky') return; if (!moved && Math.hypot(v.clientX - sx, v.clientY - sy) < 7) return;
        if (!moved) { moved = true; e.drag = true; b.classList.add('held'); hush(); } var r = hero.getBoundingClientRect(); e.px = clamp(v.clientX - r.left + e.ox, e.w / 2, W - e.w / 2); e.py = clamp(v.clientY - r.top + e.oy, e.h * .3, floor - e.h / 2); wake(); });
      var up = function (v) { if (!e.tap) return; e.tap = false; b.classList.remove('held'); if (moved) { e.drag = false; e.vx = clamp(e.vx, -1500, 1500); e.vy = clamp(e.vy, -1500, 1500); e.va = clamp(e.vx * .007, -11, 11); e.stop = performance.now(); wake(); } else if (v.type === 'pointerup' && e.k !== 'mow' && e.k !== 'sky') { e.stop = performance.now(); poke(e); } };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
      /* keyboard, screen readers, and the ones that can't be dragged */
      b.addEventListener('click', function () { if (performance.now() - (e.stop || -1e4) < 400) return; poke(e); });
    }
    hero.addEventListener('pointermove', function (v) { var r = hero.getBoundingClientRect(), x = v.clientX - r.left, y = v.clientY - r.top; if (y > H - 110 && ptr !== null && v.pointerType === 'mouse') { var d = clamp((x - ptr) * .35, -12, 12); if (Math.abs(d) > .3) { grass.push(x, 46, d); wake(); } } ptr = x; });

    new IntersectionObserver(function (a) { seen = a[a.length - 1].isIntersecting; if (seen) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } }).observe(hero);
    var rz; new ResizeObserver(function () { if (hero.clientWidth === W && Math.abs(hero.clientHeight - H) < 2) return; clearTimeout(rz); rz = setTimeout(layout, 60); }).observe(hero);
    layout(true);
    /* one entrance: everybody drops in. Skipped for people who ask for less motion or land further down the page */
    if (!calm && !location.hash && scrollY < 200) { var n = 0; E.forEach(function (e) { if (e.off || e.k === 'sky' || e.k === 'mow') return; e.y = -e.h - 60 - n++ * 150 * (n % 2 ? 1 : .6); e.va = (Math.random() - .5) * 3; }); show(); }
    box.classList.add('on'); wake();
    window.__yard = { E: E, mow: mow, line: line, rider: rider };
  })();

  /* ================= PIECES FURTHER DOWN THE PAGE ================= */
  var hop = function (b) { if (!b.animate) return; b.classList.add('air'); b.animate(calm ? [{ opacity: 1 }, { opacity: 1 }] : [{ transform: 'none' }, { transform: 'translateY(-46px)', offset: .45, easing: 'ease-in' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' }).onfinish = function () { b.classList.remove('air'); }; };
  $$('.hop').forEach(function (b) { b.addEventListener('click', function () { hop(b); }); });

  /* bowling: roll the ball, knock the pins over, set them back up */
  var lane = $('#lane');
  if (lane) lane.addEventListener('click', function () {
    if (lane.busy || !lane.animate) return; lane.busy = true; var ball = $('.bb', lane), pins = $$('.pn', lane), far = lane.clientWidth - ball.offsetWidth - 34, out = $('output', lane), T = calm ? 1 : 620;
    ball.animate([{ transform: 'none' }, { transform: 'translateX(' + far + 'px) rotate(' + far * 1.6 + 'deg)' }], { duration: T, easing: 'cubic-bezier(.4,0,.9,.8)', fill: 'forwards' });
    var left = Math.random() < .55 ? -1 : Math.random() * pins.length | 0;
    pins.forEach(function (p, i) { if (i === left) return; var a = 70 + Math.random() * 45; p.animate([{ transform: 'none' }, { transform: 'translate(' + (14 + Math.random() * 26) + 'px,' + (-10 - Math.random() * 26) + 'px) rotate(' + a * .7 + 'deg)', offset: .45 }, { transform: 'translate(' + (18 + Math.random() * 22) + 'px,0) rotate(' + (85 + Math.random() * 12) + 'deg)' }], { duration: calm ? 1 : 520, delay: T * (.66 + .05 * (p.dataset.x || 0)), easing: 'ease-out', fill: 'forwards' }); });
    setTimeout(function () { out.textContent = left < 0 ? 'Strike!' : 'So close!'; }, T + 180);
    setTimeout(function () { out.textContent = ''; [ball].concat(pins).forEach(function (n) { n.getAnimations().forEach(function (a) { a.cancel(); }); if (!calm) n.animate([{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); }); lane.busy = false; }, T + 2100);
  });

  /* Metro Blocks street: tap a car and it drives off one end and comes back in the other */
  var street = $('#street');
  if (street) {
    /* the whole lane moves together, so nobody drives through anybody */
    var laneOf = { l: { t: 0, s: 0 }, r: { t: 0, s: 0 } }, crun = 0, cl = 0, DUR = 2.6;
    var roll = function (t) { var dt = Math.min(.05, (t - cl) / 1000 || .016), live = false; cl = t;
      ['l', 'r'].forEach(function (k) { var q = laneOf[k]; if (!q.go) return; q.t += dt; var u = Math.min(1, q.t / DUR), w = street.clientWidth, D = w + 170, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; if (u >= 1) { q.go = false; e = 0; } else live = true;
        $$('button.' + k, street).forEach(function (c) { var x = c.offsetLeft, n = x + (k === 'l' ? -1 : 1) * e * D; if (k === 'l' && n < -120) n += D; if (k === 'r' && n > w + 50) n -= D; c.style.transform = e ? 'translateX(' + (n - x).toFixed(1) + 'px)' : ''; c.classList.toggle('go', q.go); }); });
      crun = live ? requestAnimationFrame(roll) : 0; };
    var go = function (k) { var q = laneOf[k]; if (q.go || calm) return; q.go = true; q.t = 0; if (!crun) { cl = performance.now(); crun = requestAnimationFrame(roll); } };
    $$('button', street).forEach(function (c) { c.addEventListener('click', function () { go(c.dataset.d); }); });
    var io = new IntersectionObserver(function (a) { if (a[0].isIntersecting) { io.disconnect(); go('r'); setTimeout(function () { go('l'); }, 350); } }, { threshold: .6 }); io.observe(street);
  }

  /* footer: the porch. Mae rocks when you tap her */
  var porch = $('#porch');
  if (porch) {
    var pg = new Grass($('canvas', porch), 4, 10), fit = function () { pg.size(porch.clientWidth, 56); }, on = 0, pl = 0, tick = function (t) { var dt = Math.min(.04, (t - pl) / 1000 || .016); pl = t; on = pg.step(dt) ? requestAnimationFrame(tick) : 0; pg.draw(); }, stir = function () { if (!on) { pl = performance.now(); on = requestAnimationFrame(tick); } }, lx = null;
    fit(); new ResizeObserver(fit).observe(porch);
    porch.addEventListener('pointermove', function (v) { var x = v.clientX - porch.getBoundingClientRect().left; if (lx !== null && v.pointerType === 'mouse') { pg.push(x, 46, clamp((x - lx) * .35, -12, 12)); stir(); } lx = x; });
    $('button', porch).addEventListener('click', function () { var i = $('img', this); if (calm || !i.animate || i.getAnimations().length) return; i.animate([0, -9, 8, -7, 6, -4, 3, 0].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 3000, easing: 'ease-in-out' }); pg.push(this.offsetLeft + this.offsetWidth / 2, 90, 10, true); stir(); });
  }
})();

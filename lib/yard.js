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
  /* top bands, then the bands near the ground, for each time of day, clear and gray */
  var SKY = {
    dusk: [['#0f2138', '#132c47', '#183955', '#1f4963'], ['#2d6076', '#5f7f80', '#a08d6c', '#d99b55', '#f3bd58', '#ffd97a']], duskg: [['#1c2a3c', '#223247', '#293b51', '#31455c'], ['#3e5268', '#4f6071', '#667078', '#80807d', '#9a8f7f', '#b39d80']],
    day: [['#17507f', '#1b598c', '#206399', '#266da4'], ['#3a86bd', '#5a9fcf', '#7db7dd', '#9dcbe7', '#bcdcee', '#d6eaf3']], dayg: [['#2f4256', '#364a5f', '#3e5369', '#465c72'], ['#536a80', '#62798e', '#71879b', '#8094a7', '#8fa2b3', '#9fb0be']],
    night: [['#080f20', '#0b1529', '#0e1c34', '#122440'], ['#162c4b', '#1a3455', '#1f3c5f', '#254568', '#2b4e71', '#325779']], nightg: [['#0a111e', '#0e1726', '#121d2f', '#162438'], ['#1b2b41', '#20324a', '#263952', '#2c405a', '#334862', '#3a506a']]
  };
  var blend = function (a, b, t) { var f = function (c, i) { return parseInt(c.substr(i, 2), 16); }; return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(f(a, i) + (f(b, i) - f(a, i)) * t).toString(16)).slice(-2); }).join(''); };
  function paintSky(cv, w, h, yard, wx) {
    var gray = !!wx && /cloud|rain|storm|snow|fog/.test(wx.k), ph = wx ? wx.phase : 'dusk', pal = SKY[ph + (gray ? 'g' : '')], snowy = !!wx && wx.k === 'snow';
    var shade = function (c, near) { if (!wx) return c; if (snowy) c = blend(c, '#eef4fa', .45 + near * .4); if (gray) c = blend(c, '#5a6b78', .22); if (ph === 'night') c = blend(c, '#0a1428', .58); else if (ph === 'day' && !gray) c = blend(c, '#8fd06a', .14); return c; };
    var W = cv.width = Math.ceil(w / PX), H = cv.height = Math.ceil(h / PX), g = cv.getContext('2d'), hz = Math.round(H - yard * .36 / PX), span = Math.round(yard * .62 / PX), x, y, i;
    var dark = pal[0], warm = pal[1]; if (wx && wx.k === 'storm') { var dim = function (c) { return blend(c, '#0c1420', .34); }; dark = dark.map(dim); warm = warm.map(dim); }
    var top = hz - span, at = [], band = function (cs, a, b) { cs.forEach(function (c, k) { at.push([Math.round(a + (b - a) * k / cs.length), c]); }); };
    band(dark, 0, top); band(warm, top, hz + 4);
    at.forEach(function (b, k) { var e = k + 1 < at.length ? at[k + 1][0] : H; g.fillStyle = b[1]; g.fillRect(0, b[0], W, e - b[0]);
      /* checkered rows soften each step the way old games did */
      if (k) for (x = 0; x < W; x++) { if (x % 2) g.fillRect(x, b[0] - 1, 1, 1); if (x % 4 === 0) g.fillRect(x, b[0] - 2, 1, 1); } });
    seed = 5; /* stars stay clear of the words */
    var many = ph === 'day' || gray ? 0 : ph === 'night' ? W / 1.8 : W / 5; for (i = 0; i < many; i++) { x = rnd() * W | 0; y = rnd() * top * .8 | 0; g.fillStyle = rnd() < .3 ? '#ffe9a8' : '#8fb3c9'; if (w >= 760 && x > W * .63 || y < 5 || ph === 'night' && y > top * .96) g.fillRect(x, y, 1, 1); }
    /* sun */
    var sx = Math.round(W * .62), sy = hz - Math.round(span * .1), R = Math.round(span * .34);
    if (ph === 'night') { /* a crescent moon where the sun goes down */
      R = Math.round(R * .62); sy = hz - Math.round(span * .5); if (!gray) for (y = -R; y <= R; y++) for (x = -R; x <= R; x++) { if (x * x + y * y <= R * R && (x - R * .5) * (x - R * .5) + (y + R * .22) * (y + R * .22) > R * R * .8) { g.fillStyle = y < 0 ? '#fff8dc' : '#f2e6b8'; g.fillRect(sx + x, sy + y, 1, 1); } }
    } else if (!gray || ph === 'dusk' && wx.k === 'cloud') { if (ph === 'day') { R = Math.round(R * .62); sy = hz - Math.round(span * .48); }
    for (y = -R; y <= R; y++) { var q = Math.round(Math.sqrt(R * R - y * y)); if (ph === 'dusk' && y > R * .15 && y % 4 === 0) continue; g.fillStyle = y < -R * .2 ? '#fff0b8' : '#ffe08a'; g.fillRect(sx - q, sy + y, q * 2, 1); } }
    /* clouds stay under the words, or off to the side of them */
    if (wx && /part|cloud|rain|storm|snow/.test(wx.k)) { seed = 23; var cc = ph === 'night' ? ['#33475f', '#26374c'] : wx.k === 'part' ? ph === 'day' ? ['#ffffff', '#c9dfee'] : ['#f7dcb8', '#c79a78'] : wx.k === 'storm' ? ['#4a5868', '#38434f'] : ['#b4c2ce', '#8c9dac'];
      for (i = 0; i < (wx.k === 'part' ? 4 : 9); i++) { var cw = 14 + rnd() * 16 | 0, side = w >= 760 && i % 3 === 0, cx = side ? W * (.66 + rnd() * .34) | 0 : rnd() * W | 0, cy = side ? top * (.25 + rnd() * .6) | 0 : top + span * (.04 + rnd() * .34) | 0;
        var puff = [[.2, .16], [.45, .27], [.74, .19]].map(function (p) { return [p[0] * cw, p[1] * cw * (.85 + rnd() * .3)]; });
        for (var c = 0; c < cw; c++) { var up = 1; puff.forEach(function (p) { var v = p[1] * p[1] - (c - p[0]) * (c - p[0]); if (v > 0) up = Math.max(up, Math.round(Math.sqrt(v))); }); if (c < 2 || c > cw - 3) up = 1; g.fillStyle = cc[0]; g.fillRect(cx - (cw >> 1) + c, cy - up, 1, up); g.fillStyle = cc[1]; g.fillRect(cx - (cw >> 1) + c, cy - 1 - (up > 3 && c % 2 ? 1 : 0), 1, 2); } } }
    /* hills, farthest first */
    var hill = function (c, base, a, f, p, edge) { for (x = 0; x < W; x++) { var t = Math.round(base - (Math.sin(x * f + p) * .6 + Math.sin(x * f * 2.3 + p * 2) * .4) * a); g.fillStyle = c; g.fillRect(x, t, 1, H - t); if (edge) { g.fillStyle = edge; g.fillRect(x, t, 1, 1); } } };
    var u = yard / PX;
    hill(shade('#3c6a86', .1), hz - u * .02, u * .07, .021, 1.3);
    /* the Capitol dome, far off */
    var dx = Math.round(W * (w < 760 ? .26 : .3)), dy = Math.round(hz - u * .05); g.fillStyle = shade('#2b5069', 0);
    [[-26, 1, 52, 14], [-9, -2, 18, 3], [-7, -8, 14, 6], [-8, -9, 16, 1], [-7, -11, 14, 2], [-6, -13, 12, 2], [-5, -14, 10, 1], [-3, -15, 6, 1], [-1, -19, 3, 4], [0, -21, 1, 2]].forEach(function (r) { g.fillRect(dx + r[0], dy + r[1], r[2], r[3]); });
    g.fillStyle = ph === 'night' || wx && wx.k === 'storm' ? '#ffd97a' : shade('#3c6a86', .1); for (x = -24; x < 25; x += 4) g.fillRect(dx + x, dy + 4, 1, 5); for (x = -5; x < 6; x += 3) g.fillRect(dx + x, dy - 7, 1, 4);
    hill(shade('#2d6a62', .4), hz + u * .06, u * .05, .034, 4.1, shade('#3b7d6c', .6));
    hill(shade('#27704a', .7), hz + u * .13, u * .035, .027, .6, shade('#37874f', .9));
    /* horse farm fence */
    var fy = Math.round(hz + u * .16); g.fillStyle = ph === 'night' ? '#8fa0b4' : snowy ? '#8a7a68' : '#e9efe6'; for (x = 2; x < W; x += 12) g.fillRect(x, fy - 1, 1, 9); g.fillRect(0, fy + 1, W, 1); g.fillRect(0, fy + 4, W, 1);
    g.fillStyle = shade('#1f6238', 1); g.fillRect(0, fy + 8, W, H); g.fillStyle = shade('#287344', 1); for (i = 0; i < W * .7; i++) g.fillRect(rnd() * W | 0, fy + 9 + rnd() * (H - fy - 9) | 0, 2, 1);
  }

  /* ================= THE YARD ================= */
  var hero = $('#top'), box = $('#yard');
  if (hero && box) (function () {
    var sky = $('#sky'), gcv = $('#grass'), say = $('#say'), grass = new Grass(gcv, 6, 13), E = [], W = 0, H = 0, S = 1, floor = 0, small = false, raf = 0, last = 0, seen = true, talk = null, mow = null, ptr = null, extra = [], SEA = window.bpSeason || null, WX = null;
    if (SEA) grass.snow = SEA.snow; var dress = function (id, pose, pct, w, h) { return SEA ? SEA.dress(id, pose, pct, w, h) : ''; };
    /* kind: up = stands up, ball = rolls, mow = the mower, sky = hangs in the air.  z: size on screen next to the picture's own size */
    var WHO = {
      rivet: { n: 'Rivet', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 331, w: 286, j: 110 }, duchess: { n: 'Duchess', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 333, w: 196 },
      hoot: { n: 'Hoot', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 338, w: 175 }, banjo: { n: 'Banjo', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 337, w: 178 },
      juniper: { n: 'Juniper', g: 'Holler Drop', u: '/holler-drop/', z: .47, h: 300, w: 157, um: 1, j: 103 },
      wren: { n: 'Wren', g: 'River Road', u: '/river-road/', z: .45, h: 338, w: 186, j: 103 }, biscuit: { pet: 1, n: 'Biscuit', g: 'River Road', u: '/river-road/', z: .42, h: 190, w: 189, j: 100 },
      bramble: { n: 'Bramble', g: 'Bluegrass Brawl', u: '/bluegrass-brawl/', z: .45, h: 346, w: 170, j: 99 },
      dash: { n: 'Dash', g: 'Moonbow Squadron', u: '/moonbow-squadron/', z: .45, h: 338, w: 170, j: 98, f: 'dash-pilot' },
      josie: { n: 'Josie', g: 'Bluegrass 92', u: '/bluegrass-92/', z: .45, h: 338, w: 134, j: 103 },
      wayfinder: { n: 'The Wayfinder', g: 'Lumen Blades', u: '/lumen-blades/', z: .45, h: 338, w: 287, j: 127 }, pip: { pet: 1, n: 'Pip', g: 'Lumen Blades', u: '/lumen-blades/', z: .42, h: 170, w: 231, j: 102 }, buck: { pet: 1, n: 'Buck', g: 'Bluegrass 92', u: '/bluegrass-92/', z: .42, h: 240, w: 188, j: 98 }
    };
    var PIECE = { basketball: [132, 130, .44, .7], soccer: [138, 138, .4, .6], baseball: [134, 136, .24, .5], golfball: [130, 130, .17, .5], bowlball: [130, 130, .4, .25], barrel: [185, 164, .44, 0], basket: [196, 169, .42, 0], tool: [185, 137, .42, 0], crate: [208, 166, .42, 0],
      /* seasonal ones live in their own folder */ gift1: [288, 256, .27, 0, 1], gift2: [288, 256, .27, 0, 1], gift3: [288, 256, .27, 0, 1], punkin: [200, 168, .42, .3, 1], snowball: [132, 132, .34, .18] };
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
    Object.keys(SLOT).forEach(function (k) { var a = mix(line.slice(0, SLOT[k].length)), w = a.indexOf('wren'), b = a.indexOf('biscuit'); if (w >= 0 && b >= 0) { a.splice(b, 1); a.splice(a.indexOf('wren') + (Math.random() < .5 ? 0 : 1), 0, 'biscuit'); } /* Biscuit stays by Wren */
      if (a.indexOf('wayfinder') >= 0 && a.indexOf('pip') >= 0) { a.splice(a.indexOf('pip'), 1); a.splice(a.indexOf('wayfinder') + (Math.random() < .5 ? 0 : 1), 0, 'pip'); } /* and Pip hovers by the Wayfinder */ seat[k] = {}; a.forEach(function (id, i) { seat[k][id] = SLOT[k][i]; }); });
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
    /* the Wayfinder's skiff from Lumen Blades: hovers over the crowd, jumps to light speed when you tap it */
    var skiff = add({ k: 'sky', el: el('button', 'sp skiff', '<span class="fly"><span class="trail"></span>' + img('skiff', 'i') + '</span>'), pw: 150, ph: 55, d: { n: 'The Wayfinder’s skiff', g: 'Lumen Blades', u: '/lumen-blades/' } });
    skiff.el.setAttribute('aria-label', 'The Wayfinder’s skiff, from Lumen Blades. Press to jump to light speed.');
    /* phones skip the seasonal extras */
    var big = [];
    if (SEA && SEA.put) SEA.put.forEach(function (q) { big.push(piece(q[0], q[1])); });

    function layout(first) {
      var ow = W; W = hero.clientWidth; H = hero.clientHeight; small = W < 760; S = small ? clamp(W / 560, .6, .8) : Math.min(clamp(W / 1240, .74, 1.12), H / 600); floor = H - 22;
      var yard = parseFloat(getComputedStyle(hero).paddingBottom) || 290;
      paintSky(sky, W, H, yard, WX); grass.size(W, 76); fxSize(yard);
      if (stand) { stand.style.height = Math.round(yard * (small ? .62 : .8) * (SEA.stand === 'tree' ? 1 : SEA.stand === 'lantern' ? .5 : .74)) + 'px'; stand.style.left = (small ? 56 : 39.5) + '%'; stand.style.bottom = (H - floor - 4) + 'px'; }
      E.forEach(function (e) {
        e.off = e.id ? !seat[room(W)][e.id] : small && (big.indexOf(e) >= 0 || e === glide); e.el.hidden = e.off; var s = S * (e === loon && small ? .62 : e === plane && small ? .86 : 1);
        e.w = e.pw * s; e.h = e.ph * s; e.r = e.h / 2; e.el.style.width = e.w + 'px'; e.el.style.height = e.h + 'px';
        if (e === skiff) { e.off = e.el.hidden = small; e.x = W * (W < 1100 ? .24 : .21); e.y = H - yard * (yard < 240 ? 1 : .9); return; }
        if (e === plane) { e.x = W * (small ? .5 : .56); e.y = H - yard * (small ? .8 : yard < 240 ? (W > 1200 ? 1.04 : .9) : .84); return; }
        if (e.k === 'sky') { e.x = e === loon ? W * (small ? .85 : W < 1150 ? .72 : .7) : W * .9; e.y = e === loon ? (small ? H - yard * .74 : H * .34) : H * .3; e.hx = e.x; e.hy = e.y; return; }
        var fx = e.id ? seat[room(W)][e.id] || .5 : small ? e === mow ? .2 : e === ball ? .54 : e === ball2 ? .72 : .68 : e.fx;
        if (first || !ow || room(W) !== room(ow)) { e.x = W * fx; e.y = floor - e.h / 2; } else { e.x = clamp(e.x * W / ow, e.w / 2, W - e.w / 2); e.y = e === mow ? floor - e.h / 2 : Math.min(e.y, floor - e.h / 2); }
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
      if (talk) { var t = talk, w = say.offsetWidth, top = t.y - t.h / 2 - say.offsetHeight - 14; if (t.um) top -= t.h * .7; else if (wet && t.umb && t.on) top -= t.h * .32; say.style.transform = 'translate(' + clamp(t.x - w / 2, 8, W - w - 8).toFixed(1) + 'px,' + Math.max(8, top).toFixed(1) + 'px)'; say.style.setProperty('--tip', clamp(t.x - clamp(t.x - w / 2, 8, W - w - 8), 18, w - 18) + 'px'); }
    }
    function frame(t) {
      raf = 0; if (!seen) return; var dt = Math.min(.04, (t - last) / 1000 || .016); last = t;
      var a = step(dt / 2); a = step(dt / 2) || a; var b = grass.step(dt); grass.draw(); show(); if (a || b) wake();
    }
    function wake() { if (!raf && seen) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(frame); } }

    /* ---- who did you tap? ---- */
    function speak(e) { if (!e.d) return hush(); talk = e; $('b', say).textContent = e.d.n; var a = $('a', say); a.href = e.d.u; a.textContent = 'Play ' + e.d.g; say.hidden = false; show(); clearTimeout(speak.t); speak.t = setTimeout(hush, 6000); }
    function hush(now) { if (now !== true && (say.matches(':hover') || say.contains(document.activeElement))) { speak.t = setTimeout(hush, 2500); return; } talk = null; say.hidden = true; }
    function poke(e) {
      if (e === mow) { if (e.go) return; e.go = true; e.t = 0; e.to = e.dir > 0 ? W - e.w * .55 : e.w * .55; hush(); }
      else if (e === loon) { drop(); speak(e); }
      else if (e === glide) { flyby(); speak(e); }
      else if (e === plane) { loop(); speak(e); }
      else if (e === skiff) { warp(); speak(e); }
      else if (e.on) { e.vy = -(e.k === 'ball' ? 900 : 820) * Math.sqrt(S); e.vx = (Math.random() - .5) * 160; e.va = e.k === 'ball' ? 0 : (Math.random() < .25 ? 13 : 0); e.on = false; speak(e); }
      else speak(e);
      wake();
    }
    /* the balloon drops supplies; only the last five stay in the yard */
    var SNOWY = ['snowball', 'snowball', 'snowball', 'snowball'], DROP = SEA && SEA.drop || ['crate', 'bowlball', 'basket', 'baseball', 'tool', 'crate', 'soccer'], dn = 0;
    function drop() { var D = WX && WX.k === 'snow' ? SNOWY : DROP, id = D[dn++ % D.length], e = piece(id, 0); e.w = e.pw * S; e.h = e.ph * S; e.r = e.h / 2; e.el.style.width = e.w + 'px'; e.el.style.height = e.h + 'px'; e.x = loon.x; e.y = loon.y + loon.h * .5; e.vx = (Math.random() - .5) * 260 - (small ? 60 : 0); e.va = 2; extra.push(e); if (extra.length > 5) { var o = extra.shift(); E.splice(E.indexOf(o), 1); o.el.remove(); } wake(); }
    function warp() { if (skiff.fly || calm || !skiff.el.animate) return; var i = skiff.el.firstChild, out = W - skiff.x + skiff.w * 2; skiff.fly = true; skiff.el.classList.add('go');
      i.animate([{ transform: 'none' }, { transform: 'translate(-14px,3px)', offset: .3 }, { transform: 'translate(' + out + 'px,-30px)' }], { duration: 700, easing: 'cubic-bezier(.5,0,.9,.4)' }).onfinish = function () {
        i.animate([{ transform: 'translate(' + (-skiff.x - skiff.w * 2) + 'px,-60px)' }, { transform: 'translate(12px,4px)', offset: .8 }, { transform: 'none' }], { duration: 1600, easing: 'ease-out' }).onfinish = function () { skiff.el.classList.remove('go'); skiff.fly = false; }; }; }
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

    /* ================= THE WEATHER, when somebody has asked for it (lib/weather.js) ================= */
    var fx = document.createElement('canvas'), fg = fx.getContext('2d'), FW = 0, FH = 0, FY = 0, wet = false, bits = [], bugs = [], fxOn = 0, fl = 0, gust = 0, blow = 0, bolt = null, next = 0, pud = [];
    fx.className = 'wxfx'; fx.setAttribute('aria-hidden', 'true'); hero.insertBefore(fx, say); fx.hidden = true;
    function fxSize(yard) { FW = fx.width = Math.ceil(W / PX); FH = fx.height = Math.ceil(H / PX); FY = Math.round((H - yard) / PX); pud = []; seed = 31; for (var i = 0; i < W / 190; i++) pud.push([(i + .2 + rnd() * .6) * 190 / PX | 0, 7 + rnd() * 9 | 0]); bugs = []; for (i = 0; i < (small ? 7 : 15); i++) bugs.push([rnd() * FW, FY + (FH - FY) * (.25 + rnd() * .6), rnd() * 6, .4 + rnd()]); if (WX) fxDraw(0, 0); }
    /* everybody but the animals gets an umbrella, held in the hand that isn't busy */
    function umbrellas() { var C3 = ['umb-red', 'umb-blue', 'umb-green'], n = 0; E.forEach(function (e) { if (!e.id || e.d.pet || e.umb) return; var i = document.createElement('img'), c = C3[n++ % 3]; i.className = 'umb'; i.alt = ''; i.draggable = false; i.src = C + c + '.webp'; i.style.cssText = 'height:' + (340 / e.d.h * 100).toFixed(1) + '%;left:' + ((e.d.w * .075 - 120) / e.d.w * 100).toFixed(1) + '%;bottom:' + (124 / e.d.h * 100).toFixed(1) + '%'; e.el.appendChild(i); e.umb = i; }); }
    /* snowing? Then there's a snowball fight (lib/snowfight.js), fetched only on a day that needs it */
    var snow = null, snowing = false;
    function fight(yes) {
      snowing = yes; if (snow) return snow.on(yes); if (!yes || fight.got) return; fight.got = true;
      var s = document.createElement('script'); s.src = '/lib/snowfight.js?1'; s.onload = function () { snow = window.bpSnowfight({ hero: hero, say: say, E: E, C: C, calm: calm, grass: grass, stand: stand, mow: mow, loon: loon, glide: glide, plane: plane, drop: drop, flyby: flyby, loop: loop, wake: wake, hush: hush, mowgo: function () { poke(mow); }, W: function () { return W; }, H: function () { return H; }, S: function () { return S; }, floor: function () { return floor; }, small: function () { return small; }, yard: function () { return parseFloat(getComputedStyle(hero).paddingBottom) || 290; } }); snow.on(snowing); if (window.__yard) window.__yard.snow = snow; }; document.head.appendChild(s);
    }
    function weather(w) {
      WX = w; wet = !!w && /rain|storm/.test(w.k); hero.classList.toggle('wx-wet', wet); hero.classList.toggle('wx-night', !!w && w.phase === 'night'); hero.classList.toggle('wx-gloom', !!w && w.phase !== 'night' && /rain|storm|fog/.test(w.k));
      grass.snow = !!w && w.k === 'snow' || !!(SEA && SEA.snow) && !wet; if (wet) umbrellas();
      bits = []; bolt = null; next = 0; blow = 0; gust = 0; paintSky(sky, W, H, parseFloat(getComputedStyle(hero).paddingBottom) || 290, WX); grass.draw(); if (talk) show();
      fight(!!w && w.k === 'snow'); fx.hidden = !w; if (w) { fxDraw(0, 0); fxWake(); } else fg.clearRect(0, 0, FW, FH);
    }
    function busyFx() { return !!WX && !calm && (wet || WX.k === 'fog' || WX.t <= 34 || WX.wind >= 12 || WX.phase === 'night' && WX.t >= 58); }
    function fxWake() { if (!fxOn && seen && !document.hidden && busyFx()) { fl = 0; fxOn = requestAnimationFrame(fxStep); } }
    function fxStep(t) { fxOn = 0; if (!seen || document.hidden || !busyFx()) return; fxOn = requestAnimationFrame(fxStep); if (t - fl < 45) return; var dt = Math.min(.12, fl ? (t - fl) / 1000 : .045); fl = t; fxDraw(dt, t / 1000); }
    function fxDraw(dt, t) {
      var g = fg, i, q, base = FH - 6; g.clearRect(0, 0, FW, FH); if (!WX) return;
      if (wet) {
        /* puddles, and drops landing in them */
        pud.forEach(function (p) { g.fillStyle = 'rgba(120,165,200,.75)'; g.fillRect(p[0] - p[1], base + 2, p[1] * 2, 2); g.fillRect(p[0] - p[1] + 2, base + 1, p[1] * 2 - 4, 4); g.fillStyle = 'rgba(210,232,246,.8)'; g.fillRect(p[0] - (p[1] >> 1), base + 2, p[1] >> 1, 1); });
        if (dt) for (i = 0; i < FW * .018 * (WX.k === 'storm' ? 1.7 : 1); i++) if (Math.random() < .8) { q = Math.random() * FW; bits.push({ k: 0, x: q, y: base + 2, a: 0, l: .28 }); }
        /* and off the umbrellas */
        if (dt) E.forEach(function (e) { if (e.umb && !e.off && e.on && Math.random() < .35) bits.push({ k: 1, x: (e.x + (Math.random() < .5 ? -.42 : .62) * e.w) / PX, y: (e.y - e.h * .55) / PX, vy: 10, a: 0, l: .9 }); });
      }
      /* you can see your breath */
      if (dt && WX.t <= 34) E.forEach(function (e) { if (e.id && !e.off && e.on && Math.random() < dt * .33) for (var n = 0; n < 4; n++) bits.push({ k: 2, x: (e.x + e.w * (e.d.pet ? .5 : .16)) / PX + n, y: (e.y - e.h * (e.d.pet ? .22 : .27)) / PX - n % 2, vx: 3 + n, vy: -2.5, a: -n * .08, l: 1.3 }); });
      /* wind comes through in gusts: grass, balls, the balloon and loose leaves all feel it */
      if (dt && WX.wind >= 12) { gust -= dt; if (gust < 0) { gust = 3 + Math.random() * 4; blow = .001; }
        if (blow) { blow += dt; var f = (blow - .15) * 1.1 * W; grass.push(f, 170, WX.wind * .55); E.forEach(function (e) { if (e.off || e.drag || e.k === 'sky' || e.k === 'mow' || Math.abs(e.x - f) > 130) return; if (e.k === 'ball') e.vx += WX.wind * 2.4; else if (e.d) e.va += WX.wind * .012; }); if (f > 0 && f < W && Math.random() < .5) bits.push({ k: 3, x: f / PX, y: FY + (FH - FY) * (.3 + Math.random() * .55), vx: 60 + WX.wind, vy: 4, a: 0, l: 2.2, c: ['#c9772e', '#8fb84a', '#d9a53c'][Math.random() * 3 | 0] }); if (f > W + 200) blow = 0; wake(); } }
      for (i = bits.length - 1; i >= 0; i--) { q = bits[i]; q.a += dt; if (q.a > q.l) { bits.splice(i, 1); continue; } if (q.a < 0) continue; q.x += (q.vx || 0) * dt; q.y += (q.vy || 0) * dt; var x = q.x | 0, y = q.y | 0;
        if (!q.k) { g.fillStyle = 'rgba(200,228,246,.85)'; if (q.a < .1) g.fillRect(x, y - 1, 1, 1); else { g.fillRect(x - 1, y - 2, 1, 1); g.fillRect(x + 1, y - 2, 1, 1); } } else if (q.k === 1) { q.vy += 120 * dt; g.fillStyle = 'rgba(180,215,240,.9)'; if (q.y < base) g.fillRect(x, y, 1, 2); } else if (q.k === 2) { g.fillStyle = 'rgba(255,255,255,' + (.6 * (1 - q.a / q.l)).toFixed(2) + ')'; g.fillRect(x, y, 2, 1 + (q.a > .5)); } else { g.fillStyle = q.c; y += Math.sin(q.a * 9) * 2 | 0; g.fillRect(x, y, 2, 1); g.fillRect(x + 1, y + 1, 1, 1); } }
      if (WX.k === 'fog') for (i = 0; i < 5; i++) { var fy = FY + (FH - FY) * (.3 + i * .14) | 0, o = (t * (i % 2 ? 3 : -2.2) + i * 37) % 90; g.fillStyle = WX.phase === 'night' ? 'rgba(120,140,165,.2)' : 'rgba(222,232,240,.26)'; for (var k = -90; k < FW + 90; k += 90) { g.fillRect(k + o, fy, 72, 5); g.fillRect(k + o + 10, fy - 2, 46, 9); g.fillRect(k + o + 40, fy + 4, 44, 4); } }
      if (WX.phase === 'night' && WX.t >= 58 && !wet) bugs.forEach(function (b) { var on = Math.sin(t * b[3] * 1.6 + b[2]); if (dt) { b[0] = (b[0] + Math.sin(t * .7 + b[2]) * dt * 5 + FW) % FW; b[1] += Math.cos(t * .9 + b[2]) * dt * 3; } if (on > .15) { g.fillStyle = 'rgba(230,255,120,.25)'; g.fillRect((b[0] | 0) - 1, (b[1] | 0) - 1, 3, 3); g.fillStyle = '#eaff7a'; g.fillRect(b[0] | 0, b[1] | 0, 1, 1); } });
      /* lightning: one soft flash, well apart, and everybody jumps */
      if (WX.k === 'storm' && dt) { if (!next) next = t + 3; if (t > next) { next = t + 9 + Math.random() * 7; bolt = { a: 0, p: [] }; var bx = FW * (small ? .3 + Math.random() * .5 : .62 + Math.random() * .3), by = FY * .35; while (by < FH - 34) { bolt.p.push([bx | 0, by | 0]); bx += (Math.random() - .5) * 9; by += 3; } E.forEach(function (e) { if (e.id && !e.off && e.on && !e.drag) { e.vy = -(260 + Math.random() * 260) * Math.sqrt(S); e.on = false; } }); wake(); }
        if (bolt) { bolt.a += dt; var v = 1 - bolt.a / .5; if (v <= 0) bolt = null; else { g.fillStyle = 'rgba(214,228,255,' + (v * .2).toFixed(3) + ')'; g.fillRect(0, 0, FW, FH); g.fillStyle = 'rgba(255,246,190,' + v.toFixed(2) + ')'; bolt.p.forEach(function (p, n) { var z = bolt.p[n + 1] || p, a = Math.min(p[0], z[0]); g.fillRect(a, p[1], Math.abs(z[0] - p[0]) + 2, 3); }); } } }
    }
    addEventListener('bp-weather', function (e) { weather(e.detail); }); document.addEventListener('visibilitychange', fxWake);

    new IntersectionObserver(function (a) { seen = a[a.length - 1].isIntersecting; fxWake(); if (seen) wake(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } }).observe(hero);
    var rz; new ResizeObserver(function () { if (hero.clientWidth === W && Math.abs(hero.clientHeight - H) < 2) return; clearTimeout(rz); rz = setTimeout(layout, 60); }).observe(hero);
    layout(true);
    /* one entrance: everybody drops in. Skipped for people who ask for less motion or land further down the page */
    if (!calm && !location.hash && scrollY < 200) { var n = 0; E.forEach(function (e) { if (e.off || e.k === 'sky' || e.k === 'mow') return; e.y = -e.h - 60 - n++ * 150 * (n % 2 ? 1 : .6); e.va = (Math.random() - .5) * 3; }); show(); }
    box.classList.add('on'); wake();
    if (window.bpWeather) weather(window.bpWeather);
    window.__yard = { wx: weather, E: E, mow: mow, line: line, rider: rider };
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

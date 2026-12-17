/* Bluegrass Pixel Co. homepage: the snowball fight. lib/yard.js loads this only when it's snowing in the yard.
   Tap to throw. The crowd dodges, winds up and throws back, at you and at each other; tap one coming at you to knock it down.
   Add ?weather=snow to the address to try it. Y is the yard (see the bottom of the yard part of yard.js). */
window.bpSnowfight = function (Y) {
  'use strict';
  var PX = 4, LEN = 30, hero = Y.hero, E = Y.E, calm = Y.calm, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, R = Math.random;
  var css = document.createElement('style'); css.textContent = '.snf{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden}.hero .snf canvas{inset:0;width:100%;height:100%}' +
    '.snf img{position:absolute;left:0;top:0;width:100px;height:100px;margin:-50px 0 0 -50px;max-width:none;will-change:transform;filter:drop-shadow(0 0 3px rgba(15,33,56,.75))}.snf img.in{border-radius:50%;box-shadow:0 0 0 7px #ffd23f}' +
    '.snf b{position:absolute;left:0;top:0;font:400 30px/1 "Lilita One",sans-serif;color:#ffd23f;text-shadow:0 2px 0 #0f2138,0 0 4px #0f2138}' +
    '#snow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:12px 0 0;min-height:46px;font-size:17px;font-weight:800;color:#fff}#snow[hidden]{display:none}#snow .t{color:#ffe9a8}#snow .n{font:400 25px/1 "Lilita One",sans-serif;color:#fff;margin-left:5px;display:inline-block;min-width:1.1em}' +
    '#snow button{font:inherit;cursor:pointer;min-height:46px;border:0;border-radius:12px;padding:0 16px;background:#0f2138;color:#fff;box-shadow:inset 0 0 0 2px #ffd23f}#snow button:hover{background:#ffd23f;color:#13341f}#snow button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}' +
    /* on a snow day the words and buttons sit in front of the crowd, so nobody can stand on the Start button */
    '.hero.snowy>.wrap{z-index:3;pointer-events:none}.hero.snowy>.wrap a,.hero.snowy>.wrap button{pointer-events:auto}.hero.fight #snow{width:fit-content;background:rgba(15,33,56,.86);border-radius:14px;padding:0 4px 0 14px}@media(max-width:760px){.hero.fight #snow{gap:4px 10px;padding-left:11px;font-size:16px}.hero.fight #snow .n{font-size:22px}#snow button{padding:0 13px}}' +
    '.hero.fight{cursor:crosshair;user-select:none;-webkit-user-select:none;touch-action:manipulation}.hero.fight .sp{cursor:crosshair;touch-action:manipulation}';
  document.head.appendChild(css);
  var lay = document.createElement('div'), cv = document.createElement('canvas'), g = cv.getContext('2d'); lay.className = 'snf'; lay.setAttribute('aria-hidden', 'true'); lay.appendChild(cv); hero.insertBefore(lay, Y.say);
  var tip = hero.querySelector('.tip'), bar = document.createElement('div'); bar.id = 'snow'; bar.hidden = true; tip.parentNode.insertBefore(bar, tip.nextSibling);
  var on = false, run = false, time = 0, me = 0, they = 0, next = 0, raf = 0, last = 0, cool = 0, seen = true, balls = [], bits = [], splats = [], plan = [], out = null, best = 0, after = 0;
  try { best = +localStorage.getItem('bp-snow') || 0; } catch (e) {}

  /* ---- the line above the yard ---- */
  function line(kids) { bar.replaceChildren.apply(bar, kids); }
  function span(c, t) { var s = document.createElement('span'); s.className = c; s.textContent = t; return s; }
  function button(t, f) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', f); return b; }
  function num(label) { var s = span('', label), n = span('n', '0'); s.appendChild(n); s.n = n; return s; }
  function invite() { line([span('t', Y.small() ? 'Snow day!' : 'Snow day! Tap to throw, and tap theirs to block.'), button('Start a snowball fight', start)]); }
  function score() { if (out) { out[0].n.textContent = me; out[1].n.textContent = they; out[2].n.textContent = Math.ceil(time); } }

  function start() {
    run = true; time = LEN; me = they = 0; next = 1.4; after = 0; plan = []; clear(); Y.hush(true); hero.classList.add('fight');
    out = [num('You'), num('Yard'), num('Time')]; line(out.concat(button('Stop', function () { stop(true); }))); bar.lastChild.focus({ preventScroll: true }); score(); hint('Tap the yellow ones to block!');
    var r = hero.getBoundingClientRect(); var up = bar.getBoundingClientRect().top; if (r.bottom > innerHeight + 4 || up < 80) scrollTo({ top: Math.max(0, scrollY + Math.min(r.bottom - innerHeight, up - 90)), behavior: calm ? 'auto' : 'smooth' });
    go();
  }
  function clear() { balls.forEach(function (b) { b.el.remove(); }); balls = []; }
  function stop(early) {
    if (!run) return; run = false; hero.classList.remove('fight'); plan = []; clear(); var held = bar.contains(document.activeElement), kids;
    if (early) invite(); else {
      var top = me > best; if (top) { best = me; try { localStorage.setItem('bp-snow', me); } catch (e) {} }
      var s = span('t', me > they ? 'You beat the yard, ' + me + ' to ' + they + '!' : me < they ? 'The yard got you, ' + they + ' to ' + me + '.' : 'A tie, ' + me + ' all!'); s.setAttribute('role', 'status'); s.textContent += top && me ? ' That’s your best yet.' : best ? ' Your best is ' + best + '.' : '';
      kids = [s, button('Play again', start)]; line(kids);
      /* you won: they all go flying. They won: they jump for joy */
      E.forEach(function (e) { if (e.id && !e.off) { e.vy = -(500 + R() * 400) * Math.sqrt(Y.S()); e.va = me > they ? (R() < .5 ? -13 : 13) : 0; e.on = false; } }); Y.wake();
      after = performance.now() + 700;
    }
    if (held) bar.lastChild.focus({ preventScroll: true });
  }

  /* ---- snow ---- */
  function puff(x, y, n, v) { for (var i = 0; i < n; i++) { var a = R() * 6.3, s = (.3 + R()) * v; bits.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .5, a: 0, l: .35 + R() * .4, s: R() < .4 ? 2 : 1 }); } }
  function splat(x, y) { var r = Math.round((Y.small() ? 9 : 13) + R() * 4), k = [], i, j, p = R() * 6; for (j = -r - 3; j <= r + 3; j++) { var a = null, b = 0; for (i = -r - 3; i <= r + 3; i++) { var t = Math.atan2(j, i); if (Math.hypot(i, j) < r * (.8 + .13 * Math.sin(t * 5 + p) + .1 * Math.sin(t * 9 + p * 2))) { if (a === null) a = i; b = i; } } if (a !== null) k.push([a, j, b - a + 1]); } splats.push({ x: x / PX | 0, y: y / PX | 0, k: k, a: 0, r: r }); puff(x, y, 14, 260); }
  function plus(x, y, t) { if (calm) return; var b = document.createElement('b'); b.textContent = '+' + t; lay.appendChild(b); x = clamp(x, 20, Y.W() - 40); b.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.6)' }, { transform: 'translate(' + x + 'px,' + (y - 26) + 'px) scale(1.15)', offset: .25 }, { transform: 'translate(' + x + 'px,' + (y - 62) + 'px)', opacity: 0 }], { duration: 850, easing: 'ease-out' }).onfinish = function () { b.remove(); }; }
  function hint(t) { var b = document.createElement('b'); b.textContent = t; b.style.cssText = 'left:0;right:0;text-align:center;font-size:' + (Y.small() ? 23 : 30) + 'px;top:' + (Y.H() - Y.yard() * (Y.small() ? .62 : .9)) + 'px'; lay.appendChild(b); setTimeout(function () { b.remove(); }, 2600); }
  function ball(o, cls) { var i = document.createElement('img'); i.src = Y.C + 'snowball.webp'; i.alt = ''; if (cls) i.className = cls; lay.appendChild(i); o.el = i; o.a = 0; o.r = R() * 6; place(o, 0); balls.push(o); return o; }
  function place(o) { var t = o.a / o.l, x = o.x0 + (o.x1 - o.x0) * t, y = o.y0 + (o.y1 - o.y0) * t - Math.sin(Math.PI * Math.min(t, 1.5)) * o.up, s = o.s0 + (o.s1 - o.s0) * (o.k === 'in' ? t * t : Math.min(1.3, t)); o.x = x; o.y = y; o.s = Math.max(6, s); o.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (o.s / 100).toFixed(3) + ') rotate(' + (o.r + o.a * 9).toFixed(2) + 'rad)'; if (t > 1) o.el.style.opacity = Math.max(0, 1 - (t - 1) * 2); }

  /* ---- you throw ---- */
  function toss(x, y) {
    if (!run || performance.now() - cool < 130) return; cool = performance.now();
    /* one coming at you? Knock it down */
    for (var i = balls.length - 1; i >= 0; i--) { var b = balls[i]; if (b.k === 'in' && Math.hypot(b.x - x, b.y - y) < Math.max(b.s / 2 + 16, 36)) { drop(i); puff(b.x, b.y, 18, 240); me++; plus(b.x, b.y - 20, 1); score(); return; } }
    var W = Y.W(), H = Y.H(), S = Y.S();
    ball({ k: 'out', x0: W / 2 + (x - W / 2) * .45, y0: H + 30, x1: x, y1: y, up: 46, s0: 110 * S, s1: 30 * S, l: calm ? .05 : .34 });
    /* some of them see it coming */
    E.forEach(function (e) { if (e.id && !e.off && e.on && !(e.cold > 0) && Math.abs(e.x - x) < e.w * .5 && Math.abs(e.y - y) < e.h * .6 && R() < .2) { e.vy = -780 * Math.sqrt(S); e.vx = (R() < .5 ? -1 : 1) * 190; e.on = false; Y.wake(); } });
  }
  function drop(i) { balls[i].el.remove(); balls.splice(i, 1); }
  function body(e, x, y, m) { if (e.off) return false; if (e.k === 'sky') { var r = e.el.firstElementChild.getBoundingClientRect(), h = hero.getBoundingClientRect(); return x > r.left - h.left - m && x < r.right - h.left + m && y > r.top - h.top - m && y < r.bottom - h.top + m; } var w = e.k === 'up' && e.id ? Math.min(e.w, e.h * (e.d.pet ? 1 : .55)) : e.w; return Math.abs(x - e.x) < w / 2 + m && Math.abs(y - e.y) < e.h / 2 + m; }
  function land(x, y, mine, only) {
    var S = Y.S(), hit = only && body(only, x, y, 22 * S) ? only : null, i, e;
    if (!only) for (i = 0; i < 3 && !hit; i++) for (var j = E.length - 1; j >= 0; j--) { e = E[j]; if ((i === 0 ? e.id : i === 1 ? e.k !== 'sky' && !e.id : e.k === 'sky') && body(e, x, y, (i ? 4 : 12) * S)) { hit = e; break; } }
    if (!hit) { if (Y.stand) { var r = Y.stand.getBoundingClientRect(), h = hero.getBoundingClientRect(), mx = (r.left + r.right) / 2 - h.left; if (Math.abs(x - mx) < r.width * .5 * clamp((y - r.top + h.top) / r.height, .12, 1) && y > r.top - h.top) { puff(x, y, 22, 190); return true; } } if (y > Y.floor() - 70) { puff(x, Math.min(y, Y.floor()), 12, 170); Y.grass.push(x, 60, 10, true); Y.wake(); return true; } return false; }
    e = hit; var dir = x < e.x ? 1 : -1; puff(x, y, 20, 250);
    if (mine && e.d && !(e.cold > 0)) { var v = e.k === 'sky' ? 2 : 1; me += v; plus(x, y - 24, v); score(); }
    if (e.d) e.cold = e === Y.loon ? 3 : 1;
    if (e.k === 'sky') { if (e === Y.loon) Y.drop(); else if (e === Y.glide) Y.flyby(); else Y.loop(); }
    else if (e === Y.mow) { if (!e.go) Y.mowgo(); }
    else { if (e.id) e.ice = 1.6; plan = plan.filter(function (p) { return p.e !== e; }); e.vx += dir * (e.k === 'ball' ? 420 : 210); e.vy = -(e.k === 'ball' ? 420 : 300) * Math.sqrt(S); e.va = dir * (e.k === 'ball' ? 0 : 7); e.on = false; }
    Y.wake(); return true;
  }

  /* ---- they throw ---- */
  function mob(dt) {
    next -= dt; var S = Y.S(), W = Y.W(), H = Y.H(), up = E.filter(function (e) { return (e.id ? e.on : e === Y.mow ? !e.go : e === Y.loon || e === Y.glide && !e.fly) && !e.off && !(e.cold > 0) && !plan.some(function (p) { return p.e === e; }); });
    if (next < 0 && up.length) { var e = up[R() * up.length | 0]; next = (.5 + R() * .4) * (1.2 - .6 * (1 - time / LEN)) * (Y.small() ? 1.2 : 1); plan.push({ e: e, t: .42 }); if (e.id) e.va = (R() < .5 ? -1 : 1) * 5.5; Y.wake(); }
    for (var i = plan.length - 1; i >= 0; i--) { var p = plan[i]; p.t -= dt; if (p.t > 0) continue; plan.splice(i, 1); var a = p.e, x0 = a.x, y0 = a.y - a.h * .25, pals = E.filter(function (q) { return q.id && q !== a && !q.off && q.on; });
      if (pals.length && (calm || R() < .3)) { var q = pals[R() * pals.length | 0]; ball({ k: 'pal', to: q, x0: x0, y0: y0, x1: q.x, y1: q.y - q.h * .2, up: 70 + Math.abs(q.x - x0) * .12, s0: 30 * S, s1: 30 * S, l: .45 + Math.abs(q.x - x0) / 1500 }); }
      else { var top = H - Y.yard() * .86, big = Y.small() ? 92 : 124; ball({ k: 'in', x0: x0, y0: y0, x1: clamp(x0 + (R() - .5) * W * .7, big * .6, W - big * .6), y1: top + R() * (H - top - big * .6), up: 60, s0: 24 * S, s1: big, l: 1.25 - .35 * (1 - time / LEN) }, 'in'); } }
  }

  /* ---- running ---- */
  function step(dt) {
    var i, b;
    if (run) { time -= dt; if (time <= 0) { time = 0; score(); stop(); } else { mob(dt); score(); } }
    E.forEach(function (e) { if (e.cold > 0) e.cold -= dt; if (e.ice > 0) e.ice -= dt; });
    for (i = balls.length - 1; i >= 0; i--) { b = balls[i]; if (!b) continue; b.a += dt; place(b);
      if (b.a >= b.l && !b.by) { b.by = true; if (b.k === 'in') { drop(i); splat(b.x1, b.y1); they++; score(); } else if (land(b.x1, b.y1, b.k === 'out', b.to)) drop(i); } else if (b.a > b.l * 1.5) drop(i); }
    for (i = bits.length - 1; i >= 0; i--) { b = bits[i]; b.a += dt; b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.a > b.l) bits.splice(i, 1); }
    for (i = splats.length - 1; i >= 0; i--) { splats[i].a += dt; if (splats[i].a > 1.7) splats.splice(i, 1); }
  }
  function draw() {
    var w = Math.ceil(Y.W() / PX), h = Math.ceil(Y.H() / PX); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } g.clearRect(0, 0, w, h);
    /* snow stuck on whoever got hit */
    E.forEach(function (e) { if (!(e.ice > 0) || e.off) return; var u = e.h * (e.d.pet ? .22 : .34), x = (e.x + Math.sin(e.a) * u) / PX | 0, y = (e.y - Math.cos(e.a) * u) / PX + Math.max(0, 1.1 - e.ice) * 9 | 0; g.globalAlpha = Math.min(1, e.ice * 1.6); g.fillStyle = '#fff'; g.fillRect(x - 4, y - 2, 9, 4); g.fillRect(x - 3, y - 3, 6, 6); g.fillStyle = '#c4d6e4'; g.fillRect(x - 3, y + 2, 6, 1); g.fillRect(x + 1, y + 3, 2, 1); });
    g.globalAlpha = 1; g.fillStyle = '#fff'; bits.forEach(function (b) { g.fillRect(b.x / PX | 0, b.y / PX | 0, b.s, b.s); });
    /* and on the glass, when they get you */
    splats.forEach(function (s) { var f = clamp((s.a - .5) / 1.2, 0, 1), d = f * f * 16 | 0; g.globalAlpha = .94 * (1 - f); s.k.forEach(function (k) { g.fillStyle = k[1] > s.r * .45 ? '#c9dae7' : '#fff'; g.fillRect(s.x + k[0], s.y + k[1] + d, k[2], 1); if (f > .1 && k[1] > 0 && k[1] % 4 === 0) g.fillRect(s.x + k[0] + (k[1] * 7) % k[2], s.y + s.r + d, 1, d * .7 | 0); }); }); g.globalAlpha = 1;
  }
  function frame(t) { raf = 0; if (!seen) return; var dt = Math.min(.05, Math.max(0, t - last) / 1000); last = t; step(dt); draw(); if (run || balls.length || bits.length || splats.length || E.some(function (e) { return e.ice > 0; })) go(); }
  function go() { if (!raf && seen) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(function (a) { seen = a[a.length - 1].isIntersecting; if (seen) go(); }).observe(hero);

  /* ---- hands ---- a mouse throws on the press. A finger throws when it lifts, so you can still scroll the page */
  var fin = null, mine = function (v) { return run && !v.target.closest('a,#snow,#today,.cta,#say') ; }, at = function (v) { var r = hero.getBoundingClientRect(); toss(v.clientX - r.left, v.clientY - r.top); };
  hero.addEventListener('pointerdown', function (v) { if (!mine(v) || v.button) return; v.stopPropagation(); if (v.pointerType === 'mouse') { v.preventDefault(); at(v); } else fin = { id: v.pointerId, x: v.clientX, y: v.clientY }; }, true);
  hero.addEventListener('mousedown', function (v) { if (mine(v)) v.preventDefault(); }, true);
  hero.addEventListener('pointerup', function (v) { if (!fin || v.pointerId !== fin.id) return; var f = fin; fin = null; if (mine(v) && Math.hypot(v.clientX - f.x, v.clientY - f.y) < 16) at(v); }, true);
  hero.addEventListener('pointercancel', function () { fin = null; }, true);
  /* keyboard: Enter on somebody throws at them. And the last wild tap shouldn't poke anybody */
  hero.addEventListener('click', function (v) { var b = v.target.closest('.sp'); if (!b || !run && performance.now() > after) return; v.stopPropagation(); if (run && v.detail === 0) { var e = E.filter(function (q) { return q.el === b; })[0]; if (e) { if (e.k === 'sky') { var r = e.el.firstElementChild.getBoundingClientRect(), h = hero.getBoundingClientRect(); toss((r.left + r.right) / 2 - h.left, (r.top + r.bottom) / 2 - h.top); } else toss(e.x, e.y - e.h * .15); } } }, true);
  addEventListener('keydown', function (v) { if (run && v.key === 'Escape') stop(true); });

  var api = { on: function (yes) { if (yes === on) return; on = yes; if (!yes) stop(true); hero.classList.toggle('snowy', yes); bar.hidden = !yes; tip.hidden = yes; if (yes) invite(); }, start: start, toss: toss, state: function () { return { run: run, time: time, me: me, they: they, balls: balls, bits: bits.length }; } };
  return api;
};

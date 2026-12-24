/* Bluegrass Pixel Co. homepage: what the yard wears at this time of year. Loaded before yard.js, which puts it on.
   The hats are the seasonal ones from Bluegrass Party and follow the same calendar. Add ?season=witch (any name below) to
   the address to see another season. Outside these dates the yard looks the way it always does. */
(function () {
  'use strict';
  /* from month, day to month, day.  hat: what everybody wears.  who: somebody who wears something else.
     bulbs: colors of the lights.  snow: white tips on the grass.  stand: something standing in the yard.  drop: what the balloon brings */
  var ALL = [
    { id: 'christmas', at: [12, 1, 12, 31], hat: 'santa', who: { buck: 'antlers', biscuit: 'antlers', belle: 'antlers', hoot: 'antlers' }, bulbs: ['#ff4a3a', '#ffd23f', '#4adf7a', '#4ab0ff', '#ff8ae0'], snow: true, stand: 'tree', drop: ['gift1', 'gift2', 'gift3'], put: [['gift1', .355], ['gift3', .425]], tip: 'Grab somebody and give them a toss. Tap the balloon for presents.' },
    { id: 'snow', at: [1, 1, 1, 31], hat: 'snow', bulbs: ['#ffffff', '#8fd0ff', '#4ab0ff'], snow: true, stand: 'snowman' },
    { id: 'hearts', at: [2, 1, 2, 29], hat: 'hearts', bulbs: ['#ff3a6a', '#ff9ac0', '#ffffff'] },
    { id: 'clover', at: [3, 1, 3, 20], hat: 'clover', bulbs: ['#3fd05a', '#ffd23f', '#a8f07a'] },
    { id: 'bunny', at: [3, 21, 4, 30], hat: 'bunny', bulbs: ['#ffb0d0', '#fff0a0', '#a0e8c0', '#b0d0ff'] },
    { id: 'star', at: [6, 15, 7, 10], hat: 'star', bulbs: ['#ff4a4a', '#ffffff', '#4a8aff'] },
    { id: 'witch', at: [10, 1, 10, 31], hat: 'witch', who: { rivet: 'pumpkin', biscuit: 'pumpkin', banjo: 'pumpkin', buck: 'pumpkin' }, bulbs: ['#ff8a1e', '#b05ae0', '#ffd23f'], stand: 'lantern', drop: ['punkin', 'punkin', 'crate'], put: [['punkin', .5]], tip: 'Grab somebody and give them a toss. Tap the balloon for pumpkins.' },
    { id: 'turkey', at: [11, 1, 11, 30], hat: 'turkey', bulbs: ['#ff8a2a', '#ffc53d', '#e2453a'], drop: ['punkin', 'basket', 'punkin'] }
  ];
  var want = (location.search.match(/[?&]season=(\w+)/) || [])[1], d = new Date(), t = (d.getMonth() + 1) * 100 + d.getDate(), S = null;
  ALL.forEach(function (q) { if (want ? q.id === want : t >= q.at[0] * 100 + q.at[1] && t <= q.at[2] * 100 + q.at[3]) S = q; });
  if (!S) return;

  /* each hat picture: width, height, and where the middle of the head is in it. 280 of its pixels make one unit */
  var HAT = { santa: [226, 200, 109, 215], antlers: [330, 217, 165, 245], snow: [215, 173, 109, 185], hearts: [194, 194, 100, 222], clover: [280, 170, 140, 190], bunny: [197, 220, 100, 248], star: [280, 203, 140, 223], witch: [336, 250, 168, 266], pumpkin: [200, 180, 100, 217], turkey: [355, 250, 190, 292] };
  /* where each head is: picture size, across, down, size of the head, tilt. i standing, j jumping, u under the umbrella */
  var HEAD = {
    rivet: { i: [286, 331, 96, 64, 132, 0], j: [348, 364, 153, 98, 132, 0] }, duchess: { i: [196, 333, 92, 56, 132, 0], j: [256, 328, 136, 58, 132, 2] },
    hoot: { i: [175, 338, 95, 62, 124, 0], j: [257, 334, 117, 64, 124, 0] }, banjo: { i: [178, 337, 94, 62, 124, 0], j: [253, 333, 113, 64, 124, 2] },
    juniper: { i: [157, 300, 86, 37, 108, 0], j: [218, 310, 93, 50, 108, 0], u: [398, 533, 199, 268, 108, 0] }, wren: { i: [186, 338, 62, 52, 142, 0], j: [169, 350, 70, 74, 142, 0] },
    bramble: { i: [170, 346, 92, 64, 132, 0], j: [253, 342, 113, 62, 132, 0] },
    dash: { i: [170, 338, 88, 58, 140, 0], j: [216, 330, 122, 57, 140, 0] },
    wayfinder: { i: [287, 338, 143, 54, 132, 0], j: [279, 429, 139, 142, 132, 0] }, pip: { i: [231, 170, 115, 26, 96, 0], j: [231, 173, 115, 27, 96, 0] },
    josie: { i: [134, 338, 67, 52, 142, 0], j: [170, 350, 102, 54, 142, 4] }, biscuit: { i: [189, 190, 149, 32, 112, 4], j: [244, 190, 194, 32, 112, 4] }, buck: { i: [188, 240, 148, 62, 100, 4], j: [222, 236, 172, 64, 100, 4] },
    mower: { i: [429, 334, 172, 48, 116, 2] }, belle: { i: [542, 346, 315, 131, 96, 6] }
  };
  /* a hat for one pose, sized in % of the character so it grows and turns with them. pct: how tall yard.js shows that pose */
  S.dress = function (id, pose, pct, w, h) {
    var p = HEAD[id] && HEAD[id][pose], n = S.who && S.who[id] || S.hat, q = HAT[n]; if (!p) return '';
    var k = pct / 100 * h / p[1], s = p[4] * k / 280, x = w / 2 + (p[2] - p[0] / 2) * k - q[2] * s, y = (p[1] - p[3]) * k - (q[1] - q[3]) * s;
    return '<img class="hat ' + pose + '" src="img/season/hat-' + n + '.webp" alt="" draggable="false" style="height:' + (q[1] * s / h * 100).toFixed(2) + '%;left:' + (x / w * 100).toFixed(2) + '%;bottom:' + (y / h * 100).toFixed(2) + '%;transform-origin:' + q[2] * 100 / q[0] + '% ' + q[3] * 100 / q[1] + '%;transform:rotate(' + p[5] + 'deg)">';
  };
  window.bpSeason = S;

  /* ---- a string of lights across the top, in the same chunky pixels as the sky ---- */
  var hero = document.getElementById('top'); if (!hero) return;
  hero.classList.add('lit'); var tip = hero.querySelector('.tip'); if (tip && S.tip) tip.textContent = S.tip;
  var cv = document.createElement('canvas'), PX = 3, g = cv.getContext('2d'), L = [], W = 0, tick = 0, on = 0, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, seen = true;
  cv.className = 'bulbs'; cv.setAttribute('aria-hidden', 'true'); hero.insertBefore(cv, hero.querySelector('.wrap'));
  function lay() {
    W = cv.width = Math.ceil(hero.clientWidth / PX); cv.height = 14; L = []; var n = Math.max(2, Math.round(W / 62)), span = W / n, k = 0;
    for (var x = 0; x < W; x++) { var u = x % span / span; L.push([x, Math.round(1 + 6 * 4 * u * (1 - u))]); }
    L.bulbs = []; for (var b = 5; b < W; b += 10) L.bulbs.push([b, L[b][1], k++]);
    draw();
  }
  function draw() {
    g.clearRect(0, 0, W, 14); g.fillStyle = '#0a1a12'; L.forEach(function (q) { g.fillRect(q[0], q[1], 1, 1); });
    L.bulbs.forEach(function (q) { var c = S.bulbs[q[2] % S.bulbs.length], lit = calm || (q[2] + tick) % 3 > 0; g.fillStyle = '#1c5a30'; g.fillRect(q[0] - 1, q[1] + 1, 3, 1); g.globalAlpha = lit ? 1 : .42; g.fillStyle = c; g.fillRect(q[0] - 1, q[1] + 2, 3, 3); g.fillRect(q[0], q[1] + 5, 1, 1); if (lit) { g.fillStyle = '#fff'; g.fillRect(q[0] - 1, q[1] + 2, 1, 1); } g.globalAlpha = 1; });
  }
  function run() { clearInterval(on); if (!calm && seen && !document.hidden) on = setInterval(function () { tick++; draw(); }, 700); }
  lay(); run(); addEventListener('resize', lay); document.addEventListener('visibilitychange', run);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(hero);
})();

/* Bluegrass Pixel Co. "Report a bug" button.
   Add to any game page:  <script src="/lib/bug.js" data-game="Game Name" defer></script>
   Optional data-pos="tl|tr|bl|br" picks the corner for the floating button (default bl).
   On quick games that have the top button bar (#bar) the button sits in that bar instead.
   A page can define window.bpBugGame() to name what's on screen right now.
   Tapping the button offers two ways to report: the player's email app, or the form at /report.html
   (for school Chromebooks and other devices with no email app). */
(function () {
  var me = document.currentScript;
  var baseGame = (me && me.getAttribute('data-game')) || document.title.split('|')[0].trim() || 'a game';
  if (baseGame === baseGame.toUpperCase()) baseGame = baseGame.toLowerCase().replace(/(^|[\s:-])([a-z])/g, function (m, a, c) { return a + c.toUpperCase(); });
  var pos = (me && me.getAttribute('data-pos')) || 'bl';
  var TO = 'support@bluegrasspixel.com';
  /* Opened from the home screen there's no browser bar, so the button also offers the way back to all the games. */
  var inApp = navigator.standalone === true || (window.matchMedia && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches));

  function gameNow() {
    try { if (typeof window.bpBugGame === 'function') { var n = window.bpBugGame(); if (n) return n; } } catch (e) {}
    return baseGame;
  }

  function device() {
    var u = navigator.userAgent, d = 'Computer';
    if (/iPad|Tablet/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) d = 'Tablet';
    else if (/iPhone|Android.+Mobile|Mobile/i.test(u)) d = 'Phone';
    var os = /iPhone|iPad|iPod/.test(u) ? 'iOS' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' :
             /CrOS/.test(u) ? 'Chromebook' : /Mac OS X|Macintosh/.test(u) ? 'Mac' : /Linux/.test(u) ? 'Linux' : '';
    var br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /SamsungBrowser/.test(u) ? 'Samsung Internet' :
             /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : '';
    return [d, os, br].filter(Boolean).join(', ') + ' (' + innerWidth + 'x' + innerHeight + ')';
  }

  function page() { return location.href.split('#')[0].split('?')[0]; }

  function mailHref(g) {
    var body = 'Game: ' + g + '\n' +
      'Device: ' + device() + '\n' +
      'Page: ' + page() + '\n\n' +
      'What happened?\n\n\n' +
      'What were you doing right before it happened?\n\n\n' +
      '(Grown-ups, please send this for kids.)';
    return 'mailto:' + TO + '?subject=' + encodeURIComponent('Bug report: ' + g) + '&body=' + encodeURIComponent(body);
  }

  function formHref(g) {
    return '/report.html?game=' + encodeURIComponent(g) + '&device=' + encodeURIComponent(device()) +
      '&page=' + encodeURIComponent(page());
  }

  function stop(el) {
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'keydown', 'keyup'].forEach(function (t) {
      el.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
  }

  var pop = null;
  function close() { if (pop) { pop.remove(); pop = null; } }
  function toggle(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (pop) return close();
    var g = gameNow();
    pop = document.createElement('div');
    pop.id = 'bp-bug-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', inApp ? 'Menu' : 'Report a bug');
    pop.innerHTML =
      (inApp ? '<b>Menu</b><span class="g"></span><a class="p" data-bp-home href="/#games">🏠 All games</a><b class="n">Found a bug?</b>' : '<b>Found a bug?</b><span class="g"></span>') +
      '<a class="' + (inApp ? 's' : 'p') + '" data-bp-mail href="#">✉️ Email us</a>' +
      '<a class="s" data-bp-form href="#" target="_blank" rel="noopener">📝 Use a form</a>' +
      '<small>No email app? Use the form. Grown-ups, please send for kids.</small>' +
      '<button type="button" aria-label="Close">✕</button>';
    pop.querySelector('.g').textContent = g;
    pop.querySelector('[data-bp-mail]').href = mailHref(g);
    pop.querySelector('[data-bp-form]').href = formHref(g);
    pop.querySelector('[data-bp-mail]').addEventListener('click', function () { setTimeout(close, 300); });
    pop.querySelector('[data-bp-form]').addEventListener('click', function () { setTimeout(close, 300); });
    pop.querySelector('button').addEventListener('click', function (ev) { ev.stopPropagation(); close(); });
    stop(pop);
    document.body.appendChild(pop);
  }

  function add() {
    if (document.getElementById('bp-bug')) return;
    var bar = document.getElementById('bar');
    var b = document.createElement('button');
    b.id = 'bp-bug';
    b.type = 'button';
    b.title = inApp && !bar ? 'Menu' : 'Report a bug';
    b.setAttribute('aria-label', inApp && !bar ? 'Menu: all games, or report a bug' : 'Report a bug in ' + baseGame);
    b.textContent = bar ? '🐞' : inApp ? '☰ Menu' : '🐞 Bug?';
    stop(b);
    b.addEventListener('click', toggle);

    var st = document.createElement('style');
    var top = pos.charAt(0) === 't', right = pos.charAt(1) === 'r';
    var v = top ? 'top:max(8px,env(safe-area-inset-top))' : 'bottom:max(8px,env(safe-area-inset-bottom))';
    var h = right ? 'right:max(8px,env(safe-area-inset-right))' : 'left:max(8px,env(safe-area-inset-left))';
    var pv = bar ? 'top:max(48px,env(safe-area-inset-top))' : top ? 'top:max(46px,env(safe-area-inset-top))' : 'bottom:max(46px,env(safe-area-inset-bottom))';
    var ph = bar ? 'left:50%;transform:translateX(-50%)' : h;
    st.textContent =
      (bar ? '' : '#bp-bug{position:fixed;' + v + ';' + h + ';z-index:2147483000;' +
        'font:700 12px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#fff;' +
        'background:rgba(10,20,14,.55);border:1px solid rgba(255,255,255,.35);border-radius:999px;' +
        'padding:6px 10px;cursor:pointer;opacity:.6;transition:opacity .15s;-webkit-tap-highlight-color:transparent}' +
        '#bp-bug:hover,#bp-bug:focus-visible{opacity:1}') +
      '#bp-bug-pop{position:fixed;' + pv + ';' + ph + ';z-index:2147483001;width:min(250px,86vw);box-sizing:border-box;' +
        'background:#13341f;color:#fff;border:2px solid #ffd23f;border-radius:14px;padding:14px 14px 12px;' +
        'font:500 14px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45);text-align:left}' +
      '#bp-bug-pop b{display:block;font-size:16px;color:#ffd23f;margin-right:22px}' +
      '#bp-bug-pop b.n{font-size:14px;margin:12px 0 0}#bp-bug-pop .g{display:block;font-size:12px;opacity:.75;margin:2px 0 10px}' +
      '#bp-bug-pop a{display:block;text-align:center;text-decoration:none;font-weight:800;border-radius:10px;padding:10px;margin:6px 0}' +
      '#bp-bug-pop a.p{background:#ffd23f;color:#13341f}#bp-bug-pop a.s{background:#2b5a3a;color:#fff}' +
      '#bp-bug-pop small{display:block;font-size:11.5px;opacity:.75;margin-top:6px}' +
      '#bp-bug-pop button{position:absolute;top:8px;right:8px;background:none;border:0;color:#fff;font-size:16px;cursor:pointer;padding:4px}';
    document.head.appendChild(st);
    if (bar) bar.appendChild(b); else document.body.appendChild(b);
  }

  /* loaded with defer, so the quick games' #bar already exists by now */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();

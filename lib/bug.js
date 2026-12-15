/* Bluegrass Pixel Co. "Report a bug" button.
   Add to any game page:  <script src="/lib/bug.js" data-game="Game Name" defer></script>
   Optional data-pos="tl|tr|bl|br" picks the corner for the floating button (default bl).
   On quick games that have the top button bar (#bar) the button sits in that bar instead. */
(function () {
  var me = document.currentScript;
  var game = (me && me.getAttribute('data-game')) || document.title.split('|')[0].trim() || 'a game';
  var pos = (me && me.getAttribute('data-pos')) || 'bl';
  var TO = 'support@bluegrasspixel.com';

  function device() {
    var u = navigator.userAgent, d = 'Computer';
    if (/iPad|Tablet/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) d = 'Tablet';
    else if (/iPhone|Android.+Mobile|Mobile/i.test(u)) d = 'Phone';
    var os = /iPhone|iPad|iPod/.test(u) ? 'iOS' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' :
             /Mac OS X|Macintosh/.test(u) ? 'Mac' : /CrOS/.test(u) ? 'Chromebook' : /Linux/.test(u) ? 'Linux' : '';
    var br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /SamsungBrowser/.test(u) ? 'Samsung Internet' :
             /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : '';
    return [d, os, br].filter(Boolean).join(', ') + ' (' + innerWidth + 'x' + innerHeight + ')';
  }

  function href() {
    var subject = 'Bug report: ' + game;
    var body = 'Game: ' + game + '\n' +
      'Device: ' + device() + '\n' +
      'Page: ' + location.href.split('#')[0] + '\n\n' +
      'What happened?\n\n\n' +
      'What were you doing right before it happened?\n\n\n' +
      '(Grown-ups, please send this for kids.)';
    return 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function open(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    location.href = href();
  }

  function add() {
    if (document.getElementById('bp-bug')) return;
    var bar = document.getElementById('bar');
    var b = document.createElement('button');
    b.id = 'bp-bug';
    b.type = 'button';
    b.title = 'Report a bug';
    b.setAttribute('aria-label', 'Report a bug in ' + game);
    b.textContent = '🐞 Bug?';
    ['pointerdown', 'touchstart', 'mousedown'].forEach(function (t) {
      b.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
    b.addEventListener('click', open);
    b.addEventListener('keydown', function (e) { e.stopPropagation(); });

    if (bar) { b.textContent = '\uD83D\uDC1E'; bar.appendChild(b); return; }

    var st = document.createElement('style');
    var v = pos.charAt(0) === 't' ? 'top:max(8px,env(safe-area-inset-top))' : 'bottom:max(8px,env(safe-area-inset-bottom))';
    var h = pos.charAt(1) === 'r' ? 'right:max(8px,env(safe-area-inset-right))' : 'left:max(8px,env(safe-area-inset-left))';
    st.textContent = '#bp-bug{position:fixed;' + v + ';' + h + ';z-index:2147483000;' +
      'font:700 12px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#fff;' +
      'background:rgba(10,20,14,.55);border:1px solid rgba(255,255,255,.35);border-radius:999px;' +
      'padding:6px 10px;cursor:pointer;opacity:.6;transition:opacity .15s;-webkit-tap-highlight-color:transparent}' +
      '#bp-bug:hover,#bp-bug:focus-visible{opacity:1}';
    document.head.appendChild(st);
    document.body.appendChild(b);
  }

  /* loaded with defer, so the quick games' #bar already exists by now */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();

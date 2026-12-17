/* Bluegrass Pixel Co. app: turns on offline play and shows the "Get the app" button.
   The button only appears where the site can be installed and isn't already open as the app. */
(function () {
  if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });

  var btn = document.getElementById('getApp');
  if (!btn) return;
  var inApp = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
  if (inApp) return;

  var ask = null;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; btn.hidden = false; });
  addEventListener('appinstalled', function () { ask = null; btn.hidden = true; });

  /* iPhone and iPad have no install pop-up, so show the steps instead. */
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (ios) btn.hidden = false;

  btn.addEventListener('click', function () {
    if (ask) { var a = ask; ask = null; a.prompt(); a.userChoice.then(function () { btn.hidden = true; }); return; }
    steps();
  });

  function steps() {
    var d = document.createElement('dialog');
    d.id = 'appSteps';
    d.setAttribute('aria-labelledby', 'appStepsT');
    d.innerHTML = '<img src="/img/app/icon-192.png" width="72" height="72" alt="">' +
      '<h2 id="appStepsT">Put the games on your home screen</h2>' +
      '<ol><li>Tap the <b>Share</b> button in your browser (a square with an arrow pointing up). It may be under the <b>•••</b> menu.</li>' +
      '<li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>' +
      '<p>Games you\'ve already started in this browser may not carry over, so sign in on the app to keep posting scores.</p>' +
      '<button class="btn" type="button">Got it</button>';
    d.querySelector('button').onclick = function () { d.close(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { d.remove(); btn.focus(); });
    document.body.appendChild(d);
    d.showModal();
  }
})();

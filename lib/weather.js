/* Bluegrass Pixel Co. homepage: today's date in the hero, and the weather if you ask for it.
   Nothing is looked up until somebody taps the button. The spot is rounded to about 7 miles before it goes to the
   National Weather Service (api.weather.gov), and it is remembered only on this device. */
(function () {
  'use strict';
  var hero = document.getElementById('top'), box = document.getElementById('today');
  if (!hero || !box) return;
  var KEY = 'bp-weather', API = 'https://api.weather.gov/', FRESH = 20 * 60e3;
  var get = function () { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  var set = function (v) { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };

  /* ---- the date ---- */
  var day = el('time', 'day'), out = el('span', 'wx'); out.setAttribute('aria-live', 'polite');
  box.append(day, out); box.hidden = false;
  function date() { var d = new Date(), s = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); if (day.textContent !== s) { day.textContent = s; day.dateTime = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); } }
  date();

  /* ---- little pixel pictures ---- */
  var INK = { y: '#ffd23f', o: '#ffb02e', w: '#ffffff', g: '#b9cddb', d: '#8fa9bd', b: '#6fc0ff', m: '#fff0b8', z: '#ffd23f' };
  var PIC = {
    sun: ['.....y......', '.y...y...y..', '..y.....y...', '....yyy.....', '...yyyyy....', 'yy.yyyyy.yy.', '...yyyyy....', '....yyy.....', '..y.....y...', '.y...y...y..', '.....y......'],
    moon: ['....mmmm....', '...mmm......', '..mmm.....w.', '..mmm.......', '..mmm..w....', '..mmm.......', '..mmmm......', '...mmmm..m..', '....mmmmmm..', '......mmm...'],
    part: ['......y.....', '...y.....y..', '.....yyy....', '....yyyyy.y.', '..wwwyyyy...', '.wwwwwwyy...', 'wwwwwwwwww..', 'wwwwwwwwwww.', 'ggggggggggg.', '............'],
    cloud: ['............', '....www.....', '...wwwww....', '..wwwwwwww..', '.wwwwwwwwww.', 'wwwwwwwwwwww', 'wwwwwwwwwwww', 'gggggggggggg', '.gggggggggg.', '............'],
    rain: ['....www.....', '..wwwwwww...', '.wwwwwwwwww.', 'wwwwwwwwwwww', 'gggggggggggg', '............', '..b...b...b.', '.b...b...b..', '............', '...b...b....', '..b...b.....'],
    snow: ['....www.....', '..wwwwwww...', '.wwwwwwwwww.', 'wwwwwwwwwwww', 'gggggggggggg', '............', '..w...w...w.', '............', '....w...w...', '............', '..w...w...w.'],
    storm: ['....ddd.....', '..ddddddd...', '.dddddddddd.', 'dddddddddddd', 'gggggggggggg', '.....zz.....', '....zz......', '...zzzz..b..', '.b...zz.b...', '....zz......', '....z.......'],
    fog: ['............', '..wwwwwww...', '............', '.ggggggggg..', '............', 'wwwwwwwwwww.', '............', '..gggggggg..', '............', '.wwwwwww....']
  };
  function pic(k) {
    var L = PIC[k] || PIC.cloud, s = '';
    L.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (INK[r[x]]) s += '<rect x="' + x + '" y="' + y + '" width="1.04" height="1.04" fill="' + INK[r[x]] + '"/>'; });
    var i = el('i', 'ic'); i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<svg viewBox="0 0 12 11" shape-rendering="crispEdges">' + s + '</svg>'; return i;
  }
  /* what the forecast words mean to us; a small chance of rain is still just a cloud */
  function kind(t, sun, wet) {
    t = String(t).toLowerCase(); var r = /thunder/.test(t) ? 'storm' : /snow|flurr|sleet|wintry|ice/.test(t) ? 'snow' : /rain|shower|drizzle/.test(t) ? 'rain' : '';
    if (r && wet >= 45) return r;
    if (/fog|haze|smoke|mist/.test(t)) return 'fog';
    if (r || /partly|mostly (sunny|clear)/.test(t)) return r ? 'cloud' : sun ? 'part' : 'moon';
    return /cloud|overcast/.test(t) ? 'cloud' : sun ? 'sun' : 'moon';
  }

  /* ---- rain and snow over the hero, in the same chunky pixels as the sky ---- */
  var cv = null, g, P = [], mode = '', raf = 0, last = 0, seen = true, PX = 4, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fall(k) {
    mode = k === 'storm' ? 'rain' : k === 'rain' || k === 'snow' ? k : ''; if (calm) mode = '';
    if (!mode) { if (cv) cv.hidden = true; return; }
    if (!cv) {
      cv = el('canvas', 'fall'); cv.setAttribute('aria-hidden', 'true'); hero.insertBefore(cv, hero.querySelector('.wrap')); g = cv.getContext('2d'); addEventListener('resize', size);
      if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(hero); document.addEventListener('visibilitychange', go);
    }
    cv.hidden = false; size(); go();
  }
  function size() { if (!mode) return; cv.width = Math.ceil(hero.clientWidth / PX); cv.height = Math.ceil(hero.clientHeight / PX); P = []; var n = Math.min(170, cv.width * cv.height / (mode === 'snow' ? 420 : 520)); for (var i = 0; i < n; i++) P.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, s: .6 + Math.random() * .7, p: Math.random() * 6 }); }
  function go() { if (!raf && mode && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(step); } }
  function step(t) {
    raf = 0; if (!mode || !seen || document.hidden) return; raf = requestAnimationFrame(step); if (t - last < 40) return; var dt = Math.min(.1, last ? (t - last) / 1000 : .04); last = t;
    g.clearRect(0, 0, cv.width, cv.height); var sn = mode === 'snow'; g.fillStyle = sn ? 'rgba(255,255,255,.75)' : 'rgba(160,200,230,.5)';
    for (var i = 0; i < P.length; i++) { var q = P[i]; q.y += (sn ? 9 : 85) * q.s * dt; q.x += sn ? Math.sin(t / 900 + q.p) * 3 * dt : -14 * q.s * dt; if (q.y > cv.height) { q.y = -3; q.x = Math.random() * (cv.width + 20); } if (q.x < 0) q.x += cv.width; g.fillRect(q.x | 0, q.y | 0, 1, sn ? 1 : 3); }
  }

  /* ---- tell the yard (lib/yard.js) what it's like outside, so the sky and the people in it can match ----
     phase comes from how high the sun is over the rounded spot: day, dusk (sunrise too) or night.
     Add ?weather=rain to the address to try one: sun, part, cloud, rain, storm, snow or fog, with &time=day, dusk or night, &wind=25 or &temp=20 */
  var q = function (k) { return (location.search.match(new RegExp('[?&]' + k + '=(\\w+)')) || [])[1]; }, TRY = PIC[q('weather')] && q('weather') !== 'moon' ? { k: q('weather'), phase: /^(day|dusk|night)$/.test(q('time')) ? q('time') : 'day', wind: +q('wind') || 4, t: q('temp') ? +q('temp') : q('weather') === 'snow' ? 28 : 62 } : null, told = '';
  function phase(a, o) { var R = Math.PI / 180, d = new Date(), n = (d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5, b = 2 * Math.PI * (n - 81) / 364, eq = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b), dec = 23.45 * Math.sin(b) * R, hr = (d.getUTCHours() + d.getUTCMinutes() / 60 + o / 15 + eq / 60 - 12) * 15 * R, h = Math.asin(Math.sin(a * R) * Math.sin(dec) + Math.cos(a * R) * Math.cos(dec) * Math.cos(hr)) / R; return h > 8 ? 'day' : h > -6 ? 'dusk' : 'night'; }
  function tell(d) { var s = get(), w = TRY || (d && s && typeof s.a === 'number' ? { k: d.k, phase: phase(s.a, s.o), wind: d.v || 0, t: d.t } : null), j = JSON.stringify(w); if (j === told) return; told = j; window.bpWeather = w; dispatchEvent(new CustomEvent('bp-weather', { detail: w })); }

  /* ---- what the line says ---- */
  function button(t, f, c) { var b = el('button', c || '', t); b.type = 'button'; b.onclick = f; return b; }
  function ask(msg) { out.replaceChildren(); if (msg) out.append(el('span', '', msg)); out.append(button(msg ? 'Try again' : 'Show my weather', locate, 'go')); fall(TRY ? TRY.k : ''); tell(null); }
  function say(t) { out.replaceChildren(el('span', '', t)); }
  function show(d) {
    var x = el('span', '', d.c + ': ' + d.t + '°, ' + d.w.toLowerCase()), y = el('span', 'hl', 'High ' + d.h + '°, low ' + d.l + '°'), off = button('Turn off', function () { set(null); ask(); }, 'off'); off.setAttribute('aria-label', 'Turn off the weather');
    out.replaceChildren(pic(d.k), x, y, off); fall(TRY ? TRY.k : d.k); tell(d);
  }

  /* ---- looking it up ---- */
  function locate() {
    if (!navigator.geolocation) return ask('This browser cannot share a location.');
    say('Your browser will ask to share your location.');
    navigator.geolocation.getCurrentPosition(function (p) { var s = { a: Math.round(p.coords.latitude * 10) / 10, o: Math.round(p.coords.longitude * 10) / 10 }; set(s); look(s, true); },
      function (e) { ask(e.code === 1 ? 'Location is off. You can allow it in your browser settings.' : 'We could not find your location.'); }, { maximumAge: 36e5, timeout: 15000 });
  }
  function pull(u) { var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 12000); return fetch(u, c ? { signal: c.signal } : {}).then(function (r) { clearTimeout(t); if (!r.ok) { var e = new Error('http'); e.status = r.status; throw e; } return r.json(); }); }
  function look(s, loud) {
    if (loud) say('Looking out the window...');
    var place;
    return pull(API + 'points/' + s.a + ',' + s.o).then(function (r) {
      var q = r.properties, c = q.relativeLocation.properties; place = c.city + ', ' + c.state; var u = String(q.forecastHourly); if (u.indexOf(API) !== 0) throw 0; return pull(u);
    }).then(function (r) {
      var L = r.properties.periods.filter(function (p) { return new Date(p.endTime) > new Date(); }).slice(0, 24), n = L[0], T = L.map(function (p) { return p.temperature; });
      var d = { t: n.temperature, w: n.shortForecast, v: Math.max.apply(0, (String(n.windSpeed).match(/\d+/g) || [0]).map(Number)), c: place, h: Math.max.apply(0, T), l: Math.min.apply(0, T), k: kind(n.shortForecast, n.isDaytime, n.probabilityOfPrecipitation && n.probabilityOfPrecipitation.value || 0) };
      if (typeof d.t !== 'number') throw 0; var now = get(); if (!now) return; /* turned off while we were looking */ s.at = Date.now(); s.d = d; set(s); show(d);
    }).catch(function (e) { if (!get()) return; if (e && e.status === 404) { set(null); ask('Sorry, the weather only covers the U.S. for now.'); } else if (loud || !s.d) ask('The weather service did not answer.'); });
  }
  var old = get();
  if (old && typeof old.a === 'number' && typeof old.o === 'number') { if (old.d && Date.now() - old.at < 3 * 36e5) show(old.d); if (!(Date.now() - old.at < FRESH)) look(old, !old.d || Date.now() - old.at >= 3 * 36e5); } else ask();
  setInterval(function () { date(); var s = get(); if (s && s.d) tell(s.d); if (s && !document.hidden && Date.now() - (s.at || 0) > FRESH) look(s, false); }, 60e3);
})();

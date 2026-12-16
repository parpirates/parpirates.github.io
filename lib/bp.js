/* Bluegrass Pixel Co. shared account + leaderboard helper.
   Used by the homepage and every game. Guests never download the account library. */
(function () {
  var URL = 'https://qvpbfneywarjreoiwyta.supabase.co';
  var KEY = 'sb_publishable_1myZnt1_MUn8gIvxPfPfrQ_mtvVjthE';
  var STORE = 'sb-qvpbfneywarjreoiwyta-auth-token';
  var client = null, loading = null;

  function hasSession() {
    try { return !!localStorage.getItem(STORE); } catch (e) { return false; }
  }
  function load() {
    if (client) return Promise.resolve(client);
    if (loading) return loading;
    loading = new Promise(function (ok, bad) {
      function make() { client = window.supabase.createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } }); ok(client); }
      if (window.supabase && window.supabase.createClient) return make();
      var s = document.createElement('script'); s.src = '/lib/supabase.js'; s.onload = make; s.onerror = bad; document.head.appendChild(s);
    });
    return loading;
  }

  /* Username filter (the database runs the same check, so this is just for friendly messages) */
  var BAD_ANY = /(fuck|fuk|fck|phuk|shit|cunt|nigg|niga|fagg|faggot|bitch|biatch|whore|slut|porn|penis|vagina|pussy|dildo|retard|kike|wetback|tranny|nazi|hitler|kkk|jizz|twat|wank|bollock|horny|nude|naked|molest|pedo|incest|boob|tits|blowjob|handjob|cumshot|orgasm|erection|testicle|scrotum|semen|anus|rapist|killyourself|kys)/;
  var BAD_EXACT = ['ass','asses','arse','butt','cock','cum','dick','dik','sex','sexy','anal','rape','spic','chink','homo','fag','hoe','hoes','ho','damn','crap','piss','turd','poop','balls','nut','nuts','gay','lesbo','dyke','coon','gook','jap','negro','kill','die','suicide','drugs','weed','meth','crack','admin','administrator','moderator','mod','mods','staff','support','official','owner','system','root','bluegrasspixel','bluegrass','pixel'];
  function collapse(s) { return s.replace(/(.)\1+/g, '$1'); }
  function nameOk(u) {
    if (!/^[A-Za-z0-9_]{3,16}$/.test(u || '')) return false;
    var n = u.toLowerCase().replace(/[01345789]/g, function (d) { return 'oi?eas?tbg'['0123456789'.indexOf(d)]; });
    var letters = n.replace(/[^a-z]/g, ''), c = collapse(letters);
    if (BAD_ANY.test(letters) || BAD_ANY.test(c)) return false;
    if (BAD_EXACT.indexOf(letters) >= 0 || BAD_EXACT.indexOf(c) >= 0) return false;
    var toks = n.replace(/[^a-z]+/g, ' ').split(' ');
    for (var i = 0; i < toks.length; i++) {
      if (toks[i] && (BAD_EXACT.indexOf(toks[i]) >= 0 || BAD_EXACT.indexOf(collapse(toks[i])) >= 0)) return false;
    }
    return true;
  }

  /* Save a finished game's score. Resolves to 'saved', 'guest', 'skipped' or 'error'. */
  function submit(game, score) {
    if (score == null || !isFinite(score)) return Promise.resolve('skipped');
    if (!hasSession()) return Promise.resolve('guest');
    return load().then(function (sb) {
      return sb.auth.getSession().then(function (r) {
        var s = r.data && r.data.session;
        if (!s) return 'guest';
        return sb.from('scores').insert({ user_id: s.user.id, game: game, score: Math.round(score * 10) / 10 })
          .then(function (res) { return res.error ? 'error' : 'saved'; });
      });
    }).catch(function () { return 'error'; });
  }

  function leaderboard(game, lim) {
    return load().then(function (sb) {
      return sb.rpc('leaderboard', { g: game, lim: lim || 10 }).then(function (r) { return r.error ? [] : r.data; });
    });
  }
  function games() {
    return load().then(function (sb) {
      return sb.from('games').select('id,label,unit,lower_is_better').order('label').then(function (r) {
        /* renamed game: the id stays the same so everyone keeps their scores */
        var d = r.error ? [] : r.data; d.forEach(function (g) { if (g.id === 'pong') g.label = 'Firefly Rally'; });
        return d.sort(function (a, b) { return a.label < b.label ? -1 : a.label > b.label ? 1 : 0; });
      });
    });
  }

  /* Game progress for signed-in players. Only the player can read or change their own. */
  function getSave(game) {
    if (!hasSession()) return Promise.resolve(null);
    return load().then(function (sb) {
      return sb.auth.getSession().then(function (r) {
        var s = r.data && r.data.session;
        if (!s) return null;
        return sb.from('saves').select('data').eq('game', game).eq('user_id', s.user.id).maybeSingle().then(function (q) {
          return { user: s.user.id, data: q.data ? q.data.data : null, error: !!q.error };
        });
      });
    });
  }
  function putSave(game, data) {
    if (!hasSession()) return Promise.resolve('guest');
    return load().then(function (sb) {
      return sb.auth.getSession().then(function (r) {
        var s = r.data && r.data.session;
        if (!s) return 'guest';
        return sb.from('saves').upsert({ user_id: s.user.id, game: game, data: data, updated_at: new Date().toISOString() }, { onConflict: 'user_id,game' })
          .then(function (res) { return res.error ? 'error' : 'saved'; });
      });
    }).catch(function () { return 'error'; });
  }

  window.BP = { getSave: getSave, putSave: putSave, load: load, hasSession: hasSession, nameOk: nameOk, submit: submit, leaderboard: leaderboard, games: games, URL: URL, KEY: KEY };
})();

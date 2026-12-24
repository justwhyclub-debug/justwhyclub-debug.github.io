/* Gramofón v izbe: klik položí ramienko a pustí Spotify playlist Just Why Club.
   PLAYLIST = odkaz na playlist (https://open.spotify.com/playlist/…). Spotify sa načíta až po kliknutí. */
(function () {
  var PLAYLIST = 'https://open.spotify.com/playlist/6JCEHH7uBLea8ggeMXrdCd';
  var $ = function (i) { return document.getElementById(i); }, B = document.body, bt = $('h-gramo'), tip = bt.querySelector('.tip'), pl = $('pl'), msg = $('plm'), stop = $('pls'), hall = $('k-hall');
  var id = (PLAYLIST.match(/playlist[\/:](\w+)/) || PLAYLIST.match(/^(\w{22})$/) || [])[1], ctl = null, loading = false, want = false, playing = false, held = false, tm = 0, mt = 0;
  function ui() {
    bt.classList.toggle('arm', want); bt.classList.toggle('spin', want && playing); B.classList.toggle('music', want);
    bt.setAttribute('aria-pressed', want); tip.textContent = want ? 'Stop the music' : 'Play our playlist';
  }
  /* telefón: keď hudba hrá, prehrávač sa zbalí na tlačidlo Music off, aby nezakrýval izbu */
  function mini(v) { clearTimeout(mt); if (!v) { B.classList.remove('plmin'); return; } mt = setTimeout(function () { if (want && playing && (innerWidth <= 760 || innerHeight <= 500)) B.classList.add('plmin'); }, 2500); }
  function wait() { clearTimeout(tm); msg.textContent = 'Putting the record on'; tm = setTimeout(function () { if (want && !playing) msg.textContent = 'Press play in the player'; }, 5000); }
  function load() {
    if (loading) return; loading = true;
    window.onSpotifyIframeApiReady = function (api) {
      api.createController($('plf'), { uri: 'spotify:playlist:' + id, width: '100%', height: innerWidth <= 760 ? 80 : 152 }, function (c) {
        ctl = c;
        c.addListener('ready', function () { if (want && !held) c.play(); });
        c.addListener('playback_update', function (e) {
          var on = !e.data.isPaused; if (on === playing) return; playing = on;
          if (on && hall.classList.contains('on')) { held = true; c.pause(); }
          if (on) { want = true; clearTimeout(tm); msg.textContent = 'Now playing'; mini(true); } else if (want) msg.textContent = 'Paused';
          ui();
        });
      });
    };
    var s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
    s.onerror = function () { loading = false; s.remove(); clearTimeout(tm); msg.textContent = 'Spotify did not load. Try again.'; want = false; ui(); };
    document.head.appendChild(s);
  }
  function on() { want = true; pl.classList.add('on'); if (!id) { msg.textContent = 'Our playlist is coming soon'; ui(); return; } wait(); ui(); if (ctl) ctl.resume(); else load(); }
  function off() { want = held = false; clearTimeout(tm); mini(false); if (ctl) ctl.pause(); pl.classList.remove('on'); ui(); }
  bt.onclick = function () { if (want) off(); else on(); };
  stop.onclick = $('plx').onclick = function () { off(); if (!B.classList.contains('away')) bt.focus({ preventScroll: true }); };
  /* počas filmu hudba stíchne, po filme pokračuje */
  new MutationObserver(function () {
    var f = hall.classList.contains('on');
    if (f && want && playing && !held) { held = true; ctl.pause(); }
    else if (!f && held) { held = false; if (want) ctl.resume(); }
  }).observe(hall, { attributes: true, attributeFilter: ['class'] });
  ui();
})();

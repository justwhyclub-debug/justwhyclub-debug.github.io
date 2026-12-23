/* Izba podľa hodín návštevníka a Mr. Why v pokladni. Skúška: ?hour=22.5 alebo ?hour=12 v adrese. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, B = document.body, noc = $('noc'), lamp = $('h-lamp'), win = $('win'), why = $('h-why');
  var q = /[?&]hour=([\d.]+)/.exec(location.search), hr = q ? +q[1] : new Date().getHours() + new Date().getMinutes() / 60, dark = hr >= 22.5 || hr < 7, late = hr >= 23 || hr < 7;

  function light(m) {
    if (m) noc.src = 'jwc/izba/vecer.svg?b=2';
    B.classList.toggle('dark', !!m); lamp.setAttribute('aria-pressed', !!m); lamp.setAttribute('aria-label', m ? 'Lamp: turn all the lights on' : 'Lamp: turn the lights down');
  }
  light(dark);
  lamp.onclick = function () { light(!B.classList.contains('dark')); };

  /* Mr. Why: kresba je tá istá ako v pokladni zblízka */
  var g = $('k-seller'); win.innerHTML = '<svg viewBox="' + g.getAttribute('viewBox') + '">' + g.innerHTML + '</svg><i>z</i><i>z</i><i>z</i>';
  var IDLE = 40000, last = Date.now(), boo = 0, lean = 0, raf = 0, mx = 0;
  function sleep(fast) { win.classList.remove('boo'); win.classList.toggle('now', !!fast); win.classList.add('sleep'); why.hidden = false; }
  function wake(scare) {
    last = Date.now(); if (!win.classList.contains('sleep')) return;
    win.classList.remove('sleep', 'now'); why.hidden = true;
    if (scare) { win.classList.add('boo'); clearTimeout(boo); boo = setTimeout(function () { win.classList.remove('boo'); }, 1000); }
  }
  why.onclick = function () { wake(true); $('h-booth').focus({ preventScroll: true }); };
  /* keď si niekto vypýta lístok, spať nemôže */
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.film, .post, #h-booth')) wake(true); }, true);
  function alive() { last = Date.now(); }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, alive, { passive: true }); });
  $('room').addEventListener('scroll', alive, { passive: true });
  addEventListener('pointermove', function (e) {
    last = Date.now(); if (e.pointerType !== 'mouse' || raf || B.classList.contains('away') || win.classList.contains('sleep')) return; mx = e.clientX;
    raf = requestAnimationFrame(function () { raf = 0; var r = win.getBoundingClientRect(), l = Math.round(Math.max(-5, Math.min(5, (mx - r.left - r.width / 2) / innerWidth * 13))); if (l !== lean) { lean = l; win.style.setProperty('--l', l); } });
  }, { passive: true });
  setInterval(function () {
    if (document.hidden || B.classList.contains('away') || B.classList.contains('hastk') || document.querySelector('dialog[open]')) { last = Date.now(); return; }
    if (Date.now() - last > IDLE && !win.classList.contains('sleep')) sleep();
  }, 2000);
  if (late) sleep(true);
})();

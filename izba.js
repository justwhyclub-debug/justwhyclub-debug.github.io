/* House of Why: všetko sa deje v izbe. Klik na kufrík priblíži sedačku a kufrík sa otvorí na nej, spis sa položí
   na stolík a doska stolíka vyplní obrazovku. Žurnál leží na tom istom stolíku.
   Pohľady majú adresu (#archive, #journal, #cinema), takže funguje aj tlačidlo Späť v prehliadači. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, B = document.body, room = $('room'), rm = $('rm'), first = $('first'), kino = $('kino'), back = $('back'), hall = $('k-hall'), dos = $('dos'), top = $('top'), scw = $('scw'), cs = $('case');
  var VW = 1680, VH = 860, now = '', from = null, W = 0, H = 0, K = 1, X0 = 0, Y0 = 0, BAR = 58, view = null;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = function () { return innerWidth <= 760; };
  var CINEMA = [838, 390, 1.9], DOOR = [1240, 420, 1.9], SEAT = [512, 590], CW = 172; /* päta kufríka na sedačke a jeho šírka */

  /* rohy dosky stolíka v súradniciach izby (rovnaký výpočet ako v spisy/lobby.js) */
  var TQ = [[-53, -38], [53, -38], [53, 38], [-53, 38]].map(function (p) {
    var c = Math.SQRT1_2, x = -157 + c * (p[0] + p[1]), z = 463 + c * (p[0] - p[1]), k = 900 / z; return [840 + x * k, 400 + 130 * k];
  });
  var TC = [0, 1].map(function (i) { return TQ.reduce(function (s, p) { return s + p[i]; }, 0) / 4; });

  function fit() {
    var w = room.clientWidth, h = room.clientHeight, s = Math.max(h / VH, w / VW), pan = small();
    BAR = room.offsetTop; K = s; W = VW * s; H = VH * s;
    X0 = pan ? 0 : (w - W) / 2; Y0 = Math.max(h - H, 0) + (h - H) * .15;
    rm.style.setProperty('--k', K.toFixed(3)); rm.style.width = W + 'px'; rm.style.height = H + 'px'; rm.style.left = X0 + 'px'; rm.style.top = Y0 + 'px';
    if (pan && !fit.done) { room.scrollLeft = W * .499 - w / 2; fit.done = 1; }
    if (film >= 0) trest();
    if (now) frame();
  }
  /* bod izby (ux, uy) dostane na miesto (px, py) v okne izby, k-krát zväčšený; okraj izby nikdy neukáže */
  function zoom(ux, uy, k, px, py) {
    var w = room.clientWidth, h = room.clientHeight, x = X0 - room.scrollLeft, tx, ty;
    if (px === undefined) { px = x + ux * K; py = Y0 + uy * K; }
    tx = Math.min(-x, Math.max(w - W * k - x, px - x - ux * K * k)); ty = Math.min(-Y0, Math.max(h - H * k - Y0, py - Y0 - uy * K * k));
    rm.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + k.toFixed(4) + ')';
    view = { x: x + tx, y: Y0 + ty + BAR, s: K * k };
  }
  /* bod izby → bod na obrazovke po dokončení priblíženia */
  function pt(ux, uy) { return [view.x + ux * view.s, view.y + uy * view.s]; }

  function frame() {
    var w = room.clientWidth, h = room.clientHeight;
    if (now === 'cinema') { var t = from === $('h-cinema') ? DOOR : CINEMA; zoom(t[0], t[1], t[2]); return; }
    if (now !== 'archive' && now !== 'journal') return;
    var cw = small() ? Math.min(w * .7, h * .42) : Math.min(h * .5, w * .32), k = cw / (CW * K);
    if (tableOn) zoom(TC[0], TC[1], k * 1.7, w / 2, h / 2);
    else zoom(SEAT[0], SEAT[1], k, w * .5, h * (small() ? .62 : .66));
    if (now === 'archive' && !tableOn) {
      var p = pt(SEAT[0], SEAT[1]); cs.style.setProperty('--w', cw.toFixed(1) + 'px');
      cs.style.left = p[0] + 'px'; cs.style.top = (p[1] - cw * .405) + 'px';
      window.JWC_case.fit();
    }
  }
  addEventListener('resize', fit);

  /* doska stolíka: z rohov na kresbe plynule na celú obrazovku */
  var tableOn = false, tp = 0, raf = 0;
  function mat(q, w, h) {
    var a = q[0], b = q[1], c = q[2], d = q[3], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1],
      n = x1 * y2 - x2 * y1, g = (sx * y2 - x2 * sy) / n, f = (x1 * sy - sx * y1) / n;
    return 'matrix3d(' + [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + f * d[0]) / h, (d[1] - a[1] + f * d[1]) / h, 0, f / h, 0, 0, 1, 0, a[0], a[1], 0, 1].map(function (v) { return v.toFixed(8); }).join(',') + ')';
  }
  function lay(els, p) {
    var w = innerWidth, h = innerHeight - BAR, m = 'none';
    if (p < 1) {
      var r = rm.getBoundingClientRect(), s = r.width / VW, e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, C = [[0, 0], [w, 0], [w, h], [0, h]];
      m = mat(TQ.map(function (q, i) { var x = r.left + q[0] * s, y = r.top - BAR + q[1] * s; return [x + (C[i][0] - x) * e, y + (C[i][1] - y) * e]; }), w, h);
    }
    els.forEach(function (el) { el.style.transform = m; el.style.opacity = Math.min(1, p * 6); el.style.visibility = p > 0 ? 'visible' : 'hidden'; });
  }
  function table(on, el, done) {
    var els = [top, el], p0 = tp, t0 = 0, dur = 780; cancelAnimationFrame(raf);
    tableOn = on; B.classList.toggle('ontable', on); if (now) frame();
    if (reduce) { tp = on ? 1 : 0; lay(els, tp); if (done) done(); return; }
    (function step(t) {
      if (t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / dur); tp = p0 + ((on ? 1 : 0) - p0) * k; lay(els, tp); if (k === 1) { if (done) done(); return; } }
      raf = requestAnimationFrame(step);
    })(0);
  }
  window.JWC_room = { pt: pt, table: table, center: TC, small: small };

  function inner() { return dos.classList.contains('open') || hall.classList.contains('on') || $('sc').classList.contains('writing'); }
  function show(v) {
    if (v === now) return;
    var was = now;
    if (was === 'journal') { if (!window.JWC_journal.close()) { history.replaceState(null, '', '#journal'); return; } }
    if (was === 'archive') window.JWC_case.reset();
    if (was === 'cinema') window.JWC_kino.leave();
    now = v; if (v && film >= 0) noTicket();
    var a = v === 'archive', j = v === 'journal';
    first.className = a ? 'on v-case' : j ? 'on v-journal' : '';
    kino.classList.toggle('on', v === 'cinema');
    first.inert = !(a || j); kino.inert = v !== 'cinema'; room.inert = !!v;
    B.classList.toggle('away', !!v); B.classList.toggle('near', a || j); B.classList.toggle('n-case', a); B.classList.toggle('n-journal', j);
    if (was === 'journal') table(false, scw);
    if (v) frame(); else rm.style.transform = '';
    if (v) {
      back.focus({ preventScroll: true });
      if (j) setTimeout(function () { if (now === 'journal') table(true, scw, function () { if (now === 'journal') window.JWC_journal.open(); }); }, reduce ? 0 : 480);
    } else if (from) { from.focus({ preventScroll: true }); from = null; }
  }
  function read() { var h = location.hash.slice(1); if (h === 'kino') h = 'cinema'; show(/^(archive|journal|cinema)$/.test(h) ? h : ''); }
  addEventListener('hashchange', read); addEventListener('popstate', read);

  function go(v, el) { from = el; location.hash = v; }
  $('h-case').onclick = function () { go('archive', this); };
  $('h-journal').onclick = $('h-box').onclick = function () { go('journal', this); };
  $('h-booth').onclick = function () { go('cinema', this); };
  $('h-cinema').onclick = function () { if (film >= 0) use(); else go('cinema', this); }; /* s lístkom v ruke rovno do sály */
  /* lístok priamo v izbe: film na tabuli alebo plagát → lístok z pokladne → potiahnuť do dverí kina (alebo naň kliknúť) */
  var tk = $('tkr'), th = $('tkh'), film = -1, TX = 840, TY = 548, dr = null, pan = 0;
  function ts() { return K * (small() ? .66 : .54); }
  function tput(x, y, r, k) { tk.style.left = x - 190 + 'px'; tk.style.top = y - 95 + 'px'; tk.style.transform = 'rotate(' + r + 'deg) scale(' + ts() * (k || 1) + ')'; }
  function trest() { tput(TX * K, TY * K, -3); th.style.left = TX * K + 'px'; th.style.top = TY * K + 95 * ts() + 44 + 'px'; }
  function give(i) {
    film = i; dr = null; B.classList.add('hastk'); th.textContent = small() ? 'Tap your ticket' : 'Drag it to the cinema or click it';
    document.querySelectorAll('.film').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
    tk.className = 'tk on'; tk.innerHTML = window.JWC_kino.ticket(window.JWC_kino.films[i]); tk.style.clipPath = 'inset(100% -20px -20px -20px)'; tput(TX * K, 486 * K - 95 * ts(), 0); tk.offsetWidth;
    tk.classList.add('mv'); tk.style.clipPath = 'inset(-20px)'; trest();
    if (small()) room.scrollTo({ left: ST[1][0] * K - room.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  }
  function noTicket() { film = -1; dr = null; B.classList.remove('hastk', 'hotdoor'); tk.className = 'tk'; document.querySelectorAll('.film').forEach(function (b) { b.setAttribute('aria-pressed', false); }); }
  function use() { var i = film; if (i < 0) return; tk.className = 'tk on mv'; tput(1243 * K, 470 * K, 0, .45); tk.style.opacity = 0; B.classList.remove('hotdoor');
    setTimeout(function () { tk.style.opacity = ''; noTicket(); go('cinema', $('h-cinema')); setTimeout(function () { if (now === 'cinema') window.JWC_kino.play(i); }, 60); }, reduce ? 0 : 380); }
  function door(x, y) { x /= K; y /= K; return x > 1140 && x < 1345 && y > 130 && y < 680; }
  function tmove() { var r = rm.getBoundingClientRect(), x = dr.cx - r.left, y = dr.cy - r.top; tput(x - dr.dx, y - dr.dy, 2, 1.06); dr.in = door(x, y); B.classList.toggle('hotdoor', dr.in); }
  /* telefón: pri okraji obrazovky sa izba posúva za lístkom */
  function edge() { if (!dr || dr.m < 6) { pan = 0; return; } var w = innerWidth, d = dr.cx > w - 56 ? 9 : dr.cx < 56 ? -9 : 0; if (d) { room.scrollLeft = Math.max(ST[0][0] * K - w / 2, Math.min(ST[2][0] * K - w / 2, room.scrollLeft + d)); tmove(); } pan = requestAnimationFrame(edge); }
  tk.onpointerdown = function (e) { if (e.button || film < 0) return; var r = rm.getBoundingClientRect(); dr = { cx: e.clientX, cy: e.clientY, x: e.clientX, y: e.clientY, dx: e.clientX - r.left - TX * K, dy: e.clientY - r.top - TY * K, m: 0 }; try { tk.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); };
  tk.onpointermove = function (e) { if (!dr) return; dr.cx = e.clientX; dr.cy = e.clientY; dr.m = Math.max(dr.m, Math.hypot(e.clientX - dr.x, e.clientY - dr.y)); if (dr.m < 6) return; tk.classList.remove('mv'); tk.classList.add('drag'); tmove(); if (small() && !pan) edge(); };
  tk.onpointerup = tk.onpointercancel = function (e) { if (!dr) return; var d = dr; dr = null; tk.classList.remove('drag'); tk.classList.add('mv'); B.classList.remove('hotdoor'); if (e.type === 'pointerup' && (d.m < 6 || d.in)) use(); else { trest(); if (small()) room.scrollTo({ left: ST[1][0] * K - room.clientWidth / 2, behavior: 'smooth' }); } };
  tk.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); use(); } };
  [].forEach.call(document.querySelectorAll('.post, .film'), function (b) { b.onclick = function () { give(+b.dataset.i); }; });
  /* telefón: tri zastávky v izbe a ukazovatele medzi nimi */
  var ST = [[500, 'Archive'], [838, 'Tickets'], [1292, 'Cinema']], sL = $('sL'), sR = $('sR');
  function at() { var c = (room.scrollLeft + room.clientWidth / 2) / K, b = 0; ST.forEach(function (s, i) { if (Math.abs(s[0] - c) < Math.abs(ST[b][0] - c)) b = i; }); return b; }
  function signs() { var i = at(), l = ST[i - 1], r = ST[i + 1]; sL.hidden = !l; sR.hidden = !r; if (l) sL.textContent = '← ' + l[1]; if (r) sR.textContent = r[1] + ' →'; }
  function step(d) { var s = ST[at() + d]; if (s) room.scrollTo({ left: s[0] * K - room.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); }
  sL.onclick = function () { step(-1); }; sR.onclick = function () { step(1); };
  room.addEventListener('scroll', signs, { passive: true });
  function home() { if (!now) return; show(''); if (!now) history.pushState(null, '', location.pathname + location.search); }
  back.onclick = home; window.JWC_home = home;
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !inner()) home(); }, true);
  first.inert = kino.inert = dos.inert = true;
  lay([top, dos, scw], 0); fit(); signs(); read();
})();

/* Otváracie oceľové skrinky v izbe. Ľavá: ziny na poličkách opreté o stenu, klik na zin = listovanie (zin.js sa načíta až vtedy).
   Pravá pod gramofónom: spí v nej Mr. Why, zľakne sa a zavrie si dvierka. Perspektíva je tá istá ako v spisy/lobby.js. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, K = '#17120e', B = document.body, O = window.JWC_ov, hid = $('hid'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var Z = [['why', 'Why', .70], ['satoyama', 'Satoyama', .705], ['samoa', 'Samoa', .72], ['india', 'India', .7727]], P0 = 'jwc/izba/zin-';
  function S(x, y, z) { var k = 900 / z; return [840 + x * k, 400 + (160 - y) * k]; }
  /* čiara s jemnou nerovnosťou, aby ladila s kresbou */
  function P(a, f, w, n) {
    var q = a.map(function (p) { return S(p[0], p[1], p[2]); }), d = 'M' + q[0].map(function (v) { return v.toFixed(1); });
    q.forEach(function (p, i) { var o = q[(i + 1) % q.length]; [.34, .68].forEach(function (t, j) { var e = w ? Math.sin((n || 1) * 7.3 + i * 2.7 + j * 1.9) * .9 : 0; d += 'L' + (p[0] + (o[0] - p[0]) * t + e).toFixed(1) + ' ' + (p[1] + (o[1] - p[1]) * t - e).toFixed(1); }); d += 'L' + o[0].toFixed(1) + ' ' + o[1].toFixed(1); });
    return '<path d="' + d + 'Z" fill="' + f + '"' + (w ? ' stroke="' + K + '" stroke-width="' + w + '" stroke-linejoin="round"' : '') + '/>';
  }
  function H(w, h, q) {
    var a = q[0], b = q[1], c = q[2], d = q[3], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], n = x1 * y2 - x2 * y1, g = (sx * y2 - x2 * sy) / n, f = (x1 * sy - sx * y1) / n;
    return 'matrix3d(' + [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + f * d[0]) / h, (d[1] - a[1] + f * d[1]) / h, 0, f / h, 0, 0, 1, 0, a[0], a[1], 0, 1].map(function (v) { return v.toFixed(8); }).join(',') + ')';
  }
  var svg = function (s) { return '<svg viewBox="0 0 1680 860" aria-hidden="true">' + s + '</svg>'; };
  function face(ax, z0, z1) { return [[ax, 71, z0], [ax, 71, z1], [ax, 16, z1], [ax, 16, z0]]; }
  function poly(ax, z0, z1) { return 'polygon(' + face(ax, z0, z1).map(function (p) { return S(p[0], p[1], p[2]).map(function (v) { return v.toFixed(1) + 'px'; }).join(' '); }).join(',') + ')'; }
  /* skrinka: ax = čelo, wx = zadná stena, z0 = vzdialenejší okraj; tlačidlo má presne tvar dvierok */
  function cabinet(id, label, ax, wx, z0, z1, inside) {
    var el = document.createElement('div'), b = document.createElement('button'), sl = 0, raf = 0;
    el.className = 'cab'; el.hidden = true;
    el.innerHTML = '<div class="in" style="clip-path:' + poly(ax, z0, z1) + '">' + svg(P(face(ax, z0, z1), '#2B1C14') + P([[wx, 69, z0], [wx, 69, z1], [wx, 18, z1], [wx, 18, z0]], '#3A271B', 1.5, 2) + P([[ax, 16, z0], [ax, 16, z1], [wx, 18, z1], [wx, 18, z0]], '#6E6A67', 1.5, 3) + P([[ax, 71, z0], [wx, 69, z0], [wx, 18, z0], [ax, 16, z0]], '#55504C', 1.5, 4)) + inside + '</div>' + svg(P(face(ax, z0, z1), 'none', 2.8, 5)) + '<div class="dr">' + svg('') + '</div>';
    hid.appendChild(el);
    b.id = id; b.className = 'cabd'; b.setAttribute('aria-label', label); b.style.clipPath = poly(ax, z0, z1);
    /* pod tabuľu s odkazmi, tá má prednosť */ hid.insertBefore(b, $('h-soc'));
    var g = el.querySelector('.dr svg'), a = ax + (ax < 0 ? 2.5 : -2.5);
    function draw() {
      el.hidden = sl < .3; if (el.hidden) return; var o = z0 - sl, q = function (u, v, c) { return P([[a, 68, o - u], [a, 68, o - v], [a, 18, o - v - 7], [a, 18, o - u - 7]], c); };
      g.innerHTML = '<g opacity=".3">' + P([[a, 14, o - 3], [a, 14, o - 64], [a, 11, o - 64], [a, 11, o - 3]], K) + '</g>' + P(face(a, o, o - 62), '#91908F', 2.8, 6) + q(12, 21, '#BDB6AE') + q(24, 27, '#6A7274') + P([[a, 60, o - 36], [a, 60, o - 50], [a, 63.5, o - 50], [a, 63.5, o - 36]], K);
    }
    function slide(to, ms, done) {
      cancelAnimationFrame(raf); var f = sl, t0 = 0; if (still) { sl = to; draw(); if (done) done(); return; }
      raf = requestAnimationFrame(function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); sl = f + (to - f) * e; draw(); if (k < 1) raf = requestAnimationFrame(step); else if (done) done(); });
    }
    return { el: el, b: b, slide: slide };
  }

  /* ---------- ľavá: ziny ---------- */
  var ax = -301, wx = -312, z0 = 498, z1 = 436, thumbs = Z.map(function (z, i) {
    var y = i < 2 ? 45 : 18.5, h = i === 3 ? 18 : 23, w = h * z[2] * 1.25, c = z0 - (i % 2 ? 45 : 18), H0 = 110 / z[2];
    return '<img src="' + P0 + z[0] + '-s.webp" alt="" style="width:110px;height:' + H0.toFixed(1) + 'px;transform:' + H(110, H0, [S(wx + 2, y + h, c + w / 2), S(wx + 2, y + h, c - w / 2), S(wx + 8, y, c - w / 2), S(wx + 8, y, c + w / 2)]) + '">';
  }).join('');
  var L = cabinet('h-zin', 'Open the cabinet: zines by Peter Hlinka', ax, wx, z0, z1, svg(P([[ax, 44, z0], [ax, 44, z1], [wx, 45, z1], [wx, 45, z0]], '#77726E', 1.5, 7) + P([[ax, 44, z0], [ax, 44, z1], [ax, 42, z1], [ax, 42, z0]], '#A9A5A1', 1.6, 8)) + thumbs);
  var d = document.createElement('dialog'), busy = false, reading = false, AJAR = 13; d.className = 'ov'; d.id = 'zn'; d.setAttribute('aria-label', 'Zines');
  function row(a) { return '<div class="rw">' + a.map(function (i) { var z = Z[i]; return '<button class="zc z' + i + '" data-i="' + i + '" aria-label="Read ' + z[1] + '"><span class="ln"><img data-src="' + P0 + z[0] + '.webp" width="460" height="' + Math.round(460 / z[2]) + '" alt=""></span><b>' + z[1] + '</b></button>'; }).join('') + '</div>'; }
  d.innerHTML = '<div class="shf">' + row([0, 1]) + row([2, 3]) + '</div><div class="zst" data-zin data-book data-base="ziny/" data-mail="justwhyclub@gmail.com"></div><button class="obk">← Back to the lobby</button>';
  B.appendChild(d); var st = d.querySelector('.zst'), bk = d.querySelector('.obk'), sel = null, ready = null;
  d.addEventListener('cancel', function (e) { if (reading) { e.preventDefault(); e.stopImmediatePropagation(); st.zin.close(); } });
  O.bind('zn'); bk.onclick = function () { if (reading) st.zin.close(); else O.close(d); };
  function ajar(ms) { L.slide(matchMedia('(max-width: 760px)').matches ? AJAR : 0, ms); }
  function load() { return ready = ready || new Promise(function (ok, no) { var s = document.createElement('script'); s.src = 'zin.js?v=15'; s.onload = ok; s.onerror = function () { ready = null; no(); }; B.appendChild(s); }); }
  d._after = function () { ajar(320); };
  L.b.onclick = function () {
    if (busy) return; busy = true; d.querySelectorAll('img[data-src]').forEach(function (m) { m.src = m.dataset.src; m.removeAttribute('data-src'); });
    L.slide(57, 380, function () { setTimeout(function () { busy = false; O.open(d, L.b); load().catch(function () {}); }, still ? 0 : 260); });
  };
  d.querySelectorAll('.zc').forEach(function (c) {
    c.onclick = function () { if (reading) return; reading = true; sel = c; load().then(function () { d.classList.add('rd'); bk.textContent = '← Back to the shelf'; st.zin.open(+c.dataset.i); }, function () { reading = false; }); };
  });
  st.addEventListener('zinclose', function () { reading = false; d.classList.remove('rd'); bk.textContent = '← Back to the lobby'; if (sel) sel.focus({ preventScroll: true }); });
  ajar(1);
  if (matchMedia('(hover: hover)').matches) { L.b.addEventListener('pointerenter', function () { if (!busy && !d.open) L.slide(9, 200); }); L.b.addEventListener('pointerleave', function () { if (!busy && !d.open) ajar(200); }); }

  /* ---------- pravá: Mr. Why ---------- */
  var bx = 255, vx = 267, y0 = 428, win = $('win'), pil = P([[261, 24, y0 - 3], [261, 27, y0 - 9], [261, 26, y0 - 22], [261, 18, y0 - 24], [261, 17, y0 - 4]], '#F4EFE3', 1.6, 9);
  var R = cabinet('h-nap', 'Open the cabinet under the gramophone', bx, vx, y0, 366, svg(pil) + '<img class="mw" src="jwc/izba/seller.webp" alt="" style="width:157px;height:325px">' + svg('<g class="zz"></g>'));
  var mw = R.el.querySelector('.mw'), zz = R.el.querySelector('.zz'), run = false;
  function put(cx, cy, h, rot) { var w = h * 157 / 325, r = rot * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), t = function (x, y) { return S(261, 43.5 - (cy + x * s + y * c), y0 - 31 - (cx + x * c - y * s)); }; mw.style.transform = H(157, 325, [t(-w / 2, -h / 2), t(w / 2, -h / 2), t(w / 2, h / 2), t(-w / 2, h / 2)]); }
  function zs(n) { return [[20, 44, 15], [27, 52, 20], [36, 60, 26]].slice(0, n).map(function (q) { var p = S(258, q[1], y0 - q[0]); return '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" font-size="' + q[2] + '">z</text>'; }).join(''); }
  function rays() { return [[8, 60, 3, 66], [8, 48, 2, 49], [52, 62, 57, 67], [53, 49, 59, 50]].map(function (l) { return '<path d="M' + S(258, l[1], y0 - l[0]) + 'L' + S(258, l[3], y0 - l[2]) + '"/>'; }).join(''); }
  R.b.onclick = function () {
    if (run) return; run = true; put(3, 12, 50, -80); zz.innerHTML = ''; win.classList.add('gone');
    var T = 2000, HOP = 480, t0 = 0, last = -1;
    R.slide(57, 380, function () {
      requestAnimationFrame(function step(t) {
        t0 = t0 || t; var e = t - t0;
        if (e < T) { var n = Math.min(3, Math.floor(e / 380)); if (n !== last) { last = n; zz.innerHTML = zs(n); } if (!still) put(3, 12 - Math.sin(e / 330) * .5, 50, -80); }
        else { if (last !== 9) { last = 9; zz.innerHTML = rays(); } var k = Math.min(1, (e - T) / HOP); put(0, 1 - (still ? 0 : Math.sin(k * Math.PI) * 5), 46, 7 - (still ? 0 : Math.sin(k * Math.PI * 3) * 4)); }
        if (e < T + HOP + 220) requestAnimationFrame(step);
        else R.slide(0, 190, function () { setTimeout(function () { win.classList.remove('gone'); run = false; }, 420); });
      });
    });
  };
  if (matchMedia('(hover: hover)').matches) { R.b.addEventListener('pointerenter', function () { if (!run) { put(3, 12, 50, -80); R.slide(9, 200); } }); R.b.addEventListener('pointerleave', function () { if (!run) R.slide(0, 200); }); }
})();

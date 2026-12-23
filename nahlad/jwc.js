/* Just Why Club – archív „Why“.
   Kufrík sa otvorí potiahnutím veka (alebo klikom), foldre sa dajú vyťahovať na stôl,
   klik na folder otvorí spis. Príbehy sú v poli FILES (texty sú návrhy, Peter prepíše). */
(function () {
  var F = "jwc/foto/";
  var FILES = window.JWC_FILES; /* spoločný zoznam s kinom: filmy.js */
  function src(p) { return (p.indexOf("/") > -1 ? p : F + p) + ".jpg"; }
  /* strieborná sponka */
  var CP = "M7 14V46a4 4 0 0 0 8 0V8a6 6 0 0 0-12 0V48a8 8 0 0 0 16 0V18";
  var CLIP = '<svg class="clip" viewBox="0 0 22 60" aria-hidden="true" fill="none" stroke-linecap="round"><path stroke="#17120e" stroke-width="5" d="' + CP + '"/><path stroke="#C3C8CD" stroke-width="3" d="' + CP + '"/><path stroke="#FFF" stroke-width="1" d="M6.4 16V44M14.4 10V30M2.4 12V34M18.4 24V44"/></svg>';

  var stage = document.getElementById("stage"), cs = document.getElementById("case"), lid = document.getElementById("lid"),
      fan = document.getElementById("fan"), gus = [].slice.call(document.querySelectorAll(".gus")), desk = document.getElementById("desk"), hint = document.getElementById("hint"), tag = document.getElementById("tag");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* obal spisu: mriežka s názvom, veľkosť písma sa prispôsobí dĺžke názvu */
  function coverArt(i) {
    var c = FILES[i].cover, n = Math.max(c.t[0].length, c.t[1].length), fs = Math.min(116, 730 / (.58 * n)), cw = fs * .58;
    var ind = c.t[1] && c.t[0].length <= c.t[1].length + 1 && n < 9 ? Math.round(cw * 2) : 0, wd = Math.max(c.t[0].length * cw, ind + c.t[1].length * cw);
    var x = Math.round(Math.max(386, Math.min(790, 36 + wd + 20)));
    function T(tx, X, Y, size, end) { return "<text x='" + X + "' y='" + Y + "'" + (size ? " style='font-size:" + size.toFixed(1) + "px;letter-spacing:-.02em'" : " class='sm'") + (end ? " text-anchor='end'" : "") + ">" + tx + "</text>"; }
    var y1 = 146 + 87 - (87 - fs * .7) / 2, h = "<path class='ln' d='M32 146H968V518H32M" + x + " 146V320M32 320H968M32 410H968M386 436V518'/><path class='ln thick' d='M32 436H968'/>";
    h += T(c.t[0], 28, c.t[1] ? y1 : 146 + 87 + fs * .35, fs) + (c.t[1] ? T(c.t[1], 28 + ind, y1 + 86, fs) : "") + T(c.k, 28, 405, 116);
    h += T("FILE", x + 14, 280) + T(("0" + (i + 1)).slice(-2), x + 14, 308) + T("JWC", 956, 308, 0, 1);
    c.p.forEach(function (t, k) { h += T(t, 32, 470 + k * 30); }); c.c.forEach(function (t, k) { h += T(t, 400, 470 + k * 30); }); c.y.forEach(function (t, k) { h += T(t, 956, 470 + k * 30, 0, 1); });
    return h;
  }

  /* tvar foldra: zadná doska so záložkou s plynulými ramenami a predná doska so zaoblenými rohmi */
  function folderArt(i) {
    var W = 1000, H = 548, m = 5, R = 36, r = 26, s = 34, top = 90, p = i % 4, x0 = [m, 262, 502, 726][p], x1 = [274, 498, 738, W - m][p], a = W - m, b = H - m;
    var left = p === 0 ? "M" + m + " " + (b - R) + "V" + (m + r) + "Q" + m + " " + m + " " + (m + r) + " " + m
      : "M" + m + " " + (b - R) + "V" + (top + R) + "Q" + m + " " + top + " " + (m + R) + " " + top + "H" + (x0 - s) + "C" + (x0 - 8) + " " + top + " " + (x0 - 12) + " " + m + " " + (x0 + s) + " " + m;
    var right = p === 3 ? "H" + (a - r) + "Q" + a + " " + m + " " + a + " " + (m + r)
      : "H" + (x1 - s) + "C" + (x1 + 12) + " " + m + " " + (x1 + 8) + " " + top + " " + (x1 + s) + " " + top + "H" + (a - R) + "Q" + a + " " + top + " " + a + " " + (top + R);
    var back = left + right + "V" + (b - R) + "Q" + a + " " + b + " " + (a - R) + " " + b + "H" + (m + R) + "Q" + m + " " + b + " " + m + " " + (b - R) + "Z";
    var open = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + W + " " + H + "' preserveAspectRatio='none'", ft = top + 32;
    var mask = 'url("data:image/svg+xml,' + encodeURIComponent(open + "><path d='" + back + "'/></svg>").replace(/'/g, "%27") + '")';
    return open + " class='art' aria-hidden='true'><path class='bk' d='" + back + "'/><rect class='fr' x='" + m + "' y='" + ft + "' width='" + (a - m) + "' height='" + (b - ft) + "' rx='" + R + "'/>" + coverArt(i) + "</svg>" +
      "<i class='grain' style='-webkit-mask-image:" + mask + ";mask-image:" + mask + "'></i>";
  }

  /* fotky zo spisov sa načítajú vopred, aby boli hotové pri otvorení */
  var pre = false;
  function preload() { if (pre) return; pre = true; FILES.forEach(function (f) { f.photos.concat(f.face).forEach(function (p) { new Image().src = src(p); }); }); }

  document.getElementById("fcount").textContent = "01 TO " + ("0" + FILES.length).slice(-2);

  /* harmonika: foldre s príbehmi + pár prázdnych prepážok */
  /* spisy stoja v harmonike odzadu dopredu; čím viac spisov, tým je kufrík plnší */
  var N = FILES.length, folds = [], STEP = Math.min(.1, .62 / Math.max(1, N - 1));
  for (var i = 0; i < N; i++) {
    var f = document.createElement("div"), u = i / Math.max(1, N - 1);
    f.className = "fold";
    f.style.setProperty("--z", "calc(var(--d) * " + (-.3 + i * STEP).toFixed(3) + ")");
    f.style.setProperty("--k", N - 1 - i);
    f.style.setProperty("--lean", (2 + u * 4).toFixed(1) + "deg");
    f.style.setProperty("--tx", [2, 26, 50, 74][i % 4] + "%");
    f.innerHTML = folderArt(i) + '<div class="tab">' + FILES[i].name + '</div>';
    f.dataset.i = i; bindFold(f);
    fan.appendChild(f); folds.push(f);
  }

  /* veko: --o 0 = zavreté, 1 = otvorené; harmonika ide za vekom */
  var o = 0, anim = null, goal = 0; /* goal: kam veko práve ide */
  function setO(v) {
    o = Math.max(0, Math.min(1, v));
    var o2 = Math.max(0, (o - .35) / .65);
    cs.style.setProperty("--o", o);
    cs.style.setProperty("--o2", o2);
    /* bočná harmonika: zadná hrana stojí, predná ide s naklonenou prednou stenou */
    var bd = cs.querySelector(".body"), w = bd.offsetWidth, hh = bd.offsetHeight, d = w * .26, a = o2 * 28 * Math.PI / 180;
    /* harmonika je len klin medzi pevnou bočnou stenou a naklonenou prednou stenou */
    var poly = "polygon(0 100%, 0 0, " + (d + hh * Math.sin(a)).toFixed(1) + "px " + (hh * (1 - Math.cos(a))).toFixed(1) + "px, " + d.toFixed(1) + "px 100%)";
    gus.forEach(function (g) { g.style.clipPath = poly; });
    folds.forEach(function (f) { f.style.setProperty("--o2", Math.max(0, (o - .35) / .65)); });
    if (o > .15) preload();
    stage.classList.toggle("open", o > .6); hint.textContent = o > .6 ? "Take a file" : "Open the case";
  }
  function tweenO(to, dur) {
    cancelAnimationFrame(anim); goal = to; if (reduce) return setO(to);
    var from = o, t0 = performance.now(); dur = dur || 700;
    (function step(t) { var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); setO(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(step); })(t0);
  }
  window.__jwcSet = setO; /* len na kontrolu náhľadov */
  cs.addEventListener("mouseenter", function () { if (o < .05 && goal < .05) tweenO(.07, 300); });
  cs.addEventListener("mouseleave", function () { if (o < .1 && goal < .1 && !dragLid) tweenO(0, 300); });

  var dragLid = null;
  lid.addEventListener("pointerdown", function (e) {
    /* prst: prehliadač niekedy trafí veko za spisom, hoci navrchu je spis */
    var hit = o > .6 && document.elementFromPoint(e.clientX, e.clientY), fo = hit && hit.closest(".fold"); if (fo) { fo._grab(e); return; }
    dragLid = { y: e.clientY, o: o, moved: 0 }; try { lid.setPointerCapture(e.pointerId); } catch (_) {} lid.classList.add("drag"); cancelAnimationFrame(anim); e.preventDefault();
  });
  lid.addEventListener("pointermove", function (e) {
    if (!dragLid) return;
    var dy = dragLid.y - e.clientY; dragLid.moved = Math.max(dragLid.moved, Math.abs(dy));
    setO(dragLid.o + dy / (cs.querySelector(".body").offsetHeight * 1.1));
  });
  lid.addEventListener("pointercancel", function () { if (dragLid) { dragLid = null; lid.classList.remove("drag"); tweenO(o > .5 ? 1 : 0, 400); } });
  lid.addEventListener("pointerup", function () {
    if (!dragLid) return; lid.classList.remove("drag");
    var s = dragLid; dragLid = null;
    var target = s.moved < 5 ? (s.o > .5 ? 0 : 1) : (s.o > .5 ? (o < .8 ? 0 : 1) : (o > .25 ? 1 : 0));
    if (target === 0) closeArchive(); else tweenO(1, 750);
  });
  lid.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (o > .5) closeArchive(); else tweenO(1, 750); } });
  /* zavretý kufrík sa otvorí aj klikom na jeho prednú stranu */
  cs.querySelector(".body").addEventListener("click", function () { if (o < .5) tweenO(1, 750); });
  lid.tabIndex = 0; lid.setAttribute("role", "button"); lid.setAttribute("aria-label", "Open or close the archive");

  /* štítok pri kurzore */
  function showTag(file, x, y) { tag.innerHTML = file.name + "<em>" + file.kind + "</em>"; tag.style.left = x + "px"; tag.style.top = y + "px"; tag.classList.add("on"); }
  function hideTag() { tag.classList.remove("on"); }

  /* folder: ťahaj von na stôl, klik = otvor spis */
  function bindFold(f) {
    var file = FILES[+f.dataset.i], st = null;
    f.addEventListener("pointermove", function (e) { if (!st && stage.classList.contains("open")) showTag(file, e.clientX, e.clientY); });
    f.addEventListener("pointerleave", function () { if (!st) hideTag(); });
    f._grab = function (e) {
      if (!stage.classList.contains("open")) return;
      if (e.button || st) return;
      /* vonku je vždy len jeden spis; ak by niektorý ostal visieť, vráti sa do kufríka */
      if (Object.keys(loose).length) { Object.keys(loose).forEach(function (k) { if (cur < 0 && !loose[k]._t) putBack(loose[k]); }); return; }
      st = { id: e.pointerId,  x: e.clientX, y: e.clientY, loose: null, moved: 0, out: cs.querySelector(".body").offsetHeight * .62 };
      try { f.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); hideTag();
      f.classList.remove("settle"); f.classList.add("pulling");
      /* počas ťahania počúva celé okno, takže sa spis nestratí, ani keď myš vybehne mimo */
      addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", cancel); addEventListener("blur", cancel);
    };
    f.addEventListener("pointerdown", f._grab);
    function end() { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", cancel); removeEventListener("blur", cancel); }
    function move(e) {
      if (!st || e.pointerId !== st.id) return;
      if (e.pointerType === "mouse" && e.buttons === 0) { up(e); return; } /* tlačidlo bolo pustené mimo okna */
      st.moved = Math.max(st.moved, Math.hypot(e.clientX - st.x, e.clientY - st.y));
      if (st.loose) { place(st.loose, e.clientX - st.loose._gx, e.clientY - st.loose._gy); hover(e.clientX, e.clientY); return; }
      /* najprv spis vychádza z kufríka hore; s odporom, aby to trvalo */
      var up = Math.max(0, st.y - e.clientY), pull = up * .8;
      f.style.setProperty("--pull", pull + "px");
      if (pull > st.out || (up > 30 && Math.abs(e.clientX - st.x) > 160)) {
        var r = f.querySelector(".tab").getBoundingClientRect();
        st.loose = makeLoose(+f.dataset.i, e.clientX, e.clientY, r);
        f.classList.remove("pulling"); f.style.setProperty("--pull", "0px"); f.style.visibility = "hidden";
      }
    }
    function up(e) {
      if (!st || e.pointerId !== st.id) return; end(); var l = st.loose, s = st; st = null;
      if (!l) {
        f.classList.remove("pulling"); f.classList.add("settle"); f.style.setProperty("--pull", "0px");
        if (s.moved < 8) { var q = f.querySelector(".tab").getBoundingClientRect(), n = makeLoose(+f.dataset.i, q.left + q.width / 2, q.top + q.height / 2); f.style.visibility = "hidden"; n.offsetWidth; toTable(n); }
        return;
      }
      l.classList.remove("drag"); drop(l, e.clientX, e.clientY);
    }
    function cancel(e) {
      if (!st || (e.pointerId !== undefined && e.pointerId !== st.id)) return; end(); var l = st.loose; st = null; cs.classList.remove("target");
      f.classList.remove("pulling"); f.classList.add("settle"); f.style.setProperty("--pull", "0px"); if (l) putBack(l);
    }
  }
  var loose = {};
  var CASE_POSE = { rx: -10, ry: 40, s: .82 };
  function pose(l, p) { ["rx", "ry", "rz", "s"].forEach(function (k) { if (p[k] !== undefined) l.style.setProperty("--" + k, p[k] + (k === "s" ? "" : "deg")); }); }
  function makeLoose(i, x, y) {
    var file = FILES[i], l = document.createElement("div"), f = folds[i];
    l.className = "loose fl drag"; l.dataset.i = i;
    l.style.setProperty("--fw", f.offsetWidth + "px"); l.style.setProperty("--fh", f.offsetHeight + "px");
    l.style.setProperty("--tx", f.style.getPropertyValue("--tx"));
    l.innerHTML = folderArt(i) + '<div class="tab">' + file.name + '</div>';
    desk.appendChild(l); loose[i] = l;
    /* chytený je za štítok, nie za stred */
    l._gx = (parseFloat(f.style.getPropertyValue("--tx")) + 12) / 100 * f.offsetWidth - f.offsetWidth / 2;
    l._gy = .08 * f.offsetHeight - f.offsetHeight / 2;
    pose(l, { rx: -6, ry: 40, rz: 0, s: 1 }); place(l, x - l._gx, y - l._gy);
    return l;
  }
  function place(l, x, y) { l.style.left = (x - l.offsetWidth / 2) + "px"; l.style.top = (y - l.offsetHeight / 2) + "px"; }
  function caseRect() {
    var r = cs.querySelector(".body").getBoundingClientRect(), t = folds[0].getBoundingClientRect();
    return { left: r.left - 20, right: r.right + 20, top: Math.min(r.top, t.top) - 20, bottom: r.bottom };
  }
  function overCase(x, y) { var r = caseRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; }
  function hover(x, y) { cs.classList.toggle("target", stage.classList.contains("open") && overCase(x, y)); }
  function drop(l, x, y) {
    cs.classList.remove("target");
    if (overCase(x, y) && stage.classList.contains("open")) { putBack(l); return; }
    toTable(l);
  }
  /* spis sa položí na stolík pred sedačkou a pohľad sa presunie nad jeho dosku */
  function toTable(l) {
    var R = window.JWC_room, c = R.pt(R.center[0], R.center[1]);
    l.classList.add("homing"); l.classList.remove("drag"); hint.classList.add("off");
    place(l, c[0], c[1]); pose(l, { rx: 52, ry: 0, rz: -9, s: .5 });
    l._t = setTimeout(function () { l._t = 0; if (loose[l.dataset.i] === l && !l._back) openDos(+l.dataset.i); }, reduce ? 0 : 430);
  }
  function putBack(l) {
    if (l._back) return; l._back = true; clearTimeout(l._t); l._t = 0; if (cur < 0) hint.classList.remove("off"); /* odchod počas letu na stôl: spis sa už neotvorí */
    var i = +l.dataset.i, f = folds[i], r = f.getBoundingClientRect();
    l.classList.add("homing");
    l.style.left = (r.left + r.width / 2 - l.offsetWidth / 2) + "px"; l.style.top = (r.top + r.height * .35 - l.offsetHeight / 2) + "px";
    pose(l, { rx: -10, ry: 40, rz: 0, s: .8 }); l.style.opacity = 0;
    f.classList.add("back-in");
    setTimeout(function () { l.remove(); delete loose[i]; f.style.visibility = ""; requestAnimationFrame(function () { f.classList.remove("back-in"); }); }, reduce ? 0 : 480);
  }
  /* zavrieť archív: spisy späť do kufríka, veko dole */
  function closeArchive() {
    var ks = Object.keys(loose); ks.forEach(function (k) { putBack(loose[k]); });
    setTimeout(function () { tweenO(0, 800); }, ks.length ? 500 : 0);
  }
  /* zavrieť archív: foldre späť, veko dole */
  document.getElementById("closeall").addEventListener("click", closeArchive);
  window.JWC_case = { reset: function () { closeDos(); closeArchive(); }, fit: function () { setO(o); } };
  stage.addEventListener("click", function (e) { if (e.target === stage && !Object.keys(loose).length) window.JWC_home(); }); /* odchod späť do miestnosti */

  /* otvorený spis na stolíku: text v spise, fotky pripnuté sponkou. Fotku vytiahneš spod sponky a položíš
     kdekoľvek na stôl; ťuknutím sa zväčší. */
  var dos = document.getElementById("dos"), dPh = document.getElementById("dPh"), spread = document.getElementById("spread"), zTop = 20, cur = -1, pins = [];
  /* miesta fotiek na ľavej strane spisu (1240×790): x, y stredu, najväčšia šírka a výška, otočenie */
  var SL = { 5: [[204, 168, 340, 280, -2], [474, 214, 240, 310, 2.5], [172, 440, 230, 296, -4], [466, 588, 250, 316, 3.5], [66, 648, 210, 250, -5]],
             L: [[222, 140, 390, 270, -2], [448, 374, 296, 326, 3], [170, 392, 330, 260, -3.5], [436, 640, 330, 270, 3], [118, 634, 330, 260, -4]],
             3: [[224, 172, 400, 300, -2.5], [446, 400, 300, 380, 3], [190, 560, 320, 390, -3.5]] };
  /* telefón: podiel plochy pod listom */
  var SP = { 5: [[.27, .3, .5, .52, -4], [.72, .32, .44, .6, 4], [.5, .62, .4, .56, -1.5], [.8, .76, .4, .46, 3], [.2, .76, .4, .46, -3]],
             3: [[.29, .32, .54, .58, -4], [.74, .36, .46, .66, 4], [.45, .7, .44, .56, -2]] };
  function area() {
    var W = dos.clientWidth, H = dos.clientHeight, n = SL[pins.length] ? pins.length : 3;
    if (window.JWC_room.small()) { spread.style.transform = ""; var t = spread.offsetTop + spread.offsetHeight + 16; return { x: W * .03, y: t, w: W * .94, h: Math.max(150, H - t - 58), k: 0, s: SP[n] }; }
    var k = Math.min((W - 60) / 1300, (H - 84) / 790), x = (W - 1240 * k) / 2, y = Math.max(16, (H - 62 - 790 * k) / 2);
    spread.style.transform = "translate(" + x + "px," + y + "px) scale(" + k + ")";
    return { x: x, y: y, w: k, h: k, k: k, s: n === 5 && pins.filter(function (p) { var m = p.el.querySelector('img'); return m.naturalWidth > m.naturalHeight * 1.2; }).length > 3 ? SL.L : SL[n] };
  }
  function put(p) { p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px"; p.el.style.width = p.w + "px"; p.el.style.transform = "translate(-50%,-50%) rotate(" + p.r + "deg)"; }
  function layout() {
    var a = area();
    pins.forEach(function (p, k) {
      var s = a.s[k % a.s.length], q = p.img.naturalWidth / p.img.naturalHeight || 1.5;
      p.w = Math.min(a.w * s[2], a.h * s[3] * q); p.h = p.w / q; p.x = a.x + a.w * s[0]; p.y = a.y + a.h * s[1]; p.r = s[4]; p.out = false; p.el.classList.remove("big"); put(p);
      if (p.clip) { p.clip.style.left = p.x + p.w * .1 + "px"; p.clip.style.top = p.y - p.h / 2 - 20 + "px"; }
    });
  }
  function big(p) {
    var on = !p.el.classList.contains("big"); pins.forEach(function (o) { if (o.el.classList.contains("big")) { o.el.classList.remove("big"); put(o); } });
    dos.classList.toggle("look", on); if (!on) return;
    var W = dos.clientWidth, H = dos.clientHeight, q = p.img.naturalWidth / p.img.naturalHeight || 1.5, w = Math.min(W * .92, (H - 90) * q * .96);
    p.el.classList.add("big"); p.el.style.zIndex = 60 + (++zTop); p.el.style.width = w + "px"; p.el.style.left = W / 2 + "px"; p.el.style.top = (H - 40) / 2 + "px"; p.el.style.transform = "translate(-50%,-50%)";
  }
  function bindPin(p) {
    var st = null, el = p.el;
    el.addEventListener("pointerdown", function (e) { st = { x: e.clientX, y: e.clientY, px: p.x, py: p.y, m: 0 }; try { el.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); el.focus({ preventScroll: true }); });
    el.addEventListener("pointermove", function (e) {
      if (!st || el.classList.contains("big")) return; st.m = Math.max(st.m, Math.hypot(e.clientX - st.x, e.clientY - st.y)); if (st.m < 7) return;
      if (!el.classList.contains("drag")) { el.classList.add("drag"); el.style.zIndex = 60 + (++zTop); }
      p.x = Math.max(20, Math.min(dos.clientWidth - 20, st.px + e.clientX - st.x)); p.y = Math.max(20, Math.min(dos.clientHeight - 20, st.py + e.clientY - st.y)); put(p);
    });
    function up(e) { if (!st) return; var s = st; st = null; el.classList.remove("drag"); if (s.m >= 7 && !el.classList.contains("big")) { p.r = +(Math.random() * 8 - 4).toFixed(1); put(p); } else if (e.type === "pointerup") big(p); }
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); big(p); } });
  }
  function openDos(i) {
    var file = FILES[i]; cur = i;
    var c = file.cover, E = function (id) { return document.getElementById(id); };
    /* každý riadok názvu sa roztiahne na šírku stĺpca */
    var short = Math.max(c.t[0].length, c.t[1].length) < 5;
    E("dT").innerHTML = c.t.filter(Boolean).map(function (t, n) { var fs = Math.min(short ? 98 : 92, 356 / (.572 * t.length)); return '<span style="--fs:' + fs.toFixed(1) + (short && n ? ';margin-left:.73em' : '') + '">' + t + '</span>'; }).join("");
    E("dT").setAttribute("aria-label", file.name);
    E("dD").textContent = file.name; E("dD").style.fontSize = Math.min(14, 172 / (file.name.length * .74)) + "px";
    E("dN").innerHTML = "File<br>" + ("0" + (i + 1)).slice(-2);
    E("dK").textContent = file.title.toLowerCase().replace("’", "'") === file.name.toLowerCase() ? "" : file.title;
    E("dK").parentNode.hidden = !E("dK").textContent;
    E("dP1").innerHTML = c.p.join("<br>"); E("dP2").innerHTML = c.c.join("<br>"); E("dP3").innerHTML = c.y.join("<br>"); E("dY").textContent = c.y[0] || "";
    var fc = [].concat(file.face); E("dI").className = "faces" + (fc.length > 1 ? " more" : ""); E("dI").innerHTML = fc.map(function (p, n) { return '<img src="' + src(p) + '" alt="' + (fc.length > 1 && file.who[0].split(", ")[n] || file.who[0]) + '" style="object-position:' + file.at + '">'; }).join("");
    E("dW").innerHTML = file.who.join("<br>"); E("dX").textContent = file.text; E("dC").innerHTML = file.credit || "Directed by Peter Hlinka";
    E("dF").hidden = !file.yt; spread.scrollTop = 0;
    dPh.innerHTML = ""; dos.classList.remove("look", "ready");
    pins = file.photos.map(function (ph, k) {
      var el = document.createElement("div"), im = new Image(), t = document.createElement("div");
      el.className = "pin"; el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", "Photo " + (k + 1) + " from " + file.name + ". Enlarge.");
      im.alt = ""; im.draggable = false; el.appendChild(im); el.style.zIndex = (9 - k) * 2;
      dPh.appendChild(el); if (k < 2) { t.className = "clipw"; t.innerHTML = CLIP; t.style.zIndex = (9 - k) * 2 + 1; dPh.appendChild(t); } else t = null;
      var p = { el: el, img: im, clip: t }; im.onload = function () { if (cur === i && !zMoved()) layout(); }; im.src = src(ph); bindPin(p); return p;
    });
    zTop = 20; layout(); dos.scrollTop = 0;
    dos.classList.add("open"); dos.setAttribute("aria-hidden", "false"); dos.inert = false; hideTag(); stage.classList.add("gone");
    if (loose[i]) loose[i].style.opacity = 0;
    window.JWC_room.table(true, dos, function () { if (cur === i) dos.classList.add("ready"); if (cur === i) document.getElementById("dB").focus({ preventScroll: true }); });
  }
  function zMoved() { return zTop > 20; }
  function closeDos() {
    if (cur < 0) return; var i = cur; cur = -1; if (dos.classList.contains("look")) { pins.forEach(function (p) { p.el.classList.remove("big"); put(p); }); dos.classList.remove("look"); }
    dos.classList.remove("open"); dos.setAttribute("aria-hidden", "true"); dos.inert = true;
    window.JWC_room.table(false, dos, function () { stage.classList.remove("gone"); hint.classList.remove("off"); var l = loose[i]; if (l) { l.style.opacity = 1; l.offsetWidth; putBack(l); } if (location.hash === "#archive") lid.focus({ preventScroll: true }); });
  }
  document.getElementById("dB").addEventListener("click", closeDos);
  /* „Watch the film in our cinema“: prejde do kina a rovno vyberie lístok na tento film */
  document.getElementById("dF").addEventListener("click", function () {
    var n = FILES.filter(function (f) { return f.yt; }).indexOf(FILES[cur]);
    setTimeout(function () { var row = document.querySelectorAll("#k-rows .row")[n]; if (row && location.hash === "#cinema") row.click(); }, reduce ? 200 : 1500);
  });
  dos.addEventListener("click", function (e) { if (e.target !== dos && e.target !== dPh) return; var b = pins.filter(function (p) { return p.el.classList.contains("big"); })[0]; if (b) big(b); else closeDos(); });
  addEventListener("keydown", function (e) { if (e.key !== "Escape" || cur < 0) return; var b = pins.filter(function (p) { return p.el.classList.contains("big"); })[0]; if (b) big(b); else closeDos(); });
  addEventListener("resize", function () { if (cur > -1) layout(); });
})();

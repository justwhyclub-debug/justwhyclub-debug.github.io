/* Scroll = playhead. Sekvencia snímok zo showreelu Just Why Club sa kreslí na plátno podľa toho,
   ako ďaleko človek zascrolloval. Použitie: <section data-seq> s <canvas> vo vnútri.
   Prvky s [data-tc] ukazujú timecode, [data-shot] názov záberu, [data-frame] číslo snímky,
   [data-progress] dostane šírku podľa postupu. Medzerník zastaví / pustí (zamrzne ako fotka). */
(function () {
  var FRAMES = +(document.currentScript.getAttribute("data-frames") || 180), PER_SHOT = 30, FPS = 24;
  var SHOTS = [
    /* popisky podľa názvov klipov – Peter ich môže prepísať */
    "Jordan",
    "Castle Hill",
    "Whitewater",
    "Skate, Jordan",
    "The shaper",
    "Salu, Samoa", ""
  ];
  var base = document.currentScript.getAttribute("data-base") || "seq/";
  var ext = document.currentScript.getAttribute("data-ext") || ".jpg";
  /* kde je v zábere človek (0 = vľavo, 1 = vpravo); na úzkom telefóne sa podľa toho oreže. [prvá snímka, stred] */
  var FOCUS = [[1, .5], [31, .4], [57, .68], [87, .48], [117, .66], [153, .42], [183, .36], [204, .5], [213, .27]];
  function focus(n) { for (var i = FOCUS.length - 1; i > 0; i--) if (n >= FOCUS[i][0]) return FOCUS[i][1]; return .5; }
  /* telefón: ľahšie snímky (1280 px, každá druhá) */
  var PHONE = matchMedia("(max-width: 760px)").matches && document.currentScript.getAttribute("data-base-m");
  if (PHONE) base = PHONE;
  var STEP = PHONE ? 2 : 1;
  var imgs = [];
  for (var i = 0; i < FRAMES; i++) { var im = new Image(); im.decoding = "async"; imgs.push(im); }
  /* Snímky sa sťahujú postupne, najviac 4 naraz: najprv každá ôsma, potom štvrtá, potom zvyšok od miesta,
     kde človek práve je. Keď klikne na inú stránku, sťahovanie sa hneď zastaví, aby preklik nečakal. */
  var at = 0, busy = 0, stopped = false, st = [];
  function load(i) {
    if (i % STEP || st[i]) return;
    st[i] = 1; busy++;
    var im = imgs[i];
    im.onload = function () { if (st[i] === 1) { st[i] = 2; busy--; pump(); } };
    im.onerror = function () { if (st[i] === 1) { st[i] = 3; busy--; pump(); } };
    im.src = base + String(i + 1).padStart(3, "0") + ext;
  }
  function next() {
    var g = [8, 4, STEP];
    for (var k = 0; k < 3; k++) {
      var best = -1, bd = 1e9;
      for (var i = 0; i < FRAMES; i += g[k]) if (!st[i]) { var d = i >= at ? i - at : (at - i) * 2; if (d < bd) { bd = d; best = i; } }
      if (best >= 0) return best;
    }
    return -1;
  }
  function pump() { while (!stopped && busy < 4) { var n = next(); if (n < 0) return; load(n); } }
  function done() { return !busy && next() < 0; }
  function stop() {
    stopped = true;
    for (var i = 0; i < FRAMES; i++) if (st[i] === 1) { st[i] = 0; busy--; imgs[i].onload = imgs[i].onerror = null; imgs[i].removeAttribute("src"); }
  }
  load(0); pump();
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    if (/^https?:$/.test(a.protocol) && (a.origin !== location.origin || a.pathname !== location.pathname)) { stop(); setTimeout(function () { stopped = false; pump(); }, 8000); }
  });
  addEventListener("pagehide", stop);
  addEventListener("pageshow", function (e) { if (e.persisted) { stopped = false; pump(); } });
  /* Just Why Club: keď človek mieri na panáčika, priprav stránku aj izbu vopred */
  document.querySelectorAll("a[data-pre]").forEach(function (a) {
    var ok = false;
    function pre() { if (ok) return; ok = true; fetch(a.href).catch(function () {}); new Image().src = a.getAttribute("data-pre"); }
    ["pointerenter", "touchstart", "focus"].forEach(function (t) { a.addEventListener(t, pre, { passive: true }); });
  });

  function tc(f) {
    var sec = Math.floor(f / FPS), fr = f % FPS;
    var pad = function (n) { return String(n).padStart(2, "0"); };
    return "00:00:" + pad(sec) + ":" + pad(fr);
  }

  document.querySelectorAll("[data-seq]").forEach(function (sec) {
    var canvas = sec.querySelector("canvas");
    var ctx = canvas.getContext("2d");
    var last = -1, frozen = false;

    function size() {
      var r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * d);
      canvas.height = Math.round(r.height * d);
      last = -1;
      draw();
    }
    function nearestLoaded(f) {
      for (var k = 0; k < PER_SHOT; k++) {
        if (imgs[f - k] && imgs[f - k].complete && imgs[f - k].naturalWidth) return f - k;
      }
      return -1;
    }
    function draw() {
      if (frozen) return;
      var cr = canvas.getBoundingClientRect(), dd = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.abs(canvas.width - Math.round(cr.width * dd)) > 2 || Math.abs(canvas.height - Math.round(cr.height * dd)) > 2) { canvas.width = Math.round(cr.width * dd); canvas.height = Math.round(cr.height * dd); last = -1; }
      var r = sec.getBoundingClientRect();
      var total = sec.offsetHeight - window.innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      var f = Math.min(FRAMES - 1, Math.floor(p * FRAMES));
      sec.style.setProperty("--p", p.toFixed(4));
      at = f;
      var shown = nearestLoaded(f);
      if (shown >= 0 && shown !== last) {
        var im = imgs[shown], cw = canvas.width, ch = canvas.height;
        var sc = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
        var w = im.naturalWidth * sc, h = im.naturalHeight * sc;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
        last = shown;
      }
      /* telefón: záber je širší než obrazovka, posuň ho tak, aby bolo vidno človeka */
      var over = Math.max(0, (cr.width - innerWidth) / 2);
      canvas.style.transform = over > 1 && innerWidth < 761 ? "translateX(" + Math.max(-over, Math.min(over, (.5 - focus(Math.max(shown, 0) + 1)) * cr.width)).toFixed(1) + "px)" : "";
      var shot = Math.floor(f / PER_SHOT);
      sec.querySelectorAll("[data-tc]").forEach(function (el) { el.textContent = tc(f); });
      sec.querySelectorAll("[data-frame]").forEach(function (el) { el.textContent = String(f + 1).padStart(3, "0") + " / " + FRAMES; });
      sec.querySelectorAll("[data-shot]").forEach(function (el) { el.textContent = SHOTS[shot]; });
      sec.querySelectorAll("[data-shotno]").forEach(function (el) { el.textContent = String(shot + 1).padStart(2, "0"); });
      sec.querySelectorAll("[data-progress]").forEach(function (el) { el.style.width = (p * 100).toFixed(2) + "%"; });
      sec.classList.toggle("is-end", p > 0.97);
    }
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; draw(); }); }
    }, { passive: true });
    window.addEventListener("resize", size);
    imgs[0].addEventListener("load", draw);
    window.addEventListener("keydown", function (e) {
      if (e.code === "Space" && sec.getBoundingClientRect().top <= 0 && sec.getBoundingClientRect().bottom > 0) {
        e.preventDefault();
        frozen = !frozen;
        sec.classList.toggle("is-frozen", frozen);
        if (!frozen) { last = -1; draw(); }
      }
    });
    size();
    // ak snímky dobiehajú, prekresli
    var poll = setInterval(function () { last = -1; draw(); if (done()) clearInterval(poll); }, 400);
  });

  // malé zábery, ktoré sa po prejdení myšou rozpohybujú (karty projektov)
  document.querySelectorAll("[data-hover-shot]").forEach(function (card) {
    var shot = +card.getAttribute("data-hover-shot");
    var img = card.querySelector("img");
    var start = shot * PER_SHOT, i = 0, timer = null;
    img.src = base + String(start + 1).padStart(3, "0") + ext;
    card.addEventListener("mouseenter", function () {
      for (var k = start; k < start + PER_SHOT; k++) load(k);
      timer = setInterval(function () { i = (i + 1) % PER_SHOT; img.src = base + String(start + i + 1).padStart(3, "0") + ext; }, 1000 / 12);
    });
    card.addEventListener("mouseleave", function () { clearInterval(timer); });
  });
})();

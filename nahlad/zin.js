/* Ziny: obálky sa posúvajú pohybom myši doľava/doprava (aj ťahaním). Klik: vybraný zin sa vysunie dopredu,
   ostatné sa stlmia, zin sa otvorí a stránky sa listujú ťahaním. List papiera ide presne za myšou,
   dá sa zastaviť aj v polovici otočenia (ako keď držíš papier). Koliesko / šípky listujú tiež.
   Použitie: <div data-zin data-base="ziny/"></div> a <span data-zin-cap></span>.
   Nový zin = nový riadok v ZINES a priečinok ziny/<slug>/00.jpg … (00 = obálka). */
(function () {
  var ZINES = [
    { slug: "why",      title: "Why",      sub: "Street snowboarding",              pages: 44, ratio: .70, v: 6, real: true,
      /* pauzáky: list medzi stranou `after` a ďalšou, obrázok ziny/why/pauzak/<n>.png (zadná strana <n>-b.png) */
      vellum: [{ after: 9, n: "samo" }, { after: 13, n: "adam" }, { after: 19, n: "nils" }, { after: 23, n: "benny" }, { after: 29, n: "matej" }, { after: 33, n: "dano" }] },
    { slug: "satoyama", title: "Satoyama", sub: "Japan",                            pages: 44 },
    { slug: "samoa",    title: "Samoa",    sub: "Prototype, printed once",          pages: 34 },
    /* thread: zin je šitý niťou: vidno ju na chrbte obálky a v strednej dvojstrane, voľné konce visia dole. size: menší zin */
    { slug: "india",    title: "India",    sub: "Small zine, bound with string",    pages: 16, ratio: .7727, v: 4, size: .62, real: true, thread: true }
  ];
  var css = "\
[data-zin]{position:relative;height:min(76vh,760px);perspective:1800px;user-select:none;-webkit-user-select:none;touch-action:pan-y;cursor:grab}\
[data-zin].drag{cursor:grabbing}\
.zcv{position:absolute;left:50%;top:50%;width:var(--cw);aspect-ratio:var(--ar,.705);margin:calc(var(--cw)/var(--ar,.705)/-2) 0 0 calc(var(--cw)/-2);will-change:transform,filter;transition:filter .5s ease,opacity .5s ease;cursor:pointer}\
.zcv img{width:100%;height:100%;object-fit:cover;display:block;box-shadow:0 26px 40px -24px rgba(60,35,25,.55);pointer-events:none}\
[data-zin].reading .zcv{filter:grayscale(1);opacity:.22}\
[data-zin].reading .zcv.sel{filter:none;opacity:1}\
[data-zin].booked .zcv.sel{opacity:0}\
[data-zin].reading .zcv{pointer-events:none}\
.zbk{position:absolute;left:50%;top:50%;width:calc(var(--pw)*2);height:calc(var(--pw)/var(--ar,.705));margin:calc(var(--pw)/var(--ar,.705)/-2) 0 0 calc(var(--pw)*-1);opacity:0;pointer-events:none;transition:opacity .25s ease;cursor:grab;touch-action:none;z-index:80}\
[data-zin].booked .zbk{opacity:1;pointer-events:auto}\
.zbk.drag{cursor:grabbing}\
.zlf{position:absolute;left:50%;top:0;width:50%;height:100%;transform-origin:0 50%;transform-style:preserve-3d}\
.zh{position:absolute;top:0;width:50%;height:100%;transform-style:preserve-3d}\
.zh.in{left:0;width:calc(50% + 1px)}.zh.out{left:calc(50% - 1px);width:calc(50% + 1px);transform-origin:1px 50%}\
.zf{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background-color:#EFEBE3;background-size:200% 100%;background-repeat:no-repeat}\
.zf.b{transform:rotateY(180deg)}\
.zf::after{content:\"\";position:absolute;inset:0;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .3 0 0 0 0 .22 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");mix-blend-mode:multiply;opacity:.5;pointer-events:none}\
.zf i{position:absolute;inset:0;background:#2a1912;opacity:0;pointer-events:none}\
.zlf.vel{top:13.3%;height:71.4%;width:35%}\
.vel .zh.in{width:100%}.vel .zh.out{display:none}\
.vel .zf{background-size:100% 100%;background-color:rgba(240,238,233,.36);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}\
.vel .zf::after{display:none}.vel .zf i{opacity:0!important}\
.zbk.real .zf::after{display:none}\
.zthr{position:absolute;left:50%;top:-4%;height:118%;aspect-ratio:100/1180;transform:translateX(-50%) translateZ(2px);z-index:3000;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(40,25,15,.35))}\
.zthr .sp{transition:opacity .2s ease}\
.zcv .zthr{left:0;transform:translateX(-50%)}\
.zbk .shadow{position:absolute;left:4%;right:4%;bottom:-30px;height:26px;background:rgba(60,35,25,.18);filter:blur(16px);border-radius:50%}\
.zui{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:baseline;padding:0 var(--pad,24px)}\
.zui button{all:unset;cursor:pointer}\
.zui button:hover,.zui a:hover{opacity:.55}\
.zui .r{display:flex;gap:28px}\
";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* niť: v chrbte zhora nadol, cez horný okraj malá slučka, dole uzol a dva voľné konce */
  var THREAD = '<svg class="zthr" viewBox="0 0 100 1180" aria-hidden="true"><g fill="none" stroke="#DCCDA8" stroke-width="6" stroke-linecap="round">' +
    '<path class="sp" d="M50 34 C 41 18, 60 12, 51 34 L 50.5 300 L 49.6 640 L 50.3 1002"/>' +
    '<path d="M50 1004 C 44 1040, 30 1062, 36 1098 S 30 1150, 22 1176"/>' +
    '<path d="M51 1004 C 60 1034, 76 1050, 72 1086 S 84 1128, 94 1150"/>' +
    '<circle cx="50.5" cy="1006" r="4.2" fill="#DCCDA8" stroke="none"/></g></svg>';
  function src(base, z, i) { return base + z.slug + "/" + String(i).padStart(2, "0") + ".jpg" + (z.v ? "?v=" + z.v : ""); }   // v: zvýš, keď sa vymenia strany zinu (inak prehliadač ukáže staré)
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  document.querySelectorAll("[data-zin]").forEach(function (stage) {
    var base = stage.getAttribute("data-base") || "ziny/";
    var cap = document.querySelector("[data-zin-cap]");
    var mail = stage.getAttribute("data-mail") || "";
    var only = stage.hasAttribute("data-book");   // skrinka v House of Why: bez posuvných obálok, len otvorený zin (stage.zin.open / close, udalosť zinclose)
    var covers = ZINES.map(function (z, i) {
      var c = document.createElement("div"); c.className = "zcv"; c.dataset.i = i;
      if (!only) c.innerHTML = '<img src="' + src(base, z, 0) + '" alt="' + z.title + ' zine cover">';
      c.style.setProperty("--ar", z.ratio || .705);
      if (z.thread) c.insertAdjacentHTML("beforeend", THREAD);
      stage.appendChild(c); return c;
    });
    var ui = document.createElement("div"); ui.className = "zui mono";
    ui.innerHTML = '<span class="t"></span><span class="r"><span class="pg" hidden></span><a class="ord" href="#">Order a copy</a><i class="cl" hidden></i></span>';
    stage.appendChild(ui);
    var uiT = ui.querySelector(".t"), uiPg = ui.querySelector(".pg"), uiCl = ui.querySelector(".cl"), uiOrd = ui.querySelector(".ord");

    /* ---------- carousel ---------- */
    var pos = 0, target = 0, dragging = false, dx0 = 0, pos0 = 0, moved = 0, reading = -1;
    function cw() { return innerWidth < 761 ? Math.min(innerWidth * .5, 260) : Math.min(innerWidth * .2, 290); }
    function pk(w) { return Math.min(1.32, (innerWidth - 24) / 2 / w); }   /* zväčšenie pri čítaní: dvojstrana sa musí zmestiť na telefón */
    function layout() {
      var w = cw(); stage.style.setProperty("--cw", w + "px"); stage.style.setProperty("--pw", (w * pk(w)) + "px");
      if (book && reading >= 0) {   // celé párne pixely a výška podľa nich: hrana strany nesmie padnúť na polovicu pixelu
        var bz = ZINES[reading], bw = 2 * Math.round(w * pk(w) * (bz.size || 1) / 2), bh;
        if (only) bw = Math.min(bw, 2 * Math.round((innerHeight - 150) * (bz.ratio || .705) / 2));
        bh = 2 * Math.round(bw / (bz.ratio || .705) / 2);
        var ox = stage.clientWidth / 2 % 1, oy = stage.clientHeight / 2 % 1;
        book.style.setProperty("--pw", bw + "px"); book.style.height = bh + "px";
        book.style.margin = (-bh / 2 - oy) + "px 0 0 " + (-bw - ox) + "px";
      }
      covers.forEach(function (c, i) {
        var d = i - pos, ad = Math.abs(d);
        c.style.setProperty("--cw", w * (ZINES[i].size || 1) + "px");
        var sel = reading === i, pop = sel ? pk(w) : 1;
        c.style.transform = "translateX(" + (sel ? 0 : d * w * 1.32) + "px) translateZ(" + (sel ? 80 : -ad * 120) + "px) rotateY(" + (sel ? 0 : clamp(-d * 18, -40, 40)) + "deg) scale(" + pop + ")";
        c.style.zIndex = sel ? 50 : 20 - Math.round(ad * 4);
      });
      var near = Math.round(clamp(pos, 0, ZINES.length - 1)), z = ZINES[near];
      if (reading < 0) { uiT.textContent = z.title + " · " + z.sub;  }
      uiOrd.href = "mailto:" + mail + "?subject=" + encodeURIComponent("Zine: " + (reading >= 0 ? ZINES[reading] : z).title);
    }
    function tick() {
      pos += (target - pos) * .12;
      if (Math.abs(target - pos) < .0005) pos = target;
      layout();
      requestAnimationFrame(tick);
    }
    stage.addEventListener("pointermove", function (e) {
      if (reading >= 0) return;
      var r = stage.getBoundingClientRect();
      if (dragging) { moved += Math.abs(e.movementX || 0); target = clamp(pos0 - (e.clientX - dx0) / (cw() * 1.32), -.3, ZINES.length - .7); return; }
      if (e.pointerType === "mouse") target = clamp((e.clientX - r.left) / r.width, 0, 1) * (ZINES.length - 1);
    });
    stage.addEventListener("pointerdown", function (e) {
      if (reading >= 0) return;
      dragging = true; moved = 0; dx0 = e.clientX; pos0 = target; stage.classList.add("drag");
    });
    addEventListener("pointerup", function () {
      if (!dragging) return; dragging = false; stage.classList.remove("drag");
      target = clamp(Math.round(target), 0, ZINES.length - 1);
    });
    covers.forEach(function (c) {
      c.addEventListener("click", function (e) { if (moved < 6 && reading < 0) { e.stopPropagation(); open(+c.dataset.i); } });
    });

    /* ---------- kniha ---------- */
    var book = document.createElement("div"); book.className = "zbk"; stage.appendChild(book);
    var leaves = [], L = 0, P = 0, paperBefore = [], t = 0, tTarget = 0, anim = null, z = null;
    function face(url, pos, back) {
      return '<div class="zf' + (back ? ' b' : '') + '" style="' + (url ? (/pauzak/.test(url) ? '' : 'background-color:transparent;') + 'background-image:url(' + url + ');background-position:' + pos : '') + '"><i></i></div>';
    }
    function build(zi) {
      z = ZINES[zi]; book.innerHTML = '<div class="shadow"></div>'; leaves = []; paperBefore = [];
      book.style.setProperty("--ar", z.ratio || .705);
      book.classList.toggle("real", !!z.real);   // strany sú fotky skutočného papiera: bez umelého zrna
      P = Math.ceil(z.pages / 2);
      var specs = [];
      for (var i = 0; i < P; i++) {
        specs.push({ f: src(base, z, 2 * i), b: 2 * i + 1 < z.pages ? src(base, z, 2 * i + 1) : "" });
        (z.vellum || []).forEach(function (v) {
          if (v.after === 2 * i + 1) specs.push({ vel: true, f: base + z.slug + "/pauzak/" + v.n + ".png", b: base + z.slug + "/pauzak/" + v.n + "-b.png" });
        });
      }
      var paper = 0;
      specs.forEach(function (sp) {
        paperBefore.push(paper); if (!sp.vel) paper++;
        var lf = document.createElement("div"); lf.className = "zlf" + (sp.vel ? " vel" : "");
        /* list je z dvoch polovíc: vonkajšia sa pri otáčaní ohne (papier nie je rovná doska).
           Pauzák je menší a priesvitný: cez neho vidno stranu pod ním, z druhej strany je text zrkadlovo. */
        lf.innerHTML = sp.vel
          ? '<div class="zh in">' + face(sp.f, "0 0", false) + face(sp.b, "0 0", true) + '</div><div class="zh out"></div>'   // jeden kus: rozmazanie cez pauzák nemá šev
          : '<div class="zh in">' + face(sp.f, "0% 0", false) + face(sp.b, "100% 0", true) + '</div>' +
            '<div class="zh out">' + face(sp.f, "100% 0", false) + face(sp.b, "0% 0", true) + '</div>';
        book.appendChild(lf); leaves.push(lf);
      });
      paperBefore.push(paper);
      L = leaves.length;
      if (z.thread) book.insertAdjacentHTML("beforeend", THREAD);
      /* obrázky načítaj vopred, nech list nebliká */
      specs.forEach(function (sp) { [sp.f, sp.b].forEach(function (u) { if (u) { var im = new Image(); im.src = u; } }); });
    }
    function render() {
      var pw = parseFloat(getComputedStyle(book).getPropertyValue("--pw"));
      var off = pw * .5 * (1 - clamp(t, 0, 1)) * -1 + pw * .5 * clamp(t - (L - 1), 0, 1);
      book.style.transform = "translateX(" + off + "px)";
      leaves.forEach(function (lf, i) {
        var f = clamp(t - i, 0, 1), a = -180 * f, lift = Math.sin(Math.PI * f);
        /* v pokoji je vidno len ľavý a pravý list: spodné biele strany by presvitali ako lem okolo fotky.
           Pri pauzáku musí ostať aj list pod ním. */
        var ft = Math.floor(t), rest = Math.abs(t - Math.round(t)) < .001, lo, hi;
        if (rest) { ft = Math.round(t); lo = ft - 1; hi = ft; } else { lo = ft - 1; hi = ft + 1; }
        while (lo > 0 && leaves[lo] && leaves[lo].classList.contains("vel")) lo--;
        while (hi < L - 1 && leaves[hi] && leaves[hi].classList.contains("vel")) hi++;
        lf.style.visibility = i >= lo && i <= hi ? "visible" : "hidden";
        lf.style.transform = "perspective(2600px) rotateY(" + a + "deg)";
        lf.children[1].style.transform = "rotateY(" + (-lift * 26) + "deg)";
        lf.style.zIndex = f > 0 && f < 1 ? 1000 : (f >= 1 ? 100 + i : 100 + L - i);
        var sh = lift * .24;
        lf.querySelectorAll("i").forEach(function (x) { x.style.opacity = sh; });
      });
      var shd = book.querySelector(".shadow");   // tieň len pod tou časťou, ktorá je otvorená
      shd.style.left = 4 + 48 * (1 - clamp(t, 0, 1)) + "%"; shd.style.right = 4 + 48 * clamp(t - (L - 1), 0, 1) + "%";
      var sp = book.querySelector(".zthr .sp");
      if (sp) sp.style.opacity = [0, L / 2, L].some(function (k) { return Math.abs(t - k) < .12; }) ? 1 : 0;
      var m = paperBefore[clamp(Math.round(t), 0, L)];
      uiPg.textContent = (m === 0 ? "Cover" : m >= P ? "Back" : (2 * m - 1) + "–" + (2 * m)) + " / " + z.pages;
    }
    function goTo(v, done) {
      tTarget = clamp(v, 0, L); cancelAnimationFrame(anim);
      (function step() {
        var d = tTarget - t; t += d * .16;
        if (Math.abs(d) < .002) { t = tTarget; render(); if (done) done(); return; }
        render(); anim = requestAnimationFrame(step);
      })();
    }
    function open(i) {
      reading = i; target = i;
      if (only) pos = i;
      covers.forEach(function (c, k) { c.classList.toggle("sel", k === i); });
      stage.classList.add("reading");
      uiT.textContent = ZINES[i].title + " · " + ZINES[i].sub; 
      build(i); layout(); t = 0; render();
      setTimeout(function () { stage.classList.add("booked"); }, only ? 60 : 520);
    }
    function close() {
      if (reading < 0) return;
      goTo(0, function () {
        stage.classList.remove("booked");
        setTimeout(function () { stage.classList.remove("reading"); reading = -1; uiCl.hidden = true; stage.dispatchEvent(new Event("zinclose")); covers.forEach(function (c) { c.classList.remove("sel"); }); }, 200);
      });
    }
    uiCl.addEventListener("click", close);
    document.addEventListener("click", function (e) {
      if (reading < 0 || !stage.classList.contains("booked")) return;
      if (book.contains(e.target) || ui.contains(e.target)) return;
      close();
    });
    addEventListener("keydown", function (e) {
      if (reading < 0) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") goTo(Math.round(tTarget) + 1);
      if (e.key === "ArrowLeft") goTo(Math.round(tTarget) - 1);
    });
    var bx0 = 0, bt0 = 0, bdrag = false, lastX = 0, lastT = 0, vel = 0;
    book.addEventListener("pointerdown", function (e) {
      bdrag = true; book.classList.add("drag"); book.setPointerCapture(e.pointerId);
      cancelAnimationFrame(anim); bx0 = lastX = e.clientX; bt0 = t; lastT = performance.now(); vel = 0;
    });
    book.addEventListener("pointermove", function (e) {
      if (!bdrag) return;
      var pw = parseFloat(getComputedStyle(book).getPropertyValue("--pw"));
      t = clamp(bt0 - (e.clientX - bx0) / (pw * 1.6), 0, L); tTarget = t; render();
      var now = performance.now(); vel = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
    });
    book.addEventListener("pointerup", function () {
      if (!bdrag) return; bdrag = false; book.classList.remove("drag");
      var moved = Math.abs(t - bt0);
      if (moved < .02) {                             // len klik: nechaj, ako je; v skrinke ťuknutie na pravú / ľavú stranu listuje
        if (only) { var br = book.getBoundingClientRect(), n = Math.round(t); goTo(n === 0 || (n < L && lastX > br.left + br.width / 2) ? n + 1 : n - 1); }
        return;
      }
      if (Math.abs(vel) > .5) goTo(vel < 0 ? Math.ceil(t) : Math.floor(t));
      else if (t % 1 > .15 && t % 1 < .85) { tTarget = t; }   // pustil v polovici: list ostane, kde je (držím papier)
      else goTo(Math.round(t));
    });
    var wheelTimer = null;
    stage.addEventListener("wheel", function (e) {
      if (reading < 0 || !stage.classList.contains("booked")) return;
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
      if (!d) return;
      e.preventDefault(); cancelAnimationFrame(anim);
      t = clamp(t + d / 500, 0, L); tTarget = t; render();
      clearTimeout(wheelTimer); wheelTimer = setTimeout(function () { goTo(Math.round(t)); }, 180);
    }, { passive: false });

    addEventListener("resize", function () { layout(); if (reading >= 0) render(); });
    stage.zin = { open: open, close: close, list: ZINES };
    layout(); if (!only) tick();
  });
})();

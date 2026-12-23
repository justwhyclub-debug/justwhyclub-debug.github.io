/* Vizitka na každej stránke: stačí načítať vizitka.css a vizitka.js. Otvára ju každý odkaz na #contact. */
(function () {
  var d = document.createElement("dialog");
  d.className = "viz"; d.setAttribute("aria-label", "Contact");
  d.innerHTML =
    '<div class="viz-c">' +
    '<h2>Peter<br>Hlinka</h2><p class="bk">Open for bookings 2027</p><ul>' +
    '<li><a href="mailto:petohli@gmail.com">petohli@gmail.com</a><button type="button" class="cp" aria-label="Copy the e-mail address">Copy</button></li>' +
    '<li><a href="tel:+436702048054">AT +43 670 2048054</a></li>' +
    '<li><a href="tel:+421908277386">SK +421 908 277 386</a></li>' +
    '<li><a href="https://instagram.com/petohli" target="_blank" rel="noopener">Instagram @petohli</a></li>' +
    '</ul></div>';
  document.body.appendChild(d);

  /* klik na adresu otvorí mail; Copy je pre tých, čo na počítači mail nastavený nemajú */
  var cp = d.querySelector(".cp"), back = 0;
  cp.addEventListener("click", function () {
    var t = "petohli@gmail.com";
    function done(ok) { cp.textContent = ok ? "Copied" : "Press and hold to copy"; clearTimeout(back); back = setTimeout(function () { cp.textContent = "Copy"; }, 1800); }
    function old() { getSelection().selectAllChildren(d.querySelector("a")); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} if (ok) getSelection().removeAllRanges(); done(ok); }   /* staršie prehliadače */
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { done(true); }, old); else old();
  });

  function close() {
    if (!d.open || d.classList.contains("out")) return;
    d.classList.add("out");
    setTimeout(function () { d.classList.remove("out"); d.close(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 190);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#contact"]');
    if (a) { e.preventDefault(); if (!d.open) d.showModal(); return; }
    if (e.target === d) close();   /* klik do tmavej plochy */
  });
  d.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  if (location.hash === "#contact") d.showModal();

})();

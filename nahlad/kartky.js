/* Ukryté veci v izbe: kartička „Who should we film next?“ na kresle, dve nálepky v tieni a pohľadnica za obrazom.
   Kartička sa odosiela rovnako ako žurnál (JWC_send v zurnal.js). Pohľadnicu posiela človek sám zo svojho mailu:
   celá je v odkaze za #card=, takže sa u nás nič neukladá. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function open(d, el) {
    if (d.open) return;
    var r = el && el.getBoundingClientRect(); d._x = r ? r.left + r.width / 2 : innerWidth / 2; d._y = r ? r.top + r.height / 2 : innerHeight / 2;
    d.style.setProperty('--x', d._x + 'px'); d.style.setProperty('--y', d._y + 'px'); d._from = el; d.classList.remove('out'); d.showModal();
  }
  function close(d) {
    if (!d.open || d.classList.contains('out')) return; d.classList.add('out');
    setTimeout(function () { d.classList.remove('out'); d.close(); if (d._from) d._from.focus({ preventScroll: true }); if (d._after) d._after(); }, still ? 0 : 290);
  }
  function bind(i) {
    var d = $(i); d.addEventListener('cancel', function (e) { e.preventDefault(); close(d); }); d.querySelector('.obk').onclick = function () { close(d); };
    /* klik vedľa zavrie, ale nie keď sa ťah začal v políčku */
    var on = null; d.addEventListener('pointerdown', function (e) { on = e.target; }); d.addEventListener('click', function (e) { if (e.target === d && on === d) close(d); });
  }
  ['next', 'pc', 'stkd'].forEach(bind);
  window.JWC_ov = { open: open, close: close, bind: bind }; /* používa aj krabica so žrebovaním (krabica.js) */
  var mail = /^[^\s@,;<>?&]+@[^\s@,;<>?&]+\.[^\s@,;<>?&]+$/;

  /* kartička */
  var nx = $('next'), nf = nx.querySelector('form'), st = nx.querySelector('.st'), busy = false;
  $('h-next').onclick = function () { nx.classList.remove('sent', 'done'); st.textContent = ''; open(nx, this); };
  nf.onsubmit = function (e) {
    e.preventDefault(); if (busy) return; var v = function (n) { return nf.elements[n].value.trim(); };
    if (!v('who')) { st.textContent = 'Write a name first.'; nf.elements.who.focus(); return; }
    if (v('email') && !mail.test(v('email'))) { st.textContent = 'Please check the e-mail.'; nf.elements.email.focus(); return; }
    busy = true; st.textContent = 'Sending';
    window.JWC_send({ kind: 'next', who: v('who'), why: v('why'), where: v('where'), email: v('email'), trap: v('trap') }).then(function () {
      var r = nf.getBoundingClientRect(); nx.style.setProperty('--dx', nx._x - r.left - r.width / 2 + 'px'); nx.style.setProperty('--dy', nx._y - r.top - r.height / 2 + 'px');
      nx.classList.add('sent'); st.textContent = ''; setTimeout(function () { nx.classList.add('done'); nf.reset(); busy = false; }, still ? 0 : 760);
    }, function () { busy = false; st.textContent = 'That did not send. Please write to justwhyclub@gmail.com'; });
  };

  /* nálepky: tri ukryté, po tretej prihláška do mesačného žrebovania o balík nálepiek. Postup si pamätá prehliadač. */
  var KEY = 'jwc-stickers', found = {}, sd = $('stkd'), sf = sd.querySelector('form'), ss = sd.querySelector('.st'), sbusy = false;
  try { found = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {} }
  var STK = [['h-s1', 'jwc/foto/nalepka-bordo.webp', 'Just Why Club sticker'], ['h-s2', 'jwc/foto/nalepka-holo.webp', 'Mr. Why sticker'], ['h-s3', 'jwc/foto/nalepka-kremova.webp', 'Just Why Club sticker']];
  STK.forEach(function (s) {
    $(s[0]).onclick = function () {
      found[s[0]] = 1; keep(); ss.textContent = '';
      var left = STK.filter(function (x) { return !found[x[0]]; }).length;
      sd.classList.toggle('all', !left); sd.classList.toggle('in-draw', !left && !!found.draw);
      $('stki').src = s[1]; $('stki').alt = s[2];
      $('stkt').textContent = left === 2 ? 'You found a sticker. Two more are hiding in this room.' : left === 1 ? 'You found another one. One more to go.' : '';
      open(sd, this);
    };
  });
  sf.onsubmit = function (e) {
    e.preventDefault(); if (sbusy) return; var m = sf.elements.email.value.trim();
    if (!mail.test(m)) { ss.textContent = 'Please check the e-mail.'; sf.elements.email.focus(); return; }
    sbusy = true; ss.textContent = 'Sending';
    window.JWC_send({ kind: 'draw', email: m, news: sf.elements.news.checked, trap: sf.elements.trap.value }).then(function () { found.draw = 1; keep(); sbusy = false; ss.textContent = ''; sd.classList.add('in-draw'); sf.reset(); },
      function () { sbusy = false; ss.textContent = 'That did not send. Please write to justwhyclub@gmail.com'; });
  };

  /* pohľadnica */
  var pc = $('pc'), F = { q: $('pcq'), m: $('pcm'), f: $('pcf'), t: $('pct') }, em = $('pce'), hint = $('pch'), got = false, MAX = { q: 60, m: 140, f: 40, t: 40 };
  function flip(b) { pc.classList.toggle('rev', b); pc.querySelector('.fc2.b').inert = !b; pc.querySelector('.fc2.f').inert = b; hint.textContent = b ? (got ? 'It is your turn now' : 'Ask a friend one question') : (matchMedia('(hover: none)').matches ? 'Tap' : 'Click') + ' the photo to turn it over'; }
  function stamp(d) { var a = (d || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })).split(' '); $('pd1').textContent = a.slice(0, 2).join(' ').toUpperCase(); $('pd2').textContent = a[2] || ''; }
  function mode(g) { got = g; pc.classList.toggle('got', g); Object.keys(F).forEach(function (k) { F[k].readOnly = g; }); $('pcgo').textContent = g ? 'Write back' : 'Send by e-mail'; $('pcl').hidden = g; }
  function fresh() { mode(false); stamp(); flip(false); }
  $('h-pc').onclick = function () { fresh(); open(pc, this); };
  pc.querySelector('.fc2.f').onclick = function () { flip(true); };
  function link() {
    var a = ['q', 'm', 'f', 't'].map(function (k) { return F[k].value.trim(); }); a.push($('pd1').textContent + ' ' + $('pd2').textContent);
    var s = ''; new TextEncoder().encode(JSON.stringify(a)).forEach(function (b) { s += String.fromCharCode(b); });
    return location.origin + location.pathname + '#card=' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function ok() { if (F.q.value.trim()) return true; hint.textContent = 'Write your question first'; F.q.focus(); return false; }
  $('pcgo').onclick = function () {
    if (got) { var to = F.f.value; F.q.value = ''; F.m.value = ''; F.f.value = F.t.value; F.t.value = to; em.value = ''; mode(false); stamp(); hint.textContent = 'Write your answer and ask something back'; F.m.focus(); return; }
    if (!ok()) return; if (!mail.test(em.value.trim())) { hint.textContent = 'Add your friend’s e-mail, or share the link'; em.focus(); return; }
    var b = (F.t.value.trim() ? 'Hi ' + F.t.value.trim() + ',\n\n' : '') + 'I sent you a postcard. There is a question on the back.\n\n' + link() + '\n\n' + F.f.value.trim();
    window.JWC_mailto('mailto:' + encodeURIComponent(em.value.trim()).replace('%40', '@') + '?subject=' + encodeURIComponent('A postcard for you') + '&body=' + encodeURIComponent(b));
    hint.textContent = 'Now press send in your mail. No mail opened? Share the link';
  };
  window.JWC_mailto = function (u) { location.href = u; };
  $('pcl').onclick = function () {
    if (!ok()) return; var u = link(), done = function () { hint.textContent = 'Link copied. Paste it to your friend'; };
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ title: 'A postcard for you', url: u }).catch(function () {}); return; }
    navigator.clipboard.writeText(u).then(done, function () { prompt('Copy the link', u); });
  };
  /* kamarát otvorí odkaz: najprv fotka, po kliknutí otázka */
  function read() {
    var h = /^#card=([\w-]{1,1600})$/.exec(location.hash); if (!h) return;
    try {
      var s = atob(h[1].replace(/-/g, '+').replace(/_/g, '/')), a = JSON.parse(new TextDecoder().decode(Uint8Array.from(s, function (c) { return c.charCodeAt(0); })));
      ['q', 'm', 'f', 't'].forEach(function (k, i) { F[k].value = String(a[i] || '').slice(0, MAX[k]); });
      mode(true); stamp(String(a[4] || '').slice(0, 14)); flip(false);
      hint.textContent = (F.f.value ? F.f.value + ' sent you a postcard' : 'Somebody sent you a postcard') + '. Click it';
      open(pc, null);
    } catch (e) {}
  }
  pc._after = function () { if (/^#card=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); if (got) { Object.keys(F).forEach(function (k) { F[k].value = ''; }); F.q.value = 'Why did you start?'; mode(false); } };
  addEventListener('hashchange', read); fresh(); read();
})();

/* Krabica so žrebovaním: číslo z lístka → otočiť a dopísať why → potiahnuť do krabice. Vidieť ju od 26. 12. 2026 (deň vopred na kontrolu) do 2. 1. 2027 (skúška ?box=1).
   Odosiela sa ako list zo žurnálu (JWC_send), v predmete je meno a číslo lístka. */
(function () {
  var t = Date.now(), test = /[?&]box=1/.test(location.search); if (!test && (t < Date.parse('2026-12-26T00:00:00+01:00') || t >= Date.parse('2027-01-03T00:00:00+01:00'))) return;
  var K = '#17120e', C = '#F4EFE3', still = matchMedia('(prefers-reduced-motion: reduce)').matches, EARLY = t < Date.parse('2026-12-27T00:00:00+01:00'), KEY = EARLY ? 'jwc-box-test' : 'jwc-box-draw' /* skúšky pred otvorením neblokujú skutočný lístok */, O = window.JWC_ov;
  function box(f) { return '<svg viewBox="0 0 560 ' + (f ? 1310 : 420) + '" aria-hidden="true">' + (f ? '<ellipse cx="300" cy="1262" rx="236" ry="46" fill="' + K + '" opacity=".3"/><g stroke="' + K + '" stroke-width="16" stroke-linejoin="round"><path d="M112 1236Q118 1188 280 1186Q444 1189 449 1238Q442 1284 279 1285Q116 1282 112 1236Z" fill="#9A9FAB"/><path d="M252 396L309 398L306 1229Q281 1241 255 1228Z" fill="#C3C7D2"/><path d="M196 398L366 396L352 446L209 448Z" fill="#9A9FAB"/></g>' : '') + '<g stroke="' + K + '" stroke-width="' + (f ? 16 : 7) + '" stroke-linejoin="round"><path d="M20 72L69 12L491 9L541 70Z" fill="#C8503C"/><path d="M20 71L541 69L538 402L22 399Z" fill="#B8402B"/><path d="M150 34L410 32V50L150 52Z" fill="' + K + '"/><path d="M60 131L500 128L502 300L58 302Z" fill="' + C + '"/></g><g font-family="Plex" font-weight="500" text-anchor="middle" fill="#0047AB">' + (f ? '<text x="280" y="250" font-size="100">WHY?</text>' : '<text x="280" y="190" font-size="44">DROP YOUR</text><text x="280" y="240" font-size="44">TICKET</text><text x="280" y="280" font-size="22" fill="' + K + '">FIRST WEEK ONLY</text><text x="280" y="360" font-size="26" fill="' + C + '">27 DEC TO 2 JAN</text>') + '</g></svg>'; }

  var b = document.createElement('button'); b.id = 'h-dbx'; b.setAttribute('aria-label', 'Ticket box: drop your ticket and enter the draw'); b.innerHTML = box(1) + '<span class="tip">Drop your ticket</span>'; document.getElementById('hid').appendChild(b);
  var d = document.createElement('dialog'); d.className = 'ov'; d.id = 'dbx'; d.setAttribute('aria-label', 'Drop your ticket in the box');
  d.innerHTML = '<div class="dxq e1"><div class="dxt"><div class="dxi"><div class="dxd"><img src="jwc/listok/predna-modra.webp" alt=""><svg viewBox="-6 -6 432 772" font-family="Plex" font-weight="500" aria-hidden="true"><text id="dxn" x="36" y="676" font-size="28"></text><text id="dxc" x="384" y="642" font-size="20" text-anchor="end"></text></svg></div>' +
    '<div class="dxd dxb"><img src="jwc/listok/zadna.webp" alt=""><textarea id="dxw" maxlength="200" aria-label="What’s your why?" placeholder="Write it here"></textarea></div></div></div>' +
    '<div class="bxw" hidden>' + box(0) + '</div>' +
    '<div class="dxf"><form novalidate><h2>Got a ticket?</h2><p>Drop your House of Why ticket in the box. One wins a sticker pack and a small print. No ticket yet? <a href="https://www.instagram.com/justwhyclub/" target="_blank" rel="noopener">Send us a DM</a></p>' +
    '<label>Ticket number<input name="no" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="014"></label><label>Name<input name="name" maxlength="40" autocomplete="given-name"></label><label>E-mail<input name="email" type="email" maxlength="120" autocomplete="email" placeholder="So we can write to you"></label><input class="hp" name="trap" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<button class="go">Turn it over</button>' +
    '<details><summary>The rules</summary><p>The draw is open from 27 December 2026 to 2 January 2027, midnight in Vienna. It is free. You need a House of Why ticket and you must be 18 or older. One entry per person.</p><p>On 3 January 2027 we draw one ticket at random and write to the winner by e-mail. If they do not reply within 14 days, we draw again. The prize is a sticker pack and a small print, sent by post for free. It cannot be exchanged for cash.</p><p>We use your name, e-mail, ticket number and answer only for this draw and delete them by 31 January 2027. We share your why only if you say so, and you can change your mind at any time.</p><p>The draw is run by Peter Hlinka, Just Why Club, <a href="mailto:justwhyclub@gmail.com">justwhyclub@gmail.com</a>. Instagram has nothing to do with it.</p></details></form>' +
    '<div class="f2" hidden><p>Write it on the back of your ticket.</p><label class="ck"><input type="checkbox" id="dxs"><span>You may share my why and first name on Instagram</span></label><button class="go" type="button">To the box</button><button class="dxl" type="button">Turn back</button></div>' +
    '<p class="f3 hp3" hidden>Drag your ticket to the box or tap it</p><div class="f4 dxo" hidden><h2 tabindex="-1">You are in the draw.</h2><p>We draw on 3 January. If your ticket comes up, we will write to you.</p></div><p class="st" role="status"></p></div></div><button class="obk">← Back to the lobby</button>';
  document.body.appendChild(d); O.bind('dbx');
  var q = function (s) { return d.querySelector(s); }, w = q('.dxq'), f = q('form'), st = q('.st'), vt = q('.dxt'), ta = q('#dxw'), bw = q('.bxw'), E = f.elements, busy = false, done = 0, dr = null;
  try { done = localStorage.getItem(KEY); } catch (e) {}
  function pad(v) { v = parseInt(v, 10); return v ? ('00' + v).slice(-3) : ''; }
  function step(n) {
    w.className = 'dxq e' + n; st.textContent = ''; f.hidden = n !== 1; q('.f2').hidden = n !== 2; q('.f3').hidden = n !== 3; q('.f4').hidden = n !== 4; bw.hidden = n < 3; ta.readOnly = n !== 2; ta.tabIndex = n === 2 ? 0 : -1;
    vt.className = 'dxt'; vt.style.cssText = ''; if (n === 3) { vt.tabIndex = 0; vt.setAttribute('role', 'button'); vt.setAttribute('aria-label', 'Your ticket. Drop it in the box'); } else { vt.removeAttribute('tabindex'); vt.removeAttribute('role'); vt.removeAttribute('aria-label'); } d.scrollTop = 0;
  }
  function show() {
    var g = parseInt(E.no.value, 10) || 0, y = g > 0 && g <= 27, s = E.name.value.trim().toUpperCase(), n = q('#dxn'), src = y ? 'jwc/listok/predna-zlta.webp' : 'jwc/listok/predna-modra.webp', i = q('.dxd img');
    if (i.getAttribute('src') !== src) i.src = src; n.textContent = s || 'YOUR NAME'; n.setAttribute('font-size', Math.min(28, 205 / (.6 * Math.max(1, n.textContent.length)))); n.setAttribute('fill', y ? K : C);
    q('#dxc').textContent = 'NO. ' + (pad(E.no.value) || '000'); q('#dxc').setAttribute('fill', y ? '#B8402B' : '#EFC75A');
  }
  b.onclick = function () { step(done ? 4 : 1); show(); O.open(d, this); };
  E.no.oninput = function () { this.value = this.value.replace(/\D/g, ''); show(); }; E.name.oninput = show;
  f.onsubmit = function (e) {
    e.preventDefault(); var bad = !pad(E.no.value) ? ['no', 'Write the number from your ticket.'] : !E.name.value.trim() ? ['name', 'Write your name.'] : !/^[^\s@,;<>?&]+@[^\s@,;<>?&]+\.[^\s@,;<>?&]+$/.test(E.email.value.trim()) ? ['email', 'Please check the e-mail.'] : 0;
    if (bad) { st.textContent = bad[1]; E[bad[0]].focus(); return; }
    step(2); setTimeout(function () { ta.focus({ preventScroll: true }); }, still ? 0 : 500);
  };
  /* päť riadkov a dosť */
  var last = ''; ta.oninput = function () { if (ta.scrollHeight > ta.clientHeight + 4) { ta.value = last; st.textContent = 'That is all the space on the ticket.'; } else { last = ta.value; st.textContent = ''; } ta.scrollTop = 0; };
  q('.f2 .dxl').onclick = function () { step(1); }; q('.f2 .go').onclick = function () { if (!ta.value.trim()) { st.textContent = 'Write a few words first.'; ta.focus(); return; } ta.blur(); step(3); vt.focus({ preventScroll: true }); };
  /* lístok: nech ho človek pustí kdekoľvek alebo naň len ťukne, vždy ide do krabice */
  vt.onpointerdown = function (e) { if (!w.classList.contains('e3') || busy || e.button) return; dr = { x: e.clientX, y: e.clientY }; try { vt.setPointerCapture(e.pointerId); } catch (_) {} vt.classList.add('drag'); e.preventDefault(); };
  vt.onpointermove = function (e) { if (!dr) return; vt.style.setProperty('--tx', e.clientX - dr.x + 'px'); vt.style.setProperty('--ty', e.clientY - dr.y + 'px'); };
  vt.onpointerup = vt.onpointercancel = function () { if (!dr) return; dr = null; vt.classList.remove('drag'); drop(); };
  vt.onkeydown = function (e) { if (w.classList.contains('e3') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drop(); } };
  function drop() {
    if (busy) return; busy = true; st.textContent = '';
    var no = pad(E.no.value), nm = E.name.value.trim(), r = bw.getBoundingClientRect(), v = vt.offsetParent.getBoundingClientRect();
    vt.style.setProperty('--tx', r.left + r.width / 2 - v.left - vt.offsetLeft - vt.offsetWidth / 2 + 'px'); vt.style.setProperty('--ty', r.top + r.width * .075 - v.top - vt.offsetTop - vt.offsetHeight * .9 + 'px');
    vt.offsetWidth; vt.classList.add('go2'); setTimeout(function () { vt.classList.add('dn'); }, still ? 0 : 420);
    var sent = window.JWC_send({ why: (EARLY ? 'TEST BEFORE OPENING\n' : '') + 'Ticket draw, no. ' + no + '\nMay share on Instagram: ' + (q('#dxs').checked ? 'yes' : 'no') + '\n\n' + ta.value.trim(), name: nm + ', ticket ' + no, email: E.email.value.trim(), trap: E.trap.value }), wait = new Promise(function (ok) { setTimeout(ok, still ? 0 : 1080); });
    sent.catch(function () {}); wait.then(function () { st.textContent = 'Sending'; return sent; }).then(function () { busy = false; done = 1; try { localStorage.setItem(KEY, no); } catch (e) {} step(4); q('.f4 h2').focus({ preventScroll: true }); },
      function () { busy = false; step(3); st.textContent = 'That did not send. Tap the ticket to try again, or write to justwhyclub@gmail.com'; });
  }
})();

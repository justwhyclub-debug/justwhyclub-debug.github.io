/* Malá kino tabula pri gramofóne: riadky sú priame odkazy na náš Instagram a YouTube (jeden klik). */
(function () {
  var K = '#17120e', C = '#F4EFE3', bulbs = '', x;
  for (x = 20; x < 300; x += 29) bulbs += '<circle cx="' + x + '" cy="' + (313 + (x % 3)) + '" r="7.5"/>';
  function H(w, h, q) {
    var a = q[0], b = q[1], c = q[2], d = q[3], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], n = x1 * y2 - x2 * y1, g = (sx * y2 - x2 * sy) / n, f = (x1 * sy - sx * y1) / n;
    return 'matrix3d(' + [(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + f * d[0]) / h, (d[1] - a[1] + f * d[1]) / h, 0, f / h, 0, 0, 1, 0, a[0], a[1], 0, 1].map(function (v) { return v.toFixed(8); }).join(',') + ')';
  }
  /* rohy tabule v tlačidle (tlačidlo začína v bode 1450, 486 izby) */
  var b = document.createElement('div'); b.id = 'h-soc';
  function a(c, h, n) { return '<a class="' + c + '" href="' + h + '" target="_blank" rel="noopener" draggable="false" aria-label="Follow us on ' + n + '"></a>'; }
  b.innerHTML = a('ig', 'https://www.instagram.com/justwhyclub/', 'Instagram') + a('yt', 'https://www.youtube.com/@justwhyclub', 'YouTube') + '<svg class="sd" viewBox="0 0 126 140" aria-hidden="true"><path d="M2 109L104 137L124 131L118 34L112 10Z" fill="' + K + '" opacity=".32"/></svg>' +
    '<svg class="fc" viewBox="0 0 300 334" aria-hidden="true" style="transform:' + H(300, 334, [[16, 9], [114, 8], [104, 134], [5, 107]]) + '"><g stroke="' + K + '" stroke-width="11" stroke-linejoin="round"><path d="M2 3L148 0L299 2L297 83L1 85Z" fill="#0047AB"/><path class="ri" d="M1 84L297 83L298 188L150 190L2 187Z"/><path class="ry" d="M2 187L150 190L298 188L299 293L2 291Z"/><path d="M2 291L299 293L298 333L0 332Z" fill="#B8402B"/></g><g fill="#FFD98A" stroke="' + K + '" stroke-width="4">' + bulbs + '</g><g font-family="Plex" font-weight="500" font-size="43"><text x="150" y="58" text-anchor="middle" fill="' + C + '">FOLLOW US</text><text x="22" y="152" fill="' + K + '">INSTAGRAM</text><text x="22" y="255" fill="#B8402B">YOUTUBE</text></g></svg>';
  document.getElementById('hid').appendChild(b);
})();

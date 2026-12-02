(function () {
  var m = location.search.match(/[?&]boot=(\d)/) || location.hash.match(/^#boot(\d)$/);
  var force = m ? parseInt(m[1], 10) : 0;
  var COUNT = 6;
  if (!force) {
    try {
      if (sessionStorage.getItem('booted')) { return; }
      sessionStorage.setItem('booted', '1');
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  }

  var BLUE = '#0142A8', NAVY = '#0B2350', ORANGE = '#FF7701', LINE = '#9AA7BC';

  function pt(cx, cy, r, a) { return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); }
  function hex(cx, cy, r, rot) {
    var p = [];
    for (var k = 0; k < 6; k++) { p.push(pt(cx, cy, r, rot + k * Math.PI / 3).replace(' ', ',')); }
    return p.join(' ');
  }
  function gear(cx, cy, z, mod) {
    var r = mod * z / 2, ra = r + mod, rf = r - 1.25 * mod, s = 2 * Math.PI / z, d = '';
    for (var k = 0; k < z; k++) {
      var a = k * s;
      d += (k ? 'L' : 'M') + pt(cx, cy, rf, a - s * 0.27) + 'L' + pt(cx, cy, ra, a - s * 0.13) + 'L' + pt(cx, cy, ra, a + s * 0.13) + 'L' + pt(cx, cy, rf, a + s * 0.27);
    }
    return d + 'Z';
  }
  function svg(inner) { return '<svg class="bootfig" viewBox="0 0 520 200" fill="none" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }
  function geo(inner) { return svg(inner) + '<p class="bootcap">ロボットをもっと身近に</p>'; }

  var views = {
    1: function () {
      return '<p class="bootmsg">ロボットをもっと身近に</p><div class="track"><img src="images/ctr-run.png" alt=""></div>';
    },
    2: function () {
      var h = hex(260, 98, 80, -Math.PI / 2), s = '';
      [44, 83, 122].forEach(function (y, i) {
        s += '<rect class="b-slide" style="--d:' + (0.1 + i * 0.16) + 's" x="150" y="' + y + '" width="220" height="31" fill="' + ORANGE + '"/>';
      });
      return geo('<defs><clipPath id="bh"><polygon points="' + h + '"/></clipPath></defs>' +
        '<g clip-path="url(#bh)"><g transform="rotate(-33 260 98)">' + s + '</g></g>' +
        '<g class="b-draw" style="--l:500;--t:1s;--d:.5s"><path d="M' + h.split(' ').join('L') + 'Z" stroke="' + NAVY + '" stroke-width="2"/></g>' +
        '<path class="b-fade" style="--d:.9s" d="M120 98H400M260 4V192" stroke="' + LINE + '" stroke-width="1" stroke-dasharray="16 4 2 4"/>');
    },
    3: function () {
      return geo('<path class="b-fade" style="--d:.1s" d="M110 100H420M215 8V192M332 30V170" stroke="' + LINE + '" stroke-width="1" stroke-dasharray="16 4 2 4"/>' +
        '<g class="b-fade" style="--d:.15s"><path class="b-ga" d="' + gear(215, 100, 16, 9) + '" stroke="' + BLUE + '" stroke-width="2.4" fill="#E8EEF8"/>' +
        '<path class="b-gb" d="' + gear(332, 100, 10, 9) + '" stroke="' + ORANGE + '" stroke-width="2.4" fill="#FFF1E3"/>' +
        '<circle cx="215" cy="100" r="14" stroke="' + BLUE + '" stroke-width="2.4" fill="#FFFFFF"/><circle cx="332" cy="100" r="10" stroke="' + ORANGE + '" stroke-width="2.4" fill="#FFFFFF"/></g>');
    },
    4: function () {
      var holes = '';
      [[178, 62], [342, 62], [178, 128], [342, 128]].forEach(function (c, i) {
        holes += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="8" style="--l:52;--t:.3s;--d:' + (0.7 + i * 0.08) + 's"/>';
      });
      return geo('<g class="b-draw" stroke="' + NAVY + '" stroke-width="2.2">' +
        '<path d="M160 32H360a10 10 0 0 1 10 10V148a10 10 0 0 1-10 10H160a10 10 0 0 1-10-10V42a10 10 0 0 1 10-10Z" style="--l:690;--t:.9s"/>' +
        '<circle cx="260" cy="95" r="27" style="--l:172;--t:.5s;--d:.55s"/>' + holes + '</g>' +
        '<path class="b-fade" style="--d:1s" d="M218 95H302M260 53V137" stroke="' + ORANGE + '" stroke-width="1" stroke-dasharray="14 4 2 4"/>' +
        '<g class="b-fade" style="--d:1.1s" stroke="' + BLUE + '" stroke-width="1"><path d="M150 166V188M370 166V188M150 181H370M150 181l9-3.5v7ZM370 181l-9-3.5v7Z" fill="' + BLUE + '"/>' +
        '<path d="M378 32H404M378 158H404M397 32V158M397 32l-3.5 9h7ZM397 158l-3.5-9h7Z" fill="' + BLUE + '"/></g>' +
        '<g class="b-fade" style="--d:1.2s" fill="' + BLUE + '" font-size="11" font-family="Arial,sans-serif" text-anchor="middle"><text x="260" y="177">220</text><text x="412" y="99">126</text></g>');
    },
    5: function () {
      var t = '', p = '';
      for (var k = 0; k < 4; k++) {
        var y = 40 + 26 * k, x = 250 - 26 * k, y2 = y + 40;
        t += '<path d="M66 ' + y + 'H' + x + 'l40 40H454" style="--l:460;--t:.75s;--d:' + (0.1 + k * 0.14) + 's"/>';
        p += '<circle class="b-pop" style="--d:' + (0.05 + k * 0.14) + 's" cx="60" cy="' + y + '" r="6.5"/><circle class="b-pop" style="--d:' + (0.8 + k * 0.14) + 's" cx="460" cy="' + y2 + '" r="6.5"/>';
      }
      return geo('<g class="b-draw" stroke="' + BLUE + '" stroke-width="5">' + t + '</g>' +
        '<g stroke="' + ORANGE + '" stroke-width="3.2" fill="#FFFFFF">' + p + '</g>');
    },
    6: function () {
      var r = 24, s = '', on = { '2,0': ORANGE, '5,1': ORANGE, '7,2': ORANGE, '1,2': BLUE, '4,0': BLUE, '6,1': BLUE, '3,1': '#E8EEF8', '8,0': '#E8EEF8', '0,1': '#E8EEF8' };
      for (var c = 0; c < 9; c++) {
        for (var w = 0; w < 3; w++) {
          var cx = 116 + c * 36, cy = 50 + w * 41.6 + (c % 2 ? 20.8 : 0), f = on[c + ',' + w];
          s += '<polygon class="b-pop" style="--d:' + (0.08 + c * 0.09 + w * 0.05).toFixed(2) + 's" points="' + hex(cx, cy, r - 2.5, 0) + '" stroke="' + (f && f !== '#E8EEF8' ? f : NAVY) + '" stroke-width="1.6" fill="' + (f || 'none') + '"/>';
        }
      }
      return geo(s);
    }
  };

  var n = force;
  if (!n || !views[n]) {
    var last = 0;
    try { last = parseInt(localStorage.getItem('bootlast'), 10) || 0; } catch (e) {}
    do { n = 1 + Math.floor(Math.random() * COUNT); } while (n === last);
    try { localStorage.setItem('bootlast', String(n)); } catch (e) {}
  }

  var b = document.createElement('div');
  b.id = 'boot';
  b.setAttribute('aria-hidden', 'true');
  b.innerHTML = '<div class="bootwrap' + (n > 1 ? ' geo' : '') + '">' + views[n]() + '<p class="bootload">LOADING</p></div>';
  document.body.appendChild(b);
  setTimeout(function () {
    b.classList.add('done');
    setTimeout(function () { if (b.parentNode) { b.parentNode.removeChild(b); } }, 450);
  }, 2000);
})();

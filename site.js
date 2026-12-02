(function () {
  var btn = document.querySelector('.menubtn');
  var nav = document.getElementById('mainnav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var vid = document.querySelector('.kv-video');
  if (vid) {
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saver = navigator.connection && navigator.connection.saveData;
    function begin() {
      if (!vid.getAttribute('src')) { vid.setAttribute('src', vid.getAttribute('data-src')); }
      var p = vid.play();
      if (p && p.catch) { p.catch(function () {}); }
    }
    function flip() { if (vid.paused) { begin(); } else { vid.pause(); } }
    vid.addEventListener('click', flip);
    vid.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
    if (!calm && !saver) { begin(); }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.yt'), function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-id') + '?autoplay=1&rel=0';
      f.title = b.getAttribute('data-title') || '動画';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      var w = document.createElement('div');
      w.className = 'yt';
      w.style.cursor = 'default';
      w.appendChild(f);
      b.parentNode.replaceChild(w, b);
    });
  });

  var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target && target.classList.contains('item')) {
    var more = target.querySelector('details');
    if (more) { more.open = true; }
    target.scrollIntoView();
  }

  if (window.Intl && Intl.Segmenter) {
    var seg = new Intl.Segmenter('ja', { granularity: 'word' });
    var JA = /[\u3040-\u30ff\u4e00-\u9fff]/, HIRA = /^[\u3041-\u309f\u30fc]{1,2}$/, ALLK = /^[\u4e00-\u9fff\u3005]+$/, KRUN = /[\u4e00-\u9fff\u3005]+$/, KATA = /[\u30a1-\u30fa\u30fc]$/;
    var CLOSE = /^[、。，．・：；）」』】〉》！？!?,.)\]／〜~％%]/, OPEN = /[（「『【〈《(\[／〜~]$/, STOP = /[、。・：]$/, ASC = /[A-Za-z0-9×_.\-]/;
    var PRE = /^[当各本同新旧全第両非未再準約]$/;
    var PART = /^(から|まで|より|によって|として|について|において|における|など|ながら|だけ|ほか|ので|でも|には|では|とは|への|での|との|からの|までの|する|した|して|します|しました|している|です|ます|でした|ません|ください|できる|できます|できない|される|された|ある|あります|いる|います|なる|なります|ための|ため)$/;
    var KEEP = ['ものづくり', 'はんだ付け', 'まつどゼロウェイスト', 'NPO法人', '松戸技術革新センター', '松戸ロボット研究会', '松戸ロボティクス', 'Matsudo Tech Lab', '通し穴', '下穴', 'ねじ締結', 'ヤマト運輸', 'お問い合わせ', 'ワークショップ', '千葉県柏市十余二', 'キネティック', 'ライントレース', 'インサートナット', 'オムニホイール', 'ステッピングモーター', 'インホイール', 'アルミアングル', 'チップソー', 'ボール盤', 'フライス盤', '3Dプリンター', '3Dプリント', 'NT松戸', 'Mロボ', '溶け込んだ', '取り組んで', '初めての方', '持ち帰り', 'キネティックディスプレイ', 'インホイールモーター', '輸送ロボット', 'ステッピングモーター', 'スマートフォン', 'ソーラークッカー', 'アルミブランケット', 'オムニホイール', 'ウェブサイト', 'プレゼンテーション', '受け付け', '組み立て', '使い分け', '削り出し', '打ち合わせ', '見積もり'];
    var GLUE = ['Matsudo Tech Lab', 'M-TICAD Professional', 'M-TIC AutoDrive', 'M-TIC Detect', 'Vision Studio', 'Raspberry Pi 4B', 'Raspberry Pi', 'Conversing Heads', 'Japan Open', 'World League', 'Autodesk Inventor', 'Autodesk Fusion', 'Bambu Lab', 'Bambu Studio', 'Creality Print', 'UltiMaker Cura', 'CTR mini', 'Line Eye', 'Web Tools', 'Hayabusa Racing', 'CHANGE HOLDINGS', 'X-place 2F', 'CWR CAR', 'Linax php type', 'Pipe Game', 'Solar Cooker'];
    var NB = String.fromCharCode(160);
    function glueNames(text) {
      GLUE.forEach(function (g) { if (text.indexOf(g) >= 0) { text = text.split(g).join(g.split(' ').join(NB)); } });
      return text;
    }
    function cuts(text) {
      var out = [], cur = '', pos = 0, glue = false;
      Array.from(seg.segment(text)).forEach(function (x) {
        var s = x.segment, last = cur.slice(-1);
        var join = cur === '' || glue || last === NB || CLOSE.test(s) || /^\s+$/.test(s) ||
          ((HIRA.test(s) || PART.test(s)) && !STOP.test(cur)) ||
          (ASC.test(last) && (ASC.test(s.charAt(0)) || /^[\u30a0-\u30ff]/.test(s))) ||
          (ALLK.test(s) && KRUN.test(cur) && (s.length === 1 || cur.match(KRUN)[0].length + s.length <= 5)) ||
          (s.length === 1 && ALLK.test(s) && KATA.test(cur)) ||
          (KATA.test(cur) && /^[\u30a1-\u30fa\u30fc]+$/.test(s) && (s.length <= 2 || cur.match(/[\u30a1-\u30fa\u30fc]+$/)[0].length <= 2 || cur.match(/[\u30a1-\u30fa\u30fc]+$/)[0].length + s.length <= 8)) ||
          (cur.length === 1 && ALLK.test(cur) && /^[\u30a1-\u30fa\u30fc]+$/.test(s)) ||
          (/[0-9０-９]$/.test(cur) && /^[\u4e00-\u9fff]/.test(s) && s.length <= 2) ||
          (/[0-9][年月]$/.test(cur) && /^[0-9]/.test(s));
        if (s === 'お' || s === 'ご') { join = cur === '' || glue; }
        if (!join) { out.push(pos); cur = ''; }
        cur += s; pos += s.length;
        glue = OPEN.test(s) || s === 'お' || s === 'ご' || PRE.test(cur);
      });
      var q = /「[^「」]{1,8}」/g, mq;
      while ((mq = q.exec(text))) {
        var q0 = mq.index, q1 = q0 + mq[0].length;
        out = out.filter(function (c) { return c <= q0 || c >= q1; });
      }
      KEEP.forEach(function (k) {
        var i = -1;
        while ((i = text.indexOf(k, i + 1)) >= 0) { out = out.filter(function (c) { return c <= i || c >= i + k.length; }); }
      });
      return out;
    }
    var sel = 'h1,h2,h3,.finder a,.tblock div,figcaption,.dtable th,.replist a,.replinks a,.reports td:not([class]),.it-name,.it-sub,.toc a,.fcol a,.panel h2,.doclist a';
    var shortSel = '.dtable td,.spec td,.it-sum,.news li>span:last-child,.history span,.plain li,.mvv dd,.about dd,.steps li,.reports td.ver';
    Array.prototype.forEach.call(document.querySelectorAll(sel + ',' + shortSel), function (el) {
      if (el.closest('.pw')) { return; }
      if (el.matches(shortSel) && (el.textContent.length > 40 || el.querySelector('ul,ol,details,table,div,p'))) { return; }
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = w.nextNode())) { nodes.push(n); }
      nodes.forEach(function (node, ni) {
        var text = glueNames(node.nodeValue);
        var prev = node.previousSibling, next = node.nextSibling;
        if (next && next.nodeType === 1 && next.classList.contains('nw') && /[\u3040-\u30ff\u4e00-\u9fff]$/.test(text)) { node.parentNode.insertBefore(document.createElement('wbr'), next); }
        if (prev && prev.nodeType === 1 && prev.classList.contains('nw') && /^ [A-Za-z0-9]/.test(text)) { text = NB + text.slice(1); }
        if (text !== node.nodeValue) { node.nodeValue = text; }
        if (!JA.test(text) || node.parentNode.closest('.nw,.tag,.k,.d,.c,.w,.org,.num,.status,.model,.it-model,.vnote')) { return; }
        var c = cuts(text);
        if (ni === nodes.length - 1) {
          while (c.length && text.slice(c[c.length - 1]).replace(/[、。）」』\s]/g, '').length <= 3) { c.pop(); }
        }
        if (!c.length && !/・./.test(text)) { return; }
        var f = document.createDocumentFragment(), p0 = 0;
        c.concat([text.length]).forEach(function (i, k) {
          var part = text.slice(p0, i), piece;
          if (k) { f.appendChild(document.createElement('wbr')); }
          if (/・./.test(part) && part.length <= 14) {
            piece = document.createElement('nb-x');
            piece.textContent = part;
          } else {
            piece = document.createTextNode(part);
          }
          f.appendChild(piece);
          p0 = i;
        });
        node.parentNode.replaceChild(f, node);
      });
      el.classList.add('pw');
    });
    Array.prototype.forEach.call(document.querySelectorAll('main p,main li,main dd,main td'), function (el) {
      if (el.closest('.pw') || el.querySelector('p,ul,ol,dl,table,details,div,figure,button')) { return; }
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = w.nextNode())) { nodes.push(n); }
      nodes.forEach(function (node) {
        var t = glueNames(node.nodeValue);
        if (t !== node.nodeValue) { node.nodeValue = t; }
      });
      var last = nodes[nodes.length - 1];
      if (!last || el.textContent.length < 14) { return; }
      var text = last.nodeValue.replace(/\s+$/, '');
      if (text.length < 8 || !JA.test(text.slice(-4))) { return; }
      var tail = document.createElement('nb-x');
      tail.textContent = text.slice(-4);
      last.nodeValue = text.slice(0, -4);
      last.parentNode.insertBefore(tail, last.nextSibling);
    });
  }

  var hist = document.getElementById('hist');
  if (hist) {
    var chips = hist.querySelectorAll('.chip');
    var secs = hist.querySelectorAll('.ysec');
    function filter(c) {
      Array.prototype.forEach.call(chips, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === c ? 'true' : 'false'); });
      Array.prototype.forEach.call(secs, function (s) {
        var any = false;
        Array.prototype.forEach.call(s.querySelectorAll('tr[data-cat]'), function (r) {
          var on = c === 'all' || r.getAttribute('data-cat').split(' ').indexOf(c) >= 0;
          r.hidden = !on;
          if (on) { any = true; }
        });
        s.hidden = !any;
        var ph = s.querySelector('.pgrid');
        if (ph) { ph.hidden = c !== 'all'; }
      });
    }
    Array.prototype.forEach.call(chips, function (b) {
      b.addEventListener('click', function () { filter(b.getAttribute('data-filter')); });
    });
  }
})();

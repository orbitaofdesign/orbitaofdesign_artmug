/* 오르비타 리뉴얼 인트로: 달이 떠오름 → 우주선 착륙 → 별·행성 → 로고 → 첫째 문장 → 둘째 문장 → 신청 가능 → 구름이 차오르며 하얀 본문으로
   OrbIntro(host, {full:true})  full = 화면 전체 폭으로 펼침(아트머그 페이지에서 사용)
   움직임은 스크롤 위치로만 진행. 폰·터치 기기·'동작 줄이기'에서는 완성 장면이 멈춘 상태로 나옴 */
(function (root) {
  'use strict';
  var me = document.currentScript && document.currentScript.src || '';
  var BASE = (me ? me.replace(/[^\/]*$/, '') : '') + 'renewal/intro/';
  var CSS = "@font-face{font-family:'DNFBitBitv2';src:url('" + BASE + "DNFBitBitv2.woff2') format('woff2');font-display:block}" +
    '.oi3,.oi3 *{box-sizing:border-box;margin:0;padding:0}' +
    '.oi3{position:relative;display:block;background:#050507;text-align:center;line-height:1;padding:0 !important}' +
    '.oi3-st{position:sticky;top:0;width:100%;overflow:hidden;background:#050507}' +
    '.oi3-st img,.oi3-st canvas,.oi3-tx{position:absolute;left:0;top:0;max-width:none !important;border:0;pointer-events:none;user-select:none}' +
    '.oi3-st img{display:block;height:auto;will-change:transform}' +
    '.oi3-gl{position:absolute;inset:0;will-change:opacity;background:radial-gradient(60% 55% at 50% 78%,rgba(255,208,64,.24),rgba(255,208,64,.07) 50%,transparent 76%)}' +
    '.oi3-wh{position:absolute;left:0;right:0;bottom:0;height:4%;background:linear-gradient(rgba(255,255,255,0),#fff 92%);opacity:0;will-change:opacity;pointer-events:none}' +
    '.oi3-tw{animation:oi3tw 4.2s ease-in-out infinite}@keyframes oi3tw{50%{opacity:.35}}' +
    ".oi3-tx{width:100%;font-family:'DNFBitBitv2',sans-serif;font-weight:400;color:#faf9f6;white-space:nowrap}" +
    // 글자: 픽셀 단위로 왼쪽→오른쪽 켜짐, 이후 7초마다 RGB 글리치 (시안 3 우주 픽스와 같은 효과)
    '.oi3-tx span{position:relative;display:block;width:max-content;margin:0 auto !important;clip-path:inset(-30px 100% -30px -30px)}.oi3-tx span+span{color:#ffd040}' +
    '.oi3-tx span::before,.oi3-tx span::after{content:attr(data-t);position:absolute;left:0;top:0;pointer-events:none;opacity:0;mix-blend-mode:screen}.oi3-tx span::before{color:#fff0a8}.oi3-tx span::after{color:#ff9a00}' +
    '.oi3-lg,.oi3-go{opacity:0}.oi3-on .oi3-lg{animation:oi3in .55s cubic-bezier(.2,1.4,.4,1) forwards}' +
    '.oi3-on .oi3-tx span{animation:oi3wipe .7s steps(9) .5s forwards}.oi3-on .oi3-tx span+span{animation-delay:1.15s}.oi3-on .oi3-go{animation:oi3in .45s cubic-bezier(.2,1.4,.4,1) 1.9s forwards}' +
    '.oi3-on .oi3-tx span::before{animation:oi3g1 7s 3.4s infinite}.oi3-on .oi3-tx span::after{animation:oi3g2 7s 3.4s infinite}.oi3-on .oi3-tx span+span::before,.oi3-on .oi3-tx span+span::after{animation-delay:6.7s}' +
    '.oi3-off .oi3-lg,.oi3-off .oi3-go{opacity:1}.oi3-off .oi3-tx span{clip-path:none}' +
    '@keyframes oi3in{0%{opacity:0;scale:.7}100%{opacity:1;scale:1}}@keyframes oi3wipe{to{clip-path:inset(-30px -30px -30px -30px)}}' +
    '@keyframes oi3g1{0%,93%,99%,100%{opacity:0;transform:none;clip-path:inset(0)}94%{opacity:.9;transform:translate(-5px,0);clip-path:inset(12% 0 58% 0)}95.5%{opacity:.9;transform:translate(4px,0);clip-path:inset(58% 0 18% 0)}97%{opacity:.9;transform:translate(-3px,0);clip-path:inset(34% 0 44% 0)}98%{opacity:.6;transform:translate(2px,0);clip-path:inset(70% 0 6% 0)}}' +
    '@keyframes oi3g2{0%,93%,99%,100%{opacity:0;transform:none;clip-path:inset(0)}94%{opacity:.9;transform:translate(5px,0);clip-path:inset(48% 0 26% 0)}95.5%{opacity:.9;transform:translate(-4px,0);clip-path:inset(8% 0 70% 0)}97%{opacity:.9;transform:translate(3px,0);clip-path:inset(62% 0 12% 0)}98%{opacity:.6;transform:translate(-2px,0);clip-path:inset(20% 0 60% 0)}}' +
    ".oi3-go{position:absolute;left:50%;translate:-50% 0;display:inline-flex;align-items:center;gap:12px;height:36px !important;width:auto !important;padding:0 22px !important;will-change:transform,opacity;border-radius:18px;background:#000;border:1.5px solid #ffd040;color:#ffd040;font:400 16px/1 'DNFBitBitv2',sans-serif;letter-spacing:1px;white-space:nowrap}" +
    '.oi3-go i{width:7px;height:7px;border-radius:50%;background:#ffd040;animation:oi3tw 1.8s ease-in-out infinite}' +
    '.oi3-hint{position:absolute;left:50%;translate:-50% 0;bottom:32px;width:32px;height:32px;color:#242424;animation:oi3dn 1.8s ease-in-out infinite}@keyframes oi3dn{50%{transform:translateY(8px)}}' +
    '@media (prefers-reduced-motion:reduce){.oi3 *{animation:none !important}}';

  // 이름, 가로(-1~1), 세로(0~1), 크기(화면 높이 대비), 기울기, 나타나는 시점
  var SKY = [
    ['earth', -.66, .29, .25, 0, 0.22], ['planet-cream-s', -.44, .585, .078, 0, 0.36], ['planet-cream', .60, .235, .15, 0, 0.29], ['planet-magenta', .545, .575, .102, 0, 0.4],
    ['star5-a', -.36, .14, .072, 0, 0.31], ['star4-gold', .37, .13, .054, 10, 0.35], ['star5-gold', .82, .66, .06, 20, 0.45], ['star4-a', -.86, .56, .058, 0, 0.38], ['star5-b', -.9, .1, .046, 0, 0.47],
    ['sparkle', -.24, .37, .046, 0, 0.5], ['sparkle', .24, .4, .04, 20, 0.54], ['sparkle', .44, .33, .032, 0, 0.52], ['ball-orange', -.53, .47, .026, 0, 0.47], ['ball-light', .78, .39, .022, 0, 0.52]
  ];
  // 폰 화면: 글자와 겹치지 않는 자리 (가로, 세로)
  var SM = { 0: [-.68, .43], 1: [-.8, .63], 2: [.7, .42], 3: [.74, .6], 4: [-.68, .1], 5: [.62, .1], 6: [.9, .7], 7: [-.92, .3], 8: [-.86, .04], 9: [-.3, .4], 10: [.3, .43], 11: [.86, .28], 12: [-.4, .52], 13: [.44, .53] };
  function C(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function seg(p, a, b) { return C((p - a) / (b - a), 0, 1); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function ez(t) { return t * t * (3 - 2 * t); }
  function pop(t) { return t <= 0 ? 0 : 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2); }
  function R(n) { return Math.round(n * 100) / 100; }

  root.OrbIntro = function (host, opt) {
    opt = opt || {};
    if (host.__oi3) return host.__oi3;
    if (!document.getElementById('oi3-css')) { var s = document.createElement('style'); s.id = 'oi3-css'; s.textContent = CSS; document.head.appendChild(s); }
    host.classList.add('oi3');
    function img(n, alt) { return '<img data-n="' + n + '" src="' + BASE + n + (n === 'logo' ? '.png' : '.webp') + (/^cloud/.test(n) ? '?v=2' : '') + '" alt="' + (alt || '') + '" draggable="false">'; }
    host.innerHTML = '<div class="oi3-st"><canvas></canvas><canvas class="oi3-tw"></canvas><div class="oi3-gl"></div>' +
      SKY.map(function (k) { return img(k[0]); }).join('') + img('moon') +
      img('puff').repeat(7) + img('smoke') + img('rocket') +
      img('cloud-back') + img('cloud-front') + '<div class="oi3-wh"></div>' + '<div class="oi3-lg" style="position:absolute;inset:0">' + img('logo', '오르비타 로고') + '</div><div class="oi3-tx"><span data-t="당신의 상상을 현실로!">당신의 상상을 현실로!</span><span data-t="오르비타 디자인 커미션">오르비타 디자인 커미션</span></div>' +
      '<div class="oi3-go"><i></i>신청 가능</div>' +
      '<svg class="oi3-hint" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></div>';
    var st = host.firstChild, q = function (n) { return [].slice.call(st.querySelectorAll('[data-n="' + n + '"]')); };
    var im = [].slice.call(st.querySelectorAll('img')), sky = im.slice(0, SKY.length), moon = q('moon')[0], puff = q('puff'), smoke = q('smoke')[0], rocket = q('rocket')[0], logo = q('logo')[0], c1 = q('cloud-back')[0], c2 = q('cloud-front')[0];
    var tx = st.querySelector('.oi3-tx'), go = st.querySelector('.oi3-go'), hint = st.querySelector('.oi3-hint'), gl = st.querySelector('.oi3-gl'), wh = st.querySelector('.oi3-wh'), cv = st.querySelectorAll('canvas');
    var W = 0, H = 0, L = {}, cur = -1, cx2 = 0, still = null, seen = false;

    function put(e, x, y, w, h, r, k, o) { // 가운데 기준
      e.style.transform = 'translate3d(' + R(x - w / 2) + 'px,' + R(y - h / 2) + 'px,0) rotate(' + R(r || 0) + 'deg) scale(' + R(k == null ? 1 : k) + ')';
      var v = o == null || o > .003; if (e.__v !== v) { e.__v = v; e.style.visibility = v ? '' : 'hidden'; }
      if (o != null || e.__o) { e.__o = 1; e.style.opacity = o == null ? 1 : R(o); }
    }
    function stars() {
      var d = Math.min(2, devicePixelRatio || 1), sd = 11, rnd = function () { return (sd = sd * 16807 % 2147483647) / 2147483647; };
      [].forEach.call(cv, function (c, l) {
        c.width = W * d; c.height = H * d; c.style.width = W + 'px'; c.style.height = H + 'px';
        var x = c.getContext('2d'); x.scale(d, d);
        for (var i = 0, n = Math.round(W * H / 14000); i < n; i++) { x.globalAlpha = .35 + rnd() * .65; x.fillStyle = rnd() < .28 ? '#ffd040' : '#fff'; x.beginPath(); x.arc(rnd() * W, rnd() * H, .6 + rnd() * (l ? 1.1 : .5), 0, 7); x.fill(); }
      });
    }
    function size() {
      var sm = matchMedia('(max-width:600px),(hover:none),(prefers-reduced-motion:reduce)').matches || !!opt.still;
      if (opt.full) { host.style.marginLeft = '0px'; host.style.width = document.documentElement.clientWidth + 'px'; host.style.marginLeft = -(host.getBoundingClientRect().left + scrollX) + 'px'; }
      still = sm;
      var w = host.clientWidth, h = sm ? C(w * 1.35, 440, 640) : innerHeight;
      if (w === W && h === H) return;
      W = w; H = h; st.style.height = H + 'px'; host.style.height = (sm ? H : Math.round(H * 2.5)) + 'px';
      var u = Math.min(1, W / (H * 1.15)); // 폭이 좁으면 물건도 작게
      L.u = u; L.half = Math.min(W / 2, H * .95);
      L.mw = Math.min(H * 1.62, W * 1.75); L.mh = L.mw * .6 * 4447 / 4469; L.T = H * .665; L.off = L.mw * 358 / 4469; // off: 이미지 위쪽 빛 번짐 두께
      L.rh = H * .29 * Math.max(.82, u); L.rw = L.rh * 1658 / 2084; L.sw = L.rw * 1.62; L.sh = L.sw * smokeR;
      L.lg = H * .125; L.fs = C(H * .034, 18, Math.min(32, W * .056));
      moon.style.width = L.mw + 'px'; rocket.style.width = L.rw + 'px'; smoke.style.width = L.sw + 'px'; logo.style.width = L.lg + 'px';
      L.lh = L.lg * (logo.naturalHeight / logo.naturalWidth || 1);
      L.cw = Math.max(W * 1.04, H * 1.7); c1.style.width = c2.style.width = L.cw + 'px';
      sky.forEach(function (e, i) { e.style.width = H * SKY[i][3] * Math.max(.7, u) + 'px'; });
      puff.forEach(function (e) { e.style.width = L.rw * .16 + 'px'; });
      L.fs = Math.round(L.fs); tx.style.fontSize = L.fs + 'px'; tx.style.lineHeight = '1.35'; tx.lastChild.style.fontSize = Math.round(L.fs * 1.3) + 'px'; tx.style.transform = 'translateY(' + Math.round(H * .05 + L.lh + H * .02) + 'px)';
      go.style.top = Math.round(H * .05 + L.lh + H * .02 + tx.offsetHeight + H * .014) + 'px';
      stars(); draw(sm ? 1 : Math.max(0, cur), 0);
    }
    var smokeR = 0.5;
    function draw(p, now, ex) {
      ex = ex || 0;
      var cx = W / 2, t = now / 1000, m = ez(seg(p, 0, .36)), e = 1 - Math.pow(1 - seg(p, .14, .57), 2.2), b = still ? 0 : 1;
      gl.style.opacity = R(.35 + .65 * m);
      var my = mix(H * .86, L.T, m); // 달 윗면
      put(moon, cx, my - L.off + L.mh / 2, L.mw, L.mh);
      // 착륙이 끝나면 로고 → 첫째 문장 → 둘째 문장 → 신청 가능 순서로 켜짐 (뒤로 돌아가면 다시 꺼짐)
      put(logo, cx, H * .05 + L.lh / 2, L.lg, L.lh);
      if (still) st.classList.add('oi3-off');
      else { st.classList.remove('oi3-off'); if (p >= .6) st.classList.add('oi3-on'); else if (p < .5) st.classList.remove('oi3-on'); }
      // 구름: 끝부분에서 아래로부터 차올라 흰 본문과 이어짐 (이미지 아래쪽은 완전한 흰색)
      // 고정된 동안에는 .8부터 조금만, 나머지는 인트로가 위로 빠져나가는 동안(ex) 천천히
      var c = still ? 1 : seg(p, .8, 1) * .55 + ex * .45, h1 = L.cw * 340 / 2600, h2 = L.cw * 310 / 2600;
      put(c1, cx, H + h1 * .52 - c * h1 * .84, L.cw, h1);
      put(c2, cx, H + h2 * .55 - c * h2 * .74, L.cw, h2);
      wh.style.opacity = R(still ? 1 : seg(p, .95, 1));
      hint.style.opacity = R(1 - seg(p, 0, .06));
      // 우주선: 오른쪽 위에서 비스듬히 내려와 똑바로 서며 착륙
      var gy = L.T + H * .018, k = 1 - e, x = cx + Math.min(W * .4, H * .7) * Math.pow(k, .8), y = gy - L.rh / 2 - H * .95 * k + (my - L.T), rr = 27 * Math.pow(k, .9);
      put(rocket, x, y, L.rw, L.rh, rr, 1, p < .135 ? 0 : 1);
      // 내려오는 동안 아래로 뿜는 연기 방울
      var a = rr * Math.PI / 180, nx = x - Math.sin(a) * L.rh * .5, ny = y + Math.cos(a) * L.rh * .5, on = seg(p, .16, .22) * (1 - seg(p, .55, .6)), pw = L.rw * .16;
      puff.forEach(function (el, i) { var v = (t * .9 + i / puff.length + p * 6) % 1, w = (i % 3 - 1) * .5 * v; put(el, nx - Math.sin(a - w) * v * L.rh * .5, ny + Math.cos(a - w) * v * L.rh * .5, pw, pw, 0, .5 + v * 1.1, on * (1 - v) * (still ? 0 : 1)); });
      // 착륙 연기
      var sm = seg(p, .51, .64), sk = mix(.35, 1, 1 - Math.pow(1 - sm, 3));
      put(smoke, cx, gy + L.sh * .2 - L.sh * (sk - 1) * .1, L.sw, L.sh, 0, sk, Math.min(1, sm * 2.5));
      sky.forEach(function (el, i) {
        var s = SKY[i], v = seg(p, s[5], s[5] + .13), w = H * s[3] * Math.max(.7, L.u), h = w * (el.naturalHeight / el.naturalWidth || 1);
        put(el, cx + (W < 600 ? SM[i][0] : s[1]) * L.half, H * (W < 600 ? SM[i][1] : s[2]) + (1 - ez(v)) * H * .09 + b * Math.sin(t * .9 + i * 1.9) * H * .006, w, h, s[4] + b * (i > 3 ? Math.sin(t * .7 + i) * 7 : 0), pop(v), Math.min(1, v * 3));
      });
    }
    function tick(now) {
      if (seen && !still) {
        var r = host.getBoundingClientRect(), g = C(-r.top / Math.max(1, r.height - H), 0, 1);
        var g2 = C((-r.top - r.height + H) / (H * .45), 0, 1); cx2 += (g2 - cx2) * .16;
        cur = cur < 0 || Math.abs(g - cur) > .6 ? g : cur + (g - cur) * .16; draw(cur, now, cx2);
      }
      if (seen) requestAnimationFrame(tick);
    }
    new IntersectionObserver(function (es) { var s = es[es.length - 1].isIntersecting; if (s && !seen) { seen = true; requestAnimationFrame(tick); } else if (!s) seen = false; }, { rootMargin: '200px' }).observe(host);
    im.forEach(function (e) { if (!e.complete) e.addEventListener('load', function () { if (e === smoke) smokeR = e.naturalHeight / e.naturalWidth; W = 0; size(); }); });
    if (smoke.naturalWidth) smokeR = smoke.naturalHeight / smoke.naturalWidth;
    addEventListener('resize', size); size();
    return host.__oi3 = { size: size };
  };
})(window);

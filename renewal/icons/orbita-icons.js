/* ORBITA 아이콘 11종 + 움직임
   모양: Lucide (ISC License, lucide.dev) / 움직임: 직접 작성
   사용: <span data-orb-icon="package"></span>  → OrbIcons.mount()
   재생: 마우스를 올릴 때 한 번 (가까운 [data-orb-hover]가 있으면 그 영역 기준).
   마우스가 없는 기기(모바일)와 '동작 줄이기' 설정에서는 멈춘 상태. */
(function (root) {
  'use strict';

  /* ---------- 공통 도구 ---------- */
  // [시간, 값, 시간, 값, …] → 부드럽게 잇는 함수 (단조 3차 보간: 값이 튀지 않음)
  function track(a) {
    var n = a.length / 2, T = [], V = [], m = [], d = [], i;
    for (i = 0; i < n; i++) { T.push(a[2 * i]); V.push(a[2 * i + 1]); }
    for (i = 0; i < n - 1; i++) d.push((V[i + 1] - V[i]) / (T[i + 1] - T[i]));
    m[0] = 0; m[n - 1] = 0;
    for (i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return function (t) {
      if (t <= T[0]) return V[0];
      if (t >= T[n - 1]) return V[n - 1];
      var k = 0; while (t > T[k + 1]) k++;
      var h = T[k + 1] - T[k], s = (t - T[k]) / h, s2 = s * s, s3 = s2 * s;
      return (2 * s3 - 3 * s2 + 1) * V[k] + (s3 - 2 * s2 + s) * h * m[k] + (3 * s2 - 2 * s3) * V[k + 1] + (s3 - s2) * h * m[k + 1];
    };
  }
  function f(n) { return +n.toFixed(3); }
  function mix(a, b, p) { return a + (b - a) * p; }
  function rot(a, x, y) { return 'rotate(' + f(a) + ' ' + x + ' ' + y + ')'; }
  // 곡선 점을 하나씩 옮겨 모양만 바꿈 → 선 굵기는 그대로
  function warp(segs, fn) {
    return segs.map(function (s) {
      var o = s[0], i, p;
      for (i = 1; i < s.length; i += 2) { p = fn(s[i], s[i + 1]); o += (i > 1 ? ' ' : '') + f(p[0]) + ' ' + f(p[1]); }
      return o;
    }).join('');
  }
  function P(name, d, cls) { return '<path data-p="' + name + '"' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '"/>'; }
  // 짧은 선: 시작점(x,y)에서 방향(dx,dy)으로, 거리 a~b 구간만 그림
  function ray(el, r, a, b) {
    if (b - a < 0.03) { el.style.opacity = 0; return; }
    el.style.opacity = 1;
    el.setAttribute('d', 'M' + f(r[0] + r[2] * a) + ' ' + f(r[1] + r[3] * a) + 'L' + f(r[0] + r[2] * b) + ' ' + f(r[1] + r[3] * b));
  }
  var HID = 'M0 0'; // 움직일 때만 보이는 선의 처음 상태 (opacity 0)

  var SEG = /*SEG*/{"b0":[["M",3.828,15.828],["L",8.13,20.13]],"b1":[["M",5.46,11.462],["L",12.461,18.462]],"b2":[["M",6.591,8.465],["C",6.7381,8.1852,7.0087,7.9915,7.321,7.9424],["C",7.6332,7.8934,7.9502,7.9948,8.176,8.216],["L",15.771,15.67],["C",16.0133,15.9082,16.1181,16.2532,16.0491,16.5859],["C",15.9802,16.9187,15.747,17.1936,15.43,17.316],["L",3.296,21.996],["C",2.9288,22.1373,2.5129,22.0502,2.2333,21.7734],["C",1.9537,21.4966,1.8624,21.0816,2,20.713],["L",6.54,8.579],["Z"]],"h0":[["M",11,17],["L",13,19],["C",13.8284,19.8284,15.1716,19.8284,16,19],["C",16.8284,18.1716,16.8284,16.8284,16,16]],"h1":[["M",14,14],["L",16.5,16.5],["C",17.3284,17.3284,18.6716,17.3284,19.5,16.5],["C",20.3284,15.6716,20.3284,14.3284,19.5,13.5],["L",15.62,9.62],["C",14.4487,8.4502,12.5513,8.4502,11.38,9.62],["L",10.5,10.5],["C",9.6716,11.3284,8.3284,11.3284,7.5,10.5],["C",6.6716,9.6716,6.6716,8.3284,7.5,7.5],["L",10.31,4.69],["C",12.1868,2.8182,15.095,2.4598,17.37,3.82],["L",17.84,4.1],["C",18.2658,4.357,18.772,4.4461,19.26,4.35],["L",21,4]],"h2":[["M",21,3],["L",22,14],["L",20,14]],"h3":[["M",3,3],["L",2,14],["L",8.5,20.5],["C",9.3284,21.3284,10.6716,21.3284,11.5,20.5],["C",12.3284,19.6716,12.3284,18.3284,11.5,17.5]],"h4":[["M",3,4],["L",11,4]]}/*END*/;
  var ICONS = {};

  /* ---------- INTRO: door-open ↔ door-closed ---------- */
  (function () {
    var open = track([0, 1, .12, 1, .34, 1.32, .47, 0, .7, 0, .92, .72, 1.1, 1.06, 1.24, 1, 1.67, 1]);
    var knob = track([0, 0, .62, 0, .74, .8, .9, 0, 1.67, 0]);
    var rs = track([0, 0, .74, 0, .9, 2.2, 1.34, 2.2, 1.5, 2.2]), re = track([0, 0, 1.28, 0, 1.5, 2.2]);
    var R = [[2.1, 7.4, -.86, -.5], [1.9, 11, -1, 0], [2.1, 14.6, -.86, .5], [21.9, 7.4, .86, -.5], [22.1, 11, 1, 0], [21.9, 14.6, .86, .5]];
    function panel(p) {
      var L = function (c, o) { return f(mix(c, o, p)); };
      var r2 = f(Math.max(.01, mix(.01, 1, Math.min(p, 1)))), r1 = f(mix(2, 1, Math.min(p, 1)));
      return 'M19 21V5A2 2 0 0 0 ' + L(17, 17.325) + ' ' + L(3, 3.026) + 'L' + L(7, 11.162) + ' ' + L(3, 2.013) +
        'A' + r1 + ' ' + r1 + ' 0 0 0 ' + L(5, 10) + ' ' + L(5, 3) + 'V' + 21 +
        'A' + r2 + ' ' + r2 + ' 0 0 0 ' + L(5.01, 11.124) + ' ' + L(21, 21.992) + 'Z';
    }
    ICONS.intro = {
      label: 'INTRO', dur: 1.55,
      svg: P('fl', 'M10 21H2') + P('fr', 'M10 3H7a2 2 0 0 0-2 2v16') + P('k', 'M14 12h.01') + P('pn', panel(1)) + P('f2', 'M22 21h-3') +
        R.map(function (_, i) { return P('r' + i, HID, 'oi-x'); }).join(''),
      draw: function (e, t) {
        var p = open(t), x = mix(5, 10, p);
        e.fl.setAttribute('d', 'M' + f(x) + ' 21H2');
        e.fr.setAttribute('d', 'M' + f(Math.max(7, x)) + ' 3H7a2 2 0 0 0-2 2v16');
        e.pn.setAttribute('d', panel(p));
        e.k.setAttribute('d', 'M' + f(mix(9, 14, p)) + ' ' + f(12 + knob(t)) + 'h.01');
        R.forEach(function (r, i) { ray(e['r' + i], r, re(t), rs(t)); });
      }
    };
  })();

  /* ---------- NOTICE: megaphone ---------- */
  (function () {
    var a = track([0, 0, .07, 0, .21, -5, .35, -8.5, .52, -10, 1.0, -10, 1.16, -7, 1.3, -2.5, 1.46, 0, 2.04, 0, 2.2, -4, 2.32, -3, 2.48, 0, 2.6, 0]);
    var x = track([0, 0, .07, 0, .52, -1.6, .7, -2.2, 1.95, -2.2, 2.2, -1, 2.5, 0, 2.6, 0]);
    var R = [[23.1, 5.4, .77, -.64], [23.9, 10, 1, 0], [23.1, 14.6, .77, .64]];
    function burst(t, t0) { // 점 → 선 → 멀어지며 점으로 사라짐
      var u = (t - t0) / .44; if (u <= 0 || u >= 1) return [0, 0];
      var h = 1 - Math.pow(1 - u, 2); return [3.1 * Math.pow(u, 1.7), Math.max(3.1 * Math.pow(u, 1.7) + .02, 3.1 * h)];
    }
    ICONS.notice = {
      label: 'NOTICE', dur: 2.6,
      svg: '<g data-p="g"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>' +
        R.map(function (_, i) { return P('r' + i, HID, 'oi-x'); }).join('') + '</g>',
      draw: function (e, t) {
        e.g.setAttribute('transform', 'translate(' + f(x(t)) + ' 0) ' + rot(a(t), 10, 12));
        var b = t < 1.4 ? burst(t, .6) : burst(t, 1.74);
        R.forEach(function (r, i) { ray(e['r' + i], r, b[0], b[1]); });
      }
    };
  })();

  /* ---------- EVENT: party-popper ---------- */
  (function () {
    var ax = track([0, 1, .16, 1, .42, .9, .6, .9, .84, 1.13, .98, 1.12, 1.2, 1.02, 1.34, 1, 1.5, 1]);
    var wd = track([0, 1, .16, 1, .42, 1.13, .6, 1.13, .84, .9, .98, .91, 1.2, .99, 1.34, 1, 1.5, 1]);
    var out = track([0, 0, .16, 0, .52, 1.5]), fade = track([0, 1, .24, 1, .5, 0]);
    var back = track([0, .74, .24, 1.08, .4, 1]), show = track([0, 0, .16, 1]);
    var N = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'];
    var D = ['M10 2.015a3 3 0 0 1 .836 3.216', 'M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2', 'M15 2h.01', 'M21 16h.01', 'M22 11.764a3 3 0 0 0-4.246.247', 'M22 7h.01', 'M6 3h.01'];
    var C = [[10.5, 3.6], [18, 5.5], [15, 2], [21, 16], [20, 11.5], [22, 7], [6, 3]], O = [9.5, 14.5], lag = [.02, .05, .03, .06, .04, .08, 0];
    ICONS.event = {
      label: 'EVENT', dur: 1.5,
      svg: P('b0', 'M3.828 15.828 8.13 20.13') + P('b1', 'm5.46 11.462 7.001 7') +
        P('b2', 'M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z') +
        N.map(function (n, i) { return P(n, D[i]); }).join(''),
      draw: function (e, t) {
        var A = ax(t), W = wd(t), q = Math.SQRT1_2;
        var fn = function (x, y) { // 꼭짓점(2.6, 21.4) 기준, 45° 축 방향으로 늘고 줄기
          var X = x - 2.6, Y = y - 21.4, u = (X - Y) * q, v = (X + Y) * q;
          u *= A; v *= mix(1, W, Math.min(1, Math.max(0, u / 12)));
          return [2.6 + (u + v) * q, 21.4 + (v - u) * q];
        };
        ['b0', 'b1', 'b2'].forEach(function (k) { e[k].setAttribute('d', warp(SEG[k], fn)); });
        N.forEach(function (n, i) {
          var c = C[i], dx = c[0] - O[0], dy = c[1] - O[1], l = Math.hypot(dx, dy), k, o;
          if (t < .66) { k = out(t - lag[i]) / l; o = fade(t - lag[i]); }
          else { k = back(t - .74 - lag[i]) - 1; o = show(t - .74 - lag[i]); }
          e[n].setAttribute('transform', 'translate(' + f(dx * k) + ' ' + f(dy * k) + ')');
          e[n].style.opacity = f(o);
        });
      }
    };
  })();

  /* ---------- PACKAGE: gift ---------- */
  (function () {
    var body = track([0, 0, .06, 0, .27, -4.5, .4, -4.5, .63, 0, .88, 5, 1.0, 5, 1.26, 1.5, 1.44, 0, 1.66, 0, 1.88, 2, 2.16, 5.5, 2.3, 5, 2.52, 0]);
    var lid = track([0, 0, .06, 0, .29, -14, .43, -13, .63, 0, .66, 0, .9, 14, 1.03, 13, 1.27, 0, 1.31, 0, 1.55, -14, 1.67, -13, 1.88, 0, 1.94, 0, 2.18, 14, 2.3, 13, 2.52, 0]);
    var S = [[22.8, 8.4, .85, -.53], [23, 11.4, 1, 0], [1.2, 8.4, -.85, -.53], [1, 11.4, -1, 0]];
    ICONS['package'] = {
      label: 'PACKAGE', dur: 2.52,
      svg: '<g data-p="g">' + P('v', 'M12 11v10') + '<path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M4 11h16"/>' +
        '<g data-p="l"><path d="M12 7v4"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/></g>' +
        S.map(function (_, i) { return P('s' + i, HID, 'oi-x'); }).join('') + '</g>',
      draw: function (e, t) {
        var L = lid(t);
        e.g.setAttribute('transform', rot(body(t), 12, 21));
        e.l.setAttribute('transform', L < 0 ? rot(L, 4, 11) : rot(L, 20, 11));
        S.forEach(function (s, i) {
          var o = Math.max(0, ((i < 2 ? -L : L) - 6) / 7); ray(e['s' + i], s, 0, Math.min(1, o) * 1.5);
        });
      }
    };
  })();

  /* ---------- PARTNERS: handshake ---------- */
  (function () {
    var y = track([0, 0, .1, 0, .31, -2.2, .47, 0, .62, 1.2, .77, -.4, .88, -1.3, 1.04, 0, 1.12, 0]);
    var K = ['h0', 'h1', 'h2', 'h3', 'h4'];
    var D = ['m11 17 2 2a1 1 0 1 0 3-3', 'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4', 'm21 3 1 11h-2', 'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3', 'M3 4h8'];
    ICONS.partners = {
      label: 'PARTNERS', dur: 1.12,
      svg: K.map(function (k, i) { return P(k, D[i]); }).join(''),
      draw: function (e, t) {
        var d = y(t);
        var fn = function (px, py) { // 가운데(맞잡은 손)는 많이, 양쪽 소매는 적게 → 팔꿈치가 고정된 느낌
          var s = (px - 12) / 10; return [px - s * d * d * .12, py + d * (.35 + .65 * (1 - s * s))];
        };
        K.forEach(function (k) { e[k].setAttribute('d', warp(SEG[k], fn)); });
      }
    };
  })();

  /* ---------- APPLICATION: clipboard-list ---------- */
  (function () {
    var a = track([0, 0, .1, 0, .21, 5, .3, 8.5, .41, 15.5, .53, 19, .6, 14, .66, 8, .71, .5, .76, -4, .82, -7, .91, -1.5, 1.0, 5, 1.1, 1, 1.2, -3, 1.3, -.6, 1.4, 0, 1.5, 0]);
    var l1 = track([0, 4, .45, 4, .84, 0, 1.0, 0, 1.2, 4]), l2 = track([0, 4, .17, 4, .46, 0, 1.2, 0, 1.42, 4]);
    ICONS.application = {
      label: 'APPLICATION', dur: 1.5,
      svg: '<g data-p="g"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>' +
        P('l1', 'M12 11h4') + P('l2', 'M12 16h4') + '<path d="M8 11h.01"/>' + P('d2', 'M8 16h.01') + '</g>',
      draw: function (e, t) {
        e.g.setAttribute('transform', rot(a(t), 12, 3));
        ray(e.l1, [12, 11, 1, 0], 0, l1(t)); ray(e.l2, [12, 16, 1, 0], 0, l2(t));
        e.d2.style.opacity = t > .5 && t < 1.16 ? 0 : 1;
      }
    };
  })();

  /* ---------- PORTFOLIO: image ---------- */
  (function () {
    // 처음엔 한 장 → 뒤에서 한 장이 오른쪽 위로 펼쳐짐 → 잠깐 머문 뒤 다시 한 장으로
    var p = track([0, 0, .08, 0, .2, -.12, .52, 1.12, .7, .95, .84, 1, 1.2, 1, 1.32, 1.06, 1.62, 0, 1.7, 0]);
    ICONS.portfolio = {
      label: 'PORTFOLIO', dur: 1.7,
      // 앞장에 가려지는 부분은 마스크로 숨김 ({id}: 아이콘마다 다른 이름)
      svg: '<mask id="{id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none"/><rect data-p="m" x="3" y="3" width="18" height="18" rx="2" fill="#000" stroke="#000" stroke-width="4"/></mask>' +
        '<g mask="url(#{id})"><rect data-p="b" x="3" y="3" width="18" height="18" rx="2"/></g>' +
        '<g data-p="f"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g>',
      draw: function (e, t) {
        var k = p(t), q = Math.max(0, k);
        var F = 'translate(' + f(-1.8 * k) + ' ' + f(1.8 * k) + ') ' + rot(-3 * k, 12, 12);
        e.f.setAttribute('transform', F); e.m.setAttribute('transform', F);
        e.b.setAttribute('transform', 'translate(' + f(3.2 * q) + ' ' + f(-3 * q) + ') ' + rot(7 * q, 12, 12));
      }
    };
  })();

  /* ---------- CART: shopping-cart ---------- */
  (function () {
    // 바퀴는 거의 제자리, 몸통이 달리듯 앞뒤로 흔들리고 속도선이 왼쪽에서 오른쪽으로 지나감
    var x = track([0, 0, .14, .8, .3, .5, .46, -.5, .66, -.35, .84, .7, 1.02, .3, 1.2, -.45, 1.38, .25, 1.55, 0]);
    var y = track([0, 0, .14, -.1, .3, .15, .46, .35, .66, 0, .84, .1, 1.02, .35, 1.2, 0, 1.38, .15, 1.55, 0]);
    var w = track([0, 0, .3, .25, .56, -.35, .86, .3, 1.2, -.25, 1.55, 0]);
    var S = [[.16, 8.2, 19.3], [.42, 11, 18.8], [.7, 8.2, 19.3]]; // [시작, 높이, 바구니 오른쪽 벽 앞]
    function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    ICONS.cart = {
      label: 'CART', dur: 1.55,
      svg: S.map(function (_, i) { return P('s' + i, HID, 'oi-x'); }).join('') +
        '<g data-p="g"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/></g>' +
        '<g data-p="w"><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></g>',
      draw: function (e, t) {
        e.g.setAttribute('transform', 'translate(' + f(x(t)) + ' ' + f(y(t)) + ')');
        e.w.setAttribute('transform', 'translate(' + f(w(t)) + ' 0)');
        S.forEach(function (s, i) { // 앞끝이 먼저 달려 나가고 꼬리가 따라가며 사라짐
          var u = t - s[0], L = s[2] + 1.5; ray(e['s' + i], [-1.5, s[1], 1, 0], u <= 0 ? 0 : L * ease((u - .16) / .5), u <= 0 ? 0 : L * ease(u / .46));
        });
      }
    };
  })();

  /* ---------- INQUIRY: headset ---------- */
  (function () {
    // 오른쪽으로 크게 기울었다가 반대로, 점점 작게 흔들리며 멈춤. 귀덮개와 마이크는 한 박자 늦게 따라옴
    var K = [0, 0, .1, 0, .28, 14, .5, 27, .62, 25, .84, 2, 1.06, -21, 1.18, -20, 1.38, -2, 1.56, 7, 1.68, 6, 1.86, -3.5, 2.02, -1.5, 2.2, 0];
    var a = track(K), x = track([0, 0, .1, 0, .5, -.9, .84, 0, 1.06, .5, 1.38, 0, 2.2, 0]), y = track([0, 0, .1, 0, .5, -.8, .84, .1, 1.06, .5, 1.38, 0, 2.2, 0]);
    function lag(t, d, k) { return (a(Math.max(0, t - d)) - a(t)) * k * Math.min(1, Math.max(0, (2.2 - t) / .2)); }
    ICONS.inquiry = {
      label: 'INQUIRY', dur: 2.2,
      svg: '<g data-p="g"><path d="M3 11a9 9 0 1 1 18 0"/>' + P('l', 'M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z') +
        '<g data-p="r"><path d="M21 11v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"/>' + P('m', 'M21 16v2a4 4 0 0 1-4 4h-5') + '</g></g>',
      draw: function (e, t) {
        e.g.setAttribute('transform', 'translate(' + f(x(t)) + ' ' + f(y(t)) + ') ' + rot(a(t), 12, 11));
        var c = lag(t, .06, .8); // 띠 끝에 매달린 듯
        e.l.setAttribute('transform', rot(c, 3, 11)); e.r.setAttribute('transform', rot(c, 21, 11));
        e.m.setAttribute('transform', rot(lag(t, .08, .5), 21, 16));
      }
    };
  })();

  /* ---------- REVIEW: message-square-quote ---------- */
  (function () {
    // 말풍선이 톡 튀어 오르고, 따옴표가 하나씩 내려와 찍힘
    var a = track([0, 0, .06, 0, .2, 4, .42, -7, .6, 3, .76, -1.5, .92, 0, 1.7, 0]);
    var y = track([0, 0, .06, 0, .2, .5, .4, -1.6, .6, .3, .74, 0, 1.7, 0]);
    var hide = track([0, 1, .06, 1, .24, 0]), up = track([0, 0, .06, 0, .24, -2.2]);
    var drop = track([0, -4.2, .2, .7, .32, -.3, .42, 0]), show = track([0, 0, .1, 1]);
    var hit = track([0, 0, .16, 0, .24, .35, .4, 0]);
    var T0 = [.62, .84], N = ['q0', 'q1'];
    var R = [[22.6, .9, .7, -.71], [19.2, -.2, .26, -.97], [23.9, 4.4, .97, -.26]];
    ICONS.review = {
      label: 'REVIEW', dur: 1.7,
      svg: '<g data-p="g">' + P('b', 'M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z') +
        P('q0', 'M8 14a2 2 0 0 0 2-2V8H8') + P('q1', 'M14 14a2 2 0 0 0 2-2V8h-2') +
        R.map(function (_, i) { return P('r' + i, HID, 'oi-x'); }).join('') + '</g>',
      draw: function (e, t) {
        var h = hit(t - T0[0]) + hit(t - T0[1]);
        e.g.setAttribute('transform', 'translate(0 ' + f(y(t) + h) + ') ' + rot(a(t), 4, 20));
        N.forEach(function (n, i) {
          var u = t - T0[i], first = t < .4;
          e[n].setAttribute('transform', 'translate(0 ' + f(first ? up(t) : drop(u) - h * .5) + ')');
          e[n].style.opacity = f(first ? hide(t) : u < 0 ? 0 : show(u));
        });
        var u = (t - 1.02) / .5; R.forEach(function (r, i) {
          if (u <= 0 || u >= 1) return ray(e['r' + i], r, 0, 0);
          ray(e['r' + i], r, 2.6 * Math.pow(u, 1.8), Math.max(2.6 * Math.pow(u, 1.8) + .02, 2.6 * (1 - Math.pow(1 - u, 2))));
        });
      }
    };
  })();

  /* ---------- USAGE: shield-check (디자인 사용 범위, 2026-12-31). 참고: flaticon 7920891 — 방패를 비스듬한 빛이 훑고 지나감 ---------- */
  (function () {
    var D = 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z';
    var x = track([0, -11, .12, -11, .95, 35, 1.6, 35]), sc = track([0, 1, .16, .94, .42, 1.05, .66, 1, 1.02, 1, 1.16, 1.06, 1.36, 1, 1.6, 1]);
    var out = track([0, 1, .06, 1, .26, 0, 1.6, 0]), dr = track([0, 0, .72, 0, 1.12, 1, 1.6, 1]);
    ICONS.usage = {
      label: 'USAGE', dur: 1.5,
      svg: '<clipPath id="{id}"><path d="' + D + '"/></clipPath><g data-p="g"><g clip-path="url(#{id})"><g data-p="b">' +
        '<path data-p="s0" class="oi-x" d="M4 -3L-8 27" style="stroke-width:5.4;stroke-linecap:butt"/><path data-p="s1" class="oi-x" d="M9.2 -3L-2.8 27" style="stroke-width:1.6;stroke-linecap:butt"/></g></g>' +
        P('sh', D) + '<path data-p="ck" pathLength="1" d="m9 12 2 2 4-4"/></g>',
      draw: function (e, t) {
        var k = sc(t), v = x(t), on = v > -10.9 && v < 34.9 ? 1 : 0, a = t < .5 ? out(t) : dr(t);
        e.g.setAttribute('transform', 'translate(12 12) scale(' + f(k) + ') translate(-12 -12)');
        e.b.setAttribute('transform', 'translate(' + f(v) + ' 0)'); e.s0.style.opacity = e.s1.style.opacity = on;
        // 체크: 끝에서부터 지워졌다가 빛이 지나간 뒤 다시 그려짐
        e.ck.style.opacity = a < .02 ? 0 : 1; e.ck.style.strokeDasharray = a > .995 ? 'none' : f(a) + ' 2';
      }
    };
  })();

  /* ---------- 붙이기 · 재생 ---------- */
  var CSS = '.orb-icon{display:inline-block;width:1em;height:1em;line-height:0;vertical-align:middle}' +
    '.orb-icon svg{display:block;width:100%;height:100%;overflow:visible;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.orb-icon .oi-x{stroke:var(--orb-accent,currentColor);opacity:0}';
  function canMove() { return matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches; }

  var uid = 0;
  function make(el) {
    if (el.__orb) return el.__orb;
    var I = ICONS[el.getAttribute('data-orb-icon')]; if (!I) return null;
    var html = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + I.svg.replace(/\{id\}/g, 'orb-m' + (++uid)) + '</svg>', parts, raf = 0, start;
    function reset() { // 끝나면 항상 Lucide 원본 그대로
      el.innerHTML = html; parts = {};
      el.querySelectorAll('[data-p]').forEach(function (n) { parts[n.getAttribute('data-p')] = n; });
    }
    el.classList.add('orb-icon'); reset();
    var api = {
      dur: I.dur,
      seek: function (t) { I.draw(parts, t); },
      stop: function () { cancelAnimationFrame(raf); raf = 0; reset(); },
      play: function (speed) {
        if (raf) return; // 재생 중이면 끊지 않고 끝까지
        start = 0;
        (function loop(now) {
          if (now) { if (!start) start = now; var t = (now - start) / 1000 * (speed || OrbIcons.speed); if (t >= I.dur) { raf = 0; reset(); return; } I.draw(parts, t); }
          raf = requestAnimationFrame(loop);
        })(0);
      }
    };
    el.__orb = api;
    (el.closest('[data-orb-hover]') || el).addEventListener('mouseenter', function () { if (canMove()) api.play(); });
    return api;
  }
  var OrbIcons = {
    speed: 1, icons: ICONS, make: make,
    mount: function (scope) {
      if (!document.getElementById('orb-icon-css')) { var s = document.createElement('style'); s.id = 'orb-icon-css'; s.textContent = CSS; document.head.appendChild(s); }
      (scope || document).querySelectorAll('[data-orb-icon]').forEach(make);
    }
  };
  root.OrbIcons = OrbIcons;
})(window);

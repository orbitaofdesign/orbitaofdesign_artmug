/* 오르비타 리뉴얼 시안 2: 옛날 컴퓨터 화면 안에서만 움직이는 페이지
   꺼진 화면 → 켜짐·로딩 → 로그인 창(이름 입력, 저장·전송 안 함) → 준비 문구 → 바탕화면 아이콘 → 아이콘을 누르면 본문 파트가 창으로 열림
   폰·터치 기기에서는 적용하지 않고 원래 본문 그대로 보임 */
(function () {
  'use strict';
  if (/[?&]edit=1/.test(location.search) || matchMedia('(max-width:760px),(hover:none)').matches) return;
  var D = document, H = D.documentElement, IN = window.parent !== window, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var CX = 34, CT = 34, CB = 64; // 모니터 테두리 두께(좌우, 위, 아래)
  H.classList.add('os');

  /* 팝업 위치 계산용: 바깥 페이지 스크롤 대신 이 화면 전체를 '보이는 영역'으로 알려 줌 */
  window.addEventListener('message', function (e) { var d = e.data || {}; if (d.type === 'orbitaViewport' && !d.os) e.stopImmediatePropagation(); }, true);
  function view() { window.dispatchEvent(new MessageEvent('message', { data: { type: 'orbitaViewport', os: 1, v: 2, top: 0, height: innerHeight - CT - CB } })); }

  var FONT = "'DNFBitBitv2','Paperlogy',sans-serif", BEV = 'border:3px solid;border-color:#fffdf3 #6d6552 #6d6552 #fffdf3;', INS = 'border:3px solid;border-color:#6d6552 #fffdf3 #fffdf3 #6d6552;';
  var css = D.createElement('style');
  css.textContent = "@font-face{font-family:'DNFBitBitv2';src:url(renewal/intro/DNFBitBitv2.woff2) format('woff2');font-display:swap}" +
    'html.os{height:100%;overflow:hidden;background:#F8F6F0 !important}' +
    'html.os body{visibility:visible !important;position:fixed !important;z-index:2;left:' + CX + 'px;right:' + CX + 'px;top:' + CT + 'px;bottom:' + CB + 'px;margin:0;overflow:clip;border-radius:26px;background:#0c0a04 !important;transform:translateZ(0);box-shadow:0 0 0 9px #2b2618}' +
    'html.os body>div:not([class]):not([id]){display:none}html.os .orb-rm,html.os .pk-divider{display:none !important}html.os .orb-rv{opacity:1 !important;transform:none !important}' +
    // 마우스 별가루 효과 위치 보정 (화면이 테두리만큼 안쪽에 있음)
    'html.os .af-burst,html.os .orbita-trail{margin:-' + CT + 'px 0 0 -' + CX + 'px}html.os .af-ring{margin:-' + (CT + 4) + 'px 0 0 -' + (CX + 4) + 'px}' +
    '#os-case{position:fixed;z-index:1;inset:0;border-radius:44px;background:linear-gradient(#d8cfb8,#c4baa0);box-shadow:inset 0 3px 0 #efe8d6,inset 0 -6px 0 #a99f86;font-family:' + FONT + ';color:#6d6552}' +
    '#os-case b{position:absolute;left:0;right:0;bottom:15px;text-align:center;font-weight:400;font-size:18px;line-height:22px;letter-spacing:6px}' +
    '#os-pw{position:absolute;left:46px;bottom:9px;height:34px;padding:0 14px 0 12px;display:flex;align-items:center;gap:9px;background:#e9e1ca;' + BEV + 'font:400 14px/1 ' + FONT + ';color:#4c4636;cursor:pointer}#os-pw:active{border-color:#6d6552 #fffdf3 #fffdf3 #6d6552}#os-pw i{width:10px;height:10px;border-radius:50%;background:#7a7360}.os-on #os-pw i{background:#ffc61a;box-shadow:0 0 9px 2px #ffb300}' +
    '#os{position:absolute;inset:0;overflow:clip;color:#ffd040;font-family:' + FONT + ';user-select:none}#os button{font-family:inherit;border-radius:0}#os :focus-visible{outline:3px solid #ff9a00;outline-offset:2px}' +
    '#os-wall,#os-off,#os-load,#os-boot,#os-desk{position:absolute;inset:0}#os-wall{background:radial-gradient(85% 85% at 50% 42%,#3d3214,#171204 78%)}#os-wall::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 2px,transparent 2px 4px)}' +
    '#os-off{z-index:950;background:linear-gradient(115deg,#1d1b15,#0b0a07 34%,#080705);transition:opacity .25s}#os-off::after{content:"";position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:#fff6d6;box-shadow:0 0 30px 8px #ffd040;transform:scale(0,1)}' +
    '#os-off.go::after{animation:osl .5s cubic-bezier(.7,0,.2,1) forwards}@keyframes osl{55%{transform:scale(1,1)}100%{transform:scale(1,320);opacity:0}}' +
    '#os-load{z-index:940;background:#0f0c05;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .3s}#os-load img{width:132px;height:132px;image-rendering:pixelated;filter:drop-shadow(0 0 16px rgba(255,190,40,.45))}#os-load p{margin:0;font-size:20px;line-height:26px}' +
    '#os-bar{display:flex;gap:5px;padding:6px;border:3px solid #ffd040}#os-bar i{width:20px;height:22px;background:#ffd040;opacity:.13}#os-bar i.on{opacity:1}' +
    '#os-boot{padding:44px 48px;font-size:20px;line-height:38px;text-shadow:0 0 10px rgba(255,190,40,.6);white-space:pre}#os-boot b{font-weight:400;color:#fff3c4}' +
    '.os-hide{opacity:0 !important;pointer-events:none !important;visibility:hidden}' +
    // 바탕화면
    '#os-ico{position:absolute;left:22px;top:26px;bottom:76px;display:flex;flex-flow:column wrap;align-content:flex-start;gap:10px}' +
    '.os-i{width:134px;height:118px;padding:0;border:2px dashed transparent;background:none;color:#ffd040;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:15px;line-height:20px;text-shadow:0 2px 0 #171204,0 0 8px #171204;opacity:0}.os-i.on{opacity:1;animation:osp .28s cubic-bezier(.2,1.6,.4,1)}@keyframes osp{0%{transform:scale(.5)}}.os-i:hover{background:rgba(255,208,64,.14);border-color:rgba(255,208,64,.6)}.os-i .orb-icon{font-size:52px;--orb-accent:#fff3c4;filter:drop-shadow(0 0 7px rgba(255,190,40,.5))}' +
    '#os-mid{position:absolute;left:0;right:0;top:calc(50% - 26px);transform:translateY(-50%);text-align:center;pointer-events:none;transition:opacity .6s}#os-mid img{width:150px;filter:drop-shadow(0 0 22px rgba(255,190,40,.4))}#os-mid h1{margin:22px 0 0;font-size:32px;line-height:42px;font-weight:400;color:#ffd040}#os-mid h1 span{display:block;font-size:23px;line-height:32px;color:#faf9f6}#os-mid p{margin:16px 0 0;font-size:15px;line-height:22px;color:#d9c48a}' +
    // 작업 표시줄
    '#os-task{position:absolute;z-index:900;left:0;right:0;bottom:0;height:52px;padding:6px 14px;display:flex;align-items:center;gap:8px;background:#e9e1ca;border-top:3px solid #fffdf3;color:#242424;transition:transform .35s}#os-task.os-hide{transform:translateY(100%)}' +
    '#os-task button{height:36px;padding:0 14px;display:flex;align-items:center;gap:8px;background:#e9e1ca;' + BEV + 'color:#242424;font-size:14px;line-height:1;cursor:pointer;white-space:nowrap}#os-task .st{background:#ffd040}#os-task .st img{width:22px;height:22px;background:#242424;border-radius:50%}#os-tabs{flex:1;display:flex;gap:6px;min-width:0;overflow:hidden}#os-tabs button.on{background:#fffdf3;border-color:#6d6552 #fffdf3 #fffdf3 #6d6552}#os-tabs .orb-icon{font-size:17px}#os-who{flex:none;height:36px;padding:0 14px;' + INS + 'font-size:14px;line-height:30px;white-space:nowrap}' +
    '#os-menu{position:absolute;z-index:910;left:14px;bottom:58px;width:230px;padding:6px;background:#e9e1ca;' + BEV + 'box-shadow:8px 8px 0 rgba(0,0,0,.4)}#os-menu button{display:flex;align-items:center;gap:12px;width:100%;height:42px;padding:0 12px;border:0;background:none;color:#242424;font-size:15px;text-align:left;cursor:pointer}#os-menu button:hover{background:#ffd040}#os-menu .orb-icon{font-size:20px}#os-menu hr{margin:6px 4px;border:0;border-top:2px solid #b9ae92}' +
    // 창
    '.os-w{position:absolute;display:flex;flex-direction:column;background:#e9e1ca;' + BEV + 'box-shadow:12px 12px 0 rgba(0,0,0,.42);color:#242424}.os-w.new{animation:osw .2s steps(5)}@keyframes osw{0%{transform:scale(.55);opacity:.3}}' +
    '.os-t{flex:none;display:flex;align-items:center;gap:10px;height:42px;margin:4px 4px 0;padding:0 8px 0 12px;background:#cfc6ae;color:#5b5443;font-size:17px;line-height:22px;cursor:default;touch-action:none}.os-w.on .os-t{background:#ffd040;color:#242424}.os-t .orb-icon{font-size:20px}.os-t span.n{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.os-t button{flex:none;width:30px;height:28px;padding:0;background:#e9e1ca;' + BEV + 'color:#242424;display:grid;place-items:center;cursor:pointer}.os-t button:hover{background:#fffdf3}' +
    '.os-b{flex:1;min-height:0;margin:4px;overflow:hidden auto;overscroll-behavior:contain;background:#F8F6F0;' + INS + 'user-select:text;scrollbar-width:auto;scrollbar-color:#ffd040 #ddd4bb}.os-b::-webkit-scrollbar{width:18px}.os-b::-webkit-scrollbar-track{background:#ddd4bb}.os-b::-webkit-scrollbar-thumb{background:#ffd040;' + BEV + '}' +
    '.os-in{box-sizing:border-box;padding:32px 32px 40px}#os .os-in button{font-family:inherit}html.os .os-in .orb-sec{margin-top:0 !important}' +
    // 로그인
    '#os-login{left:50%;top:50%;width:620px;margin:-190px 0 0 -310px;z-index:800}#os-login form{margin:0;padding:30px 36px 32px}#os-login .hi{display:flex;align-items:center;gap:24px;font-size:26px;line-height:38px}#os-login .hi div{flex:none;width:104px;height:104px;display:grid;place-items:center;background:#242424;' + INS + '}#os-login .hi img{width:80px;image-rendering:pixelated}#os-login .hi small{display:block;font-size:17px;line-height:26px;color:#5b5443}' +
    '#os-login input{display:block;box-sizing:border-box;width:100%;height:58px;margin:26px 0 0;padding:0 16px;background:#fffdf3;' + INS + 'border-radius:0;font:400 22px/1 ' + FONT + ';color:#242424;outline:none;caret-color:#ff9a00}#os-login input:focus{background:#fff;box-shadow:0 0 0 3px #ffd040}#os-login input::placeholder{color:#9b9379}' +
    '#os-msg{height:20px;margin:10px 0 14px;font-size:14px;line-height:20px;color:#6d6552}#os-msg.er{color:#b43c00}#os-login .bt{display:flex;justify-content:space-between}#os-login .bt button{height:52px;min-width:150px;padding:0 24px;display:flex;align-items:center;justify-content:center;gap:10px;background:#e9e1ca;' + BEV + 'color:#4c4636;font-size:18px;cursor:pointer}#os-login .bt .go{min-width:210px;background:#ffd040;color:#242424}#os-login .bt button:active,.os-t button:active,#os-task button:active{border-color:#6d6552 #fffdf3 #fffdf3 #6d6552}#os-login.no{animation:osx .3s}@keyframes osx{25%{transform:translateX(-9px)}50%{transform:translateX(8px)}75%{transform:translateX(-5px)}}' +
    '@media (max-height:760px){#os-ico{top:16px;bottom:62px;gap:3px}.os-i{height:77px;gap:6px;font-size:14px}.os-i .orb-icon{font-size:38px}#os-mid img{width:120px}.os-in{padding:26px 26px 32px}}' +
    '@media (prefers-reduced-motion:reduce){#os *{animation:none !important;transition:none !important}}';
  D.head.appendChild(css);

  var PART = [['sec-notice', 'notice'], ['sec-package', 'package'], ['sec-collab', 'partners'], ['sec-form', 'application'], ['sec-portfolio', 'portfolio']];
  var LOGO = 'renewal/intro/logo.png', W = [], z = 10, run = 0, name = '', S = {};
  function el(t, a, h) { var e = D.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  function wait(ms) { var r = run; return new Promise(function (ok) { setTimeout(function () { if (r === run) ok(); }, calm ? Math.min(ms, 60) : ms); }); }
  function show(e, v) { e.classList.toggle('os-hide', !v); }
  function svg(p) { return '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="' + p + '"/></svg>'; }

  function init() {
    var first = D.getElementById('sec-notice'); if (!first) { H.classList.remove('os'); return; }
    var box = first.parentNode, outer = box.parentNode, cs = getComputedStyle(outer), fam = cs.fontFamily, lh = outer.style.lineHeight || 1.7;
    H.appendChild(el('div', { id: 'os-case' }, '<b>ORBITA</b><button type="button" id="os-pw"><i></i>전원</button>'));
    var os = el('div', { id: 'os' }, '<div id="os-wall"></div>' +
      '<div id="os-desk" class="os-hide"><div id="os-mid"><img src="' + LOGO + '" alt="오르비타 로고"><h1><span>당신의 상상을 현실로!</span>오르비타 디자인 커미션</h1><p>아이콘을 누르면 창이 열려요.</p></div><div id="os-ico"></div></div>' +
      '<div id="os-boot" class="os-hide" aria-live="polite"></div>' +
      '<div class="os-w on os-hide" id="os-login" role="dialog" aria-label="오르비타 작업실 접속"><div class="os-t"><span class="n">오르비타 작업실 접속</span></div><form autocomplete="off"><div class="hi"><div><img src="' + LOGO + '" alt=""></div><p style="margin:0">어서 오세요!<small>방문자 이름을 입력하고 엔터를 눌러 주세요.</small></p></div>' +
      '<input id="os-name" name="orbita-visitor" type="text" maxlength="20" autocomplete="off" spellcheck="false" aria-label="방문자 이름" placeholder="예) 오르비타"><p id="os-msg">이름은 저장되지 않고, 신청 양식의 활동명 칸에만 미리 채워져요.</p>' +
      '<div class="bt"><button type="button" class="sk">건너뛰기</button><button type="submit" class="go">접속하기 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 10l-5 5 5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg></button></div></form></div>' +
      '<div id="os-menu" class="os-hide"></div><div id="os-task" class="os-hide"><button type="button" class="st"><img src="' + LOGO + '" alt="">ORBITA</button><div id="os-tabs"></div><div id="os-who"></div></div>' +
      '<div id="os-load" class="os-hide"><img src="' + LOGO + '" alt=""><div id="os-bar">' + '<i></i>'.repeat(14) + '</div><p>불러오는 중</p></div><div id="os-off"></div>');
    D.body.appendChild(os);
    ['wall', 'desk', 'mid', 'ico', 'boot', 'login', 'menu', 'task', 'tabs', 'who', 'load', 'bar', 'off', 'name', 'msg', 'pw'].forEach(function (k) { S[k] = D.getElementById('os-' + k); });

    /* 본문 파트를 창으로 옮기기 (내용·동작은 그대로) */
    var cur = null, map = {};
    [].slice.call(box.children).forEach(function (n) {
      if (n.id && /^sec-/.test(n.id)) { cur = map[n.id] = []; }
      if (n.classList.contains('pk-divider')) return;
      if (cur && !/^(SCRIPT|STYLE)$/.test(n.tagName)) cur.push(n);
    });
    PART.forEach(function (p) {
      var L = map[p[0]]; if (!L || getComputedStyle(L[0]).display === 'none' || L[0].classList.contains('orb-del')) return;
      var c0 = L[0].cloneNode(true), t; c0.querySelectorAll('svg,.orbita-tip-i').forEach(function (n) { n.remove(); }); t = c0.textContent.trim();
      var w = el('div', { 'class': 'os-w os-hide', role: 'dialog' }), o = { id: p[0], t: t, k: p[1], w: w, open: false, max: false };
      w.setAttribute('aria-label', t);
      w.innerHTML = '<div class="os-t"><span data-orb-icon="' + p[1] + '"></span><span class="n"></span><button type="button" data-a="min" aria-label="내리기">' + svg('M2 11h10') + '</button><button type="button" data-a="max" aria-label="크게">' + svg('M2 2h10v10H2zM2 4h10') + '</button><button type="button" data-a="x" aria-label="닫기">' + svg('M2 2l10 10M12 2 2 12') + '</button></div><div class="os-b"><div class="os-in"></div></div>';
      w.querySelector('.n').textContent = t; var inn = w.querySelector('.os-in'); inn.style.cssText = 'font-family:' + fam.replace(/"/g, "'") + ';line-height:' + lh + ';color:#1a1a1a';
      L.forEach(function (n) { inn.appendChild(n); });
      S.desk.appendChild(w); W.push(o); drag(o);
      w.addEventListener('pointerdown', function () { front(o); }, true);
      w.querySelector('.os-t').addEventListener('click', function (e) { var a = e.target.closest('button'); if (!a) return; a = a.getAttribute('data-a'); if (a === 'x') close(o); else if (a === 'min') { show(w, false); next(); } else { o.max = !o.max; place(o); fit(); } });
      w.querySelector('.os-t').addEventListener('dblclick', function (e) { if (!e.target.closest('button')) { o.max = !o.max; place(o); fit(); } });
      var b = el('button', { type: 'button', 'class': 'os-i', 'data-orb-hover': '' }, '<span data-orb-icon="' + p[1] + '"></span><span class="n"></span>'); b.querySelector('.n').textContent = t; b.onclick = function () { open(o); }; o.i = b; S.ico.appendChild(b);
      var m = el('button', { type: 'button', 'data-orb-hover': '' }, '<span data-orb-icon="' + p[1] + '"></span><span class="n"></span>'); m.querySelector('.n').textContent = t; m.onclick = function () { menu(false); open(o); }; S.menu.appendChild(m);
    });
    S.menu.appendChild(el('hr')); var q = el('button', { type: 'button' }, '처음부터 다시 보기'); q.onclick = function () { off(); power(); }; S.menu.appendChild(q);
    if (window.OrbIcons) OrbIcons.mount();
    S.task.querySelector('.st').onclick = function (e) { e.stopPropagation(); menu(S.menu.classList.contains('os-hide')); };
    D.addEventListener('pointerdown', function (e) { if (!e.target.closest('#os-menu,.st')) menu(false); });

    var f = S.login.querySelector('form');
    f.addEventListener('submit', function (e) { e.preventDefault(); var v = S.name.value.trim(); if (!v) { S.msg.textContent = '이름을 입력하거나 건너뛰기를 눌러 주세요.'; S.msg.className = 'er'; S.login.classList.remove('no'); void S.login.offsetWidth; S.login.classList.add('no'); S.name.focus({ preventScroll: true }); return; } enter(v); });
    S.name.addEventListener('input', function () { S.msg.textContent = '이름은 저장되지 않고, 신청 양식의 활동명 칸에만 미리 채워져요.'; S.msg.className = ''; });
    f.querySelector('.sk').onclick = function () { enter(''); };
    S.pw.onclick = function () { if (H.classList.contains('os-on')) off(); else power(); };

    /* 패키지 창에서 '이 구성으로 문의'로 작성을 마치면 신청 양식 창을 열어 줌 */
    var ask = null;
    D.addEventListener('click', function (e) { var b = e.target.closest('.pk-ask'); if (b) ask = b; }, true);
    new MutationObserver(function () { if (ask && !D.querySelector('.af-modal')) { var b = ask; setTimeout(function () { if (b.classList.contains('is-on')) open(W.filter(function (o) { return o.id === 'sec-form'; })[0]); }, 60); ask = null; } }).observe(D.body, { childList: true });

    clock(); setInterval(clock, 10000);
    addEventListener('resize', function () { view(); W.forEach(function (o) { if (o.open) place(o); }); });
    view(); setTimeout(view, 500);
    S.wall.addEventListener('click', function () { if (!S.login.classList.contains('os-hide')) S.name.focus({ preventScroll: true }); });
    // 바깥(아트머그) 쪽에 '컴퓨터 화면 모드'라고 알려서 틀 크기를 고정하게 함
    function hi() { if (IN) window.parent.postMessage({ type: 'orbitaOS' }, '*'); }
    window.addEventListener('message', function (e) { if (e.data && e.data.type === 'orbitaParentOS') hi(); }); hi();
    // 화면의 절반 이상이 보이면 저절로 켜짐
    var auto = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { auto.disconnect(); setTimeout(function () { if (!H.classList.contains('os-on')) power(); }, 1100); } }, { threshold: .5 });
    auto.observe(os);
  }

  function clock() { var d = new Date(); S.who.textContent = (name ? name + ' 님' : '방문자 님') + '  ·  ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function menu(v) { show(S.menu, v); }
  function fit() { window.dispatchEvent(new Event('resize')); }
  function area() { return { w: S.desk.clientWidth, h: S.desk.clientHeight - 52 }; }
  function place(o) {
    var a = area(), i = W.indexOf(o), s = o.w.style, w, h;
    if (o.max) { s.left = s.top = '0px'; s.width = a.w + 'px'; s.height = a.h + 'px'; s.boxSizing = 'border-box'; return; }
    w = Math.min(1100, a.w - 200); h = Math.min(780, a.h - 40); if (o.x == null) { o.x = Math.max(20, Math.min(172 + i * 22, a.w - w - 22)); o.y = Math.max(14, Math.min(16 + i * 16, a.h - h - 14)); }
    s.boxSizing = 'border-box'; s.width = w + 'px'; s.height = h + 'px'; s.left = Math.max(-w + 160, Math.min(o.x, a.w - w)) + 'px'; s.top = Math.max(0, Math.min(o.y, a.h - 46)) + 'px';
  }
  function front(o) { W.forEach(function (x) { x.w.classList.toggle('on', x === o); }); if (o) o.w.style.zIndex = ++z; tabs(o); }
  function tabs(o) {
    S.tabs.textContent = ''; W.forEach(function (x) { if (!x.open) return; var b = el('button', { type: 'button' }, '<span data-orb-icon="' + x.k + '"></span><span class="n"></span>'); b.querySelector('.n').textContent = x.t; b.classList.toggle('on', x === o && !x.w.classList.contains('os-hide')); b.onclick = function () { if (x.w.classList.contains('on') && !x.w.classList.contains('os-hide')) { show(x.w, false); next(); } else open(x); }; S.tabs.appendChild(b); });
    if (window.OrbIcons) OrbIcons.mount(S.tabs);
  }
  function open(o) { if (!o) return; var n = !o.open; o.open = true; place(o); show(o.w, true); if (n) { o.w.classList.remove('new'); void o.w.offsetWidth; o.w.classList.add('new'); } front(o); fit(); setTimeout(fit, 220); }
  function close(o) { o.open = false; o.max = false; o.x = null; show(o.w, false); o.w.querySelectorAll('video').forEach(function (v) { v.pause(); }); next(); }
  function next() { var v = W.filter(function (x) { return x.open && !x.w.classList.contains('os-hide'); }).sort(function (a, b) { return b.w.style.zIndex - a.w.style.zIndex; })[0]; front(v || null); }
  function drag(o) {
    var t = o.w.querySelector('.os-t'), p = null;
    t.addEventListener('pointerdown', function (e) { if (o.max || e.button || e.target.closest('button')) return; p = { x: e.clientX - o.w.offsetLeft, y: e.clientY - o.w.offsetTop }; t.setPointerCapture(e.pointerId); });
    t.addEventListener('pointermove', function (e) { if (!p) return; o.x = e.clientX - p.x; o.y = e.clientY - p.y; place(o); });
    ['pointerup', 'pointercancel'].forEach(function (k) { t.addEventListener(k, function () { p = null; }); });
  }

  function off() {
    run++; H.classList.remove('os-on'); menu(false); var x = D.querySelector('.af-overlay'); if (x) x.click();
    W.forEach(function (o) { close(o); o.i.classList.remove('on'); }); show(S.task, false); show(S.desk, false); show(S.boot, false); show(S.login, false); show(S.load, false);
    S.off.className = ''; S.off.style.opacity = 1; show(S.off, true); S.name.value = ''; S.msg.textContent = '이름은 저장되지 않고, 신청 양식의 활동명 칸에만 미리 채워져요.'; S.msg.className = '';
  }
  async function power() {
    run++; H.classList.add('os-on'); show(S.off, true); S.off.style.opacity = 1; S.off.classList.add('go');
    var b = S.bar.children, i; for (i = 0; i < b.length; i++) b[i].className = '';
    await wait(500); show(S.load, true); S.off.style.opacity = 0; await wait(260); show(S.off, false); S.off.className = 'os-hide';
    for (i = 0; i < b.length; i++) { await wait(i === 9 ? 420 : 120); b[i].className = 'on'; }
    await wait(350); show(S.load, false); show(S.login, true); S.login.classList.remove('new'); void S.login.offsetWidth; S.login.classList.add('new');
    if (!IN) S.name.focus({ preventScroll: true });
  }
  async function enter(v) {
    run++; name = v; clock(); show(S.login, false); S.name.blur();
    if (v) { var c = D.getElementById('af-name') || D.querySelector('#af input[type=text]'); if (c && !c.value) { c.value = v; c.dispatchEvent(new Event('input', { bubbles: true })); } }
    S.boot.textContent = ''; show(S.boot, true); await wait(250);
    var L = [['방문자 확인 중', (v || '방문자') + ' 님'], ['별자리 지도 불러오는 중', '완료'], ['포트폴리오 연결 중', '완료'], ['작업실 문 여는 중', '완료'], ['바탕화면 준비 중', '완료']];
    for (var i = 0; i < L.length; i++) {
      var r = el('div'), s = el('span'), k = el('b'); r.appendChild(s); r.appendChild(k); S.boot.appendChild(r); s.textContent = L[i][0] + ' ';
      for (var j = 0; j < 6; j++) { await wait(48); s.textContent += '..'; }
      await wait(110); k.textContent = ' ' + L[i][1]; await wait(150);
    }
    await wait(550); show(S.boot, false); show(S.desk, true); show(S.task, true);
    for (i = 0; i < W.length; i++) { await wait(130); W[i].i.classList.add('on'); }
  }

  /* 관리자 문구(content.json)가 모두 적용된 뒤에 시작 */
  function ready() { if (H.classList.contains('orb-wait')) return setTimeout(ready, 40); setTimeout(init, 0); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', ready); else ready();
})();

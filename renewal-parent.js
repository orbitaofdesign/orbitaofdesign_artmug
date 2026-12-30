/* 오르비타 리뉴얼 시안용 (아트머그 임시 페이지 uid=62045 전용). 본 페이지는 parent.js → orbita-fx.js 를 씀
   주소 끝에 붙이는 값으로 시안 선택: 없음 또는 &sian=3 → 시안 3(현재) / &sian=2 → 시안 2 / &sian=1 → 시안 1(3D 인트로)
   휴대폰은 모바일 주소로 넘어가며 sian 값이 빠지므로, 값이 없으면 현재 시안을 보여 줌 (2026-12-31 사용자 요청) */
(function(){if(window.__orbitaL)return;window.__orbitaL=1;
  var B='https://orbitaofdesign.github.io/orbitaofdesign_artmug/',n=(/[?&]sian=(\d+)/.exec(location.search)||[])[1]||'3';
  var S={'2':['renewal2.html','renewal2-fx.js'],'3':['renewal3.html','renewal3-fx.js']}[n]||null,f=document.getElementById('orbita-frame');
  if(f)f.src=B+(S?S[0]+'?t=':'renewal.html?sian=1&t=')+Date.now();
  var j=document.createElement('script');j.src=B+(S?S[1]:'renewal-fx.js')+'?t='+Date.now();document.body.appendChild(j);})();

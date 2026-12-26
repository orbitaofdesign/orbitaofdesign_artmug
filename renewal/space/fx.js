/* 오르비타 리뉴얼 시험용: 아트머그 안에서 iframe을 화면 전체 폭으로 펼치고 스크롤 위치를 전달.
   현재 페이지(parent.js, orbita-fx.js)에서는 불러오지 않음. */
(function(){
  var f=document.getElementById('orbita-frame'); if(!f||window.__orbPin) return;
  if(document.designMode==='on'||(f.closest&&f.closest('[contenteditable=""],[contenteditable="true"]'))) return;
  window.__orbPin=1;
  var box=f.parentNode, H=0, q=0;
  for(var p=box;p&&p!==document.body;p=p.parentElement){var o=getComputedStyle(p);if(o.overflowX!=='visible'||o.overflowY!=='visible')p.style.setProperty('overflow','visible','important');}
  /* 끝까지 펼쳐져 있으므로 아트머그의 '내용 더 보기' 버튼은 숨김 */
  var d=f.closest('.detailinfo'),b=d&&d.parentElement.querySelector('.btn_open');
  if(d)d.style.setProperty('max-height','none','important');if(b)b.style.setProperty('display','none','important');
  function set(k,v){f.style.setProperty(k,v,'important');}
  function send(){q=0;var y=Math.round(Math.max(0,Math.min(-box.getBoundingClientRect().top,H-innerHeight)));f.contentWindow.postMessage({type:'orbitaPin',y:y,vh:innerHeight},'*');}
  function lay(){
    var w=document.documentElement.clientWidth, r=box.getBoundingClientRect();
    set('position','sticky');set('top','0');set('display','block');set('width',w+'px');set('max-width','none');set('height',innerHeight+'px');set('margin-left',-(r.left+scrollX)+'px');set('z-index','50');
    if(H)box.style.setProperty('height',H+'px','important');
    send();
  }
  addEventListener('message',function(e){
    if(e.source!==f.contentWindow)return;var d=e.data||{};
    if(d.type==='orbitaPinH'&&d.height&&d.height!==H){H=d.height;lay();}
    if(d.type==='orbitaPinReady')lay();
    if(d.type==='orbitaPinGo'){scrollTo({top:Math.round(box.getBoundingClientRect().top+scrollY+d.top),behavior:'instant'});}
  });
  addEventListener('scroll',function(){if(!q)q=1,send();},{passive:true});
  addEventListener('resize',lay);
  lay();
})();

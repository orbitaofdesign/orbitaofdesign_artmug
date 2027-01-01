  /* 아트머그 모바일 화면(/m/)의 기본 메뉴·버튼 색과 글꼴 (2027-01-01 사용자 요청). 광고 배너와 찜 하트는 그대로 */
  (function(){if(!document.querySelector('section#top_menu'))return;document.documentElement.classList.add('orb-m');
    var A='html.orb-m body :is(#header,#goodsName,#writerInfo,#select_option,#goodsMoreInfo,#footer)',b=document.createElement('style');b.id='orbita-mhost';
    b.textContent=A+','+A+' :not(.fa){font-family:Paperlogy,"Noto Sans KR",sans-serif !important;letter-spacing:0 !important}'+[
      /* 맨 위 바·검색·펼친 메뉴 */
      '#top_menu>div,#searchForm,#searchForm table,#all_menu #login_bar{background:#514D45 !important}','#searchForm #searchI{background:#F8F6F0 !important;color:#35322D !important;border-color:#969084 !important;border-radius:0 !important}',
      '#all_menu .m_width,#all_menu #list_menu{background:#F8F6F0 !important}','#all_menu #login_bar a{color:#F8F6F0 !important}','#all_menu #list_menu :is(ul,ol,dl,a){color:#514D45 !important;border-color:#D5CFC2 !important}',
      '#all_menu #list_menu .togl_btn1{background-color:#625E55 !important}','#all_menu #list_menu .togl_btn1 a{color:#F8F6F0 !important}','#all_menu #list_menu .togl_btn2{background-color:#EAE5DA !important}','#all_menu #bottom_sapce,#all_menu #bottom_sapce *{color:#77746D !important}',
      /* 작품·작가 정보 */
      ':is(#goodsName,#writerInfo,#select_option,#goodsMoreInfo,#footer),:is(#goodsName,#writerInfo,#select_option,#goodsMoreInfo,#footer) *{border-color:#D5CFC2 !important}',
      ':is(#goodsName,#writerInfo,#select_option,#goodsMoreInfo,#footer) :where(div,ul,ol,li,dl,span,em,b,a,font):where(:not(.fa)){color:#514D45 !important}','#writerInfo .gray,#goodsDetail .copyr{color:#77746D !important}',
      '#writerInfo #receive_Y{box-sizing:border-box;background:#FFFFFF !important;border:1px solid #8A6918 !important;border-radius:0 !important;color:#8A6918 !important;font-size:12px;line-height:18px;text-align:center}','#writerInfo #receive_Y img{display:none !important}','#writerInfo #receive_Y::after{content:"접수중"}',
      '#writerInfo .bill_mark{background:#FFF0B8 !important;border-radius:0 !important}',
      /* 가격·버튼 */
      '#select_option .folder_open,#select_option #totalPrice{color:#35322D !important}','#select_option select,#select_option input{border-color:#969084 !important;border-radius:0 !important;color:#35322D !important}','#select_option :is(select,input):focus{border-color:#8A6918 !important;outline:0}',
      '#select_option .add_price dl.orange,#select_option .add_price dl.orange *{background:#625E55 !important;color:#F8F6F0 !important;border-color:#625E55 !important}',
      '#select_option .btn1{background:#514D45 !important;border-color:#514D45 !important;border-radius:0 !important}','#select_option .btn1 *{color:#F8F6F0 !important;border-color:#514D45 !important}','#select_option .btn2{background:#FFD040 !important;border-color:#FFD040 !important;border-radius:0 !important}','#select_option .btn2 *{color:#514D45 !important;border-color:#FFD040 !important;font-weight:500}',
      '#goodsMoreInfo .folder_link{background-color:#EAE5DA !important}','#goodsDetail .btn_open_btn{border-radius:0 !important}'
    ].map(function(r){var i=r.indexOf('{');return r.slice(0,i).replace(/(^|,)(?=[#:])(?![^(]*\))/g,'$1html.orb-m body ')+r.slice(i);}).join('');document.head.appendChild(b);
    /* 주황 바탕에 그린 그림 → 바탕은 투명, 흰 선만 색을 바꿈 */
    [['#top_menu img[src*="top_logo"]',255,208,64],['#top_menu img[src*="top_menu"],#top_menu img[src*="top_search"],#all_menu img.menu_x,#searchForm .search_btn img',248,246,240]].forEach(function(q){document.querySelectorAll(q[0]).forEach(function(i){
      function go(){if(i.dataset.orb)return;i.dataset.orb=1;try{var c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;var x=c.getContext('2d');x.drawImage(i,0,0);var d=x.getImageData(0,0,c.width,c.height),p=d.data;
        for(var k=0;k<p.length;k+=4){var t=Math.min(1,Math.max(0,(p[k+1]-96)/159));p[k]=q[1];p[k+1]=q[2];p[k+2]=q[3];p[k+3]=Math.round(p[k+3]*t);}x.putImageData(d,0,0);i.src=c.toDataURL();}catch(e){}}
      if(i.complete&&i.naturalWidth)go();else i.addEventListener('load',go);});});})();

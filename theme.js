var HSK_MAU = 'hong';  // Màu mặc định khi học sinh chưa chọn: hong, xanh, giangsinh, slytherin, nammoi, lavender

// Theme dùng chung: đổi màu trong mọi <style> của trang. Học sinh chọn ở nút hình cái bút trên trang chủ, nhớ theo từng máy (localStorage hsk_theme: tên theme hoặc #rrggbb).
// Mỗi trang phải có dòng <script src="…/theme.js"></script> ngay trước </head>. Màu đúng (xanh lá) / sai (đỏ) giữ nguyên.
(function(){
  // D chính (tiêu đề, nút) · B viền · L nền nhạt · A lựa chọn đang bấm · AL nền lựa chọn · V đường kẻ · N nền trang · I chữ · M chữ phụ · H tên cấp ở trang chủ
  // A không dùng đỏ / xanh lá để khỏi nhầm với màu sai / đúng. X: màu riêng cho trang đề thi và lớp học.
  var P={
    hong:{ten:'Hồng đáng iu',D:'a32a5c',B:'ec9dbb',L:'fdeaf1',A:'b8326a',AL:'fbe3ec',V:'f5d3e0',N:'fff7fa',I:'3a1f2a',M:'7d5a68',X:{D:'b8326a',L:'fbe3ec',V:'efc3d5',B:'e58bb0',N:'fffafc'}},
    xanh:{ten:'Thiên thanh',D:'1f6390',B:'7fc6ec',L:'e4f4fd',A:'1f6d9e',AL:'d9effb',V:'cde6f5',N:'f4fbff',I:'1b2c38',M:'52697a'},
    giangsinh:{ten:'Giáng sinh',D:'a81c2b',B:'5fa57e',L:'e6f3ea',A:'855700',AL:'fff0c9',V:'cfe3d6',N:'f8fcf9',I:'2b2422',M:'5d5f56',H:'1e6b43'},
    slytherin:{ten:'Slytherin',D:'1a472a',B:'8fa89b',L:'e3ece7',A:'4a5963',AL:'e2e6ea',V:'ccd6d1',N:'f3f7f5',I:'16241c',M:'52625a'},
    nammoi:{ten:'Năm mới',D:'b01e1e',B:'e3b341',L:'fff2d2',A:'855700',AL:'ffe8ab',V:'f0dbab',N:'fffaf0',I:'3a2212',M:'75563c'},
    lavender:{ten:'Lavender',D:'5b3f96',B:'b9a3e3',L:'f0eafb',A:'7a4bbd',AL:'e9defa',V:'ddd2f1',N:'faf8ff',I:'2b2140',M:'665a80'}};
  var K='hsk_theme',goc=new WeakMap(),them,T,C,
    H={'3aa6a6':'B','1f7a7a':'D','176262':'D2','d8eef0':'L','1d2a2c':'I','5d6f72':'M','26383b':'I','cfe0e2':'V','f6fafa':'N','fafdfd':'N','f1f9f9':'N','eef3f3':'L','e4ecec':'L','e6efef':'L','7f9799':'M','8fd0d0':'B',
      'b8326a':'A','962654':'A2','fbe3ec':'AL','fffafc':'N','2b1a22':'I','7a5564':'M','efc3d5':'V','e58bb0':'B'},
    R={'58,166,166':'A','246,250,250':'N','20,40,40':'I','29,42,44':'I'};
  function rgb(h){return [0,2,4].map(function(k){return parseInt(h.substr(k,2),16)})}
  function hex(a){return a.map(function(x){return ('0'+Math.round(Math.max(0,Math.min(255,x))).toString(16)).slice(-2)}).join('')}
  function toi(h){return hex(rgb(h).map(function(x){return x*.8}))}
  function sang(h){var v=rgb(h).map(function(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]}
  function tp(a,b){a=sang(a);b=sang(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
  function hsl(h,s,l){var f=function(n){var k=(n+h/30)%12,a=s*Math.min(l,1-l);return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};return hex([f(0),f(8),f(4)])}
  // tuỳ chỉnh: từ một màu sinh ra cả bộ, tự làm đậm chữ cho dễ đọc
  function tuy(c){
    var v=rgb(c).map(function(x){return x/255}),mx=Math.max.apply(0,v),mn=Math.min.apply(0,v),d=mx-mn,l=(mx+mn)/2,s=d?d/(1-Math.abs(2*l-1)):0,
      h=d?60*(mx===v[0]?((v[1]-v[2])/d+6)%6:mx===v[1]?(v[2]-v[0])/d+2:(v[0]-v[1])/d+4):0,
      dam=function(nen,can){var x=Math.min(l,.6),r;do{r=hsl(h,s,x);x-=.01}while(tp(r,nen)<can&&x>0);return r};
    var L=hsl(h,s*.8,.94),AL=hsl(h,s*.85,.92),o={D:dam(L,5.5),B:hsl(h,s*.7,.72),L:L,A:dam(AL,4.6),AL:AL,V:hsl(h,s*.6,.87),N:hsl(h,s*.7,.98),I:hsl(h,s*.35,.16),M:hsl(h,s*.2,.36)};
    if(s>.2&&(h<18||h>342||(h>85&&h<172))){o.H=o.D;o.A='4a5963';o.AL='e2e6ea'}
    return o}
  function doc(){var t='';try{t=localStorage.getItem(K)||''}catch(e){}return P[t]||/^#[0-9a-f]{6}$/i.test(t)?t:P[HSK_MAU]?HSK_MAU:'hong'}
  function lay(t){var p=P[t]||tuy(t.slice(1).toLowerCase()),o={};for(var k in p)o[k]=p[k];o.D2=toi(o.D);o.A2=toi(o.A);return o}
  function doi(s){
    var de=s.indexOf('#3aa6a6')<0&&s.indexOf('#b8326a')>=0,c={};for(var k in C)c[k]=C[k];
    if(de){ // trang đề thi, lớp học: chỉ có tông hồng, nút đang chọn tách màu riêng
      if(C.X)for(k in C.X)c[k]=C.X[k];
      var A=C.X?c.D:C.A;c.A=c.D;c.AL=c.L;c.A2=toi(c.D);
      s=s.replace(/(\.sel[^{}]*\{)([^}]*)/g,function(a,x,y){return x+y.replace(/#b8326a/g,'#'+A)})}
    return s.replace(/#([0-9a-f]{6})\b/gi,function(a,h){var m=H[h.toLowerCase()];return m?'#'+c[m]:a})
      .replace(/rgba\((\d+),\s*(\d+),\s*(\d+)/g,function(a,r,g,b){var m=R[r+','+g+','+b];return m?'rgba('+rgb(c[m]).join(','):a})
      .replace(/background:var\(--teal\);color:#fff/g,'background:var(--teal-d);color:#fff')}
  function to(el){if(el===them)return;if(!goc.has(el))goc.set(el,el.textContent);var s=doi(goc.get(el));if(s!==el.textContent)el.textContent=s}
  function tat(t){
    T=t;C=lay(t);[].forEach.call(document.querySelectorAll('style'),to);
    if(!them){them=document.createElement('style');document.head.appendChild(them)}
    // link “về trang chủ” có màu viết thẳng trong thẻ
    them.textContent=':root{--cap:#'+(C.H||C.A)+'}a[style*="31, 122, 122"],a[style*="#1f7a7a"]{color:#'+C.D+'!important}';
    document.documentElement.setAttribute('data-theme',T);dispatchEvent(new Event('hsktheme'))}
  tat(doc());
  new MutationObserver(function(l){l.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeName==='STYLE'&&!goc.has(n))to(n)})})}).observe(document.documentElement,{childList:true,subtree:true});
  window.hskTheme={ds:P,get:function(){return T},set:function(t){try{localStorage.setItem(K,t)}catch(e){}tat(t)}};
  // đổi ở tab khác hoặc bấm nút quay lại thì trang này đổi theo
  addEventListener('storage',function(e){if(e.key===K||e.key===null)tat(doc())});
  addEventListener('pageshow',function(e){if(e.persisted&&doc()!==T)tat(doc())});
})();

// Nút “Trang chủ” ở góc dưới trái cho mọi trang con (trang đã có sẵn link về trang chủ thì thôi).
(function(){
  var sc=document.currentScript;if(!sc)return;
  var goc=new URL('.',sc.src),sach=function(p){return p.replace(/index\.html$/,'')};
  if(sach(location.pathname)===goc.pathname)return;
  function gan(){
    if(document.getElementById('nha'))return;
    var co=[].some.call(document.querySelectorAll('a[href]'),function(a){return a.origin===location.origin&&sach(a.pathname)===goc.pathname&&a.offsetParent});
    if(co)return;
    var s=document.createElement('style');
    s.textContent='#nha{position:fixed;left:12px;bottom:12px;z-index:30;font:14px "American Typewriter",serif;background:#fff;color:#1d2430;border:1px solid #ccd6e0;border-radius:18px;padding:7px 12px;text-decoration:none;box-shadow:0 2px 8px #0002}body{padding-bottom:64px!important}.cot{max-height:calc(100vh - 90px)!important}@media print{#nha{display:none}}';
    var a=document.createElement('a');a.id='nha';a.href=goc.href;a.textContent='⌂ Trang chủ';
    if(/\/(thi|de-thi\/online-\d+\.html)/.test(location.pathname))a.onclick=function(){return confirm('Về trang chủ? Bài đang làm dở có thể không được giữ lại.')};
    document.head.appendChild(s);document.body.appendChild(a)}
  function cho(){setTimeout(gan,400)}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',cho);else cho();
})();

// Theme dùng chung: đổi màu trong mọi <style> của trang theo lựa chọn ở trang chủ (localStorage hsk_theme: hong | xanh).
// Mỗi trang phải có dòng <script src="…/theme.js"></script> ngay trước </head>. Màu đúng (xanh lá) / sai (đỏ) giữ nguyên.
(function(){
  // [màu gốc, hồng đáng iu, thiên thanh]
  var M=[
    ['3aa6a6','ec9dbb','7fc6ec'],['1f7a7a','a32a5c','1f6390'],['176262','862049','174d72'],['d8eef0','fdeaf1','e4f4fd'],
    ['1d2a2c','3a1f2a','1b2c38'],['5d6f72','7d5a68','52697a'],['26383b','4a2a37','26394a'],['cfe0e2','f5d3e0','cde6f5'],
    ['f6fafa','fff7fa','f4fbff'],['fafdfd','fffbfc','fafdff'],['f1f9f9','fff3f7','eff8fd'],['eef3f3','f8eef2','ecf3f7'],['e4ecec','f3e6eb','e2ecf2'],['e6efef','f6e8ee','e4eef5'],
    ['7f9799','a08491','7c93a3'],['8fd0d0','ec9dbb','7fc6ec'],
    ['b8326a','b8326a','1f6d9e'],['962654','962654','1a5a84'],['fbe3ec','fbe3ec','d9effb'],['fffafc','fffafc','f4fbff'],
    ['2b1a22','2b1a22','1b2c38'],['7a5564','7a5564','52697a'],['efc3d5','efc3d5','b9dcf0'],['e58bb0','e58bb0','5aaede']],
    A=[['58,166,166','201,58,117','36,120,174'],['246,250,250','255,247,250','244,251,255'],['20,40,40','58,31,42','20,40,56'],['29,42,44','58,31,42','27,44,56']];
  var K='hsk_theme',H={},R={},goc=new WeakMap(),them;
  M.forEach(function(m){H[m[0]]=m});A.forEach(function(m){R[m[0]]=m});
  function doc(){var t='';try{t=localStorage.getItem(K)}catch(e){}return t==='xanh'?'xanh':'hong'}
  var T=doc(),i=function(){return T==='xanh'?2:1};
  function doi(s){return s.replace(/#([0-9a-f]{6})\b/gi,function(a,h){var m=H[h.toLowerCase()];return m?'#'+m[i()]:a})
    .replace(/rgba\((\d+),\s*(\d+),\s*(\d+)/g,function(a,r,g,b){var m=R[r+','+g+','+b];return m?'rgba('+m[i()]:a})
    .replace(/background:var\(--teal\);color:#fff/g,'background:var(--teal-d);color:#fff')}
  function to(el){if(el===them)return;if(!goc.has(el))goc.set(el,el.textContent);var s=doi(goc.get(el));if(s!==el.textContent)el.textContent=s}
  function tat(){
    [].forEach.call(document.querySelectorAll('style'),to);
    if(!them){them=document.createElement('style');document.head.appendChild(them)}
    // link “về trang chủ” có màu viết thẳng trong thẻ
    them.textContent='a[style*="31, 122, 122"],a[style*="#1f7a7a"]{color:#'+H['1f7a7a'][i()]+'!important}';
    document.documentElement.setAttribute('data-theme',T)}
  tat();
  new MutationObserver(function(l){l.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeName==='STYLE'&&!goc.has(n))to(n)})})}).observe(document.documentElement,{childList:true,subtree:true});
  window.hskTheme={get:function(){return T},set:function(t){T=t==='xanh'?'xanh':'hong';try{localStorage.setItem(K,T)}catch(e){}tat()}};
  // đổi ở tab khác hoặc bấm nút quay lại thì trang này đổi theo
  addEventListener('storage',function(e){if(e.key===K||e.key===null){T=doc();tat();dispatchEvent(new Event('hsktheme'))}});
  addEventListener('pageshow',function(e){if(e.persisted&&doc()!==T){T=doc();tat();dispatchEvent(new Event('hsktheme'))}});
})();

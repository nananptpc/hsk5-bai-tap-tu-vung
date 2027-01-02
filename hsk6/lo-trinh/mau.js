/* Nút đổi màu cho lộ trình và trang làm bài. Dùng chung lựa chọn với trang chủ (localStorage hsk_theme). */
(()=>{
const K='hsk_theme',R=document.documentElement;
const doc=()=>{try{return localStorage.getItem(K)||''}catch(e){return''}};
function ap(){const t=doc(),P=window.hskTheme&&hskTheme.ds,p=P&&P[t],c=/^#[0-9a-f]{6}$/i.test(t)?t:'';
 const v=p?{D:'#'+p.D,L:'#'+p.L,I:'#'+p.I,M:'#'+p.M,V:'#'+p.V,N:'#'+p.N}:c?{D:c,L:'color-mix(in srgb,'+c+' 10%,#fff)',V:'color-mix(in srgb,'+c+' 25%,#fff)',N:'color-mix(in srgb,'+c+' 4%,#fff)'}:null;
 [['D',['--c','--do']],['L',['--cl']],['I',['--ink','--muc']],['M',['--mut','--phu']],['V',['--line','--vien']],['N',['--nen']]].forEach(([k,ds])=>ds.forEach(n=>v&&v[k]?R.style.setProperty(n,v[k]):R.style.removeProperty(n)));
 R.toggleAttribute('data-mau',!!v);
 document.querySelectorAll('#mau-o button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))}
function dung(){
 const css=document.createElement('style');css.textContent='#mau{position:fixed;right:12px;bottom:12px;z-index:30;font:14px "American Typewriter",serif;text-align:right}#mau button{font:inherit;cursor:pointer;background:#fff;color:#1d2430;border:1px solid #ccd6e0;border-radius:18px;padding:7px 12px}#mau-o{background:#fff;border:1px solid #ccd6e0;border-radius:10px;padding:8px;margin-bottom:6px;box-shadow:0 4px 14px #0002}#mau-o button{display:flex;align-items:center;gap:8px;width:100%;border:0;border-radius:6px;margin:1px 0}#mau-o button[aria-pressed=true]{outline:2px solid currentColor}#mau-o i{width:16px;height:16px;border-radius:50%;display:inline-block}';
 document.head.appendChild(css);
 const d=document.createElement('div');d.id='mau';d.innerHTML='<div id="mau-o" hidden></div><button type="button" aria-expanded="false">Đổi màu</button>';document.body.appendChild(d);
 const o=d.firstChild,nut=d.lastChild,ds=[['','Mặc định','1f3a5f']].concat(Object.entries(window.hskTheme?hskTheme.ds:{}).map(([k,p])=>[k,p.ten,p.D]));
 ds.forEach(([k,ten,m])=>{const b=document.createElement('button');b.type='button';b.dataset.t=k;b.innerHTML='<i style="background:#'+m+'"></i>'+ten;
  b.onclick=()=>{if(k&&window.hskTheme)hskTheme.set(k);else{try{localStorage.removeItem(K)}catch(e){}}ap()};o.appendChild(b)});
 nut.onclick=()=>{o.hidden=!o.hidden;nut.setAttribute('aria-expanded',!o.hidden)};
 document.addEventListener('click',e=>{if(!d.contains(e.target)){o.hidden=true;nut.setAttribute('aria-expanded','false')}});
 ap()}
const s=document.createElement('script');s.src='../../theme.js';s.onload=s.onerror=dung;document.head.appendChild(s);
addEventListener('storage',ap);addEventListener('hsktheme',ap);
})();

/* Tra từ + highlight kiểu Pathways cho HSK6. window.TD={từ:[pinyin,loại,nghĩa,cấp]}.
   TRA.boc(chuỗi, từKhó) → HTML tô sẵn từ khó. TRA.gan(vùng, chỗĐặtThanhCôngCụ, bộChọnĐoạn). */
(function(){
const POS={n:'danh từ',v:'động từ',adj:'tính từ',adv:'phó từ',conj:'liên từ',prep:'giới từ',pron:'đại từ',mw:'lượng từ',m:'lượng từ',idiom:'thành ngữ',ph:'cụm từ',part:'trợ từ',num:'số từ',aux:'trợ động từ',int:'thán từ'};
const MAU={vang:['Vàng','#ffe58a'],la:['Xanh lá','#b8ebb0'],duong:['Xanh dương','#b6dcff'],hong:['Hồng','#ffc4dd'],tim:['Tím','#dcc8ff']};
const D=()=>window.TD||{},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const CC=Object.assign({tra:true,hl:false,mau:'vang'},get('hsk6-cc',{}));
const cat=s=>{const d=D(),o=[];let i=0;while(i<s.length){let n=Math.min(8,s.length-i);while(n>1&&!d[s.substr(i,n)])n--;o.push(s.substr(i,n));i+=n}return o};
const boc=(s,k)=>{k=new Set(k||[]);return cat(String(s)).map(w=>k.has(w)&&D()[w]?'<span class="'+(w.length===4?'tn':'kho')+'">'+esc(w)+'</span>':esc(w)).join('')};
const css=document.createElement('style');
css.textContent='.hl .kho{background:#fff1a8;color:#222;border-radius:4px}.hl .tn{background:#ffd6e7;color:#222;border-radius:4px}::highlight(datra){text-decoration:underline dotted #b8326a 2px}'
+Object.entries(MAU).map(([k,v])=>'::highlight(hl-'+k+'){background-color:'+v[1]+';color:#2b1a22}.cc .m-'+k+'{background:'+v[1]+'}').join('')
+'.cc{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0;font-size:14px}.cc button,#hop button,.goi button{font:inherit;color:inherit;background:#fff;border:1.5px solid #efc3d5;border-radius:20px;padding:5px 12px;cursor:pointer;width:auto;min-height:0;margin:0}'
+'.cc [aria-checked=true]{background:#b8326a;border-color:#b8326a;color:#fff}.cc .cham{width:24px;height:24px;padding:0}.cc .cham[aria-pressed=true]{border:2.5px solid #2b1a22}'
+'#hop{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:min(440px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#2b1a22;border:2px solid #b8326a;border-radius:14px;padding:10px 44px 10px 14px;box-shadow:0 6px 24px #4a263633;z-index:60;max-height:45vh;overflow:auto;line-height:1.5;text-align:left}'
+'#hop b{font-size:21px;color:#b8326a;margin-right:8px}#hop i{font-style:normal;color:#7a5564}#hop p{margin:2px 0 8px}#hop>button{position:absolute;top:6px;right:8px;border:0}'
+'.phu{position:fixed;inset:0;background:#0006;z-index:70;display:grid;place-items:center;padding:14px}.goi{background:#fff;color:#2b1a22;border-radius:18px;padding:18px;width:min(420px,100%);text-align:center}.goi .the{display:block;width:100%;min-height:180px;border-radius:16px;margin:10px 0;font-size:18px}.goi .the b{display:block;font-size:44px;font-weight:400}.goi .hang{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}';
document.head.appendChild(css);
let vung,chon,vuaTo=0,thanh,hop;
const doan=()=>vung?[...vung.querySelectorAll(chon)]:[];
const bam=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return 'k'+h.toString(36)};
const viTri=(v,node,off)=>{const r=document.createRange();r.selectNodeContents(v);r.setEnd(node,off);return r.toString().length};
function khoang(v,a,b){const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT),r=new Range();let d=0,co=false;
 for(let n=w.nextNode();n;n=w.nextNode()){const e=d+n.length;if(!co&&a<e){r.setStart(n,a-d);co=true}if(co&&b<=e){r.setEnd(n,b-d);return r}d=e}return null}
function ve(){if(!window.CSS||!CSS.highlights)return;
 const ds=Object.fromEntries(Object.keys(MAU).map(k=>[k,[]])),S=get('hsk6-hl',{}),tu=get('hsk6-tu',{}),da=[];
 doan().forEach(v=>{const s=v.textContent;(S[bam(s)]||[]).forEach(([a,b,m])=>{const r=khoang(v,a,b);if(r&&ds[m])ds[m].push(r)});
  if(CC.tra)Object.keys(tu).filter(w=>w.length>1&&!tu[w].xoa).forEach(w=>{for(let i=s.indexOf(w);i>=0;i=s.indexOf(w,i+w.length)){const r=khoang(v,i,i+w.length);if(r)da.push(r)}})});
 for(const k in ds)CSS.highlights.set('hl-'+k,new Highlight(...ds[k]));CSS.highlights.set('datra',new Highlight(...da))}
function dongHop(){if(hop)hop.hidden=true}
function hien(words){const d=D(),a=words.filter(w=>d[w]);if(!a.length)return dongHop();
 if(!hop){hop=document.createElement('div');hop.id='hop';hop.setAttribute('role','status');document.body.append(hop)}
 hop.innerHTML='<button aria-label="Đóng">✕</button>'+a.map(w=>{const e=d[w];return '<b>'+esc(w)+'</b><i>'+esc(e[0])+(e[1]?' · '+esc(POS[e[1]]||e[1]):'')+'</i><p>'+esc(e[2])+'</p>'}).join('');
 hop.querySelector('button').onclick=dongHop;hop.hidden=false;
 const tu=get('hsk6-tu',{});a.forEach(w=>tu[w]={py:d[w][0],vi:d[w][2],luc:Date.now(),sua:Date.now()});put('hsk6-tu',tu);dem();ve();henDB()}
const diem=(x,y)=>{if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);return p&&[p.offsetNode,p.offset]}const r=document.caretRangeFromPoint&&document.caretRangeFromPoint(x,y);return r&&[r.startContainer,r.startOffset]};
const trong=(r,x,y)=>r&&[...r.getClientRects()].some(h=>x>=h.left-1&&x<=h.right+1&&y>=h.top-1&&y<=h.bottom+1);
const chuaDoan=node=>{const e=node&&(node.nodeType===1?node:node.parentElement);return e&&doan().find(v=>v.contains(e))};
/* chữ đang nằm dưới ngón tay */
function tai(x,y){const p=diem(x,y);if(!p)return;const v=chuaDoan(p[0]);if(!v)return;const s=v.textContent,i=viTri(v,p[0],p[1]);
 for(const j of [i,i-1])if(j>=0&&j<s.length&&trong(khoang(v,j,j+1),x,y))return{v,s,j}}
function toMau(){const c=getSelection();if(!c.rangeCount||c.isCollapsed||!String(c).trim())return false;const r=c.getRangeAt(0),S=get('hsk6-hl',{});let co=false;
 doan().forEach(v=>{if(!r.intersectsNode(v))return;const a=v.contains(r.startContainer)?viTri(v,r.startContainer,r.startOffset):0,b=v.contains(r.endContainer)?viTri(v,r.endContainer,r.endOffset):v.textContent.length;if(b<=a)return;co=true;
  const k=bam(v.textContent);S[k]=[...(S[k]||[]).flatMap(([x,y,m])=>y<=a||x>=b?[[x,y,m]]:[...(x<a?[[x,a,m]]:[]),...(y>b?[[b,y,m]]:[])]),[a,b,CC.mau]]});
 if(co){c.removeAllRanges();vuaTo=Date.now();put('hsk6-hl',S);ve()}return co}
function boMau(x,y){const t=tai(x,y);if(!t)return false;const S=get('hsk6-hl',{}),k=bam(t.s),cu=S[k]||[],moi=cu.filter(([a,b])=>t.j<a||t.j>=b);
 if(moi.length===cu.length)return false;if(moi.length)S[k]=moi;else delete S[k];vuaTo=Date.now();put('hsk6-hl',S);ve();return true}
let hen;
document.addEventListener('selectionchange',()=>{clearTimeout(hen);hen=setTimeout(()=>{const c=getSelection();if(!c||c.isCollapsed||!chuaDoan(c.anchorNode))return;
 if(CC.hl)return void toMau();if(!CC.tra)return;const x=String(c).replace(/[^\u4e00-\u9fff]/g,'');if(x&&x.length<=20)hien(D()[x]?[x]:cat(x))},600)});
document.addEventListener('click',e=>{
 if(!vung||Date.now()-vuaTo<500||e.target.closest('#hop,.phu,.cc,a,select,input,audio,summary')||String(getSelection()))return;
 if(CC.hl){boMau(e.clientX,e.clientY);return}
 const bt=e.target.closest('button');if(bt&&!bt.dataset.xong)return dongHop();if(!CC.tra)return;
 const t=tai(e.clientX,e.clientY);if(!t||!/[\u4e00-\u9fff]/.test(t.s[t.j]))return dongHop();
 let i=0;for(const w of cat(t.s)){if(t.j<i+w.length)return hien([w]);i+=w.length}});
/* đồng bộ theo mã học sinh (chọn tên ở trang chủ) qua máy chủ Sổ lỗi */
const MAY='https://script.google.com/macros/s/AKfycbyBiuD6xE6GYRegU7PoJ6f-_QJmttO9fmXz6sa2krrSoIINKxfi2r2AGIrvmtv-uTm0/exec';
const song=()=>Object.entries(get('hsk6-tu',{})).filter(x=>!x[1].xoa);
let tt='',henG;
const ma=()=>(get('solo:hs',null)||{}).code;
async function dongBo(){const code=ma();if(!code)return;
 try{const r=await(await fetch(MAY,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'tu',code,tu:get('hsk6-tu',{})})})).json();
  if(!r.ok||!r.tu)throw 0;const T=get('hsk6-tu',{});
  for(const w in r.tu)if(!T[w]||r.tu[w].sua>(T[w].sua||0))T[w]=r.tu[w];
  put('hsk6-tu',T);tt='ok';dem();ve()}catch(e){tt='loi'}}
const henDB=()=>{clearTimeout(henG);henG=setTimeout(dongBo,2500)};
const ghiTu=(w,f)=>{const t=get('hsk6-tu',{});if(t[w]){f(t[w]);t[w].sua=Date.now();put('hsk6-tu',t);henDB()}};
const chuThich=()=>!ma()?'Chưa đồng bộ: <a href="../../?gv=0">chọn tên của em</a> để xem trên máy khác.':tt==='ok'?'✓ Đã đồng bộ giữa các máy':'Chưa đồng bộ được, danh sách vẫn lưu trên máy này.';
document.addEventListener('visibilitychange',()=>{if(vung)dongBo()});
function dem(){if(!thanh)return;const n=song().length;thanh.querySelector('.so').textContent='📒 Từ đã tra ('+n+')'}
async function onTu(){await dongBo();const T=song();let hang=T.filter(x=>!x[1].da).sort((a,b)=>a[1].luc-b[1].luc);if(!hang.length)hang=T;
 let lat=false;const phu=document.createElement('div');phu.className='phu';const g=document.createElement('div');g.className='goi';phu.append(g);document.body.append(phu);
 const dong=()=>{phu.remove();dem();ve()};
 const ve1=()=>{if(!hang.length){g.innerHTML='<p>'+(T.length?'🌳 Ôn xong rồi!':'Chưa có từ nào. Bấm vào một từ để tra.')+'</p><p><small>'+chuThich()+'</small></p><button>Đóng</button>';g.querySelector('button').onclick=dong;return}
  const [w,x]=hang[0];g.innerHTML='<div>Còn '+hang.length+' từ</div><button class="the"><b>'+esc(w)+'</b>'+(lat?esc(x.py)+'<br>'+esc(x.vi):'Chạm để xem nghĩa')+'</button><div class="hang"><button>Chưa nhớ</button><button>Nhớ rồi ✓</button></div><div class="hang"><button>Bỏ từ này</button><button>Để sau</button></div><p><small>'+chuThich()+'</small></p>';
  const b=g.querySelectorAll('button');b[0].onclick=()=>{lat=!lat;ve1()};
  const tiep=nho=>{const m=hang.shift();ghiTu(w,t=>t.da=nho);if(!nho)hang.push(m);lat=false;ve1()};
  b[1].onclick=()=>tiep(false);b[2].onclick=()=>tiep(true);b[3].onclick=()=>{ghiTu(w,t=>t.xoa=true);hang.shift();lat=false;ve1()};b[4].onclick=dong};
 ve1()}
function ap(){put('hsk6-cc',CC);if(!CC.tra)dongHop();if(!thanh)return;
 thanh.querySelectorAll('[role=switch]').forEach(b=>b.setAttribute('aria-checked',!!CC[b.dataset.k]));
 thanh.querySelectorAll('.cham').forEach(b=>{b.hidden=!CC.hl;b.setAttribute('aria-pressed',b.dataset.m===CC.mau)});ve()}
function gan(v,cho,sel){vung=v;chon=sel;
 thanh=document.createElement('div');thanh.className='cc';
 thanh.innerHTML='<button role="switch" data-k="tra">Tra từ</button><button role="switch" data-k="hl">Highlight</button>'+Object.entries(MAU).map(([k,m])=>'<button class="cham m-'+k+'" data-m="'+k+'" title="'+m[0]+'" aria-label="Màu '+m[0]+'"></button>').join('')+'<button class="so"></button>';
 cho.before(thanh);
 thanh.querySelectorAll('[role=switch]').forEach(b=>b.onclick=()=>{CC[b.dataset.k]=!CC[b.dataset.k];ap()});
 thanh.querySelectorAll('.cham').forEach(b=>b.onclick=()=>{CC.mau=b.dataset.m;ap()});
 thanh.querySelector('.so').onclick=onTu;
 let h;new MutationObserver(()=>{clearTimeout(h);h=setTimeout(ve,80)}).observe(v,{childList:true,subtree:true,characterData:true});
 dem();ap();dongBo()}
window.TRA={boc,cat,gan,dongBo,ghiTu};
})();

document.head.appendChild(Object.assign(document.createElement('script'),{src:'../lo-trinh/khung.js'}));
/* Chế độ từng bước (?buoc=1..4) cho trang bài tập HSK3: mỗi màn một câu, sai thì hỏi lại cuối lượt. */
/* Giải thích sau khi kiểm tra: ghi chú câu sắp xếp + pinyin, nghĩa từng từ (áp dụng cho mọi chế độ). */
(()=>{if(typeof cham!=='function'||typeof Q==='undefined')return;
let G=null;const C=/hsk(\d)\//.exec(location.pathname)[1];
fetch('../lo-trinh/giai.json').then(r=>r.json()).then(d=>G=d).catch(()=>{});
const HAN=/[\u4e00-\u9fff]/,BO=new Set(['我','你','他','她','的','是']);
const chu=h=>{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.py,rt,select').forEach(e=>e.remove());return d.textContent};
function tach(s){const r=[];for(let i=0;i<s.length;){if(!HAN.test(s[i])){i++;continue}let n=Math.min(6,s.length-i);while(n>0&&!G.tu[s.substr(i,n)])n--;if(n){r.push(s.substr(i,n));i+=n}else i++}return r}
const goc=cham;
cham=function(i){goc(i);if(!G)return;const q=Q[i],el=document.querySelector('#q'+i);let h='';
 if(q.k==='x'){const n=G.xep[q.r];if(n&&!q.gx)h+='<div class="gn">📌 '+n+'</div>'}
 const nguon=[q.k==='x'?q.r:q.k==='c'?(q.o.find(o=>o.r)||{}).t||'':'',chu(el.innerHTML.replace(/<div class="gt"[\s\S]*$/,'')),chu(q.gt||'')].join(' ');
 const ds=[...new Set(tach(nguon))].filter(w=>!BO.has(w));
 if(ds.length)h+='<details class="gn" open><summary>Nghĩa từng từ</summary>'+ds.map(w=>'<span><b>'+w+'</b> <i>'+G.tu[w][0]+'</i> '+G.tu[w][1]+'</span>').join('')+'</details>';
 el.querySelector('.gt').insertAdjacentHTML('beforeend',h)};
const css=document.createElement('style');css.textContent='.gn{display:block;margin-top:8px;font-size:14px;line-height:1.6;text-align:left}details.gn span{display:inline-block;margin:0 14px 2px 0}details.gn b{font-weight:400;font-size:18px}details.gn i{font-style:normal;opacity:.65}details.gn summary{cursor:pointer;opacity:.7}';
document.head.appendChild(css)})();
(()=>{
const P=new URLSearchParams(location.search),vuot=P.get('vuot')==='1'&&/\/on-tap-/.test(location.pathname),k=vuot?1:+P.get('buoc');if(!(k>=1&&k<=4))return;
const slug=location.pathname.replace(/\/(index\.html)?$/,'').split('/').pop(),gv=P.get('gv')==='1';
const C=/hsk(\d)\//.exec(location.pathname)[1],LT='hsk'+C+'-lotrinh',TEN=['Bài về nhà','Nghe và câu',C==='3'?'Điền từ, đối đáp':'Điền từ','Đọc hiểu'],st=get(LT,{}),xong=st[slug]||[];
const ve='../lo-trinh/'+(gv?'?gv=1':'');
if(!vuot&&!gv&&k>1&&!xong.includes(k-1)&&!get('hsk'+C+'-vuot',[]).includes(slug)){location.replace(ve);return}
const buocCua=t=>/^[12]\./.test(t)?(slug.startsWith('on')?1:2):/^[345]\./.test(t)?2:/^(阅读 [12]|Điền từ)/.test(t)?3:/^(阅读 3|书写|Đọc hiểu)/.test(t)?4:0;
let h2=null,hd=null,ds=[];
for(const el of document.querySelector('#app').children){
 if(el.tagName==='H2'){h2=el;hd=el.nextElementSibling}
 else if(el.classList.contains('q')){const i=+el.id.slice(1);if((vuot?buocCua(h2.textContent):buocCua(h2.textContent)===k)&&!Q[i].off)ds.push({i,el,h2,hd})}}
const css=document.createElement('style');
css.textContent='#app>*,#bar,#nop,#kq{display:none}#app>.now{display:block}#app .ck{width:100%}#tb{height:10px;background:var(--cl);border-radius:5px;margin:8px 0}#tb i{display:block;height:10px;width:0;background:var(--c);border-radius:5px}#xongb a{display:block;text-align:center;text-decoration:none;border:1.5px solid var(--c);border-radius:8px;padding:12px;margin-top:10px;color:var(--c)}#xongb a.big{color:#fff}';
document.head.appendChild(css);
const app=document.querySelector('#app'),dau=document.createElement('div');
dau.innerHTML='<a href="'+ve+'">‹ Lộ trình</a><div class="py">'+(vuot?'Học vượt: mỗi câu làm một lần, đúng từ 80% là qua':'Bước '+k+'/4 · '+TEN[k-1])+'</div><div id="tb"><i></i></div><div class="py" id="tc"></div>';
app.before(dau);
const tiep=document.createElement('button');tiep.className='big';tiep.textContent='Tiếp';tiep.style.display='none';app.after(tiep);
const tong=ds.length;let hang=ds.slice(),sai=new Set(),dung=0,now=null;
function hien(){app.querySelectorAll('.now').forEach(e=>e.classList.remove('now'));tiep.style.display='none';
 document.querySelector('#tb i').style.width=(dung/tong*100)+'%';document.querySelector('#tc').textContent='Đã đúng '+dung+'/'+tong+' câu';
 if(!hang.length)return het();
 now=hang[0];[now.h2,now.hd,now.el].forEach(e=>e.classList.add('now'));scrollTo(0,0)}
function trao(x){const q=Q[x.i];
 if(q.k==='x'){const cu=q.w.map(w=>w.t).join('');for(let n=0;n<6&&q.w.map(w=>w.t).join('')===cu;n++)q.w.sort(()=>Math.random()-.5);xep(x.i);return}
 if(q.k==='g'){x.el.querySelectorAll('select').forEach(s=>{const[d,...o]=s.options;o.sort(()=>Math.random()-.5);s.append(d,...o)});return}
 const b=[...x.el.querySelectorAll('button[data-j]')];if(b.length<2||b.every(e=>/^[A-F]\.?$/.test(e.textContent.trim())))return;
 let ds=b.map((e,j)=>({o:q.o[j],h:e.innerHTML}));const cu=ds.map(d=>d.h).join();for(let n=0;n<6&&ds.map(d=>d.h).join()===cu;n++)ds.sort(()=>Math.random()-.5);
 q.o=ds.map(d=>d.o);b.forEach((e,j)=>e.innerHTML=ds[j].h)}
function lamLai(x){const q=Q[x.i];q.s=null;q.a=q.k==='x'?[]:q.k==='g'?['','']:null;
 x.el.querySelectorAll('.ok,.bad,.on').forEach(e=>e.classList.remove('ok','bad','on'));
 x.el.querySelectorAll('select,.ck').forEach(e=>e.disabled=false);x.el.querySelectorAll('select').forEach(e=>e.value='');
 x.el.querySelector('.gt').innerHTML='';trao(x)}
document.addEventListener('click',e=>{if(!e.target.closest('[data-ck]')||!now)return;const q=Q[now.i];if(q.s===null)return;
 if(q.gx)now.el.querySelector('.gt').insertAdjacentHTML('beforeend','<span class="py">'+q.gx+'</span>');
 tiep.textContent=q.s||vuot?'Tiếp':'Tiếp (câu này sẽ hỏi lại)';tiep.style.display='block'});
tiep.onclick=()=>{const q=Q[now.i],x=hang.shift();if(q.s)dung++;else{sai.add(x.i);if(!vuot){lamLai(x);hang.push(x)}}hien()};
const dsSai=()=>'Sai câu: '+[...sai].map(i=>i+1).sort((a,b)=>a-b).join(', ');
function ketVuot(){now=null;const dat=dung>=tong*.8,n=/on-tap-\d+-(\d+)/.exec(slug),d=document.createElement('div');d.id='xongb';
 if(dat&&n){const ds=get('hsk'+C+'-vuot',[]);for(let b=1;b<=+n[1];b++)ds.push(C==='1'&&b===1?'bai-tap':'bai-tap-'+String(b).padStart(2,'0'));
  for(const[a,b]of[[1,5],[6,10],[11,15],[16,18]])if(b<+n[1])ds.push('on-tap-'+a+'-'+b);put('hsk'+C+'-vuot',[...new Set(ds)]);const s=get(LT,{});s[slug]=[1,2,3,4];put(LT,s)}
 d.innerHTML='<h2>'+(dat?'Qua rồi!':'Chưa qua')+'</h2><p>Đúng '+dung+'/'+tong+' câu ('+Math.floor(dung/tong*100)+'%). '+(dat?'Các bài trước đã mở hết.':'Cần từ 80%. Em ôn lại rồi thử nhé.')+'</p>'+(dat?'':'<a class="big" href="?vuot=1'+(gv?'&gv=1':'')+'">Làm lại</a>')+'<a'+(dat?' class="big"':'')+' href="'+ve+'">Về lộ trình</a>';
 app.after(d);
 const ten=document.querySelector('#nm').value.trim();if(ten&&ENDPOINT&&!gv){const c=get('hsk'+C+'-baitap:cho',[]),o=/on-tap-(.+)/.exec(slug);c.push({name:ten,bai:'HSK'+C+' · Ôn tập '+o[1]+' · Học vượt',s:dung,t:tong,N:'—',T:'—',V:(dat?'Qua':'Chưa qua')+(sai.size?' · '+dsSai():''),streak:0,d7:0,done:1,at:new Date().toISOString(),day:new Date(Date.now()+7*36e5).toISOString().slice(0,10)});put('hsk'+C+'-baitap:cho',c);gui()}}
function het(){if(vuot)return ketVuot();now=null;const s=get(LT,{});s[slug]=[...new Set([...(s[slug]||[]),k])];put(LT,s);put('hsk-ngay',[...new Set([...get('hsk-ngay',[]),new Date(Date.now()+7*36e5).toISOString().slice(0,10)])]);
 const dau1=tong-sai.size,d=document.createElement('div');d.id='xongb';
 const ten=()=>document.querySelector('#nm').value.trim();
 d.innerHTML='<h2>Xong bước '+k+'!</h2><p>Đúng ngay lần đầu: '+dau1+'/'+tong+' câu.</p>'+(k<4?'<a class="big" href="?buoc='+(k+1)+(gv?'&gv=1':'')+'">Sang bước '+(k+1)+': '+TEN[k]+'</a>':'')+'<a href="'+ve+'">Về lộ trình</a>';
 app.after(d);
 const gd=()=>{put('hsk'+C+'-baitap:ten',ten());if(!ENDPOINT||gv)return;const c=get('hsk'+C+'-baitap:cho',[]),n=/on-tap-(.+)/.exec(slug);
  c.push({name:ten(),bai:'HSK'+C+' · '+(n?'Ôn tập '+n[1]:'Bài '+(+slug.split('-')[2]||1))+' · Bước '+k,s:dau1,t:tong,N:'—',T:'—',V:sai.size?dsSai():'—',streak:0,d7:0,done:1,at:new Date().toISOString(),day:new Date(Date.now()+7*36e5).toISOString().slice(0,10)});put('hsk'+C+'-baitap:cho',c);gui()};
 if(ten())gd();else{const p=document.createElement('button');p.textContent='Nhập họ tên ở trên rồi bấm để gửi điểm cho cô';d.prepend(p);p.onclick=()=>{if(!ten()){document.querySelector('#nm').focus();return}p.remove();gd()}}}
hien();
})();

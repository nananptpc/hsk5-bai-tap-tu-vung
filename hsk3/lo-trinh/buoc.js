/* Chế độ từng bước (?buoc=1..4) cho trang bài tập HSK3: mỗi màn một câu, sai thì hỏi lại cuối lượt. */
(()=>{
const P=new URLSearchParams(location.search),k=+P.get('buoc');if(!(k>=1&&k<=4))return;
const slug=location.pathname.replace(/\/(index\.html)?$/,'').split('/').pop(),gv=P.get('gv')==='1';
const C=/hsk(\d)\//.exec(location.pathname)[1],LT='hsk'+C+'-lotrinh',TEN=['Bài về nhà','Nghe và câu',C==='3'?'Điền từ, đối đáp':'Điền từ','Đọc hiểu'],st=get(LT,{}),xong=st[slug]||[];
const ve='../lo-trinh/'+(gv?'?gv=1':'');
if(!gv&&k>1&&!xong.includes(k-1)){location.replace(ve);return}
const buocCua=t=>/^[12]\./.test(t)?1:/^[345]\./.test(t)?2:/^(阅读 [12]|Điền từ)/.test(t)?3:/^(阅读 3|书写|Đọc hiểu)/.test(t)?4:0;
let h2=null,hd=null,ds=[];
for(const el of document.querySelector('#app').children){
 if(el.tagName==='H2'){h2=el;hd=el.nextElementSibling}
 else if(el.classList.contains('q')){const i=+el.id.slice(1);if(buocCua(h2.textContent)===k&&!Q[i].off)ds.push({i,el,h2,hd})}}
const css=document.createElement('style');
css.textContent='#app>*,#bar,#nop,#kq{display:none}#app>.now{display:block}#app .ck{width:100%}#tb{height:10px;background:var(--cl);border-radius:5px;margin:8px 0}#tb i{display:block;height:10px;width:0;background:var(--c);border-radius:5px}#xongb a{display:block;text-align:center;text-decoration:none;border:1.5px solid var(--c);border-radius:8px;padding:12px;margin-top:10px;color:var(--c)}#xongb a.big{color:#fff}';
document.head.appendChild(css);
const app=document.querySelector('#app'),dau=document.createElement('div');
dau.innerHTML='<a href="'+ve+'">‹ Lộ trình</a><div class="py">Bước '+k+'/4 · '+TEN[k-1]+'</div><div id="tb"><i></i></div><div class="py" id="tc"></div>';
app.before(dau);
const tiep=document.createElement('button');tiep.className='big';tiep.textContent='Tiếp';tiep.style.display='none';app.after(tiep);
const tong=ds.length;let hang=ds.slice(),sai=new Set(),dung=0,now=null;
function hien(){app.querySelectorAll('.now').forEach(e=>e.classList.remove('now'));tiep.style.display='none';
 document.querySelector('#tb i').style.width=(dung/tong*100)+'%';document.querySelector('#tc').textContent='Đã đúng '+dung+'/'+tong+' câu';
 if(!hang.length)return het();
 now=hang[0];[now.h2,now.hd,now.el].forEach(e=>e.classList.add('now'));scrollTo(0,0)}
function lamLai(x){const q=Q[x.i];q.s=null;q.a=q.k==='x'?[]:q.k==='g'?['','']:null;
 x.el.querySelectorAll('.ok,.bad,.on').forEach(e=>e.classList.remove('ok','bad','on'));
 x.el.querySelectorAll('select,.ck').forEach(e=>e.disabled=false);x.el.querySelectorAll('select').forEach(e=>e.value='');
 x.el.querySelector('.gt').innerHTML='';if(q.k==='x')xep(x.i)}
document.addEventListener('click',e=>{if(!e.target.closest('[data-ck]')||!now)return;const q=Q[now.i];if(q.s===null)return;
 if(q.gx)now.el.querySelector('.gt').insertAdjacentHTML('beforeend','<span class="py">'+q.gx+'</span>');
 tiep.textContent=q.s?'Tiếp':'Tiếp (câu này sẽ hỏi lại)';tiep.style.display='block'});
tiep.onclick=()=>{const q=Q[now.i],x=hang.shift();if(q.s)dung++;else{sai.add(x.i);lamLai(x);hang.push(x)}hien()};
function het(){now=null;const s=get(LT,{});s[slug]=[...new Set([...(s[slug]||[]),k])];put(LT,s);put('hsk-ngay',[...new Set([...get('hsk-ngay',[]),new Date(Date.now()+7*36e5).toISOString().slice(0,10)])]);
 const dau1=tong-sai.size,d=document.createElement('div');d.id='xongb';
 const ten=()=>document.querySelector('#nm').value.trim();
 d.innerHTML='<h2>Xong bước '+k+'!</h2><p>Đúng ngay lần đầu: '+dau1+'/'+tong+' câu.</p>'+(k<4?'<a class="big" href="?buoc='+(k+1)+(gv?'&gv=1':'')+'">Sang bước '+(k+1)+': '+TEN[k]+'</a>':'')+'<a href="'+ve+'">Về lộ trình</a>';
 app.after(d);
 const gd=()=>{put('hsk'+C+'-baitap:ten',ten());if(!ENDPOINT||gv)return;const c=get('hsk'+C+'-baitap:cho',[]),n=/on-tap-(.+)/.exec(slug);
  c.push({name:ten(),bai:'HSK'+C+' · '+(n?'Ôn tập '+n[1]:'Bài '+(+slug.split('-')[2]||1))+' · Bước '+k,s:dau1,t:tong,N:'—',T:'—',V:sai.size?'Sai lần đầu '+sai.size+' câu':'—',streak:0,d7:0,done:1,at:new Date().toISOString(),day:new Date(Date.now()+7*36e5).toISOString().slice(0,10)});put('hsk'+C+'-baitap:cho',c);gui()};
 if(ten())gd();else{const p=document.createElement('button');p.textContent='Nhập họ tên ở trên rồi bấm để gửi điểm cho cô';d.prepend(p);p.onclick=()=>{if(!ten()){document.querySelector('#nm').focus();return}p.remove();gd()}}}
hien();
})();

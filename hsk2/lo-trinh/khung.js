/* Hai cột bên cho trang làm bài (chỉ thêm giao diện; chỉ đọc tiến độ, không ghi gì). */
(()=>{
const m=/hsk(\d)\/([^/]*)/.exec(location.pathname);if(!m)return;
const C=m[1],P=new URLSearchParams(location.search),tu=m[2]==='lo-trinh',gv=P.get('gv')==='1',g=gv?'&gv=1':'';
const so=+P.get('bai')||1,slug=tu?(C==='1'&&so===1?'bai-tap':'bai-tap-'+String(so).padStart(2,'0')):m[2];
const on=/^on-tap-(.+)/.exec(slug),bai=on?0:+slug.split('-')[2]||1,k=tu?1:+P.get('buoc')||0;
const get=(key,d)=>{try{return JSON.parse(localStorage.getItem(key))||d}catch(e){return d}};
const TEN=['Bài về nhà','Nghe và câu',C==='3'?'Điền từ, đối đáp':'Điền từ','Đọc hiểu'];
const href=n=>n===1&&!on?'../lo-trinh/tu.html?bai='+bai+g:'../'+slug+'/?buoc='+n+g;
const tieude='HSK'+C+' – '+(on?'Ôn tập '+on[1]:'Bài '+String(bai).padStart(2,'0'));

const css=document.createElement('style');css.textContent=`
:root{--c:#004A94}body{background:var(--nen,#f5f8fb);font-family:'American Typewriter','Yuanti SC',serif}.z,[lang=zh]{font-family:'Yuanti SC',sans-serif}
.cot{display:none;position:fixed;top:24px;width:190px;max-height:calc(100vh - 40px);overflow:auto;box-sizing:border-box;font-size:14px;line-height:1.45;text-align:left;color:#1d2a3a}
.the{background:#fff;border:1px solid #d5dfea;border-radius:10px;padding:12px;margin-bottom:10px}.the h3{margin:0 0 8px;font-size:14px;color:var(--c)}.the p{margin:0}
.muc{display:flex;gap:8px;padding:8px;border-radius:7px;color:inherit;text-decoration:none;margin-top:2px}.muc i{font-style:normal;width:14px;flex:none;text-align:center}
.muc.nay{background:var(--c);color:#fff}.muc.khoa{color:#8a98a8}a.muc:not(.nay):hover{background:#eef4fa}
.so2{display:flex;justify-content:space-between;margin-top:4px}.so2 b{font-weight:400;color:var(--c);font-size:16px}
.tuz{display:flex;flex-wrap:wrap;gap:5px}.tuz span{border:1px solid #d5dfea;border-radius:6px;padding:2px 7px;font-family:'Yuanti SC',sans-serif;font-size:16px}
.cot svg{display:block;margin:auto}
@media(min-width:900px){#trai{display:block;left:calc(50% - var(--nua) - 206px)}body{--nua:260px}}
@media(min-width:900px) and (max-width:1199px){body{padding-left:206px}#trai{left:12px}}
@media(min-width:1200px){#phai{display:block;left:calc(50% + var(--nua) + 16px)}body{--nua:390px}body>main,body>.wrap{max-width:780px!important}}
@media(min-width:900px) and (max-width:1199px){body>main,body>.wrap{max-width:640px!important}}`;
document.head.appendChild(css);
document.head.appendChild(Object.assign(document.createElement('script'),{src:'../lo-trinh/mau.js'}));

const trai=document.createElement('nav'),phai=document.createElement('aside');trai.id='trai';phai.id='phai';trai.className=phai.className='cot';
trai.setAttribute('aria-label','Các phần của bài');
const xong=()=>get('hsk'+C+'-lotrinh',{})[slug]||[];
function veTrai(){const x=xong();trai.innerHTML='<div class="the"><h3>'+tieude+'</h3>'+TEN.map((t,j)=>{const n=j+1,da=x.includes(n),mo=gv||da||n===1||x.includes(j)||get('hsk'+C+'-vuot',[]).includes(slug),nay=n===k,
 trong='<i>'+(da?'✓':mo?'○':'🔒')+'</i><span>'+n+'. '+t+'<br><small>'+(da?'Đã hoàn thành':nay?'Đang làm':'Chưa hoàn thành')+'</small></span>';
 return mo?'<a class="muc'+(nay?' nay':'')+'" href="'+href(n)+'"'+(nay?' aria-current="page"':'')+'>'+trong+'</a>':'<div class="muc khoa">'+trong+'</div>'}).join('')+
 (C==='3'&&!on?'<a class="muc" href="../bai-tap/#'+bai+'"><i>✎</i><span>5. Bài tập theo bài</span></a>':'')+'<a class="muc" href="../viet/'+slug+'.pdf?v=2" target="_blank" rel="noopener"><i>✍</i><span>Phiếu viết tay</span></a><a class="muc" href="../lo-trinh/'+(gv?'?gv=1':'')+'"><i>‹</i><span>Lộ trình</span></a></div>'}

/* bạn cáo trong vườn ngôn ngữ: 0 chào, 1 vui, 2 động viên */
const cao=v=>'<img src="../../cao/fox-'+[0,7,12][v]+'.webp" width="130" height="130" style="display:block;margin:auto" alt="'+['Bạn cáo đang chào','Bạn cáo đang vui','Bạn cáo động viên em'][v]+'">';
const cay=n=>'<svg width="80" height="76" viewBox="0 0 100 94" role="img" aria-label="Cây của bài: '+n+' trên 4 bước"><ellipse cx="50" cy="84" rx="30" ry="8" fill="#8a5a33"/>'+(n===0?'<ellipse cx="50" cy="81" rx="6" ry="3.5" fill="#e8c27a"/>':n<3?'<path d="M50 83V'+(n===1?66:46)+'" stroke="#4f9a3f" stroke-width="5" stroke-linecap="round"/><ellipse cx="39" cy="'+(n===1?66:62)+'" rx="12" ry="6" fill="#4f9a3f"/><ellipse cx="61" cy="'+(n===1?66:48)+'" rx="12" ry="6" fill="#4f9a3f"/>':'<path d="M50 84V46" stroke="#7a4a28" stroke-width="7"/><circle cx="33" cy="46" r="17" fill="#3f8534"/><circle cx="67" cy="44" r="17" fill="#3f8534"/><circle cx="50" cy="30" r="23" fill="#4f9a3f"/>'+(n===4?'<g fill="#e8622c"><circle cx="34" cy="42" r="5"/><circle cx="52" cy="22" r="5"/><circle cx="67" cy="45" r="5"/></g>':''))+'</svg>';

/* ghi chú theo dạng câu đang hiện (cách làm, không gợi ý đáp án) */
const MEO=[[/Ghép/,'Ghép pinyin trước, nhìn thanh điệu; rồi mới chọn nghĩa.'],[/pinyin/i,'Đọc thầm chữ, để ý thanh 2 và thanh 3.'],[/Nghe/,'Đọc câu hỏi trước khi bấm nghe. Nghe lần đầu lấy ý chính.'],[/tình huống/,'Xác định ai nói với ai, để làm gì, rồi mới chọn.'],[/Sắp xếp|连词|书写/,'Tìm chủ ngữ và động từ trước; thời gian, nơi chốn đứng trước động từ.'],[/đối đáp|阅读 1/,'Xem câu là câu hỏi hay câu trả lời, tìm từ khóa hai câu cùng nói tới.'],[/Điền|阅读 2/,'Nhìn từ đứng ngay trước và sau chỗ trống để đoán loại từ.'],[/阅读 3|Đọc hiểu/,'Đọc câu hỏi trước, rồi tìm câu trong đoạn nhắc đến ý đó.']];
const meo=()=>{if(tu)return'Đọc cả câu trước khi chọn. Câu sai sẽ hỏi lại bằng câu khác của cùng từ.';const h=[...document.querySelectorAll('#app h2')].find(e=>e.offsetParent),x=h&&MEO.find(([r])=>r.test(h.textContent));return x?x[1]:'Làm từng câu, kiểm tra rồi đọc phần giải thích.'};
let tuBai=[],lan=0,dung=0,mat=0;
function vePhai(){const t=(document.querySelector('#tc')||document.querySelector('#dem')||{}).textContent||'',n=/(\d+)\s*\/\s*(\d+)/.exec(t);
 phai.innerHTML='<div class="the">'+cao(mat)+'<p lang="zh" style="text-align:center;font-size:18px">'+['我们一起学习吧！','太好了！','加油！'][mat]+'</p></div>'+
 '<div class="the"><h3>Tiến độ</h3>'+(n?'<div class="so2">'+(k?'Câu đúng':'Đã làm')+'<b>'+n[1]+'/'+n[2]+'</b></div>':'')+'<div class="so2">Lượt trả lời<b>'+lan+'</b></div><div class="so2">Lượt đúng<b>'+dung+'</b></div>'+cay(xong().length)+'<p style="text-align:center;font-size:12px">Cây của bài · '+xong().length+'/4 bước</p></div>'+
 '<div class="the"><h3>Ghi chú</h3><p>'+meo()+'</p></div>'+(tuBai.length?'<div class="the"><h3>Từ của bài</h3><div class="tuz">'+tuBai.map(w=>'<span lang="zh">'+w+'</span>').join('')+'</div></div>':'')}
document.body.append(trai,phai);veTrai();vePhai();
/* từ mới của bài lấy từ bảng câu hỏi bài về nhà (chỉ hiện chữ Hán) */
if(!on)fetch('../data.json').then(r=>r.json()).then(d=>{const b=d.find(b=>b.n===bai&&!b.on&&b.items.length);if(b){tuBai=[...new Set(b.items.map(i=>i.g[0]))].slice(0,30);vePhai()}}).catch(()=>{});
let cho=0;const sau=()=>{clearTimeout(cho);cho=setTimeout(()=>{veTrai();vePhai()},60)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ck],[data-o],#kt,.big');if(!b)return;
 setTimeout(()=>{let ok=null;const ck=b.dataset.ck;
  if(ck!==undefined&&typeof Q!=='undefined'&&Q[ck]&&Q[ck].s!==null)ok=Q[ck].s;
  else if(tu&&(b.dataset.o!==undefined||b.id==='kt')){const r=document.querySelector('#gt');if(r&&/✓|✗/.test(r.textContent))ok=r.textContent.includes('✓')}
  if(ok===null){if(b.matches('.big'))mat=0}else{lan++;if(ok)dung++;mat=ok?1:2}sau()},30)},true);
})();

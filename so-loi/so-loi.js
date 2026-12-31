// Sổ lỗi: mã học sinh + ghi câu sai về Google Sheet riêng. Nạp sau script của trang HSK1–5.
// Để trống SOLOI_URL thì trang chạy như cũ.
const SOLOI_URL='https://script.google.com/macros/s/AKfycbwa37bfkfSSy8-Q0AqoOJ2aCJg8sjjbN4xGsgNPpshokZBR7QptFyv_1OlNiQiB1QUu/exec';
(function(){
if(!SOLOI_URL||typeof ghiLoi!=='function')return;
const CAP='HSK'+(location.pathname.match(/\/hsk(\d)\//)||[,''])[1];// phải có dấu / hai bên: tên kho cũng chứa “hsk5”
const doc=(k,m)=>{try{return JSON.parse(localStorage.getItem(k))||m}catch(e){return m}};
const ghiMay=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let HS=doc('solo:hs',null);                       // {code,name}
let SO=doc('solo:so:'+CAP,{code:'',words:[]});    // bản sao sổ lỗi của em
const goi=async o=>(await fetch(SOLOI_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})).json();
const veLai=()=>{if(!cur&&DATA.length&&location.hash!=='#giaovien'){const y=scrollY;home();scrollTo(0,y)}};
function nhan(r,code){if(r.ok&&HS&&HS.code===code){SO={code:code,words:r.words};ghiMay('solo:so:'+CAP,SO)}}

let dangGui=false;
async function gui(){
  if(dangGui)return;dangGui=true;
  try{
    let q;
    while((q=doc('solo:q',[])).length){
      const x=q[0],r=await goi(x);
      if(!r.ok&&r.err!=='ma')break;                 // lỗi máy chủ: giữ lại, gửi sau
      ghiMay('solo:q',doc('solo:q',[]).filter(y=>y.id!==x.id));
      if(x.cap===CAP)nhan(r,x.code);
    }
  }catch(e){}
  dangGui=false;veLai();
}
async function tai(){if(!HS)return;const code=HS.code;try{const r=await goi({action:'so',code:code,cap:CAP});nhan(r,code);veLai()}catch(e){}}

// ghi một lượt làm bài
function ghiLuot(b,d){
  if(!HS)return;
  const sai=[],dung=new Set(),hong=new Set();
  const them=(g,q,chon,da)=>{hong.add(g[0]);sai.push({w:g[0],py:g[1],vi:g[3],q:q,chon:chon,dung:da})};
  b.items.forEach((it,i)=>{if(d.a[i]===it.a)dung.add(it.g[0]);else them(it.g,it.q,d.a[i]===undefined?'(bỏ trống)':it.o[d.a[i]],it.o[it.a])});
  const doan=b.p.text.split('____');
  b.p.ans.forEach((w,i)=>{if(d.b[i]===w)dung.add(b.p.gl[i][0]);else them(b.p.gl[i],'Đoạn văn: …'+doan[i].slice(-30)+'____'+(doan[i+1]||'').slice(0,30)+'…',d.b[i]||'(bỏ trống)',w)});
  const q=doc('solo:q',[]);
  q.push({action:'ghi',id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),code:HS.code,cap:CAP,
    bai:BN(b),loai:b.loi?'Ôn lỗi':b.day?'Quiz':b.w?'Ôn từ':'Về nhà',at:Date.now(),day:vnDay0(),sai:sai,dung:[...dung].filter(w=>!hong.has(w))});
  ghiMay('solo:q',q);gui();
}
const vnDay0=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);

// thay phần "3 lần gần nhất lưu trên máy" bằng sổ lỗi theo mã
ghiLoi=()=>ghiLuot(cur,ST.draft[typeof DK!=='undefined'?DK:key(cur)]);
loiXong=(b,d)=>ghiLuot(b,d);
loiWords=()=>HS&&SO.code===HS.code?SO.words.map(x=>x.w):[];
loiItems=()=>{
  const words=loiWords().slice(0,10);if(!words.length)return [];
  const cauSai={};SO.words.forEach(x=>cauSai[x.w]=x.q);
  const us=DATA.filter(x=>!x.on),src=us.flatMap(x=>x.items),G={};
  src.map(i=>i.g).concat(us.flatMap(x=>x.p.gl||[])).forEach(g=>{G[g[0]]=G[g[0]]||g});
  const moi=Math.max(2,Math.ceil(10/words.length)),out=[];
  words.forEach(w=>{
    const g=G[w];if(!g)return;
    const cung=src.filter(i=>i.g[0]===w),cu=cung.find(i=>i.q===cauSai[w]);// câu đã sai + câu khác cùng từ
    const q=(cu?[cu]:[]).concat(tron(cung.filter(i=>i!==cu))).slice(0,moi).map(i=>{const p=tron([0,1,2,3]);return Object.assign({},i,{o:p.map(j=>i.o[j]),a:p.indexOf(i.a)})});
    if(q.length<2){
      const o=tron([w,...tron(Object.keys(G).filter(k=>k!==w&&G[k][3]!==g[3])).slice(0,3)]);
      q.push({t:3,l:'N',q:'Từ nào có nghĩa là “'+g[3]+'”? ____',o:o,a:o.indexOf(w),x:w+' ('+g[1]+'): '+g[3],g:g});
    }
    out.push(...q);
  });
  return out.slice(0,20);
};
loiHtml=()=>{
  const n=loiWords().length;
  return '<div class="sk" style="text-align:center"><b style="font-size:19px">Sổ lỗi của em</b><div class="lb" style="margin:4px 0 10px">'+(!HS?'Em nhập mã học sinh để xem sổ lỗi.':n?'Còn '+n+' từ chưa thuộc. Một từ được coi là thuộc khi em làm đúng ở 2 ngày khác nhau.':'Chưa có từ nào cần ôn.')+'</div>'+(n?'<button class="btn" id="loi">Ôn các từ sai</button>':'')+'</div>';
};

// tự đăng ký: gõ tên, chọn lớp, máy chủ cấp mã. Script cũ (chưa triển khai lại) thì chỉ còn ô nhập mã.
let LOP=null;
const may=()=>{let m=doc('solo:may','');if(!m){m=Math.random().toString(36).slice(2,12);ghiMay('solo:may',m)}return m};
const vaoHoc=(code,name)=>{HS={code:code,name:name};ghiMay('solo:hs',HS);ST.name=name;save();home();tai()};
function veLop(){
  const box=document.getElementById('dk'),sel=document.getElementById('lop');if(!box||!LOP||!LOP.length)return;
  const cap=CAP.slice(3),ds=LOP.slice().sort((a,b)=>b.cap.includes(cap)-a.cap.includes(cap)||a.id.localeCompare(b.id));
  sel.innerHTML='<option value="">Chọn lớp của em</option>'+ds.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.ten)+'</option>').join('');
  box.style.display='';
}
async function taiLop(){if(LOP){veLop();return}try{const r=await goi({action:'lop'});if(r.ok&&r.lop){LOP=r.lop;veLop()}}catch(e){}}
async function dangKy(){
  const name=document.getElementById('ten').value.trim(),lop=document.getElementById('lop').value,er=document.getElementById('de'),nut=document.getElementById('dkb');
  if(name.length<2){er.textContent='Em gõ tên của em.';return}
  if(!lop){er.textContent='Em chọn lớp.';return}
  er.textContent='Đang đăng ký…';nut.disabled=true;
  try{
    const r=await goi({action:'dk',name:name,lop:lop,may:may()});
    if(r.ok){
      vaoHoc(r.code,r.name);
      const m=document.createElement('div');m.className='modal';
      m.innerHTML='<div class="m" style="text-align:center"><p>Mã học sinh của em là</p><p style="font-size:30px;font-weight:700">'+esc(r.code)+'</p><p>Em <b>chụp màn hình</b> lại. Đổi máy thì nhập mã này.</p><button class="btn" id="hieu">Em đã lưu mã</button></div>';
      document.body.appendChild(m);m.querySelector('#hieu').onclick=()=>m.remove();
      return;
    }
    er.textContent={trung:'Tên này đã đăng ký ở lớp đó. Em nhập mã cũ ở ô dưới, hoặc hỏi cô. Nếu trùng tên với bạn khác, em thêm họ vào.',ten:'Tên chỉ gồm chữ cái, dài 2–40 ký tự.',day:'Lớp này đã đủ chỗ, em hỏi cô nhé.'}[r.err]||'Chưa đăng ký được, em thử lại sau.';
  }catch(e){er.textContent='Không kết nối được. Em kiểm tra mạng rồi thử lại.'}
  nut.disabled=false;
}
// ô mã học sinh
const oMa=()=>{const x=document.getElementById('ma');if(x){x.style.borderColor='var(--bad)';x.focus();x.scrollIntoView({block:'center'})}};
const home0=home;
home=function(){
  if(HS){ST.name=HS.name}
  home0();
  const nm=document.getElementById('nm');if(!nm)return;
  const who=nm.parentElement;
  if(HS){
    nm.readOnly=true;
    who.insertAdjacentHTML('beforeend','<button class="btn sec" id="doima">Đổi mã</button>');
    document.getElementById('doima').onclick=()=>{HS=null;SO={code:'',words:[]};ghiMay('solo:hs',null);ST.name='';ST.draft={};ST.rec={};ST.days={};ST.log=[];ST.loi=null;save();home()};
  }else{
    who.innerHTML='<div id="dk" style="display:none;width:100%;text-align:center"><b>Lần đầu: </b><input id="ten" maxlength="40" autocomplete="off" placeholder="Tên của em, ví dụ Nam Phương" aria-label="Tên của em"> <select id="lop" aria-label="Lớp"></select> <button class="btn" id="dkb">Đăng ký</button><div class="err" id="de" role="alert"></div></div><label for="ma">Đã có mã:</label><input id="ma" maxlength="20" autocomplete="off" autocapitalize="characters" placeholder="VD: HSK1_1501_01" style="text-transform:uppercase"><button class="btn" id="vao">Vào học</button><input id="nm" type="hidden"><div class="err" id="me" role="alert" style="width:100%;text-align:center"></div>';
    const vao=async()=>{
      const code=document.getElementById('ma').value.toUpperCase().trim(),er=document.getElementById('me');
      if(!/^[A-Z0-9_]{6,20}$/.test(code)){er.textContent='Em nhập đúng mã cô phát, ví dụ HSK1_1501_01.';return}
      er.textContent='Đang kiểm tra…';
      try{const r=await goi({action:'ma',code:code});
        if(!r.ok){er.textContent=r.err==='ma'?'Mã chưa đúng. Em hỏi lại cô nhé.':'Máy chủ đang bận, em thử lại sau.';return}
        vaoHoc(code,r.name);
      }catch(e){er.textContent='Không kết nối được. Em kiểm tra mạng rồi thử lại.'}
    };
    document.getElementById('vao').onclick=vao;
    document.getElementById('dkb').onclick=dangKy;
    taiLop();
    document.getElementById('ma').onkeydown=e=>{if(e.key==='Enter')vao()};
  }
};
// chưa có mã thì chưa mở được bài
document.addEventListener('click',e=>{if(!HS&&e.target.closest('.card,.w,#loi')){e.stopPropagation();e.preventDefault();oMa()}},true);
const open0=openQuiz;
openQuiz=function(b,day){if(!HS){location.hash='home';home();return}ST.name=HS.name;open0(b,day)};
addEventListener('online',gui);
if(DATA.length)route();// dữ liệu về trước khi script này nạp xong
gui();tai();
})();

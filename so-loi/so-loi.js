// Sổ lỗi: mã học sinh + ghi câu sai về Google Sheet riêng. Nạp sau script của trang HSK1–5.
// Để trống SOLOI_URL thì trang chạy như cũ.
const SOLOI_URL='https://script.google.com/macros/s/AKfycbyBiuD6xE6GYRegU7PoJ6f-_QJmttO9fmXz6sa2krrSoIINKxfi2r2AGIrvmtv-uTm0/exec';
(function(){
if(!SOLOI_URL||typeof ghiLoi!=='function')return;
const CAP='HSK'+(location.pathname.match(/\/hsk(\d)\//)||[,''])[1];// phải có dấu / hai bên: tên kho cũng chứa “hsk5”
const doc=(k,m)=>{try{return JSON.parse(localStorage.getItem(k))||m}catch(e){return m}};
const ghiMay=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let HS=doc('solo:hs',null);                       // {code,name}
let SO=doc('solo:so:'+CAP,{code:'',words:[]});    // bản sao sổ lỗi của em
const goi=async o=>(await fetch(SOLOI_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})).json();
const veLai=()=>{if(!cur&&DATA.length&&location.hash!=='#giaovien'){const y=scrollY;home();scrollTo(0,y)}};
function nhan(r,code){if(r.ok&&r.name&&HS&&HS.code===code&&HS.name!==r.name){HS.name=r.name;ghiMay('solo:hs',HS);ST.name=r.name;save()}if(r.ok&&HS&&HS.code===code){SO={code:code,words:r.words};ghiMay('solo:so:'+CAP,SO)}}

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

// chưa nhập tên thì về trang mở đầu (cô giáo đã mở ?gv=1 thì xem tự do)
const GV=doc('hsk_gv',0);
if(!HS&&!GV&&location.hash!=='#giaovien'){location.replace('../?ve='+encodeURIComponent('hsk'+CAP.slice(3)+'/'+location.hash));return}
const xoaBai=()=>{ST.draft={};ST.rec={};ST.days={};ST.log=[];ST.loi=null};
if(HS){if(ST.ma&&ST.ma!==HS.code)xoaBai();ST.ma=HS.code;ST.name=HS.name;save()}   // máy đổi người thì không dùng bài của bạn trước
const home0=home;
home=function(){
  if(HS){ST.name=HS.name}
  home0();
  const nm=document.getElementById('nm');if(!nm||!HS)return;
  nm.readOnly=true;
  nm.parentElement.insertAdjacentHTML('beforeend','<button class="btn sec" id="doima">Không phải em?</button>');
  document.getElementById('doima').onclick=()=>{ghiMay('solo:hs',null);xoaBai();ST.name='';ST.ma='';save();location.href='../'};
};
const open0=openQuiz;
openQuiz=function(b,day){if(HS)ST.name=HS.name;open0(b,day)};
addEventListener('online',gui);
if(DATA.length)route();// dữ liệu về trước khi script này nạp xong
gui();tai();
})();

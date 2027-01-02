// Trang mở đầu: học sinh gõ tên, chọn lớp → chỉ thấy mục HSK của lớp mình. Cô giáo mở …/?gv=1 để xem đủ mọi mục.
(function(){
const $=x=>document.getElementById(x),qs=new URLSearchParams(location.search);
const doc=(k,m)=>{try{return JSON.parse(localStorage.getItem(k))||m}catch(e){return m}};
const ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
if(qs.get('gv')==='1')ghi('hsk_gv',1);if(qs.get('gv')==='0')ghi('hsk_gv',0);
if(!SOLOI_URL||doc('hsk_gv',0))return;
const ve=/^hsk[1-6]\/(lo-trinh\/|thi\/|ngay\/|#[\w-]*)?$/.test(qs.get('ve')||'')?qs.get('ve'):'';   // bài em đang mở dở
const caps=h=>{const m=h&&/^HSK([1-6]{1,2})_/.exec(h.code);return m?m[1].split(''):[]};
const muc=[...document.querySelectorAll('details.cap')],wrap=document.querySelector('main');
const css=document.createElement('style');
css.textContent='#vao{background:#fff;border:2px solid var(--line);border-radius:18px;padding:22px;max-width:420px;margin:0 auto;display:grid;gap:12px}#vao label{font-weight:bold;display:grid;gap:4px}#vao label[hidden]{display:none}#vao input,#vao select,#vao button{font:inherit;font-size:18px;min-height:52px;border-radius:12px;border:2px solid var(--line);padding:8px 12px;background:#fff;color:var(--ink);width:100%}#vao button{background:var(--teal-d);border-color:var(--teal-d);color:#fff;cursor:pointer}#vao button:disabled{opacity:.6}#ve_loi{color:#b3261e;text-align:center;min-height:1.5em}#chao{text-align:center;margin:0 0 18px}#chao button{font:inherit;font-size:15px;border:0;background:none;text-decoration:underline;color:var(--mut);cursor:pointer;min-height:44px}';
document.head.appendChild(css);
const goi=async o=>(await fetch(SOLOI_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)})).json();

function mucCuaEm(hs){
  const c=caps(hs);
  muc.forEach(d=>{const cua=c.includes(d.id.slice(3));d.hidden=!cua&&d.id!=='khac';if(cua){d.open=true;d.querySelectorAll('details').forEach(x=>x.open=true)}});
  const p=document.createElement('div');p.id='chao';
  p.innerHTML='Chào <b></b>! <button type="button">Không phải em?</button>';
  p.querySelector('b').textContent=hs.name;p.title='Mã: '+hs.code;
  p.querySelector('button').onclick=()=>{ghi('solo:hs',null);location.replace('./')};
  wrap.insertBefore(p,muc[0]);
}
function vaoHoc(code,name){
  const hs={code:code,name:name};ghi('solo:hs',hs);
  if(ve){location.replace(ve);return}
  $('vao').remove();mucCuaEm(hs);
}

const cu=doc('solo:hs',null);
if(caps(cu).length){if(ve)location.replace(ve);else mucCuaEm(cu);return}

muc.forEach(d=>d.hidden=true);
const f=document.createElement('form');f.id='vao';f.noValidate=true;
f.innerHTML='<label>Lớp<select id="lop"><option value="">Đang tải danh sách lớp…</option></select></label><label id="o_chon" hidden>Tên của em<select id="chon"></select></label><label id="o_go">Tên của em<input id="ten" maxlength="40" autocomplete="off" placeholder="Ví dụ: Nam Phương"></label><button id="vb">Vào học</button><div id="ve_loi" role="alert"></div>';
wrap.insertBefore(f,muc[0]);
const loi=t=>$('ve_loi').textContent=t;

const veLop=ds=>{const s=$('lop');if(!s)return;const chon=s.value;s.innerHTML='<option value="">Chọn lớp của em</option>';
  ds.slice().sort((a,b)=>a.id.localeCompare(b.id,'vi',{numeric:true})).forEach(x=>s.add(new Option(x.ten,x.id)));s.value=chon};
if(doc('solo:lop',[]).length)veLop(doc('solo:lop',[]));
(async()=>{try{const r=await goi({action:'lop'});if(r.ok&&r.lop.length){ghi('solo:lop',r.lop);veLop(r.lop);return}}catch(e){}
  if(!doc('solo:lop',[]).length)loi('Chưa tải được danh sách lớp. Em kiểm tra mạng rồi tải lại trang.')})();

// có danh sách lớp thì chọn tên; máy chủ cũ (chưa triển khai lại) thì vẫn gõ tên
let chonTen=false;
$('lop').onchange=async()=>{
  const id=$('lop').value;loi('');chonTen=false;$('o_chon').hidden=true;$('o_go').hidden=false;
  if(!id)return;
  loi('Đang tải tên…');$('vb').disabled=true;
  try{const r=await goi({action:'ds',lop:id});
    if($('lop').value!==id)return;
    if(r.ok&&r.ds&&r.ds.length){const s=$('chon');s.innerHTML='<option value="">Chọn tên của em</option>';r.ds.forEach(x=>s.add(new Option(x.n,x.c)));
      chonTen=true;$('o_chon').hidden=false;$('o_go').hidden=true}
  }catch(e){}
  if($('lop').value===id){loi('');$('vb').disabled=false}
};
f.onsubmit=async e=>{
  e.preventDefault();
  if(chonTen){const s=$('chon');if(!s.value){loi('Em chọn tên. Không thấy tên mình thì báo cô nhé.');return}vaoHoc(s.value,s.options[s.selectedIndex].text);return}
  const name=$('ten').value.trim(),lop=$('lop').value,nut=$('vb');
  if(name.length<2){loi('Em gõ tên của em.');return}if(!lop){loi('Em chọn lớp.');return}
  loi('Đang vào…');nut.disabled=true;
  try{
    let may=doc('solo:may','');if(!may){may=Math.random().toString(36).slice(2,12);ghi('solo:may',may)}
    const r=await goi({action:'dk',name:name,lop:lop,may:may});
    if(r.ok){vaoHoc(r.code,r.name);return}
    loi({ten:'Tên chỉ gồm chữ cái, dài 2–40 ký tự.',day:'Lớp này đã đủ chỗ, em hỏi cô nhé.',trung:'Tên này đã có trong lớp. Trùng tên bạn khác thì em thêm họ vào; nếu là em thì báo cô nhé.'}[r.err]||'Chưa vào được, em thử lại sau.');
  }catch(e){loi('Không kết nối được. Em kiểm tra mạng rồi thử lại.')}
  nut.disabled=false;
};
})();

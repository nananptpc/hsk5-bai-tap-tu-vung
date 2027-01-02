/* Tô từ + tra từ: window.TD = {từ:[pinyin,loại,nghĩa,cấp]}. TRA.boc(chuỗi) → HTML bọc từ; bấm từ hoặc bôi đen để xem nghĩa. */
(function(){
const POS={n:'danh từ',v:'động từ',adj:'tính từ',adv:'phó từ',conj:'liên từ',prep:'giới từ',pron:'đại từ',mw:'lượng từ',m:'lượng từ',idiom:'thành ngữ',ph:'cụm từ',part:'trợ từ',num:'số từ',aux:'trợ động từ',int:'thán từ'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=document.createElement('style');
css.textContent='.w{cursor:pointer;border-radius:4px}.w:hover{background:rgba(128,128,128,.18)}.hl .w.kho{background:#fff1a8;color:#222}.hl .w.tn{background:#ffd6e7;color:#222}'
+'#tra{position:absolute;z-index:99;max-width:min(320px,92vw);background:#fff;color:#222;border:1px solid #ddd;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 14px;font-size:15px;line-height:1.5;display:none;text-align:left}'
+'#tra b{font-size:20px}#tra i{color:#777;font-style:normal;margin-left:6px}#tra .m{display:block}#tra .m+.m{border-top:1px solid #eee;margin-top:6px;padding-top:6px}';
document.head.appendChild(css);
const tip=document.createElement('div');tip.id='tra';
const cat=s=>{const D=window.TD||{},o=[];let i=0;while(i<s.length){let n=Math.min(8,s.length-i);while(n>1&&!D[s.substr(i,n)])n--;o.push(s.substr(i,n));i+=n}return o};
const lop=(w,k)=>{const e=(window.TD||{})[w];return !e?'':k&&k.has(w)?((e[1]==='idiom'||w.length===4)?' tn':' kho'):k?'':(e[1]==='idiom'||e[1]==='thành ngữ'||(w.length===4&&e[3]!==1&&e[3]!==2))?' tn':(e[3]===0||e[3]===6)&&w.length>1?' kho':''};
function hien(words,rect){
 const D=window.TD||{},a=words.filter(w=>D[w]);
 if(!a.length){tip.style.display='none';return}
 tip.innerHTML=a.map(w=>{const e=D[w];return '<span class="m"><b>'+esc(w)+'</b><i>'+esc(e[0])+(e[1]?' · '+esc(POS[e[1]]||e[1]):'')+'</i><br>'+esc(e[2])+'</span>'}).join('');
 if(!tip.parentNode)document.body.appendChild(tip);
 tip.style.display='block';
 tip.style.left=Math.max(6,Math.min(rect.left+scrollX,scrollX+document.documentElement.clientWidth-tip.offsetWidth-6))+'px';
 tip.style.top=(rect.bottom+scrollY+8)+'px';
}
let t;
const boiDen=()=>{const s=getSelection(),x=s?s.toString().replace(/[^\u4e00-\u9fff]/g,''):'';if(!x||x.length>20)return false;hien((window.TD||{})[x]?[x]:cat(x),s.getRangeAt(0).getBoundingClientRect());return true};
document.addEventListener('selectionchange',()=>{clearTimeout(t);t=setTimeout(boiDen,350)});
document.addEventListener('click',e=>{
 if(tip.contains(e.target))return;
 if(String(getSelection()))return;
 const w=e.target.closest('.w');
 if(w&&!w.closest('button,label'))hien([w.textContent],w.getBoundingClientRect());else tip.style.display='none';
});
window.TRA={boc:(s,k)=>{k=k&&new Set(k);return cat(String(s)).map(w=>(window.TD||{})[w]?'<span class="w'+lop(w,k)+'">'+esc(w)+'</span>':esc(w)).join('')},cat};
})();

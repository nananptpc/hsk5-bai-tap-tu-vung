// Thêm nút "Luyện tập tự do" vào trang chọn bài của từng cấp (../hskN/).
(()=>{
  const c=(location.pathname.match(/hsk(\d)\//)||[])[1],app=document.getElementById('app');if(!c||!app)return;
  const css=document.createElement('style');
  css.textContent='.modes{grid-template-columns:repeat(3,1fr)}@media(max-width:620px){.modes{grid-template-columns:1fr}}a.lt{display:block;background:#fff;border:2px solid var(--line);border-radius:14px;padding:12px 14px;color:inherit;text-decoration:none}a.lt:hover,a.lt:focus-visible{border-color:var(--teal);background:var(--teal-l)}a.lt b{display:block;font-size:19px}a.lt small{color:var(--mut);display:block;line-height:1.45}.modes:has(>:nth-child(4)){grid-template-columns:1fr 1fr}@media(max-width:620px){.modes:has(>:nth-child(4)){grid-template-columns:1fr}}.wrap>a.lt{margin:0 0 14px}';
  document.head.appendChild(css);
  const add=()=>{
    if(app.querySelector('a.lt'))return;
    const m=app.querySelector('.modes'),first=app.querySelector('.card');if(!m&&!first)return;
    const a=document.createElement('a');a.className='lt';a.href='../luyen-tap/?c='+c;
    a.innerHTML='<b>Luyện tập tự do</b><small>Tự chọn bài và số câu, làm bao nhiêu lần cũng được.</small>';
    if(m)return m.appendChild(a);
    // trang không có hai nút chế độ (HSK5): đặt trước tiêu đề đầu tiên của danh sách bài
    const h=app.querySelector('h2');if(h)h.before(a);
  };
  new MutationObserver(add).observe(app,{childList:true});add();
})();

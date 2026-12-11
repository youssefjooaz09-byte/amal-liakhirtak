/* بصائر — مشغّل قصص الأنبياء المسموعة.
   يعتمد على AmalAPI من core.js: Pages, app, $, $$, LS, AR, esc, toast, loadScript. */
(function(){
'use strict';
if(window.__qaBooted)return;

const STY='<style>'+
'#qa{position:fixed;inset-inline:0;bottom:var(--qab,8px);z-index:72;background:linear-gradient(90deg,#0e1a2b,#17304f);color:#F5F0E6;border-top:1px solid #c8a24a;box-shadow:0 -10px 30px rgba(0,0,0,.45);display:none}'+
'#qa.on{display:block}'+
'#qa .qin{display:flex;align-items:center;gap:10px;padding:8px 12px;max-width:1100px;margin:auto;flex-wrap:wrap}'+
'#qa .qmeta{min-width:120px;flex:1 1 150px;display:flex;flex-direction:column;line-height:1.35}'+
'#qa .qmeta b{font-size:.95rem}#qa .qmeta span{font-size:.74rem;opacity:.78}'+
'#qa .qbtn{background:#1b2f4d;color:#F5F0E6;border:1px solid #35507a;border-radius:12px;min-width:38px;height:38px;font-size:.95rem;cursor:pointer;font-family:inherit}'+
'#qa .qbtn:disabled{opacity:.4}'+
'#qa .qplay{background:#c8a24a;color:#12233a;border-color:#c8a24a;font-size:1.05rem}'+
'#qa .qprog{display:flex;align-items:center;gap:8px;flex:2 1 210px;font-size:.74rem}'+
'#qa .qprog input{flex:1;accent-color:#c8a24a;min-width:80px}'+
'#qa .qctl{display:flex;gap:6px;align-items:center}'+
'#qa select{background:#1b2f4d;color:#F5F0E6;border:1px solid #35507a;border-radius:10px;padding:6px;font-size:.8rem;font-family:inherit}'+
'.qa-main{display:inline-flex;align-items:center;gap:8px;background:#c8a24a;color:#12233a;border:0;border-radius:14px;padding:10px 16px;font-weight:700;cursor:pointer;font-family:inherit;font-size:.95rem}'+
'.qa-chip{display:inline-flex;align-items:center;gap:6px;background:#eef4ff;color:#12233a;border:1px solid #c8d6ea;border-radius:999px;padding:6px 12px;font-size:.8rem;cursor:pointer;margin:6px;font-family:inherit}'+
'.qa-box{background:linear-gradient(135deg,#0e1a2b,#1b3352);color:#F5F0E6;border-radius:16px;padding:14px;margin:12px 0}'+
'.qa-box h3{margin:0 0 4px;font-size:1.05rem}'+
'.qa-box .qsub{opacity:.78;font-size:.82rem;margin-bottom:10px}'+
'.qa-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.12)}'+
'.qa-row:first-of-type{border-top:0}'+
'.qa-row b{font-size:.95rem}.qa-row small{display:block;opacity:.75;font-size:.76rem;margin-top:2px}'+
'@media(max-width:560px){#qa .qhide{display:none}#qa .qmeta b{font-size:.88rem}}'+
'</style>';

function boot(API){
 if(window.__qaBooted)return; window.__qaBooted=1;
 const {Pages,app,$,LS,AR,esc,toast,loadScript}=API;
 document.head.insertAdjacentHTML('beforeend',STY);

 const fmt=s=>{s=Math.max(0,Math.floor(s||0));const m=Math.floor(s/60),x=s%60;return AR(m)+':'+AR(String(x).padStart(2,'0'))};
 const fmtLong=s=>{const m=Math.round(s/60);if(m<60)return m===1?'دقيقة واحدة':AR(m)+' دقايق';return AR(Math.floor(m/60))+' س '+AR(m%60)+' د'};
 const pl=n=>n===1?'جزء واحد':AR(n)+' أجزاء';

 let DATA=null;
 const data=async()=>{ if(DATA)return DATA; if(!window.QISAS_AUDIO){ try{ await loadScript('data/qisas-audio.js'); }catch(e){} } DATA=window.QISAS_AUDIO||{order:[],stories:{},bySec:{}}; return DATA; };
 const total=st=>st.parts.reduce((a,p)=>a+p.d,0);

 /* ---------- player ---------- */
 const au=new Audio(); au.preload='metadata';
 let cur={slug:null,i:0};
 const el=document.createElement('div');
 el.id='qa';
 el.innerHTML='<div class="qin">'+
  '<button class="qbtn qplay" id="qaPlay" aria-label="تشغيل">▶</button>'+
  '<div class="qmeta"><b id="qaT">—</b><span id="qaS">—</span></div>'+
  '<div class="qprog"><span id="qaCur">٠:٠٠</span><input id="qaSeek" type="range" min="0" max="1000" value="0" aria-label="موضع التشغيل"><span id="qaDur">٠:٠٠</span></div>'+
  '<div class="qctl">'+
   '<button class="qbtn qhide" id="qaBack" aria-label="عشر ثواني للخلف">−١٠</button>'+
   '<button class="qbtn" id="qaPrev" aria-label="الجزء السابق">⏮</button>'+
   '<button class="qbtn" id="qaNext" aria-label="الجزء التالي">⏭</button>'+
   '<button class="qbtn qhide" id="qaFwd" aria-label="عشر ثواني للأمام">+١٠</button>'+
   '<select id="qaRate" aria-label="سرعة القراءة"><option value="0.75">٠٫٧٥×</option><option value="1" selected>١×</option><option value="1.25">١٫٢٥×</option><option value="1.5">١٫٥×</option></select>'+
   '<button class="qbtn" id="qaDl" aria-label="تنزيل الجزء">⬇</button>'+
   '<button class="qbtn" id="qaX" aria-label="إغلاق المشغّل">✕</button>'+
  '</div></div>';
 document.body.appendChild(el);
 const P=s=>el.querySelector(s);

 /* يقع المشغّل فوق أي شريط ثابت في الأسفل (شريط التنقل أو مشغّل التلاوات) */
 const setBottom=()=>{
  let h=0;
  for(const n of document.body.children){
   if(n===el)continue;
   const cs=getComputedStyle(n);
   if(cs.position!=='fixed'||cs.display==='none')continue;
   const b=parseInt(cs.bottom,10);
   if(b===0||isNaN(b)) h=Math.max(h,n.offsetHeight||0);
  }
  document.documentElement.style.setProperty('--qab',(h+8)+'px');
  document.body.style.paddingBottom=el.classList.contains('on')?(h+el.offsetHeight+16)+'px':'';
 };
 setBottom(); addEventListener('resize',setBottom);

 const save=(done)=>{ if(!cur.slug)return; LS.set('qisas_pos',{s:cur.slug,i:cur.i,t:au.currentTime||0,at:Date.now(),done:!!done}); };
 const posOf=slug=>{const p=LS.get('qisas_pos',null);return p&&p.s===slug?p:null};

 const ui=()=>{
  if(!DATA||!cur.slug){el.classList.remove('on');setBottom();return}
  const st=DATA.stories[cur.slug]; if(!st)return;
  el.classList.add('on');
  P('#qaT').textContent=st.name;
  P('#qaS').textContent='الجزء '+AR(cur.i+1)+' من '+AR(st.parts.length)+' · '+fmt(st.parts[cur.i].d);
  P('#qaDur').textContent=fmt(st.parts[cur.i].d);
  P('#qaCur').textContent=fmt(au.currentTime||0);
  P('#qaPlay').textContent=au.paused?'▶':'❚❚';
  P('#qaPrev').disabled=cur.i<=0;
  P('#qaNext').disabled=cur.i>=st.parts.length-1;
  setBottom();
 };

 const playPart=async(slug,i,t)=>{
  if(!DATA)await data();
  const st=DATA.stories[slug]; if(!st||!st.parts[i])return;
  cur={slug,i};
  if(window.__amal&&window.__amal.au){try{window.__amal.au.pause()}catch(e){}}
  au.src=st.parts[i].f; au.playbackRate=+P('#qaRate').value||1;
  if(t>0)au.addEventListener('loadedmetadata',function f(){try{au.currentTime=t}catch(e){} au.removeEventListener('loadedmetadata',f)});
  ui();
  try{await au.play()}catch(e){toast('تعذّر تشغيل الملف الصوتي. جرّب تاني.')}
  save(false);
 };
 window.qaPlay=playPart;

 P('#qaPlay').onclick=()=>{ if(!cur.slug)return; au.paused?au.play().catch(()=>toast('تعذّر التشغيل')):au.pause(); };
 P('#qaX').onclick=()=>{ au.pause(); el.classList.remove('on'); setBottom(); };
 P('#qaPrev').onclick=()=>{ if(cur.slug&&cur.i>0)playPart(cur.slug,cur.i-1,0); };
 P('#qaNext').onclick=()=>{ const st=DATA&&DATA.stories[cur.slug]; if(st&&cur.i<st.parts.length-1)playPart(cur.slug,cur.i+1,0); };
 P('#qaBack').onclick=()=>{ au.currentTime=Math.max(0,au.currentTime-10); };
 P('#qaFwd').onclick=()=>{ au.currentTime=Math.min(au.duration||au.currentTime+10,au.currentTime+10); };
 P('#qaRate').onchange=e=>{ au.playbackRate=+e.target.value; };
 P('#qaDl').onclick=()=>{ const st=DATA&&DATA.stories[cur.slug]; if(!st)return; const a=document.createElement('a'); a.href=st.parts[cur.i].f; a.download=st.name.replace(/\s+/g,'-')+'-'+AR(cur.i+1)+'.mp3'; document.body.appendChild(a); a.click(); a.remove(); toast('بدأ تنزيل الجزء'); };
 P('#qaSeek').oninput=e=>{ const d=au.duration||0; if(d) au.currentTime=(+e.target.value/1000)*d; };
 au.addEventListener('timeupdate',()=>{ const d=au.duration||0; if(d)P('#qaSeek').value=Math.round(au.currentTime/d*1000); P('#qaCur').textContent=fmt(au.currentTime||0); if(Math.floor(au.currentTime)%5===0)save(false); });
 au.addEventListener('play',()=>{ if(cur.slug&&window.__amal&&window.__amal.au){try{window.__amal.au.pause()}catch(e){}} ui(); });
 au.addEventListener('pause',()=>{ save(false); ui(); });
 au.addEventListener('loadedmetadata',ui);
 au.addEventListener('ended',()=>{ const st=DATA&&DATA.stories[cur.slug]; if(st&&cur.i<st.parts.length-1){playPart(cur.slug,cur.i+1,0)} else {save(true); ui(); toast('خلصت الحكاية. تقبّل الله.')} });
 document.addEventListener('amal-play',()=>{ try{au.pause()}catch(e){} });

 /* ---------- decorate the qisas pages ---------- */
 const decorate=async(p)=>{
  await data();
  const i=p.get('i');
  if(i==null){
   const rows=DATA.order.map(slug=>{
    const st=DATA.stories[slug],pos=posOf(slug);
    return '<div class="qa-row"><div><b>'+esc(st.name)+'</b><small>'+pl(st.parts.length)+' · '+fmtLong(total(st))+(pos&&!pos.done?' · وقفت عند '+fmt(pos.t):'')+'</small></div><button class="qa-main" data-qp="'+slug+'">🎧 اسمع</button></div>';
   }).join('');
   if(rows){const box='<div class="qa-box"><h3>🎧 قصص الأنبياء بصوت راوي</h3><div class="qsub">حكايات محكية بالمصري، مبنية على نص الكتاب اللي تحت.</div>'+rows+'</div>';const anchor=app.querySelector('.notice');if(anchor)anchor.insertAdjacentHTML('afterend',box);else app.insertAdjacentHTML('afterbegin',box)}
  }else{
   const slug=DATA.bySec[+i]; if(!slug)return;
   const st=DATA.stories[slug],pos=posOf(slug);
   const chip=(pos&&!pos.done)?'<button class="qa-chip" data-qp="'+slug+'" data-qi="'+pos.i+'" data-qt="'+Math.floor(pos.t)+'">↩ كمّل من '+fmt(pos.t)+'</button>':'';
   app.insertAdjacentHTML('beforeend','<div class="qa-box"><h3>🎧 اسمع الحكاية</h3><div class="qsub">'+esc(st.name)+' · '+pl(st.parts.length)+' · '+fmtLong(total(st))+'</div><button class="qa-main" data-qp="'+slug+'">▶ اسمع من الأول</button>'+chip+'</div>');
  }
 };

 const P0=Pages.qisas;
 Pages.qisas=async(p)=>{ await P0(p); try{ await decorate(p); }catch(e){ console.warn('qa decorate',e); } };

 app.addEventListener('click',e=>{const b=e.target.closest('[data-qp]');if(!b)return;e.preventDefault();playPart(b.dataset.qp,+(b.dataset.qi||0),+(b.dataset.qt||0))});

 /* الصفحة الحالية اترسمت قبل ما السكريبت يتحمّل، فنزيّنها مرة واحدة دلوقتي */
 if(document.body.dataset.page==='qisas'){ decorate(new URLSearchParams(location.search)).catch(()=>{}); }
}
if(window.AmalAPI) boot(window.AmalAPI); else document.addEventListener('amal-api',()=>boot(window.AmalAPI));
})();

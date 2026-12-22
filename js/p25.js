/* Redesign preview: dark green + gold look. Nav on all pages, new hero with prayer-times card on home. */
window.AmalExtra25=function(API){
const {Pages,app,esc,AR,LS}=API;
const m=document.getElementById('menu');
if(m){const L=[['index.html','الرئيسية','home'],['about.html','من نحن','about'],['allsections.html','جميع الأقسام','allsections'],['videos.html','الصوتيات','videos'],['images.html','الصور','images'],['activities.html','الأنشطة','activities'],['zad.html','شهر رمضان المبارك','zad'],['contact.html','تواصل معنا','contact']];
 const cur=(location.pathname.split('/').pop()||'index.html');
 m.innerHTML=L.map(l=>`<a href="${l[0]}" class="${l[0]===cur?'on':''}">${l[1]}</a>`).join('')+`<a href="quran.html" class="cta">ابدأ القراءة</a>`}
if(!Pages||!Pages.home)return;
const PN=[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
const f12=s=>{const x=/(\d{1,2}):(\d{2})/.exec(s||'');if(!x)return s;let h=+x[1];const sf=h>=12?'م':'ص';h=h%12||12;return AR(h+':'+x[2])+' '+sf};
const _h=Pages.home;
Pages.home=async function(...a){const r=await _h.apply(this,a);try{
 const old=app.querySelector('.herob');if(!old)return r;
 const sec=document.createElement('section');sec.className='rhero';
 sec.innerHTML=`<div class="orn"></div><div class="halo"></div><div class="in"><div class="tx"><span class="pill"><i></i>MAAB · منصة إسلامية مجانية</span><div class="ar">مَآب</div><div class="ar2">نورٌ يهدي القلوب</div><p class="sub">القرآن الكريم والتفسير والأحاديث والأذكار والتلاوات في مكان واحد، بمصادر موثقة.</p><div class="acts"><a class="p" href="quran.html">ابدأ القراءة</a><a class="s" href="allsections.html">استكشف الأقسام</a></div></div><div class="vis"><svg class="cres" viewBox="0 0 420 420" aria-hidden="true"><defs>
<linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E7BD"/><stop offset=".3" stop-color="#E0C68A"/><stop offset=".62" stop-color="#BF9B58"/><stop offset="1" stop-color="#7C5F2B"/></linearGradient>
<linearGradient id="cg2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="hl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F3E3B8" stop-opacity=".9"/><stop offset="1" stop-color="#F3E3B8" stop-opacity="0"/></radialGradient>
<mask id="cm"><rect width="420" height="420" fill="#000"/><circle cx="195" cy="215" r="165" fill="#fff"/><circle cx="262" cy="185" r="140" fill="#000"/></mask>
<path id="ct" d="M138.7 109.0 L133.0 112.2 L127.5 115.8 L122.3 119.5 L117.2 123.6 L112.4 128.0 L107.8 132.5 L103.5 137.4 L99.4 142.4 L95.6 147.7 L92.1 153.2 L88.9 158.8 L86.1 164.7 L83.5 170.6 L81.3 176.7 L79.4 182.9 L77.8 189.2 L76.6 195.6 L75.7 202.0 L75.2 208.5 L75.0 215.0 L75.2 221.5 L75.7 228.0 L76.6 234.4 L77.8 240.8 L79.4 247.1 L81.3 253.3 L83.5 259.4 L86.1 265.3 L88.9 271.2 L92.1 276.8 L95.6 282.3 L99.4 287.6 L103.5 292.6 L107.8 297.5 L112.4 302.0 L117.2 306.4 L122.3 310.5 L127.5 314.2 L133.0 317.8 L138.7 321.0"/><radialGradient id="in" cx=".7" cy=".45" r=".6"><stop offset=".6" stop-color="#5a4219" stop-opacity="0"/><stop offset="1" stop-color="#5a4219" stop-opacity=".45"/></radialGradient></defs>
<ellipse cx="215" cy="215" rx="205" ry="70" fill="none" stroke="#C5A66A" stroke-opacity=".45" transform="rotate(-24 215 215)"/>
<ellipse cx="215" cy="215" rx="185" ry="52" fill="none" stroke="#DDC99D" stroke-opacity=".5" transform="rotate(-24 215 215)"/>
<g mask="url(#cm)"><rect width="420" height="420" fill="url(#cg)"/><rect width="420" height="420" fill="url(#cg2)" opacity=".7"/></g>
<path d="M120 80A165 165 0 0 0 80 300" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" transform="translate(-2 4)"/>
<g mask="url(#cm)"><rect width="420" height="420" fill="url(#in)"/></g><text transform="translate(98 215) rotate(-90)" font-family="Amiri,serif" font-size="22" fill="#5E4520" fill-opacity=".8" stroke="#FFF3D0" stroke-opacity=".3" stroke-width=".4" text-anchor="middle">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</text>
<g class="spk" fill="#fff"><path d="M258 212l5 16 16 5-16 5-5 16-5-16-16-5 16-5z"/><circle cx="258" cy="232" r="3"/></g></svg></div></div><div class="scr"><span>SCROLL</span><i></i></div>`;
 old.replaceWith(sec);const strip=document.createElement('section');strip.className='ptc';strip.id='ptc';strip.innerHTML='<div class="err">جارٍ تحميل مواقيت الصلاة…</div>';sec.insertAdjacentElement('afterend',strip);
 const loc={n:'بني سويف',lat:29.0661,lon:31.0994};
 const d=new Date(),ds=`${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;
 const res=await fetch(`https://api.aladhan.com/v1/timings/${ds}?latitude=${loc.lat}&longitude=${loc.lon}&method=5`);
 if(!res.ok)throw new Error('http '+res.status);
 const j=await res.json(),T=j.data.timings,H=j.data.date.hijri;
 const tz=j.data.meta.timezone;
 const mins=s=>{const x=/(\d{1,2}):(\d{2})/.exec(s);return +x[1]*60+ +x[2]};
 const nowP=new Date(new Date().toLocaleString('en-US',{timeZone:tz}));const nm=nowP.getHours()*60+nowP.getMinutes();
 let ni=PN.findIndex(p=>mins(T[p[0]])>nm);let tomorrow=false;if(ni<0){ni=0;tomorrow=true}
 let diff=mins(T[PN[ni][0]])-nm;if(diff<0)diff+=1440;
 const hh=Math.floor(diff/60),mm=diff%60;
 const left=(hh?(hh==1?'ساعة':hh==2?'ساعتان':AR(hh)+' ساعات')+' و':'')+AR(mm)+' دقيقة';
 document.getElementById('ptc').innerHTML=`<div class="nxb"><small>الصلاة القادمة · ${esc(loc.n)}، مصر</small><b>${PN[ni][1]}</b><span>${f12(T[PN[ni][0]])}${tomorrow?' غدًا':''} · بعد ${left}</span><em>${AR(H.day)} ${esc(H.month.ar)} ${AR(H.year)}هـ</em></div><div class="ptb">${PN.map((p,i)=>`<div class="${i===ni?'on':''}"><small>${p[1]}</small><b>${f12(T[p[0]])}</b></div>`).join('')}</div><div class="ptl"><span>الشروق ${f12(T.Sunrise)}</span><a href="salah.html">مدن وطرق حساب أخرى ›</a></div>`;
}catch(e){console.error(e);const c=document.getElementById('ptc');if(c)c.innerHTML='<div class="err">تعذر جلب مواقيت الصلاة الآن (يلزم اتصال بالإنترنت). <a href="salah.html">افتح صفحة المواقيت</a></div>'}return r};

const _h2=Pages.home;
Pages.home=async function(...a){const r=await _h2.apply(this,a);try{
 const dash=app.querySelector('.dash');if(!dash||dash.dataset.tidy)return r;dash.dataset.tidy=1;
 const main=dash.querySelector('.mainc'),side=dash.querySelector('.side');
 const q=s=>main.querySelector(s);
 const secs=q('#sections'),daily=q('#dly22'),all=q('.cs-all');
 const wrap=document.createElement('div');wrap.className='tidy';
 // 1 sections grid
 const grid=document.createElement('div');grid.className='sgrid';
 const panel=document.createElement('div');panel.className='spanel';panel.hidden=true;
 [...secs.children].forEach((d,i)=>{const sm=d.querySelector('summary');if(!sm)return;
  const b=document.createElement('button');b.type='button';b.className='scard';
  const q1=(e,sel,prop)=>{const x=e.querySelector(sel);return x?(prop?x.textContent:x.innerHTML):''};
  b.innerHTML='<span class="si">'+q1(sm,'.cs-h')+'</span><b>'+q1(sm,'.cs-t b',1)+'</b><small>'+q1(sm,'.cs-t small',1)+'</small><em>'+q1(sm,'.cs-n',1)+'</em>';
  b.onclick=()=>{const on=b.classList.contains('on');grid.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));if(on){panel.hidden=true;return}
   b.classList.add('on');panel.innerHTML='<div class="spt">'+b.querySelector('b').textContent+'</div><div class="sbody">'+d.querySelector('.cs-b').innerHTML+'</div>';panel.hidden=false;panel.scrollIntoView({behavior:'smooth',block:'nearest'})};
  grid.appendChild(b)});
 const h1=document.createElement('h2');h1.className='th';h1.textContent='الأقسام';
 const s1=document.createElement('section');s1.className='tsec';s1.append(h1,grid,panel);if(all){all.className+=' tall';s1.appendChild(all)}
 // 2 daily
 const s2=document.createElement('section');s2.className='tsec';const h2=document.createElement('h2');h2.className='th';h2.textContent='اليوم';s2.appendChild(h2);if(daily)s2.appendChild(daily);
 // 3 more
 const more=document.createElement('details');more.className='tmore';more.innerHTML='<summary><span>المزيد</span><small>أدوات، مقتطفات، تذكير الصلاة، المفضلة</small></summary>';
 const mb=document.createElement('div');mb.className='mbody';
 [...main.children].forEach(c=>{if(c===secs||c===daily||c===all||c.tagName==='STYLE')return;mb.appendChild(c)});
 [...side.children].forEach(c=>mb.appendChild(c));
 more.appendChild(mb);
 wrap.append(s1,s2,more);
 const st=[...main.children].filter(c=>c.tagName==='STYLE');
 dash.replaceWith(wrap);st.forEach(x=>wrap.appendChild(x));
 const z=app.querySelector('.zhome');if(z)mb.prepend(z);
}catch(e){console.error(e)}return r};

/* Ramadan page (replaces the old zad page). Countdown is real; content gate reads RAMADAN_CFG. */
const RC=window.RAMADAN_CFG||{};
const rcss=`<style id="rzcss">
.rz{background:linear-gradient(180deg,#101B32 0,#172744 60%,#101B32 100%);color:#F1E8D6;border:1px solid #263D60;border-radius:26px;overflow:hidden;position:relative;text-align:center;padding:56px 20px 0}
.rz .st{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1.4px 1.4px at 8% 18%,#F1E8D6aa 50%,transparent 52%),radial-gradient(1.2px 1.2px at 22% 8%,#F1E8D688 50%,transparent 52%),radial-gradient(1.6px 1.6px at 34% 30%,#D8C18Fbb 50%,transparent 52%),radial-gradient(1.2px 1.2px at 58% 12%,#F1E8D699 50%,transparent 52%),radial-gradient(1.5px 1.5px at 74% 26%,#D8C18Faa 50%,transparent 52%),radial-gradient(1.2px 1.2px at 90% 14%,#F1E8D6aa 50%,transparent 52%),radial-gradient(1.2px 1.2px at 94% 44%,#F1E8D677 50%,transparent 52%),radial-gradient(1.3px 1.3px at 5% 52%,#F1E8D677 50%,transparent 52%),radial-gradient(1.2px 1.2px at 46% 6%,#F1E8D688 50%,transparent 52%)}
.rz .glow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(60% 50% at 50% 14%,rgba(197,166,106,.20),transparent 70%)}
.rz>*{position:relative}
.rz .cr{width:150px;height:150px;margin:0 auto 6px;display:block}
.rz h1{font:700 2.6rem Amiri,serif;color:#D8C18F;margin:6px 0 8px}
.rz .sub{font:400 1.25rem Amiri,serif;color:#AAB5C5;margin:0 auto 18px}
.rz .orn{display:flex;align-items:center;gap:12px;max-width:300px;margin:0 auto 22px;color:#C5A66A}
.rz .orn:before,.rz .orn:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,#C5A66A,transparent)}
.rz .wel{font:400 1.45rem/2.2 Amiri,serif;max-width:680px;margin:0 auto 30px}
.rz .cd{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;max-width:620px;margin:0 auto 14px;direction:rtl}
.rz .cd div{background:#172744;border:1px solid #C5A66A;border-radius:16px;padding:20px 6px}
.rz .cd b{display:block;font:700 2.6rem/1.2 Amiri,serif;color:#F1E8D6;font-variant-numeric:tabular-nums}
.rz .cd span{display:block;font:500 .95rem Tajawal,sans-serif;color:#AAB5C5;margin-top:4px}
.rz .done{font:700 2rem Amiri,serif;color:#D8C18F;margin:10px 0 14px}
.rz .est{font-size:.85rem;color:#AAB5C5;max-width:520px;margin:0 auto 26px;line-height:1.8}
.rz .clo{font:400 1.3rem/2.1 Amiri,serif;color:#D8C18F;max-width:640px;margin:0 auto 12px}
.rz .soon{display:inline-block;margin:6px 0 26px;padding:8px 26px;border:1px solid #C5A66A;border-radius:30px;color:#D8C18F;font:600 1.05rem Tajawal,sans-serif}
.rz .mq{display:block;width:100%;height:auto;margin-top:6px}
.rz .hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;max-width:820px;margin:10px auto 30px;text-align:right}
.rz .hub a{display:block;padding:18px;border:1px solid #263D60;border-radius:14px;background:#172744;color:#F1E8D6;text-decoration:none}
.rz .hub a:hover{border-color:#C5A66A}
.rz .hub b{display:block;color:#D8C18F;font:600 1.1rem Alexandria,Tajawal,sans-serif;margin-bottom:4px}
.rz .hub small{color:#AAB5C5}
@media(max-width:560px){.rz{padding-top:38px;border-radius:20px}.rz h1{font-size:2rem}.rz .wel{font-size:1.2rem}.rz .cd{gap:8px}.rz .cd div{padding:14px 2px;border-radius:12px}.rz .cd b{font-size:1.7rem}.rz .cd span{font-size:.78rem}.rz .cr{width:110px;height:110px}}
</style>`;
const HUB=[['quran.html','القرآن الكريم','المصحف والتفسير والتلاوات'],['khatm.html','خطة الختم','رحلة ختم القرآن'],['wird.html','ورد يومي','وردك اليومي'],['azkar.html','الأذكار','أذكار الصباح والمساء وغيرها'],['duas.html','الأدعية','أدعية مأثورة'],['salah.html','مواقيت الصلاة','المواقيت واتجاه القبلة'],['tasmee.html','تسميع الحفظ','راجع حفظك']];
Pages.zad=async()=>{
 if(!document.getElementById('rzcss'))document.head.insertAdjacentHTML('beforeend',rcss);
 const mosque=`<svg class="mq" viewBox="0 0 800 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="m1"/><stop offset="1" class="m2"/></linearGradient></defs><g fill="url(#mg)" stroke="#C5A66A" stroke-width="1.3"><path d="M300 150V96c0-44 45-70 100-70s100 26 100 70v54z"/><path d="M398 26v-14" /><path d="M120 150V50l12-22 12 22v100z"/><path d="M656 150V50l12-22 12 22v100z"/><path d="M200 150v-52c0-20 20-30 40-30s40 10 40 30v52z"/><path d="M520 150v-52c0-20 20-30 40-30s40 10 40 30v52z"/><path d="M0 150v-30h110v30zM690 150v-30h110v30z"/></g><g fill="#C5A66A"><circle cx="398" cy="9" r="3.5"/><circle cx="132" cy="24" r="3"/><circle cx="668" cy="24" r="3"/></g></svg>`;
 const crs=`<svg class="cr" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="c1"/><stop offset=".35" class="c2"/><stop offset="1" class="c3"/></linearGradient></defs><path d="M78 12A50 50 0 1 0 78 108A40 40 0 1 1 78 12Z" fill="url(#rg)"/><path class="sp" d="M92 34l3 7 7.5 1-5.5 5.4 1.4 7.6-6.4-3.7-6.4 3.7 1.4-7.6-5.5-5.4 7.5-1z"/></svg>`;
 const hub=RC.contentEnabled===true?`<div class="hub">${HUB.map(h=>`<a href="${h[0]}"><b>${h[1]}</b><small>${h[2]}</small></a>`).join('')}</div>`:'';
 app.innerHTML=API.crumbs([['شهر رمضان المبارك']])+`<div class="rz"><div class="st"></div><div class="glow"></div>${crs}<h1>شهر رمضان المبارك</h1><div class="sub">شهر الرحمة والمغفرة والعتق من النيران</div><div class="orn">✦</div>
 <p class="wel">نستعد لاستقبال شهر تتجدد فيه القلوب، وتُفتح فيه أبواب الرحمة، وتسمو فيه الأرواح بالقرب من الله.</p>
 <div id="rzc"></div><div class="est">موعد بداية رمضان تقديري، ويخضع لرؤية الهلال والإعلان الرسمي.</div>
 ${hub}<p class="clo">اللهم بلّغنا رمضان، وأعنّا فيه على الصيام والقيام وتلاوة القرآن.</p><div class="soon">قريبًا بإذن الله</div>${mosque}</div>`;
 const box=document.getElementById('rzc');const t0=Date.parse(RC.start);
 if(isNaN(t0)){box.innerHTML='';return}
 const tick=()=>{if(!document.body.contains(box)){clearInterval(iv);return}
  let d=Math.max(0,Math.floor((t0-Date.now())/1000));
  if(d===0){box.innerHTML='<div class="done">رمضان مبارك، تقبل الله منا ومنكم</div>';clearInterval(iv);return}
  const v=[Math.floor(d/86400),Math.floor(d%86400/3600),Math.floor(d%3600/60),d%60],n=['يوم','ساعة','دقيقة','ثانية'];
  if(!box.firstChild||!box.querySelector('.cd'))box.innerHTML='<div class="cd">'+n.map(x=>`<div><b>0</b><span>${x}</span></div>`).join('')+'</div>';
  box.querySelectorAll('b').forEach((b,i)=>b.textContent=AR(String(v[i]).padStart(i?2:1,'0')))};
 const iv=setInterval(tick,1000);tick();
};
};

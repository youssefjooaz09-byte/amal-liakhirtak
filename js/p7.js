window.AmalExtra7=function(API){
const {Pages,app,$,$$,LS,AR,esc,norm,loadScript,needQ,toast,crumbs}=API;
const FONTS=[['Amiri', '1. خط النسخ (أميري)'], ['Aref Ruqaa', '2. خط الرقعة (عارف رقعة)'], ['Katibeh', '3. خط الثلث، تقريبي: نسخ بملامح ثلث (كاتبة)'], ['Lemonada', '4. الخط الديواني، تقريبي: نسخ بتأثير ديواني (ليمونادا)'], ['Reem Kufi', '6. الخط الكوفي (ريم كوفي)'], ['Noto Nastaliq Urdu', '7. الخط الفارسي النستعليق (نوتو نستعليق)'], ['Noto Kufi Arabic', '12. الكوفي الهندسي، كوفي مبسّط (نوتو كوفي)'], ['Rakkas', '31. الرقعة الحديث (رقّاص)'], ['El Messiri', '36. النسخ الحديث (المسيري)'], ['Gulzar', '38. النستعليق الحديث (گلزار)'], ['Beiruti', '44. الخط الهندسي (بيروتي)'], ['Amiri Quran', 'أميري قرآن'], ['Noto Naskh Arabic', 'نوتو نسخ'], ['Scheherazade New', 'شهرزاد'], ['Lateef', 'لطيف'], ['Cairo', 'القاهرة'], ['Tajawal', 'تجوال'], ['Markazi Text', 'مركزي'], ['Harmattan', 'هرمتان'], ['Changa', 'تشانجا'], ['Almarai', 'المرعي'], ['Alexandria', 'الإسكندرية'], ['Baloo Bhaijaan 2', 'بالو بهايجان'], ['Lalezar', 'لالزار (عريض)'], ['Mada', 'مدى'], ['Mirza', 'ميرزا'], ['Vibes', 'فايبز (زخرفي)'], ['Jomhuria', 'جمهورية'], ['Readex Pro', 'ريدكس'], ['IBM Plex Sans Arabic', 'آي بي إم بلكس'], ['Noto Sans Arabic', 'نوتو سانس'], ['Kufam', 'كوفام'], ['Marhey', 'مرحى'], ['Blaka', 'بلاكا'], ['Rubik', 'روبيك'], ['Zain', 'زين'], ['Vazirmatn', 'وزيرمتن'], ['Ruwudu', 'روودو'], ['Playpen Sans Arabic', 'بلاي بن'], ['Fustat', 'فسطاط']];
const FREQ=11;
const BASEF=['Amiri','Amiri Quran','Noto Naskh Arabic','Scheherazade New','Lateef','Reem Kufi','Aref Ruqaa','El Messiri','Cairo','Tajawal','Markazi Text'];
const loadFont=async(f,w)=>{w=w||400;try{const key=f+'@'+w;if((w!==400||!BASEF.includes(f))&&!document.querySelector('link[data-gf="'+key+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.gf=key;const ws=(typeof FW!=='undefined')?FW[f]:null;l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+((ws&&ws.length>1&&ws.includes(w))?':wght@'+w:'')+'&display=swap';document.head.appendChild(l);await new Promise(r=>{l.onload=r;l.onerror=r;setTimeout(r,4000)})}await document.fonts.load(`${w} 40px "${f}"`,'ابجد')}catch(e){}};
const cover=(x,im,w,h)=>{const iw=im.videoWidth||im.naturalWidth||im.width,ih=im.videoHeight||im.naturalHeight||im.height;if(!iw)return;const s=Math.max(w/iw,h/ih),dw=iw*s,dh=ih*s;x.drawImage(im,(w-dw)/2,(h-dh)/2,dw,dh)};
const wrap=(x,t,mw)=>{const ws=t.split(/\s+/),L=[];let c='';for(const w of ws){const k=c?c+' '+w:w;if(x.measureText(k).width>mw&&c){L.push(c);c=w}else c=k}if(c)L.push(c);return L};
const loadImg=u=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>rej(new Error('تعذر تحميل الصورة'));i.src=u});
const TXC=q=>`<label>موضع النص: أعلى ↔ أسفل</label><input type="range" id="${q}oy" min="-45" max="45" value="0" style="width:100%"><label>موضع النص: يسار ↔ يمين</label><input type="range" id="${q}ox" min="-40" max="40" value="0" style="width:100%"><label>عرض النص</label><input type="range" id="${q}wd" min="40" max="100" value="100" style="width:100%"><label>تباعد الأسطر</label><input type="range" id="${q}lh" min="12" max="26" value="18" style="width:100%"><div class="toolbar"><button class="btn sm" id="${q}rs" type="button">إعادة ضبط النص</button><span class="muted">يمكنك أيضًا سحب النص بإصبعك أو الماوس على الصورة.</span></div>`;
const txo=q=>({oy:+$('#'+q+'oy').value/100,ox:+$('#'+q+'ox').value/100,width:+$('#'+q+'wd').value/100,lh:+$('#'+q+'lh').value/10});
const txWire=(q,cv,redraw)=>{const g=i=>$('#'+q+i);let d=null;
 const pf=()=>q==='v'&&$('#vdt')&&$('#vdt').value==='l'?['ly','lx']:['oy','ox'];
 g('rs').onclick=()=>{g('oy').value=0;g('ox').value=0;g('wd').value=100;g('lh').value=18;g('sc').value=100;redraw()};
 cv.style.touchAction='none';cv.style.cursor='grab';
 cv.onpointerdown=e=>{const k=pf();d={k,x:e.clientX,y:e.clientY,oy:+g(k[0]).value,ox:+g(k[1]).value};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!d)return;const r=cv.getBoundingClientRect();g(d.k[0]).value=Math.max(-45,Math.min(45,d.oy+(e.clientY-d.y)/r.height*100));g(d.k[1]).value=Math.max(-45,Math.min(45,d.ox+(e.clientX-d.x)/r.width*100));redraw()};
 cv.onpointerup=cv.onpointercancel=()=>{d=null}};
/* draw text block centered, auto-fit under a max size */
function drawBlock(x,w,h,text,o){const fam=`"${o.font}", "Amiri", serif`,pad=Math.min(w,h)*.1,mw=(w-pad*2)*(o.width||1),mh=h-pad*2.8,LH=o.lh||1.8,fwt=o.weight||400;let fs=Math.round(Math.min(w,h)*.075*(o.scale||1)),L;
 for(;fs>=18;fs-=2){x.font=`${fwt} ${fs}px ${fam}`;if('wordSpacing' in x)x.wordSpacing=((o.ws||0)*fs)+'px';L=wrap(x,text,mw);if(L.length*fs*LH<=mh)break}
 if(fs<18)return false;const lh=fs*LH,y0=(h-L.length*lh)/2+lh*.72+(o.oy||0)*h;x.direction='rtl';x.textAlign=o.align||'center';const bl=(w-mw)/2+(o.ox||0)*w,ax=o.align==='right'?bl+mw:o.align==='left'?bl:bl+mw/2;
 const top=y0-lh*.72,hh=L.length*lh,rgb=hx=>{const n=parseInt(hx.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255].join(',')};
 x.save();x.globalAlpha=x.globalAlpha*(o.op==null?1:o.op);
 if(o.ang){x.translate(ax,top+hh/2);x.rotate(o.ang);x.translate(-ax,-(top+hh/2))}
 if(o.box&&o.box.a>0){let mx=0;L.forEach(l=>{mx=Math.max(mx,x.measureText(l).width)});const bp=o.box.pad*fs*2,bw=mx+2*bp,bx=o.align==='right'?ax-mx-bp:o.align==='left'?ax-bp:ax-mx/2-bp,by=top-bp*.4,bh=hh+bp*.8,r=Math.min(o.box.r*fs*1.5,bh/2,bw/2);x.fillStyle=`rgba(${rgb(o.box.c)},${o.box.a})`;x.beginPath();x.moveTo(bx+r,by);x.arcTo(bx+bw,by,bx+bw,by+bh,r);x.arcTo(bx+bw,by+bh,bx,by+bh,r);x.arcTo(bx,by+bh,bx,by,r);x.arcTo(bx,by,bx+bw,by,r);x.closePath();x.fill()}
 let fill=o.color;if(o.color2){const g=x.createLinearGradient(0,top,0,top+hh);g.addColorStop(0,o.color);g.addColorStop(1,o.color2);fill=g}
 const sb=o.shadow?(o.shb==null?.25:o.shb)*fs:0,sc=o.shc?`rgba(${rgb(o.shc)},.8)`:'rgba(0,0,0,.65)';
 const sh=()=>{x.shadowColor=sc;x.shadowBlur=sb;x.shadowOffsetX=(o.shx||0)*fs;x.shadowOffsetY=(o.shy||0)*fs};
 if(o.stroke&&o.stroke.w>0){x.lineJoin='round';x.lineWidth=o.stroke.w*fs;x.strokeStyle=o.stroke.c;sh();L.forEach((l,i)=>x.strokeText(l,ax,y0+i*lh));x.shadowBlur=0;x.shadowOffsetX=0;x.shadowOffsetY=0;x.fillStyle=fill}
 else{x.fillStyle=fill;sh()}
 L.forEach((l,i)=>x.fillText(l,ax,y0+i*lh));x.restore();return true}
window.AmalDraw={cover,wrap,drawBlock,loadFont,loadImg,FONTS};
/* ---------------- Mosque gallery ---------------- */
Pages.images=async()=>{const M=await loadScript('data/mosques.js','MOSQUES');let f='all';
 app.innerHTML=crumbs([['معرض الصور']])+`<h2 class="sec">معرض صور المساجد</h2><div class="notice">صور حقيقية من ويكيميديا كومنز بتراخيص حرة (CC BY أو CC BY-SA أو ما شابهها). تُحمَّل مباشرة من كومنز ويظهر تحت كل صورة اسم المصور والترخيص ورابط الملف الأصلي. العناوين هي أسماء الملفات في كومنز كما هي. اخترنا صورًا للمباني دون وجوه بارزة، لكن بعض صور الحرمين فيها مصلّون من بعيد وهذا لا يمكن تفاديه. الصور تتطلب إنترنت. يمكنك استخدام أي صورة خلفية في <a href="wallpapers.html">مركز الخلفيات</a>.</div>
 <div class="toolbar" id="gf"><button class="btn sm gold" data-f="all">الكل</button><button class="btn sm" data-f="holy">الحرمان الشريفان</button><button class="btn sm" data-f="other">مساجد حول العالم</button></div><div class="grid" id="gl"></div><div id="lb" style="display:none;position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.92);align-items:center;justify-content:center;flex-direction:column;padding:12px"></div>`;
 const draw=()=>{const L=M.map((o,i)=>[o,i]).filter(([o])=>f==='all'||(f==='holy'?o.holy:!o.holy));$('#gl').innerHTML=L.map(([o,i])=>`<figure class="card" style="margin:0"><img src="${esc(o.src)}" alt="${esc(o.t)}" loading="lazy" data-i="${i}" style="width:100%;border-radius:10px;aspect-ratio:4/3;object-fit:cover;cursor:zoom-in"><figcaption><b style="font-size:.9rem;direction:ltr;display:block;text-align:left">${esc(o.t)}</b>${o.holy?`<span class="tag">${o.holy==='Kaaba'?'الكعبة المشرفة':'المسجد النبوي'}</span>`:''}<div class="muted" style="font-size:.8rem">تصوير: ${esc(o.by.slice(0,80))} · <a href="${esc(o.licurl||o.page)}" target="_blank" rel="noopener">${esc(o.lic)}</a> · <a href="${esc(o.page)}" target="_blank" rel="noopener">الملف على كومنز</a></div><a class="btn sm" href="wallpapers.html?bg=${i}">اجعلها خلفية</a></figcaption></figure>`).join('')};draw();
 $('#gf').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;f=b.dataset.f;$$('#gf .btn').forEach(x=>x.classList.toggle('gold',x===b));draw()};
 $('#gl').onclick=e=>{const im=e.target.closest('img[data-i]');if(!im)return;const o=M[+im.dataset.i],lb=$('#lb');lb.style.display='flex';lb.innerHTML=`<img src="${esc(o.src)}" style="max-width:100%;max-height:78vh;border-radius:8px"><div style="color:#eee;margin-top:8px;text-align:center;font-size:.9rem">${esc(o.t)}<br>تصوير: ${esc(o.by.slice(0,80))} · ${esc(o.lic)} · <a style="color:#DDC99D" href="${esc(o.page)}" target="_blank" rel="noopener">الملف على كومنز</a></div><button class="btn gold" id="lbx">إغلاق</button>`;$('#lbx').onclick=()=>{lb.style.display='none'}}};
/* ---------------- Wallpaper creator ---------------- */
const DES=[['كحلي ونجمة',['#0e1a2b','#0e1a2b'],'#C5A66A','star'],['بنفسجي وأقواس',['#0e1a2b','#0e1a2b'],'#DDC99D','arch'],['دوائر ذهبية',['#0e1a2b','#0e1a2b'],'#d8b65c','circ'],['غروب',['#0e1a2b','#a0602a'],'#f0d38a','dots'],['ورق فاتح',['#f7f0de','#eadfc0'],'#8a6d1f','star'],['كحلي هادئ',['#0e1a2b','#0e1a2b'],'#C5A66A','none']];
function pat(x,w,h,g,p){x.save();x.strokeStyle=g;x.fillStyle=g;x.globalAlpha=.18;x.lineWidth=2;const u=Math.max(w,h)/14;
 if(p==='star'){for(let y=0;y<h+u;y+=u)for(let a=0;a<w+u;a+=u){x.save();x.translate(a,y);for(let k=0;k<2;k++){x.rotate(k?Math.PI/4:0);x.strokeRect(-u*.32,-u*.32,u*.64,u*.64)}x.restore()}}
 else if(p==='circ'){for(let y=0;y<h+u;y+=u)for(let a=0;a<w+u;a+=u){x.beginPath();x.arc(a,y,u*.5,0,7);x.stroke();x.beginPath();x.arc(a,y,u*.25,0,7);x.stroke()}}
 else if(p==='arch'){for(let y=0;y<h+u;y+=u*1.2)for(let a=0;a<w+u;a+=u){x.beginPath();x.moveTo(a-u/2,y+u*.6);x.lineTo(a-u/2,y);x.quadraticCurveTo(a,y-u*.6,a+u/2,y);x.lineTo(a+u/2,y+u*.6);x.stroke()}}
 else if(p==='dots'){for(let y=u/4;y<h;y+=u/2)for(let a=u/4;a<w;a+=u/2){x.beginPath();x.arc(a,y,3,0,7);x.fill()}}
 x.restore()}
const SZ={m:[1080,1920,'موبايل ١٠٨٠×١٩٢٠'],d:[1920,1080,'كمبيوتر ١٩٢٠×١٠٨٠'],s:[1080,1080,'مربع ١٠٨٠×١٠٨٠']};
const VZH=`<optgroup label="طولي (موبايل)"><option value="540x960">9:16 ستوري / ريلز / تيك توك (540×960)</option><option value="720x1280">9:16 جودة أعلى (720×1280)</option><option value="1080x1920">9:16 فل إتش دي (1080×1920)</option><option value="540x1080">9:18 شاشة موبايل طويلة (540×1080)</option><option value="540x1170">9:19.5 آيفون / أندرويد حديث (540×1170)</option><option value="540x1200">9:20 شاشات طويلة (540×1200)</option><option value="540x1260">9:21 شاشة سوني (540×1260)</option><option value="600x960">10:16 تابلت صغير (600×960)</option><option value="600x800">3:4 (600×800)</option><option value="600x900">2:3 (600×900)</option><option value="540x900">3:5 (540×900)</option><option value="640x800">4:5 إنستجرام بورتريه (640×800)</option><option value="864x1080">4:5 جودة أعلى (864×1080)</option><option value="600x960">5:8 (600×960)</option><option value="480x960">1:2 (480×960)</option><option value="480x917">1:1.91 عمودي (480×917)</option></optgroup><optgroup label="مربع"><option value="720x720">1:1 مربع (720×720)</option><option value="1080x1080">1:1 جودة أعلى (1080×1080)</option><option value="480x480">1:1 صغير (480×480)</option></optgroup><optgroup label="عرضي"><option value="960x540">16:9 يوتيوب (960×540)</option><option value="1280x720">16:9 جودة أعلى (1280×720)</option><option value="1920x1080">16:9 فل إتش دي (1920×1080)</option><option value="1080x540">18:9 موبايل أفقي (1080×540)</option><option value="1170x540">19.5:9 موبايل أفقي (1170×540)</option><option value="1200x540">20:9 موبايل أفقي (1200×540)</option><option value="1260x540">21:9 سينمائي (1260×540)</option><option value="800x600">4:3 (800×600)</option><option value="900x600">3:2 (900×600)</option><option value="800x640">5:4 (800×640)</option><option value="917x480">1.91:1 فيسبوك / لينكدإن (917×480)</option><option value="960x480">2:1 (960×480)</option><option value="960x600">16:10 لابتوب (960×600)</option><option value="1440x405">32:9 عريض جدا (1440×405)</option></optgroup>`;
Pages.wallpapers=async(p)=>{const Q=await needQ(),M=await loadScript('data/mosques.js','MOSQUES').catch(()=>[]),A=await loadScript('data/adhkar.js','ADHKAR');let N=[];try{N=await loadScript('data/hadith/nawawi-1.js','H_nawawi_1')}catch(e){}let NAT=[];try{NAT=await loadScript('data/nature.js','NATURE')}catch(e){}let logo=null;loadImg('img/icon-512.png').then(i=>{logo=i;if(typeof draw==='function')draw()}).catch(()=>{});const WSZH=VZH.replace(/value="(\d+)x(\d+)"([^>]*)>([^<]*)\((\d+)×(\d+)\)/g,(m0,w0,h0,at,lb)=>{const k=1080/Math.min(+w0,+h0),W=Math.round(w0*k),H=Math.round(h0*k);return `value="${W}x${H}"${at}>${lb}(${W}×${H})`});
 const S={bg:'d0',up:null,t:p.get('t')||'ayah',s:+p.get('s')||1,a:+p.get('a')||1,b:+p.get('b')||0,c:0,i:0,n:+p.get('n')||1,custom:''};if(p.get('bg')!==null&&M[+p.get('bg')]&&p.get('bg')!=='')S.bg='p'+p.get('bg');if(!S.b)S.b=S.a;
 app.innerHTML=crumbs([['مركز الخلفيات الإسلامية']])+`<h2 class="sec">مركز الخلفيات الإسلامية</h2><div class="notice">صمّم صورتك: اختر الخلفية (تصميم هندسي، أو صورة حقيقية من معرض المساجد، أو صورة من جهازك)، ثم النص والخط واللون والحجم. كل شيء يُرسم داخل متصفحك ولا يُرفع أي شيء. النص القرآني من مصحف المدينة (حفص) والأذكار من حصن المسلم والأحاديث من الأربعين النووية، ويُكتب المصدر أسفل الصورة. عند استخدام صورة من المعرض يُكتب اسم المصور والترخيص على الصورة كما تشترط التراخيص. النص الذي لا يتسع لا يُقتطع. صور جهازك تخصك ولا يُضاف عليها شيء.</div>
 <div class="dash" style="grid-template-columns:minmax(0,1fr) 380px"><div style="text-align:center"><canvas id="wc" style="max-width:100%;max-height:75vh;border:1px solid var(--gold);border-radius:12px"></canvas><div id="wmsg" class="muted"></div></div><div class="card" id="wp"><style>.vsec{border:1px solid var(--gold);border-radius:10px;margin:8px 0;padding:0 10px;background:rgba(255,255,255,.03)}.vsec>summary{cursor:pointer;font-weight:bold;padding:10px 0;color:var(--gold)}.vsec[open]>summary{border-bottom:1px solid rgba(221,201,157,.3);margin-bottom:6px}.vbody{padding-bottom:10px}.vbody label{display:block;margin-top:8px}</style><details class="vsec" open><summary>١ · الخلفية</summary><div class="vbody"><select class="field" id="bgs" style="width:100%"><optgroup label="تصاميم">${DES.map((d,i)=>`<option value="d${i}">${d[0]}</option>`).join('')}</optgroup><optgroup label="صور المساجد">${M.map((o,i)=>`<option value="p${i}">${esc(o.t.slice(0,50))}</option>`).join('')}</optgroup><optgroup label="مناظر طبيعية (${AR(NAT.length)} صورة)">${NAT.map((n,i)=>`<option value="n${i}">${n.g} ${AR(n.n)}</option>`).join('')}</optgroup><option value="up">صورة من جهازي…</option></select><input type="file" id="upl" accept="image/*" style="display:none" class="field"><div class="toolbar"><button class="btn sm" id="wrand" type="button">🎲 خلفية عشوائية</button></div><div class="muted" id="wcred" style="font-size:.8rem"></div><label>تعتيم الصورة (لوضوح الكتابة)</label><input type="range" id="wov" min="0" max="85" value="40" style="width:100%"></div></details><details class="vsec" open><summary>٢ · النص</summary><div class="vbody"><select class="field" id="wt" style="width:100%"><option value="none">بدون نص</option><option value="ayah">آية أو عدة آيات</option><option value="adhkar">ذكر</option><option value="hadith">حديث (الأربعون النووية)</option><option value="custom">نص أكتبه بنفسي</option></select><div id="wsel" class="toolbar" style="flex-wrap:wrap"></div></div></details><details class="vsec"><summary>٣ · الخط واللون والموضع</summary><div class="vbody"><label>الخط</label><select class="field" id="wf" style="width:100%"><optgroup label="خطوط تطابق أسماء الخطوط المطلوبة">${FONTS.slice(0,FREQ).map(f=>`<option value="${f[0]}" style="font-family:'${f[0]}'">${f[1]}</option>`).join('')}</optgroup><optgroup label="خطوط أخرى">${FONTS.slice(FREQ).map(f=>`<option value="${f[0]}" style="font-family:'${f[0]}'">${f[1]}</option>`).join('')}</optgroup></select><label>لون النص</label><input type="color" id="wcol" value="#F5F0E6"><label>حجم الخط</label><input type="range" id="wsc" min="30" max="220" value="100" style="width:100%"><label><input type="checkbox" id="wsh" checked> ظل للنص</label><label>المحاذاة</label><select class="field" id="wal" style="width:100%"><option value="center">وسط</option><option value="right">يمين</option><option value="left">يسار</option></select><details class="vsub"><summary>تحكم متقدم في موضع النص</summary>${TXC("w")}</details></div></details><details class="vsec"><summary>٤ · الشعار والإطار والترويسة</summary><div class="vbody"><div class="toolbar" style="flex-direction:column;align-items:flex-start"><label><input type="checkbox" id="wst" checked> اسم الموقع في الأعلى</label><label><input type="checkbox" id="wsr" checked> المصدر (اسم السورة ورقم الآية مثلًا) في الأسفل</label><label><input type="checkbox" id="wfr" checked> الإطار الذهبي</label><label><input type="checkbox" id="wlg"> عرض شعار الموقع (بدل اسم الموقع)</label></div><label>حجم الشعار</label><input type="range" id="wls" min="6" max="45" value="16" style="width:100%"><label>مكان الشعار: أعلى ↔ أسفل</label><input type="range" id="wly" min="-45" max="45" value="0" style="width:100%"><label>مكان الشعار: يسار ↔ يمين</label><input type="range" id="wlx" min="-45" max="45" value="0" style="width:100%"></div></details><details class="vsec"><summary>٥ · المقاس</summary><div class="vbody"><select class="field" id="wsz" style="width:100%"><optgroup label="الأساسية">${Object.entries(SZ).map(([k,v])=>`<option value="${k}">${v[2]}</option>`).join('')}</optgroup>${WSZH}</select></div></details>
 <div class="toolbar"><button class="btn gold" id="wdl">تنزيل الصورة</button><button class="btn" id="wshare">مشاركة</button></div></div></div>`;
 $('#bgs').value=S.bg;$('#wt').value=S.t;$('#wsz').value=p.get('z')||(S.t!=='none'?'s':'d');
 const sel=()=>{const t=$('#wt').value;let h='';
  if(t==='ayah'){const n=Q[S.s-1].ayahs.length;h=`<select class="field" id="xs">${Q.map(q=>`<option value="${q.n}" ${q.n===S.s?'selected':''}>${AR(q.n)}. ${q.name}</option>`).join('')}</select><label>من</label><input class="field" id="xa" type="number" min="1" max="${n}" value="${S.a}" style="width:80px"><label>إلى</label><input class="field" id="xb" type="number" min="1" max="${n}" value="${S.b}" style="width:80px">`}
  if(t==='adhkar')h=`<select class="field" id="xc">${A.map((c,k)=>`<option value="${k}" ${k===S.c?'selected':''}>${esc(c.cat)}</option>`).join('')}</select><select class="field" id="xi">${A[S.c].items.map((it,k)=>`<option value="${k}" ${k===S.i?'selected':''}>${AR(k+1)}. ${esc(it.t.slice(0,36))}</option>`).join('')}</select>`;
  if(t==='hadith')h=`<select class="field" id="xn">${N.map(x=>`<option value="${x[0]}" ${x[0]===S.n?'selected':''}>حديث ${AR(x[0])}</option>`).join('')}</select>`;
  if(t==='custom')h=`<textarea class="field" id="xt" rows="4" style="width:100%" placeholder="اكتب نصك هنا (نصك أنت، لا تتحمل المنصة مسؤوليته)">${esc(S.custom)}</textarea>`;
  $('#wsel').innerHTML=h;
  const on=(i,ev,fn)=>{if($(i))$(i)[ev]=fn};
  on('#xs','onchange',e=>{S.s=+e.target.value;S.a=S.b=1;sel();draw()});on('#xa','oninput',e=>{const n=Q[S.s-1].ayahs.length;S.a=Math.min(n,Math.max(1,+e.target.value||1));if(S.b<S.a)S.b=S.a;if($('#xb'))$('#xb').value=S.b;draw()});on('#xb','oninput',e=>{const n=Q[S.s-1].ayahs.length;S.b=Math.min(n,Math.max(S.a,+e.target.value||S.a));draw()});
  on('#xc','onchange',e=>{S.c=+e.target.value;S.i=0;sel();draw()});on('#xi','onchange',e=>{S.i=+e.target.value;draw()});on('#xn','onchange',e=>{S.n=+e.target.value;draw()});on('#xt','oninput',e=>{S.custom=e.target.value;draw()})};
 let last={ok:false};
 const getBg=async()=>{const v=$('#bgs').value;if(v==='up')return S.up?{img:S.up}:null;if(v[0]==='n'){const o=NAT[+v.slice(1)];S.pc=S.pc||{};if(!S.pc[v])S.pc[v]=await loadImg(o.src);$('#wcred').innerHTML='صورة: '+esc(o.by)+' · '+esc(o.lic)+' · <a href="'+esc(o.page)+'" target="_blank" rel="noopener">ويكيميديا كومنز</a>. يُكتب اسم المصوّر والترخيص أسفل الصورة.';return{img:S.pc[v],credit:`Photo: ${o.by.slice(0,60)} · ${o.lic} · Wikimedia Commons`}}if(v[0]==='p'){const o=M[+v.slice(1)];S.pc=S.pc||{};if(!S.pc[v])S.pc[v]=await loadImg(o.src);return{img:S.pc[v],credit:`صورة: ${o.by.slice(0,60)} · ${o.lic} · Wikimedia Commons`}}return null};
 const draw=async()=>{const [w,h]=SZ[$('#wsz').value]||$('#wsz').value.split('x').map(Number),c=$('#wc'),x=c.getContext('2d');c.width=w;c.height=h;const v=$('#bgs').value;const font=$('#wf').value;await loadFont(font);
  if($('#bgs').value[0]!=='n')$('#wcred').textContent='';let bg=null;try{bg=await getBg()}catch(e){$('#wmsg').textContent='تعذر تحميل الصورة (تحقق من الإنترنت).'}
  const di=DES[v[0]==='d'?+v.slice(1):0],g=di[2];
  if(bg&&bg.img){cover(x,bg.img,w,h)}else{const gr=x.createLinearGradient(0,0,w*.4,h);gr.addColorStop(0,di[1][0]);gr.addColorStop(1,di[1][1]);x.fillStyle=gr;x.fillRect(0,0,w,h);pat(x,w,h,g,di[3])}
  const ov=+$('#wov').value/100;if(bg&&bg.img){const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,`rgba(14,26,43,${ov*.8})`);gr.addColorStop(.5,`rgba(14,26,43,${ov})`);gr.addColorStop(1,`rgba(14,26,43,${Math.min(.95,ov*1.2)})`);x.fillStyle=gr;x.fillRect(0,0,w,h)}
  if($('#wfr').checked){const m=Math.min(w,h)*.04;x.save();x.strokeStyle=g;x.lineWidth=6;x.strokeRect(m,m,w-2*m,h-2*m);x.lineWidth=2;x.strokeRect(m*1.6,m*1.6,w-3.2*m,h-3.2*m);x.restore()}
  const t=$('#wt').value;let text='',src='';
  if(t==='ayah'){const q=Q[S.s-1];text=q.ayahs.slice(S.a-1,S.b).map((a,i)=>`${a} ﴿${AR(S.a+i)}﴾`).join(' ');src=`سورة ${q.name} · ${S.a===S.b?'الآية '+AR(S.a):'الآيات '+AR(S.a)+'-'+AR(S.b)} · مصحف المدينة (حفص)`}
  if(t==='adhkar'){const cc=A[S.c],it=cc.items[S.i];text=it.t;src=`حصن المسلم · ${cc.cat}`}
  if(t==='hadith'){const hh=N.find(z=>z[0]===S.n);text=hh?hh[1]:'';src=`الأربعون النووية · حديث رقم ${AR(S.n)}`}
  if(t==='custom'){text=S.custom.trim();src=''}
  let ok=true;const pad=Math.min(w,h)*.12;x.direction='rtl';
  if(text){ok=drawBlock(x,w,h,text,{font,color:$('#wcol').value,scale:+$('#wsc').value/100,shadow:$('#wsh').checked,align:$('#wal').value,...txo('w')});
   if(ok&&src&&$('#wsr').checked){x.font=`${Math.round(Math.min(w,h)*.03)}px Cairo, sans-serif`;x.fillStyle=g;x.textAlign='center';x.shadowBlur=0;x.fillText(src,w/2,h-pad*.75)}}
  {const mn=Math.min(w,h);x.direction='rtl';x.textAlign='center';if($('#wlg').checked){if(logo){const ls=mn*(+$('#wls').value/100),lx=w/2+(+$('#wlx').value/100)*w,ly=pad*.8+(+$('#wly').value/100)*h;x.save();x.beginPath();x.arc(lx,ly,ls/2,0,Math.PI*2);x.clip();x.drawImage(logo,lx-ls/2,ly-ls/2,ls,ls);x.restore();x.strokeStyle=g;x.lineWidth=Math.max(2,ls*.03);x.beginPath();x.arc(lx,ly,ls/2,0,Math.PI*2);x.stroke()}}else if($('#wst').checked){x.font=`bold ${Math.round(mn*.032)}px Cairo, sans-serif`;x.fillStyle=g;x.fillText('مَآب',w/2,pad*.8)}}
  if(bg&&bg.credit){x.font=`${Math.round(Math.min(w,h)*.02)}px Cairo, sans-serif`;x.fillStyle='rgba(255,255,255,.85)';x.direction='ltr';x.fillText(bg.credit,w/2,h-pad*.35)}
  last={ok};$('#wmsg').textContent=ok?'':'النص أطول من أن يتسع بخط مقروء. قلّل عدد الآيات أو اختر مقاسًا أكبر.';if(!ok){x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,w,h)}};
 ['#wf','#wcol','#wsc','#wov','#wsh','#wfr','#wal','#wsz','#woy','#wox','#wwd','#wlh','#wst','#wsr','#wlg','#wls','#wlx','#wly'].forEach(i=>{$(i).addEventListener('input',draw);$(i).addEventListener('change',draw)});
 $('#wrand').onclick=()=>{const tot=NAT.length;if(!tot)return;const i=Math.floor(Math.random()*tot);$('#bgs').value='n'+i;draw()};
 txWire('w',$('#wc'),draw);$('#wt').onchange=()=>{sel();draw()};$('#bgs').onchange=e=>{if(e.target.value==='up'){$('#upl').click()}else draw()};
 $('#upl').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{S.up=im;$('#bgs').value='up';draw()};im.src=URL.createObjectURL(f)};
 const blob=()=>new Promise(r=>$('#wc').toBlob(r,'image/png'));
 $('#wdl').onclick=async()=>{if(!last.ok){toast('لا توجد صورة صالحة');return}try{const b=await blob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='basaer.png';a.click()}catch(e){toast('تعذر التصدير')}};
 $('#wshare').onclick=async()=>{if(!last.ok){toast('لا توجد صورة صالحة');return}shareMenu({title:'مَآب',text:'',file:async()=>new File([await blob()],'basaer.png',{type:'image/png'})})};
 sel();draw()};

/* ---------------- Quran video maker ---------------- */
const VR=[['Alafasy_128kbps', 'مشاري العفاسي'], ['Husary_128kbps', 'محمود خليل الحصري'], ['Husary_128kbps_Mujawwad', 'محمود خليل الحصري (مجوّد)'], ['Abdul_Basit_Murattal_192kbps', 'عبد الباسط عبد الصمد (مرتل)'], ['Abdul_Basit_Mujawwad_128kbps', 'عبد الباسط عبد الصمد (مجوّد)'], ['Minshawy_Murattal_128kbps', 'محمد صديق المنشاوي (مرتل)'], ['Minshawy_Mujawwad_192kbps', 'محمد صديق المنشاوي (مجوّد)'], ['Abdurrahmaan_As-Sudais_192kbps', 'عبد الرحمن السديس'], ['Yasser_Ad-Dussary_128kbps', 'ياسر الدوسري'], ['MaherAlMuaiqly128kbps', 'ماهر المعيقلي'], ['Abdullaah_3awwaad_Al-Juhaynee_128kbps', 'عبدالله الجهني'], ['mahmoud_ali_al_banna_32kbps', 'محمود علي البنا (جودة أقل)'], ['Mustafa_Ismail_48kbps', 'مصطفى إسماعيل (جودة أقل)'], ['Ahmed_Neana_128kbps', 'أحمد نعينع'], ['Hani_Rifai_192kbps', 'هاني الرفاعي'], ['Salaah_AbdulRahman_Bukhatir_128kbps', 'صلاح بو خاطر'], ['Nasser_Alqatami_128kbps', 'ناصر القطامي'], ['Mohammad_al_Tablaway_128kbps', 'محمد الطبلاوي']];
const p3=n=>String(n).padStart(3,'0');
/* ===== video maker v2: extra fonts, weights, reveal effects (bitmap based), UI ===== */
FONTS.push(['Alan Sans','آلان سانس'],['Alkalami','الكلمي'],['Alyamama','اليمامة'],['Aref Ruqaa Ink','عارف رقعة حبر'],['Badeen Display','بدين'],['Blaka Hollow','بلاكا مفرغ'],['Blaka Ink','بلاكا حبر'],['Cairo Play','القاهرة بلاي'],['Estedad','استداد'],['Firjar','فرجار'],['Handjet','هاندجت (نقطي)'],['Oi','أوي (عريض)'],['Parastoo','پرستو'],['Qahiri','قاهري'],['Reem Kufi Fun','ريم كوفي فن'],['Reem Kufi Ink','ريم كوفي حبر']);
const FW={"Alan Sans":[300,400,500,600,700,800,900],"Alexandria":[100,200,300,400,500,600,700,800,900],"Alkalami":[400],"Almarai":[300,400,700,800],"Alyamama":[300,400,500,600,700,800,900],"Amiri":[400,700],"Amiri Quran":[400],"Aref Ruqaa":[400,700],"Aref Ruqaa Ink":[400,700],"Badeen Display":[400],"Baloo Bhaijaan 2":[400,500,600,700,800],"Beiruti":[200,300,400,500,600,700,800,900],"Blaka":[400],"Blaka Hollow":[400],"Blaka Ink":[400],"Cairo":[200,300,400,500,600,700,800,900],"Cairo Play":[200,300,400,500,600,700,800,900],"Cascadia Code":[200,300,400,500,600,700],"Cascadia Mono":[200,300,400,500,600,700],"Changa":[200,300,400,500,600,700,800],"El Messiri":[400,500,600,700],"Estedad":[100,200,300,400,500,600,700,800,900],"Firjar":[100,200,300,400,500,600,700,800],"Fustat":[200,300,400,500,600,700,800],"Google Sans":[400,500,600,700],"Gulzar":[400],"Handjet":[100,200,300,400,500,600,700,800,900],"Harmattan":[400,500,600,700],"IBM Plex Sans Arabic":[100,200,300,400,500,600,700],"Jomhuria":[400],"Katibeh":[400],"Kufam":[400,500,600,700,800,900],"Lalezar":[400],"Lateef":[200,300,400,500,600,700,800],"Lemonada":[300,400,500,600,700],"Mada":[200,300,400,500,600,700,800,900],"Marhey":[300,400,500,600,700],"Markazi Text":[400,500,600,700],"Mirza":[400,500,600,700],"Noto Kufi Arabic":[100,200,300,400,500,600,700,800,900],"Noto Naskh Arabic":[400,500,600,700],"Noto Nastaliq Urdu":[400,500,600,700],"Noto Sans Arabic":[100,200,300,400,500,600,700,800,900],"Oi":[400],"Parastoo":[400,500,600,700],"Playpen Sans Arabic":[100,200,300,400,500,600,700,800],"Qahiri":[400],"Rakkas":[400],"Readex Pro":[200,300,400,500,600,700],"Reem Kufi":[400,500,600,700],"Reem Kufi Fun":[400,500,600,700],"Reem Kufi Ink":[400],"Rubik":[300,400,500,600,700,800,900],"Ruwudu":[400,500,600,700],"Scheherazade New":[400,500,600,700],"Tajawal":[200,300,400,500,700,800,900],"Vazirmatn":[100,200,300,400,500,600,700,800,900],"Vibes":[400],"Zain":[200,300,400,700,800,900]};
const nearW=(f,w)=>{const ws=FW[f];if(!ws||ws.length<2)return 400;return ws.reduce((a,b)=>Math.abs(b-w)<Math.abs(a-w)?b:a)};
const cl=u=>Math.max(0,Math.min(1,u)),EO=u=>{u=cl(u);return 1-Math.pow(1-u,3)},EB=u=>{u=cl(u);const c=1.70158;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
const BO=u=>{u=cl(u);const n=7.5625,d=2.75;if(u<1/d)return n*u*u;if(u<2/d){u-=1.5/d;return n*u*u+.75}if(u<2.5/d){u-=2.25/d;return n*u*u+.9375}u-=2.625/d;return n*u*u+.984375};
const hsh=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const BMP={
 blindsh:(c,b,t,w,h)=>{const u=EO(t/1.3),n=14,sh=h/n;for(let i=0;i<n;i++)c.drawImage(b,0,i*sh,w,sh*u+.5,0,i*sh,w,sh*u+.5)},
 blindsv:(c,b,t,w,h)=>{const u=EO(t/1.3),n=18,sw=w/n;for(let i=0;i<n;i++)c.drawImage(b,i*sw,0,sw*u+.5,h,i*sw,0,sw*u+.5,h)},
 iris:(c,b,t,w,h)=>{const u=EO(t/1.4);c.beginPath();c.arc(w/2,h/2,u*Math.hypot(w,h)/2+.5,0,7);c.clip();c.drawImage(b,0,0)},
 irisin:(c,b,t,w,h)=>{const u=EO(t/1.4);c.beginPath();c.rect(0,0,w,h);c.arc(w/2,h/2,(1-u)*Math.hypot(w,h)/2,0,7);c.clip('evenodd');c.drawImage(b,0,0)},
 splith:(c,b,t,w,h)=>{const u=EO(t/1.2);c.beginPath();c.rect(w*(1-u)/2,0,w*u+1,h);c.clip();c.drawImage(b,0,0)},
 splitv:(c,b,t,w,h)=>{const u=EO(t/1.2);c.beginPath();c.rect(0,h*(1-u)/2,w,h*u+1);c.clip();c.drawImage(b,0,0)},
 diag:(c,b,t,w,h)=>{const s=EO(t/1.4)*(w+h)+1;c.beginPath();c.moveTo(0,0);c.lineTo(s,0);c.lineTo(0,s);c.closePath();c.clip();c.drawImage(b,0,0)},
 curtain:(c,b,t,w,h)=>{const u=EO(t/1.2);c.globalAlpha=cl(t/.4);c.drawImage(b,0,0,w/2,h,-(1-u)*w/2,0,w/2,h);c.drawImage(b,w/2,0,w/2,h,w/2+(1-u)*w/2,0,w/2,h)},
 splitslide:(c,b,t,w,h)=>{const u=EO(t/1.2);c.globalAlpha=cl(t/.4);c.drawImage(b,0,0,w,h/2,-(1-u)*w,0,w,h/2);c.drawImage(b,0,h/2,w,h/2,(1-u)*w,h/2,w,h/2)},
 pixel:(c,b,t,w,h)=>{const u=cl(t/1.4),bs=Math.ceil(w/26);for(let j=0;j*bs<h;j++)for(let i=0;i*bs<w;i++)if(hsh(i,j)<u)c.drawImage(b,i*bs,j*bs,bs,bs,i*bs,j*bs,bs,bs)},
 checker:(c,b,t,w,h)=>{const u=cl(t/1.6),bs=Math.ceil(w/14);for(let j=0;j*bs<h;j++)for(let i=0;i*bs<w;i++){const l=cl((u-((i+j)%2?.5:0))*2);if(l>0){c.globalAlpha=l;c.drawImage(b,i*bs,j*bs,bs,bs,i*bs,j*bs,bs,bs)}}},
 scan:(c,b,t,w,h)=>{const u=EO(t/1.2),rh=Math.max(3,Math.round(h/160));for(let r=0;r*rh<h;r++){const y=r*rh;if(r%2)c.drawImage(b,0,y,w*u+.5,rh,0,y,w*u+.5,rh);else c.drawImage(b,w*(1-u),y,w*u+.5,rh,w*(1-u),y,w*u+.5,rh)}},
 wave:(c,b,t,w,h)=>{const u=EO(t/1.3),A=w*.06*(1-u),rh=Math.max(2,Math.round(h/240));c.globalAlpha=cl(t/.6);for(let y=0;y<h;y+=rh)c.drawImage(b,0,y,w,rh,Math.sin(y*.04+t*7)*A,y,w,rh)},
 glitch:(c,b,t,w,h)=>{if(t>=1.2){c.drawImage(b,0,0);return}const sd=Math.floor(t*18);c.globalAlpha=.55*cl(t/.8)+.1;c.drawImage(b,0,0);c.globalAlpha=hsh(sd,1)>.3?1:.3;for(let k=0;k<9;k++){const y=hsh(sd,k)*h,hh=h*(.02+.08*hsh(k,sd)),off=(hsh(sd,k+9)-.5)*w*.18*(1-t/1.2);c.drawImage(b,0,y,w,hh,off,y,w,hh)}},
 shake:(c,b,t,w,h)=>{const d=Math.max(0,1-t/1.2);c.globalAlpha=cl(t/.25);c.drawImage(b,Math.sin(t*60)*w*.03*d,Math.cos(t*47)*h*.01*d)},
 drop:(c,b,t,w,h)=>{c.globalAlpha=cl(t/.2);c.drawImage(b,0,-(1-BO(t/1.2))*h*.9)},
 slidebounce:(c,b,t,w,h)=>{c.globalAlpha=cl(t/.3);c.drawImage(b,(1-EB(t/1.1))*w*.7,0)},
 spin:(c,b,t,w,h)=>{const e=EO(t/1.3);c.globalAlpha=cl(t/.5);c.translate(w/2,h/2);c.rotate((1-e)*Math.PI*2);c.scale(.3+.7*e,.3+.7*e);c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 stretchx:(c,b,t,w,h)=>{const e=EO(t/1);c.globalAlpha=cl(t/.5);c.translate(w/2,h/2);c.scale(1+(1-e)*2.5,.6+.4*e);c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 stretchy:(c,b,t,w,h)=>{const e=EO(t/1);c.globalAlpha=cl(t/.5);c.translate(w/2,h/2);c.scale(1-(1-e)*.3,1+(1-e)*2);c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 skew:(c,b,t,w,h)=>{const e=EO(t/1.1);c.globalAlpha=e;c.translate(w/2,h/2);c.transform(1,0,-.6*(1-e),1,0,0);c.translate(-w/2+(1-e)*w*.2,-h/2);c.drawImage(b,0,0)},
 flicker:(c,b,t,w,h)=>{if(t<1.6){const a=hsh(Math.floor(t*16),7);c.globalAlpha=a>.55-.35*t/1.6?.4+.6*a:.05}c.drawImage(b,0,0)},
 spot:(c,b,t,w,h)=>{const u=EO(t/1.8),cx=w-u*w/2,r=w*.2+u*Math.hypot(w,h)*.7;c.drawImage(b,0,0);c.globalCompositeOperation='destination-in';const g=c.createRadialGradient(cx,h/2,0,cx,h/2,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.75,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)},
 shine:(c,b,t,w,h)=>{c.globalAlpha=cl(t/.6);c.drawImage(b,0,0);c.globalAlpha=1;if(t>.4&&t<2.2){const p=(t-.4)/1.8,gx=w*(1.4-p*1.8);const g=c.createLinearGradient(gx-w*.18,0,gx+w*.18,h*.35);g.addColorStop(0,'rgba(255,240,180,0)');g.addColorStop(.5,'rgba(255,245,200,.95)');g.addColorStop(1,'rgba(255,240,180,0)');c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(0,0,w,h)}},
 focus:(c,b,t,w,h)=>{const e=EO(t/1.4);c.globalAlpha=e;if('filter' in c)c.filter='blur('+Math.round((1-e)*22*w/540)+'px)';const k=1.12-.12*e;c.translate(w/2,h/2);c.scale(k,k);c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 cascade:(c,b,t,w,h)=>{const n=7,sh=h/n;for(let i=0;i<n;i++){const l=EO((t-i*.18)/.6);if(l<=0)continue;c.globalAlpha=l;c.drawImage(b,0,i*sh,w,sh,0,i*sh+(1-l)*h*.04,w,sh)}},
 rain:(c,b,t,w,h)=>{const n=22,sw=w/n;for(let i=0;i<n;i++){const d=hsh(i,5)*.7,l=EO((t-d)/.9);c.globalAlpha=cl((t-d)/.3);c.drawImage(b,i*sw,0,sw+.5,h,i*sw,-(1-l)*h,sw+.5,h)}},
 colfade:(c,b,t,w,h)=>{const n=26,sw=w/n;for(let i=0;i<n;i++){c.globalAlpha=cl((t-(n-1-i)*.05)/.5);c.drawImage(b,i*sw,0,sw+.5,h,i*sw,0,sw+.5,h)}},
 flipy:(c,b,t,w,h)=>{c.globalAlpha=cl(t/.3);c.translate(w/2,h/2);c.scale(1,Math.max(.02,EO(t/.9)));c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 heartbeat:(c,b,t,w,h)=>{const e=EO(t/.5),s=e*(1+.06*Math.abs(Math.sin(t*5))*Math.exp(-t*.8));c.globalAlpha=cl(t/.3);c.translate(w/2,h/2);c.scale(Math.max(.01,s),Math.max(.01,s));c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 fly:(c,b,t,w,h)=>{const e=EO(t/1.2);c.globalAlpha=cl(t/.3);c.translate(w/2+(1-e)*w*.9,h/2-(1-e)*h*.5);c.rotate((1-e)*.8);c.scale(.4+.6*e,.4+.6*e);c.translate(-w/2,-h/2);c.drawImage(b,0,0)},
 wipeline:(c,b,t,w,h)=>{const u=EO(t/1.4);c.save();c.beginPath();c.rect(w*(1-u),0,w*u+1,h);c.clip();c.drawImage(b,0,0);c.restore();if(u<1){c.fillStyle='rgba(221,201,157,.95)';c.fillRect(w*(1-u)-2,h*.1,4,h*.8)}},
 float:(c,b,t,w,h)=>{c.globalAlpha=cl(t/.8);c.drawImage(b,0,Math.sin(t*1.6)*h*.012)}
};
const BMPN=[['blindsh','ستائر أفقية'],['blindsv','ستائر رأسية'],['iris','دائرة تتسع من الوسط'],['irisin','دائرة تضيق إلى الوسط'],['splith','انفتاح من الوسط أفقيًا'],['splitv','انفتاح من الوسط رأسيًا'],['diag','كشف قطري'],['curtain','ستارة تنفتح'],['splitslide','نصفان يتقابلان'],['pixel','بكسلات عشوائية'],['checker','مربعات شطرنج'],['scan','خطوط مسح متعاكسة'],['wave','موجة'],['glitch','تشويش رقمي (جليتش)'],['shake','اهتزاز يهدأ'],['drop','سقوط مع ارتداد'],['slidebounce','انزلاق مع تجاوز'],['spin','دوران وتكبير'],['stretchx','تمدد أفقي'],['stretchy','تمدد رأسي'],['skew','ميلان'],['flicker','وميض نيون'],['spot','بقعة ضوء'],['shine','لمعان يمرّ على النص'],['focus','تركيز (ضبابي إلى واضح مع تصغير)'],['cascade','تتابع الأسطر من الأعلى'],['rain','مطر أعمدة'],['colfade','أعمدة تظهر من اليمين'],['flipy','قلب رأسي'],['heartbeat','نبضة قلب'],['fly','دخول طائر من الزاوية'],['wipeline','كشف بخط ذهبي'],['float','طفو هادئ']];
const VMX_FXOPT=()=>`<optgroup label="تأثيرات إضافية (${BMPN.length})">${BMPN.map(z=>`<option value="${z[0]}">${z[1]}</option>`).join('')}</optgroup>`;
const WTS=[[200,'خفيف جدًا'],[300,'خفيف'],[400,'عادي'],[500,'متوسط'],[600,'شبه عريض'],[700,'عريض'],[800,'عريض جدًا'],[900,'أسود']];
const VMX_UI=()=>{const f='style="width:100%"';const r=(id,mn,mx,v,l)=>`<label>${l}</label><input type="range" id="${id}" min="${mn}" max="${mx}" value="${v}" ${f}>`;const c=(id,v,l)=>`<label>${l} <input type="color" id="${id}" value="${v}"></label>`;return `
<details class="vsec" data-vmx open><summary>٧ · نوع المحتوى والنصوص</summary><div class="vbody">
<label><input type="radio" name="vmode" id="vm1" value="q" checked> آيات من القرآن (النص من مصحف المدينة كما هو)</label>
<label><input type="radio" name="vmode" id="vm2" value="c"> نص أكتبه بنفسي (ترجمة، دعاء، أي نص)</label>
<div id="vcw" style="display:none"><label>اكتب النص: كل سطر = شريحة منفصلة، ويُعرض كما كتبته تمامًا</label><textarea class="field" id="vtx" rows="5" ${f} placeholder="اكتب هنا، سطر لكل شريحة"></textarea><div class="toolbar"><label>معاينة الشريحة رقم</label><input class="field" id="vpi" type="number" min="1" value="1" style="width:80px"><label>مدة الشريحة (ثوانٍ)</label><input class="field" id="vcd" type="number" min="2" max="30" value="5" style="width:80px"></div></div>
<label>نص الترويسة (أعلى الفيديو)</label><input class="field" id="vht" value="مَآب" ${f}>
<label>نص التذييل (أسفل الفيديو). اتركه فارغًا ليظهر اسم السورة ورقم الآية في وضع القرآن</label><input class="field" id="vft" ${f}>
${c('vhc','#DDC99D','لون الترويسة والتذييل')}${r('vhs',50,200,100,'حجم الترويسة والتذييل')}</div></details>
<details class="vsec" data-vmx><summary>٨ · تنسيق النص المتقدم</summary><div class="vbody">
<label>وزن الخط</label><select class="field" id="vwt" ${f}>${WTS.map(z=>`<option value="${z[0]}" ${z[0]===400?'selected':''}>${z[1]}</option>`).join('')}</select><div class="muted" id="vwn"></div>
<label><input type="checkbox" id="vgr"> تدرّج لوني للنص</label>${c('vcol2','#DDC99D','اللون الثاني للتدرّج')}
${c('vsk','#000000','لون الحدّ الخارجي للحروف')}${r('vsw',0,40,0,'سُمك الحدّ الخارجي (٠ = بدون)')}
<label><input type="checkbox" id="vsh" checked> ظل للنص</label>${c('vshc','#000000','لون الظل أو التوهج')}${r('vshb',0,100,25,'قوة تشويش الظل')}${r('vshx',-30,30,0,'إزاحة الظل أفقيًا')}${r('vshy',-30,30,0,'إزاحة الظل رأسيًا')}
${c('vbc','#000000','لون صندوق خلف النص')}${r('vba',0,100,0,'شفافية الصندوق (٠ = بدون صندوق)')}${r('vbp',0,60,20,'هامش الصندوق')}${r('vbr',0,60,20,'استدارة زوايا الصندوق')}
${r('vws',0,60,0,'مسافة بين الكلمات')}${r('vto',10,100,100,'شفافية النص')}${r('vang',-20,20,0,'ميلان النص (درجات)')}</div></details>
<details class="vsec" data-vmx><summary>٩ · الخلفية المتقدمة</summary><div class="vbody">
${c('vovc','#0e1a2b','لون طبقة التعتيم')}${r('vbl',0,30,0,'تغبيش الخلفية')}${r('vbr2',30,170,100,'سطوع الخلفية')}${r('vgs',0,100,0,'تحويل الخلفية للأبيض والأسود')}${r('vvg',0,100,0,'تظليل الحواف (فينييت)')}
<label><input type="checkbox" id="vkb"> تقريب بطيء للخلفية طوال الفيديو (كين بيرنز)</label>${r('vkba',2,30,8,'مقدار التقريب')}</div></details>
<details class="vsec" data-vmx><summary>١٠ · سرعة الحركة وحركة الخروج</summary><div class="vbody">
${r('vsp',20,300,100,'سرعة حركة الدخول (١٠٠ = عادي)')}${r('vdl',0,30,0,'تأخير الظهور (بالعُشر ثانية)')}
<label>حركة خروج النص</label><select class="field" id="vxf" ${f}><option value="none">بدون</option><option value="fade">اختفاء تدريجي</option><option value="down">نزول مع اختفاء</option><option value="up">صعود مع اختفاء</option><option value="zoomout">تصغير مع اختفاء</option><option value="zoomin">تكبير مع اختفاء</option><option value="blur">تغبيش مع اختفاء</option><option value="left">خروج لليسار</option><option value="right">خروج لليمين</option></select>${r('vxd',2,20,5,'مدة الخروج (بالعُشر ثانية)')}
<div class="muted">زر «معاينة الحركة» في القسم ٤ يعرض الدخول ثم الخروج.</div></div></details>
<details class="vsec" data-vmx><summary>١١ · الإطار</summary><div class="vbody">
${c('vfc','#DDC99D','لون الإطار')}${r('vfw',1,12,3,'سُمك الإطار')}${r('vfm',1,12,4,'بُعد الإطار عن الحافة')}
<label>شكل الإطار</label><select class="field" id="vfs" ${f}><option value="single">خط واحد</option><option value="double">خطان</option></select><div class="muted">إظهار الإطار أو إخفاؤه من القسم ٥.</div></div></details>
<details class="vsec" data-vmx><summary>١٢ · أنماط جاهزة وحفظ إعداداتي</summary><div class="vbody">
<div class="muted">أنماط قريبة في الشكل من مقاطع شائعة، بخطوط مفتوحة الترخيص (ليست نسخًا لخط بعينه).</div>
<div class="toolbar" id="vpre"></div>
<div class="toolbar"><button class="btn sm" id="vsave" type="button">حفظ إعداداتي</button><button class="btn sm" id="vload" type="button">استرجاع إعداداتي</button><button class="btn sm" id="vreset" type="button">إعادة ضبط الكل</button></div><div class="muted" id="vsmsg"></div></div></details>`};

const mp4RemuxBytes=u8=>{
const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength),L=u8.length;
const u32=o=>dv.getUint32(o),u64=o=>dv.getUint32(o)*4294967296+dv.getUint32(o+4),tp=o=>String.fromCharCode(u8[o],u8[o+1],u8[o+2],u8[o+3]);
const kids=(s,e)=>{const r=[];let o=s;while(o+8<=e){let sz=u32(o);const t=tp(o+4);let h=8;if(sz===1){sz=u64(o+8);h=16}else if(sz===0)sz=e-o;if(sz<h||o+sz>e)break;r.push({t,s:o,h,e:o+sz});o+=sz}return r};
const find=(b,t)=>kids(b.s+b.h,b.e).find(k=>k.t===t),all=(b,t)=>kids(b.s+b.h,b.e).filter(k=>k.t===t);
const top=kids(0,L),moov=top.find(b=>b.t==='moov');if(!moov)throw new Error('no moov');
const moofs=top.filter(b=>b.t==='moof');if(!moofs.length)throw new Error('not fragmented');
const trex={};const mvex=find(moov,'mvex');if(mvex)all(mvex,'trex').forEach(b=>{const o=b.s+b.h;trex[u32(o+4)]={di:u32(o+8),dd:u32(o+12),ds:u32(o+16),df:u32(o+20)}});
const tr={};
all(moov,'trak').forEach(t=>{const tkhd=find(t,'tkhd'),id=u32(tkhd.s+tkhd.h+(u8[tkhd.s+tkhd.h]===1?20:12)),mdia=find(t,'mdia'),mdhd=find(mdia,'mdhd'),mv=u8[mdhd.s+mdhd.h]===1?1:0;tr[id]={box:t,id,ts:u32(mdhd.s+mdhd.h+(mv?20:12)),samples:[],hasCts:false};});
for(const mf of moofs){let prevEnd=-1;for(const tf of all(mf,'traf')){const th=find(tf,'tfhd'),o=th.s+th.h,fl=u32(o)&0xffffff,id=u32(o+4);let p=o+8,base=mf.s;const T=tr[id];if(!T)continue;const d=trex[id]||{di:1,dd:0,ds:0,df:0};let dd=d.dd,ds=d.ds,df=d.df;
if(fl&1){base=u64(p);p+=8}else if(!(fl&0x20000)&&prevEnd>=0)base=prevEnd;
if(fl&2)p+=4;if(fl&8){dd=u32(p);p+=4}if(fl&0x10){ds=u32(p);p+=4}if(fl&0x20){df=u32(p);p+=4}
let cur=base;
for(const tn of all(tf,'trun')){const q=tn.s+tn.h,ver=u8[q],f=u32(q)&0xffffff,n=u32(q+4);let r=q+8,off=cur;if(f&1){off=base+dv.getInt32(r);r+=4}let ff=null;if(f&4){ff=u32(r);r+=4}
for(let i=0;i<n;i++){let du=dd,sz=ds,fg=df,cts=0;if(f&0x100){du=u32(r);r+=4}if(f&0x200){sz=u32(r);r+=4}if(f&0x400){fg=u32(r);r+=4}else if(i===0&&ff!==null)fg=ff;if(f&0x800){cts=ver?dv.getInt32(r):u32(r);r+=4;if(cts)T.hasCts=true}
T.samples.push({o:off,z:sz,d:du,sync:!(fg&0x10000),c:cts});off+=sz}
cur=off}
prevEnd=cur}}
const w32=(a,v)=>a.push((v>>>24)&255,(v>>>16)&255,(v>>>8)&255,v&255);
const mk=(t,...parts)=>{let n=8;parts.forEach(p=>n+=p.length);const a=[];w32(a,n);for(const c of t)a.push(c.charCodeAt(0));const out=new Uint8Array(n);out.set(a);let o=8;parts.forEach(p=>{out.set(p,o);o+=p.length});return out};
const U=a=>Uint8Array.from(a);const full=(v,f,...x)=>{const a=[v,(f>>16)&255,(f>>8)&255,f&255];x.forEach(n=>w32(a,n>>>0));return U(a)};
const build=(base)=>{
let mvDur=0;const mvTs=u32(find(moov,'mvhd').s+find(moov,'mvhd').h+(u8[find(moov,'mvhd').s+find(moov,'mvhd').h]===1?20:12));
const traks=[];let pos=base;const chunks=[];
for(const id in tr){const T=tr[id];if(!T.samples.length)continue;const S=T.samples;let dur=0;S.forEach(s=>dur+=s.d);mvDur=Math.max(mvDur,Math.round(dur*mvTs/T.ts));
const stts=[];let ls=-1,cn=0;S.forEach(s=>{if(s.d===ls)cn++;else{if(cn)stts.push([cn,ls]);ls=s.d;cn=1}});stts.push([cn,ls]);
const sttsB=[];w32(sttsB,stts.length);stts.forEach(e=>{w32(sttsB,e[0]);w32(sttsB,e[1])});
const szB=[];w32(szB,0);w32(szB,S.length);S.forEach(s=>w32(szB,s.z));
const scB=[];w32(scB,1);w32(scB,1);w32(scB,1);w32(scB,1);
const myStart=pos;const offs=S.map(s=>{const p=pos;pos+=s.z;return p});
const coB=[];w32(coB,S.length);offs.forEach(p=>w32(coB,p));
chunks.push({T,S,start:myStart});
const mdia=find(T.box,'mdia'),minf=find(mdia,'minf'),stbl=find(minf,'stbl'),stsd=find(stbl,'stsd');
const sttsBox=mk('stts',U([0,0,0,0]),U(sttsB));
const sync=S.map((s,i)=>s.sync?i+1:0).filter(Boolean);
const list=[u8.slice(stsd.s,stsd.e),sttsBox];
if(T.hasCts){const cb=[];const cs=[];let lc=null,c2=0;S.forEach(s=>{if(s.c===lc)c2++;else{if(c2)cs.push([c2,lc]);lc=s.c;c2=1}});cs.push([c2,lc]);w32(cb,cs.length);cs.forEach(e=>{w32(cb,e[0]);w32(cb,e[1]>>>0)});list.push(mk('ctts',U([1,0,0,0]),U(cb)))}
if(sync.length&&sync.length<S.length){const sb=[];w32(sb,sync.length);sync.forEach(n=>w32(sb,n));list.push(mk('stss',U([0,0,0,0]),U(sb)))}
list.push(mk('stsc',U([0,0,0,0]),U(scB)),mk('stsz',U([0,0,0,0]),U(szB.slice(0))),mk('stco',U([0,0,0,0]),U(coB)));
const newStbl=mk('stbl',...list);
const mkids=kids(minf.s+minf.h,minf.e).filter(k=>k.t!=='stbl').map(k=>u8.slice(k.s,k.e));
const newMinf=mk('minf',...mkids,newStbl);
const md=find(mdia,'mdhd');const mdb=u8.slice(md.s,md.e);const mdv=mdb[8]===1;const mdv2=new DataView(mdb.buffer);
if(mdv){mdv2.setUint32(8+4+8+8+4,Math.floor(dur/4294967296));mdv2.setUint32(8+4+8+8+8,dur>>>0)}else mdv2.setUint32(8+4+4+4+4,dur>>>0);
const mdKids=kids(mdia.s+mdia.h,mdia.e).map(k=>k.t==='mdhd'?mdb:k.t==='minf'?newMinf:u8.slice(k.s,k.e));
const newMdia=mk('mdia',...mdKids);
const tk=find(T.box,'tkhd');const tb=u8.slice(tk.s,tk.e);const tv=new DataView(tb.buffer);const tdur=Math.round(dur*mvTs/T.ts);
if(tb[8]===1){tv.setUint32(8+4+8+8+4+4,Math.floor(tdur/4294967296));tv.setUint32(8+4+8+8+4+8,tdur>>>0)}else tv.setUint32(8+4+4+4+4+4,tdur>>>0);
const tKids=kids(T.box.s+T.box.h,T.box.e).filter(k=>k.t!=='edts').map(k=>k.t==='tkhd'?tb:k.t==='mdia'?newMdia:u8.slice(k.s,k.e));
traks.push(mk('trak',...tKids))}
const mh=find(moov,'mvhd'),hb=u8.slice(mh.s,mh.e),hv=new DataView(hb.buffer);
if(hb[8]===1){hv.setUint32(8+4+8+8+4,Math.floor(mvDur/4294967296));hv.setUint32(8+4+8+8+8,mvDur>>>0)}else hv.setUint32(8+4+4+4+4,mvDur>>>0);
const mKids=kids(moov.s+moov.h,moov.e).filter(k=>k.t!=='mvex'&&k.t!=='trak');
const mo=mk('moov',...mKids.map(k=>k.t==='mvhd'?hb:u8.slice(k.s,k.e)),...traks);
return {mo,chunks,end:pos}};
const ft=top.find(b=>b.t==='ftyp');const ftyp=mk('ftyp',new TextEncoder().encode('isom'),U([0,0,2,0]),new TextEncoder().encode('isomiso2mp41'));
const t0=build(0);const base=ftyp.length+t0.mo.length+8;const r=build(base);
if(r.mo.length!==t0.mo.length)throw new Error('size mismatch');
const mdatSize=r.end-base,out=new Uint8Array(base+mdatSize);out.set(ftyp,0);out.set(r.mo,ftyp.length);
const hd=[];w32(hd,mdatSize+8);out.set(hd,ftyp.length+r.mo.length);out.set([109,100,97,116],ftyp.length+r.mo.length+4);
for(const c of r.chunks){let p=c.start;for(const s of c.S){out.set(u8.subarray(s.o,s.o+s.z),p);p+=s.z}}
return out};
Pages.videomaker=async()=>{const Q=await needQ();const NAT=await loadScript('data/nature.js','NATURE').catch(()=>[]);const RCL=await loadScript('data/reciters.js','RECITERS').catch(()=>[]);const RMAP={"abdulbasit-abdulsamad": 51, "abdulbasit-abdulsamad-mujawwad": 51, "abdullah-juhani": 62, "abdullah-kamel": 267, "abdullah-kandari-r1": 202, "abdulrahman-oosi": 225, "adel-kalbani": 160, "ahmad-amer-r1": 203, "ahmad-humaid": 137, "ahmad-naina": 9, "ahmad-tarabulsi-r2": 201, "akram-alaqmi": 10, "bandar-baleela": 217, "dokali-alim-r1": 208, "hani-rifai": 89, "hatem-waer-r1": 163, "ibrahim-akhdar": 1, "idris-abkar": 12, "issa-sanankoua": 288, "jamaan-osaimi": 181, "jamal-abdullah-r1": 18, "khalid-jalil": 20, "khalid-mohanna-r1": 159, "khalid-qahtani-r1": 21, "laayoun-kouchi-r1": 16, "m-abdulbari-thubaiti-r1": 49, "m-abdullah-buaijan-r1": 58, "m-abdullah-khayyat-r1": 61, "m-abdulrahman-sudais-r1": 54, "m-ahmad-ajmi-r1": 5, "m-ahmad-masarawi-r2": 278, "m-ali-hudhaifi-r1": 74, "m-ibrahim-dosari-r1": 178, "m-mahmoud-husary-r3": 120, "m-mahmoud-sheimy-r1": 151, "m-muhammad-ayyub-r1": 109, "m-muhammad-jibreel-r1": 111, "m-muhammad-shareef-r1": 198, "m-mustafa-lahouni-r1": 126, "m-omar-kazabri-r1": 80, "m-rachid-belalia-r1": 27, "m-saad-ghamdi-r1": 30, "m-saud-shuraim-r1": 31, "m-yasser-qurashi-r1": 93, "maher-muaiqly": 102, "maher-muaiqly-mujawwad": 133, "mahmoud-banna": 121, "mahmoud-banna-mujawwad": 122, "mahmoud-husary": 118, "mahmoud-husary-mujawwad": 119, "mishary-alafasy": 123, "muftah-saltani": 129, "muhammad-abdullah-r2": 116, "muhammad-luhaidan": 107, "muhammad-minshawi": 112, "muhammad-muhaisni": 108, "muhammad-refaat": 241, "muhammad-shah": 110, "mustafa-azzawi-r1": 127, "mustafa-ismail": 125, "mustafa-ismail-mujawwad": 288, "nasser-qatami": 86, "noreen-siddiq": 138, "saber-abdelhakam": 39, "salah-bukhatir": 46, "tareq-daawob-r1": 212, "tawfeeq-sayegh-r1": 17, "wadee-yamani-r1": 219, "yassen-jazairi-r1": 14, "yasser-dosari": 92, "yasser-salama": 152, "zain-ahmad": 13};const MQR=(RCL.list||RCL).filter(r=>RMAP[r.key]);let bg=null,bgKind='',bgUrl='',busy=false,bgCredit='',logo=null;
let bgVid=null;
const killVid=()=>{const v=bgVid;bgVid=null;if(!v)return;try{v.pause()}catch(e){}try{v.removeAttribute('src');v.load()}catch(e){}try{v.remove()}catch(e){}if(bg===v)bg=null};
const makeVid=url=>{killVid();const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.volume=0;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('webkit-playsinline','');v.setAttribute('disablepictureinpicture','');v.preload='auto';v.loop=false;v.__vfn=0;v.__rfc=typeof v.requestVideoFrameCallback==='function';v.style.cssText='position:fixed;left:0;bottom:0;width:160px;height:90px;opacity:.01;pointer-events:none;z-index:0';document.body.appendChild(v);bgVid=v;
 v.addEventListener('ended',()=>{if(bg!==v)return;try{v.currentTime=0}catch(e){}v.play().catch(()=>{})});
 if(v.__rfc){const fr=()=>{if(bgVid!==v)return;v.__vfn++;v.requestVideoFrameCallback(fr)};v.requestVideoFrameCallback(fr)}
 v.src=url;return v};loadImg('img/icon-512.png').then(i=>{logo=i}).catch(()=>{});
 const OSI=await loadScript('data/egypt-index.js','EGYPT_INDEX').catch(()=>[]);
 const RAW=(RCL.list||RCL).filter(r=>r.server&&!RMAP[r.key]);
 let userFile=null,userData=null;
 const asrRun=async(file,onp)=>{
  const w=new Worker('js/asr-worker.js',{type:'module'});
  const wait=t=>new Promise((res,rej)=>{const h=e=>{const d=e.data||{};if(d.type===t){w.removeEventListener('message',h);res(d)}else if(d.type==='error'){w.removeEventListener('message',h);rej(new Error(d.message||'خطأ في التفريغ'))}};w.addEventListener('message',h)});
  w.addEventListener('message',e=>{const d=e.data||{};if(d.type==='progress')onp('تنزيل نموذج التفريغ '+d.pct+'%')});
  onp('تجهيز نموذج التفريغ…');w.postMessage({type:'init'});await wait('ready');
  onp('جارٍ قراءة الملف…');
  const ab=await file.arrayBuffer();const AC2=window.AudioContext||window.webkitAudioContext;const ac2=new AC2({sampleRate:16000});
  const b2=await ac2.decodeAudioData(ab);const len=Math.round(b2.duration*16000),ch0=b2.getChannelData(0);const mono=new Float32Array(len);
  for(let i=0;i<len;i++)mono[i]=ch0[Math.floor(i*b2.sampleRate/16000)]||0;
  try{ac2.close()}catch(e){}
  onp('جارٍ التفريغ… (الصوت '+Math.round(b2.duration)+' ثانية)');const t0=Date.now();
  const tA=Date.now();const tick=setInterval(()=>{onp('جارٍ التفريغ… '+Math.round((Date.now()-tA)/1000)+' ثانية')},500);
  const dp=wait('done');w.postMessage({type:'run',audio:mono},[mono.buffer]);
  const out=await dp;clearInterval(tick);const res={text:out.text};const asrSec=out.sec;try{w.terminate()}catch(e){}
  const nz=x=>x.replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064A\s]/g,' ').replace(/\s+/g,' ').trim();
  let txt=nz(res.text);const bas=nz('بسم الله الرحمن الرحيم');const bi=txt.indexOf(bas);if(bi===0)txt=txt.slice(bas.length).trim();else if(bi>0&&bi<25)txt=(txt.slice(0,bi)+' '+txt.slice(bi+bas.length)).trim();
  const T=txt.split(' ').filter(w=>w.length>1);
  const lv=(a,b)=>{const m=a.length,n=b.length;let p=new Array(n+1),c=new Array(n+1);for(let j=0;j<=n;j++)p[j]=j;for(let i=1;i<=m;i++){c[0]=i;for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));const t=p;p=c;c=t}return p[n]};
  const sm=(a,b)=>{if(a===b)return 1;if(a.length>=3&&b.length>=3&&(a.startsWith(b)||b.startsWith(a)))return .6;
   const d=lv(a,b),mx=Math.max(a.length,b.length);
   if(a.length>=4&&b.length>=4&&d<=2)return 1-d/(mx+2);
   if(mx<=3&&d<=1)return .5;
   if(a.length>=5&&b.length>=5&&d<=3)return Math.max(.35,1-d/(mx+2));
   return 0};
  const sur=Q[+($('#vs1').value||1)-1];
  const cov=sur.ayahs.map(ay=>{const ws=nz(ay).split(' ').filter(w=>w.length>1);if(!ws.length)return 0;let hit=0;
   ws.forEach(w=>{for(let k=0;k<T.length;k++){const sv=sm(w,T[k]);if(sv>0){hit+=sv;break}}});return hit/ws.length});
  const TH=0.28;let a=-1,b=-1;
  cov.forEach((c,i)=>{if(c>=TH){if(a<0)a=i;b=i}});
  if(a<0){let mi=0;cov.forEach((c,i)=>{if(c>cov[mi])mi=i});a=b=mi}
  let sum=0;for(let i=a;i<=b;i++)sum+=cov[i];
  const conf=(b-a+1)?sum/(b-a+1):0;
  return {text:res.text,tokens:T.length,sn:(+($('#vs1').value)||1),name:sur.name,ayah:a+1,endAyah:b+1,sc:conf,asrSec,dur:b2.duration};
 };
 const pageSplit=ay=>{const out=[];let cur='';ay.forEach((t,idx)=>{const pc=t+' ﴿'+AR(idx+1)+'﴾ ';if(cur&&(cur+pc).length>210){out.push(cur.trim());cur=''}cur+=pc});if(cur.trim())out.push(cur.trim());return out||['']};
 app.innerHTML=crumbs([['صانع فيديو القرآن']])+`<h2 class="sec">صانع فيديو القرآن</h2><style>.vsec{border:1px solid var(--gold);border-radius:10px;margin:8px 0;padding:0 10px;background:rgba(255,255,255,.03)}.vsec>summary{cursor:pointer;font-weight:bold;padding:10px 0;color:var(--gold)}.vsec[open]>summary{border-bottom:1px solid rgba(221,201,157,.3);margin-bottom:6px}.vbody{padding-bottom:10px}.vsub{margin:8px 0}.vsub>summary{cursor:pointer;padding:6px 0}.vbody label{display:block;margin-top:8px}</style><details class="vsec"><summary>تعليمات وحدود (اضغط للقراءة)</summary><div class="vbody notice">اختر مصدر الخلفية: صورة أو فيديو من جهازك (تملك حق استخدامه)، اختر السورة والآيات والخط، ثم اضغط «إنشاء». يتم كل شيء داخل متصفحك ولا يُرفع ملفك لأي خادم. حدود صريحة: <b>١)</b> التسجيل يجري بزمن حقيقي، أي أن فيديو مدته دقيقة يستغرق دقيقة، ويجب إبقاء هذه الصفحة مفتوحة وظاهرة. <b>٢)</b> صيغة الملف تحددها المتصفح (WebM في الغالب، وMP4 إن دعمه). <b>٣)</b> التلاوة الصوتية من everyayah.com أو mp3quran.net وتحتاج إنترنت، وإن تعذر جلبها يُصنع الفيديو صامتًا ويُخبرك الموقع بذلك. <b>٤)</b> متصفحات الآيفون القديمة لا تدعم التسجيل. النص من مصحف المدينة (حفص).</div></details>
 <div class="dash" style="grid-template-columns:minmax(0,1fr) 380px"><div style="text-align:center"><canvas id="vc" width="540" height="960" style="max-width:100%;max-height:48vh;border:1px solid var(--gold);border-radius:12px;background:#0e1a2b"></canvas><div id="vs" class="muted"></div><progress id="vp" value="0" max="100" style="width:80%;display:none"></progress><div id="vo"></div></div>
 <div class="card"><div class="muted" style="margin-bottom:6px">الخطوات: ١) الخلفية ٢) السورة والصوت ٣) النص والخط ٤) اضغط «إنشاء الفيديو». باقي الأقسام اختيارية.</div><div class="toolbar"><button class="btn gold" id="vgo">إنشاء الفيديو</button></div><details class="vsec" open><summary>١ · الخلفية</summary><div class="vbody"><div class="toolbar" id="vbt" style="gap:14px"><b>مصدر الخلفية:</b><label style="margin:0"><input type="radio" name="vbt" value="i" checked> صورة</label><label style="margin:0"><input type="radio" name="vbt" value="v"> فيديو</label></div><input type="file" id="vf" accept="image/*" class="field"><div class="muted" id="vfn">لم تُختر صورة: تُستخدم خلفية كحلية.</div><div id="vbi"><label>أو اختر خلفية جاهزة (مناظر طبيعية، ${NAT.length} صورة)</label><select class="field" id="vnat" style="width:100%"><option value="">— بدون —</option>${[...new Set(NAT.map(n=>n.g))].map(g=>`<optgroup label="${g}">${NAT.map((n,i)=>[n,i]).filter(z=>z[0].g===g).map(z=>`<option value="${z[1]}">${g} ${AR(z[0].n)}</option>`).join("")}</optgroup>`).join("")}</select><div class="toolbar"><button class="btn sm" id="vrand" type="button">🎲 خلفية عشوائية</button></div><div class="muted" id="vcred" style="font-size:.8rem"></div></div><label>تعتيم الخلفية</label><input type="range" id="vov" min="0" max="85" value="45" style="width:100%"></div></details><details class="vsec" open><summary>٢ · السورة والآيات والصوت</summary><div class="vbody"><select class="field" id="vs1" style="width:100%">${Q.map(q=>`<option value="${q.n}">${AR(q.n)}. ${q.name}</option>`).join('')}</select><div class="toolbar"><label>من</label><input class="field" id="va" type="number" min="1" value="1" style="width:80px"><label>إلى</label><input class="field" id="vb" type="number" min="1" value="1" style="width:80px"></div>
 <select class="field" id="vr" style="width:100%"><option value="">بدون صوت (صامت)</option><option value="usr">صوت من جهازك (بعد التفريغ)</option><optgroup label="قرّاء كاملون (آية بآية)">${VR.map(r=>`<option value="${r[0]}">${r[1]}</option>`).join('')}</optgroup><optgroup label="قرّاء الموقع (من mp3quran)">${MQR.map(r=>`<option value="mq:${r.key}">${r.name}${r.riwaya&&!/حفص/.test(r.riwaya)?' - '+r.riwaya:''}</option>`).join('')}</optgroup><optgroup label="قرّاء الموقع (سورة كاملة بدون مزامنة)">${RAW.map(r=>`<option value="raw:${r.key}">${r.name}${r.riwaya&&!/حفص/.test(r.riwaya)?' - '+r.riwaya:''}</option>`).join('')}</optgroup><optgroup label="دولة التلاوة (سورة كاملة بدون مزامنة)">${(OSI.list||OSI).map(r=>`<option value="os:${r.key}">${r.name}</option>`).join('')}</optgroup></select><select class="field" id="vost" style="width:100%;display:none;margin-top:6px"></select><div style="margin-top:10px;padding:10px;border:1px dashed rgba(201,162,75,.5);border-radius:12px"><label style="display:block;margin-bottom:6px"><b>أو صوت من جهازك</b> — اختر السورة فوق الأول، بعدين اختار ملف تلاوة (mp3/m4a/wav) والموقع يفرّغه ويطلّع «من آية كام لآية كام» جوه السورة دي ويعمل الفيديو</label><input type="file" id="vfile" accept="audio/*" style="width:100%"><div class="toolbar" style="margin-top:6px"><button class="btn sm" type="button" id="vasr">فرّغ الصوت وحدّد الآيات</button><span id="vasrs" class="muted" style="font-size:.8rem"></span></div><div id="vres" class="muted" style="font-size:.82rem;margin-top:4px"></div></div><label>مدة كل آية بدون صوت (ثوانٍ)</label><input class="field" id="vd" type="number" min="3" max="30" value="6" style="width:80px"></div></details><details class="vsec" ><summary>٣ · النص والخط</summary><div class="vbody"><select class="field" id="vf2" style="width:100%"><optgroup label="خطوط تطابق أسماء الخطوط المطلوبة">${FONTS.slice(0,FREQ).map(f=>`<option value="${f[0]}">${f[1]}</option>`).join('')}</optgroup><optgroup label="خطوط أخرى">${FONTS.slice(FREQ).map(f=>`<option value="${f[0]}">${f[1]}</option>`).join('')}</optgroup></select><label>لون النص</label><input type="color" id="vcol" value="#ffffff"><label>حجم الخط</label><input type="range" id="vsc" min="30" max="220" value="100" style="width:100%"><details class="vsub"><summary>تحكم متقدم في موضع النص</summary>${TXC("v")}</details></div></details><details class="vsec" ><summary>٤ · حركة ظهور الآية</summary><div class="vbody"><select class="field" id="vfx" style="width:100%"><option value="fade">ظهور تدريجي (افتراضي)</option><option value="none">بدون حركة</option><option value="up">صعود من الأسفل</option><option value="down">نزول من الأعلى</option><option value="right">دخول من اليمين</option><option value="left">دخول من اليسار</option><option value="zoomin">تكبير تدريجي</option><option value="zoomout">تصغير تدريجي</option><option value="bounce">ارتداد</option><option value="rotate">دوران خفيف</option><option value="blur">من ضبابي إلى واضح</option><option value="wipe">كشف من اليمين لليسار</option><option value="wipedown">كشف من الأعلى للأسفل</option><option value="sync">كتابة تدريجية مع التلاوة</option><option value="pulse">نبض هادئ</option><option value="words">كلمة بكلمة</option><option value="type">حرف بحرف (آلة كاتبة)</option><option value="flip">قلب أفقي</option><option value="glow">توهج ذهبي</option>${VMX_FXOPT()}</select><div class="toolbar"><button class="btn sm" id="vfxp" type="button">▶ معاينة الحركة</button></div></div></details><details class="vsec" ><summary>٥ · الشعار والإطار والترويسة</summary><div class="vbody"><div class="toolbar"><label><input type="checkbox" id="vst" checked> اسم الموقع في الأعلى</label><label><input type="checkbox" id="vsr" checked> اسم السورة ورقم الآية في الأسفل</label><label><input type="checkbox" id="vfr" checked> الإطار الذهبي حول الفيديو</label><label><input type="checkbox" id="vlg"> عرض شعار الموقع (بدل اسم الموقع) - ألغِ التحديد لإزالته</label></div><label>حجم الشعار</label><input type="range" id="vls" min="6" max="45" value="16" style="width:100%"><label>مكان الشعار: أعلى ↔ أسفل</label><input type="range" id="vly" min="-45" max="45" value="0" style="width:100%"><label>مكان الشعار: يسار ↔ يمين</label><input type="range" id="vlx" min="-45" max="45" value="0" style="width:100%"><label>السحب بالإصبع/الماوس على الفيديو يحرّك:</label><select class="field" id="vdt" style="width:100%"><option value="t">النص</option><option value="l">الشعار</option></select></div></details><details class="vsec" ><summary>٦ · مقاس الفيديو</summary><div class="vbody"><label>المقاس</label><select class="field" id="vz" style="width:100%">${VZH}</select>
 </div></details>${VMX_UI()}</div></div>`;
 let x=$('#vc').getContext('2d');const cv=$('#vc'),st=m=>$('#vs').textContent=m;let gT=0,LC=null,BC=null;
 const isCustom=()=>!!($('#vm2')&&$('#vm2').checked);
 const cLines=()=>$('#vtx').value.split('\n').map(s=>s.trim()).filter(Boolean);
 const pa=()=>isCustom()?Math.min(Math.max(1,cLines().length),Math.max(1,+($('#vpi').value||1))):lim()[0];
 const slideOf=i=>{const f=$('#vft').value.trim();if(isCustom())return [cLines()[i-1]||'اكتب نصك هنا',f];const q=Q[+$('#vs1').value-1];return [`${q.ayahs[i-1]} ﴿${AR(i)}﴾`,f||`سورة ${q.name} · الآية ${AR(i)}`]};
 const fw=()=>nearW($('#vf2').value,+$('#vwt').value||400);
 const lay=(w,h)=>{if(!LC){LC=document.createElement('canvas');BC=document.createElement('canvas')}if(LC.width!==w||LC.height!==h){LC.width=BC.width=w;LC.height=BC.height=h}return [LC.getContext('2d'),BC.getContext('2d')]};
 const hexRgb=h=>{const n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255].join(',')};
 const tOpts=()=>{const o={font:$('#vf2').value,weight:fw(),color:$('#vcol').value,scale:+$('#vsc').value/100,shadow:$('#vsh').checked,align:'center',...txo('v')};o.shc=$('#vshc').value;o.shb=+$('#vshb').value/100;o.shx=+$('#vshx').value/100;o.shy=+$('#vshy').value/100;if($('#vgr').checked)o.color2=$('#vcol2').value;const sw=+$('#vsw').value;if(sw>0)o.stroke={c:$('#vsk').value,w:sw/100};const ba=+$('#vba').value;if(ba>0)o.box={c:$('#vbc').value,a:ba/100,pad:+$('#vbp').value/100,r:+$('#vbr').value/100};o.ws=+$('#vws').value/100;o.op=+$('#vto').value/100;o.ang=+$('#vang').value*Math.PI/180;return o};
 const bmpFx=(f,t,dur,w,h,draw,text)=>{const L=x;const [,Bx]=lay(w,h);Bx.setTransform(1,0,0,1,0,0);Bx.globalAlpha=1;Bx.globalCompositeOperation='source-over';if('filter' in Bx)Bx.filter='none';Bx.clearRect(0,0,w,h);Bx.direction='rtl';Bx.textAlign='center';x=Bx;try{draw(text)}finally{x=L}L.save();try{BMP[f](L,BC,t,w,h)}finally{L.restore()}};
 const lim=()=>{if(isCustom()){return[1,Math.max(1,cLines().length)]}const n=Q[+$('#vs1').value-1].ayahs.length;$('#va').max=$('#vb').max=n;let a=Math.min(n,Math.max(1,+$('#va').value||1)),b=Math.min(n,Math.max(a,+$('#vb').value||a));$('#va').value=a;$('#vb').value=b;return[a,b]};
 const fxDraw=(t,dur,w,h,draw,text)=>{const f=$('#vfx').value,E=u=>{u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,3)},B=u=>{u=Math.max(0,Math.min(1,u));const c=1.70158;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)},e=E(t/.8);if(BMP[f]){bmpFx(f,t,dur,w,h,draw,text);return}x.save();const cx=w/2,cy=h/2;
  if(f==='none'){}
  else if(f==='fade'){x.globalAlpha=Math.min(1,t/.8)}
  else if(f==='up'){x.globalAlpha=e;x.translate(0,(1-e)*h*.08)}
  else if(f==='down'){x.globalAlpha=e;x.translate(0,-(1-e)*h*.08)}
  else if(f==='right'){x.globalAlpha=e;x.translate((1-e)*w*.18,0)}
  else if(f==='left'){x.globalAlpha=e;x.translate(-(1-e)*w*.18,0)}
  else if(f==='zoomin'){x.globalAlpha=e;const k=.6+.4*e;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(f==='zoomout'){x.globalAlpha=e;const k=1.5-.5*e;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(f==='bounce'){x.globalAlpha=Math.min(1,t/.25);const k=Math.max(.01,B(t/.9));x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(f==='rotate'){x.globalAlpha=e;x.translate(cx,cy);x.rotate((1-e)*-.2);x.scale(.8+.2*e,.8+.2*e);x.translate(-cx,-cy)}
  else if(f==='blur'){x.globalAlpha=e;if('filter' in x)x.filter='blur('+Math.round((1-e)*14)+'px)'}
  else if(f==='wipe'||f==='wipedown'||f==='sync'){const u=f==='sync'?Math.min(1,t/Math.max(.8,dur-.4)):E(t/1.4);x.beginPath();if(f==='wipedown')x.rect(0,0,w,h*u);else x.rect(w*(1-u),0,w*u+1,h);x.clip()}
  else if(f==='pulse'){x.globalAlpha=Math.min(1,t/.35);const k=1+.025*Math.sin(t*3);x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy)}
  else if(f==='flip'){x.globalAlpha=Math.min(1,t/.3);x.translate(cx,cy);x.scale(Math.max(.02,E(t/.9)),1);x.translate(-cx,-cy)}
  else if(f==='glow'){x.globalAlpha=Math.min(1,t/.5);if('filter' in x)x.filter='drop-shadow(0 0 '+Math.round(8+8*Math.sin(t*3))+'px #DDC99D)'}
  let tx=text;
  if(f==='words'){const W=text.split(' ');const n=Math.max(1,Math.min(W.length,Math.ceil(W.length*t/Math.max(.8,dur*.7))));tx=W.slice(0,n).join(' ')}
  else if(f==='type'){const C=[...text];const n=Math.max(1,Math.min(C.length,Math.ceil(C.length*t/Math.max(.8,dur*.7))));tx=C.slice(0,n).join('')}
  draw(tx);x.restore()};
 const frame=(text,src,t,dur)=>{const w=cv.width,h=cv.height,g=$('#vhc').value,mn=Math.min(w,h);
  x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';if('filter' in x)x.filter='none';
  x.fillStyle='#0e1a2b';x.fillRect(0,0,w,h);
  x.save();if('filter' in x)x.filter=`blur(${Math.round(+$('#vbl').value*w/540)}px) brightness(${+$('#vbr2').value}%) grayscale(${+$('#vgs').value}%)`;
  if(bg){if($('#vkb').checked){const k=1+(+$('#vkba').value/100)*gT;x.translate(w/2,h/2);x.scale(k,k);x.translate(-w/2,-h/2)}cover(x,bg,w,h)}else{const gr=x.createLinearGradient(0,0,w*.4,h);gr.addColorStop(0,'#0e1a2b');gr.addColorStop(1,'#0e1a2b');x.fillStyle=gr;x.fillRect(0,0,w,h)}
  x.restore();
  x.fillStyle=`rgba(${hexRgb($('#vovc').value)},${+$('#vov').value/100})`;x.fillRect(0,0,w,h);
  const vg=+$('#vvg').value;if(vg>0){const gr=x.createRadialGradient(w/2,h/2,mn*.25,w/2,h/2,Math.hypot(w,h)/2);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${vg/100})`);x.fillStyle=gr;x.fillRect(0,0,w,h)}
  const m=mn*(+$('#vfm').value/100);if($('#vfr').checked){x.strokeStyle=$('#vfc').value;const lw=Math.max(1,+$('#vfw').value*mn/540);x.lineWidth=lw;x.strokeRect(m,m,w-2*m,h-2*m);if($('#vfs').value==='double'){x.lineWidth=Math.max(1,lw/2);const i=m+lw*3;x.strokeRect(i,i,w-2*i,h-2*i)}}
  x.direction='rtl';x.textAlign='center';const hs=+$('#vhs').value/100;
  if($('#vlg').checked){if(logo){const ls=mn*(+$('#vls').value/100),lx=w/2+(+$('#vlx').value/100)*w,ly=h*.08+(+$('#vly').value/100)*h;x.save();x.beginPath();x.arc(lx,ly,ls/2,0,Math.PI*2);x.clip();x.drawImage(logo,lx-ls/2,ly-ls/2,ls,ls);x.restore();x.strokeStyle=g;x.lineWidth=Math.max(2,ls*.03);x.beginPath();x.arc(lx,ly,ls/2,0,Math.PI*2);x.stroke()}}
  else if($('#vst').checked&&$('#vht').value.trim()){x.font=`bold ${Math.round(mn*.036*hs)}px Cairo, sans-serif`;x.fillStyle=g;x.fillText($('#vht').value.trim(),w/2,h*.08)}
  const [Lx]=lay(w,h);Lx.setTransform(1,0,0,1,0,0);Lx.globalAlpha=1;Lx.globalCompositeOperation='source-over';if('filter' in Lx)Lx.filter='none';Lx.clearRect(0,0,w,h);Lx.direction='rtl';Lx.textAlign='center';
  const sp=Math.max(.2,(+$('#vsp').value||100)/100),dl=(+$('#vdl').value||0)/10;const tt=Math.max(0,t-dl)*sp,dd=Math.max(.8,dur-dl)*sp;
  const P=x;x=Lx;try{fxDraw(tt,dd,w,h,tx=>drawBlock(x,w,h,tx,tOpts()),text)}finally{x=P}
  const xf=$('#vxf').value,xd=Math.max(.2,(+$('#vxd').value||5)/10);let k=0;if(xf!=='none'&&dur<90)k=cl((t-(dur-xd))/xd);
  P.save();if(k>0){const e=k*k*(3-2*k);P.globalAlpha=1-e;if(xf==='down')P.translate(0,e*h*.08);else if(xf==='up')P.translate(0,-e*h*.08);else if(xf==='left')P.translate(-e*w*.2,0);else if(xf==='right')P.translate(e*w*.2,0);else if(xf==='zoomout'||xf==='zoomin'){const z=xf==='zoomout'?1-.3*e:1+.3*e;P.translate(w/2,h/2);P.scale(z,z);P.translate(-w/2,-h/2)}else if(xf==='blur'&&'filter' in P)P.filter='blur('+Math.round(e*14*w/540)+'px)'}
  P.drawImage(LC,0,0);P.restore();
  if($('#vsr').checked&&src){x.font=`${Math.round(mn*.032*hs)}px Cairo, sans-serif`;x.fillStyle=g;x.fillText(src,w/2,h*.93)}
  if(bgCredit){x.font=`${Math.round(mn*.02)}px Cairo, sans-serif`;x.fillStyle='rgba(255,255,255,.85)';x.direction='ltr';x.fillText(bgCredit,w/2,h*.972);x.direction='rtl'}};
 const prev=async()=>{gT=0;const a=pa(),q=Q[+$('#vs1').value-1];const [w,h]=$('#vz').value.split('x').map(Number);cv.width=w;cv.height=h;await loadFont($('#vf2').value,fw());frame(...slideOf(a),99,99)};
 ['#vs1','#va','#vb','#vf2','#vcol','#vsc','#vov','#vz','#voy','#vox','#vwd','#vlh','#vfx','#vst','#vsr','#vfr','#vlg','#vls','#vly','#vlx'].forEach(i=>{$(i).addEventListener('input',()=>{if(!busy){if(i==='#vs1'){$('#va').value=1;$('#vb').value=1}prev()}})});
 const useNat=async i=>{const n=NAT[i];if(!n){return}try{const im=await loadImg(n.src);if(bgUrl){URL.revokeObjectURL(bgUrl);bgUrl=''}killVid();bg=im;bgKind='i';bgCredit=`Photo: ${n.by} · ${n.lic} · Wikimedia Commons`;$('#vfn').textContent='الخلفية: '+n.g+' '+AR(n.n);$('#vcred').innerHTML='صورة: '+esc(n.by)+' · '+esc(n.lic)+' · <a href="'+esc(n.page)+'" target="_blank" rel="noopener">ويكيميديا كومنز</a>. يُكتب اسم المصوّر والترخيص أسفل الفيديو.';if(!busy)prev()}catch(e){$('#vs').textContent='تعذر تحميل الصورة (تحقق من الاتصال).'}};
 $('#vfxp').onclick=async()=>{if(busy)return;const a=pa(),q=Q[+$('#vs1').value-1];const [w,h]=$('#vz').value.split('x').map(Number);cv.width=w;cv.height=h;await loadFont($('#vf2').value,fw());const t0=performance.now();await new Promise(r=>{const k=()=>{const t=window._fxT!=null?window._fxT:(performance.now()-t0)/1000;if(window._fxT!=null){frame(...slideOf(a),t,3.2);r();return}frame(...slideOf(a),t,3.2);if(t<3.2&&!busy)requestAnimationFrame(k);else r()};k()});if(!busy&&window._fxT==null)prev()};
 $('#vnat').onchange=e=>{if(e.target.value==='')return;useNat(+e.target.value)};$('#vrand').onclick=()=>{if(!NAT.length)return;const i=Math.floor(Math.random()*NAT.length);$('#vnat').value=i;useNat(i)};
 txWire('v',cv,()=>{if(!busy)prev()});$('#vf').onchange=e=>{const f=e.target.files[0];if(!f)return;bgCredit='';$('#vcred').textContent='';$('#vnat').value='';if(bgUrl)URL.revokeObjectURL(bgUrl);bgUrl=URL.createObjectURL(f);$('#vfn').textContent='الخلفية: '+f.name;const wantV=($('#vbt input:checked')||{}).value==='v';if(wantV!==f.type.startsWith('video')){st(wantV?'اخترت «فيديو» لكن الملف ليس فيديو. اختر ملف فيديو أو غيّر المصدر إلى «صورة».':'اخترت «صورة» لكن الملف فيديو. غيّر المصدر إلى «فيديو» أو اختر صورة.');$('#vf').value='';$('#vfn').textContent=wantV?'لم يُختر فيديو: تُستخدم خلفية كحلية.':'لم تُختر صورة: تُستخدم خلفية كحلية.';return}st('');if(f.type.startsWith('video')){const v=makeVid(bgUrl);v.onloadedmetadata=()=>{$('#vfn').textContent='الخلفية: '+f.name+(isFinite(v.duration)?' (فيديو، '+Math.floor(v.duration/60)+':'+String(Math.round(v.duration%60)).padStart(2,'0')+'). بلا حد لطول فيديو الخلفية: يتكرر تلقائيًا إن كان أقصر من الفيديو الناتج، ويُقصّ مع نهاية الصوت إن كان أطول.':'')};v.onloadeddata=()=>{bg=v;bgKind='v';v.play().catch(()=>{});prev()};v.onerror=()=>st('تعذر قراءة الفيديو (الصيغة غير مدعومة في هذا المتصفح)')}else{killVid();const im=new Image();im.onload=()=>{bg=im;bgKind='i';prev()};im.onerror=()=>st('تعذر قراءة الصورة');im.src=bgUrl}};
 document.querySelectorAll('#vbt input').forEach(r=>r.onchange=()=>{const v=r.value==='v';if(!r.checked)return;$('#vf').accept=v?'video/*':'image/*';$('#vf').value='';killVid();if(bgUrl){try{URL.revokeObjectURL(bgUrl)}catch(e){}bgUrl=''}bg=null;bgKind='';bgCredit='';$('#vcred').textContent='';$('#vnat').value='';st('');$('#vbi').style.display=v?'none':'';$('#vfn').textContent=v?'لم يُختر فيديو: تُستخدم خلفية كحلية. لا حد لطول الفيديو.':'لم تُختر صورة: تُستخدم خلفية كحلية.';prev()});
 $('#vr').addEventListener('change',async()=>{const sel=$('#vost');if(!sel)return;const v=$('#vr').value;
  if(!v.startsWith('os:')){sel.style.display='none';sel.innerHTML='';return}
  const k=v.slice(3);sel.style.display='';sel.innerHTML='<option>جارٍ تحميل التلاوات…</option>';
  try{const arr=await loadScript('data/egypt/'+k+'.js','EGYPT_'+k.replace(/-/g,'_').toUpperCase());
   sel.innerHTML=arr.slice(0,500).map((t,idx)=>`<option value="${k}|${idx}">${esc((t.s&&Q[t.s-1]?('سورة '+Q[t.s-1].name):(t.t||'تلاوة')).slice(0,64))}${t.d?' — '+AR(Math.round(t.d/60))+':'+AR(String(Math.round(t.d%60)).padStart(2,'0')):''}</option>`).join('');
  }catch(e){sel.innerHTML='<option>تعذر تحميل التلاوات</option>'}});
 $('#vasr').onclick=async()=>{const f=$('#vfile').files&&$('#vfile').files[0];if(!f){$('#vasrs').textContent='اختر ملف صوت أولًا.';return}
  const stt=m=>{$('#vasrs').textContent=m};$('#vasr').disabled=true;$('#vres').textContent='';userFile=f;userData=null;
  try{const r=await asrRun(f,stt);userData=r;
   $('#vres').innerHTML='<b>'+esc(r.name)+': من آية '+AR(r.ayah)+' إلى آية '+AR(r.endAyah)+'</b> · الثقة '+AR(Math.round(r.sc*100))+'% · كلمات '+AR(r.tokens)+' · التفريغ '+AR(Math.round(r.asrSec))+' ثانية · الصوت '+AR(Math.round(r.dur))+' ثانية<br><span class="muted">لو الأرقام مش مظبوطة عدّلها في «من / إلى» فوق.</span><details style="margin-top:4px"><summary style="cursor:pointer">النص المفرّغ</summary><div style="font-size:.78rem">'+esc(r.text||'')+'</div></details>';
   if($('#va'))$('#va').value=r.ayah;if($('#vb'))$('#vb').value=r.endAyah;
   const vr=$('#vr');if(vr)vr.value='usr';
   stt('تم. اختار «صوت من جهازك» في قائمة الصوت واضغط إنشاء الفيديو.');
  }catch(e){stt('تعذر التفريغ: '+(e&&e.message||e))}finally{$('#vasr').disabled=false}};
 const vqa=location.search.match(/[?&]vmqa=([^&]+)/);
 if(vqa){setTimeout(async()=>{const stt=t=>{document.title='VMQA:'+t;const d=document.getElementById('vmqal')||(()=>{const e=document.createElement('div');e.id='vmqal';e.style.cssText='position:fixed;top:0;left:0;z-index:99999;background:#000;color:#0f0;font:14px monospace;padding:6px';document.body.appendChild(e);return e})();d.textContent=t};
  try{const v=decodeURIComponent(vqa[1]);const vr=$('#vr');vr.value=v;vr.dispatchEvent(new Event('change'));stt('selected '+v);
   await new Promise(r=>setTimeout(r,1500));
   const mi=location.search.match(/[?&]vmi=(\d+)/);if(mi&&$('#vost')&&$('#vost').options[+mi[1]]){$('#vost').selectedIndex=+mi[1]}
   const vz=$('#vz');if(vz&&vz.options.length){vz.selectedIndex=0}
   stt('track '+($('#vost')?$('#vost').value:'-'));
   $('#vgo').click();
   const t0=Date.now();const w=setInterval(()=>{const a=document.querySelector('#vo a[href]');if(a){clearInterval(w);stt('OK '+a.getAttribute('download'))}else if(Date.now()-t0>240000){clearInterval(w);stt('FAIL '+($('#vo').textContent||document.body.textContent||'').replace(/\s+/g,' ').slice(0,200))}},2000);
  }catch(e){stt('ERR '+e.message)}},1200)}
 $('#vgo').onclick=async()=>{if(busy)return;if(!window.MediaRecorder||!cv.captureStream){st('هذا المتصفح لا يدعم تسجيل الفيديو من الصفحة (MediaRecorder). جرّب كروم أو إيدج أو فايرفوكس على الكمبيوتر.');return}
  busy=true;$('#vgo').disabled=true;$('#vo').innerHTML='';const [a,b]=lim(),q=Q[+$('#vs1').value-1];const rec=isCustom()?'':$('#vr').value;await loadFont($('#vf2').value,fw());const [w,h]=$('#vz').value.split('x').map(Number);cv.width=w;cv.height=h;
  const items=[];let audioOk=false,note='';const AC=window.AudioContext||window.webkitAudioContext;let ac=null,dest=null;
  const trimBuf=(ac,buf)=>{try{const n=buf.length,sr=buf.sampleRate,ch=buf.numberOfChannels,W=Math.round(.01*sr),TS=.03,TE=.008,nw=Math.floor(n/W);const pk=new Float32Array(nw);for(let c=0;c<ch;c++){const d=buf.getChannelData(c);for(let w=0;w<nw;w++){let m=pk[w];for(let j=w*W,e=j+W;j<e;j++){const v=d[j]<0?-d[j]:d[j];if(v>m)m=v}pk[w]=m}}let a=0;while(a<nw&&pk[a]<TS)a++;let z=nw-1;while(z>0&&pk[z]<TE)z--;if(a>=z)return buf;const st=Math.max(0,a*W-Math.round(.03*sr)),en=Math.min(n,(z+1)*W+Math.round(.04*sr));const len=en-st;if(len<sr*.3)return buf;const o=ac.createBuffer(ch,len,sr);const fo=Math.min(len,Math.round(.03*sr)),fi=Math.min(len,Math.round(.01*sr));for(let c=0;c<ch;c++){const src=buf.getChannelData(c),dst=o.getChannelData(c);for(let k=0;k<len;k++)dst[k]=src[st+k];for(let k=0;k<fo;k++)dst[len-1-k]*=k/fo;for(let k=0;k<fi;k++)dst[k]*=k/fi}return o}catch(e){return buf}};
  const mqc={};const getMq=async(key,i)=>{const R=(RCL.list||RCL).find(z=>z.key===key);if(!mqc[key]){const rid=RMAP[key];const tj=await fetch('https://www.mp3quran.net/api/v3/ayat_timing?surah='+q.n+'&read='+rid).then(r=>r.json());if(!Array.isArray(tj)||!tj.some(x=>x.ayah>0))throw new Error('لا توجد بيانات توقيت الآيات لهذه السورة عند هذا القارئ');const hd=await fetch(R.server+p3(q.n)+'.mp3',{method:'HEAD'}).catch(()=>null);const sz=hd&&+hd.headers.get('content-length')||0;if(sz>32e6)throw new Error('ملف السورة كبير ('+Math.round(sz/1e6)+' ميجا) ولا يتحمله الموبايل. اختر سورة أقصر أو قارئًا من قائمة القرّاء الكاملين');const raw=await (await fetch(R.server+p3(q.n)+'.mp3')).arrayBuffer();const full=await new Promise((res,rej)=>{const pr=ac.decodeAudioData(raw,res,rej);if(pr&&pr.catch)pr.catch(rej)});mqc[key]={tj,full}}const {tj,full}=mqc[key];const t=tj.find(x=>x.ayah===i);if(!t)throw new Error('آية '+i+' بدون توقيت');const sr=full.sampleRate,st0=Math.max(0,Math.round(t.start_time/1000*sr)),en=Math.min(full.length,Math.round(t.end_time/1000*sr)),len=en-st0;if(len<sr*.2)throw new Error('مقطع الآية قصير جدًا');const o=ac.createBuffer(full.numberOfChannels,len,sr);for(let c=0;c<full.numberOfChannels;c++)o.getChannelData(c).set(full.getChannelData(c).subarray(st0,en));return o};
  const getAyah=async i=>{let err;for(let k=0;k<3;k++){try{const c=new AbortController();const to=setTimeout(()=>c.abort(),30000);const r=await fetch(`https://everyayah.com/data/${rec}/${p3(q.n)}${p3(i)}.mp3`,{signal:c.signal});clearTimeout(to);if(!r.ok)throw new Error('http '+r.status);return await r.arrayBuffer()}catch(e){err=e;await new Promise(r=>setTimeout(r,700*(k+1)))}}throw err};
  if(rec&&(b-a+1)>60){note='المدى طويل ('+(b-a+1)+' آية): قد يفشل على الموبايل بسبب الذاكرة. الأفضل 60 آية أو أقل في الفيديو الواحد. ';}
  if(rec==='usr'){try{if(!userFile)throw new Error('اختر ملف صوت من جهازك أولًا واضغط «فرّغ الصوت»');ac=new AC();st('جارٍ قراءة الصوت…');
    const ab=await userFile.arrayBuffer();const bf=await new Promise((res,rej)=>{const pp=ac.decodeAudioData(ab,res,rej);if(pp&&pp.catch)pp.catch(rej)});
    const tb=trimBuf(ac,bf);const sn=userData?userData.sn:(+($('#vs1').value)||1);
    const ra=Math.max(1,Math.min(+($('#va').value)||1,Q[sn-1].ayahs.length)),rb=Math.max(ra,Math.min(+($('#vb').value)||ra,Q[sn-1].ayahs.length));
    const pgs=pageSplit(Q[sn-1].ayahs.slice(ra-1,rb));
    items.push({i:1,buf:tb,d:Math.max(.4,tb.duration-.08),pages:pgs,sn,label:sn?('سورة '+Q[sn-1].name):'صوت من جهازك'});audioOk=true;
   }catch(e){note+='تعذر قراءة الصوت ('+(e&&e.message||e)+').';items.length=0;if(ac){try{ac.close()}catch(_){}ac=null}}}
  const special=rec.startsWith('raw:')||rec.startsWith('os:')||rec==='usr';
  if(special){try{ac=new AC();st('جارٍ جلب التلاوة…');
    let src='',label='',sn=0;
    if(rec.startsWith('raw:')){const key=rec.slice(4);const r=(RCL.list||RCL).find(x=>x.key===key);sn=q.n;src=r.server+((r.alt&&r.alt[sn])||String(sn).padStart(3,'0'))+'.mp3';label='سورة '+q.name}
    else{const pr=($('#vost').value||'').split('|');const k=pr[0],idx=+pr[1];const arr=await loadScript('data/egypt/'+k+'.js','EGYPT_'+k.replace(/-/g,'_').toUpperCase());const t=arr[idx];if(!t)throw new Error('اختر التلاوة أولًا');src=t.u;sn=t.s||0;label=sn?('سورة '+Q[sn-1].name):(t.t||'تلاوة')}
    const rr=await fetch(src);if(!rr.ok)throw new Error('http '+rr.status);
    const raw=await rr.arrayBuffer();
    const buf=await new Promise((res,rej)=>{const pp=ac.decodeAudioData(raw,res,rej);if(pp&&pp.catch)pp.catch(rej)});
    const tb=trimBuf(ac,buf);const pgs=sn?pageSplit(Q[sn-1].ayahs):[label];
    items.push({i:1,buf:tb,d:Math.max(.4,tb.duration-.08),pages:pgs,sn,label});audioOk=true;
  }catch(e){note+='تعذر جلب التلاوة ('+(e&&e.message||e)+') فصُنع الفيديو صامتًا. جرّب تلاوة أخرى.';items.length=0;if(ac){try{ac.close()}catch(_){}ac=null}}}
  if(rec&&!special){try{ac=new AC();st('جارٍ جلب التلاوة…');
    for(let i=a;i<=b;i++){st(`جارٍ جلب التلاوة… آية ${AR(i)} (${AR(i-a+1)}/${AR(b-a+1)})`);let buf;if(rec.startsWith('mq:')){buf=await getMq(rec.slice(3),i)}else{const raw=await getAyah(i);buf=await new Promise((res,rej)=>{const p=ac.decodeAudioData(raw,res,rej);if(p&&p.catch)p.catch(rej)})}const tb=trimBuf(ac,buf);items.push({i,buf:tb,d:Math.max(.3,tb.duration-.08)})}audioOk=true}catch(e){note+='تعذر جلب التلاوة ('+(e&&e.message||e)+') فصُنع الفيديو صامتًا. جرّب قارئًا آخر أو أعد المحاولة.';items.length=0;if(ac)ac.close();ac=null}}
  if(!items.length){const d=(isCustom()?+$('#vcd').value:+$('#vd').value)||6;for(let i=a;i<=b;i++)items.push({i,d})}
  const total=items.reduce((s,z)=>s+z.d,0);
  if(total>1800){st('مدة الفيديو الناتج '+Math.round(total/60)+' دقيقة وهي أكثر من الحد الأقصى (٣٠ دقيقة) لأن التسجيل يتم داخل المتصفح. قلّل عدد الآيات أو قسّم الفيديو لأجزاء.');if(ac)try{ac.close()}catch(e){}busy=false;$('#vgo').disabled=false;$('#vp').style.display='none';prev();return}
  let wl=null;try{if(navigator.wakeLock)wl=await navigator.wakeLock.request('screen')}catch(e){}
  const mimeAll=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];const mimes=mimeAll.filter(m=>MediaRecorder.isTypeSupported(m));if(!mimes.length)mimes.push('');
  const tryOrder=[];[mimes[0],...mimes.filter(m=>m.split('/')[1].slice(0,3)!==(mimes[0]||'x/xxx').split('/')[1].slice(0,3))].forEach(m=>{if(m!==undefined&&!tryOrder.includes(m))tryOrder.push(m)});
  let blob=null,type='',attempt=0,vok=false;
  for(const mime of tryOrder.slice(0,2)){attempt++;
  if(ac&&ac.state==='closed'){ac=new AC()}
  const stream=cv.captureStream(30);const vt=stream.getVideoTracks()[0];
  if(ac){dest=ac.createMediaStreamDestination();dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t))}
  let mr;try{mr=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:Math.min(8e6,Math.max(total>600?6e5:1.2e6,Math.min(w*h*6,1.1e9/Math.max(total,1))))}:{})}catch(e){continue}
  const chunks=[];mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const done=new Promise(r=>mr.onstop=r);
  if(bgKind==='v'&&bg){try{if(bg.readyState<2)await new Promise(r=>{const to=setTimeout(r,3000);bg.addEventListener('loadeddata',()=>{clearTimeout(to);r()},{once:true})});bg.currentTime=0;bg.play().catch(()=>{})}catch(e){}}
  const vwd={ct:-1,t:performance.now(),n:-1,tn:performance.now()};const vidTick=()=>{const v=bgVid;if(!v||bg!==v)return;const now=performance.now(),ct=v.currentTime;if(ct!==vwd.ct){vwd.ct=ct;vwd.t=now}if(v.__rfc&&v.__vfn!==vwd.n){vwd.n=v.__vfn;vwd.tn=now}const stuck=(now-vwd.t>1500)||(v.__rfc&&now-vwd.tn>1500);if(v.ended||(isFinite(v.duration)&&v.duration>0&&ct>=v.duration-.04)){try{v.currentTime=0}catch(e){}v.play().catch(()=>{});vwd.ct=-1;vwd.n=-1;return}if(stuck){try{v.pause()}catch(e){}try{v.currentTime=Math.max(0,Math.min(ct+.02,(isFinite(v.duration)&&v.duration>1?v.duration:2)-.06))}catch(e){}v.play().catch(()=>{});vwd.ct=-1;vwd.n=-1}};
mr.start(500);const t0=performance.now();if(ac){await ac.resume();let when=ac.currentTime+.3;items.forEach(z=>{const s=ac.createBufferSource();s.buffer=z.buf;s.connect(dest);s.start(when);when+=z.d})}
  $('#vp').style.display='';
  await new Promise(res=>{const tick=()=>{const t=(performance.now()-t0)/1000-(ac?.3:0);if(t>=total){res();return}let acc=0,k=0;for(;k<items.length-1&&t>=acc+items[k].d;k++)acc+=items[k].d;const z=items[k];gT=Math.max(0,t)/total;if(z.pages){const prr=Math.min(.9999,Math.max(0,(t-acc)/z.d)),pii=Math.floor(prr*z.pages.length);frame(z.pages[pii],(z.sn?('سورة '+Q[z.sn-1].name):(z.label||''))+' · '+AR(pii+1)+' / '+AR(z.pages.length),Math.max(0,t-acc),z.d)}else frame(...slideOf(z.i),Math.max(0,t-acc),z.d);vidTick();if(vt&&vt.requestFrame)try{vt.requestFrame()}catch(e){}$('#vp').value=Math.max(0,t)/total*100;st(`جارٍ التسجيل${attempt>1?' (محاولة بصيغة أخرى)':''}… ${Math.round(Math.max(0,t))} / ${Math.round(total)} ثانية. أبقِ الصفحة مفتوحة وأبقِ الشاشة شغالة.`);setTimeout(tick,1000/30)};tick()});
  mr.stop();await done;stream.getTracks().forEach(t=>t.stop());
  type=(mr.mimeType||mime||'video/webm').split(';')[0];blob=new Blob(chunks,{type});
  vok=await new Promise(res=>{if(blob.size<2000)return res(false);const v=document.createElement('video');v.muted=true;v.preload='metadata';const to=setTimeout(()=>res(false),8000);v.onloadedmetadata=()=>{clearTimeout(to);res(v.videoWidth>0&&v.videoHeight>0)};v.onerror=()=>{clearTimeout(to);res(false)};v.src=URL.createObjectURL(blob)});
  if(vok&&type.includes('mp4')&&blob.size<3e8){try{const fx=new Blob([mp4RemuxBytes(new Uint8Array(await blob.arrayBuffer()))],{type:'video/mp4'});const ok2=await new Promise(res=>{const v=document.createElement('video');v.muted=true;v.preload='metadata';const to=setTimeout(()=>res(false),8000);v.onloadedmetadata=()=>{clearTimeout(to);res(v.videoWidth>0&&isFinite(v.duration)&&v.duration>total*.5)};v.onerror=()=>{clearTimeout(to);res(false)};v.src=URL.createObjectURL(fx)});if(ok2)blob=fx}catch(e){}}
  if(vok)break;note+='المحاولة '+AR(attempt)+' لم تُنتج فيديو صالحًا، جرّبنا صيغة أخرى. '}
  if(wl)try{wl.release()}catch(e){}
  if(ac)try{ac.close()}catch(e){}if(bgKind==='v')bg.pause();
  if(!blob||!vok){st('فشل إنشاء الفيديو في هذا المتصفح (الناتج بلا صورة). جرّب مقاسًا أصغر أو مدى أقصر أو متصفح كروم حديث.');$('#vp').style.display='none';busy=false;$('#vgo').disabled=false;prev();return}
  const ext=type.includes('mp4')?'mp4':'webm',url=URL.createObjectURL(blob);
  $('#vo').innerHTML=`<video controls src="${url}" style="max-width:100%;max-height:50vh;margin-top:8px"></video><div><a class="btn gold" download="amal-quran-video.${ext}" href="${url}">تنزيل الفيديو (${ext.toUpperCase()}، ${(blob.size/1048576).toFixed(1)} ميغابايت)</a> <button class="btn" id="vsh" type="button">مشاركة (واتساب / فيسبوك)</button></div>`;$('#vsh').onclick=()=>shareMenu({title:'فيديو قرآني',text:'فيديو قرآني من موقع مَآب',file:async()=>new File([blob],'amal-quran-video.'+ext,{type:blob.type||type})});
  st((audioOk?'تم الإنشاء مع التلاوة.':'تم الإنشاء بدون صوت.')+' '+note);$('#vp').style.display='none';busy=false;$('#vgo').disabled=false;prev()};
 /* ---- video maker v2 wiring ---- */
 {const ctl=()=>[...app.querySelectorAll('.card input,.card select,.card textarea')].filter(e=>e.id&&/^v/.test(e.id)&&!['file','button'].includes(e.type)&&!['vnat','vf'].includes(e.id));
 const val=e=>(e.type==='checkbox'||e.type==='radio')?e.checked:e.value;
 const setV=(id,v)=>{const e=$('#'+id);if(!e)return;if(e.type==='checkbox'||e.type==='radio')e.checked=!!v;else e.value=v};
 const DEF={};ctl().forEach(e=>DEF[e.id]=val(e));
 const modeUpd=()=>{const c=isCustom();$('#vcw').style.display=c?'':'none';const s2=$('#vs1').closest('details');if(s2)s2.style.display=c?'none':''};
 const refresh=()=>{modeUpd();wn();if(!busy)prev()};
 const wn=()=>{const f=$('#vf2').value,ws=FW[f];$('#vwn').textContent=ws&&ws.length>1?'الأوزان المتاحة لهذا الخط: '+ws.join('، ')+' (يُستخدم الأقرب لما اخترت).':'هذا الخط له وزن واحد فقط.'};
 $('#vm1').onchange=$('#vm2').onchange=refresh;
 app.querySelectorAll('[data-vmx] input,[data-vmx] select,[data-vmx] textarea').forEach(e=>e.addEventListener('input',()=>{if(e.type==='radio')return;if(!busy)prev()}));
 $('#vf2').addEventListener('input',wn);wn();
 $('#vfx').addEventListener('change',()=>{if(!busy)$('#vfxp').click()});
 const apply=(m)=>{Object.keys(DEF).forEach(k=>setV(k,DEF[k]));Object.keys(m||{}).forEach(k=>setV(k,m[k]));refresh()};
 const PRE=[['قرآني أبيض',{vf2:'Amiri Quran',vcol:'#ffffff',vfx:'fade'}],
  ['ذهبي كلاسيكي',{vf2:'Aref Ruqaa',vcol:'#f2d479',vfx:'glow',vfs:'double'}],
  ['كريمي رفيع',{vf2:'Lateef',vwt:300,vcol:'#f3e6c4',vfx:'focus',vsc:115,vov:50}],
  ['نيون مضيء',{vf2:'Reem Kufi',vcol:'#ffffff',vfx:'flicker',vshc:'#DDC99D',vshb:60,vovc:'#000000',vov:60}],
  ['سينمائي',{vf2:'Amiri Quran',vcol:'#ffffff',vfx:'spot',vkb:true,vvg:60,vov:55,vxf:'fade'}],
  ['ترجمة سفلية (نص مكتوب)',{vm2:true,vm1:false,vf2:'Tajawal',vwt:700,vcol:'#ffffff',vsk:'#000000',vsw:12,vsc:55,voy:32,vfx:'fade',vst:false,vsr:false,vfr:false,vov:20}]];
 const pb=$('#vpre');PRE.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='btn sm';b.textContent=p[0];b.onclick=()=>apply(p[1]);pb.appendChild(b)});
 $('#vreset').onclick=()=>{apply({});$('#vsmsg').textContent='تمت إعادة الضبط.'};
 $('#vsave').onclick=()=>{const o={};ctl().forEach(e=>o[e.id]=val(e));LS.set('vmset',o);$('#vsmsg').textContent='تم حفظ إعداداتك على هذا الجهاز.'};
 $('#vload').onclick=()=>{const o=LS.get('vmset',null);if(!o){$('#vsmsg').textContent='لا توجد إعدادات محفوظة بعد.';return}apply(o);$('#vsmsg').textContent='تم استرجاع إعداداتك.'};
 modeUpd();}
 prev()};

/* ---------------- Old Egyptian recitation school ---------------- */
Pages.oldschool=async()=>{const D=await loadScript('data/old-egyptian.js','OLDEG'),Q=await needQ(),IX=await loadScript('data/egypt-index.js','EGYPT_INDEX');
 const old={};D.list.forEach(r=>old[norm(r.name)]=r);
 let who='all',qs='',open={},q2={},page={};
 const cache={},LISTS={};
 const getTracks=async key=>{if(cache[key])return cache[key];const g='EGYPT_'+key.replace(/-/g,'_').toUpperCase();const arr=await loadScript('data/egypt/'+key+'.js',g);cache[key]=arr;return arr};
 const gid=key=>'EGYPT_'+key.replace(/-/g,'_').toUpperCase();
 const arCount=x=>(String(x||'').match(/[\u0600-\u06FF]/g)||[]).length;
 const lbl=t=>t.s&&Q[t.s-1]?'<b>سورة '+esc(Q[t.s-1].name)+'</b>':'<b>تلاوة</b>';
 const clean=(t,s,recName)=>{let x=String(t||'').replace(/[0-9A-Fa-f]{4,}/g,' ').replace(/[A-Za-z]{2,}/g,' ').replace(/\d+/g,' ').replace(/[._]+/g,' ').replace(/\s+/g,' ').trim();const nm=s&&Q[s-1]?norm(Q[s-1].name):'';const rw=new Set(String(recName||'').split(/\s+/).map(norm).filter(Boolean));x=x.split(/\s+/).filter(w=>{const n=norm(w);if(!n)return false;if(rw.has(n))return false;if(nm&&nm.includes(n))return false;if(['سوره','تلاوه','تحميل','باقه','الشيخ','القارئ','رحمه','من','ايه'].indexOf(n)>=0)return false;return true}).join(' ').trim();if(arCount(x)<3)return '';return x.length>46?x.slice(0,46).replace(/\s\S*$/,'')+'…':x};
app.innerHTML=crumbs([['القرّاء','reciters.html'],['دولة التلاوة']])+`<section class="os-sec">
 <header class="os-hero"><span class="os-kicker">قسم مستقل · كل قارئ بسوراته</span>
  <p class="os-lead">أبو العينين شعيشع، البهتيمي، الشعشاعي، عبد العظيم زاهر، محمد الصيفي وغيرهم من قرّاء دولة التلاوة. اضغط على أي قارئ تظهر تلاواته تحته، واختر أي تلاوة لتشغيلها أو تنزيلها.</p>
  <div class="os-stats"><span>تشغيل وتنزيل لكل تلاوة</span><span>بحث بالاسم والحرف</span></div></header>
 <div class="os-tools"><input class="field" id="oq" type="search" placeholder="ابحث باسم القارئ…" aria-label="ابحث باسم القارئ">
  <div class="os-alpha" id="oc"><button class="btn sm gold" data-w="all">الكل</button>${[...new Set(IX.map(r=>norm(r.name).charAt(0)))].sort((x,y)=>x.localeCompare(y,'ar')).map(c=>`<button class="btn sm" data-w="a:${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
 <div id="og" class="os-list-wrap"></div>
 <div class="notice" style="margin-top:12px"><b>لم نجد له تسجيلًا:</b> ${D.missing.map(m=>esc(m[0])+' ('+esc(m[1])+')').join(' · ')}</div></section>
 <style>
.os-hero{background:linear-gradient(135deg,#fbf7ee,#f3ead6);border:1px solid rgba(201,162,75,.45);border-radius:16px;padding:14px 16px;margin:2px 0 12px;position:relative;overflow:hidden}
.os-hero:before{content:"";position:absolute;inset-inline-end:-40px;top:-40px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,75,.18),transparent 70%)}
.os-kicker{display:inline-block;font-size:.72rem;letter-spacing:.06em;color:#8a6d1f;border:1px solid rgba(201,162,75,.5);border-radius:999px;padding:3px 10px;background:#fff}
.os-hero h1{margin:8px 0 6px;font-size:1.5rem}
.os-lead{margin:0;color:#5b5344;font-size:.92rem;line-height:1.9;max-width:62ch}
.os-stats{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.os-stats span{font-size:.78rem;background:#fff;border:1px solid rgba(201,162,75,.35);border-radius:999px;padding:4px 12px;color:#6b5a2a}
.os-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}
.os-tools .field{flex:1;min-width:200px}
.os-alpha{display:flex;flex-wrap:wrap;gap:6px}
.os-alpha .btn{min-width:34px;padding:4px 8px}
.os-list-wrap{display:flex;flex-direction:column;gap:8px}
.os-item{background:#fff;border:1px solid rgba(201,162,75,.35);border-radius:14px;overflow:hidden}
.os-head{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;background:none;border:0;cursor:pointer;font-family:inherit;text-align:right}
.os-head:hover{background:#fdf9f0}
.os-item.open .os-chev{transform:rotate(180deg)}
.os-chev{flex:none;color:#8a6d1f;font-size:.9rem;transition:transform .18s}
.os-panel{padding:0 12px 12px}
.os-panel[hidden]{display:none}
.os-item .os-t b{font-size:.98rem}
.os-item .os-t em{display:block;font-style:normal;font-size:.74rem;color:#8a8172;margin-top:2px}
.os-card{background:#fff;border:1px solid rgba(201,162,75,.35);border-radius:14px;padding:12px;box-shadow:0 2px 10px rgba(120,100,50,.05)}
.os-top{display:flex;gap:10px;align-items:center;margin-bottom:8px}
.os-ava{flex:none;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#0e1a2b,#2a3b57);color:#EADFC4;font-family:Amiri,serif;font-size:1.2rem}
.os-t{flex:1;min-width:0}
.os-t h3{margin:0;font-size:1rem}
.os-sub{display:block;font-size:.74rem;color:#8a8172;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.os-c{flex:none;font-size:.74rem;color:#8a6d1f;background:#fbf6ea;border:1px solid rgba(201,162,75,.4);border-radius:999px;padding:3px 9px}
.os-link{display:block;font-size:.78rem;color:#8a6d1f;text-decoration:underline;text-underline-offset:3px;margin:4px 0}
.os-note{font-size:.76rem;color:#8a8172;background:#faf6ee;border:1px dashed rgba(201,162,75,.5);border-radius:10px;padding:8px;margin-top:6px}
.os-list{display:flex;flex-direction:column;gap:4px;margin-top:6px}
.os-load{font-size:.78rem;color:#9a9182;padding:6px 2px}
.os-empty{font-size:.8rem;color:#9a9182}
.os-row{display:flex;gap:8px;align-items:center;padding:5px 6px;border-radius:9px;background:#fdfbf6;border:1px solid #efe7d6}
.os-p,.os-d{flex:none;width:26px;height:26px;border-radius:8px;border:1px solid rgba(201,162,75,.45);background:#fff;color:#8a6d1f;cursor:pointer;font-size:.72rem;display:grid;place-items:center;padding:0;font-family:inherit}
.os-n{flex:1;min-width:0;font-size:.82rem;display:flex;flex-direction:column;line-height:1.5}
.os-n b{font-weight:700}
.os-n em{font-style:normal;font-size:.72rem;color:#8a8172;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.os-more{margin-top:8px;width:100%;border-radius:9px;border:1px dashed rgba(201,162,75,.6);background:#fff;color:#8a6d1f;font-family:inherit;font-size:.78rem;padding:6px;cursor:pointer}
@media(max-width:700px){.os-hero{padding:12px}.os-head{padding:10px}}
 </style>
<style>
#egp{position:fixed;inset-inline:0;bottom:0;z-index:78;display:none;
  background:linear-gradient(180deg,#0d1830,#14243f);border-top:1px solid rgba(201,162,75,.75);
  box-shadow:0 -12px 34px rgba(0,0,0,.5);direction:rtl;font-family:inherit}
#egp.on{display:block}
#egp,#egp *{transform:none!important}
#egp[data-mb-rv]{opacity:1!important}
#egp .egp-in{max-width:1080px;margin:auto;padding:8px 12px calc(8px + env(safe-area-inset-bottom));
  display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,420px) auto;align-items:center;gap:8px 12px}
#egp .egp-meta{min-width:0;display:flex;align-items:baseline;gap:7px;line-height:1.5;overflow:hidden}
#egp .egp-meta b{font-size:.95rem;font-weight:700;color:#F6F1E4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}
#egp .egp-meta span{font-size:.78rem;color:#b9c3d2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1 1 auto}
#egp audio{width:100%;height:38px;display:block;min-width:0}
#egp .egp-ctl{display:flex;align-items:center;gap:6px;flex-wrap:nowrap}
#egp .egp-ctl button,#egp .egp-x{width:34px;height:34px;flex:none;border-radius:10px;cursor:pointer;
  border:1px solid rgba(201,162,75,.4);background:rgba(255,255,255,.05);color:#F6F1E4;
  font-size:.95rem;line-height:1;display:grid;place-items:center;font-family:inherit;padding:0}
#egp .egp-ctl button:hover{border-color:rgba(201,162,75,.8);background:rgba(255,255,255,.1)}
#egp .egp-ctl button[aria-pressed="true"]{background:rgba(201,162,75,.24);border-color:#c9a24b;color:#fff}
#egp .egp-ctl button:disabled{opacity:.35;cursor:default}
#egp .egp-x{border-radius:50%;border-color:rgba(201,162,75,.55);font-size:.9rem}
#egp select{height:34px;border-radius:10px;background:rgba(255,255,255,.05);color:#F6F1E4;
  border:1px solid rgba(201,162,75,.4);font-family:inherit;font-size:.78rem;padding:0 6px;cursor:pointer}
@media (max-width:700px){
  #egp .egp-in{grid-template-columns:minmax(0,1fr) auto;gap:6px 10px}
  #egp .egp-meta{grid-column:1;grid-row:1}
  #egp .egp-x{grid-column:2;grid-row:1;width:30px;height:30px}
  #egp audio{grid-column:1/-1;grid-row:2;height:32px}
  #egp .egp-ctl{grid-column:1/-1;grid-row:3;justify-content:space-between;gap:4px;margin-top:-2px}
  #egp .egp-ctl button{width:32px;height:32px}
  #egp select{height:32px}
}
#egp .egp-pp,#egp .egp-bar{display:none}
#egp .egp-m{width:34px;height:34px;flex:none;border-radius:10px;cursor:pointer;border:1px solid rgba(201,162,75,.4);background:rgba(255,255,255,.05);color:#F6F1E4;font-size:1rem;line-height:1;display:grid;place-items:center;font-family:inherit;padding:0}
#egp .egp-m:hover{border-color:rgba(201,162,75,.8);background:rgba(255,255,255,.1)}
#egp.mini{background:linear-gradient(180deg,#0d1830,#132138);border-top:1px solid rgba(201,162,75,.6)}
#egp.mini .egp-in{grid-template-columns:minmax(0,1fr) auto auto auto;grid-template-rows:auto 3px;gap:5px 8px;padding:7px 10px calc(7px + env(safe-area-inset-bottom));align-items:center}
#egp.mini .egp-meta{grid-area:1/1/2/2;grid-column:1;grid-row:1}
#egp.mini .egp-pp{grid-area:1/2/2/3;grid-column:2;grid-row:1}
#egp.mini .egp-m{grid-area:1/3/2/4;grid-column:3;grid-row:1}
#egp.mini .egp-x{grid-area:1/4/2/5;grid-column:4;grid-row:1}
#egp.mini .egp-bar{grid-area:2/1/3/5;grid-column:1/-1;grid-row:2}
#egp.mini audio,#egp.mini .egp-ctl,#egp.mini .egp-meta span{display:none}
#egp.mini .egp-meta b{font-size:.85rem}
#egp.mini .egp-pp{display:grid;width:30px;height:30px;flex:none;border-radius:50%;cursor:pointer;border:1px solid rgba(201,162,75,.55);background:rgba(255,255,255,.06);color:#F6F1E4;font-size:.85rem;line-height:1;place-items:center;font-family:inherit;padding:0}
#egp.mini .egp-bar{display:block;height:4px;border-radius:3px;background:rgba(255,255,255,.16);overflow:hidden}
#egp.mini .egp-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c9a24b,#e6cf95);transition:width .25s linear}
#egp.mini .egp-m,#egp.mini .egp-x{width:30px;height:30px}
@media (max-width:700px){
  #egp.mini .egp-in{grid-template-columns:minmax(0,1fr) auto auto auto;grid-template-rows:auto 3px;gap:5px 7px}
}
</style>
 <div id="egp" role="region" aria-label="مشغل التلاوة"><div class="egp-in">
  <div class="egp-meta"><b id="egps">التلاوة</b><span id="egpr"></span></div>
  <div class="egp-ctl">
   <button type="button" data-eg="prev" aria-label="التلاوة السابقة">⏮</button>
   <button type="button" data-eg="next" aria-label="التلاوة التالية">⏭</button>
   <select id="egpspeed" aria-label="سرعة التشغيل"><option value="0.75">٠٫٧٥×</option><option value="1" selected>١×</option><option value="1.25">١٫٢٥×</option><option value="1.5">١٫٥×</option><option value="1.75">١٫٧٥×</option></select>
   <button type="button" data-eg="rep" aria-label="تكرار التلاوة" aria-pressed="false">↻</button>
   <button type="button" data-eg="dl" aria-label="تنزيل التلاوة">⬇</button>
   <button type="button" data-eg="sh" aria-label="مشاركة التلاوة">⤴</button>
  </div>
  <audio id="egau" controls preload="none"></audio>
  <button class="egp-pp" id="egpp" type="button" aria-label="تشغيل أو إيقاف">⏸</button>
  <div class="egp-bar"><i id="egpb"></i></div>
  <button class="egp-m" id="egpm" type="button" aria-label="تصغير المشغل" aria-expanded="true">⌄</button>
  <button class="egp-x" id="egpx" type="button" aria-label="إغلاق المشغل">✕</button>
 </div></div>
 <div id="og"></div>
 <div class="notice" style="margin-top:12px"><b>لم نجد له تسجيلًا:</b> ${D.missing.map(m=>esc(m[0])+' ('+esc(m[1])+')').join(' · ')}</div>`;
 let letter='all',shown={};
 const fmtD=d=>{if(!d)return '';const m=Math.floor(d/60),ss=Math.floor(d%60);return AR(m)+':'+AR(String(ss).padStart(2,'0'))};
 const rowsOf=(k,list,n)=>{const rn=(IX.find(x=>x.key===k)||{}).name||'';return list.slice(0,n).map(t=>{const i=(cache[k]||[]).indexOf(t);const c=clean(t.t,t.s,rn);const du=fmtD(t.d);
  const head=t.s&&Q[t.s-1]?'سورة '+esc(Q[t.s-1].name):'تلاوة '+AR(i+1);
  const sub=(c&&norm(c)!==norm(Q[(t.s||0)-1]?Q[(t.s||0)-1].name:''))?c:du;
  return `<div class="os-row"><button type="button" class="os-p" data-play="${k}:${i}" aria-label="تشغيل">▶</button><span class="os-n"><b>${head}</b>${sub?'<em>'+esc(sub)+'</em>':''}</span><button type="button" class="os-d" data-dl="${k}:${i}" aria-label="تنزيل التلاوة">⬇</button></div>`}).join('')};
 const fillRows=k=>{const box=document.querySelector('[data-list="'+k+'"]');if(!box)return;
  const tr=cache[k]||[];const f=norm(qs);const list=tr.filter(t=>!f||norm(t.t).includes(f)||(t.s&&norm(Q[t.s-1]?Q[t.s-1].name:'').includes(f)));
  const n=shown[k]||8;
  box.innerHTML=list.length?rowsOf(k,list,n):'<div class="os-empty">لا تلاوات مطابقة.</div>';
  const cnt=document.querySelector('[data-c="'+k+'"]');if(cnt)cnt.textContent=AR(tr.length);
  const more=document.querySelector('[data-more="'+k+'"]');if(more){const rest=list.length-n;more.hidden=rest<=0;more.textContent='المزيد ('+AR(rest)+')'}};
 const renderPanel=async k=>{
  const panel=document.querySelector('[data-panel="'+k+'"]');if(!panel)return;
  const list=panel.querySelector('[data-list]');if(!list)return;
  if(!cache[k]){list.innerHTML='<div class="os-load">جارٍ تحميل التلاوات…</div>';
   try{await getTracks(k)}catch(e){list.innerHTML='<div class="os-empty">تعذر تحميل التلاوات.</div>';return}}
  fillRows(k)};
 const closeAll=()=>{document.querySelectorAll('.os-item.open').forEach(x=>{x.classList.remove('open');const pn=x.querySelector('[data-panel]');if(pn)pn.hidden=true;const h=x.querySelector('.os-head');if(h)h.setAttribute('aria-expanded','false')})};
 const toggleItem=async k=>{
  const item=document.querySelector('[data-item="'+k+'"]');if(!item)return;
  const panel=item.querySelector('[data-panel]');const head=item.querySelector('.os-head');
  if(item.classList.contains('open')){item.classList.remove('open');panel.hidden=true;head.setAttribute('aria-expanded','false');return}
  closeAll();item.classList.add('open');panel.hidden=false;head.setAttribute('aria-expanded','true');
  await renderPanel(k);
  const r=item.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)item.scrollIntoView({block:'nearest'})};
 const draw=()=>{const all=IX.filter(r=>letter==='all'||norm(r.name).charAt(0)===letter);
  let L=all.filter(r=>!qs||norm(r.name).includes(norm(qs)));if(!L.length&&qs)L=all;
  $('#og').innerHTML=L.map(r=>{const o=old[norm(r.name)];const lo=!!(o&&o.linksOnly);const kind=(o&&o.kind)?o.kind:(r.note||'تسجيلات منتقاة');
   const ext=`${o&&o.page?`<a class="os-link" href="${esc(o.page)}" target="_blank" rel="noopener">صفحة القارئ في إسلام ويب ↗</a>`:''}${o&&o.links?o.links.map(l=>`<a class="os-link" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join(''):''}`;
   return `<article class="os-item" data-item="${r.key}">
    <button class="os-head" type="button" data-toggle="${r.key}" aria-expanded="false" aria-controls="osp-${r.key}">
     <span class="os-ava" aria-hidden="true">${esc(r.name.charAt(0))}</span>
     <span class="os-t"><b>${esc(r.name)}</b><em>${esc(kind)}${r.p?' · غير مكتملة':''}</em></span>
     <span class="os-chev" aria-hidden="true">▾</span>
    </button>
    <div class="os-panel" id="osp-${r.key}" data-panel="${r.key}" hidden>
     ${ext}
     ${lo?'<div class="os-note">روابط خارجية فقط: التلاوات تُفتح عند المصدر ولا تُشغَّل داخل الموقع.</div>':`<div class="os-list" data-list="${r.key}"></div><button class="os-more" type="button" data-more="${r.key}" hidden>المزيد</button>`}
    </div></article>`}).join('')||'<div class="notice">لا نتائج.</div>'};
 draw();
 $('#oq').oninput=e=>{qs=e.target.value.trim();draw()};
 $('#oc').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const w=b.dataset.w;letter=w==='all'?'all':w.slice(2);$$('#oc .btn').forEach(x=>x.classList.toggle('gold',x===b));draw()};
 $('#og').onclick=e=>{const tg=e.target.closest('[data-toggle]'),pl=e.target.closest('[data-play]'),d=e.target.closest('[data-dl]'),m=e.target.closest('[data-more]');
  if(m){const k=m.dataset.more;shown[k]=(shown[k]||8)+20;fillRows(k);return}
  if(pl){const [k,i]=pl.dataset.play.split(':');const tr=cache[k]||[];const t=tr[+i];if(!t)return;const s=t.s?('سورة '+Q[t.s-1].name):clean(t.t,t.s,IX.find(x=>x.key===k)?IX.find(x=>x.key===k).name:'');const rx=IX.find(x=>x.key===k);
   egpPlay(t.u,{surah:s,reciter:rx?rx.name:'',list:tr,idx:+i,key:k});toast('جارٍ التشغيل: '+s);return}
  if(d){const [k,i]=d.dataset.dl.split(':');const tr=cache[k]||[];const t=tr[+i];if(!t)return;const rx=IX.find(x=>x.key===k);
   dlAudio(t.u,(rx?rx.name+' - ':'')+(t.s?('سورة '+Q[t.s-1].name):clean(t.t,t.s,rx?rx.name:'')));return}
  if(tg){toggleItem(tg.dataset.toggle)}};

 const qa=location.search.match(/[?&]qa=([^&]+)/);if(qa){const k=qa[1];(async()=>{try{const rx=IX.find(r=>r.key===k);if(rx){qs=rx.name;const qi=$('#oq');if(qi)qi.value=qs}draw();await toggleItem(k);let tries=0;const tick=()=>{const b=document.querySelector('[data-play^="'+k+':"]');if(b){b.click();setTimeout(()=>{const r=b.getBoundingClientRect();window.scrollTo(0,Math.max(0,window.scrollY+r.top-200))},250);return}if(++tries<20)setTimeout(tick,200)};setTimeout(tick,400)}catch(e){}})()}
 const EG={url:'',surah:'',reciter:'',list:[],idx:0,key:''};
 const egpMount=()=>{const p=$('#egp');if(!p)return p;if(p.parentNode!==document.body){p.removeAttribute('data-mb-rv');p.style.opacity='1';document.body.appendChild(p)}return p};
 const egpFit=()=>{const p=egpMount();if(!p)return;const bn=document.getElementById('bnav');p.style.bottom=(bn&&bn.offsetHeight?bn.offsetHeight:0)+'px'};
 if(!window.__egpFitWired){window.__egpFitWired=1;addEventListener('resize',()=>{const p=$('#egp');if(p&&p.classList.contains('on'))egpFit()})}
 const egpLabel=()=>{const st=$('#egps'),sr=$('#egpr');if(st)st.textContent=EG.surah||'التلاوة';if(sr)sr.textContent=EG.reciter||'';
   const pv=document.querySelector('[data-eg="prev"]'),nx=document.querySelector('[data-eg="next"]');
   if(pv)pv.disabled=!(EG.list.length&&EG.idx>0);if(nx)nx.disabled=!(EG.list.length&&EG.idx>-1&&EG.idx<EG.list.length-1)};
 const egpApply=()=>{const a=$('#egau');if(!a)return;const sp=+LS.get('prate',1)||1;a.playbackRate=sp;const sel=$('#egpspeed');if(sel)sel.value=String(sp)};
 const egpMiniOn=()=>String(LS.get('egpMini',0))==='1';
 const egpSetMini=v=>{const p=$('#egp');if(!p)return;p.classList.toggle('mini',!!v);LS.set('egpMini',v?1:0);const m=$('#egpm');if(m){m.textContent=v?'⌃':'⌄';m.setAttribute('aria-label',v?'تكبير المشغل':'تصغير المشغل');m.setAttribute('aria-expanded',v?'false':'true')}egpFit()};
 const egpProg=()=>{const a=$('#egau'),b=$('#egpb');if(!a||!b)return;b.style.width=(a.duration&&isFinite(a.duration)?Math.min(100,a.currentTime/a.duration*100):0)+'%'};
 const egpPP=()=>{const a=$('#egau'),b=$('#egpp');if(!a)return;const ic=a.paused?'▶':'⏸';if(b){b.textContent=ic;b.setAttribute('aria-label',a.paused?'تشغيل':'إيقاف')}};
 const egpPlay=(u,opt)=>{const p=$('#egp'),a=$('#egau');if(!p||!a)return;
   if(opt){EG.url=u;EG.surah=opt.surah||'';EG.reciter=opt.reciter||'';EG.list=opt.list||[];EG.idx=typeof opt.idx==='number'?opt.idx:-1;EG.key=opt.key||''}
   else EG.url=u;
   egpFit();p.classList.add('on');egpLabel();a.src=u;egpApply();egpSetMini(egpMiniOn());egpProg();
   a.play().catch(()=>toast('تعذر تشغيل التلاوة'));
   let n=0;const tk=setInterval(()=>{egpFit();if(++n>13)clearInterval(tk)},150)};
 const egpClose=()=>{const p=$('#egp'),a=$('#egau');if(!p||!a)return;a.pause();a.removeAttribute('src');try{a.load()}catch(e){}p.classList.remove('on')};
 const egpStep=d=>{if(!EG.list.length)return;const j=EG.idx+d;const t=EG.list[j];if(!t)return;const s=t.s?('سورة '+Q[t.s-1].name):clean(t.t,t.s);egpPlay(t.u,{surah:s,reciter:EG.reciter,list:EG.list,idx:j,key:EG.key})};
 const egpm=$('#egpm');if(egpm)egpm.onclick=()=>egpSetMini(!$('#egp').classList.contains('mini'));
 const egpp=$('#egpp');if(egpp)egpp.onclick=()=>{const a=$('#egau');if(!a)return;if(a.paused){a.play().catch(()=>{})}else{a.pause()}egpPP()};
 const egau2=$('#egau');if(egau2){egau2.addEventListener('timeupdate',egpProg);egau2.addEventListener('play',egpPP);egau2.addEventListener('pause',egpPP);egau2.addEventListener('loadedmetadata',egpProg);egau2.addEventListener('ended',egpPP)}
 const egpx=$('#egpx');if(egpx)egpx.onclick=egpClose;
 document.querySelectorAll('#egp [data-eg]').forEach(bt=>{bt.onclick=()=>{const w=bt.dataset.eg,a=$('#egau');
   if(w==='prev')return egpStep(-1);
   if(w==='next')return egpStep(1);
   if(w==='rep'){if(!a)return;a.loop=!a.loop;bt.setAttribute('aria-pressed',a.loop?'true':'false');toast(a.loop?'تكرار التلاوة: مفعّل':'تكرار التلاوة: متوقف');return}
   if(w==='dl'){if(!EG.url)return;dlAudio(EG.url,(EG.reciter?EG.reciter+' - ':'')+(EG.surah||'تلاوة'));return}
   if(w==='sh'){if(!EG.url)return;const txt=(EG.reciter?EG.reciter+' - ':'')+(EG.surah||'تلاوة');
     if(navigator.share){navigator.share({title:txt,url:EG.url}).catch(()=>{})}
     else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(EG.url).then(()=>toast('تم نسخ رابط التلاوة')).catch(()=>window.open(EG.url,'_blank','noopener'))}
     else window.open(EG.url,'_blank','noopener');
     return}}});
 const egpSp=$('#egpspeed');if(egpSp){egpSp.onchange=()=>{const a=$('#egau');if(a)a.playbackRate=+egpSp.value;LS.set('prate',+egpSp.value)}};
 egpMount();egpApply();egpSetMini(egpMiniOn());egpPP();
 draw();$('#oq').oninput=e=>{qs=e.target.value.trim();draw()};$('#oc').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;who=b.dataset.w;$$('#oc .btn').forEach(x=>x.classList.toggle('gold',x===b));draw()};
};
};

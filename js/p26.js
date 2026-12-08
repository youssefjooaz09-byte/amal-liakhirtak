/* Amal v87: app download — header link, home section, and a standalone page (app.html). */
window.AmalExtra26=function(API){
const {Pages,app,$,AR,esc,crumbs}=API;
const APK='https://youssefjooaz09-byte.github.io/basair/basair-latest.apk';
const META='https://youssefjooaz09-byte.github.io/basair/version.json';
const NOTE='نسخة تجريبية — التطبيق تحت التجربة';
const css=document.createElement('style');css.textContent=`
.dlbox{border:1px solid var(--gold,#C5A66A);border-radius:16px;background:var(--card,#172B46);padding:14px 16px;margin:14px 0}
.dlbox h3{margin:0 0 6px;color:var(--gold2,#DDC99D);font-family:Amiri,serif;font-size:1.15rem}
.dlbox .dlnote{margin-top:10px;font-size:.8rem;opacity:.85}
.dlbox .dlmeta{margin-top:8px;font-size:.85rem;opacity:.9}
`;document.head.appendChild(css);
const btn=(extra)=>`<a class="btn gold dlbtn" href="${APK}" download="maab-app.apk" rel="noopener"${extra||''}>⬇ نزّل التطبيق (أندرويد)</a>`;
const metaHTML=async()=>{try{const r=await fetch(META,{cache:'no-cache'});if(!r.ok)throw 0;const j=await r.json();
 const mb=j.sizeBytes?(j.sizeBytes/1048576).toFixed(1):'';
 return `الإصدار ${AR(j.versionName||'')}${mb?' · '+AR(mb)+' م.ب':''} · أندرويد ٧٫٠ وأحدث`}catch(e){return 'أندرويد ٧٫٠ وأحدث'}};
const box=`<div class="dlbox"><h3>تطبيق مَآب لأندرويد</h3><div class="muted">القرآن والتفسير والأحاديث والأذكار والتلاوات في تطبيق واحد على موبايلك، بلا حساب ولا إعلانات.</div><div class="toolbar" style="margin-top:10px">${btn()}<a class="btn" href="app.html">تفاصيل التطبيق</a></div><div class="dlmeta" id="dlm1">—</div><div class="dlnote">${NOTE}</div></div>`;
/* header link */
const m=document.getElementById('menu');
if(m&&!m.querySelector('a[href="app.html"]'))m.insertAdjacentHTML('beforeend','<a href="app.html" data-p="app" style="color:var(--gold,#DDC99D);font-weight:700">نزّل التطبيق</a>');
/* home */
if(Pages&&Pages.home){
 const _h=Pages.home;
 Pages.home=async function(...a){const r=await _h.apply(this,a);try{
  const hero=app.querySelector('.rhero')||app.querySelector('.herob');
  const acts=hero&&hero.querySelector('.acts');
  if(acts&&!acts.querySelector('.dlhero'))acts.insertAdjacentHTML('beforeend',`<a class="s dlhero" href="${APK}" download="maab-app.apk" rel="noopener">نزّل التطبيق</a>`);
  if(!app.querySelector('.dlbox')){
   const w=document.createElement('div');w.innerHTML=box;
   const el=w.firstElementChild;
   if(hero)hero.insertAdjacentElement('afterend',el);else app.prepend(el);
  }
  const dm=app.querySelector('#dlm1');if(dm)metaHTML().then(t=>{dm.textContent=t});
 }catch(e){console.error(e)}return r};
}
/* standalone page */
Pages.app=async()=>{
 app.innerHTML=crumbs([['التطبيق']])+`<h2 class="sec">تطبيق مَآب لأندرويد</h2>
 <div class="dlbox"><h3>نزّل التطبيق</h3><div class="muted">تطبيق مَآب على موبايلك: القرآن والتفسير والأحاديث والأذكار والمواقيت والتلاوات، بلا حساب ولا إعلانات ولا اشتراكات.</div>
 <div class="toolbar" style="margin-top:12px">${btn()}</div><div class="dlmeta" id="dlm2">—</div><div class="dlnote">${NOTE}</div></div>
 <div class="card"><h3 style="margin:0 0 8px">قبل التثبيت</h3><ul style="margin:0;padding-inline-start:20px;line-height:2">
  <li>الملف بصيغة APK، فممكن هاتفك يطلب منك السماح بتثبيت التطبيقات من هذا المصدر.</li>
  <li>نزّل الملف، افتحه من شريط التنزيلات، ثم اضغط «تثبيت».</li>
  <li>الرابط ثابت: لما ننزل نسخة جديدة يتحدّث نفس الملف، وتقدر تحدّث التطبيق من غير ما تمسحه.</li>
  <li>البيانات اللي بيستخدمها التطبيق موضّحة في <a href="privacy.html">سياسة الخصوصية</a>.</li>
 </ul></div>
 <div class="toolbar"><a class="btn" href="index.html">العودة للرئيسية</a></div>`;
 const dm=app.querySelector('#dlm2');if(dm)metaHTML().then(t=>{dm.textContent=t});
};
};

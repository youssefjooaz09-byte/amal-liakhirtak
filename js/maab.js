/* ============================================================================
   MA'AB — theme runtime
   identity · header · homepage composition · motion
   One place to change the name: MB.name / MB.en / MB.tagline
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. identity (single source) ---------- */
  const MB = {
    name: 'مَآب',
    en: "MA'AB",
    tagline: 'A Journey Beyond the Ordinary'
  };
  window.MAAB = MB;

  /* ---------- 2. section model (real pages only) ---------- */
  const I = {
    home: '<path d="M4 20v-7h16v7"/><path d="M7 13c0-3 2-5 5-7 3 2 5 4 5 7"/><path d="M12 3v3"/>',
    quran: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/>',
    hadith: '<path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5"/><path d="M8 13h8M8 17h5"/>',
    azkar: '<path d="M12 3v3"/><path d="M12 18v3"/><path d="M4.5 7.5l2 2"/><path d="M17.5 14.5l2 2"/><path d="M3 12h3"/><path d="M18 12h3"/><circle cx="12" cy="12" r="4"/>',
    library: '<path d="M4 5v15"/><path d="M9 4v16"/><path d="M14 6l6 14"/><path d="M4 19h16"/>',
    quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1 1-1.1 1.9"/><path d="M12 17.2h.01"/>',
    audio: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    diwan: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h7M9 12h7M9 16h4"/>',
    act: '<path d="M12 3l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 15.6 6.9 18.3 8.1 12.7 4 8.9l5.6-.6z"/>',
    ramadan: '<path d="M15.5 4a8 8 0 1 0 4.5 10.2A6.4 6.4 0 0 1 15.5 4z"/><path d="M18 3l.9 1.9L21 5.8l-2.1.9L18 8.6l-.9-1.9L15 5.8l2.1-.9z"/>',
    salah: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    fav: '<path d="M12 4.5l2.3 4.8 5.2.7-3.8 3.6.9 5.1L12 16.3 7.4 18.7l.9-5.1L4.5 10l5.2-.7z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18"/>',
    about: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6"/><path d="M12 7.6h.01"/>'
  };
  const SECTIONS = [
    ['quran', 'القرآن الكريم', 'السور الـ١١٤ والتفسير والتلاوات', 'quran.html'],
    ['hadith', 'السنة النبوية', 'حديث اليوم وتصفح المصادر والدرجة', 'hadith.html'],
    ['azkar', 'العبادات والأذكار', 'أذكار الصباح والمساء والأدعية', 'azkar.html'],
    ['library', 'المكتبة الإسلامية', 'كتب ومجالس علم ومقالات', 'library.html'],
    ['quiz', 'المعرفة والمسابقات', 'أسئلة ومستويات ونتائج', 'quiz.html'],
    ['audio', 'القصص والمحتوى الصوتي', 'قصص الأنبياء والأناشيد والابتهالات', 'qisas.html'],
    ['diwan', 'ديوان مآب', 'قصائد ونصوص أدبية', 'journal.html'],
    ['act', 'الأنشطة والتحديات', 'تحديات يومية وإنجازات', 'activities.html'],
    ['ramadan', 'شهر رمضان', 'عد تنازلي وفعاليات الشهر', 'zad.html'],
    ['salah', 'مواقيت الصلاة', 'المواقيت والقبلة والأذان', 'salah.html'],
    ['home', 'الرئيسية', 'الواجهة الرئيسية', 'index.html']
  ];
  const PAGES = [
    ['search', 'البحث الشامل', 'ابحث في الموقع كله', 'search.html'],
    ['fav', 'المفضلة', 'ما حفظته للرجوع إليه', 'favorites.html'],
    ['settings', 'الإعدادات', 'الخطوط والوضع اللوني والتنبيهات', 'settings.html'],
    ['about', 'عن مآب', 'الفكرة والمصادر', 'about.html']
  ];
  const NAV = [
    ['index.html', 'الرئيسية', 'home'],
    ['quran.html', 'القرآن', 'quran'],
    ['hadith.html', 'السنة', 'hadith'],
    ['azkar.html', 'الأذكار', 'azkar'],
    ['library.html', 'المكتبة', 'library'],
    ['salah.html', 'المواقيت', 'salah']
  ];
  const svg = (k, s) => '<svg viewBox="0 0 24 24" width="' + (s || 20) + '" height="' + (s || 20) +
    '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (I[k] || '') + '</svg>';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const home = () => (document.body.dataset.page === 'home') || /(^|\/)index\.html$/.test(location.pathname) || location.pathname.endsWith('/');

  /* ---------- 3. name sweep: one variable, whole site ---------- */
  function setName() {
    const rx = /مَآب|مآب/g;
    const skip = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1 };
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const hits = [];
    let n;
    while ((n = walk.nextNode())) {
      if (skip[n.parentNode.nodeName]) continue;
      if (rx.test(n.nodeValue)) hits.push(n);
      rx.lastIndex = 0;
    }
    hits.forEach(t => { t.nodeValue = t.nodeValue.replace(rx, MB.name); });
    if (document.title) document.title = document.title.replace(rx, MB.name);
    $$('meta[content*="مَآب"],meta[content*="مآب"]').forEach(m => {
      m.setAttribute('content', m.getAttribute('content').replace(rx, MB.name));
    });
  }

  /* ---------- 4. header ---------- */
  function buildHeader() {
    const bar = $('header.top .bar');
    if (!bar || bar.dataset.mb) return;
    bar.dataset.mb = '1';

    const logo = $('.logo', bar);
    if (logo) {
      logo.innerHTML = '<span class="mb-name">' + MB.name + '</span>' +
        '<span class="mb-tag">' + MB.en + ' · ' + MB.tagline + '</span>';
      logo.setAttribute('aria-label', MB.name + ' — ' + MB.tagline);
    }
    const menu = $('#menu', bar);
    if (menu) {
      menu.innerHTML = NAV.map(n => '<a href="' + n[0] + '" data-p="' + n[2] + '">' + n[1] + '</a>').join('') +
        '<a href="allsections.html" class="cta" id="mbAll" aria-haspopup="true">الأقسام</a>';
    }
    // mega menu panel
    const mega = document.createElement('div');
    mega.className = 'mb-mega';
    mega.id = 'mbMega';
    mega.innerHTML = SECTIONS.map(s =>
      '<a href="' + s[3] + '"><span class="ic">' + svg(s[0], 18) + '</span><span class="tx"><b>' + s[1] +
      '</b><span>' + s[2] + '</span></span></a>').join('') +
      PAGES.map(s => '<a href="' + s[3] + '"><span class="ic">' + svg(s[0], 18) + '</span><span class="tx"><b>' + s[1] +
      '</b><span>' + s[2] + '</span></span></a>').join('');
    bar.appendChild(mega);

    const all = $('#mbAll', bar);
    const openMega = v => { mega.classList.toggle('open', v); };
    // الزر بينقل لصفحة الأقسام فعليًا؛ القائمة الكبيرة بتفتح بالهوفر أو بالكيبورد
    all.addEventListener('mouseenter', () => openMega(true));
    all.addEventListener('focus', () => openMega(true));
    bar.addEventListener('mouseleave', () => openMega(false));
    mega.addEventListener('mouseenter', () => openMega(true));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') openMega(false); });

    // theme toggle (same storage key as core)
    const theme = $('#theme', bar);
    if (theme) {
      theme.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/><circle cx="12" cy="12" r="1"/></svg>';
      theme.addEventListener('click', () => {
        const lt = !document.body.classList.contains('light');
        document.body.classList.toggle('light', lt);
        try { localStorage.setItem('theme', lt ? 'light' : 'dark'); } catch (e) {}
        document.documentElement.style.colorScheme = lt ? 'light' : 'dark';
        const meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', lt ? '#F7F3EB' : '#1F1C17');
      });
    }
    const bnav = document.getElementById('bnav');
    if (bnav && !bnav.querySelector('a[href="allsections.html"]')) {
      bnav.insertAdjacentHTML('beforeend',
        '<a href="allsections.html"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/>' +
        '<rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/>' +
        '<rect x="13" y="13" width="7" height="7" rx="1.5"/></svg><span>الأقسام</span></a>');
    }
    const toggle = $('#menuToggle', bar);
    if (toggle) toggle.addEventListener('click', () => $('#menu').classList.toggle('open'));

    // sticky state
    const onScroll = () => document.querySelector('header.top').classList.toggle('is-stuck', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.documentElement.style.colorScheme = document.body.classList.contains('light') ? 'light' : 'dark';

    // مشغل موحد: أيقونة ذهبية + موجة صوت
    const art = $('#player .art');
    if (art && !art.dataset.mb) {
      art.dataset.mb = '1';
      art.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
    }
    const pin = $('#player .in');
    if (pin && !pin.querySelector('.mb-wave')) {
      pin.insertAdjacentHTML('afterbegin', '<div class="mb-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>');
    }
  }

  /* ---------- 5. footer ---------- */
  function buildFooter() {
    const f = $('#foot');
    if (!f || f.dataset.mb) return;
    f.dataset.mb = '1';
    const keep = $('#visitsRow');
    const credits = 'النص القرآني: مصحف المدينة (رواية حفص) عبر api.alquran.cloud · التفسير: التفسير الميسر (مجمع الملك فهد) · ' +
      'الترجمة الإنجليزية: Saheeh International · التلاوات: mp3quran.net · المواقيت والأسماء الحسنى: api.aladhan.com · ' +
      'الأحاديث: الأربعين النووية · الأذكار: حصن المسلم';
    f.innerHTML =
      '<div class="mb-foot">' +
        '<div class="mb-brand"><div class="n">' + MB.name + '</div>' +
          '<div class="t">' + MB.en + ' · ' + MB.tagline + '</div>' +
          '<div style="max-width:34ch">منصة إسلامية للقرآن الكريم والسنة والأذكار والمكتبة، بمصادر موثقة وواجهة عربية أنيقة.</div>' +
          '<div style="margin-top:14px;font-family:var(--ff-read);color:var(--gold2);font-size:1rem">هذا العمل صنع لوجه الله، ولا تنسونا من صالح دعائكم</div>' +
        '</div>' +
        '<div><h5>الأقسام</h5>' + SECTIONS.slice(0, 6).map(s => '<a href="' + s[3] + '">' + s[1] + '</a>').join('') + '</div>' +
        '<div><h5>المزيد</h5>' + SECTIONS.slice(6).map(s => '<a href="' + s[3] + '">' + s[1] + '</a>').join('') +
          PAGES.map(s => '<a href="' + s[3] + '">' + s[1] + '</a>').join('') + '</div>' +
        '<div><h5>الموقع</h5><a href="about.html">عن مآب</a><a href="privacy.html">سياسة الخصوصية</a>' +
          '<a href="contact.html">تواصل معنا</a><a href="sources.html">المصادر</a>' +
          '<div style="margin-top:12px;font-size:.78rem">إعداد: يوسف راضي</div></div>' +
      '</div>' +
      '<div class="mb-credits"><div>' + credits + '</div><div id="mbVisitSlot"></div></div>';
    const slot = $('#mbVisitSlot');
    if (keep && slot) slot.appendChild(keep);
  }

  /* ---------- 6. homepage composition ---------- */
  function archSVG() {
    return '<svg viewBox="0 0 300 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<path d="M30 372V150C30 76 84 24 150 24s120 52 120 126v222"/>' +
      '<path d="M54 372V152c0-62 43-104 96-104s96 42 96 104v220"/>' +
      '<circle cx="150" cy="168" r="46"/><circle cx="150" cy="168" r="64"/>' +
      '<path d="M150 96v14M150 226v14M104 168h-14M210 168h14"/>' +
    '</svg>';
  }
  function heroHTML() {
    return '<section class="mb-hero" data-mb-rv><div class="mb-hero-grid">' +
      '<div class="mb-hero-inner">' +
        '<div class="mb-eyebrow">' + MB.en + ' · ' + MB.tagline + '</div>' +
        '<h1>' + MB.name + '</h1>' +
        '<div class="mb-en">نورٌ يهدي القلوب</div>' +
        '<p class="lead">القرآن الكريم والتفسير والأحاديث والأذكار والتلاوات في مكان واحد، بمصادر موثقة وواجهة عربية هادئة.</p>' +
        '<div class="mb-cta">' +
          '<a class="mb-btn primary" href="quran.html" data-mb-magnet>ابدأ القراءة ' + svg('quran', 16) + '</a>' +
          '<a class="mb-btn ghost" href="allsections.html" data-mb-magnet>استكشف الأقسام ' + svg('search', 16) + '</a>' +
        '</div>' +
        '<div class="mb-stats">' +
          '<div><b>١١٤</b><span>سورة</span></div>' +
          '<div><b>١١</b><span>قسمًا</span></div>' +
          '<div><b>٥</b><span>مواقيت</span></div>' +
          '<div><b>٢٤</b><span>ساعة</span></div>' +
        '</div>' +
      '</div>' +
      '<aside class="mb-hero-card"><div class="mb-arch-frame">' + archSVG() + '</div>' +
        '<div class="mb-hero-slot" id="mbAyahSlot"></div></aside>' +
    '</div></section>';
  }

  function quickHTML() {
    return '<section class="mb-sec" id="mbQuick"><div class="mb-sec-head"><div class="l">' +
      '<div class="mb-num">01 — الأقسام</div>' +
      '<h2>أحد عشر قسمًا، كل قسم بعالمه</h2>' +
      '<p>من المصحف إلى الديوان: كل قسم صفحة مستقلة بتصميم يناسب محتواه، ضمن هوية واحدة.</p>' +
      '</div><a class="mb-more" href="allsections.html">كل الأقسام</a></div>' +
      '<div class="mb-grid g4">' +
      SECTIONS.slice(0, 10).map((s, i) =>
        '<a class="mb-tile" href="' + s[3] + '" data-mb-rv data-d="' + (i % 5) + '">' +
        '<span class="ic">' + svg(s[0], 21) + '</span><b>' + s[1] + '</b><span>' + s[2] + '</span>' +
        '<span class="go">افتح القسم ' + svg('home', 13) + '</span></a>').join('') +
      '</div></section>';
  }

  function enhanceHome() {
    const app = $('#app');
    if (!app) return;
    // drop the legacy hero variants, keep everything else
    $$('.rhero,.sky-hero,.herob', app).forEach(el => el.remove());
    if (!app.querySelector('.mb-hero')) app.insertAdjacentHTML('afterbegin', heroHTML());
    const hero = app.querySelector('.mb-hero');
    if (hero && app.firstElementChild !== hero) app.insertBefore(hero, app.firstElementChild);
    if (!app.querySelector('#mbQuick') && hero) hero.insertAdjacentHTML('afterend', quickHTML());

    // آية اليوم تنتقل إلى بطاقة الهيرو (نفس المحتوى الحقيقي)
    const slot = app.querySelector('#mbAyahSlot');
    if (slot && !slot.firstChild) {
      const ayah = $$('#app .x22', app).filter(n => /آية اليوم/.test(n.textContent))[0];
      if (ayah) slot.appendChild(ayah);
    }

    // أقسام تحريرية حول البلوكات الحقيقية
    const plan = [
      ['03 — المواقيت', 'مواقيت الصلاة', 'الوقت الحالي، الصلاة القادمة، وتنبيه عند دخول الوقت.', '#app .ptc,#app .hc'],
      ['04 — رمضان', 'شهر رمضان المبارك', 'العد التنازلي وفعاليات الشهر في مكان واحد.', '#app .zi'],
      ['05 — اليوم', 'آية اليوم وحديث اليوم', 'نصّ مختار يتجدّد كل يوم من مصادر موثقة.', '#app .x22'],
      ['06 — المكتبة', 'المكتبة والمحتوى', 'كتب ومجالس علم وتلاوات في واجهة واحدة.', '#app .panels,#app .mini'],
      ['07 — الأقسام', 'كل الأقسام', 'تصفّح الأقسام كاملة أو ابحث في الموقع.', '#app .cs-all,#app .cs'],
      ['08 — التذكير', 'التذكير اليومي', 'آية مختارة مع أدوات الحفظ والمشاركة.', '#app .side']
    ];
    plan.forEach(p => {
      const nodes = $$(p[3], app).filter(n => !n.closest('.mb-sec') && !n.closest('.mb-hero-card'));
      if (!nodes.length) return;
      const sec = document.createElement('section');
      sec.className = 'mb-sec';
      sec.innerHTML = '<div class="mb-sec-head"><div class="l"><div class="mb-num">' + p[0] + '</div><h2>' + p[1] +
        '</h2><p>' + p[2] + '</p></div></div><div class="mb-body"></div>';
      nodes[0].parentNode.insertBefore(sec, nodes[0]);
      const body = sec.querySelector('.mb-body');
      nodes.forEach(n => body.appendChild(n));
    });

    // بطاقة التطبيق آخر الصفحة
    const dl = app.querySelector('.dlbox');
    if (dl && dl !== app.lastElementChild) app.appendChild(dl);

    $$('#app > *', app).forEach((el, i) => {
      if (el.nodeName === 'SCRIPT' || el.nodeName === 'STYLE') return;
      if (!el.hasAttribute('data-mb-rv')) el.setAttribute('data-mb-rv', '');
      el.style.setProperty('--i', i);
    });
  }

  /* ---------- 6b. inner page head + per-page identity ---------- */
  const PTITLES = {
    quran: ['القرآن الكريم', 'السور الـ١١٤، التفسير والتلاوات، وقرّاء متعددون.'],
    hadith: ['السنة النبوية', 'حديث اليوم، وتصفح المصنفات، والمصدر والدرجة.'],
    azkar: ['العبادات والأذكار', 'أذكار الصباح والمساء، والأدعية، والعدّاد.'],
    library: ['المكتبة الإسلامية', 'كتب ومجالس علم ومقالات.'],
    quiz: ['المعرفة والمسابقات', 'أسئلة ومستويات ونتائج.'],
    qisas: ['القصص والمحتوى الصوتي', 'قصص الأنبياء والأناشيد والابتهالات.'],
    videos: ['دروس مرئية', 'دروس ومحاضرات مرئية.'],
    journal: ['ديوان مآب', 'قصائد ونصوص أدبية.'],
    activities: ['الأنشطة والتحديات', 'تحديات يومية وإنجازات.'],
    zad: ['شهر رمضان المبارك', 'العد التنازلي وفعاليات الشهر.'],
    salah: ['مواقيت الصلاة', 'المواقيت والقبلة والأذان.'],
    allsections: ['جميع الأقسام', 'كل أقسام مآب في صفحة واحدة.'],
    search: ['البحث الشامل', 'ابحث في الموقع كله.'],
    favorites: ['المفضلة', 'ما حفظته للرجوع إليه.'],
    settings: ['الإعدادات', 'الخطوط والوضع اللوني والتنبيهات.'],
    about: ['عن مآب', 'الفكرة والمصادر.']
  };
  function decorateInner() {
    const app = $('#app');
    if (!app || home()) return;
    if (app.querySelector('.mb-page-head')) return;
    const p = document.body.dataset.page || '';
    const known = PTITLES[p];
    let t;
    if (known) t = known;
    else {
      const h = app.querySelector('h2.sec') || app.querySelector('h1');
      const txt = h ? h.textContent.trim() : '';
      if (!txt) return;            // صفحة بدون عنوان معروف: نسيها كما هي
      t = [txt, ''];
    }
    if (p === 'allsections') regroupAllSections();
    const head = document.createElement('header');
    head.className = 'mb-page-head';
    head.setAttribute('data-mb-rv', '');
    head.innerHTML =
      '<nav class="mb-crumb"><a href="index.html">' + MB.name + '</a><span>/</span><b>' + t[0] + '</b></nav>' +
      '<div class="mb-eyebrow">' + MB.en + '</div>' +
      '<h1>' + t[0] + '</h1>' + (t[1] ? '<p>' + t[1] + '</p>' : '');
    app.insertBefore(head, app.firstElementChild);
    // إزالة عناصر العنوان القديمة المكرّرة (breadcrumb + أول عنوان)
    $$('#app > .crumbs', app).forEach(c => c.remove());
    const legacyH = $$('#app > h2.sec', app)[0];
    if (legacyH) legacyH.remove();
    $$('#app > *', app).forEach((el, i) => {
      if (el === head) return;
      if (el.nodeName === 'SCRIPT' || el.nodeName === 'STYLE') return;
      if (!el.hasAttribute('data-mb-rv')) el.setAttribute('data-mb-rv', '');
    });
  }

  /* ---------- 6c. allsections: ordered, grouped ---------- */
  const AS_ORDER = [
    [/القرآن|المصحف|التفسير/, 1],
    [/السنة|الحديث/, 2],
    [/العبادات|الأذكار|الأدعية|المواقيت|القبلة/, 3],
    [/المكتبة|الكتب|مجالس/, 4],
    [/الأسئلة|المسابقات|المعرفة|الاختبار/, 5],
    [/الصوتيات|الإنشاد|القصص|المرئي|التلاوات/, 6],
    [/ديوان/, 7],
    [/الأنشطة|التحديات/, 8],
    [/رمضان/, 9],
    [/الأدوات|الإعدادات|أخرى/, 10]
  ];
  function regroupAllSections() {
    const app = $('#app');
    if (!app || app.dataset.mbAs) return;
    const groups = $$('#app .as-grp', app);
    if (!groups.length) return;
    app.dataset.mbAs = '1';
    const rank = g => {
      const t = (g.querySelector('h3') || g).textContent.trim();
      for (const [rx, n] of AS_ORDER) if (rx.test(t)) return n;
      return 50;
    };
    const sorted = groups.slice().sort((a, b) => rank(a) - rank(b));
    const host = groups[0].parentNode;
    sorted.forEach((g, i) => {
      host.appendChild(g);
      const h = g.querySelector('h3');
      if (h && !h.querySelector('.mb-gnum')) {
        h.insertAdjacentHTML('afterbegin', '<span class="mb-gnum">' + String(i + 1).padStart(2, '0') + '</span>');
      }
    });
    // شريط وصول سريع للأقسام الأساسية
    if (!app.querySelector('#mbQuickAS')) {
      const quick = document.createElement('div');
      quick.id = 'mbQuickAS';
      quick.className = 'mb-quick-as';
      quick.setAttribute('data-mb-rv', '');
      quick.innerHTML = SECTIONS.slice(0, 10).map(s =>
        '<a class="mb-tile" href="' + s[3] + '"><span class="ic">' + svg(s[0], 20) + '</span><b>' + s[1] +
        '</b><span>' + s[2] + '</span></a>').join('');
      const firstGrp = app.querySelector('.as-grp');
      if (firstGrp) firstGrp.parentNode.insertBefore(quick, firstGrp);
    }
  }

  /* ---------- 7. motion ---------- */
  const STATIC = /[?&]static=1/.test(location.search);
  let io = null;
  function armReveal() {
    if (STATIC) { $$('[data-mb-rv]').forEach(e => e.classList.add('in')); return; }
    if (!('IntersectionObserver' in window)) { $$('[data-mb-rv]').forEach(e => e.classList.add('in')); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
    $$('[data-mb-rv]:not(.in)').forEach(e => io.observe(e));
  }
  function magnetic() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('[data-mb-magnet]').forEach(b => {
      if (b.dataset.mg) return; b.dataset.mg = '1';
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = 'translate(' + (x * 7).toFixed(1) + 'px,' + (y * 5 - 2).toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }
  function parallax() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layers = $$('.mb-arch,.mb-hero .mb-ayah,.mb-hero::after');
    if (!layers.length) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      $$('.mb-arch').forEach(a => { a.style.transform = 'translateX(-50%) translateY(' + (y * .06).toFixed(1) + 'px)'; });
      $$('.mb-hero .mb-ayah').forEach(a => { a.style.transform = 'translateY(' + (y * -.03).toFixed(1) + 'px)'; });
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
  }

  /* ---------- 8. boot ---------- */
  function boot() {
    if (/[?&]mode=dark/.test(location.search)) document.body.classList.remove('light');
    if (/[?&]mode=light/.test(location.search)) document.body.classList.add('light');
    setName();
    buildHeader();
    buildFooter();
    if (home()) enhanceHome(); else decorateInner();
    armReveal();
    magnetic();
    parallax();
  }

  function whenReady() {
    const app = $('#app');
    if (app && !app.dataset.mbWatch) {
      app.dataset.mbWatch = '1';
      new MutationObserver(() => {
        if (home() && (!app.querySelector('.mb-hero') || !app.querySelector('#mbQuick'))) enhanceHome();
        else if (!home() && !app.querySelector('.mb-page-head')) decorateInner();
        armReveal();
      }).observe(app, { childList: true });
    }
  }


  /* dev measure hook (only with ?measure=1) */
  if (/[?&]measure=1/.test(location.search)) {
    setTimeout(() => {
      const f = document.querySelector('footer#foot');
      const app = document.getElementById('app');
      const out = {
        MB_MEASURE: 1,
        scrollH: document.documentElement.scrollHeight,
        bodyH: document.body.scrollHeight,
        appBottom: app ? Math.round(app.getBoundingClientRect().bottom + window.scrollY) : null,
        footBottom: f ? Math.round(f.getBoundingClientRect().bottom + window.scrollY) : null,
        footPadBottom: f ? getComputedStyle(f).paddingBottom : null,
        bodyPadBottom: getComputedStyle(document.body).paddingBottom,
        docScrollW: document.documentElement.scrollWidth,
        winW: window.innerWidth,
        hasSide: !!document.querySelector('.side'),
        playerDisp: getComputedStyle(document.getElementById('player')).display,
        bnavDisp: getComputedStyle(document.getElementById('bnav')).display
      };
      document.title = JSON.stringify(out);
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { boot(); whenReady(); });
  } else { boot(); whenReady(); }
  // core builds the shell on DOMContentLoaded; run once more after it settles
  setTimeout(() => { boot(); whenReady(); }, 60);
  setTimeout(() => { if (home()) enhanceHome(); else decorateInner(); armReveal(); }, 600);
})();

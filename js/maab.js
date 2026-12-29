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
    tagline: 'بصيرةٌ تنير دربك'
  };
  window.MAAB = MB;

  /* ---------- 2. section model (real pages only) ---------- */
  const I_OLD = {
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
  /* Lucide-style line icons (24x24, stroke) — one per section, no emoji */
  const IC = {
    quran: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    hadith: '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
    azkar: '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12z"/>',
    salah: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    majalis: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    quiz: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>',
    qisas: '<path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 8h2"/><path d="M6 12h2"/>',
    anasheed: '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
    diwan: '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    act: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    ramadan: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
    home: '<path d="M4 20v-7h16v7"/><path d="M7 13c0-3 2-5 5-7 3 2 5 4 5 7"/><path d="M12 3v3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    fav: '<path d="M12 4.5l2.3 4.8 5.2.7-3.8 3.6.9 5.1L12 16.3 7.4 18.7l.9-5.1L4.5 10l5.2-.7z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18"/>',
    about: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6"/><path d="M12 7.6h.01"/>'
  };
  /* 4 groups / 12 sections — exactly the order requested */
  const GROUPS = [
    ['العبادة والذكر', '01', [
      ['quran', 'القرآن الكريم', 'السور الـ١١٤ والتفسير والتلاوات', 'quran.html'],
      ['hadith', 'السنة النبوية', 'المصنفات والمصدر والدرجة', 'hadith.html'],
      ['azkar', 'الأذكار والأدعية', 'أذكار الصباح والمساء والأدعية', 'azkar.html'],
      ['salah', 'مواقيت الصلاة', 'المواقيت والقبلة والأذان', 'salah.html']
    ]],
    ['العلم والمعرفة', '02', [
      ['library', 'المكتبة الإسلامية', 'كتب ومقالات ومراجع', 'library.html'],
      ['majalis', 'مجالس العلم', 'دروس ومجالس علمية', 'majalis.html'],
      ['quiz', 'المعرفة الإسلامية والمسابقات', 'أسئلة ومستويات ونتائج', 'quiz.html']
    ]],
    ['المحتوى الإسلامي', '03', [
      ['qisas', 'القصص الإسلامية', 'قصص الأنبياء والسيرة', 'qisas.html'],
      ['anasheed', 'الأناشيد والابتهالات', 'أناشيد وابتهالات صوتية', 'ibtihalat.html'],
      ['diwan', 'ديوان مآب والقصائد', 'قصائد ونصوص أدبية', 'journal.html']
    ]],
    ['التفاعل والمواسم', '04', [
      ['act', 'الأنشطة والتحديات', 'تحديات يومية وإنجازات', 'activities.html'],
      ['ramadan', 'شهر رمضان', 'عد تنازلي وفعاليات الشهر', 'zad.html']
    ]]
  ];
  const SECTIONS = GROUPS.reduce((a, g) => a.concat(g[2]), []);
  const PAGES = [
    ['search', 'البحث الشامل', 'ابحث في الموقع كله', 'search.html'],
    ['fav', 'المفضلة', 'ما حفظته للرجوع إليه', 'favorites.html'],
    ['settings', 'الإعدادات', 'الخطوط والوضع اللوني والتنبيهات', 'settings.html'],
    ['about', 'عن مآب', 'الفكرة والمصادر', 'about.html']
  ];
  const NAV = [
    ['index.html', 'الرئيسية', 'home'],
    ['quran.html', 'القرآن الكريم', 'quran'],
    ['library.html', 'المكتبة', 'library'],
    ['azkar.html', 'الأذكار', 'azkar'],
    ['salah.html', 'مواقيت الصلاة', 'salah']
  ];
  const svg = (k, s) => '<svg viewBox="0 0 24 24" width="' + (s || 20) + '" height="' + (s || 20) +
    '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (IC[k] || IC.home) + '</svg>';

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
        '';
      logo.setAttribute('aria-label', MB.name + ' — ' + MB.tagline);
    }
    const menu = $('#menu', bar);
    if (menu) {
      menu.innerHTML = NAV.map(n => '<a href="' + n[0] + '" data-p="' + n[2] + '">' + svg(n[2], 15) + n[1] + '</a>').join('') +
        '<a href="allsections.html" class="cta" id="mbAll" aria-haspopup="true">' + svg('home', 15) + 'جميع الأقسام</a>';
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

    // theme toggle: core.js already wires #theme (storage + icon). نضيف بس تحديث meta/color-scheme
    const theme = $('#theme', bar);
    if (theme && !theme.dataset.mbSync) {
      theme.dataset.mbSync = '1';
      const sync = () => {
        const lt = document.body.classList.contains('light');
        document.documentElement.style.colorScheme = lt ? 'light' : 'dark';
        const meta = $('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', lt ? '#F7F3EB' : '#1F1C17');
      };
      theme.addEventListener('click', () => setTimeout(sync, 0));
      sync();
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
    const keepVisits = document.getElementById('visitsRow');
    f.innerHTML =
      '<div class="mb-foot">' +
        '<div class="mb-brand"><div class="n">' + MB.name + '</div>' +
          '<div class="t">' + MB.tagline + '</div>' +
          '<div style="margin-top:12px;font-family:var(--ff-read);color:var(--gold2);font-size:1rem">هذا العمل صنع لوجه الله، ولا تنسونا من صالح دعائكم</div>' +
        '</div>' +
        '<div><h5>الأقسام</h5>' +
          '<a href="quran.html">القرآن الكريم</a><a href="salah.html">مواقيت الصلاة</a>' +
          '<a href="azkar.html">الأذكار</a><a href="library.html">المكتبة</a>' +
          '<a href="allsections.html">جميع الأقسام</a></div>' +
        '<div><h5>روابط</h5><a href="index.html">الرئيسية</a>' +
          '<a href="https://youssefjooaz09-byte.github.io/basair/basair-latest.apk">تحميل التطبيق</a>' +
          '<a href="sources.html">مصادر المحتوى</a></div>' +
      '</div>' +
      '<div class="mb-credits"><div>© ' + MB.name + ' — إعداد: يوسف راضي</div>' +
        '<div id="mbVisitSlot" style="margin-top:10px"></div></div>';
    const slot = document.getElementById('mbVisitSlot');
    if (keepVisits && slot) slot.appendChild(keepVisits);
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
        ''+
        '<h1>' + MB.name + '</h1>' +
        '<div class="mb-en">نورٌ يهدي القلوب</div>' +
        '<p class="lead">القرآن الكريم والتفسير والأحاديث والأذكار والتلاوات في مكان واحد، بمصادر موثقة وواجهة عربية هادئة.</p>' +
        '<div class="mb-cta">' +
          '<a class="mb-btn primary" href="quran.html" data-mb-magnet>ابدأ القراءة ' + svg('quran', 16) + '</a>' +
          '<a class="mb-btn ghost" href="allsections.html" data-mb-magnet>استكشف الأقسام ' + svg('search', 16) + '</a>' +
        '</div>' +
      '</div>' +
      '<aside class="mb-hero-card"><div class="mb-arch-frame">' + archSVG() + '</div>' +
        '<div class="mb-hero-slot" id="mbAyahSlot"></div></aside>' +
    '</div></section>';
  }

  function cardHTML(sec, i) {
    return '<a class="mb-tile mb-scard" href="' + sec[3] + '" data-sec="' + sec[0] + '" data-mb-rv data-d="' + (i % 4) + '">' +
      '<span class="ic">' + svg(sec[0], 24) + '</span>' +
      '<b>' + sec[1] + '</b><span>' + sec[2] + '</span>' +
      '<span class="go">' + svg('home', 14) + '</span></a>';
  }
  function groupsHTML() {
    return '<div class="mb-grid mb-onegrid">' + GROUPS.map(g =>
      '<div class="mb-glabel">' + g[1] + ' · ' + g[0] + '</div>' + g[2].map(cardHTML).join('')
    ).join('') + '</div>';
  }
  function quickHTML() {
    return '<section class="mb-sec" id="mbQuick"><div class="mb-sec-head"><div class="l">' +
      '<div class="mb-num">01 — الأقسام</div>' +
      '<h2>اكتشف عالم مآب</h2>' +
      '<p>اثنا عشر قسمًا في أربع مجموعات: العبادة والذكر، العلم والمعرفة، المحتوى الإسلامي، والتفاعل والمواسم.</p>' +
      '</div><a class="mb-more" href="allsections.html">جميع الأقسام</a></div>' +
      groupsHTML() + '</section>';
  }

  function enhanceHome() {
    const app = $('#app');
    if (!app) return;
    // الهيرو القديم يتخفي بالـCSS بدل الحذف (حذفه بيكسر بناء الرئيسية في p25)
    if (!app.querySelector('.mb-hero')) app.insertAdjacentHTML('afterbegin', heroHTML());
    const hero = app.querySelector('.mb-hero');
    if (hero && app.firstElementChild !== hero) app.insertBefore(hero, app.firstElementChild);
    if (!app.querySelector('#mbQuick') && hero) hero.insertAdjacentHTML('afterend', quickHTML());

    // Muse: one sections grid only, and the app banner sits after the sections
    $$('.tidy .tsec', app).forEach(n => {
      const h = (n.querySelector('h2,h3,h4') || { textContent: '' }).textContent;
      if (/الأقسام/.test(h)) n.remove();
    });
    const legacyHero = app.querySelector('.rhero');
    if (legacyHero) legacyHero.remove();
    const dlBanner = app.querySelector('.dlbox');
    if (dlBanner) app.appendChild(dlBanner);
    const quick = app.querySelector('#mbQuick');
    const today = app.querySelector('.tidy');
    const prayer = [...app.querySelectorAll('.mb-sec')].find(n => /مواقيت الصلاة/.test(n.textContent) && n.id !== 'mbQuick');
    const allSec = [...app.querySelectorAll('.mb-sec')].find(n => /كل الأقسام/.test((n.querySelector('h2') || { textContent: '' }).textContent) && n.id !== 'mbQuick');
    if (allSec) allSec.remove();
    if (today && prayer) today.after(prayer);
    if (prayer && quick) prayer.after(quick);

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
  const PBODY = {"about": "<h2>إيه هو مآب؟</h2><p>مآب موقع إسلامي مجاني بيعرض القرآن الكريم والتفسير والأحاديث والأذكار والأدعية والتلاوات ودروس العلم في مكان واحد، من غير حسابات ومن غير إعلانات ومن غير اشتراكات. الهدف إن أي حد يفتح الموقع ويلاقي اللي بيدور عليه بسرعة، ويعرف مصدر كل حاجة بيقراها.</p><h2>إيه اللي موجود فيه</h2><ul><li><b>القرآن الكريم:</b> السور الـ١١٤ كاملة، مع التفسير الميسر والتلاوات الصوتية واختيار القارئ.</li><li><b>السنة النبوية:</b> حديث اليوم وتصفح المصنفات، مع المصدر ودرجة الحديث.</li><li><b>الأذكار والأدعية:</b> أذكار الصباح والمساء والأدعية، مأخوذة من حصن المسلم.</li><li><b>مواقيت الصلاة والقبلة:</b> المواقيت حسب موقعك، واتجاه القبلة.</li><li><b>القصص والأناشيد:</b> قصص الأنبياء والسيرة، والابتهالات والتلاوات.</li><li><b>المكتبة والمجالس:</b> كتب ومقالات ودروس علمية.</li></ul><h2>المصادر</h2><p>كل محتوى الموقع بييجي من مصادر معروفة ومكتوب اسم كل مصدر في الفوتر وفي صفحة كل قسم:</p><ul><li>النص القرآني: مصحف المدينة (رواية حفص) عبر Al Quran Cloud.</li><li>التفسير: التفسير الميسر (مجمع الملك فهد).</li><li>التلاوات: mp3quran.net و everyayah.com، وبتُبَثّ من مصدرها مباشرة.</li><li>الأحاديث: Hadith API عبر sunnah.com.</li><li>الأذكار: حصن المسلم.</li></ul><p>النصوص الدينية في الموقع مش بتتعدّل ولا بتتكتب من عند حد: بتُعرض زي ما هي من مصدرها. ولو ظهر خطأ في عرض آية أو حديث، فده خطأ في العرض ومش في النص، وبنصلّحه فورًا لما يوصلنا.</p><h2>مين ورا الموقع</h2><p>إعداد: يوسف راضي. الموقع تطبيق ويب بيعمل على المتصفح، وليه نسخة أندرويد بنفس الاسم، والاتنين مجانيين بالكامل.</p><h2>المجانية والخصوصية</h2><p>الموقع مش بيطلب تسجيل، ومش بيجمع بيانات شخصية، ومفيهوش إعلانات. التفاصيل الكاملة في <a href=\"privacy.html\">سياسة الخصوصية</a>، ولو لقيت خطأ في أي حاجة <a href=\"report.html\">بلّغنا من هنا</a>.</p>", "contact": "<h2>تواصل معنا</h2><p>مآب مشروع بسيط بيتبني باستمرار، وملاحظاتك هي أسرع طريقة نصلّح بيها. مفيش بريد إلكتروني رسمي للموقع، والطرق المتاحة للتواصل هي دي:</p><h2>الإبلاغ عن خطأ أو ملاحظة</h2><p>لو لقيت آية أو حديث أو ذكر مش ظاهر صح، أو صفحة مش شغالة، أو أي حاجة ناقصة، استخدم <a href=\"report.html\">صفحة الإبلاغ عن خطأ</a> واكتب فيها اللي لقيته. ده أسرع طريق وأكتر طريق بيوصل.</p><h2>مشاكل الموقع البرمجية</h2><p>الموقع مفتوح المصدر على GitHub، وتقدر تفتح مشكلة (issue) في المستودع: <a href=\"https://github.com/youssefjooaz09-byte/amal-liakhirtak\" rel=\"noopener\" target=\"_blank\">github.com/youssefjooaz09-byte/amal-liakhirtak</a>.</p><h2>اقتراح قسم أو محتوى</h2><p>لو عندك اقتراح لقسم جديد أو مصدر موثوق تحب نضيف منه، اكتبه في نفس صفحة الإبلاغ مع كلمة «اقتراح» في الأول.</p><h2>قبل ما تبعت</h2><p>لو المشكلة في نص قرآني أو حديث، اذكر اسم السورة ورقم الآية أو رقم الحديث، ولو المشكلة في التلاوة اذكر اسم القارئ والسورة. ده بيخلّي التصحيح أسرع بكتير.</p>"};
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
    if (p === 'allsections') buildSectionsPage();
    const head = document.createElement('header');
    head.className = 'mb-page-head';
    head.setAttribute('data-mb-rv', '');
    head.innerHTML =
      '<nav class="mb-crumb"><a href="index.html">' + MB.name + '</a><span>/</span><b>' + t[0] + '</b></nav>' +
      ''+
      '<h1>' + t[0] + '</h1>' + (t[1] ? '<p>' + t[1] + '</p>' : '');
    app.insertBefore(head, app.firstElementChild);
    if (PBODY[p]) {
      Array.prototype.slice.call(app.children).forEach(function (el) {
        if (el === head) return;
        if (el.nodeName === 'SCRIPT' || el.nodeName === 'STYLE') return;
        el.remove();
      });
      const psec = document.createElement('section');
      psec.className = 'mb-sec mb-static';
      psec.innerHTML = '<div class="mb-body">' + PBODY[p] + '</div>';
      app.appendChild(psec);
    }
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
  function buildSectionsPage() {
    const app = $('#app');
    if (!app || app.dataset.mbAs) return;
    const groups = $$('#app .as-grp', app);
    if (!groups.length) return;
    app.dataset.mbAs = '1';
    const host = groups[0].parentNode;

    // كروت الأقسام الاثني عشر في أربع مجموعات
    const wrap = document.createElement('div');
    wrap.className = 'mb-as-wrap';
    wrap.setAttribute('data-mb-rv', '');
    wrap.innerHTML = groupsHTML();
    host.insertBefore(wrap, groups[0]);

    // كل الأقسام القديمة تفضل موجودة — في قائمة قابلة للفتح، مفيش لينك بيتشال
    const det = document.createElement('details');
    det.className = 'mb-extra';
    det.innerHTML = '<summary>أقسام وصفحات أخرى في الموقع <span>' + groups.reduce((a, g) => a + g.querySelectorAll('.as-row').length, 0) + ' صفحة</span></summary>';
    const box = document.createElement('div');
    box.className = 'mb-extra-body';
    groups.forEach(g => box.appendChild(g));
    det.appendChild(box);
    host.appendChild(det);
  }

  /* click feedback لكل قسم — بيبدأ فورًا ومش بيأخر الفتح */
  function pressFeedback() {
    document.addEventListener('pointerdown', e => {
      const card = e.target.closest && e.target.closest('[data-sec]');
      if (!card) return;
      const k = card.getAttribute('data-sec');
      card.classList.add('pressed', 'press-' + k);
      setTimeout(() => card.classList.remove('pressed', 'press-' + k), 420);
    }, { passive: true });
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
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.01 });
    $$('[data-mb-rv]:not(.in)').forEach(e => {
      // العناصر الطويلة (قوائم كاملة) مالهاش لازمة تختفي: نسبة ظهورها صعب تتحقق
      if (e.getBoundingClientRect().height > window.innerHeight * 0.9) { e.classList.add('in'); return; }
      io.observe(e);
    });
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
    pressFeedback();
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
  // Muse final home order, applied after every block exists
  function homeOrder() {
    const app = $('#app'); if (!app || !home()) return;
    const h2t = n => ((n.querySelector('h2') || { textContent: '' }).textContent || '');
    const quick = app.querySelector('#mbQuick');
    const today = app.querySelector('.tidy');
    const secs = [...app.querySelectorAll('.mb-sec')];
    const prayer = secs.find(n => /مواقيت الصلاة/.test(h2t(n)) && n.id !== 'mbQuick');
    const allSec = secs.find(n => /كل الأقسام/.test(h2t(n)) && n.id !== 'mbQuick');
    if (allSec) allSec.remove();
    if (today && prayer) today.after(prayer);
    if (prayer && quick) prayer.after(quick);
    const dl = app.querySelector('.dlbox'); if (dl) app.appendChild(dl);
    const legacy = app.querySelector('.rhero'); if (legacy) legacy.remove();
    const hadith = [...app.querySelectorAll('.mb-sec .x22,.mb-sec .card')].find(n => /حديث اليوم/.test(n.textContent || ''));
    if (hadith && today && !today.contains(hadith)) today.appendChild(hadith);
  }
  setTimeout(homeOrder, 900);
  setTimeout(homeOrder, 1800);
  setTimeout(() => { if (home()) enhanceHome(); else decorateInner(); armReveal(); }, 600);
})();

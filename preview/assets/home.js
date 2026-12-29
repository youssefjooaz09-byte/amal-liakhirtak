/* مآب — homepage preview behaviour
   intro · reveals · parallax · sticky nav. No libraries. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (location.search.indexOf('static') > -1) { document.documentElement.classList.add('static'); reduce = true; }

  /* ---------- intro ---------- */
  var intro = document.getElementById('intro');
  var skip = document.getElementById('skipIntro');
  function closeIntro() {
    if (!intro || intro.classList.contains('done')) return;
    intro.classList.add('done');
    setTimeout(function () { intro.style.display = 'none'; }, 560);
    try { sessionStorage.setItem('maab_intro_seen', '1'); } catch (e) {}
  }
  if (intro) {
    if (location.search.indexOf('nointro') > -1) { closeIntro(); }
    var seen = false;
    try { seen = sessionStorage.getItem('maab_intro_seen') === '1'; } catch (e) {}
    if (seen || reduce) { closeIntro(); }
    else {
      setTimeout(closeIntro, 2200);
      if (skip) skip.addEventListener('click', closeIntro);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeIntro(); });
    }
  }

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('navBurger'), links = document.getElementById('navLinks');
  if (burger && links) {
    var setMenu = function (open) {
      links.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    if (location.search.indexOf('menu') > -1) setMenu(true); /* QA */
  }

  /* ---------- scroll reveals ---------- */
  var items = [].slice.call(document.querySelectorAll('[data-rv]'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var group = [].slice.call(el.parentNode.children).filter(function (n) { return n.hasAttribute && n.hasAttribute('data-rv'); });
        var i = Math.max(0, group.indexOf(el));
        el.style.transitionDelay = Math.min(i, 8) * 60 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    /* fallback: never leave content hidden if the observer never fires */
    setTimeout(function () {
      items.forEach(function (el) { el.classList.add('in'); });
    }, 1400);
  }

  /* ---------- parallax ---------- */
  var px = [].slice.call(document.querySelectorAll('[data-parallax]'));
  if (px.length && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        px.forEach(function (el) {
          var k = parseFloat(el.getAttribute('data-parallax')) || 0.06;
          el.style.transform = 'translate3d(0,' + (y * k).toFixed(1) + 'px,0)';
        });
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- nav shadow ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) nav.style.boxShadow = '0 10px 30px -20px rgba(0,0,0,.9)';
      else nav.style.boxShadow = 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

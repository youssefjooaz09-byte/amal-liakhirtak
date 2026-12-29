/* مآب — shared page shell (preview): nav menu, reveals, QA flags. No libraries. */
(function () {
  'use strict';
  var staticQa = location.search.indexOf('static') > -1;
  if (staticQa) document.documentElement.classList.add('static');

  var burger = document.getElementById('navBurger'), links = document.getElementById('navLinks');
  if (burger && links) {
    var setMenu = function (open) {
      links.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    burger.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    if (location.search.indexOf('menu') > -1) setMenu(true);
  }

  var items = [].slice.call(document.querySelectorAll('[data-rv]'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || staticQa;
  if (reduce) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      var group = [].slice.call(el.parentNode.children).filter(function (n) { return n.hasAttribute && n.hasAttribute('data-rv'); });
      var i = group.indexOf(el);
      el.style.transitionDelay = (i > 0 ? Math.min(i, 8) * 45 : 0) + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
  setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 1600);
})();

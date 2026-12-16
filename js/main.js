// Alpine Blue Log Homes — page interactions
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  // Nav: solid background after scrolling, mobile menu toggle
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 40); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var toggle = nav.querySelector('.nav__toggle');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('.nav__mobile a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Testimonials carousel
  var t = document.querySelector('[data-testimonials]');
  if (t) {
    var slides = t.querySelectorAll('.tst__item');
    var dots = t.querySelectorAll('.tst__dot');
    var cur = 0;
    var show = function (i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === cur); });
      dots.forEach(function (d, n) { d.classList.toggle('is-active', n === cur); });
    };
    t.querySelector('[data-prev]').addEventListener('click', function () { show(cur - 1); });
    t.querySelector('[data-next]').addEventListener('click', function () { show(cur + 1); });
    dots.forEach(function (d) { d.addEventListener('click', function () { show(+d.dataset.go); }); });
  }
});

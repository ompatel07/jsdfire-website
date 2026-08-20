/* ==========================================================================
   JS FIRE & SYSTEM PRODUCTION — Site behaviour
   Vanilla JS, no dependencies. Every block guards for missing elements so
   the same file can be loaded on every page.
   ========================================================================== */
(function () {
  'use strict';

  var d = document;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------------------- 1. Mobile drawer navigation ------------------- */
  var burger = $('#burger');
  var drawer = $('#drawer');
  var scrim  = $('#scrim');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    if (scrim) scrim.classList.toggle('is-on', open);
    if (burger) {
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    d.body.style.overflow = open ? 'hidden' : '';
  }

  if (burger) burger.addEventListener('click', function () {
    setDrawer(!drawer.classList.contains('is-open'));
  });
  if (scrim) scrim.addEventListener('click', function () { setDrawer(false); });
  var closeBtn = $('#drawerClose');
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  $$('#drawer a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawer(false); });
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setDrawer(false);
  });

  /* ------------- 2. Sticky header shadow + reading progress ------------- */
  var header = $('#header');
  var bar    = $('#progress');
  var toTop  = $('#toTop');

  function onScroll() {
    var y = window.pageYOffset || d.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 8);
    if (toTop) toTop.classList.toggle('is-on', y > 520);
    if (bar) {
      var h = d.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ----------------------- 3. Reveal on scroll -------------------------- */
  var revealables = $$('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      revealables.forEach(function (el) { io.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* -------------------------- 4. Stat counters -------------------------- */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        cio.unobserve(el);
        var target = parseFloat(el.getAttribute('data-count')) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var start = null, dur = 1500;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
    });
  }

  /* ----------------------- 5. Product category tabs --------------------- */
  var tabs = $$('.tab[data-filter]');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var f = tab.getAttribute('data-filter');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        $$('[data-cat]').forEach(function (card) {
          var show = f === 'all' || card.getAttribute('data-cat').indexOf(f) > -1;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ---------------------------- 6. Accordion ---------------------------- */
  $$('.acc__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.acc__item');
      var panel = $('.acc__a', item);
      var open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '';
    });
  });

  /* ------------------- 7. Enquiry form -> WhatsApp / mail --------------- */
  var form = $('#enquiryForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.elements[n]; return el ? String(el.value).trim() : ''; };
      var name = get('name'), phone = get('phone'), email = get('email');
      var subject = get('subject'), city = get('city'), message = get('message');

      var lines = [
        'New enquiry from the JS Fire website',
        '',
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + email,
        'City / Location: ' + (city || '-'),
        'Requirement: ' + (subject || '-'),
        '',
        'Message:',
        message
      ].join('\n');

      var wa = 'https://wa.me/919664628409?text=' + encodeURIComponent(lines);
      window.open(wa, '_blank', 'noopener');

      var ok = $('#formMsg');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = 'Thank you ' + (name || '') + '. Your enquiry is ready in WhatsApp — press send there, or call us on +91 96646 28409.';
      }
      form.reset();
    });
  }

  /* ----------------- 8. Marquee: duplicate track for a loop ------------- */
  $$('.marquee').forEach(function (m) {
    var track = $('.marquee__track', m);
    if (track && !track.dataset.cloned) {
      var clone = track.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      m.appendChild(clone);
      track.dataset.cloned = '1';
    }
  });

  /* ---------------- 9. Year stamp + active nav highlighting ------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  $$('.menu a, #drawer nav a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (href && href === page) a.classList.add('is-active');
  });
})();

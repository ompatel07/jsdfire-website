/* ==========================================================================
   JS FIRE & SYSTEM PRODUCTION — Interaction layer
   Loaded after main.js. Everything guards for missing elements and respects
   the user's reduced-motion preference.
   ========================================================================== */
(function () {
  'use strict';

  var d = document;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------- 1. Reveal for the extra direction variants ------------- */
  var extras = $$('.reveal--l, .reveal--r, .reveal--z, .clipin, .rail');
  if (extras.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
      extras.forEach(function (el) { io.observe(el); });
    } else {
      extras.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------------------- 2. Rotating headline words -------------------- */
  var rot = $('#rotator');
  if (rot && !calm) {
    var items = $$('.rotator__item', rot);
    if (items.length > 1) {
      var i = 0;
      items[0].classList.add('is-on');
      setInterval(function () {
        var cur = items[i];
        i = (i + 1) % items.length;
        var next = items[i];
        cur.classList.remove('is-on');
        cur.classList.add('is-out');
        next.classList.remove('is-out');
        // force reflow so the incoming state animates from below
        void next.offsetWidth;
        next.classList.add('is-on');
        setTimeout(function () { cur.classList.remove('is-out'); }, 600);
      }, 2600);
    }
  } else if (rot) {
    var first = $('.rotator__item', rot);
    if (first) first.classList.add('is-on');
  }

  /* -------------------------- 3. Hero card tilt ------------------------- */
  var tiltCard = $('#heroCard');
  if (tiltCard && !calm && window.matchMedia('(hover:hover)').matches) {
    var wrap = tiltCard.parentElement;
    wrap.addEventListener('mousemove', function (e) {
      var r = wrap.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      tiltCard.style.transform =
        'perspective(1400px) rotateY(' + (x * 12 - 4) + 'deg) rotateX(' + (-y * 9) + 'deg)';
    });
    wrap.addEventListener('mouseleave', function () {
      tiltCard.style.transform = '';
    });
  }

  /* --------------------- 4. Protection blueprint hotspots --------------- */
  var bp = $('#blueprint');
  if (bp) {
    var panel = $('#hotPanel');
    var pIco = $('#hotIco'), pTitle = $('#hotTitle'), pText = $('#hotText');
    var hots = $$('.hot', bp);

    function show(btn) {
      hots.forEach(function (h) { h.classList.toggle('is-on', h === btn); });
      if (pTitle) pTitle.textContent = btn.getAttribute('data-title') || '';
      if (pText) pText.textContent = btn.getAttribute('data-text') || '';
      if (pIco) pIco.innerHTML = btn.getAttribute('data-ico') || '';
      if (panel) panel.classList.add('is-on');
    }

    hots.forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.stopPropagation(); show(btn); });
      btn.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover:hover)').matches) show(btn);
      });
    });

    // open the first hotspot once the diagram scrolls into view
    if (hots.length && 'IntersectionObserver' in window) {
      var bio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { show(hots[0]); bio.disconnect(); }
        });
      }, { threshold: 0.35 });
      bio.observe(bp);
    } else if (hots.length) {
      show(hots[0]);
    }
  }

  /* ------------------------- 5. Impact rings ---------------------------- */
  var rings = $$('.ring__fg');
  if (rings.length) {
    var paint = function (el) {
      var pct = Math.max(0, Math.min(100, parseFloat(el.getAttribute('data-pct')) || 0));
      el.style.strokeDashoffset = String(352 - (352 * pct) / 100);
    };
    if ('IntersectionObserver' in window) {
      var rio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { paint(e.target); rio.unobserve(e.target); }
        });
      }, { threshold: 0.5 });
      rings.forEach(function (el) { rio.observe(el); });
    } else {
      rings.forEach(paint);
    }
  }

  /* ---------------- 6. Spark particles (built, not hand-written) -------- */
  var sparkBox = $('#sparks');
  if (sparkBox && !calm) {
    for (var s = 0; s < 8; s++) {
      var el = d.createElement('span');
      el.className = 'spark';
      sparkBox.appendChild(el);
    }
  }
})();

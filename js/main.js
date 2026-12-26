/* Anshu Road Carriers, ARC2 site script (no dependencies) */
(function () {
  'use strict';

  // WhatsApp number in international format, digits only.
  var WHATSAPP_NUMBER = '918886344681';

  var doc = document;
  var root = doc.documentElement;
  var each = function (sel, fn) { Array.prototype.forEach.call(doc.querySelectorAll(sel), fn); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('js');

  /* ---------- Mobile menu ---------- */
  var header = doc.querySelector('.site-header');
  var toggle = doc.querySelector('.nav-toggle');

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    doc.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
    });
  }

  /* ---------- Footer year ---------- */
  var year = String(new Date().getFullYear());
  each('[data-year]', function (el) { el.textContent = year; });

  /* ---------- Prefill quote form from the home page quick quote ---------- */
  if ('URLSearchParams' in window) {
    var params = new URLSearchParams(window.location.search);
    ['from', 'to', 'type'].forEach(function (key) {
      var value = params.get(key);
      var field = doc.querySelector('form[data-prefill] [name="' + key + '"]');
      if (field && value) field.value = value.slice(0, 120);
    });
  }

  /* ---------- Quote forms → WhatsApp ---------- */
  each('form[data-whatsapp]', setupForm);

  function setupForm(form) {
    var summary = form.querySelector('.error-summary');
    var summaryList = summary ? summary.querySelector('ul') : null;
    var success = form.querySelector('.form-success');
    var fields = Array.prototype.slice.call(form.querySelectorAll('[data-validate]'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        // Validate on blur once the person has typed something, or to clear an existing error.
        if (field.value.trim() !== '' || field.getAttribute('aria-invalid') === 'true') validate(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errors = fields.map(validate).filter(Boolean);

      if (errors.length) {
        if (success) success.hidden = true;
        if (summary && summaryList) {
          summaryList.innerHTML = '';
          errors.forEach(function (err) {
            var li = doc.createElement('li');
            var a = doc.createElement('a');
            a.href = '#' + err.id;
            a.textContent = err.message;
            a.addEventListener('click', function (ev) {
              ev.preventDefault();
              doc.getElementById(err.id).focus();
            });
            li.appendChild(a);
            summaryList.appendChild(li);
          });
          summary.hidden = false;
          summary.focus();
        } else {
          doc.getElementById(errors[0].id).focus();
        }
        return;
      }

      if (summary) summary.hidden = true;

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildMessage(form));
      // 'noopener' as a window feature makes window.open return null even when the tab opens,
      // which would send this page to WhatsApp as well. Cut the opener by hand instead.
      var win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url; // popup blocked

      if (success) {
        success.hidden = false;
        success.focus();
      }
    });
  }

  function validate(field) {
    var value = field.value.trim();
    var label = field.getAttribute('data-label') || 'this field';
    var message = '';

    if (field.required && value === '') {
      message = 'Enter ' + label;
    } else if (field.type === 'tel' && value !== '') {
      var digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) {
        message = 'Enter a phone number with at least 10 digits, like 98765 43210';
      }
    }

    var errorEl = doc.getElementById(field.id + '-error');
    if (errorEl) errorEl.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');

    return message ? { id: field.id, message: message } : null;
  }

  function buildMessage(form) {
    var lines = ['Hello Anshu Road Carriers, I would like a quote for a load.', ''];
    Array.prototype.forEach.call(form.querySelectorAll('[data-msg]'), function (field) {
      var value = field.value.trim();
      if (value) lines.push(field.getAttribute('data-msg') + ': ' + value);
    });
    return lines.join('\n');
  }

  /* ================= Motion ================= */

  /* Header gets a hairline once the page scrolls */
  function onScrollHeader() { root.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* Pause / play for the looping hero scene (WCAG 2.2.2), remembered between pages */
  each('[data-motion-toggle]', function (btn) {
    function sync() {
      var paused = root.classList.contains('motion-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.querySelector('span').textContent = paused ? 'Play motion' : 'Pause motion';
    }
    sync();
    btn.addEventListener('click', function () {
      var paused = root.classList.toggle('motion-paused');
      try { localStorage.setItem('arc2-motion', paused ? 'paused' : 'on'); } catch (e) { /* private mode */ }
      sync();
    });
  });

  var hasIO = 'IntersectionObserver' in window;

  /* Count the figures up once, when they come into view */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduce.matches || !target) return;
    var start = null;
    var dur = 1400;
    function frame(t) {
      if (start === null) start = t;
      var k = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN');
      if (k < 1) requestAnimationFrame(frame);
    }
    el.textContent = '0';
    requestAnimationFrame(frame);
  }

  /* Reveal sections as they arrive; studs inside them light up in sequence */
  if (hasIO) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        Array.prototype.forEach.call(entry.target.querySelectorAll('[data-count]'), countUp);
        revealIO.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    each('[data-reveal]', function (el) { revealIO.observe(el); });

    /* Stop the hero loops while they are off screen */
    var loopIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { entry.target.classList.toggle('is-offscreen', !entry.isIntersecting); });
    });
    each('[data-loop]', function (el) { loopIO.observe(el); });

    /* Fleet lineup: a truck drives in while its row is in the middle of the screen and drives off when it leaves */
    var driveIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var row = entry.target;
        if (entry.isIntersecting) {
          if (row.classList.contains('is-gone')) {
            // it left to the right: put it back behind the left edge without animating, then drive in again
            row.classList.add('is-reset');
            row.classList.remove('is-gone');
            void row.offsetWidth;
            row.classList.remove('is-reset');
          }
          row.classList.add('is-in');
        } else if (row.classList.contains('is-in')) {
          row.classList.remove('is-in');
          row.classList.add('is-gone');
        }
      });
    }, { rootMargin: '-12% 0px -12% 0px', threshold: 0 });
    each('[data-drive]', function (el) { driveIO.observe(el); });

    /* Phones: hide the bottom call bar while the hero's quick quote is on screen, so it covers nothing */
    var heroQuote = doc.querySelector('.hero .quote-card');
    if (heroQuote) {
      new IntersectionObserver(function (entries) {
        root.classList.toggle('bar-hidden', entries[0].isIntersecting);
      }, { threshold: 0.2 }).observe(heroQuote);
    }
  } else {
    each('[data-reveal], [data-drive]', function (el) { el.classList.add('is-in'); });
  }
  // Tells the head script's fallback that reveals are wired up, so the page stays hidden-until-revealed.
  window.arc2Ready = true;

  /* Scroll-linked pieces: the journey truck and the promise marquee */
  var scrollers = Array.prototype.slice.call(doc.querySelectorAll('[data-scroll]'));
  if (!scrollers.length) return;

  var ticking = false;
  var journeySteps = Array.prototype.slice.call(doc.querySelectorAll('.journey .step'));

  function progress(el, startAt, endAt) {
    // 0 when the element's top reaches startAt of the viewport, 1 when its bottom reaches endAt.
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight;
    var from = r.top - vh * startAt;
    var span = r.height + vh * (startAt - endAt);
    return Math.min(Math.max(-from / span, 0), 1);
  }

  function update() {
    ticking = false;
    scrollers.forEach(function (el) {
      var kind = el.getAttribute('data-scroll');
      if (kind === 'marquee') {
        el.style.setProperty('--p', progress(el, 1, 0).toFixed(4));
      } else if (kind === 'journey') {
        var steps = el.querySelector('.steps');
        var p = reduce.matches ? 1 : progress(steps, 0.85, 0.55);
        el.style.setProperty('--p', p.toFixed(4));
        var road = el.querySelector('.journey-road');
        var truck = el.querySelector('.journey-truck');
        var x = 0;
        var onRoad = road && truck && road.offsetWidth > 0;
        // SVG elements have no offsetWidth, so measure the truck's box.
        var truckW = truck ? truck.getBoundingClientRect().width : 0;
        if (onRoad) {
          x = (road.offsetWidth - truckW) * p;
          el.style.setProperty('--x', x.toFixed(1) + 'px');
        }
        var roadLeft = onRoad ? road.getBoundingClientRect().left : 0;
        journeySteps.forEach(function (step, i) {
          // Wide screens: a stop lights once the truck's nose reaches its column. Narrow: by progress.
          var passed = onRoad
            ? step.getBoundingClientRect().left - roadLeft <= x + truckW * 0.85
            : p >= i / (journeySteps.length - 1) - 0.02;
          step.classList.toggle('is-passed', passed);
        });
      }
    });
  }

  function request() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  if (reduce.addEventListener) reduce.addEventListener('change', request);
})();

// Mubarmeg site — navigation behaviour only. No analytics, no trackers.
(function () {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      document.body.style.overflow = open ? '' : 'hidden';
    });
  }

  // Touch-friendly dropdowns on small screens
  document.querySelectorAll('.nav-item.has-menu > .nav-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (window.matchMedia('(max-width: 760px)').matches) {
        event.preventDefault();
        var item = link.parentElement;
        var open = item.getAttribute('data-open') === 'true';
        document.querySelectorAll('.nav-item.has-menu').forEach(function (other) {
          if (other !== item) other.setAttribute('data-open', 'false');
        });
        item.setAttribute('data-open', open ? 'false' : 'true');
      }
    });
  });

  // Close the mobile panel when a real link is chosen
  document.querySelectorAll('.nav .dropdown a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (nav) nav.setAttribute('data-open', 'false');
      document.body.style.overflow = '';
    });
  });

  // The panel must never leave the page locked: Escape, a tap outside, or a resize closes it.
  function closeNav() {
    if (!nav) return;
    nav.setAttribute('data-open', 'false');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav && nav.getAttribute('data-open') === 'true') closeNav();
  });
  document.addEventListener('click', function (event) {
    if (!nav || nav.getAttribute('data-open') !== 'true') return;
    if (nav.contains(event.target) || (toggle && toggle.contains(event.target))) return;
    closeNav();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 760 && nav && nav.getAttribute('data-open') === 'true') closeNav();
  });

  // Contact form: compose a mailto from the fields, no backend involved
  var form = document.querySelector('form.contact');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
      var get = function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : '';
      };
      var name = get('name');
      var phone = get('phone');
      var service = get('service');
      var message = get('message');
      if (!name || !message) {
        var warn = form.querySelector('.form-note');
        if (warn) warn.textContent = lang === 'ar'
          ? 'اكتب اسمك ورسالتك الأول، وبعدها ابعت.'
          : 'Add your name and a short message first, then send.';
        var missing = form.querySelector(!name ? '[name="name"]' : '[name="message"]');
        if (missing) missing.focus();
        return;
      }
      var subject = lang === 'ar'
        ? 'طلب جديد من الموقع — ' + (service || 'خدمة')
        : 'New enquiry from the site — ' + (service || 'service');
      var body = lang === 'ar'
        ? 'الاسم: ' + name + '\nرقم واتساب: ' + phone + '\nالخدمة: ' + service + '\n\n' + message
        : 'Name: ' + name + '\nWhatsApp number: ' + phone + '\nService: ' + service + '\n\n' + message;
      window.location.href = 'mailto:ahmed.ai.dev12@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var hint = form.querySelector('.form-note');
      if (hint) hint.textContent = lang === 'ar'
        ? 'تم فتح برنامج البريد عندك بالرسالة جاهزة. ابعت الرسالة وهنرد خلال ٢٤ ساعة.'
        : 'Your mail app should open with the message ready. Send it and we will reply within 24 hours.';
    });
  }
})();

// Visual effects. All optional: no JS means the same static page.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var wide = window.matchMedia('(min-width: 900px)').matches;
  var fancy = fine && wide && !reduce;          // pointer effects: desktop only
  var frame = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };

  function show(el) {
    el.classList.remove('reveal', 'is-in');
    el.style.removeProperty('--reveal-delay');
  }

  // Reveal on scroll. The page is visible by default and only elements below the fold are
  // hidden. If the observer never reports within a second, or the browser never calls it
  // again, everything is shown: an old WebView can never leave a blank section behind.
  if ('IntersectionObserver' in window && !reduce) {
    var perParent = new Map();
    var pending = [];
    var reported = false;
    var targets = document.querySelectorAll(
      'section.band .section-head, section.band .card, section.band .step, ' +
      'section.band .member, section.band .panel, section.band table.spec'
    );
    var observer = new IntersectionObserver(function (entries) {
      reported = true;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        pending = pending.filter(function (item) { return item !== el; });
        el.classList.add('is-in');
        var delay = parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0;
        setTimeout(function () { show(el); }, 460 + delay);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    function revealAll() {
      observer.disconnect();
      pending.forEach(show);
      pending = [];
    }

    Array.prototype.forEach.call(targets, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return;
      var parent = el.parentElement;
      var index = perParent.get(parent) || 0;
      perParent.set(parent, index + 1);
      el.style.setProperty('--reveal-delay', Math.min(index, 4) * 70 + 'ms');
      el.classList.add('reveal');
      pending.push(el);
      observer.observe(el);
    });

    // Watchdog: no report from the observer inside a second means it is not going to run.
    setTimeout(function () { if (!reported) revealAll(); }, 1000);

    // Second net: anything still hidden once scrolling stops is shown, animation or not.
    var sweep;
    window.addEventListener('scroll', function () {
      if (!pending.length) return;
      clearTimeout(sweep);
      sweep = setTimeout(function () {
        var h = window.innerHeight;
        pending.slice().forEach(function (el) {
          if (el.getBoundingClientRect().top < h * 0.98) show(el);
        });
        pending = pending.filter(function (el) { return el.classList.contains('reveal'); });
      }, 260);
    }, { passive: true });
  }

  if (!fancy) return;

  // Hero: a soft glow that follows the pointer, blended into the grid.
  var hero = document.querySelector('.hero');
  if (hero) {
    var glow = document.createElement('span');
    glow.className = 'hero-pointer';
    glow.setAttribute('aria-hidden', 'true');
    hero.appendChild(glow);
    var gx = 0, gy = 0, gqueued = false;
    hero.addEventListener('pointermove', function (event) {
      var box = hero.getBoundingClientRect();
      gx = event.clientX - box.left;
      gy = event.clientY - box.top;
      if (gqueued) return;
      gqueued = true;
      frame(function () {
        glow.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
        glow.classList.add('is-on');
        gqueued = false;
      });
    });
    hero.addEventListener('pointerleave', function () { glow.classList.remove('is-on'); });
  }

  // Cards: a faint accent glow under the cursor.
  Array.prototype.forEach.call(document.querySelectorAll('.card, .step, .member'), function (card) {
    var cx = 0, cy = 0, queued = false;
    card.addEventListener('pointermove', function (event) {
      var box = card.getBoundingClientRect();
      cx = event.clientX - box.left;
      cy = event.clientY - box.top;
      if (queued) return;
      queued = true;
      frame(function () {
        card.style.setProperty('--cx', cx + 'px');
        card.style.setProperty('--cy', cy + 'px');
        queued = false;
      });
    });
  });
})();

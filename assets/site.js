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
  var frame = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };

  // Reveal on scroll, once, with a short stagger across the cards in a row.
  if ('IntersectionObserver' in window && !reduce) {
    var perParent = new Map();
    var targets = document.querySelectorAll(
      'section.band .section-head, section.band .card, section.band .step, ' +
      'section.band .member, section.band .panel, section.band table.spec'
    );
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-in');
        var delay = parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0;
        setTimeout(function () {
          el.classList.remove('reveal', 'is-in');
          el.style.removeProperty('--reveal-delay');
        }, 460 + delay);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    Array.prototype.forEach.call(targets, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.94) return; // already on screen
      var parent = el.parentElement;
      var index = perParent.get(parent) || 0;
      perParent.set(parent, index + 1);
      el.style.setProperty('--reveal-delay', Math.min(index, 4) * 70 + 'ms');
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  if (!fine || reduce) return;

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

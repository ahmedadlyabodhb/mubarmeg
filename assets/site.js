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

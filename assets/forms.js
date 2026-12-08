/* Contact form: sends the message to Supabase when the site is configured,
   and shows the email address when it is not. No other third party involved. */
(function () {
  var form = document.querySelector('form.contact');
  if (!form) return;

  var cfg = window.MUBARMEG_SUPABASE || {};
  var lang = form.getAttribute('data-lang') === 'ar' ? 'ar' : 'en';
  var email = form.getAttribute('data-email') || '';
  var COPY = {
    en: {
      sending: 'Sending...',
      ok: 'Thank you. Your message arrived, and we will reply within 24 hours.',
      off: 'The form is not connected yet. Write to ',
      bad: 'That did not go through. Write to ',
      tail: ' and we will reply within 24 hours.',
      missing: 'Please fill in your name and your message.'
    },
    ar: {
      sending: 'بنبعت...',
      ok: 'شكرًا. رسالتك وصلت، وهنرد عليك خلال ٢٤ ساعة.',
      off: 'الفورم لسه مش متوصل. اكتبلنا على ',
      bad: 'الرسالة مبعتتش. اكتبلنا على ',
      tail: ' وهنرد خلال ٢٤ ساعة.',
      missing: 'اكتب اسمك ورسالتك الأول.'
    }
  }[lang];

  var status = form.querySelector('.form-status');
  var button = form.querySelector('button[type="submit"]');
  var started = Date.now();
  var client = null;

  function field(name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? String(el.value || '').trim() : '';
  }

  function say(text, ok) {
    if (!status) return;
    status.textContent = text;
    status.className = 'form-status ' + (ok ? 'is-ok' : 'is-bad');
  }

  function sayWithEmail(prefix) {
    if (!status) return;
    status.textContent = '';
    status.className = 'form-status is-bad';
    status.appendChild(document.createTextNode(prefix));
    if (email) {
      var a = document.createElement('a');
      a.href = 'mailto:' + email;
      a.textContent = email;
      status.appendChild(a);
    }
    status.appendChild(document.createTextNode(COPY.tail));
  }

  function loadClient(done) {
    if (client) return done(null, client);
    if (!cfg.url || !cfg.anonKey) return done('off');
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    s.onload = function () {
      try {
        client = window.supabase.createClient(cfg.url, cfg.anonKey);
        done(null, client);
      } catch (e) { done('load'); }
    };
    s.onerror = function () { done('load'); };
    document.head.appendChild(s);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = field('name');
    var message = field('message');
    if (!name || !message) {
      say(COPY.missing, false);
      var target = form.querySelector(!name ? '[name="name"]' : '[name="message"]');
      if (target) target.focus();
      return;
    }

    // Bots fill the hidden field, or submit within a couple of seconds of load.
    var trap = field('company');
    if (trap || Date.now() - started < 3000) {
      say(COPY.ok, true);
      form.reset();
      return;
    }

    if (!cfg.url || !cfg.anonKey) { sayWithEmail(COPY.off); return; }

    var row = {
      name: name,
      phone: field('phone') || null,
      email: field('email') || null,
      service: field('service') || null,
      message: message,
      lang: lang,
      path: location.pathname,
      client_ts: new Date().toISOString()
    };

    if (button) button.disabled = true;
    say(COPY.sending, true);

    loadClient(function (err, sb) {
      if (err) {
        if (button) button.disabled = false;
        sayWithEmail(COPY.off);
        return;
      }
      sb.from('messages').insert([row]).then(function (res) {
        if (button) button.disabled = false;
        if (res && res.error) { sayWithEmail(COPY.bad); return; }
        say(COPY.ok, true);
        form.reset();
        started = Date.now();
      }, function () {
        if (button) button.disabled = false;
        sayWithEmail(COPY.bad);
      });
    });
  });
})();

/* Admin inbox: sign in with Supabase auth, then read the messages table.
   The owner signs in with a username; it maps to the account's email here, so the
   address never has to be typed on the page. A password reset link from Supabase
   lands back here and turns into the set-a-new-password form.
   Nothing is rendered until a session exists, and the page source holds no data. */
(function () {
  var root = document.querySelector('[data-admin]');
  if (!root) return;

  var cfg = window.MUBARMEG_SUPABASE || {};
  var lang = root.getAttribute('data-lang') === 'ar' ? 'ar' : 'en';
  var COPY = {
    en: {
      off: 'This page is not set up yet. Add the Supabase URL and anon key to assets/supabase-config.js.',
      signin: 'Signing in...',
      signedin: 'Signed in.',
      badsignin: 'That username and password did not match.',
      forgot: 'Sending the reset link...',
      forgotSent: 'If that account exists, a reset link is on its way. Check the inbox for ahmed.ai.dev12@gmail.com.',
      forgotFail: 'The reset email did not send. Try again in a minute.',
      mismatch: 'The two passwords do not match.',
      shortpass: 'Use at least 8 characters.',
      saved: 'Password saved. You are signed in.',
      linkbad: 'That did not save. The link may have expired, or the password is the same as the old one. Ask for a new link and try a different password.',
      empty: 'No messages yet.',
      count: function (n, unread) { return n + ' messages, ' + unread + ' unread.'; },
      load: 'Could not load the messages.',
      more: 'Details',
      emailLabel: 'Email',
      serviceLabel: 'Service',
      pageLabel: 'Came from',
      mark: 'Mark as read',
      marked: 'Read',
      signout: 'Sign out',
      nophone: 'no phone',
      noemail: 'no email'
    },
    ar: {
      off: 'الصفحة دي لسه مش متظبطة. ضيف رابط Supabase والمفتاح العام في assets/supabase-config.js.',
      signin: 'بنسجّل الدخول...',
      signedin: 'تم تسجيل الدخول.',
      badsignin: 'اسم المستخدم أو الباسورد مش مظبوطين.',
      forgot: 'بنبعت لينك تغيير الباسورد...',
      forgotSent: 'لو الحساب ده موجود، لينك تغيير الباسورد في طريقه. بص على إيميل ahmed.ai.dev12@gmail.com.',
      forgotFail: 'الإيميل مجاش. جرب تاني بعد دقيقة.',
      mismatch: 'الباسوردين مش زي بعض.',
      shortpass: 'خلي الباسورد 8 حروف على الأقل.',
      saved: 'تم. الباسورد اتغير وانت داخل.',
      linkbad: 'محصلش. ممكن اللينك انتهت صلاحيته، أو الباسورد هو نفسه القديم. اطلب لينك جديد وجرب باسورد مختلف.',
      empty: 'مفيش رسايل لسه.',
      count: function (n, unread) { return n + (n === 1 ? ' رسالة، ' : ' رسايل، ') + unread + ' مش مقروءة.'; },
      load: 'الرسايل مجابتش.',
      more: 'تفاصيل',
      emailLabel: 'الإيميل',
      serviceLabel: 'الخدمة',
      pageLabel: 'جت من',
      mark: 'علّمها مقروءة',
      marked: 'مقروءة',
      signout: 'خروج',
      nophone: 'مفيش رقم',
      noemail: 'مفيش إيميل'
    }
  }[lang];

  /* One owner account. The username is what he types; Supabase only ever sees the email. */
  var OWNER_EMAIL = 'ahmed.ai.dev12@gmail.com';
  var USERNAMES = { 'ahmed-adly': OWNER_EMAIL };

  function emailFor(name) {
    var key = String(name || '').trim().toLowerCase();
    return USERNAMES[key] || null;
  }

  var statusEl = root.querySelector('.form-status');
  var signinForm = root.querySelector('.admin-signin');
  var inbox = root.querySelector('.admin-inbox');
  var listEl = root.querySelector('[data-list]');
  var countEl = root.querySelector('[data-count]');
  var signoutBtn = root.querySelector('[data-signout]');
  var recoverForm = root.querySelector('.admin-recover');
  var forgotLink = root.querySelector('[data-forgot]');
  var sb = null;
  // A reset link comes back with the recovery tokens in the hash; the form must show
  // before the session is read, or the inbox would open instead.
  var recovering = /(^|[#&?])type=recovery/.test(window.location.hash || '');
  // Decorative avatar: if the photo fails to load, the letter behind it stays visible.
  var avatarImg = root.querySelector("[data-avatar] img");
  if (avatarImg) {
    var dropAvatar = function () { avatarImg.style.display = "none"; };
    avatarImg.addEventListener("error", dropAvatar);
    if (avatarImg.complete && avatarImg.naturalWidth === 0) dropAvatar();
  }

  function say(text, ok) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = 'form-status ' + (ok ? 'is-ok' : 'is-bad');
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try { return d.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB'); }
    catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); }
  }

  function render(rows) {
    listEl.textContent = '';
    if (!rows || !rows.length) {
      listEl.appendChild(el('p', 'admin-empty', COPY.empty));
      if (countEl) countEl.textContent = '';
      return;
    }
    var unread = 0;
    rows.forEach(function (m) {
      if (!m.is_read) unread += 1;
      var card = el('article', 'msg-card');
      card.setAttribute('data-read', m.is_read ? 'true' : 'false');

      var head = el('div', 'msg-head');
      var who = el('span', 'msg-who', m.name || '');
      who.dir = 'auto';
      head.appendChild(who);
      head.appendChild(el('span', 'msg-when', when(m.created_at)));
      card.appendChild(head);

      var contact = el('div', 'msg-contact');
      if (m.phone) {
        var tel = el('a', null, m.phone);
        tel.dir = 'ltr';
        tel.href = 'tel:' + String(m.phone).replace(/[^0-9+]/g, '');
        contact.appendChild(tel);
      } else {
        contact.appendChild(el('span', 'msg-service', COPY.nophone));
      }
      card.appendChild(contact);

      var body = el('p', 'msg-body', m.message || '');
      body.dir = 'auto';
      card.appendChild(body);

      // Email, service and the page it came from stay available but out of the way.
      var extra = el('details', 'msg-more');
      extra.appendChild(el('summary', null, COPY.more));
      if (m.email) {
        var line = el('p', 'msg-service', COPY.emailLabel + ': ');
        var mail = el('a', null, m.email);
        mail.href = 'mailto:' + m.email;
        line.appendChild(mail);
        extra.appendChild(line);
      }
      if (m.service) extra.appendChild(el('p', 'msg-service', COPY.serviceLabel + ': ' + m.service));
      if (m.path) extra.appendChild(el('p', 'msg-service', COPY.pageLabel + ': ' + m.path));
      card.appendChild(extra);

      var actions = el('div', 'msg-actions');
      if (m.is_read) {
        actions.appendChild(el('span', 'msg-service', COPY.marked));
      } else {
        var btn = el('button', 'btn btn-ghost btn-sm', COPY.mark);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          btn.disabled = true;
          sb.from('messages').update({ is_read: true }).eq('id', m.id).then(function (res) {
            if (res && res.error) { btn.disabled = false; say(COPY.load, false); return; }
            load();
          });
        });
        actions.appendChild(btn);
      }
      card.appendChild(actions);
      listEl.appendChild(card);
    });
    if (countEl) countEl.textContent = COPY.count(rows.length, unread);
  }

  function load() {
    sb.from('messages')
      .select('id,created_at,name,phone,email,service,message,lang,path,is_read')
      .order('created_at', { ascending: false })
      .limit(200)
      .then(function (res) {
        if (res && res.error) { say(COPY.load, false); return; }
        render(res ? res.data : []);
      }, function () { say(COPY.load, false); });
  }

  var heroLede = document.querySelector('.page-hero .lede');

  function showSession(session) {
    if (recovering) return;
    if (session) {
      if (signinForm) signinForm.hidden = true;
      if (inbox) inbox.hidden = false;
      if (heroLede) heroLede.hidden = true;
      load();
    } else {
      if (signinForm) signinForm.hidden = false;
      if (inbox) inbox.hidden = true;
      if (heroLede) heroLede.hidden = false;
      if (listEl) listEl.textContent = '';
      if (countEl) countEl.textContent = '';
    }
  }

  function showRecover() {
    recovering = true;
    if (signinForm) signinForm.hidden = true;
    if (inbox) inbox.hidden = true;
    if (recoverForm) recoverForm.hidden = false;
    if (heroLede) heroLede.hidden = true;
    if (statusEl) { statusEl.textContent = ''; statusEl.className = 'form-status'; }
  }

  function backToSignin() {
    recovering = false;
    if (recoverForm) recoverForm.hidden = true;
    if (signinForm) signinForm.hidden = false;
    if (inbox) inbox.hidden = true;
    if (heroLede) heroLede.hidden = false;
  }

  function start() {
    sb.auth.getSession().then(function (res) {
      showSession(res && res.data ? res.data.session : null);
    });
    sb.auth.onAuthStateChange(function (event, session) {
      if (event === 'PASSWORD_RECOVERY') { showRecover(); return; }
      showSession(session);
    });
    if (recovering) showRecover();

    if (signinForm) {
      signinForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var userEl = signinForm.querySelector('[name="username"]');
        var passEl = signinForm.querySelector('[name="password"]');
        var email = emailFor(userEl ? userEl.value : '');
        var pass = passEl ? passEl.value : '';
        if (!pass) return;
        // An unknown username fails the same way a wrong password does.
        if (!email) { say(COPY.badsignin, false); return; }
        say(COPY.signin, true);
        sb.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
          if (res && res.error) { say(COPY.badsignin, false); return; }
          say(COPY.signedin, true);
          if (passEl) passEl.value = '';
        }, function () { say(COPY.badsignin, false); });
      });
    }

    if (forgotLink) {
      forgotLink.addEventListener('click', function (event) {
        event.preventDefault();
        say(COPY.forgot, true);
        var back = window.location.origin + window.location.pathname;
        sb.auth.resetPasswordForEmail(OWNER_EMAIL, { redirectTo: back }).then(function (res) {
          if (res && res.error) { say(COPY.forgotFail, false); return; }
          say(COPY.forgotSent, true);
        }, function () { say(COPY.forgotFail, false); });
      });
    }

    if (recoverForm) {
      recoverForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var p1 = recoverForm.querySelector('[name="password"]');
        var p2 = recoverForm.querySelector('[name="password2"]');
        var a = p1 ? p1.value : '';
        var b = p2 ? p2.value : '';
        if (a.length < 8) { say(COPY.shortpass, false); return; }
        if (a !== b) { say(COPY.mismatch, false); return; }
        sb.auth.updateUser({ password: a }).then(function (res) {
          if (res && res.error) { backToSignin(); say(COPY.linkbad, false); return; }
          if (p1) p1.value = '';
          if (p2) p2.value = '';
          recovering = false;
          if (recoverForm) recoverForm.hidden = true;
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname);
          }
          say(COPY.saved, true);
          sb.auth.getSession().then(function (r) {
            showSession(r && r.data ? r.data.session : null);
          });
        }, function () { backToSignin(); say(COPY.linkbad, false); });
      });
    }

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        sb.auth.signOut().then(function () { say('', true); });
      });
    }
  }

  if (!cfg.url || !cfg.anonKey) {
    say(COPY.off, false);
    if (signinForm) signinForm.hidden = true;
    return;
  }

  var script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  script.onload = function () {
    try {
      sb = window.supabase.createClient(cfg.url, cfg.anonKey);
      start();
    } catch (e) { say(COPY.off, false); }
  };
  script.onerror = function () { say(COPY.off, false); };
  document.head.appendChild(script);
})();

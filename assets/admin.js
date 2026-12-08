/* Mubarmeg admin dashboard.
   Sign in with the username (it maps to the owner's email here, so the address is
   never typed on the page), then read the inbox straight from Supabase.
   Nothing is rendered before a session exists, and the page source holds no data.
   The public contact form can only insert; every read, update and delete below runs
   as the signed-in owner and is checked again by row level security. */
(function () {
  'use strict';

  var body = document.body;
  var isAr = body.getAttribute('data-lang') === 'ar';
  var cfg = window.MUBARMEG_SUPABASE || {};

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
      load: 'Could not load the messages.',
      deleted: 'Message deleted.',
      deleteFail: 'That did not delete. Try again.',
      marked: 'Marked as read.',
      unmarked: 'Marked as unread.',
      markFail: 'That did not save. Try again.',
      title: 'Dashboard',
      titleInbox: 'Inbox',
      hello: 'Welcome back, Ahmed Adly',
      helloSub: 'Everything that came in through the site is here.',
      openInbox: 'Open the inbox',
      total: 'Total messages',
      unread: 'Unread',
      handled: 'Handled',
      requests: 'Service requests',
      totalNote: 'Everything received',
      unreadNote: 'Waiting for you',
      handledNote: 'Already read',
      requestsNote: 'With a service chosen',
      chartTitle: 'Messages over the last 14 days',
      chartSub: 'Counted from the real rows',
      chartEmpty: 'No messages in the last 14 days.',
      recentTitle: 'Newest messages',
      recentSub: 'The five that came in last',
      viewAll: 'View all',
      none: 'Nothing here yet',
      noneSub: 'When someone sends the form, the message lands here.',
      noMatch: 'No messages match',
      noMatchSub: 'Try a different search or filter.',
      search: 'Search by name or email',
      allDates: 'Any date',
      today: 'Today',
      week: 'Last 7 days',
      month: 'Last 30 days',
      allStatus: 'Any status',
      onlyUnread: 'Unread',
      onlyRead: 'Read',
      colName: 'Name',
      colEmail: 'Email',
      colPhone: 'Phone',
      colDate: 'Date',
      colStatus: 'Status',
      colMessage: 'Message',
      read: 'Read',
      unreadTag: 'Unread',
      details: 'Message details',
      service: 'Service',
      page: 'Came from',
      language: 'Form language',
      received: 'Received',
      phone: 'Phone',
      email: 'Email',
      markRead: 'Mark as read',
      markUnread: 'Mark as unread',
      deleteBtn: 'Delete',
      close: 'Close',
      confirmTitle: 'Delete this message?',
      confirmBody: 'It is removed for good and cannot be brought back.',
      cancel: 'Cancel',
      confirm: 'Delete it',
      noPhone: 'No phone',
      noEmail: 'No email',
      noService: 'No service chosen',
      loading: 'Loading the messages...',
      notifications: 'Notifications',
      toggleTheme: 'Switch the theme',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      collapse: 'Collapse the sidebar',
      menu: 'Menu',
      signout: 'Sign out'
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
      load: 'الرسايل مجابتش.',
      deleted: 'الرسالة اتمسحت.',
      deleteFail: 'مش اتمسحت. جرب تاني.',
      marked: 'اتعلمت مقروءة.',
      unmarked: 'اتعلمت غير مقروءة.',
      markFail: 'محصلش. جرب تاني.',
      title: 'الدشبورد',
      titleInbox: 'الرسايل',
      hello: 'أهلاً بيك، احمد عدلي',
      helloSub: 'كل اللي وصل من الموقع موجود هنا.',
      openInbox: 'افتح الرسايل',
      total: 'إجمالي الرسايل',
      unread: 'غير مقروءة',
      handled: 'اتعاملت',
      requests: 'طلبات الخدمات',
      totalNote: 'كل اللي وصل',
      unreadNote: 'مستنية ردك',
      handledNote: 'اتقرت خلاص',
      requestsNote: 'فيها خدمة متحددة',
      chartTitle: 'الرسايل في آخر ١٤ يوم',
      chartSub: 'محسوبة من الرسايل نفسها',
      chartEmpty: 'مفيش رسايل في آخر ١٤ يوم.',
      recentTitle: 'أحدث الرسايل',
      recentSub: 'آخر خمس رسايل وصلت',
      viewAll: 'شوف الكل',
      none: 'مفيش حاجة لسه',
      noneSub: 'أول ما حد يبعت الفورم، الرسالة هتظهر هنا.',
      noMatch: 'مفيش رسايل مطابقة',
      noMatchSub: 'جرب بحث أو فلتر تاني.',
      search: 'دوّر بالاسم أو الإيميل',
      allDates: 'أي تاريخ',
      today: 'النهاردة',
      week: 'آخر ٧ أيام',
      month: 'آخر ٣٠ يوم',
      allStatus: 'أي حالة',
      onlyUnread: 'غير مقروءة',
      onlyRead: 'مقروءة',
      colName: 'الاسم',
      colEmail: 'الإيميل',
      colPhone: 'الموبايل',
      colDate: 'التاريخ',
      colStatus: 'الحالة',
      colMessage: 'الرسالة',
      read: 'مقروءة',
      unreadTag: 'جديدة',
      details: 'تفاصيل الرسالة',
      service: 'الخدمة',
      page: 'جت من',
      language: 'لغة الفورم',
      received: 'وصلت',
      phone: 'الموبايل',
      email: 'الإيميل',
      markRead: 'علّمها مقروءة',
      markUnread: 'علّمها غير مقروءة',
      deleteBtn: 'امسح',
      close: 'اقفل',
      confirmTitle: 'تمسح الرسالة دي؟',
      confirmBody: 'هتتشال خالص ومش هترجع تاني.',
      cancel: 'إلغاء',
      confirm: 'امسحها',
      noPhone: 'مفيش رقم',
      noEmail: 'مفيش إيميل',
      noService: 'مفيش خدمة متحددة',
      loading: 'بنجيب الرسايل...',
      notifications: 'الإشعارات',
      toggleTheme: 'غيّر الوضع',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الغامق',
      collapse: 'اقفل القايمة',
      menu: 'القايمة',
      signout: 'خروج'
    }
  }[isAr ? 'ar' : 'en'];

  /* One owner account. The username is what he types; Supabase only ever sees the email. */
  var OWNER_EMAIL = 'ahmed.ai.dev12@gmail.com';
  var USERNAMES = { 'ahmed-adly': OWNER_EMAIL };

  function emailFor(name) {
    var key = String(name || '').trim().toLowerCase();
    return USERNAMES[key] || null;
  }

  /* ---------- tiny helpers ---------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleString(isAr ? 'ar-EG' : 'en-GB', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return String(iso).slice(0, 16).replace('T', ' '); }
  }
  function el(id) { return document.getElementById(id); }

  /* ---------- elements ---------- */
  var gate = document.querySelector('[data-gate]');
  var app = document.querySelector('[data-app]');
  var view = document.querySelector('[data-view]');
  var pageTitle = document.querySelector('[data-page-title]');
  var statusEl = document.querySelector('[data-status]');
  var signinForm = document.querySelector('[data-signin]');
  var recoverForm = document.querySelector('[data-recover]');
  var forgotLink = document.querySelector('[data-forgot]');
  var signoutBtn = document.querySelector('[data-signout]');
  var drawer = document.querySelector('[data-drawer]');
  var scrim = document.querySelector('[data-scrim]');
  var sideScrim = document.querySelector('[data-side-scrim]');
  var modal = document.querySelector('[data-modal]');
  var toasts = document.querySelector('[data-toasts]');
  var navBadge = document.querySelector('[data-nav-unread]');
  var bellDot = document.querySelector('[data-bell-dot]');
  var themeBtn = document.querySelector('[data-theme-toggle]');
  var collapseBtn = document.querySelector('[data-collapse]');
  var burger = document.querySelector('[data-burger]');
  var avatarImg = document.querySelector('[data-avatar] img');

  // Decorative avatar: if the photo fails to load, the letter behind it stays visible.
  if (avatarImg) {
    var dropAvatar = function () { avatarImg.style.display = 'none'; };
    avatarImg.addEventListener('error', dropAvatar);
    if (avatarImg.complete && avatarImg.naturalWidth === 0) dropAvatar();
  }

  var state = {
    rows: [],
    loading: true,
    failed: false,
    search: '',
    status: 'all',
    date: 'all',
    openId: null,
    pendingDelete: null
  };

  function say(text, ok) {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = 'gate-status ' + (ok ? 'is-ok' : 'is-bad');
  }

  function toast(text, ok) {
    if (!toasts) return;
    var node = document.createElement('div');
    node.className = 'toast ' + (ok ? 'is-ok' : 'is-bad');
    node.setAttribute('role', 'status');
    node.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#' + (ok ? 'i-check' : 'i-alert') + '"></use></svg><span>' + esc(text) + '</span>';
    toasts.appendChild(node);
    setTimeout(function () {
      node.style.opacity = '0';
      setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 250);
    }, 4200);
  }

  /* ---------- theme + sidebar ---------- */
  function applyTheme(name) {
    document.documentElement.setAttribute('data-theme', name);
    try { localStorage.setItem('mubarmeg-theme', name); } catch (e) {}
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', COPY.toggleTheme);
      var label = themeBtn.querySelector('[data-theme-label]');
      if (label) label.textContent = name === 'light' ? COPY.darkMode : COPY.lightMode;
      var use = themeBtn.querySelector('use');
      if (use) use.setAttribute('href', name === 'light' ? '#i-moon' : '#i-sun');
    }
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('mubarmeg-theme'); } catch (e) {}
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
      renderChartTheme();
    });
  }
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      app.classList.toggle('is-collapsed');
      try { localStorage.setItem('mubarmeg-side', app.classList.contains('is-collapsed') ? 'collapsed' : 'open'); } catch (e) {}
    });
  }
  try {
    if (localStorage.getItem('mubarmeg-side') === 'collapsed') app.classList.add('is-collapsed');
  } catch (e) {}
  if (burger) {
    burger.addEventListener('click', function () { app.classList.toggle('is-open'); });
  }
  if (scrim) {
    scrim.addEventListener('click', function () { closeDrawer(); });
  }
  if (sideScrim) {
    sideScrim.addEventListener('click', function () { app.classList.remove('is-open'); });
  }

  /* ---------- data ---------- */
  function unreadCount() {
    return state.rows.filter(function (r) { return !r.is_read; }).length;
  }

  function paintBadges() {
    var n = unreadCount();
    if (navBadge) {
      navBadge.textContent = String(n);
      navBadge.hidden = n === 0;
    }
    if (bellDot) bellDot.hidden = n === 0;
    var base = COPY.title;
    document.title = (n ? '(' + n + ') ' : '') + base + ' | Mubarmeg';
  }

  function load() {
    state.loading = true;
    state.failed = false;
    render();
    sb.from('messages')
      .select('id,created_at,name,phone,email,service,message,lang,path,is_read')
      .order('created_at', { ascending: false })
      .limit(1000)
      .then(function (res) {
        state.loading = false;
        if (res && res.error) {
          state.failed = true;
          toast(COPY.load, false);
        } else {
          state.rows = (res && res.data) || [];
        }
        paintBadges();
        render();
      }, function () {
        state.loading = false;
        state.failed = true;
        toast(COPY.load, false);
        render();
      });
  }

  /* ---------- routing ---------- */
  function route() {
    var hash = String(location.hash || '').replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var name = parts[0] === 'inbox' ? 'inbox' : 'dashboard';
    state.openId = parts[1] || null;
    return name;
  }

  function go(path) {
    location.hash = '#/' + path;
  }

  function setActive(name) {
    var links = document.querySelectorAll('[data-route]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      link.classList.toggle('is-active', link.getAttribute('data-route') === name);
    }
    if (pageTitle) pageTitle.textContent = name === 'inbox' ? COPY.titleInbox : COPY.title;
  }

  window.addEventListener('hashchange', function () {
    app.classList.remove('is-open');
    render();
  });

  /* ---------- filters ---------- */
  function dateFloor() {
    var now = new Date();
    if (state.date === 'today') return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (state.date === 'week') return now.getTime() - 7 * 864e5;
    if (state.date === 'month') return now.getTime() - 30 * 864e5;
    return 0;
  }

  function filteredRows() {
    var q = state.search.trim().toLowerCase();
    var floor = dateFloor();
    return state.rows.filter(function (r) {
      if (q) {
        var hay = ((r.name || '') + ' ' + (r.email || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (state.status === 'unread' && r.is_read) return false;
      if (state.status === 'read' && !r.is_read) return false;
      if (floor && new Date(r.created_at).getTime() < floor) return false;
      return true;
    });
  }

  /* ---------- chart ---------- */
  var chartHost = null;

  function chartSeries() {
    var days = [];
    var now = new Date();
    for (var i = 13; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      days.push({ key: dayKey(d), date: d, n: 0 });
    }
    var index = {};
    days.forEach(function (day) { index[day.key] = day; });
    state.rows.forEach(function (r) {
      var d = new Date(r.created_at);
      if (isNaN(d.getTime())) return;
      var hit = index[dayKey(d)];
      if (hit) hit.n += 1;
    });
    return days;
  }

  function chartSvg(days) {
    var max = 0;
    days.forEach(function (d) { if (d.n > max) max = d.n; });
    if (max === 0) return '<p class="chart-empty">' + esc(COPY.chartEmpty) + '</p>';
    var top = Math.ceil(max);
    var W = 560, H = 210, left = 34, right = 8, bottom = 30, topPad = 12;
    var plotW = W - left - right, plotH = H - bottom - topPad;
    var step = plotW / days.length;
    var barW = Math.min(28, step * 0.58);
    var grid = '';
    for (var g = 0; g <= 3; g++) {
      var value = Math.round(top * g / 3);
      var y = topPad + plotH - (plotH * g / 3);
      grid += '<line x1="' + left + '" y1="' + y.toFixed(1) + '" x2="' + (W - right) + '" y2="' + y.toFixed(1) + '"></line>' +
        '<text class="chart-axis" x="' + (left - 8) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + value + '</text>';
    }
    var bars = '';
    days.forEach(function (day, i) {
      var h = top ? (day.n / top) * plotH : 0;
      var x = left + step * i + (step - barW) / 2;
      var y = topPad + plotH - h;
      var label = day.date.getDate() + '/' + (day.date.getMonth() + 1);
      bars += '<g class="chart-col">' +
        '<rect class="chart-bar" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(h, day.n ? 2 : 0).toFixed(1) + '" rx="4"><title>' + esc(label + ' — ' + day.n) + '</title></rect>' +
        '<text class="chart-axis" x="' + (x + barW / 2).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + day.date.getDate() + '</text>' +
        '</g>';
    });
    return '<div class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(COPY.chartTitle) + '">' +
      '<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#A98BFF"></stop><stop offset="100%" stop-color="#7C5CF5"></stop>' +
      '</linearGradient></defs>' +
      '<g class="chart-grid">' + grid + '</g>' + bars + '</svg></div>';
  }

  function renderChartTheme() {
    if (chartHost) {
      chartHost.innerHTML = chartSvg(chartSeries());
    }
  }

  /* ---------- views ---------- */
  function statsHtml() {
    var total = state.rows.length;
    var unread = unreadCount();
    var handled = total - unread;
    var requests = state.rows.filter(function (r) { return r.service && String(r.service).trim(); }).length;
    var cards = [
      { label: COPY.total, value: total, note: COPY.totalNote, icon: 'i-inbox' },
      { label: COPY.unread, value: unread, note: COPY.unreadNote, icon: 'i-bell', accent: unread > 0 },
      { label: COPY.handled, value: handled, note: COPY.handledNote, icon: 'i-check' },
      { label: COPY.requests, value: requests, note: COPY.requestsNote, icon: 'i-spark' }
    ];
    return '<div class="cards">' + cards.map(function (c) {
      return '<article class="card' + (c.accent ? ' is-accent' : '') + '">' +
        '<div class="card-top"><span class="card-label">' + esc(c.label) + '</span>' +
        '<svg class="icon" aria-hidden="true"><use href="#' + c.icon + '"></use></svg></div>' +
        '<span class="card-num">' + c.value + '</span>' +
        '<span class="card-note">' + esc(c.note) + '</span></article>';
    }).join('') + '</div>';
  }

  function recentHtml() {
    var rows = state.rows.slice(0, 5);
    if (!rows.length) {
      return '<div class="state"><svg class="icon" aria-hidden="true"><use href="#i-inbox"></use></svg>' +
        '<strong>' + esc(COPY.none) + '</strong><p>' + esc(COPY.noneSub) + '</p></div>';
    }
    return '<ul class="recent">' + rows.map(function (r) {
      return '<li><a href="#/inbox/' + esc(r.id) + '">' +
        '<span class="recent-top"><span class="recent-name">' + esc(r.name || COPY.noEmail) + '</span>' +
        '<span class="recent-when">' + esc(when(r.created_at)) + '</span></span>' +
        '<span class="recent-body">' + esc(r.message || '') + '</span></a></li>';
    }).join('') + '</ul>';
  }

  function dashboardHtml() {
    if (state.loading) {
      return '<div class="skel" aria-label="' + esc(COPY.loading) + '"><span style="height:92px"></span>' +
        '<span style="height:104px"></span><span style="height:260px"></span></div>';
    }
    return '<section class="hello">' +
      '<span class="admin-avatar admin-avatar-lg" data-avatar aria-hidden="true">A' +
      '<img src="/mubarmeg/assets/ahmed-avatar.jpg" alt="" width="92" height="92" decoding="async"></span>' +
      '<div class="hello-text"><h2>' + esc(COPY.hello) + '</h2><p>' + esc(COPY.helloSub) + '</p></div>' +
      '<a class="btn btn-primary" href="#/inbox">' + esc(COPY.openInbox) + '</a>' +
      '</section>' +
      statsHtml() +
      '<div class="split">' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.chartTitle) + '</h3>' +
      '<p>' + esc(COPY.chartSub) + '</p></div><div data-chart></div></section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.recentTitle) + '</h3>' +
      '<a class="btn btn-ghost btn-sm" href="#/inbox">' + esc(COPY.viewAll) + '</a></div>' +
      recentHtml() + '</section></div>';
  }

  function inboxHtml() {
    var rows = filteredRows();
    var head = '<section class="panel">' +
      '<div class="panel-head"><h3>' + esc(COPY.titleInbox) + '</h3>' +
      '<p>' + esc(state.rows.length ? (rows.length + ' / ' + state.rows.length) : '') + '</p></div>' +
      '<div class="toolbar">' +
      '<label class="search"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>' +
      '<input type="search" data-search value="' + esc(state.search) + '" placeholder="' + esc(COPY.search) + '" aria-label="' + esc(COPY.search) + '"></label>' +
      '<select class="select" data-date aria-label="' + esc(COPY.colDate) + '">' +
      option('all', COPY.allDates, state.date) + option('today', COPY.today, state.date) +
      option('week', COPY.week, state.date) + option('month', COPY.month, state.date) + '</select>' +
      '<select class="select" data-status aria-label="' + esc(COPY.colStatus) + '">' +
      option('all', COPY.allStatus, state.status) + option('unread', COPY.onlyUnread, state.status) +
      option('read', COPY.onlyRead, state.status) + '</select>' +
      '</div>';

    if (state.loading) {
      head += '<div class="skel" aria-label="' + esc(COPY.loading) + '"><span></span><span></span><span></span><span></span></div>';
    } else if (state.failed) {
      head += '<div class="state"><svg class="icon" aria-hidden="true"><use href="#i-alert"></use></svg>' +
        '<strong>' + esc(COPY.load) + '</strong></div>';
    } else if (!state.rows.length) {
      head += '<div class="state"><svg class="icon" aria-hidden="true"><use href="#i-inbox"></use></svg>' +
        '<strong>' + esc(COPY.none) + '</strong><p>' + esc(COPY.noneSub) + '</p></div>';
    } else if (!rows.length) {
      head += '<div class="state"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>' +
        '<strong>' + esc(COPY.noMatch) + '</strong><p>' + esc(COPY.noMatchSub) + '</p></div>';
    } else {
      head += '<div class="table-wrap"><table class="mail"><thead><tr>' +
        '<th>' + esc(COPY.colName) + '</th><th>' + esc(COPY.colEmail) + '</th>' +
        '<th>' + esc(COPY.colPhone) + '</th><th>' + esc(COPY.colDate) + '</th>' +
        '<th>' + esc(COPY.colStatus) + '</th><th>' + esc(COPY.colMessage) + '</th></tr></thead><tbody>' +
        rows.map(function (r) {
          return '<tr data-open="' + esc(r.id) + '" class="' + (r.is_read ? '' : 'is-unread') + '">' +
            '<td class="name-cell" data-label="' + esc(COPY.colName) + '">' + esc(r.name || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colEmail) + '">' + esc(r.email || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colPhone) + '" dir="ltr">' + esc(r.phone || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colDate) + '">' + esc(when(r.created_at)) + '</td>' +
            '<td data-label="' + esc(COPY.colStatus) + '"><span class="pill' + (r.is_read ? '' : ' is-unread') + '">' +
            esc(r.is_read ? COPY.read : COPY.unreadTag) + '</span></td>' +
            '<td class="msg-cell" data-label="' + esc(COPY.colMessage) + '">' + esc(r.message || '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    return head + '</section>';
  }

  function option(value, label, current) {
    return '<option value="' + esc(value) + '"' + (value === current ? ' selected' : '') + '>' + esc(label) + '</option>';
  }

  function render() {
    var name = route();
    setActive(name);
    if (!app || app.hidden) return;
    if (name === 'inbox') {
      view.innerHTML = inboxHtml();
      chartHost = null;
    } else {
      view.innerHTML = dashboardHtml();
      chartHost = view.querySelector('[data-chart]');
      if (chartHost) chartHost.innerHTML = chartSvg(chartSeries());
    }
    bindAvatarFallback();
    if (name === 'inbox' && state.openId) openDrawer(state.openId);
    else if (name === 'inbox') closeDrawer(true);
  }

  function bindAvatarFallback() {
    var img = view.querySelector('[data-avatar] img');
    if (!img) return;
    var drop = function () { img.style.display = 'none'; };
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  }

  /* ---------- drawer ---------- */
  function findRow(id) {
    for (var i = 0; i < state.rows.length; i++) {
      if (String(state.rows[i].id) === String(id)) return state.rows[i];
    }
    return null;
  }

  function openDrawer(id) {
    var row = findRow(id);
    if (!row || !drawer) return;
    state.openId = row.id;
    drawer.innerHTML = '<div class="drawer-head"><h3>' + esc(COPY.details) + '</h3>' +
      '<button class="btn btn-icon drawer-close" type="button" data-close aria-label="' + esc(COPY.close) + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg></button></div>' +
      '<div class="drawer-body"><dl class="dl">' +
      '<div><dt>' + esc(COPY.colName) + '</dt><dd>' + esc(row.name || '—') + '</dd></div>' +
      '<div><dt>' + esc(COPY.email) + '</dt><dd>' + (row.email
        ? '<a href="mailto:' + esc(row.email) + '" dir="ltr">' + esc(row.email) + '</a>' : esc(COPY.noEmail)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.phone) + '</dt><dd>' + (row.phone
        ? '<a href="tel:' + esc(String(row.phone).replace(/[^0-9+]/g, '')) + '" dir="ltr">' + esc(row.phone) + '</a>' : esc(COPY.noPhone)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.service) + '</dt><dd>' + esc(row.service || COPY.noService) + '</dd></div>' +
      '<div><dt>' + esc(COPY.received) + '</dt><dd>' + esc(when(row.created_at)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.page) + '</dt><dd dir="ltr">' + esc(row.path || '—') + '</dd></div>' +
      '<div><dt>' + esc(COPY.language) + '</dt><dd>' + esc(row.lang || '—') + '</dd></div>' +
      '</dl><div><span class="msg-label">' + esc(COPY.colMessage) + '</span>' +
      '<div class="bubble" dir="auto">' + esc(row.message || '') + '</div></div></div>' +
      '<div class="drawer-foot">' +
      '<button class="btn btn-ghost btn-sm" type="button" data-toggle-read="' + esc(row.id) + '">' +
      esc(row.is_read ? COPY.markUnread : COPY.markRead) + '</button>' +
      '<button class="btn btn-danger btn-sm" type="button" data-ask-delete="' + esc(row.id) + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>' + esc(COPY.deleteBtn) + '</button>' +
      '</div>';
    drawer.hidden = false;
    if (scrim) scrim.classList.add('is-on');
  }

  function closeDrawer(silent) {
    if (!drawer) return;
    drawer.hidden = true;
    drawer.innerHTML = '';
    state.openId = null;
    if (scrim) scrim.classList.remove('is-on');
    if (!silent && /^#\/inbox\/.+/.test(location.hash)) go('inbox');
  }

  /* ---------- confirm + delete ---------- */
  function askDelete(id) {
    state.pendingDelete = id;
    if (!modal) return;
    modal.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">' +
      '<h3 id="confirm-title">' + esc(COPY.confirmTitle) + '</h3>' +
      '<p>' + esc(COPY.confirmBody) + '</p>' +
      '<div class="modal-actions"><button class="btn btn-ghost" type="button" data-cancel>' + esc(COPY.cancel) + '</button>' +
      '<button class="btn btn-danger" type="button" data-confirm-delete>' + esc(COPY.confirm) + '</button></div></div>';
    modal.hidden = false;
    var cancel = modal.querySelector('[data-cancel]');
    if (cancel) cancel.focus();
  }

  function closeModal() {
    state.pendingDelete = null;
    if (modal) { modal.hidden = true; modal.innerHTML = ''; }
  }

  function doDelete() {
    var id = state.pendingDelete;
    if (!id) return;
    var btn = modal && modal.querySelector('[data-confirm-delete]');
    if (btn) { btn.disabled = true; btn.textContent = COPY.loading; }
    sb.from('messages').delete().eq('id', id).then(function (res) {
      if (res && res.error) {
        toast(COPY.deleteFail, false);
        closeModal();
        return;
      }
      state.rows = state.rows.filter(function (r) { return String(r.id) !== String(id); });
      closeModal();
      closeDrawer(true);
      paintBadges();
      render();
      toast(COPY.deleted, true);
    }, function () {
      toast(COPY.deleteFail, false);
      closeModal();
    });
  }

  function toggleRead(id) {
    var row = findRow(id);
    if (!row) return;
    var next = !row.is_read;
    sb.from('messages').update({ is_read: next }).eq('id', id).then(function (res) {
      if (res && res.error) { toast(COPY.markFail, false); return; }
      row.is_read = next;
      paintBadges();
      render();
      if (state.openId) openDrawer(id);
      toast(next ? COPY.marked : COPY.unmarked, true);
    }, function () { toast(COPY.markFail, false); });
  }

  /* ---------- view events ---------- */
  if (view) {
    view.addEventListener('click', function (event) {
      var open = event.target.closest('[data-open]');
      if (open) { go('inbox/' + open.getAttribute('data-open')); return; }
    });
    view.addEventListener('input', function (event) {
      if (event.target.matches('[data-search]')) {
        state.search = event.target.value;
        var pos = event.target.selectionStart;
        render();
        var again = view.querySelector('[data-search]');
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      }
    });
    view.addEventListener('change', function (event) {
      if (event.target.matches('[data-date]')) { state.date = event.target.value; render(); }
      if (event.target.matches('[data-status]')) { state.status = event.target.value; render(); }
    });
  }

  if (drawer) {
    drawer.addEventListener('click', function (event) {
      if (event.target.closest('[data-close]')) { closeDrawer(); return; }
      var read = event.target.closest('[data-toggle-read]');
      if (read) { toggleRead(read.getAttribute('data-toggle-read')); return; }
      var del = event.target.closest('[data-ask-delete]');
      if (del) askDelete(del.getAttribute('data-ask-delete'));
    });
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-cancel]') || event.target === modal) { closeModal(); return; }
      if (event.target.closest('[data-confirm-delete]')) doDelete();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (modal && !modal.hidden) { closeModal(); return; }
    if (drawer && !drawer.hidden) closeDrawer();
  });

  /* ---------- auth ---------- */
  var sb = null;
  // A reset link comes back with the recovery tokens in the hash; the form must show
  // before the session is read, or the dashboard would open instead.
  var recovering = /(^|[#&?])type=recovery/.test(window.location.hash || '');

  function showGate(kind) {
    if (gate) gate.hidden = false;
    if (app) app.hidden = true;
    if (kind === 'recover') {
      if (signinForm) signinForm.hidden = true;
      if (recoverForm) recoverForm.hidden = false;
    } else {
      if (recoverForm) recoverForm.hidden = true;
      if (signinForm) signinForm.hidden = false;
    }
  }

  function showApp() {
    if (gate) gate.hidden = true;
    if (app) app.hidden = false;
    if (!location.hash) location.hash = '#/dashboard';
    load();
    render();
  }

  function showSession(session) {
    if (recovering) return;
    if (session) showApp();
    else { showGate('signin'); closeDrawer(true); }
  }

  function showRecover() {
    recovering = true;
    showGate('recover');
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
          if (res && res.error) { showGate('signin'); say(COPY.linkbad, false); return; }
          if (p1) p1.value = '';
          if (p2) p2.value = '';
          recovering = false;
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname);
          }
          say(COPY.saved, true);
          sb.auth.getSession().then(function (r) {
            showSession(r && r.data ? r.data.session : null);
          });
        }, function () { showGate('signin'); say(COPY.linkbad, false); });
      });
    }

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        sb.auth.signOut().then(function () {
          state.rows = [];
          closeDrawer(true);
          say('', true);
        });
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

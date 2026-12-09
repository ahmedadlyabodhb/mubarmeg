/* Mubarmeg admin dashboard.
   Signs in with the username (it maps to the owner's email here, so the address is
   never typed on the page), then reads and writes the inbox straight from Supabase.
   Nothing renders before a session exists, the page source holds no data, and every
   read, update and delete runs as the signed-in owner and is checked again by row
   level security. The public contact form can only insert. */
(function () {
  'use strict';

  var body = document.body;
  var isAr = body.getAttribute('data-lang') === 'ar';
  var cfg = window.MUBARMEG_SUPABASE || {};

  var COPY = {
    en: {
      off: 'This page is not set up yet. Add the Supabase URL and anon key to assets/supabase-config.js.',
      signin: 'Signing in...', signedin: 'Signed in.', badsignin: 'That username and password did not match.',
      forgot: 'Sending the reset link...', forgotSent: 'If that account exists, a reset link is on its way. Check the inbox for ahmed.ai.dev12@gmail.com.',
      forgotFail: 'The reset email did not send. Try again in a minute.', mismatch: 'The two passwords do not match.',
      shortpass: 'Use at least 8 characters.', saved: 'Password saved. You are signed in.',
      linkbad: 'That did not save. The link may have expired, or the password is the same as the old one. Ask for a new link and try a different password.',
      load: 'Could not load the messages.', loadRetry: 'Try again',
      deleted: 'Message deleted.', deleteFail: 'That did not delete. Try again.',
      marked: 'Marked as read.', unmarked: 'Marked as unread.', markFail: 'That did not save. Try again.', savedMsg: 'Saved.',
      titleDashboard: 'Dashboard', titleInbox: 'Inbox', titleCustomers: 'Customers', titleReports: 'Reports', titleSettings: 'Settings',
      reportIntro: 'A clear view of the messages and requests received through your site.', reportTotal: 'All messages', report30: 'Last 30 days', reportOpen: 'Open requests', reportDone: 'Completed', reportRejected: 'Rejected', reportStatus: 'Requests by status', reportExport: 'Export CSV', reportNoData: 'There is no data to report yet.', reportExported: 'CSV file prepared.', crmCustomerIntro: 'Manage your customer contacts and their details.', crmRequestIntro: 'Track incoming work requests and update their progress.', crmProjectIntro: 'Keep project budgets, delivery dates and progress in one place.',
      crmSetup: 'Run gen/migrations/2026-12-09_crm.sql in the Supabase SQL Editor to enable CRM records.', crmLoadFail: 'CRM data could not be loaded. Check that the CRM migration has been applied.',
      addCustomer: 'Add customer', addRequest: 'New request', addProject: 'New project', addRecord: 'Save record', crmName: 'Name', crmCompany: 'Company', crmEmail: 'Email', crmPhone: 'Phone', crmService: 'Service', crmStatus: 'Status', crmNotes: 'Notes', crmCustomer: 'Customer', crmTitle: 'Title', crmBudget: 'Budget', crmCurrency: 'Currency', crmDelivery: 'Delivery date', crmStart: 'Start date', crmType: 'Service type', crmEmpty: 'No records yet.', crmNew: 'New', crmReview: 'Under review', crmProgress: 'In progress', crmCompleted: 'Completed', crmCancelled: 'Cancelled', crmLead: 'Lead', crmActive: 'Active', crmPast: 'Past', crmActivity: 'Recent activity', crmNoActivity: 'No activity yet.', crmRequests: 'Requests', crmProjects: 'Projects', crmTimeline: 'Activity log', crmRequestTitle: 'Service requests', crmProjectTitle: 'Projects', crmCustomerTitle: 'Customer management', crmSaveFail: 'Could not save. Check the fields and try again.', crmSaved: 'Saved successfully.', crmOther: 'Other', crmWebsite: 'Websites', crmSystems: 'Systems', crmAutomation: 'Automation', crmSupport: 'Support', crmClinic: 'Clinic', crmRestaurant: 'Restaurant', crmShop: 'Shop', crmOffice: 'Office', crmEducation: 'Education', crmNoCustomer: 'No customer selected',
      hello: 'Welcome back, Ahmed Adly', helloSub: 'Everything that came in through the site is here.', openInbox: 'Open the inbox',
      total: 'Total messages', unread: 'Unread', handled: 'Handled', requests: 'Service requests', customersMetric: 'Customers', customersMetricNote: 'Unique contacts', progressMetric: 'In progress', progressMetricNote: 'Active requests',
      totalNote: 'Everything received', unreadNote: 'Waiting for you', handledNote: 'Completed or rejected', requestsNote: 'With a service chosen',
      chartTitle: 'Messages over the last 14 days', chartSub: 'Bars are messages, the line is service requests', chartEmpty: 'No messages in the last 14 days.',
      chartMsg: 'Messages', chartReq: 'Requests',
      recentTitle: 'Newest messages', recentSub: 'The five that came in last', viewAll: 'View all',
      none: 'Nothing here yet', noneSub: 'When someone sends the form, the message lands here.',
      noMatch: 'No messages match', noMatchSub: 'Try a different search or filter.',
      search: 'Search by name or email', allDates: 'Any date', today: 'Today', week: 'Last 7 days', month: 'Last 30 days',
      allStatus: 'Any status', onlyUnread: 'Unread', onlyRead: 'Read',
      tabAll: 'All', tabNew: 'New', tabImportant: 'Important', tabArchived: 'Archived',
      colName: 'Name', colEmail: 'Email', colPhone: 'Phone', colDate: 'Date', colStatus: 'Status', colMessage: 'Message',
      read: 'Read', unreadTag: 'New',
      details: 'Message details', service: 'Service', page: 'Came from', language: 'Form language', received: 'Received',
      phone: 'Phone', email: 'Email', statusLabel: 'Status', changeStatus: 'Change the status',
      markRead: 'Mark as read', markUnread: 'Mark as unread', deleteBtn: 'Delete', close: 'Close',
      confirmTitle: 'Delete this message?', confirmBody: 'It is removed for good and cannot be brought back.',
      cancel: 'Cancel', confirm: 'Delete it',
      noPhone: 'No phone', noEmail: 'No email', noService: 'No service chosen', loading: 'Loading...',
      notifications: 'Notifications', toggleTheme: 'Switch the theme', lightMode: 'Light mode', darkMode: 'Dark mode',
      collapse: 'Collapse the sidebar', menu: 'Menu', signout: 'Sign out', viewSite: 'View site',
      notes: 'Internal notes', addNote: 'Add a note', notePlaceholder: 'Only you can read this', saveNote: 'Save the note',
      noNotes: 'No notes yet.', log: 'Change log', noLog: 'Nothing logged yet.',
      archive: 'Archive', unarchive: 'Restore', important: 'Important', importantOn: 'Marked important', importantOff: 'Not important any more',
      selected: 'selected', clear: 'Clear', bulkRead: 'Mark read', bulkUnread: 'Mark unread', bulkArchive: 'Archive', bulkRestore: 'Restore', bulkDelete: 'Delete',
      confirmBulkTitle: 'Delete the selected messages?', confirmBulkBody: 'They are removed for good and cannot be brought back.',
      showing: 'Showing', of: 'of',
      customers: 'Customers', custName: 'Customer', custEmail: 'Email', custPhone: 'Phone', custRequests: 'Requests', custOpen: 'Open', custLast: 'Last message', custAll: 'All messages',
      custEmpty: 'No customers yet', custEmptySub: 'Every customer who writes through the form shows up here.',
      settings: 'Settings', setProfile: 'Your details', displayName: 'Display name', saveProfile: 'Save the name',
      profileSaved: 'Name saved.', profileFail: 'That did not save. Try again.',
      setEmail: 'Sign-in email', emailHint: 'Changing it sends a confirmation link to the new address. The change only applies once you confirm it.',
      saveEmail: 'Change the email', emailSent: 'Confirmation sent. Check both inboxes.', emailFail: 'That did not send. Try again.',
      setPassword: 'Password', newPassword: 'New password', repeatPassword: 'Repeat the new password', savePassword: 'Save the password',
      passwordSaved: 'Password saved.', passwordFail: 'That did not save. Try a longer password.',
      setNotify: 'Notifications', notifyToggle: 'Notify me about new messages', themeLabel: 'Theme', notifyHint: 'Show a browser notification and a toast when a new message arrives. The dashboard checks every minute.',
      notifyOn: 'Notifications are on.', notifyOff: 'Notifications are off.', notifyDenied: 'The browser blocked notifications for this site.',
      appearance: 'Appearance', themeDark: 'Dark', themeLight: 'Light',
      languageLabel: 'Language', langHint: 'The dashboard in the other language.',
      replyEmail: 'Reply by email', replyHint: 'Opens your mail app with the address already filled in.',
      status_new: 'New', status_review: 'Under review', status_progress: 'In progress', status_done: 'Completed', status_rejected: 'Rejected',
      ev_created: 'Message received', ev_status: 'Status changed', ev_note: 'Note added', ev_read: 'Marked as read',
      ev_unread: 'Marked as unread', ev_important: 'Marked important', ev_unimportant: 'Important removed',
      ev_archive: 'Archived', ev_unarchive: 'Restored', ev_bulk: 'Bulk action',
      newMessage: 'A new message arrived.', pollFail: 'Could not check for new messages.',
      currentEmail: 'Signed in as', signedOut: 'You are signed out.', themeSaved: 'Appearance saved.'
    },
    ar: {
      off: 'الصفحة دي لسه مش متظبطة. ضيف رابط Supabase والمفتاح العام في assets/supabase-config.js.',
      signin: 'بنسجّل الدخول...', signedin: 'تم تسجيل الدخول.', badsignin: 'اسم المستخدم أو الباسورد مش متظبوطين.',
      forgot: 'بنبعت لينك تغيير الباسورد...', forgotSent: 'لو الحساب ده موجود، لينك تغيير الباسورد في طريقه. بص على إيميل ahmed.ai.dev12@gmail.com.',
      forgotFail: 'الإيميل مجاش. جرب تاني بعد دقيقة.', mismatch: 'الباسوردين مش زي بعض.',
      shortpass: 'خلي الباسورد 8 حروف على الأقل.', saved: 'تم. الباسورد اتغير وانت داخل.',
      linkbad: 'محصلش. ممكن اللينك انتهت صلاحيته، أو الباسورد هو نفسه القديم. اطلب لينك جديد وجرب باسورد مختلف.',
      load: 'الرسايل مجابتش.', loadRetry: 'جرب تاني',
      deleted: 'الرسالة اتمسحت.', deleteFail: 'مش اتمسحت. جرب تاني.',
      marked: 'اتعلمت مقروءة.', unmarked: 'اتعلمت غير مقروءة.', markFail: 'محصلش. جرب تاني.', savedMsg: 'اتحفظ.',
      titleDashboard: 'الدشبورد', titleInbox: 'الرسايل', titleCustomers: 'العملاء', titleReports: 'التقارير', titleSettings: 'الإعدادات',
      reportIntro: 'نظرة واضحة على الرسايل والطلبات اللي وصلت من الموقع.', reportTotal: 'كل الرسايل', report30: 'آخر ٣٠ يوم', reportOpen: 'طلبات مفتوحة', reportDone: 'مكتملة', reportRejected: 'مرفوضة', reportStatus: 'الطلبات حسب الحالة', reportExport: 'تصدير CSV', reportNoData: 'مفيش بيانات للتقرير لسه.', reportExported: 'ملف CSV جاهز للتنزيل.', crmCustomerIntro: 'نظّم بيانات العملاء ووسائل التواصل معاهم.', crmRequestIntro: 'تابع طلبات الشغل وحدّث حالتها أول بأول.', crmProjectIntro: 'تابع ميزانيات المشاريع ومواعيد التسليم والتقدم.',
      crmSetup: 'شغّل ملف gen/migrations/2026-12-09_crm.sql من SQL Editor في Supabase لتفعيل إدارة العملاء والمشاريع.', crmLoadFail: 'مش قادرين نحمّل بيانات إدارة العملاء. اتأكد إنك شغّلت ملف إعداد قاعدة البيانات.',
      addCustomer: 'إضافة عميل', addRequest: 'طلب جديد', addProject: 'مشروع جديد', addRecord: 'حفظ البيانات', crmName: 'الاسم', crmCompany: 'الشركة', crmEmail: 'الإيميل', crmPhone: 'الموبايل', crmService: 'الخدمة', crmStatus: 'الحالة', crmNotes: 'ملاحظات', crmCustomer: 'العميل', crmTitle: 'العنوان', crmBudget: 'الميزانية', crmCurrency: 'العملة', crmDelivery: 'موعد التسليم', crmStart: 'تاريخ البداية', crmType: 'نوع الخدمة', crmEmpty: 'مفيش سجلات لسه.', crmNew: 'جديد', crmReview: 'قيد المراجعة', crmProgress: 'قيد التنفيذ', crmCompleted: 'مكتمل', crmCancelled: 'ملغي', crmLead: 'عميل محتمل', crmActive: 'نشط', crmPast: 'سابق', crmActivity: 'آخر النشاطات', crmNoActivity: 'مفيش نشاطات لسه.', crmRequests: 'الطلبات', crmProjects: 'المشاريع', crmTimeline: 'سجل النشاط', crmRequestTitle: 'طلبات الخدمات', crmProjectTitle: 'المشاريع', crmCustomerTitle: 'إدارة العملاء', crmSaveFail: 'محصلش حفظ. راجع البيانات وجرب تاني.', crmSaved: 'اتحفظت بنجاح.', crmOther: 'أخرى', crmWebsite: 'مواقع إلكترونية', crmSystems: 'أنظمة', crmAutomation: 'أتمتة', crmSupport: 'دعم فني', crmClinic: 'عيادة', crmRestaurant: 'مطعم', crmShop: 'متجر', crmOffice: 'مكتب', crmEducation: 'تعليم', crmNoCustomer: 'من غير عميل محدد',
      hello: 'أهلاً بيك، احمد عدلي', helloSub: 'كل اللي وصل من الموقع موجود هنا.', openInbox: 'افتح الرسايل',
      total: 'إجمالي الرسايل', unread: 'غير مقروءة', handled: 'اتعاملت', requests: 'طلبات الخدمات', customersMetric: 'العملاء', customersMetricNote: 'عملاء مختلفين', progressMetric: 'قيد التنفيذ', progressMetricNote: 'طلبات شغالة',
      totalNote: 'كل اللي وصل', unreadNote: 'مستنية ردك', handledNote: 'خلصت أو اترفضت', requestsNote: 'فيها خدمة متحددة',
      chartTitle: 'الرسايل في آخر ١٤ يوم', chartSub: 'الأعمدة الرسايل، والخط طلبات الخدمات', chartEmpty: 'مفيش رسايل في آخر ١٤ يوم.',
      chartMsg: 'الرسايل', chartReq: 'الطلبات',
      recentTitle: 'أحدث الرسايل', recentSub: 'آخر خمس رسايل وصلت', viewAll: 'شوف الكل',
      none: 'مفيش حاجة لسه', noneSub: 'أول ما حد يبعت الفورم، الرسالة هتظهر هنا.',
      noMatch: 'مفيش رسايل مطابقة', noMatchSub: 'جرب بحث أو فلتر تاني.',
      search: 'دوّر بالاسم أو الإيميل', allDates: 'أي تاريخ', today: 'النهاردة', week: 'آخر ٧ أيام', month: 'آخر ٣٠ يوم',
      allStatus: 'أي حالة', onlyUnread: 'غير مقروءة', onlyRead: 'مقروءة',
      tabAll: 'الكل', tabNew: 'جديدة', tabImportant: 'مهمة', tabArchived: 'مؤرشفة',
      colName: 'الاسم', colEmail: 'الإيميل', colPhone: 'الموبايل', colDate: 'التاريخ', colStatus: 'الحالة', colMessage: 'الرسالة',
      read: 'مقروءة', unreadTag: 'جديدة',
      details: 'تفاصيل الرسالة', service: 'الخدمة', page: 'جت من', language: 'لغة الفورم', received: 'وصلت',
      phone: 'الموبايل', email: 'الإيميل', statusLabel: 'الحالة', changeStatus: 'غيّر الحالة',
      markRead: 'علّمها مقروءة', markUnread: 'علّمها غير مقروءة', deleteBtn: 'امسح', close: 'اقفل',
      confirmTitle: 'تمسح الرسالة دي؟', confirmBody: 'هتتشال خالص ومش هترجع تاني.',
      cancel: 'إلغاء', confirm: 'امسحها',
      noPhone: 'مفيش رقم', noEmail: 'مفيش إيميل', noService: 'مفيش خدمة متحددة', loading: 'بنجيب...',
      notifications: 'الإشعارات', toggleTheme: 'غيّر الوضع', lightMode: 'الوضع الفاتح', darkMode: 'الوضع الغامق',
      collapse: 'اقفل القايمة', menu: 'القايمة', signout: 'خروج', viewSite: 'شوف الموقع',
      notes: 'ملاحظات داخلية', addNote: 'ضيف ملاحظة', notePlaceholder: 'محدش بيشوفها غيرك', saveNote: 'احفظ الملاحظة',
      noNotes: 'مفيش ملاحظات لسه.', log: 'سجل التغييرات', noLog: 'مفيش تغييرات لسه.',
      archive: 'أرشفة', unarchive: 'رجّعها', important: 'مهمة', importantOn: 'اتعلمت مهمة', importantOff: 'شيلنا علامة الأهمية',
      selected: 'محددة', clear: 'إلغاء التحديد', bulkRead: 'مقروءة', bulkUnread: 'غير مقروءة', bulkArchive: 'أرشفة', bulkRestore: 'رجّعها', bulkDelete: 'امسح',
      confirmBulkTitle: 'تمسح الرسايل المحددة؟', confirmBulkBody: 'هتتشال خالص ومش هترجع تاني.',
      showing: 'بتشوف', of: 'من',
      customers: 'العملاء', custName: 'العميل', custEmail: 'الإيميل', custPhone: 'الموبايل', custRequests: 'الطلبات', custOpen: 'مفتوحة', custLast: 'آخر رسالة', custAll: 'كل الرسايل',
      custEmpty: 'مفيش عملاء لسه', custEmptySub: 'أي عميل يبعت من الفورم هيظهر هنا.',
      settings: 'الإعدادات', setProfile: 'بياناتك', displayName: 'الاسم اللي يظهر', saveProfile: 'احفظ الاسم',
      profileSaved: 'الاسم اتحفظ.', profileFail: 'محصلش. جرب تاني.',
      setEmail: 'إيميل الدخول', emailHint: 'لو غيرته، هيتبعت لينك تأكيد على العنوان الجديد، والتغيير مش هيتطبق غير لما تأكده.',
      saveEmail: 'غيّر الإيميل', emailSent: 'اتبعت لينك التأكيد. بص على الإيميلين.', emailFail: 'مش اتبعت. جرب تاني.',
      setPassword: 'الباسورد', newPassword: 'الباسورد الجديد', repeatPassword: 'كرر الباسورد الجديد', savePassword: 'احفظ الباسورد',
      passwordSaved: 'الباسورد اتحفظ.', passwordFail: 'محصلش. جرب باسورد أطول.',
      setNotify: 'الإشعارات', notifyToggle: 'بلّغني أول ما رسالة جديدة توصل', themeLabel: 'الوضع', notifyHint: 'إشعار من المتصفح ورسالة صغيرة أول ما رسالة جديدة توصل. الدشبورد بيتأكد كل دقيقة.',
      notifyOn: 'الإشعارات شغالة.', notifyOff: 'الإشعارات مقفولة.', notifyDenied: 'المتصفح رفض الإشعارات للموقع ده.',
      appearance: 'الشكل', themeDark: 'غامق', themeLight: 'فاتح',
      languageLabel: 'اللغة', langHint: 'الدشبورد باللغة التانية.',
      replyEmail: 'رد بالإيميل', replyHint: 'بيفتح برنامج الإيميل عندك والعنوان متكتب.',
      status_new: 'جديد', status_review: 'قيد المراجعة', status_progress: 'قيد التنفيذ', status_done: 'مكتمل', status_rejected: 'مرفوض',
      ev_created: 'الرسالة وصلت', ev_status: 'الحالة اتغيرت', ev_note: 'ملاحظة اتضافت', ev_read: 'اتعلمت مقروءة',
      ev_unread: 'اتعلمت غير مقروءة', ev_important: 'اتعلمت مهمة', ev_unimportant: 'شيلنا علامة الأهمية',
      ev_archive: 'اتأرشفت', ev_unarchive: 'اترجعت', ev_bulk: 'إجراء جماعي',
      newMessage: 'وصلت رسالة جديدة.', pollFail: 'مش عارفين نتأكد من الرسايل الجديدة.',
      currentEmail: 'مسجل ب', signedOut: 'انت خرجت.', themeSaved: 'الشكل اتحفظ.'
    }
  }[isAr ? 'ar' : 'en'];

  var STATUS = {
    new: { label: COPY.status_new, cls: 'st-new' },
    review: { label: COPY.status_review, cls: 'st-review' },
    progress: { label: COPY.status_progress, cls: 'st-progress' },
    done: { label: COPY.status_done, cls: 'st-done' },
    rejected: { label: COPY.status_rejected, cls: 'st-rejected' }
  };
  var STATUS_ORDER = ['new', 'review', 'progress', 'done', 'rejected'];

  /* One owner account. The username is what he types; Supabase only ever sees the email. */
  var OWNER_EMAIL = 'ahmed.ai.dev12@gmail.com';
  var USERNAMES = { 'ahmed-adly': OWNER_EMAIL };
  function emailFor(name) { return USERNAMES[String(name || '').trim().toLowerCase()] || null; }

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleString(isAr ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return String(iso).slice(0, 16).replace('T', ' '); }
  }
  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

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
  var whoName = document.querySelector('[data-who-name]');

  if (avatarImg) {
    var dropAvatar = function () { avatarImg.style.display = 'none'; };
    avatarImg.addEventListener('error', dropAvatar);
    if (avatarImg.complete && avatarImg.naturalWidth === 0) dropAvatar();
  }

  var state = {
    rows: [], loading: true, failed: false,
    search: '', status: 'all', date: 'all', tab: 'all',
    openId: null, detail: null, detailLoading: false,
    picked: {}, pendingDelete: null, pendingKind: null,
    user: null, newest: null, pollTimer: null, profileName: '',
    crmCustomers: [], crmRequests: [], crmProjects: [], crmActivity: [], crmReady: false, crmLoading: false, crmError: false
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
    node.innerHTML = icon(ok ? 'check' : 'alert') + '<span>' + esc(text) + '</span>';
    toasts.appendChild(node);
    setTimeout(function () {
      node.style.opacity = '0';
      setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 260);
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
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', name === 'light' ? '#F4F2FB' : '#070D17');
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('mubarmeg-theme'); } catch (e) {}
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      toast(COPY.themeSaved, true);
      if (state.detail) renderDrawer();
    });
  }
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      app.classList.toggle('is-collapsed');
      try { localStorage.setItem('mubarmeg-side', app.classList.contains('is-collapsed') ? 'collapsed' : 'open'); } catch (e) {}
    });
  }
  try { if (localStorage.getItem('mubarmeg-side') === 'collapsed') app.classList.add('is-collapsed'); } catch (e) {}
  if (burger) burger.addEventListener('click', function () { app.classList.toggle('is-open'); });
  if (sideScrim) sideScrim.addEventListener('click', function () { app.classList.remove('is-open'); });
  if (scrim) scrim.addEventListener('click', function () { closeDrawer(); });

  /* ---------- data ---------- */
  var sb = null;
  var COLS = 'id,created_at,name,phone,email,service,message,lang,path,is_read,status,is_important,is_archived';

  function unreadCount() { return state.rows.filter(function (r) { return !r.is_read; }).length; }

  function paintBadges() {
    var n = unreadCount();
    if (navBadge) { navBadge.textContent = String(n); navBadge.hidden = n === 0; }
    if (bellDot) bellDot.hidden = n === 0;
    var route = currentRoute();
    var label = route === 'inbox' ? COPY.titleInbox : route === 'customers' ? COPY.titleCustomers : route === 'requests' ? COPY.crmRequestTitle : route === 'projects' ? COPY.crmProjectTitle : route === 'reports' ? COPY.titleReports : route === 'activity' ? COPY.crmTimeline : route === 'settings' ? COPY.titleSettings : COPY.titleDashboard;
    document.title = (n ? '(' + n + ') ' : '') + label + ' | Mubarmeg';
  }

  function loadCrm() {
    state.crmLoading = true;
    Promise.all([
      sb.from('customers').select('*').order('updated_at', { ascending: false }).limit(500),
      sb.from('service_requests').select('*').order('created_at', { ascending: false }).limit(500),
      sb.from('projects').select('*').order('updated_at', { ascending: false }).limit(500),
      sb.from('activity_log').select('*').order('created_at', { ascending: false }).limit(30)
    ]).then(function (out) {
      state.crmLoading = false;
      state.crmError = out.some(function (r) { return !r || r.error; });
      state.crmReady = !state.crmError;
      if (state.crmReady) {
        state.crmCustomers = out[0].data || [];
        state.crmRequests = out[1].data || [];
        state.crmProjects = out[2].data || [];
        state.crmActivity = out[3].data || [];
      }
      if (['customers','requests','projects','activity'].indexOf(currentRoute()) !== -1) render();
    }, function () { state.crmLoading = false; state.crmError = true; state.crmReady = false; render(); });
  }

  function load() {
    state.loading = true;
    loadCrm();
    state.failed = false;
    render();
    sb.from('messages').select(COLS).order('created_at', { ascending: false }).limit(1000).then(function (res) {
      state.loading = false;
      if (res && res.error) { state.failed = true; toast(COPY.load, false); }
      else {
        state.rows = (res && res.data) || [];
        if (state.rows.length) state.newest = state.rows[0].id;
      }
      paintBadges();
      render();
    }, function () {
      state.loading = false; state.failed = true; toast(COPY.load, false); render();
    });
  }

  function findRow(id) {
    for (var i = 0; i < state.rows.length; i++) if (String(state.rows[i].id) === String(id)) return state.rows[i];
    return null;
  }

  function logEvent(kind, detail) {
    var ids = Array.isArray(state.pendingLogIds) ? state.pendingLogIds : [];
    if (!ids.length) return Promise.resolve();
    var rows = ids.map(function (id) { return { message_id: id, kind: kind, detail: detail || null }; });
    state.pendingLogIds = null;
    return sb.from('message_events').insert(rows).then(function () {}, function () {});
  }

  function updateRows(ids, patch, kind, detail, okText) {
    state.pendingLogIds = ids;
    return sb.from('messages').update(patch).in('id', ids).then(function (res) {
      if (res && res.error) { toast(COPY.markFail, false); return false; }
      logEvent(kind, detail);
      ids.forEach(function (id) {
        var row = findRow(id);
        if (row) for (var k in patch) row[k] = patch[k];
      });
      paintBadges();
      if (okText) toast(okText, true);
      if (state.detail && ids.indexOf(state.detail.row.id) !== -1) loadDetail(state.detail.row.id);
      render();
      return true;
    }, function () { toast(COPY.markFail, false); return false; });
  }

  function deleteRows(ids) {
    return sb.from('messages').delete().in('id', ids).then(function (res) {
      if (res && res.error) { toast(COPY.deleteFail, false); return false; }
      state.rows = state.rows.filter(function (r) { return ids.indexOf(String(r.id)) === -1 && ids.indexOf(r.id) === -1; });
      ids.forEach(function (id) { delete state.picked[id]; });
      paintBadges();
      toast(COPY.deleted, true);
      render();
      return true;
    }, function () { toast(COPY.deleteFail, false); return false; });
  }

  function loadDetail(id) {
    var row = findRow(id);
    if (!row) { closeDrawer(true); return; }
    state.detailLoading = true;
    state.detail = { row: row, notes: [], events: [], loaded: false };
    renderDrawer();
    Promise.all([
      sb.from('message_notes').select('id,body,created_at').eq('message_id', id).order('created_at', { ascending: true }),
      sb.from('message_events').select('id,kind,detail,created_at').eq('message_id', id).order('created_at', { ascending: true })
    ]).then(function (out) {
      var notes = out[0] && out[0].data ? out[0].data : [];
      var events = out[1] && out[1].data ? out[1].data : [];
      state.detailLoading = false;
      state.detail = { row: findRow(id) || row, notes: notes, events: events, loaded: true };
      renderDrawer();
    }, function () {
      state.detailLoading = false;
      state.detail = { row: row, notes: [], events: [], loaded: true };
      renderDrawer();
    });
  }

  function addNote(id, body) {
    var text = String(body || '').trim();
    if (!text) return;
    sb.from('message_notes').insert([{ message_id: id, body: text }]).then(function (res) {
      if (res && res.error) { toast(COPY.markFail, false); return; }
      state.pendingLogIds = [id];
      logEvent('note', text.slice(0, 120));
      toast(COPY.savedMsg, true);
      loadDetail(id);
    }, function () { toast(COPY.markFail, false); });
  }

  /* ---------- polling for new messages ---------- */
  function poll() {
    if (!sb || !state.user || document.hidden) return;
    sb.from('messages').select('id,created_at,name').order('created_at', { ascending: false }).limit(1).then(function (res) {
      if (!res || res.error || !res.data || !res.data.length) return;
      var newest = res.data[0];
      if (state.newest && String(newest.id) !== String(state.newest)) {
        state.newest = newest.id;
        notifyNew(newest);
        load();
      } else if (!state.newest) {
        state.newest = newest.id;
      }
    }, function () {});
  }

  function notifyNew(row) {
    toast(COPY.newMessage + (row.name ? ' — ' + row.name : ''), true);
    var want = false;
    try { want = localStorage.getItem('mubarmeg-notify') === 'on'; } catch (e) {}
    if (want && window.Notification && Notification.permission === 'granted') {
      try {
        new Notification('Mubarmeg', { body: COPY.newMessage + (row.name ? ' — ' + row.name : ''), icon: '/mubarmeg/assets/icon-192.png' });
      } catch (e) {}
    }
  }

  function startPolling() {
    if (state.pollTimer) clearInterval(state.pollTimer);
    state.pollTimer = setInterval(poll, 60000);
  }

  /* ---------- routing ---------- */
  function currentRoute() {
    var hash = String(location.hash || '').replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var name = parts[0] || 'dashboard';
    if (['dashboard', 'inbox', 'customers', 'requests', 'projects', 'reports', 'activity', 'settings'].indexOf(name) === -1) name = 'dashboard';
    state.openId = name === 'inbox' ? (parts[1] || null) : null;
    return name;
  }

  function go(path) { location.hash = '#/' + path; }

  function setActive(name) {
    var links = document.querySelectorAll('[data-route]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('is-active', links[i].getAttribute('data-route') === name);
    }
    if (pageTitle) {
      pageTitle.textContent = name === 'inbox' ? COPY.titleInbox : name === 'customers' ? COPY.titleCustomers
        : name === 'requests' ? COPY.crmRequestTitle : name === 'projects' ? COPY.crmProjectTitle
        : name === 'reports' ? COPY.titleReports : name === 'activity' ? COPY.crmTimeline : name === 'settings' ? COPY.titleSettings : COPY.titleDashboard;
    }
  }

  window.addEventListener('hashchange', function () { app.classList.remove('is-open'); render(); });

  /* ---------- filters ---------- */
  function dateFloor() {
    var now = new Date();
    if (state.date === 'today') return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (state.date === 'week') return now.getTime() - 7 * 864e5;
    if (state.date === 'month') return now.getTime() - 30 * 864e5;
    return 0;
  }

  function tabRows() {
    return state.rows.filter(function (r) {
      if (state.tab === 'archived') return !!r.is_archived;
      if (r.is_archived) return false;
      if (state.tab === 'new') return !r.is_read;
      if (state.tab === 'important') return !!r.is_important;
      return true;
    });
  }

  function filteredRows() {
    var q = state.search.trim().toLowerCase();
    var floor = dateFloor();
    return tabRows().filter(function (r) {
      if (q) {
        var hay = ((r.name || '') + ' ' + (r.email || '') + ' ' + (r.phone || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (state.status !== 'all' && (r.status || 'new') !== state.status) return false;
      if (floor && new Date(r.created_at).getTime() < floor) return false;
      return true;
    });
  }

  /* ---------- chart ---------- */
  var chartHost = null;

  function chartSeries() {
    var days = [], now = new Date();
    for (var i = 13; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      days.push({ key: dayKey(d), date: d, n: 0, req: 0 });
    }
    var index = {};
    days.forEach(function (day) { index[day.key] = day; });
    state.rows.forEach(function (r) {
      var d = new Date(r.created_at);
      if (isNaN(d.getTime())) return;
      var hit = index[dayKey(d)];
      if (!hit) return;
      hit.n += 1;
      if (r.service && String(r.service).trim()) hit.req += 1;
    });
    return days;
  }

  function chartSvg(days) {
    var max = 0;
    days.forEach(function (d) { if (d.n > max) max = d.n; });
    if (!max) return '<p class="chart-empty">' + esc(COPY.chartEmpty) + '</p>';
    var top = Math.ceil(max), W = 560, H = 210, left = 34, right = 10, bottom = 30, topPad = 12;
    var plotW = W - left - right, plotH = H - bottom - topPad, step = plotW / days.length;
    var barW = Math.min(26, step * 0.56), grid = '', pts = [];
    var ticks = [];
    if (top <= 4) { for (var t0 = 0; t0 <= top; t0++) ticks.push(t0); }
    else { for (var t1 = 0; t1 <= 3; t1++) ticks.push(Math.round(top * t1 / 3)); }
    ticks = ticks.filter(function (v, i) { return ticks.indexOf(v) === i; });
    ticks.forEach(function (value) {
      var y = topPad + plotH - (plotH * value / top);
      grid += '<line x1="' + left + '" y1="' + y.toFixed(1) + '" x2="' + (W - right) + '" y2="' + y.toFixed(1) + '"></line>' +
        '<text class="chart-axis" x="' + (left - 8) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + value + '</text>';
    });
    var bars = '';
    days.forEach(function (day, i) {
      var h = (day.n / top) * plotH;
      var x = left + step * i + (step - barW) / 2;
      var y = topPad + plotH - h;
      var cx = x + barW / 2;
      var cy = topPad + plotH - (day.req / top) * plotH;
      pts.push(cx.toFixed(1) + ',' + cy.toFixed(1));
      bars += '<g class="chart-col">' +
        '<rect class="chart-bar" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(h, day.n ? 2 : 0).toFixed(1) + '" rx="4"><title>' +
        esc(day.date.getDate() + '/' + (day.date.getMonth() + 1) + ' — ' + COPY.chartMsg + ': ' + day.n + ', ' + COPY.chartReq + ': ' + day.req) + '</title></rect>' +
        '<text class="chart-axis" x="' + cx.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + day.date.getDate() + '</text></g>';
    });
    return '<div class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(COPY.chartTitle) + '">' +
      '<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A98BFF"></stop>' +
      '<stop offset="100%" stop-color="#7C5CF5"></stop></linearGradient></defs>' +
      '<g class="chart-grid">' + grid + '</g>' + bars +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#5FE3C0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".9"></polyline>' +
      '</svg></div>';
  }

  /* ---------- dashboard ---------- */
  function statsHtml() {
    var total = state.rows.length;
    var unread = unreadCount();
    var handled = state.rows.filter(function (r) { return r.status === 'done' || r.status === 'rejected'; }).length;
    var requests = state.rows.filter(function (r) { return r.service && String(r.service).trim(); }).length;
    var customerCount = state.crmReady ? state.crmCustomers.length : customers().length;
    var inProgress = state.rows.filter(function (r) { return r.status === 'progress' || r.status === 'review'; }).length;
    var cards = [
      { label: COPY.total, value: total, note: COPY.totalNote, ic: 'inbox' },
      { label: COPY.unread, value: unread, note: COPY.unreadNote, ic: 'bell', accent: unread > 0 },
      { label: COPY.handled, value: handled, note: COPY.handledNote, ic: 'check' },
      { label: COPY.requests, value: requests, note: COPY.requestsNote, ic: 'spark' },
      { label: COPY.customersMetric, value: customerCount, note: COPY.customersMetricNote, ic: 'user' },
      { label: COPY.progressMetric, value: inProgress, note: COPY.progressMetricNote, ic: 'sliders' }
    ];
    return '<div class="cards">' + cards.map(function (c) {
      return '<article class="card' + (c.accent ? ' is-accent' : '') + '"><div class="card-top">' +
        '<span class="card-label">' + esc(c.label) + '</span>' + icon(c.ic) + '</div>' +
        '<span class="card-num">' + c.value + '</span><span class="card-note">' + esc(c.note) + '</span></article>';
    }).join('') + '</div>';
  }

  function recentHtml() {
    var rows = state.rows.slice(0, 5);
    if (!rows.length) {
      return '<div class="state">' + icon('inbox') + '<strong>' + esc(COPY.none) + '</strong><p>' + esc(COPY.noneSub) + '</p></div>';
    }
    return '<ul class="recent">' + rows.map(function (r) {
      return '<li><a href="#/inbox/' + esc(r.id) + '"><span class="recent-top">' +
        '<span class="recent-name">' + esc(r.name || COPY.noName || '—') + '</span>' +
        '<span class="recent-when">' + esc(when(r.created_at)) + '</span></span>' +
        '<span class="recent-body">' + esc(r.message || '') + '</span></a></li>';
    }).join('') + '</ul>';
  }

  function dashboardHtml() {
    if (state.loading) return '<div class="skel"><span style="height:96px"></span><span style="height:104px"></span><span style="height:260px"></span></div>';
    return '<section class="hello">' +
      '<span class="admin-avatar admin-avatar-lg" data-avatar aria-hidden="true">A<img src="/mubarmeg/assets/ahmed-avatar.jpg" alt="" width="92" height="92" decoding="async"></span>' +
      '<div class="hello-text"><h2>' + esc(COPY.hello) + '</h2><p>' + esc(COPY.helloSub) + '</p></div>' +
      '<a class="btn btn-primary" href="#/inbox">' + esc(COPY.openInbox) + '</a></section>' +
      statsHtml() +
      '<div class="split"><section class="panel"><div class="panel-head"><h3>' + esc(COPY.chartTitle) + '</h3><p>' + esc(COPY.chartSub) + '</p></div>' +
      '<div data-chart>' + chartSvg(chartSeries()) + '</div></section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.recentTitle) + '</h3>' +
      '<a class="btn btn-ghost btn-sm" href="#/inbox">' + esc(COPY.viewAll) + '</a></div>' + recentHtml() + '</section></div>';
  }

  /* ---------- inbox ---------- */
  function pickedIds() {
    return Object.keys(state.picked).filter(function (id) { return state.picked[id]; });
  }

  function statusPill(row) {
    var key = row.status || 'new';
    var meta = STATUS[key] || STATUS.new;
    return '<span class="pill ' + meta.cls + '">' + esc(meta.label) + '</span>';
  }

  function bulkBarHtml() {
    var ids = pickedIds();
    if (!ids.length) return '';
    var opts = STATUS_ORDER.map(function (key) {
      return '<option value="' + key + '">' + esc(STATUS[key].label) + '</option>';
    }).join('');
    var anyArchived = ids.some(function (id) { var r = findRow(id); return r && r.is_archived; });
    return '<div class="bulkbar"><strong>' + ids.length + ' ' + esc(COPY.selected) + '</strong>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-bulk="read">' + esc(COPY.bulkRead) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-bulk="unread">' + esc(COPY.bulkUnread) + '</button>' +
      '<select class="select" data-bulk-status aria-label="' + esc(COPY.changeStatus) + '"><option value="">' + esc(COPY.changeStatus) + '</option>' + opts + '</select>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-bulk="archive">' + esc(anyArchived ? COPY.bulkRestore : COPY.bulkArchive) + '</button>' +
      '<span class="spacer"></span>' +
      '<button class="btn btn-danger btn-sm" type="button" data-bulk="delete">' + esc(COPY.bulkDelete) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-bulk="clear">' + esc(COPY.clear) + '</button></div>';
  }

  function tabsHtml() {
    var base = state.rows.filter(function (r) { return !r.is_archived; });
    var tabs = [
      { key: 'all', label: COPY.tabAll, n: base.length },
      { key: 'new', label: COPY.tabNew, n: base.filter(function (r) { return !r.is_read; }).length },
      { key: 'important', label: COPY.tabImportant, n: base.filter(function (r) { return r.is_important; }).length },
      { key: 'archived', label: COPY.tabArchived, n: state.rows.filter(function (r) { return r.is_archived; }).length }
    ];
    return '<div class="tabs" role="tablist">' + tabs.map(function (t) {
      return '<button class="tab' + (state.tab === t.key ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' +
        (state.tab === t.key ? 'true' : 'false') + '" data-tab="' + t.key + '">' + esc(t.label) +
        ' <span class="count">' + t.n + '</span></button>';
    }).join('') + '</div>';
  }

  function option(value, label, current) {
    return '<option value="' + esc(value) + '"' + (value === current ? ' selected' : '') + '>' + esc(label) + '</option>';
  }

  function inboxHtml() {
    var rows = filteredRows();
    var head = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.titleInbox) + '</h3>' +
      '<p>' + (state.rows.length ? esc(COPY.showing + ' ' + rows.length + ' ' + COPY.of + ' ' + state.rows.length) : '') + '</p></div>' +
      tabsHtml() +
      '<div class="toolbar"><label class="search">' + icon('search') +
      '<input type="search" data-search value="' + esc(state.search) + '" placeholder="' + esc(COPY.search) + '" aria-label="' + esc(COPY.search) + '"></label>' +
      '<select class="select" data-date aria-label="' + esc(COPY.colDate) + '">' +
      option('all', COPY.allDates, state.date) + option('today', COPY.today, state.date) +
      option('week', COPY.week, state.date) + option('month', COPY.month, state.date) + '</select>' +
      '<select class="select" data-status-filter aria-label="' + esc(COPY.colStatus) + '">' +
      option('all', COPY.allStatus, state.status) +
      STATUS_ORDER.map(function (k) { return option(k, STATUS[k].label, state.status); }).join('') + '</select></div>' +
      '<div data-bulk-slot>' + bulkBarHtml() + '</div>';

    if (state.loading) {
      head += '<div class="skel"><span></span><span></span><span></span><span></span></div>';
    } else if (state.failed) {
      head += '<div class="state">' + icon('alert') + '<strong>' + esc(COPY.load) + '</strong>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-reload>' + esc(COPY.loadRetry) + '</button></div>';
    } else if (!state.rows.length) {
      head += '<div class="state">' + icon('inbox') + '<strong>' + esc(COPY.none) + '</strong><p>' + esc(COPY.noneSub) + '</p></div>';
    } else if (!rows.length) {
      head += '<div class="state">' + icon('search') + '<strong>' + esc(COPY.noMatch) + '</strong><p>' + esc(COPY.noMatchSub) + '</p></div>';
    } else {
      head += '<div class="table-wrap"><table class="mail"><thead><tr>' +
        '<th class="col-check"><input type="checkbox" data-check-all aria-label="' + esc(COPY.selected) + '"></th><th></th>' +
        '<th>' + esc(COPY.colName) + '</th><th>' + esc(COPY.colEmail) + '</th><th>' + esc(COPY.colPhone) + '</th>' +
        '<th>' + esc(COPY.colDate) + '</th><th>' + esc(COPY.colStatus) + '</th><th>' + esc(COPY.colMessage) + '</th></tr></thead><tbody>' +
        rows.map(function (r) {
          var on = !!state.picked[r.id];
          return '<tr data-open="' + esc(r.id) + '" class="' + (r.is_read ? '' : 'is-unread') + '">' +
            '<td class="col-check" data-label=""><input type="checkbox" data-pick="' + esc(r.id) + '"' + (on ? ' checked' : '') + ' aria-label="' + esc(COPY.selected) + '"></td>' +
            '<td class="col-check"><button class="star-btn' + (r.is_important ? ' is-on' : '') + '" type="button" data-star="' + esc(r.id) + '" aria-label="' + esc(COPY.important) + '">' + icon('star') + '</button></td>' +
            '<td class="name-cell" data-label="' + esc(COPY.colName) + '">' + esc(r.name || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colEmail) + '" dir="ltr">' + esc(r.email || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colPhone) + '" dir="ltr">' + esc(r.phone || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colDate) + '">' + esc(when(r.created_at)) + '</td>' +
            '<td data-label="' + esc(COPY.colStatus) + '">' + statusPill(r) + '</td>' +
            '<td class="msg-cell" data-label="' + esc(COPY.colMessage) + '">' + esc(r.message || '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    return head + '</section>';
  }

  /* ---------- customers ---------- */
  function customers() {
    var map = {};
    state.rows.forEach(function (r) {
      var key = (r.email || '').trim().toLowerCase() || (r.phone || '').trim() || ('name:' + (r.name || '').trim().toLowerCase());
      if (!key) key = 'unknown';
      if (!map[key]) map[key] = { key: key, name: r.name || '', email: r.email || '', phone: r.phone || '', count: 0, open: 0, last: r.created_at, statuses: {} };
      var c = map[key];
      c.count += 1;
      if (r.status !== 'done' && r.status !== 'rejected') c.open += 1;
      if (!c.name && r.name) c.name = r.name;
      if (!c.phone && r.phone) c.phone = r.phone;
      if (!c.email && r.email) c.email = r.email;
      if (new Date(r.created_at) > new Date(c.last)) c.last = r.created_at;
      var st = r.status || 'new';
      c.statuses[st] = (c.statuses[st] || 0) + 1;
    });
    return Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return new Date(b.last) - new Date(a.last); });
  }

  function customersHtml() {
    var list = customers();
    var head = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.customers) + '</h3>' +
      '<p>' + list.length + '</p></div>';
    if (state.loading) return head + '<div class="skel"><span></span><span></span><span></span></div></section>';
    if (!list.length) {
      return head + '<div class="state">' + icon('user') + '<strong>' + esc(COPY.custEmpty) + '</strong><p>' + esc(COPY.custEmptySub) + '</p></div></section>';
    }
    return head + '<div class="table-wrap"><table class="mail cust-table"><thead><tr>' +
      '<th>' + esc(COPY.custName) + '</th><th>' + esc(COPY.custEmail) + '</th><th>' + esc(COPY.custPhone) + '</th>' +
      '<th>' + esc(COPY.custRequests) + '</th><th>' + esc(COPY.custOpen) + '</th><th>' + esc(COPY.custLast) + '</th></tr></thead><tbody>' +
      list.map(function (c) {
        return '<tr data-cust="' + esc(c.email || c.phone || c.name) + '">' +
          '<td class="name-cell" data-label="' + esc(COPY.custName) + '">' + esc(c.name || '—') + '</td>' +
          '<td data-label="' + esc(COPY.custEmail) + '" dir="ltr">' + esc(c.email || '—') + '</td>' +
          '<td data-label="' + esc(COPY.custPhone) + '" dir="ltr">' + esc(c.phone || '—') + '</td>' +
          '<td class="num" data-label="' + esc(COPY.custRequests) + '">' + c.count + '</td>' +
          '<td class="num cust-open" data-label="' + esc(COPY.custOpen) + '">' + c.open + '</td>' +
          '<td data-label="' + esc(COPY.custLast) + '">' + esc(when(c.last)) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }


  /* ---------- reports + CSV export ---------- */
  function reportsHtml() {
    var now = Date.now();
    var last30 = state.rows.filter(function (r) {
      var t = new Date(r.created_at).getTime();
      return isFinite(t) && t >= now - 30 * 864e5 && t <= now;
    });
    var counts = {};
    STATUS_ORDER.forEach(function (key) { counts[key] = 0; });
    state.rows.forEach(function (r) { var key = STATUS[r.status] ? r.status : 'new'; counts[key] += 1; });
    var open = counts.new + counts.review + counts.progress;
    var max = Math.max(1, state.rows.length);
    var bars = STATUS_ORDER.map(function (key) {
      var value = counts[key], width = Math.round(value / max * 100);
      return '<div class="report-bar-row"><div class="report-bar-label"><span>' + esc(STATUS[key].label) +
        '</span><strong>' + value + '</strong></div><div class="report-bar-track"><span style="width:' + width + '%"></span></div></div>';
    }).join('');
    return '<section class="panel report-head"><div class="panel-head"><div><h3>' + esc(COPY.titleReports) +
      '</h3><p>' + esc(COPY.reportIntro) + '</p></div><button class="btn btn-primary btn-sm" type="button" data-export>' +
      esc(COPY.reportExport) + '</button></div></section>' +
      '<div class="cards report-cards">' +
      '<article class="card"><span class="card-label">' + esc(COPY.reportTotal) + '</span><span class="card-num">' + state.rows.length + '</span></article>' +
      '<article class="card"><span class="card-label">' + esc(COPY.report30) + '</span><span class="card-num">' + last30.length + '</span></article>' +
      '<article class="card"><span class="card-label">' + esc(COPY.reportOpen) + '</span><span class="card-num">' + open + '</span></article>' +
      '<article class="card"><span class="card-label">' + esc(COPY.reportDone) + '</span><span class="card-num">' + counts.done + '</span></article>' +
      '<article class="card"><span class="card-label">' + esc(COPY.reportRejected) + '</span><span class="card-num">' + counts.rejected + '</span></article></div>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.reportStatus) + '</h3></div>' +
      (state.rows.length ? '<div class="report-bars">' + bars + '</div>' : '<div class="state"><p>' + esc(COPY.reportNoData) + '</p></div>') +
      '</section>';
  }

  function exportCsv() {
    if (!state.rows.length) { toast(COPY.reportNoData, false); return; }
    var columns = [
      ['created_at', 'Date'], ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'],
      ['service', 'Service'], ['status', 'Status'], ['is_read', 'Read'],
      ['is_important', 'Important'], ['is_archived', 'Archived'], ['lang', 'Language'],
      ['path', 'Page'], ['message', 'Message']
    ];
    function cell(value) {
      var s = value == null ? '' : String(value);
      var first = s.charAt(0);
      if ('=+-@'.indexOf(first) !== -1 || first === '\\t' || first === '\\r') s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var lines = [columns.map(function (c) { return cell(c[1]); }).join(',')];
    state.rows.forEach(function (row) {
      lines.push(columns.map(function (c) {
        var value = row[c[0]];
        if (c[0] === 'status') value = STATUS[row.status] ? STATUS[row.status].label : STATUS.new.label;
        if (c[0] === 'is_read' || c[0] === 'is_important' || c[0] === 'is_archived') value = value ? 'Yes' : 'No';
        return cell(value);
      }).join(','));
    });
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'mubarmeg-messages-' + dayKey(new Date()) + '.csv';
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast(COPY.reportExported, true);
  }


  /* ---------- CRM pages: customers, requests, projects and activity ---------- */
  function crmGate() {
    if (state.crmLoading) return '<section class="panel"><div class="skel"><span></span><span></span><span></span></div></section>';
    if (state.crmError || !state.crmReady) return '<section class="panel"><div class="state">' + icon('alert') +
      '<strong>' + esc(COPY.crmLoadFail) + '</strong><p>' + esc(COPY.crmSetup) + '</p><a class="btn btn-ghost btn-sm" href="https://github.com/ahmedadlyabodhb/mubarmeg/blob/main/gen/migrations/2026-12-09_crm.sql" target="_blank" rel="noopener">Open CRM SQL migration</a></div></section>';
    return '';
  }
  function crmStatusOptions(current, kind) {
    var list = kind === 'customer' ? ['lead','active','past'] : ['new','review','progress','completed','cancelled'];
    return list.map(function (v) {
      var label = v === 'lead' ? COPY.crmLead : v === 'active' ? COPY.crmActive : v === 'past' ? COPY.crmPast :
        v === 'new' ? COPY.crmNew : v === 'review' ? COPY.crmReview : v === 'progress' ? COPY.crmProgress :
        v === 'completed' ? COPY.crmCompleted : COPY.crmCancelled;
      return '<option value="' + v + '"' + (v === current ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
  }
  function customerOptions(selected) {
    return '<option value="">' + esc(COPY.crmNoCustomer) + '</option>' + state.crmCustomers.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (String(c.id) === String(selected || '') ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');
  }
  function crmFormField(label, name, type, required, max) {
    return '<label class="fieldset"><span>' + esc(label) + '</span><input class="input" name="' + name + '" type="' + (type || 'text') + '"' +
      (required ? ' required' : '') + (max ? ' maxlength="' + max + '"' : '') + '></label>';
  }
  function crmSetupPage(title, intro, form, table) {
    var gate = crmGate();
    if (gate) return gate;
    return '<section class="panel"><div class="panel-head"><div><h3>' + esc(title) + '</h3><p>' + esc(intro) +
      '</p></div></div>' + form + table + '</section>';
  }
  function customersHtml() {
    var form = '<form class="crm-form" data-crm-form="customer"><div class="crm-form-grid">' +
      crmFormField(COPY.crmName,'name','text',true,120) + crmFormField(COPY.crmEmail,'email','email',false,200) +
      crmFormField(COPY.crmPhone,'phone','tel',false,40) + crmFormField(COPY.crmCompany,'company','text',false,160) +
      '<label class="fieldset"><span>' + esc(COPY.crmType) + '</span><select class="select" name="business_type"><option value="other">' + esc(COPY.crmOther) +
      '</option><option value="clinic">' + esc(COPY.crmClinic) + '</option><option value="restaurant">' + esc(COPY.crmRestaurant) +
      '</option><option value="shop">' + esc(COPY.crmShop) + '</option><option value="office">' + esc(COPY.crmOffice) +
      '</option><option value="education">' + esc(COPY.crmEducation) + '</option></select></label>' +
      crmFormField(COPY.crmService,'service','text',false,60) +
      '<label class="fieldset"><span>' + esc(COPY.crmStatus) + '</span><select class="select" name="status">' + crmStatusOptions('lead','customer') + '</select></label>' +
      '<label class="fieldset"><span>' + esc(COPY.crmNotes) + '</span><textarea class="input" name="notes" maxlength="4000"></textarea></label></div>' +
      '<button class="btn btn-primary btn-sm" type="submit">' + esc(COPY.addCustomer) + '</button></form>';
    var rows = state.crmCustomers.length ? '<div class="table-wrap"><table class="mail"><thead><tr><th>' + esc(COPY.crmName) +
      '</th><th>' + esc(COPY.crmCompany) + '</th><th>' + esc(COPY.crmEmail) + '</th><th>' + esc(COPY.crmPhone) +
      '</th><th>' + esc(COPY.crmStatus) + '</th><th>' + esc(COPY.crmService) + '</th></tr></thead><tbody>' +
      state.crmCustomers.map(function(c){return '<tr><td class="name-cell">' + esc(c.name) + '</td><td>' + esc(c.company || '—') +
      '</td><td dir="ltr">' + esc(c.email || '—') + '</td><td dir="ltr">' + esc(c.phone || '—') + '</td><td><select class="select" data-crm-status="customer" data-id="' +
      esc(c.id) + '">' + crmStatusOptions(c.status,'customer') + '</select></td><td>' + esc(c.service || '—') + '</td></tr>';}).join('') +
      '</tbody></table></div>' : '<div class="state"><p>' + esc(COPY.crmEmpty) + '</p></div>';
    return crmSetupPage(COPY.crmCustomerTitle, COPY.crmCustomerIntro, form, rows);
  }
  function requestsHtml() {
    var form = '<form class="crm-form" data-crm-form="request"><div class="crm-form-grid">' +
      crmFormField(COPY.crmTitle,'title','text',true,160) +
      '<label class="fieldset"><span>' + esc(COPY.crmCustomer) + '</span><select class="select" name="customer_id">' + customerOptions('') + '</select></label>' +
      '<label class="fieldset"><span>' + esc(COPY.crmType) + '</span><select class="select" name="service_type"><option value="other">' + esc(COPY.crmOther) +
      '</option><option value="websites">' + esc(COPY.crmWebsite) + '</option><option value="systems">' + esc(COPY.crmSystems) +
      '</option><option value="automation">' + esc(COPY.crmAutomation) + '</option><option value="support">' + esc(COPY.crmSupport) + '</option></select></label>' +
      crmFormField(COPY.crmBudget,'budget','number',false) + '<label class="fieldset"><span>' + esc(COPY.crmCurrency) +
      '</span><select class="select" name="currency"><option>EGP</option><option>USD</option><option>EUR</option><option>SAR</option><option>AED</option></select></label>' +
      crmFormField(COPY.crmDelivery,'delivery_date','date',false) + crmFormField(COPY.crmNotes,'details','text',false,4000) + '</div>' +
      '<button class="btn btn-primary btn-sm" type="submit">' + esc(COPY.addRequest) + '</button></form>';
    var rows = state.crmRequests.length ? '<div class="table-wrap"><table class="mail"><thead><tr><th>' + esc(COPY.crmTitle) +
      '</th><th>' + esc(COPY.crmCustomer) + '</th><th>' + esc(COPY.crmType) + '</th><th>' + esc(COPY.crmBudget) +
      '</th><th>' + esc(COPY.crmStatus) + '</th><th>' + esc(COPY.crmDelivery) + '</th></tr></thead><tbody>' +
      state.crmRequests.map(function(r){var c=state.crmCustomers.find(function(x){return String(x.id)===String(r.customer_id);});return '<tr><td class="name-cell">' +
      esc(r.title) + '</td><td>' + esc(c ? c.name : '—') + '</td><td>' + esc(r.service_type) + '</td><td>' + esc(r.budget == null ? '—' : r.budget + ' ' + (r.currency || 'EGP')) +
      '</td><td><select class="select" data-crm-status="request" data-id="' + esc(r.id) + '">' + crmStatusOptions(r.status,'request') +
      '</select></td><td>' + esc(r.delivery_date || '—') + '</td></tr>';}).join('') + '</tbody></table></div>' :
      '<div class="state"><p>' + esc(COPY.crmEmpty) + '</p></div>';
    return crmSetupPage(COPY.crmRequestTitle, COPY.crmRequestIntro, form, rows);
  }
  function projectsHtml() {
    var form = '<form class="crm-form" data-crm-form="project"><div class="crm-form-grid">' +
      crmFormField(COPY.crmName,'name','text',true,160) +
      '<label class="fieldset"><span>' + esc(COPY.crmCustomer) + '</span><select class="select" name="customer_id">' + customerOptions('') + '</select></label>' +
      '<label class="fieldset"><span>' + esc(COPY.crmType) + '</span><select class="select" name="service_type"><option value="other">' + esc(COPY.crmOther) +
      '</option><option value="websites">' + esc(COPY.crmWebsite) + '</option><option value="systems">' + esc(COPY.crmSystems) +
      '</option><option value="automation">' + esc(COPY.crmAutomation) + '</option><option value="support">' + esc(COPY.crmSupport) + '</option></select></label>' +
      crmFormField(COPY.crmBudget,'budget','number',false) +
      '<label class="fieldset"><span>' + esc(COPY.crmCurrency) + '</span><select class="select" name="currency"><option>EGP</option><option>USD</option><option>EUR</option><option>SAR</option><option>AED</option></select></label>' +
      crmFormField(COPY.crmStart,'start_date','date',false) + crmFormField(COPY.crmDelivery,'delivery_date','date',false) +
      crmFormField(COPY.crmNotes,'notes','text',false,4000) + '</div><button class="btn btn-primary btn-sm" type="submit">' + esc(COPY.addProject) + '</button></form>';
    var rows = state.crmProjects.length ? '<div class="table-wrap"><table class="mail"><thead><tr><th>' + esc(COPY.crmName) +
      '</th><th>' + esc(COPY.crmCustomer) + '</th><th>' + esc(COPY.crmBudget) + '</th><th>' + esc(COPY.crmStatus) +
      '</th><th>' + esc(COPY.crmDelivery) + '</th></tr></thead><tbody>' +
      state.crmProjects.map(function(p){var c=state.crmCustomers.find(function(x){return String(x.id)===String(p.customer_id);});return '<tr><td class="name-cell">' +
      esc(p.name) + '</td><td>' + esc(c ? c.name : '—') + '</td><td>' + esc(p.budget == null ? '—' : p.budget + ' ' + (p.currency || 'EGP')) +
      '</td><td><select class="select" data-crm-status="project" data-id="' + esc(p.id) + '">' + crmStatusOptions(p.status,'project') +
      '</select></td><td>' + esc(p.delivery_date || '—') + '</td></tr>';}).join('') + '</tbody></table></div>' :
      '<div class="state"><p>' + esc(COPY.crmEmpty) + '</p></div>';
    return crmSetupPage(COPY.crmProjectTitle, COPY.crmProjectIntro, form, rows);
  }
  function activityHtml() {
    var gate = crmGate(); if (gate) return gate;
    var rows = state.crmActivity.length ? '<ul class="timeline">' + state.crmActivity.map(function(a){
      return '<li><span class="dot"></span><span><strong>' + esc(a.entity_type) + ' · ' + esc(a.action) +
      '</strong><time>' + esc(when(a.created_at)) + '</time><small>' + esc(a.detail || '') + '</small></span></li>';
    }).join('') + '</ul>' : '<div class="state"><p>' + esc(COPY.crmNoActivity) + '</p></div>';
    return '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.crmTimeline) + '</h3></div>' + rows + '</section>';
  }
  function saveCrmForm(form) {
    var kind = form.getAttribute('data-crm-form');
    var data = {};
    new FormData(form).forEach(function(value,key){ if (String(value).trim() !== '') data[key] = String(value).trim(); });
    if (kind === 'customer') {
      sb.from('customers').insert([data]).then(function(res){ if(res.error){toast(COPY.crmSaveFail,false);return;} toast(COPY.crmSaved,true); form.reset(); loadCrm(); },function(){toast(COPY.crmSaveFail,false);});
    } else if (kind === 'request' || kind === 'project') {
      if (data.budget) data.budget = Number(data.budget);
      var table = kind === 'request' ? 'service_requests' : 'projects';
      sb.from(table).insert([data]).then(function(res){ if(res.error){toast(COPY.crmSaveFail,false);return;} toast(COPY.crmSaved,true); form.reset(); loadCrm(); },function(){toast(COPY.crmSaveFail,false);});
    }
  }
  function updateCrmStatus(select) {
    var kind = select.getAttribute('data-crm-status'), id = select.getAttribute('data-id'), table =
      kind === 'customer' ? 'customers' : kind === 'request' ? 'service_requests' : 'projects';
    var patch = { status: select.value };
    sb.from(table).update(patch).eq('id', id).then(function(res){
      if(res.error){toast(COPY.crmSaveFail,false);loadCrm();return;}
      if(kind === 'project') sb.from('project_stages').insert([{project_id:id,status:select.value}]).then(function(){});
      toast(COPY.crmSaved,true); loadCrm();
    },function(){toast(COPY.crmSaveFail,false);loadCrm();});
  }

  /* ---------- settings ---------- */
  function settingsHtml() {
    var user = state.user || {};
    var meta = user.user_metadata || {};
    var name = meta.full_name || 'Ahmed Adly';
    var email = user.email || OWNER_EMAIL;
    var notifyOn = false;
    try { notifyOn = localStorage.getItem('mubarmeg-notify') === 'on'; } catch (e) {}
    var otherLang = isAr ? '/mubarmeg/admin/' : '/mubarmeg/ar/admin/';
    return '<div class="settings">' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.setProfile) + '</h3></div>' +
      '<fieldset class="fieldset"><legend>' + esc(COPY.displayName) + '</legend>' +
      '<input class="input" type="text" data-name value="' + esc(name) + '" maxlength="60">' +
      '<button class="btn btn-primary btn-sm" type="button" data-save-name>' + esc(COPY.saveProfile) + '</button></fieldset>' +
      '<fieldset class="fieldset" style="margin-block-start:1.2rem"><legend>' + esc(COPY.setEmail) + '</legend>' +
      '<p class="hint">' + esc(COPY.currentEmail) + ' <span dir="ltr">' + esc(email) + '</span></p>' +
      '<input class="input" type="email" data-email placeholder="' + esc(email) + '" dir="ltr">' +
      '<p class="hint">' + esc(COPY.emailHint) + '</p>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-save-email>' + esc(COPY.saveEmail) + '</button></fieldset>' +
      '</section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.setPassword) + '</h3></div>' +
      '<fieldset class="fieldset"><legend>' + esc(COPY.newPassword) + '</legend>' +
      '<input class="input" type="password" data-pass1 autocomplete="new-password" minlength="8">' +
      '<input class="input" type="password" data-pass2 autocomplete="new-password" minlength="8" placeholder="' + esc(COPY.repeatPassword) + '">' +
      '<button class="btn btn-primary btn-sm" type="button" data-save-pass>' + esc(COPY.savePassword) + '</button></fieldset>' +
      '<fieldset class="fieldset" style="margin-block-start:1.2rem"><legend>' + esc(COPY.setNotify) + '</legend>' +
      '<label class="switch"><input type="checkbox" data-notify' + (notifyOn ? ' checked' : '') + '><span>' + esc(COPY.notifyToggle) + '</span></label>' +
      '<p class="hint">' + esc(COPY.notifyHint) + '</p></fieldset>' +
      '</section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.appearance) + '</h3></div>' +
      '<fieldset class="fieldset"><legend>' + esc(COPY.themeLabel) + '</legend>' +
      '<div class="status-row"><button class="btn btn-ghost btn-sm" type="button" data-set-theme="dark">' + esc(COPY.themeDark) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-set-theme="light">' + esc(COPY.themeLight) + '</button></div></fieldset>' +
      '<fieldset class="fieldset" style="margin-block-start:1.2rem"><legend>' + esc(COPY.languageLabel) + '</legend>' +
      '<p class="hint">' + esc(COPY.langHint) + '</p>' +
      '<a class="btn btn-ghost btn-sm" href="' + otherLang + '" hreflang="' + (isAr ? 'en' : 'ar') + '">' + (isAr ? 'English' : 'العربية') + '</a>' +
      '</fieldset></section></div>';
  }

  /* ---------- render ---------- */
  function render() {
    var route = currentRoute();
    setActive(route);
    if (!app || app.hidden) return;
    if (route === 'inbox') view.innerHTML = inboxHtml();
    else if (route === 'customers') view.innerHTML = customersHtml();
    else if (route === 'requests') view.innerHTML = requestsHtml();
    else if (route === 'projects') view.innerHTML = projectsHtml();
    else if (route === 'activity') view.innerHTML = activityHtml();
    else if (route === 'reports') view.innerHTML = reportsHtml();
    else if (route === 'settings') view.innerHTML = settingsHtml();
    else view.innerHTML = dashboardHtml();
    bindAvatarFallback();
    if (route === 'inbox' && state.openId) loadDetail(state.openId);
    else if (route === 'inbox') closeDrawer(true);
  }

  function bindAvatarFallback() {
    var img = view.querySelector('[data-avatar] img');
    if (!img) return;
    var drop = function () { img.style.display = 'none'; };
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  }

  /* ---------- drawer ---------- */
  function eventLine(ev) {
    var key = 'ev_' + ev.kind;
    var label = COPY[key] || ev.kind;
    if (ev.kind === 'status' && ev.detail) {
      var parts = String(ev.detail).split('>');
      var from = STATUS[parts[0]] ? STATUS[parts[0]].label : parts[0];
      var to = STATUS[parts[1]] ? STATUS[parts[1]].label : parts[1];
      label = COPY.ev_status + ': ' + from + ' ← ' + to;
    }
    return esc(label);
  }

  function renderDrawer() {
    if (!drawer || !state.detail) return;
    var row = state.detail.row;
    var d = state.detail;
    var statusOpts = STATUS_ORDER.map(function (k) {
      return '<option value="' + k + '"' + ((row.status || 'new') === k ? ' selected' : '') + '>' + esc(STATUS[k].label) + '</option>';
    }).join('');
    var notes = d.loaded ? (d.notes.length ? d.notes.map(function (n) {
      return '<div class="note"><p>' + esc(n.body) + '</p><time>' + esc(when(n.created_at)) + '</time></div>';
    }).join('') : '<p class="card-note">' + esc(COPY.noNotes) + '</p>') : '<div class="skel"><span style="height:52px"></span></div>';
    var log = d.loaded ? (d.events.length ? d.events.map(function (ev) {
      return '<li><span class="dot"></span><span>' + eventLine(ev) + '<time>' + esc(when(ev.created_at)) + '</time></span></li>';
    }).join('') : '<li><span class="dot"></span><span>' + esc(COPY.noLog) + '</span></li>') : '';
    var mailto = 'mailto:' + encodeURIComponent(row.email || '') +
      '?subject=' + encodeURIComponent((isAr ? 'رد على رسالتك — مبرمج' : 'Re: your message — Mubarmeg')) +
      '&body=' + encodeURIComponent((isAr ? 'أهلاً ' + (row.name || '') + '،\n\n' : 'Hi ' + (row.name || '') + ',\n\n'));

    drawer.innerHTML =
      '<div class="drawer-head"><div><h3>' + esc(row.name || COPY.noEmail) + '</h3>' +
      '<div class="status-row" style="margin-block-start:.4rem">' + statusPill(row) +
      '<button class="star-btn' + (row.is_important ? ' is-on' : '') + '" type="button" data-star="' + esc(row.id) + '" aria-label="' + esc(COPY.important) + '">' + icon('star') + '</button>' +
      (row.is_archived ? '<span class="pill">' + esc(COPY.tabArchived) + '</span>' : '') + '</div></div>' +
      '<button class="btn btn-icon drawer-close" type="button" data-close aria-label="' + esc(COPY.close) + '">' + icon('close') + '</button></div>' +
      '<div class="drawer-body">' +
      '<dl class="dl">' +
      '<div><dt>' + esc(COPY.email) + '</dt><dd>' + (row.email ? '<a href="mailto:' + esc(row.email) + '" dir="ltr">' + esc(row.email) + '</a>' : esc(COPY.noEmail)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.phone) + '</dt><dd>' + (row.phone ? '<a href="tel:' + esc(String(row.phone).replace(/[^0-9+]/g, '')) + '" dir="ltr">' + esc(row.phone) + '</a>' : esc(COPY.noPhone)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.service) + '</dt><dd>' + esc(row.service || COPY.noService) + '</dd></div>' +
      '<div><dt>' + esc(COPY.received) + '</dt><dd>' + esc(when(row.created_at)) + '</dd></div>' +
      '<div><dt>' + esc(COPY.page) + '</dt><dd dir="ltr">' + esc(row.path || '—') + '</dd></div>' +
      '<div><dt>' + esc(COPY.language) + '</dt><dd>' + esc(row.lang || '—') + '</dd></div></dl>' +
      '<div><span class="section-label">' + esc(COPY.statusLabel) + '</span>' +
      '<div class="status-row"><select class="select" data-status="' + esc(row.id) + '">' + statusOpts + '</select>' +
      (row.email ? '<a class="btn btn-ghost btn-sm" href="' + mailto + '">' + icon('external') + esc(COPY.replyEmail) + '</a>' : '') + '</div>' +
      '<p class="card-note" style="margin-block-start:.4rem">' + esc(COPY.replyHint) + '</p></div>' +
      '<div><span class="section-label">' + esc(COPY.colMessage) + '</span><div class="bubble" dir="auto">' + esc(row.message || '') + '</div></div>' +
      '<div><span class="section-label">' + esc(COPY.notes) + '</span><div class="notes">' + notes + '</div>' +
      '<form class="note-form" data-note-form style="margin-block-start:.6rem">' +
      '<textarea data-note-body placeholder="' + esc(COPY.notePlaceholder) + '"></textarea>' +
      '<button class="btn btn-primary btn-sm" type="submit">' + esc(COPY.saveNote) + '</button></form></div>' +
      '<div><span class="section-label">' + esc(COPY.log) + '</span><ul class="timeline">' + log + '</ul></div>' +
      '</div>' +
      '<div class="drawer-foot">' +
      '<button class="btn btn-ghost btn-sm" type="button" data-toggle-read="' + esc(row.id) + '">' + esc(row.is_read ? COPY.markUnread : COPY.markRead) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-archive="' + esc(row.id) + '">' + esc(row.is_archived ? COPY.unarchive : COPY.archive) + '</button>' +
      '<button class="btn btn-danger btn-sm" type="button" data-ask-delete="' + esc(row.id) + '">' + icon('trash') + esc(COPY.deleteBtn) + '</button>' +
      '</div>';
    drawer.hidden = false;
    if (scrim) scrim.classList.add('is-on');
  }

  function closeDrawer(silent) {
    if (!drawer) return;
    drawer.hidden = true;
    drawer.innerHTML = '';
    state.detail = null;
    state.openId = null;
    if (scrim) scrim.classList.remove('is-on');
    if (!silent && /^#\/inbox\/.+/.test(location.hash)) go('inbox');
  }

  /* ---------- confirm modal ---------- */
  function askDelete(ids, kind) {
    state.pendingDelete = ids;
    state.pendingKind = kind;
    if (!modal) return;
    var bulk = kind === 'bulk';
    modal.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">' +
      '<h3 id="confirm-title">' + esc(bulk ? COPY.confirmBulkTitle : COPY.confirmTitle) + '</h3>' +
      '<p>' + esc(bulk ? COPY.confirmBulkBody : COPY.confirmBody) + '</p>' +
      '<div class="modal-actions"><button class="btn btn-ghost" type="button" data-cancel>' + esc(COPY.cancel) + '</button>' +
      '<button class="btn btn-danger" type="button" data-confirm-delete>' + esc(COPY.confirm) + '</button></div></div>';
    modal.hidden = false;
    var c = modal.querySelector('[data-cancel]');
    if (c) c.focus();
  }

  function closeModal() {
    state.pendingDelete = null;
    state.pendingKind = null;
    if (modal) { modal.hidden = true; modal.innerHTML = ''; }
  }

  function doDelete() {
    var ids = state.pendingDelete;
    if (!ids || !ids.length) return;
    var btn = modal && modal.querySelector('[data-confirm-delete]');
    if (btn) { btn.disabled = true; btn.textContent = COPY.loading; }
    deleteRows(ids).then(function (ok) {
      closeModal();
      if (ok) { closeDrawer(true); render(); }
    });
  }

  /* ---------- view events ---------- */
  if (view) {
    view.addEventListener('submit', function (event) {
      var form = event.target.closest('[data-crm-form]');
      if (!form) return;
      event.preventDefault();
      saveCrmForm(form);
    });
    view.addEventListener('click', function (event) {
      var t = event.target;
      if (t.closest('[data-reload]')) { load(); return; }
      if (t.closest('[data-export]')) { exportCsv(); return; }
      var tab = t.closest('[data-tab]');
      if (tab) { state.tab = tab.getAttribute('data-tab'); render(); return; }
      var star = t.closest('[data-star]');
      if (star) {
        event.stopPropagation();
        var srow = findRow(star.getAttribute('data-star'));
        if (srow) updateRows([srow.id], { is_important: !srow.is_important }, srow.is_important ? 'unimportant' : 'important', null,
          srow.is_important ? COPY.importantOff : COPY.importantOn);
        return;
      }
      var pick = t.closest('[data-pick]');
      if (pick) {
        event.stopPropagation();
        state.picked[pick.getAttribute('data-pick')] = pick.checked;
        paintBulk();
        return;
      }
      if (t.closest('[data-check-all]')) {
        var rows = filteredRows();
        var allOn = rows.every(function (r) { return state.picked[r.id]; });
        rows.forEach(function (r) { state.picked[r.id] = !allOn; });
        render();
        return;
      }
      var bulk = t.closest('[data-bulk]');
      if (bulk) { runBulk(bulk.getAttribute('data-bulk')); return; }
      var cust = t.closest('[data-cust]');
      if (cust) { state.search = cust.getAttribute('data-cust'); state.tab = 'all'; go('inbox'); return; }
      var theme = t.closest('[data-set-theme]');
      if (theme) { applyTheme(theme.getAttribute('data-set-theme')); return; }
      if (t.closest('[data-save-name]')) { saveName(); return; }
      if (t.closest('[data-save-email]')) { saveEmail(); return; }
      if (t.closest('[data-save-pass]')) { savePassword(); return; }
      var open = t.closest('[data-open]');
      if (open) go('inbox/' + open.getAttribute('data-open'));
    });

    view.addEventListener('input', function (event) {
      if (!event.target.matches('[data-search]')) return;
      state.search = event.target.value;
      var pos = event.target.selectionStart;
      render();
      var again = view.querySelector('[data-search]');
      if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
    });

    view.addEventListener('change', function (event) {
      var t = event.target;
      if (t.matches('[data-crm-status]')) { updateCrmStatus(t); return; }
      if (t.matches('[data-date]')) { state.date = t.value; render(); return; }
      if (t.matches('[data-status-filter]')) { state.status = t.value; render(); return; }
      if (t.matches('[data-bulk-status]')) {
        var val = t.value;
        if (!val) return;
        var ids = pickedIds();
        updateRows(ids, { status: val }, 'status', null, COPY.savedMsg);
        return;
      }
      if (t.matches('[data-notify]')) {
        setNotify(t.checked);
      }
    });
  }

  function paintBulk() {
    var slot = view.querySelector('[data-bulk-slot]');
    if (slot) slot.innerHTML = bulkBarHtml();
    var all = view.querySelector('[data-check-all]');
    if (all) {
      var rows = filteredRows();
      all.checked = rows.length > 0 && rows.every(function (r) { return state.picked[r.id]; });
    }
  }

  function runBulk(kind) {
    var ids = pickedIds();
    if (!ids.length) return;
    if (kind === 'clear') { state.picked = {}; paintBulk(); render(); return; }
    if (kind === 'read') { updateRows(ids, { is_read: true }, 'read', null, COPY.marked); state.picked = {}; return; }
    if (kind === 'unread') { updateRows(ids, { is_read: false }, 'unread', null, COPY.unmarked); state.picked = {}; return; }
    if (kind === 'archive') {
      var anyArchived = ids.some(function (id) { var r = findRow(id); return r && r.is_archived; });
      updateRows(ids, { is_archived: !anyArchived }, anyArchived ? 'unarchive' : 'archive', null, COPY.savedMsg);
      state.picked = {};
      return;
    }
    if (kind === 'delete') askDelete(ids, 'bulk');
  }

  /* ---------- drawer events ---------- */
  if (drawer) {
    drawer.addEventListener('click', function (event) {
      var t = event.target;
      if (t.closest('[data-close]')) { closeDrawer(); return; }
      var star = t.closest('[data-star]');
      if (star) {
        var row = findRow(star.getAttribute('data-star'));
        if (row) updateRows([row.id], { is_important: !row.is_important }, row.is_important ? 'unimportant' : 'important', null,
          row.is_important ? COPY.importantOff : COPY.importantOn);
        return;
      }
      var read = t.closest('[data-toggle-read]');
      if (read) {
        var r2 = findRow(read.getAttribute('data-toggle-read'));
        if (r2) updateRows([r2.id], { is_read: !r2.is_read }, r2.is_read ? 'unread' : 'read', null, r2.is_read ? COPY.unmarked : COPY.marked);
        return;
      }
      var arch = t.closest('[data-archive]');
      if (arch) {
        var r3 = findRow(arch.getAttribute('data-archive'));
        if (r3) updateRows([r3.id], { is_archived: !r3.is_archived }, r3.is_archived ? 'unarchive' : 'archive', null, COPY.savedMsg);
        return;
      }
      var del = t.closest('[data-ask-delete]');
      if (del) askDelete([del.getAttribute('data-ask-delete')], 'one');
    });

    drawer.addEventListener('change', function (event) {
      var sel = event.target.closest('[data-status]');
      if (!sel) return;
      var id = sel.getAttribute('data-status');
      var row = findRow(id);
      var from = row ? (row.status || 'new') : 'new';
      var to = sel.value;
      if (from === to) return;
      updateRows([id], { status: to }, 'status', from + '>' + to, COPY.savedMsg);
    });

    drawer.addEventListener('submit', function (event) {
      if (!event.target.matches('[data-note-form]')) return;
      event.preventDefault();
      var bodyEl = event.target.querySelector('[data-note-body]');
      addNote(state.detail.row.id, bodyEl ? bodyEl.value : '');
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

  /* ---------- settings actions ---------- */
  function saveName() {
    var input = view.querySelector('[data-name]');
    var name = input ? input.value.trim() : '';
    if (!name) return;
    sb.auth.updateUser({ data: { full_name: name } }).then(function (res) {
      if (res && res.error) { toast(COPY.profileFail, false); return; }
      if (res.data && res.data.user) state.user = res.data.user;
      if (whoName) whoName.textContent = name;
      toast(COPY.profileSaved, true);
    }, function () { toast(COPY.profileFail, false); });
  }

  function saveEmail() {
    var input = view.querySelector('[data-email]');
    var next = input ? input.value.trim() : '';
    if (!next || next.indexOf('@') === -1) { toast(COPY.emailFail, false); return; }
    sb.auth.updateUser({ email: next }).then(function (res) {
      if (res && res.error) { toast(COPY.emailFail, false); return; }
      toast(COPY.emailSent, true);
    }, function () { toast(COPY.emailFail, false); });
  }

  function savePassword() {
    var p1 = view.querySelector('[data-pass1]');
    var p2 = view.querySelector('[data-pass2]');
    var a = p1 ? p1.value : '';
    var b = p2 ? p2.value : '';
    if (a.length < 8) { toast(COPY.shortpass, false); return; }
    if (a !== b) { toast(COPY.mismatch, false); return; }
    sb.auth.updateUser({ password: a }).then(function (res) {
      if (res && res.error) { toast(COPY.passwordFail, false); return; }
      if (p1) p1.value = '';
      if (p2) p2.value = '';
      toast(COPY.passwordSaved, true);
    }, function () { toast(COPY.passwordFail, false); });
  }

  function setNotify(on) {
    if (!on) {
      try { localStorage.setItem('mubarmeg-notify', 'off'); } catch (e) {}
      toast(COPY.notifyOff, true);
      return;
    }
    if (!window.Notification) { toast(COPY.notifyDenied, false); render(); return; }
    var done = function (granted) {
      if (granted) {
        try { localStorage.setItem('mubarmeg-notify', 'on'); } catch (e) {}
        toast(COPY.notifyOn, true);
      } else {
        try { localStorage.setItem('mubarmeg-notify', 'off'); } catch (e) {}
        toast(COPY.notifyDenied, false);
        render();
      }
    };
    if (Notification.permission === 'granted') { done(true); return; }
    Notification.requestPermission().then(function (p) { done(p === 'granted'); }, function () { done(false); });
  }

  /* ---------- auth ---------- */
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
    startPolling();
  }

  function showSession(session) {
    if (recovering) return;
    if (session) {
      state.user = session.user || null;
      var meta = (session.user && session.user.user_metadata) || {};
      if (whoName && meta.full_name) whoName.textContent = meta.full_name;
      showApp();
    } else {
      state.user = null;
      state.rows = [];
      state.picked = {};
      if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
      closeDrawer(true);
      showGate('signin');
    }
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
          sb.auth.getSession().then(function (r) { showSession(r && r.data ? r.data.session : null); });
        }, function () { showGate('signin'); say(COPY.linkbad, false); });
      });
    }

    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        sb.auth.signOut().then(function () {
          state.rows = [];
          closeDrawer(true);
          say(COPY.signedOut, true);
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

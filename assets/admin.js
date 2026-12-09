/* Mubarmeg admin dashboard.
   Signs in with the username (it maps to the owner's email here, so the address is
   never typed on the page), then reads and writes everything straight from Supabase.
   Nothing renders before a session exists, the page source holds no data, and every
   read, update and insert runs as the signed-in owner and is checked again by row
   level security. The public contact form can only insert into messages. */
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
      titleDashboard: 'Dashboard', titleInbox: 'Inbox', titleCustomers: 'Customers', titleSettings: 'Settings',
      titleRequests: 'Service requests', titleProjects: 'Projects', titleReports: 'Reports', titleContent: 'Site content',
      hello: 'Welcome back, Ahmed Adly', helloSub: 'Enquiries, customers and work in one place.', openInbox: 'Open the inbox',
      total: 'Total messages', unread: 'Unread', handled: 'Handled', requests: 'Service requests',
      totalNote: 'Everything received', unreadNote: 'Waiting for you', handledNote: 'Completed or rejected', requestsNote: 'With a service chosen',
      chartTitle: 'Enquiries and customers, last 30 days', chartSub: 'Bars are enquiries, the line is new customers', chartEmpty: 'Nothing in the last 30 days.',
      chartMsg: 'Enquiries', chartReq: 'Customers',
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
      currentEmail: 'Signed in as', signedOut: 'You are signed out.', themeSaved: 'Appearance saved.',

      /* --- CRM --- */
      rstatus_new: 'New', rstatus_review: 'Under review', rstatus_progress: 'In progress', rstatus_completed: 'Completed', rstatus_cancelled: 'Cancelled',
      cstatus_lead: 'Lead', cstatus_active: 'Active', cstatus_past: 'Past',
      svc_websites: 'Websites & stores', svc_systems: 'Management systems', svc_automation: 'Automation', svc_support: 'Monthly support', svc_other: 'Other',
      biz_clinic: 'Clinic', biz_restaurant: 'Restaurant', biz_shop: 'Shop', biz_office: 'Office', biz_education: 'Education', biz_other: 'Other',
      cur_EGP: 'EGP', cur_USD: 'USD', cur_EUR: 'EUR', cur_SAR: 'SAR', cur_AED: 'AED',
      statCustomers: 'Customers', statOpenRequests: 'Open requests', statProjects: 'Projects running', statRevenue: 'Collected',
      statCustomersNote: 'Everyone who wrote in', statOpenRequestsNote: 'New, under review or in progress',
      statProjectsNote: 'Under review or in progress', statRevenueNote: 'Completed projects',
      growthTitle: 'Growth, last 30 days', growthSub: 'Enquiries and new customers side by side',
      byService: 'Requests by service', byStatus: 'Requests by status', noRequests: 'No requests yet',
      activityTitle: 'Recent activity', activitySub: 'Everything that changed, newest first', noActivity: 'Nothing logged yet.',
      newCustomer: 'New customer', newRequest: 'New request', newProject: 'New project',
      fName: 'Name', fCompany: 'Business name', fBusinessType: 'Business type', fService: 'Service of interest',
      fContactDate: 'First contact', fStatus: 'Status', fNotes: 'Internal notes', fEmail: 'Email', fPhone: 'Phone',
      fTitle: 'Title', fServiceType: 'Service type', fDetails: 'What they asked for', fBudget: 'Budget', fCurrency: 'Currency',
      fDeliveryDate: 'Delivery date', fStartDate: 'Start date', fProjectName: 'Project name', fCustomer: 'Customer',
      fMessage: 'From enquiry', noCustomer: 'No customer linked', pickCustomer: 'Pick a customer',
      edit: 'Edit', saveChanges: 'Save changes', create: 'Create', required: 'Name is required.',
      saveFail: 'That did not save. Try again.', created: 'Created.', updated: 'Saved.',
      noRequestsYet: 'No requests yet', noRequestsYetSub: 'Turn an enquiry into a request, or add one yourself.',
      noProjectsYet: 'No projects yet', noProjectsYetSub: 'A request becomes a project once it is agreed.',
      searchCustomers: 'Search customers', searchRequests: 'Search requests', searchProjects: 'Search projects',
      reqEmpty: 'Nothing here yet', reqEmptySub: 'Requests you open from an enquiry show up here.',
      projEmpty: 'Nothing here yet', projEmptySub: 'Projects you start from a request show up here.',
      linkedCustomer: 'Customer', openRequests: 'Requests', openProjects: 'Projects', openMessages: 'Messages',
      fromMessage: 'From the enquiry', makeProject: 'Turn into a project', projectFrom: 'From request',
      stages: 'Stage history', stageNote: 'Add a note with this stage', noStages: 'No stages yet.', addStage: 'Save the stage',
      stageSaved: 'Stage saved.', deleteCustomerNote: 'Customers are never deleted. Set the status to Past instead.',
      reports: 'Reports', range: 'Date range', from: 'From', to: 'To', apply: 'Apply',
      preset7: 'Last 7 days', preset30: 'Last 30 days', preset90: 'Last 90 days', presetMonth: 'This month', presetAll: 'All time',
      sumEnquiries: 'Enquiries', sumCustomers: 'New customers', sumRequests: 'Requests opened', sumProjects: 'Projects started',
      sumCompleted: 'Completed', sumRevenue: 'Value of completed work', sumConversion: 'Won rate',
      exportCsv: 'Export CSV', exportRequests: 'Export requests', exportCustomers: 'Export customers', exportProjects: 'Export projects',
      nothingInRange: 'Nothing in this range.', csvDone: 'The CSV file is downloading.',
      notifTitle: 'Notifications', notifAllRead: 'Mark all as read', notifNone: 'Nothing new.', notifNewEnquiry: 'New enquiry',
      notifNewCustomer: 'New customer', notifNewRequest: 'New request', notifNewProject: 'New project', notifStatus: 'Status changed',
      notifUpdated: 'Updated', notifOlder: 'Older', notifUnreadMessages: 'Unread messages',
      searchAll: 'Search messages, customers, requests, projects', searchNone: 'Nothing matches', searchHint: 'Type at least two letters',
      ent_message: 'Message', ent_customer: 'Customer', ent_request: 'Request', ent_project: 'Project',
      act_created: 'created', act_updated: 'updated', act_status: 'status', act_deleted: 'deleted',
      openIt: 'Open', yesterday: 'Yesterday', allServices: 'Any service',

      /* --- site content --- */
      cmsIntroTitle: 'The words on the public site',
      cmsIntro: 'Every text on the public pages, in both languages. Leave a field empty and the page keeps the text it shipped with. Saving writes to Supabase, and the public page picks it up the next time it loads.',
      cmsSave: 'Save this section', cmsSaved: 'Saved. Open the page to see it.', cmsFail: 'That did not save. Try again.',
      cmsOpenPage: 'Open the page', cmsEnglish: 'English', cmsArabic: 'Arabic',
      cmsEdited: 'Edited', cmsNoMap: 'The content list did not load. Reload the page.',
      demoTag: 'Demo',
      demoNote: '{n} sample enquiries from the setup are marked Demo and left out of these numbers, the chart and the exports.',
      cmsTabTexts: 'Texts', cmsTabServices: 'Services and prices', cmsTabArticles: 'Articles',
      cmsTabImages: 'Images', cmsTabSections: 'Sections',
      cmsServicesTitle: 'Services and prices', cmsServicesHint: 'The services page reads this list. Leave it empty and the page keeps the four cards it ships with.',
      cmsServicesEmpty: 'No services yet, so the page shows its own list.',
      cmsArticlesTitle: 'Articles', cmsArticlesHint: 'Published articles replace the list on the insights page. Unpublished ones stay here.',
      cmsArticlesEmpty: 'No articles yet, so the insights page shows its own three.',
      cmsImagesTitle: 'Images', cmsImagesHint: 'Upload a replacement or paste a link. Anything left empty keeps the image the site ships with.',
      cmsSectionsTitle: 'Sections', cmsSectionsHint: 'Switch a section off and it disappears from the public page.',
      cmsAdd: 'Add', cmsNewItem: 'New item', cmsVisible: 'Visible', cmsPublished: 'Published',
      cmsUp: 'Move up', cmsDown: 'Move down', cmsRemove: 'Remove',
      cmsNameEn: 'Name (English)', cmsNameAr: 'Name (Arabic)',
      cmsDescEn: 'Description (English)', cmsDescAr: 'Description (Arabic)',
      cmsPriceEn: 'Price (English)', cmsPriceAr: 'Price (Arabic)',
      cmsTitleEn: 'Title (English)', cmsTitleAr: 'Title (Arabic)',
      cmsBodyEn: 'Body (English)', cmsBodyAr: 'Body (Arabic)',
      cmsDate: 'Date (YYYY-MM-DD)', cmsUrl: 'Link',
      cmsUploading: 'Uploading the image...', cmsUploaded: 'Image uploaded. Save to publish it.',
      cmsUploadFail: 'The upload did not work. Try a smaller image.',
    },
    ar: {
      off: 'الصفحة دي لسه مش متظبطة. ضيف رابط Supabase والمفتاح العام في assets/supabase-config.js.',
      signin: 'بنسجّل الدخول...', signedin: 'تم تسجيل الدخول.', badsignin: 'اسم المستخدم أو الباسورد مش متظبطين.',
      forgot: 'بنبعت لينك تغيير الباسورد...', forgotSent: 'لو الحساب ده موجود، لينك تغيير الباسورد في طريقه. بص على إيميل ahmed.ai.dev12@gmail.com.',
      forgotFail: 'الإيميل مجاش. جرب تاني بعد دقيقة.', mismatch: 'الباسوردين مش زي بعض.',
      shortpass: 'خلي الباسورد 8 حروف على الأقل.', saved: 'تم. الباسورد اتغير وانت داخل.',
      linkbad: 'محصلش. ممكن اللينك انتهت صلاحيته، أو الباسورد هو نفسه القديم. اطلب لينك جديد وجرب باسورد مختلف.',
      load: 'الرسايل مجابتش.', loadRetry: 'جرب تاني',
      deleted: 'الرسالة اتمسحت.', deleteFail: 'مش اتمسحت. جرب تاني.',
      marked: 'اتعلمت مقروءة.', unmarked: 'اتعلمت غير مقروءة.', markFail: 'محصلش. جرب تاني.', savedMsg: 'اتحفظ.',
      titleDashboard: 'الدشبورد', titleInbox: 'الرسايل', titleCustomers: 'العملاء', titleSettings: 'الإعدادات',
      titleRequests: 'طلبات الخدمات', titleProjects: 'المشاريع', titleReports: 'التقارير', titleContent: 'محتوى الموقع',
      hello: 'أهلاً بيك، احمد عدلي', helloSub: 'الطلبات والعملاء والشغل كله في مكان واحد.', openInbox: 'افتح الرسايل',
      total: 'إجمالي الرسايل', unread: 'غير مقروءة', handled: 'اتعاملت', requests: 'طلبات الخدمات',
      totalNote: 'كل اللي وصل', unreadNote: 'مستنية ردك', handledNote: 'خلصت أو اترفضت', requestsNote: 'فيها خدمة متحددة',
      chartTitle: 'الرسايل والعملاء في آخر ٣٠ يوم', chartSub: 'الأعمدة الرسايل، والخط العملاء الجدد', chartEmpty: 'مفيش حاجة في آخر ٣٠ يوم.',
      chartMsg: 'الرسايل', chartReq: 'العملاء',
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
      currentEmail: 'مسجل ب', signedOut: 'انت خرجت.', themeSaved: 'الشكل اتحفظ.',

      /* --- CRM --- */
      rstatus_new: 'جديد', rstatus_review: 'قيد المراجعة', rstatus_progress: 'قيد التنفيذ', rstatus_completed: 'مكتمل', rstatus_cancelled: 'ملغي',
      cstatus_lead: 'عميل محتمل', cstatus_active: 'عميل شغال', cstatus_past: 'عميل قديم',
      svc_websites: 'مواقع ومتاجر', svc_systems: 'أنظمة إدارة', svc_automation: 'أتمتة وربط', svc_support: 'دعم شهري', svc_other: 'حاجة تانية',
      biz_clinic: 'عيادة', biz_restaurant: 'مطعم', biz_shop: 'متجر', biz_office: 'مكتب', biz_education: 'تعليم', biz_other: 'تاني',
      cur_EGP: 'ج.م', cur_USD: 'دولار', cur_EUR: 'يورو', cur_SAR: 'ريال', cur_AED: 'درهم',
      statCustomers: 'العملاء', statOpenRequests: 'طلبات مفتوحة', statProjects: 'مشاريع شغالة', statRevenue: 'اللي اتحصّل',
      statCustomersNote: 'كل اللي كتبوا', statOpenRequestsNote: 'جديد أو قيد المراجعة أو التنفيذ',
      statProjectsNote: 'قيد المراجعة أو التنفيذ', statRevenueNote: 'مشاريع خلصت',
      growthTitle: 'النمو في آخر ٣٠ يوم', growthSub: 'الرسايل والعملاء الجدد جنب بعض',
      byService: 'الطلبات حسب الخدمة', byStatus: 'الطلبات حسب الحالة', noRequests: 'مفيش طلبات لسه',
      activityTitle: 'آخر النشاط', activitySub: 'كل حاجة اتغيرت، الأحدث الأول', noActivity: 'مفيش حاجة مسجلة لسه.',
      newCustomer: 'عميل جديد', newRequest: 'طلب جديد', newProject: 'مشروع جديد',
      fName: 'الاسم', fCompany: 'اسم النشاط', fBusinessType: 'نوع النشاط', fService: 'الخدمة اللي مهتم بيها',
      fContactDate: 'أول تواصل', fStatus: 'الحالة', fNotes: 'ملاحظات داخلية', fEmail: 'الإيميل', fPhone: 'الموبايل',
      fTitle: 'عنوان الطلب', fServiceType: 'نوع الخدمة', fDetails: 'طلب إيه بالظبط', fBudget: 'الميزانية', fCurrency: 'العملة',
      fDeliveryDate: 'تاريخ التسليم', fStartDate: 'تاريخ البداية', fProjectName: 'اسم المشروع', fCustomer: 'العميل',
      fMessage: 'من رسالة', noCustomer: 'مفيش عميل مربوط', pickCustomer: 'اختار عميل',
      edit: 'تعديل', saveChanges: 'احفظ التعديلات', create: 'أضف', required: 'الاسم مطلوب.',
      saveFail: 'محصلش. جرب تاني.', created: 'اتضاف.', updated: 'اتحفظ.',
      noRequestsYet: 'مفيش طلبات لسه', noRequestsYetSub: 'حوّل رسالة لطلب، أو ضيف طلب بنفسك.',
      noProjectsYet: 'مفيش مشاريع لسه', noProjectsYetSub: 'الطلب يبقى مشروع أول ما يتفق عليه.',
      searchCustomers: 'دوّر في العملاء', searchRequests: 'دوّر في الطلبات', searchProjects: 'دوّر في المشاريع',
      reqEmpty: 'مفيش حاجة لسه', reqEmptySub: 'أي طلب تفتحه من رسالة هيظهر هنا.',
      projEmpty: 'مفيش حاجة لسه', projEmptySub: 'أي مشروع تبدأه من طلب هيظهر هنا.',
      linkedCustomer: 'العميل', openRequests: 'الطلبات', openProjects: 'المشاريع', openMessages: 'الرسايل',
      fromMessage: 'من الرسالة', makeProject: 'حوّله لمشروع', projectFrom: 'من الطلب',
      stages: 'مراحل المشروع', stageNote: 'ملاحظة مع المرحلة', noStages: 'مفيش مراحل لسه.', addStage: 'احفظ المرحلة',
      stageSaved: 'المرحلة اتحفظت.', deleteCustomerNote: 'العملاء مش بيتمسحوا. غيّر الحالة لعميل قديم بدل كده.',
      reports: 'التقارير', range: 'الفترة', from: 'من', to: 'لحد', apply: 'طبّق',
      preset7: 'آخر ٧ أيام', preset30: 'آخر ٣٠ يوم', preset90: 'آخر ٩٠ يوم', presetMonth: 'الشهر ده', presetAll: 'كل الفترة',
      sumEnquiries: 'الرسايل', sumCustomers: 'عملاء جدد', sumRequests: 'طلبات اتفتحت', sumProjects: 'مشاريع بدأت',
      sumCompleted: 'خلصت', sumRevenue: 'قيمة الشغل اللي خلص', sumConversion: 'نسبة الفوز',
      exportCsv: 'نزّل CSV', exportRequests: 'نزّل الطلبات', exportCustomers: 'نزّل العملاء', exportProjects: 'نزّل المشاريع',
      nothingInRange: 'مفيش حاجة في الفترة دي.', csvDone: 'ملف الـCSV بينزل.',
      notifTitle: 'الإشعارات', notifAllRead: 'علّم الكل مقروء', notifNone: 'مفيش جديد.', notifNewEnquiry: 'رسالة جديدة',
      notifNewCustomer: 'عميل جديد', notifNewRequest: 'طلب جديد', notifNewProject: 'مشروع جديد', notifStatus: 'الحالة اتغيرت',
      notifUpdated: 'اتعدّل', notifOlder: 'أقدم', notifUnreadMessages: 'رسايل غير مقروءة',
      searchAll: 'دوّر في الرسايل والعملاء والطلبات والمشاريع', searchNone: 'مفيش نتايج', searchHint: 'اكتب حرفين على الأقل',
      ent_message: 'رسالة', ent_customer: 'عميل', ent_request: 'طلب', ent_project: 'مشروع',
      act_created: 'اتضاف', act_updated: 'اتعدّل', act_status: 'الحالة', act_deleted: 'اتمسح',
      openIt: 'افتح', yesterday: 'امبارح', allServices: 'أي خدمة',

      /* --- site content --- */
      cmsIntroTitle: 'كلام الموقع',
      cmsIntro: 'كل نص في صفحات الموقع، بالعربي والإنجليزي. سيب الخانة فاضية والنص الأصلي يفضل زي ما هو. الحفظ بيروح على Supabase، والصفحة بتاخده أول ما تتفتح.',
      cmsSave: 'احفظ القسم ده', cmsSaved: 'اتحفظ. افتح الصفحة تشوفه.', cmsFail: 'متحفظش. جرّب تاني.',
      cmsOpenPage: 'افتح الصفحة', cmsEnglish: 'إنجليزي', cmsArabic: 'عربي',
      cmsEdited: 'متعدّل', cmsNoMap: 'قائمة المحتوى ماجاتش. اعمل ريفريش للصفحة.',
      demoTag: 'تجريبي',
      demoNote: '{n} استفسار تجريبي من التجهيز متعلّم «تجريبي» ومش محسوب في الأرقام دي ولا في الشارت ولا في التصدير.',
      cmsTabTexts: 'النصوص', cmsTabServices: 'الخدمات والأسعار', cmsTabArticles: 'المقالات',
      cmsTabImages: 'الصور', cmsTabSections: 'الأقسام',
      cmsServicesTitle: 'الخدمات والأسعار', cmsServicesHint: 'صفحة الخدمات بتقرأ القائمة دي. لو سيبتها فاضية الصفحة بتفضل بالكروت الأربعة بتاعتها.',
      cmsServicesEmpty: 'مفيش خدمات لسه، فالصفحة بتعرض قائمتها الأصلية.',
      cmsArticlesTitle: 'المقالات', cmsArticlesHint: 'المقالات المنشورة بتحل محل القائمة في صفحة المقالات. غير المنشور يفضل هنا بس.',
      cmsArticlesEmpty: 'مفيش مقالات لسه، فصفحة المقالات بتعرض التلاتة بتوعها.',
      cmsImagesTitle: 'الصور', cmsImagesHint: 'ارفع صورة بديلة أو الصق لينك. أي خانة فاضية الصورة الأصلية تفضل زي ما هي.',
      cmsSectionsTitle: 'الأقسام', cmsSectionsHint: 'اقفل أي قسم وهتلاقيه اختفى من صفحة الموقع.',
      cmsAdd: 'ضيف', cmsNewItem: 'عنصر جديد', cmsVisible: 'ظاهر', cmsPublished: 'منشور',
      cmsUp: 'طلّع', cmsDown: 'نزّل', cmsRemove: 'شيل',
      cmsNameEn: 'الاسم (إنجليزي)', cmsNameAr: 'الاسم (عربي)',
      cmsDescEn: 'الوصف (إنجليزي)', cmsDescAr: 'الوصف (عربي)',
      cmsPriceEn: 'السعر (إنجليزي)', cmsPriceAr: 'السعر (عربي)',
      cmsTitleEn: 'العنوان (إنجليزي)', cmsTitleAr: 'العنوان (عربي)',
      cmsBodyEn: 'النص (إنجليزي)', cmsBodyAr: 'النص (عربي)',
      cmsDate: 'التاريخ (سنة-شهر-يوم)', cmsUrl: 'اللينك',
      cmsUploading: 'بنرفع الصورة...', cmsUploaded: 'الصورة اترفعت. احفظ عشان تظهر.',
      cmsUploadFail: 'الرفع مشي. جرّب صورة أصغر.',
    }
  }[isAr ? 'ar' : 'en'];

  /* Message statuses (the inbox) and request/project statuses (the work). */
  var STATUS = {
    new: { label: COPY.status_new, cls: 'st-new' },
    review: { label: COPY.status_review, cls: 'st-review' },
    progress: { label: COPY.status_progress, cls: 'st-progress' },
    done: { label: COPY.status_done, cls: 'st-done' },
    rejected: { label: COPY.status_rejected, cls: 'st-rejected' }
  };
  var STATUS_ORDER = ['new', 'review', 'progress', 'done', 'rejected'];

  var RSTATUS = {
    new: { label: COPY.rstatus_new, cls: 'st-new' },
    review: { label: COPY.rstatus_review, cls: 'st-review' },
    progress: { label: COPY.rstatus_progress, cls: 'st-progress' },
    completed: { label: COPY.rstatus_completed, cls: 'st-done' },
    cancelled: { label: COPY.rstatus_cancelled, cls: 'st-rejected' }
  };
  var RSTATUS_ORDER = ['new', 'review', 'progress', 'completed', 'cancelled'];

  var CSTATUS = {
    lead: { label: COPY.cstatus_lead, cls: 'st-new' },
    active: { label: COPY.cstatus_active, cls: 'st-done' },
    past: { label: COPY.cstatus_past, cls: '' }
  };
  var CSTATUS_ORDER = ['lead', 'active', 'past'];

  var SERVICES = ['websites', 'systems', 'automation', 'support', 'other'];
  var BIZTYPES = ['clinic', 'restaurant', 'shop', 'office', 'education', 'other'];
  var CURRENCIES = ['EGP', 'USD', 'EUR', 'SAR', 'AED'];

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
  function day(iso) {
    if (!iso) return '—';
    var d = new Date(String(iso).length <= 10 ? iso + 'T00:00:00' : iso);
    if (isNaN(d.getTime())) return '—';
    try { return d.toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); }
    catch (e) { return String(iso).slice(0, 10); }
  }
  function ago(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var mins = Math.round((Date.now() - d.getTime()) / 60000);
    if (mins < 1) return isAr ? 'دلوقتي' : 'just now';
    if (mins < 60) return isAr ? 'من ' + mins + ' دقيقة' : mins + ' min ago';
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return isAr ? 'من ' + hrs + ' ساعة' : hrs + ' h ago';
    var days = Math.round(hrs / 24);
    if (days < 30) return isAr ? 'من ' + days + ' يوم' : days + ' d ago';
    return day(iso);
  }
  function nf(n) {
    var v = Number(n || 0);
    try { return v.toLocaleString('en-GB', { maximumFractionDigits: 2 }); } catch (e) { return String(v); }
  }
  function money(value, currency) {
    if (value == null || value === '') return '—';
    return nf(value) + ' ' + (COPY['cur_' + (currency || 'EGP')] || currency || 'EGP');
  }
  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  function labelOf(map, key) { return (map[key] && map[key].label) || key || ''; }
  function svcLabel(v) { return v ? (COPY['svc_' + v] || v) : COPY.noService; }
  function bizLabel(v) { return v ? (COPY['biz_' + v] || v) : '—'; }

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
  var notifPanel = document.querySelector('[data-notif-panel]');
  var searchBox = document.querySelector('[data-global-search]');
  var searchOut = document.querySelector('[data-search-out]');

  if (avatarImg) {
    var dropAvatar = function () { avatarImg.style.display = 'none'; };
    avatarImg.addEventListener('error', dropAvatar);
    if (avatarImg.complete && avatarImg.naturalWidth === 0) dropAvatar();
  }

  var state = {
    rows: [], customers: [], requests: [], projects: [], activity: [],
    loading: true, failed: false,
    search: '', status: 'all', date: 'all', tab: 'all',
    cSearch: '', cStatus: 'all',
    rSearch: '', rStatus: 'all', rService: 'all',
    pSearch: '', pStatus: 'all',
    openId: null, detail: null, detailLoading: false,
    record: null, stages: null,
    picked: {}, pendingDelete: null, pendingKind: null,
    user: null, newest: null, pollTimer: null, profileName: '',
    range: { from: '', to: '', preset: 'all' },
    seenAt: 0, notifOpen: false, query: '', results: null,
    cms: {}, cmsTab: 'texts', svc: [], arts: [], imgs: [], secs: {},
    svcLoaded: false, artsLoaded: false, imgsLoaded: false, secsLoaded: false,
    svcGone: [], artsGone: [],
    busy: false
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
      if (state.record) renderRecord();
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
  var COLS = 'id,created_at,name,phone,email,service,message,lang,path,is_read,status,is_important,is_archived,is_demo';
  var CCOLS = 'id,created_at,updated_at,name,email,phone,company,business_type,service,contact_date,status,notes,is_demo';
  var RCOLS = 'id,created_at,updated_at,customer_id,message_id,title,service_type,details,budget,currency,delivery_date,status,notes,is_demo';
  var PCOLS = 'id,created_at,updated_at,customer_id,request_id,name,service_type,budget,currency,start_date,delivery_date,status,notes,is_demo';
  var ACOLS = 'id,created_at,entity_type,entity_id,action,detail,actor_email';

  function isDemo(row) { return !!(row && row.is_demo === true); }

  function realRows(rows) {
    return (rows || []).filter(function (r) { return !isDemo(r); });
  }

  function demoPill(row) {
    return isDemo(row) ? ' <span class="pill demo-pill">' + esc(COPY.demoTag) + '</span>' : '';
  }

  function unreadCount() { return state.rows.filter(function (r) { return !r.is_read && !isDemo(r); }).length; }

  function paintBadges() {
    var n = unreadCount();
    if (navBadge) { navBadge.textContent = String(n); navBadge.hidden = n === 0; }
    if (bellDot) bellDot.hidden = notifCount() === 0;
    var route = currentRoute();
    var label = pageLabel(route);
    document.title = (n ? '(' + n + ')' : '') + label + ' | Mubarmeg';
  }

  function pick(res) { return (res && res.data) || []; }

  function load() {
    state.loading = true;
    state.failed = false;
    render();
    var jobs = [
      sb.from('messages').select(COLS).order('created_at', { ascending: false }).limit(1000),
      sb.from('customers').select(CCOLS).order('created_at', { ascending: false }).limit(2000),
      sb.from('service_requests').select(RCOLS).order('created_at', { ascending: false }).limit(2000),
      sb.from('projects').select(PCOLS).order('created_at', { ascending: false }).limit(2000),
      sb.from('activity_log').select(ACOLS).order('created_at', { ascending: false }).limit(300),
      sb.from('site_content').select('key,value')
    ];
    return Promise.all(jobs).then(function (out) {
      state.loading = false;
      if (out[0] && out[0].error) { state.failed = true; toast(COPY.load, false); }
      else {
        state.rows = pick(out[0]);
        if (state.rows.length) state.newest = state.rows[0].id;
      }
      state.customers = pick(out[1]);
      state.requests = pick(out[2]);
      state.projects = pick(out[3]);
      state.activity = pick(out[4]);
      state.cms = cmsBag(pick(out[5]));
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
  function findCustomer(id) {
    for (var i = 0; i < state.customers.length; i++) if (String(state.customers[i].id) === String(id)) return state.customers[i];
    return null;
  }
  function findRequest(id) {
    for (var i = 0; i < state.requests.length; i++) if (String(state.requests[i].id) === String(id)) return state.requests[i];
    return null;
  }
  function findProject(id) {
    for (var i = 0; i < state.projects.length; i++) if (String(state.projects[i].id) === String(id)) return state.projects[i];
    return null;
  }
  function customerName(id) {
    var c = findCustomer(id);
    return c ? (c.name || c.email || c.phone || '—') : '—';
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
      state.detailLoading = false;
      state.detail = { row: findRow(id) || row, notes: pick(out[0]), events: pick(out[1]), loaded: true };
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
  var ROUTES = ['dashboard', 'inbox', 'customers', 'requests', 'projects', 'content', 'reports', 'settings'];

  function pageLabel(route) {
    if (route === 'inbox') return COPY.titleInbox;
    if (route === 'customers') return COPY.titleCustomers;
    if (route === 'requests') return COPY.titleRequests;
    if (route === 'projects') return COPY.titleProjects;
    if (route === 'content') return COPY.titleContent;
    if (route === 'reports') return COPY.titleReports;
    if (route === 'settings') return COPY.titleSettings;
    return COPY.titleDashboard;
  }

  function currentRoute() {
    var hash = String(location.hash || '').replace(/^#\/?/, '');
    var parts = hash.split('/').filter(Boolean);
    var name = parts[0] || 'dashboard';
    if (ROUTES.indexOf(name) === -1) name = 'dashboard';
    state.openId = name === 'inbox' ? (parts[1] || null) : null;
    state.recordId = (name === 'customers' || name === 'requests' || name === 'projects') ? (parts[1] || null) : null;
    return name;
  }

  function go(path) { location.hash = '#/' + path; }

  function setActive(name) {
    var links = document.querySelectorAll('[data-route]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('is-active', links[i].getAttribute('data-route') === name);
    }
    if (pageTitle) pageTitle.textContent = pageLabel(name);
  }

  window.addEventListener('hashchange', function () { app.classList.remove('is-open'); closeNotif(); render(); });

  /* ---------- filters (inbox) ---------- */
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

  /* ---------- charts ---------- */
  function seriesFor(days, aKey, bKey) {
    var out = [], now = new Date(), i, d;
    for (i = days - 1; i >= 0; i--) {
      d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      out.push({ key: dayKey(d), date: d, n: 0, c: 0 });
    }
    var index = {};
    out.forEach(function (x) { index[x.key] = x; });
    function bump(rows, field) {
      (rows || []).forEach(function (r) {
        if (isDemo(r)) return;
        var raw = r[field];
        if (!raw) return;
        var dt = new Date(String(raw).length <= 10 ? String(raw) + 'T00:00:00' : raw);
        if (isNaN(dt.getTime())) return;
        var hit = index[dayKey(dt)];
        if (!hit) return;
        if (field === aKey) hit.n += 1; else hit.c += 1;
      });
    }
    bump(state.rows, aKey);
    if (bKey) bump(state.customers, bKey);
    return out;
  }

  function chartSvg(days) {
    var max = 0, maxC = 0;
    days.forEach(function (d) { if (d.n > max) max = d.n; if (d.c > maxC) maxC = d.c; });
    if (!max && !maxC) return '<p class="chart-empty">' + esc(COPY.chartEmpty) + '</p>';
    var top = Math.max(1, Math.ceil(Math.max(max, maxC)));
    var W = 720, H = 240, left = 34, right = 12, bottom = 30, topPad = 14;
    var plotW = W - left - right, plotH = H - bottom - topPad, step = plotW / days.length;
    var barW = Math.min(22, Math.max(3, step * 0.56)), grid = '', pts = [], bars = '';
    var ticks = [];
    if (top <= 4) { for (var t0 = 0; t0 <= top; t0++) ticks.push(t0); }
    else { for (var t1 = 0; t1 <= 4; t1++) ticks.push(Math.round(top * t1 / 4)); }
    ticks = ticks.filter(function (v, i) { return ticks.indexOf(v) === i; });
    ticks.forEach(function (value) {
      var y = topPad + plotH - (plotH * value / top);
      grid += '<line x1="' + left + '" y1="' + y.toFixed(1) + '" x2="' + (W - right) + '" y2="' + y.toFixed(1) + '"></line>' +
        '<text class="chart-axis" x="' + (left - 8) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + value + '</text>';
    });
    var every = days.length > 20 ? 5 : days.length > 10 ? 2 : 1;
    days.forEach(function (d, i) {
      var h = (d.n / top) * plotH;
      var x = left + step * i + (step - barW) / 2;
      var y = topPad + plotH - h;
      var cx = x + barW / 2;
      var cy = topPad + plotH - (d.c / top) * plotH;
      pts.push(cx.toFixed(1) + ',' + cy.toFixed(1));
      bars += '<g class="chart-col">' +
        '<rect class="chart-bar" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(h, d.n ? 2 : 0).toFixed(1) + '" rx="4"><title>' +
        esc(dayKey(d.date) + ' — ' + COPY.chartMsg + ': ' + d.n + ', ' + COPY.chartReq + ': ' + d.c) + '</title></rect>';
      if (i % every === 0 || i === days.length - 1) {
        bars += '<text class="chart-axis" x="' + cx.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + d.date.getDate() + '</text>';
      }
      bars += '</g>';
    });
    return '<div class="chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(COPY.chartTitle) + '">' +
      '<defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A98BFF"></stop>' +
      '<stop offset="100%" stop-color="#7C5CF5"></stop></linearGradient></defs>' +
      '<g class="chart-grid">' + grid + '</g>' + bars +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#5FE3C0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".9"></polyline>' +
      '</svg><div class="chart-legend"><span><i class="key-bar"></i>' + esc(COPY.chartMsg) + '</span>' +
      '<span><i class="key-line"></i>' + esc(COPY.chartReq) + '</span></div></div>';
  }

  function miniBars(rows) {
    var max = 0;
    rows.forEach(function (r) { if (r.n > max) max = r.n; });
    if (!rows.length) return '<p class="card-note">' + esc(COPY.noRequests) + '</p>';
    return '<ul class="bars">' + rows.map(function (r) {
      var w = max ? Math.round((r.n / max) * 100) : 0;
      return '<li><span class="bars-label">' + esc(r.label) + '</span>' +
        '<span class="bars-track"><span class="bars-fill" style="width:' + w + '%"></span></span>' +
        '<span class="bars-num">' + r.n + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ---------- dashboard ---------- */
  function statsHtml() {
    var realMsgs = realRows(state.rows);
    var realCusts = realRows(state.customers);
    var realReqs = realRows(state.requests);
    var realProjs = realRows(state.projects);
    var demoN = state.rows.filter(isDemo).length;
    var total = realMsgs.length;
    var unread = unreadCount();
    var openReq = realReqs.filter(function (r) { return r.status === 'new' || r.status === 'review' || r.status === 'progress'; }).length;
    var running = realProjs.filter(function (p) { return p.status === 'review' || p.status === 'progress'; }).length;
    var collected = realProjs.filter(function (p) { return p.status === 'completed'; })
      .reduce(function (sum, p) { return sum + Number(p.budget || 0); }, 0);
    var cards = [
      { label: COPY.total, value: nf(total), note: COPY.totalNote, ic: 'inbox', href: '#/inbox' },
      { label: COPY.unread, value: nf(unread), note: COPY.unreadNote, ic: 'bell', href: '#/inbox', accent: unread > 0 },
      { label: COPY.statCustomers, value: nf(realCusts.length), note: COPY.statCustomersNote, ic: 'user', href: '#/customers' },
      { label: COPY.statOpenRequests, value: nf(openReq), note: COPY.statOpenRequestsNote, ic: 'file', href: '#/requests' },
      { label: COPY.statProjects, value: nf(running), note: COPY.statProjectsNote, ic: 'briefcase', href: '#/projects' },
      { label: COPY.statRevenue, value: money(collected, 'EGP'), note: COPY.statRevenueNote, ic: 'spark', href: '#/reports' }
    ];
    var note = demoN
      ? '<p class="demo-note">' + esc(COPY.demoNote.replace('{n}', String(demoN))) + '</p>'
      : '';
    return '<div class="cards">' + cards.map(function (c) {
      return '<a class="card' + (c.accent ? ' is-accent' : '') + '" href="' + c.href + '"><div class="card-top">' +
        '<span class="card-label">' + esc(c.label) + '</span>' + icon(c.ic) + '</div>' +
        '<span class="card-num">' + esc(c.value) + '</span><span class="card-note">' + esc(c.note) + '</span></a>';
    }).join('') + '</div>' + note;
  }

  function activityLine(ev) {
    var who = ev.actor_email && ev.actor_email !== 'system' ? '' : '';
    var ent = COPY['ent_' + ev.entity_type] || ev.entity_type;
    var act = COPY['act_' + ev.action] || ev.action;
    var detail = ev.detail || '';
    if (ev.action === 'status' && detail.indexOf('>') !== -1) {
      var parts = detail.split('>');
      detail = labelOf(RSTATUS, parts[0]) + ' → ' + labelOf(RSTATUS, parts[1]);
      if (ev.entity_type === 'customer') detail = labelOf(CSTATUS, parts[0]) + ' → ' + labelOf(CSTATUS, parts[1]);
    }
    return '<span class="act-ent">' + esc(ent) + '</span> ' + esc(act) + (detail ? ' · ' + esc(detail) : '') + who;
  }

  function activityHref(ev) {
    if (ev.entity_type === 'message') return '#/inbox' + (ev.entity_id ? '/' + ev.entity_id : '');
    if (ev.entity_type === 'customer') return '#/customers' + (ev.entity_id ? '/' + ev.entity_id : '');
    if (ev.entity_type === 'request') return '#/requests' + (ev.entity_id ? '/' + ev.entity_id : '');
    if (ev.entity_type === 'project') return '#/projects' + (ev.entity_id ? '/' + ev.entity_id : '');
    return '#/dashboard';
  }

  function activityHtml(limit) {
    var rows = state.activity.slice(0, limit || 8);
    if (!rows.length) return '<p class="card-note">' + esc(COPY.noActivity) + '</p>';
    return '<ul class="activity">' + rows.map(function (ev) {
      return '<li><a href="' + activityHref(ev) + '"><span class="act-dot"></span><span class="act-text">' +
        activityLine(ev) + '<time>' + esc(ago(ev.created_at)) + '</time></span></a></li>';
    }).join('') + '</ul>';
  }

  function recentHtml() {
    var rows = realRows(state.rows).slice(0, 5);
    if (!rows.length) {
      return '<div class="state">' + icon('inbox') + '<strong>' + esc(COPY.none) + '</strong><p>' + esc(COPY.noneSub) + '</p></div>';
    }
    return '<ul class="recent">' + rows.map(function (r) {
      return '<li><a href="#/inbox/' + esc(r.id) + '"><span class="recent-top">' +
        '<span class="recent-name">' + esc(r.name || '—') + '</span>' +
        '<span class="recent-when">' + esc(when(r.created_at)) + '</span></span>' +
        '<span class="recent-body">' + esc(r.message || '') + '</span></a></li>';
    }).join('') + '</ul>';
  }

  function dashboardHtml() {
    if (state.loading) return '<div class="skel"><span style="height:96px"></span><span style="height:104px"></span><span style="height:260px"></span></div>';
    var byStatus = RSTATUS_ORDER.map(function (k) {
      return { label: RSTATUS[k].label, n: state.requests.filter(function (r) { return (r.status || 'new') === k; }).length };
    }).filter(function (r) { return r.n > 0; });
    var byService = SERVICES.map(function (s) {
      return { label: svcLabel(s), n: state.requests.filter(function (r) { return (r.service_type || 'other') === s; }).length };
    }).filter(function (r) { return r.n > 0; });
    return '<section class="hello">' +
      '<span class="admin-avatar admin-avatar-lg" data-avatar aria-hidden="true">A<img src="/mubarmeg/assets/ahmed-avatar.jpg" alt="" width="92" height="92" decoding="async"></span>' +
      '<div class="hello-text"><h2>' + esc(COPY.hello) + '</h2><p>' + esc(COPY.helloSub) + '</p></div>' +
      '<a class="btn btn-primary" href="#/inbox">' + esc(COPY.openInbox) + '</a></section>' +
      statsHtml() +
      '<div class="split"><section class="panel"><div class="panel-head"><h3>' + esc(COPY.chartTitle) + '</h3><p>' + esc(COPY.chartSub) + '</p></div>' +
      '<div data-chart>' + chartSvg(seriesFor(30, 'created_at', 'contact_date')) + '</div></section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.recentTitle) + '</h3>' +
      '<a class="btn btn-ghost btn-sm" href="#/inbox">' + esc(COPY.viewAll) + '</a></div>' + recentHtml() + '</section></div>' +
      '<div class="split">' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.byService) + '</h3><p>' + esc(COPY.byStatus) + '</p></div>' +
      '<div class="split-inner"><div>' + miniBars(byService) + '</div><div>' + miniBars(byStatus) + '</div></div></section>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.activityTitle) + '</h3>' +
      '<a class="btn btn-ghost btn-sm" href="#/reports">' + esc(COPY.titleReports) + '</a></div>' + activityHtml(8) + '</section></div>';
  }

  /* ---------- reports ---------- */
  function rangeBounds() {
    var now = new Date();
    var from = state.range.from ? new Date(state.range.from + 'T00:00:00') : null;
    var to = state.range.to ? new Date(state.range.to + 'T23:59:59') : null;
    if (state.range.preset === '7') from = new Date(now.getTime() - 7 * 864e5);
    else if (state.range.preset === '30') from = new Date(now.getTime() - 30 * 864e5);
    else if (state.range.preset === '90') from = new Date(now.getTime() - 90 * 864e5);
    else if (state.range.preset === 'month') from = new Date(now.getFullYear(), now.getMonth(), 1);
    else if (state.range.preset === 'all') { from = null; to = null; }
    return { from: from, to: to };
  }

  function inRange(iso, b) {
    if (!iso) return !b.from && !b.to;
    var d = new Date(String(iso).length <= 10 ? String(iso) + 'T00:00:00' : iso);
    if (isNaN(d.getTime())) return false;
    if (b.from && d < b.from) return false;
    if (b.to && d > b.to) return false;
    return true;
  }

  function reportData() {
    var b = rangeBounds();
    var messages = realRows(state.rows).filter(function (r) { return inRange(r.created_at, b); });
    var customers = realRows(state.customers).filter(function (c) { return inRange(c.contact_date || c.created_at, b); });
    var requests = realRows(state.requests).filter(function (r) { return inRange(r.created_at, b); });
    var projects = realRows(state.projects).filter(function (p) { return inRange(p.created_at, b); });
    var completed = projects.filter(function (p) { return p.status === 'completed'; });
    var revenue = completed.reduce(function (s, p) { return s + Number(p.budget || 0); }, 0);
    var won = requests.filter(function (r) { return r.status === 'completed'; }).length;
    var demo = state.rows.filter(function (r) { return isDemo(r) && inRange(r.created_at, b); }).length;
    return { b: b, messages: messages, customers: customers, requests: requests, projects: projects, completed: completed, revenue: revenue, won: won, demo: demo };
  }

  function reportsHtml() {
    if (state.loading) return '<div class="skel"><span style="height:96px"></span><span style="height:260px"></span></div>';
    var d = reportData();
    var pct = d.requests.length ? Math.round((d.won / d.requests.length) * 100) : 0;
    var presets = [
      { k: '7', label: COPY.preset7 }, { k: '30', label: COPY.preset30 }, { k: '90', label: COPY.preset90 },
      { k: 'month', label: COPY.presetMonth }, { k: 'all', label: COPY.presetAll }
    ];
    var byService = SERVICES.map(function (s) {
      var rows = d.requests.filter(function (r) { return (r.service_type || 'other') === s; });
      var value = rows.reduce(function (sum, r) { return sum + Number(r.budget || 0); }, 0);
      return { label: svcLabel(s), n: rows.length, value: value };
    });
    var cards = [
      { label: COPY.sumEnquiries, value: nf(d.messages.length) },
      { label: COPY.sumCustomers, value: nf(d.customers.length) },
      { label: COPY.sumRequests, value: nf(d.requests.length) },
      { label: COPY.sumProjects, value: nf(d.projects.length) },
      { label: COPY.sumCompleted, value: nf(d.completed.length) },
      { label: COPY.sumRevenue, value: money(d.revenue, 'EGP') },
      { label: COPY.sumConversion, value: pct + '%' }
    ];
    return '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.range) + '</h3>' +
      '<p>' + (d.b.from ? day(d.b.from.toISOString()) : esc(COPY.presetAll)) + ' — ' + (d.b.to ? day(d.b.to.toISOString()) : day(new Date().toISOString())) + '</p></div>' +
      '<div class="toolbar"><div class="seg">' + presets.map(function (p) {
        return '<button class="tab' + (state.range.preset === p.k ? ' is-active' : '') + '" type="button" data-preset="' + p.k + '">' + esc(p.label) + '</button>';
      }).join('') + '</div>' +
      '<label class="field-inline"><span>' + esc(COPY.from) + '</span><input class="input" type="date" data-range-from value="' + esc(state.range.from) + '"></label>' +
      '<label class="field-inline"><span>' + esc(COPY.to) + '</span><input class="input" type="date" data-range-to value="' + esc(state.range.to) + '"></label>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-apply-range>' + esc(COPY.apply) + '</button></div></section>' +
      '<div class="cards cards-sm">' + cards.map(function (c) {
        return '<article class="card"><span class="card-label">' + esc(c.label) + '</span><span class="card-num">' + esc(c.value) + '</span></article>';
      }).join('') + '</div>' +
      '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.byService) + '</h3>' +
      '<div class="status-row"><button class="btn btn-ghost btn-sm" type="button" data-csv="requests">' + icon('download') + esc(COPY.exportRequests) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-csv="customers">' + icon('download') + esc(COPY.exportCustomers) + '</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-csv="projects">' + icon('download') + esc(COPY.exportProjects) + '</button></div></div>' +
      '<div class="table-wrap"><table class="mail"><thead><tr><th>' + esc(COPY.fServiceType) + '</th><th>' + esc(COPY.sumRequests) + '</th><th>' + esc(COPY.fBudget) + '</th></tr></thead><tbody>' +
      byService.map(function (r) {
        return '<tr><td class="name-cell" data-label="' + esc(COPY.fServiceType) + '">' + esc(r.label) + '</td>' +
          '<td class="num" data-label="' + esc(COPY.sumRequests) + '">' + r.n + '</td>' +
          '<td class="num" data-label="' + esc(COPY.fBudget) + '">' + (r.value ? money(r.value, 'EGP') : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      (!d.requests.length && !d.messages.length ? '<p class="card-note" style="margin-block-start:.8rem">' + esc(COPY.nothingInRange) + '</p>' : '') +
      (d.demo ? '<p class="demo-note">' + esc(COPY.demoNote.replace('{n}', String(d.demo))) + '</p>' : '') +
      '</section>';
  }

  function csvCell(v) {
    var s = v == null ? '' : String(v);
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function downloadCsv(name, header, rows) {
    var lines = [header.map(csvCell).join(',')];
    rows.forEach(function (r) { lines.push(r.map(csvCell).join(',')); });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name + '-' + dayKey(new Date()) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast(COPY.csvDone, true);
  }

  function exportCsv(kind) {
    var d = reportData();
    if (kind === 'requests') {
      downloadCsv('mubarmeg-requests',
        ['Title', 'Customer', 'Service', 'Status', 'Budget', 'Currency', 'Delivery date', 'Created'],
        d.requests.map(function (r) {
          return [r.title, customerName(r.customer_id), r.service_type, r.status, r.budget, r.currency, r.delivery_date, r.created_at];
        }));
      return;
    }
    if (kind === 'customers') {
      downloadCsv('mubarmeg-customers',
        ['Name', 'Email', 'Phone', 'Company', 'Business type', 'Service', 'Status', 'First contact'],
        d.customers.map(function (c) {
          return [c.name, c.email, c.phone, c.company, c.business_type, c.service, c.status, c.contact_date];
        }));
      return;
    }
    downloadCsv('mubarmeg-projects',
      ['Project', 'Customer', 'Service', 'Status', 'Budget', 'Currency', 'Start', 'Delivery'],
      d.projects.map(function (p) {
        return [p.name, customerName(p.customer_id), p.service_type, p.status, p.budget, p.currency, p.start_date, p.delivery_date];
      }));
  }

  /* ---------- notifications ---------- */
  function seenAt() {
    var v = 0;
    try { v = Number(localStorage.getItem('mubarmeg-seen') || 0); } catch (e) {}
    return v || 0;
  }

  function notifItems() {
    var since = seenAt();
    var out = [];
    state.rows.forEach(function (r) {
      if (!r.is_read) out.push({ kind: 'message', id: r.id, title: r.name || '—', body: r.message || '', at: r.created_at, href: '#/inbox/' + r.id });
    });
    state.activity.forEach(function (ev) {
      if (new Date(ev.created_at).getTime() <= since) return;
      out.push({ kind: ev.entity_type, id: ev.entity_id, title: activityLine(ev), html: true, body: '', at: ev.created_at, href: activityHref(ev) });
    });
    out.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    return out;
  }

  function notifCount() {
    var n = unreadCount();
    var since = seenAt();
    var extra = state.activity.filter(function (ev) { return new Date(ev.created_at).getTime() > since; }).length;
    return n + extra;
  }

  function renderNotif() {
    if (!notifPanel) return;
    if (!state.notifOpen) { notifPanel.hidden = true; notifPanel.innerHTML = ''; return; }
    var items = notifItems().slice(0, 12);
    notifPanel.innerHTML = '<div class="notif-head"><strong>' + esc(COPY.notifTitle) + '</strong>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-notif-clear>' + esc(COPY.notifAllRead) + '</button></div>' +
      (items.length ? '<ul class="notif-list">' + items.map(function (n) {
        return '<li><a href="' + n.href + '" data-notif-go><span class="notif-kind">' + esc(COPY['ent_' + n.kind] || n.kind) + '</span>' +
          '<span class="notif-body">' + (n.html ? n.title : esc(n.title)) + '</span><time>' + esc(ago(n.at)) + '</time></a></li>';
      }).join('') + '</ul>' : '<p class="notif-empty">' + esc(COPY.notifNone) + '</p>');
    notifPanel.hidden = false;
  }

  function closeNotif() { state.notifOpen = false; renderNotif(); }

  function markAllRead() {
    var ids = state.rows.filter(function (r) { return !r.is_read; }).map(function (r) { return r.id; });
    try { localStorage.setItem('mubarmeg-seen', String(Date.now())); } catch (e) {}
    if (!ids.length) { renderNotif(); paintBadges(); render(); return; }
    sb.from('messages').update({ is_read: true }).in('id', ids).then(function (res) {
      if (!res || res.error) { toast(COPY.markFail, false); return; }
      ids.forEach(function (id) { var row = findRow(id); if (row) row.is_read = true; });
      state.pendingLogIds = ids;
      logEvent('read', null);
      paintBadges(); renderNotif(); render();
      toast(COPY.marked, true);
    }, function () { toast(COPY.markFail, false); });
  }

  /* ---------- global search ---------- */
  function runSearch(q) {
    var s = String(q || '').trim().toLowerCase();
    state.query = q;
    if (s.length < 2) { state.results = null; renderSearch(); return; }
    var hits = [];
    state.rows.forEach(function (r) {
      var hay = ((r.name || '') + ' ' + (r.email || '') + ' ' + (r.phone || '') + ' ' + (r.message || '') + ' ' + (r.service || '')).toLowerCase();
      if (hay.indexOf(s) !== -1) hits.push({ kind: 'message', title: r.name || '—', body: r.message || '', href: '#/inbox/' + r.id });
    });
    state.customers.forEach(function (c) {
      var hay = ((c.name || '') + ' ' + (c.email || '') + ' ' + (c.phone || '') + ' ' + (c.company || '')).toLowerCase();
      if (hay.indexOf(s) !== -1) hits.push({ kind: 'customer', title: c.name || '—', body: c.company || c.email || c.phone || '', href: '#/customers/' + c.id });
    });
    state.requests.forEach(function (r) {
      var hay = ((r.title || '') + ' ' + (r.details || '') + ' ' + customerName(r.customer_id)).toLowerCase();
      if (hay.indexOf(s) !== -1) hits.push({ kind: 'request', title: r.title || '—', body: svcLabel(r.service_type), href: '#/requests/' + r.id });
    });
    state.projects.forEach(function (p) {
      var hay = ((p.name || '') + ' ' + customerName(p.customer_id)).toLowerCase();
      if (hay.indexOf(s) !== -1) hits.push({ kind: 'project', title: p.name || '—', body: svcLabel(p.service_type), href: '#/projects/' + p.id });
    });
    state.results = hits.slice(0, 20);
    renderSearch();
  }

  function renderSearch() {
    if (!searchOut) return;
    if (!state.results) { searchOut.hidden = true; searchOut.innerHTML = ''; return; }
    searchOut.innerHTML = state.results.length
      ? '<ul class="search-list">' + state.results.map(function (r) {
          return '<li><a href="' + r.href + '" data-search-go><span class="search-kind">' + esc(COPY['ent_' + r.kind]) + '</span>' +
            '<span class="search-title">' + esc(r.title) + '</span><span class="search-body">' + esc(r.body).slice(0, 90) + '</span></a></li>';
        }).join('') + '</ul>'
      : '<p class="notif-empty">' + esc(COPY.searchNone) + '</p>';
    searchOut.hidden = false;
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

  function rStatusPill(row) {
    var key = row.status || 'new';
    var meta = RSTATUS[key] || RSTATUS.new;
    return '<span class="pill ' + meta.cls + '">' + esc(meta.label) + '</span>';
  }

  function cStatusPill(row) {
    var key = row.status || 'lead';
    var meta = CSTATUS[key] || CSTATUS.lead;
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
            '<td class="name-cell" data-label="' + esc(COPY.colName) + '">' + esc(r.name || '—') + demoPill(r) + '</td>' +
            '<td class="' + (r.email ? '' : 'is-empty') + '" data-label="' + esc(COPY.colEmail) + '" dir="ltr">' + esc(r.email || '—') + '</td>' +
            '<td class="' + (r.phone ? '' : 'is-empty') + '" data-label="' + esc(COPY.colPhone) + '" dir="ltr">' + esc(r.phone || '—') + '</td>' +
            '<td data-label="' + esc(COPY.colDate) + '">' + esc(when(r.created_at)) + '</td>' +
            '<td data-label="' + esc(COPY.colStatus) + '">' + statusPill(r) + '</td>' +
            '<td class="msg-cell" data-label="' + esc(COPY.colMessage) + '">' + esc(r.message || '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    return head + '</section>';
  }

  /* ---------- customers ---------- */
  function requestsOf(customerId) {
    return state.requests.filter(function (r) { return String(r.customer_id) === String(customerId); });
  }
  function projectsOf(customerId) {
    return state.projects.filter(function (p) { return String(p.customer_id) === String(customerId); });
  }

  function filteredCustomers() {
    var q = state.cSearch.trim().toLowerCase();
    return state.customers.filter(function (c) {
      if (state.cStatus !== 'all' && (c.status || 'lead') !== state.cStatus) return false;
      if (!q) return true;
      var hay = ((c.name || '') + ' ' + (c.email || '') + ' ' + (c.phone || '') + ' ' + (c.company || '')).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function customersHtml() {
    var list = filteredCustomers();
    var head = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.customers) + '</h3>' +
      '<div class="status-row"><p>' + state.customers.length + '</p>' +
      '<button class="btn btn-primary btn-sm" type="button" data-new="customers">' + icon('plus') + esc(COPY.newCustomer) + '</button></div></div>' +
      '<div class="toolbar"><label class="search">' + icon('search') +
      '<input type="search" data-csearch value="' + esc(state.cSearch) + '" placeholder="' + esc(COPY.searchCustomers) + '" aria-label="' + esc(COPY.searchCustomers) + '"></label>' +
      '<select class="select" data-cstatus aria-label="' + esc(COPY.fStatus) + '">' + option('all', COPY.allStatus, state.cStatus) +
      CSTATUS_ORDER.map(function (k) { return option(k, CSTATUS[k].label, state.cStatus); }).join('') + '</select></div>';
    if (state.loading) return head + '<div class="skel"><span></span><span></span><span></span></div></section>';
    if (!state.customers.length) {
      return head + '<div class="state">' + icon('user') + '<strong>' + esc(COPY.custEmpty) + '</strong><p>' + esc(COPY.custEmptySub) + '</p></div></section>';
    }
    if (!list.length) {
      return head + '<div class="state">' + icon('search') + '<strong>' + esc(COPY.noMatch) + '</strong><p>' + esc(COPY.noMatchSub) + '</p></div></section>';
    }
    return head + '<div class="table-wrap"><table class="mail cust-table"><thead><tr>' +
      '<th>' + esc(COPY.custName) + '</th><th>' + esc(COPY.fCompany) + '</th><th>' + esc(COPY.fBusinessType) + '</th>' +
      '<th>' + esc(COPY.custEmail) + '</th><th>' + esc(COPY.custPhone) + '</th><th>' + esc(COPY.fStatus) + '</th>' +
      '<th>' + esc(COPY.custRequests) + '</th><th>' + esc(COPY.fContactDate) + '</th></tr></thead><tbody>' +
      list.map(function (c) {
        var reqs = requestsOf(c.id).length;
        return '<tr data-rec="customers:' + esc(c.id) + '">' +
          '<td class="name-cell" data-label="' + esc(COPY.custName) + '">' + esc(c.name || '—') + demoPill(c) + '</td>' +
          '<td data-label="' + esc(COPY.fCompany) + '">' + esc(c.company || '—') + '</td>' +
          '<td data-label="' + esc(COPY.fBusinessType) + '">' + esc(bizLabel(c.business_type)) + '</td>' +
          '<td data-label="' + esc(COPY.custEmail) + '" dir="ltr">' + esc(c.email || '—') + '</td>' +
          '<td data-label="' + esc(COPY.custPhone) + '" dir="ltr">' + esc(c.phone || '—') + '</td>' +
          '<td data-label="' + esc(COPY.fStatus) + '">' + cStatusPill(c) + '</td>' +
          '<td class="num cust-open" data-label="' + esc(COPY.custRequests) + '">' + reqs + '</td>' +
          '<td data-label="' + esc(COPY.fContactDate) + '">' + esc(day(c.contact_date)) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }

  /* ---------- service requests ---------- */
  function filteredRequests() {
    var q = state.rSearch.trim().toLowerCase();
    return state.requests.filter(function (r) {
      if (state.rStatus !== 'all' && (r.status || 'new') !== state.rStatus) return false;
      if (state.rService !== 'all' && (r.service_type || 'other') !== state.rService) return false;
      if (!q) return true;
      var hay = ((r.title || '') + ' ' + (r.details || '') + ' ' + customerName(r.customer_id)).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function requestsHtml() {
    var list = filteredRequests();
    var head = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.titleRequests) + '</h3>' +
      '<div class="status-row"><p>' + state.requests.length + '</p>' +
      '<button class="btn btn-primary btn-sm" type="button" data-new="requests">' + icon('plus') + esc(COPY.newRequest) + '</button></div></div>' +
      '<div class="toolbar"><label class="search">' + icon('search') +
      '<input type="search" data-rsearch value="' + esc(state.rSearch) + '" placeholder="' + esc(COPY.searchRequests) + '" aria-label="' + esc(COPY.searchRequests) + '"></label>' +
      '<select class="select" data-rstatus aria-label="' + esc(COPY.fStatus) + '">' + option('all', COPY.allStatus, state.rStatus) +
      RSTATUS_ORDER.map(function (k) { return option(k, RSTATUS[k].label, state.rStatus); }).join('') + '</select>' +
      '<select class="select" data-rservice aria-label="' + esc(COPY.fServiceType) + '">' + option('all', COPY.allServices, state.rService) +
      SERVICES.map(function (s) { return option(s, svcLabel(s), state.rService); }).join('') + '</select></div>';
    if (state.loading) return head + '<div class="skel"><span></span><span></span><span></span></div></section>';
    if (!state.requests.length) {
      return head + '<div class="state">' + icon('file') + '<strong>' + esc(COPY.noRequestsYet) + '</strong><p>' + esc(COPY.noRequestsYetSub) + '</p></div></section>';
    }
    if (!list.length) {
      return head + '<div class="state">' + icon('search') + '<strong>' + esc(COPY.noMatch) + '</strong><p>' + esc(COPY.noMatchSub) + '</p></div></section>';
    }
    return head + '<div class="table-wrap"><table class="mail"><thead><tr>' +
      '<th>' + esc(COPY.fTitle) + '</th><th>' + esc(COPY.linkedCustomer) + '</th><th>' + esc(COPY.fServiceType) + '</th>' +
      '<th>' + esc(COPY.fStatus) + '</th><th>' + esc(COPY.fBudget) + '</th><th>' + esc(COPY.fDeliveryDate) + '</th></tr></thead><tbody>' +
      list.map(function (r) {
        return '<tr data-rec="requests:' + esc(r.id) + '">' +
          '<td class="name-cell" data-label="' + esc(COPY.fTitle) + '">' + esc(r.title || '—') + '</td>' +
          '<td data-label="' + esc(COPY.linkedCustomer) + '">' + esc(customerName(r.customer_id)) + '</td>' +
          '<td data-label="' + esc(COPY.fServiceType) + '">' + esc(svcLabel(r.service_type)) + '</td>' +
          '<td data-label="' + esc(COPY.fStatus) + '">' + rStatusPill(r) + '</td>' +
          '<td class="num" data-label="' + esc(COPY.fBudget) + '">' + esc(r.budget == null ? '—' : money(r.budget, r.currency)) + '</td>' +
          '<td data-label="' + esc(COPY.fDeliveryDate) + '">' + esc(r.delivery_date ? day(r.delivery_date) : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }

  /* ---------- projects ---------- */
  function filteredProjects() {
    var q = state.pSearch.trim().toLowerCase();
    return state.projects.filter(function (p) {
      if (state.pStatus !== 'all' && (p.status || 'new') !== state.pStatus) return false;
      if (!q) return true;
      var hay = ((p.name || '') + ' ' + customerName(p.customer_id)).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function projectsHtml() {
    var list = filteredProjects();
    var head = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.titleProjects) + '</h3>' +
      '<div class="status-row"><p>' + state.projects.length + '</p>' +
      '<button class="btn btn-primary btn-sm" type="button" data-new="projects">' + icon('plus') + esc(COPY.newProject) + '</button></div></div>' +
      '<div class="toolbar"><label class="search">' + icon('search') +
      '<input type="search" data-psearch value="' + esc(state.pSearch) + '" placeholder="' + esc(COPY.searchProjects) + '" aria-label="' + esc(COPY.searchProjects) + '"></label>' +
      '<select class="select" data-pstatus aria-label="' + esc(COPY.fStatus) + '">' + option('all', COPY.allStatus, state.pStatus) +
      RSTATUS_ORDER.map(function (k) { return option(k, RSTATUS[k].label, state.pStatus); }).join('') + '</select></div>';
    if (state.loading) return head + '<div class="skel"><span></span><span></span><span></span></div></section>';
    if (!state.projects.length) {
      return head + '<div class="state">' + icon('briefcase') + '<strong>' + esc(COPY.noProjectsYet) + '</strong><p>' + esc(COPY.noProjectsYetSub) + '</p></div></section>';
    }
    if (!list.length) {
      return head + '<div class="state">' + icon('search') + '<strong>' + esc(COPY.noMatch) + '</strong><p>' + esc(COPY.noMatchSub) + '</p></div></section>';
    }
    return head + '<div class="table-wrap"><table class="mail"><thead><tr>' +
      '<th>' + esc(COPY.fProjectName) + '</th><th>' + esc(COPY.linkedCustomer) + '</th><th>' + esc(COPY.fServiceType) + '</th>' +
      '<th>' + esc(COPY.fStatus) + '</th><th>' + esc(COPY.fBudget) + '</th><th>' + esc(COPY.fStartDate) + '</th><th>' + esc(COPY.fDeliveryDate) + '</th></tr></thead><tbody>' +
      list.map(function (p) {
        return '<tr data-rec="projects:' + esc(p.id) + '">' +
          '<td class="name-cell" data-label="' + esc(COPY.fProjectName) + '">' + esc(p.name || '—') + '</td>' +
          '<td data-label="' + esc(COPY.linkedCustomer) + '">' + esc(customerName(p.customer_id)) + '</td>' +
          '<td data-label="' + esc(COPY.fServiceType) + '">' + esc(svcLabel(p.service_type)) + '</td>' +
          '<td data-label="' + esc(COPY.fStatus) + '">' + rStatusPill(p) + '</td>' +
          '<td class="num" data-label="' + esc(COPY.fBudget) + '">' + esc(p.budget == null ? '—' : money(p.budget, p.currency)) + '</td>' +
          '<td data-label="' + esc(COPY.fStartDate) + '">' + esc(p.start_date ? day(p.start_date) : '—') + '</td>' +
          '<td data-label="' + esc(COPY.fDeliveryDate) + '">' + esc(p.delivery_date ? day(p.delivery_date) : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }

  function bindAvatarFallback() {
    var img = view.querySelector('[data-avatar] img');
    if (!img) return;
    var drop = function () { img.style.display = 'none'; };
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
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
    else if (route === 'content') { view.innerHTML = contentHtml(); cmsLoad(state.cmsTab); }
    else if (route === 'reports') view.innerHTML = reportsHtml();
    else if (route === 'settings') view.innerHTML = settingsHtml();
    else view.innerHTML = dashboardHtml();
    bindAvatarFallback();
    if (route === 'inbox' && state.openId) loadDetail(state.openId);
    else if (route === 'inbox') closeDrawer(true);
    if (state.recordId && !state.loading && (route === 'customers' || route === 'requests' || route === 'projects')) {
      if (!state.record || state.record.entity !== route || String(state.record.id) !== String(state.recordId)) openRecord(route, state.recordId);
    } else if (state.record && !state.loading) {
      closeDrawer(true);
    }
    paintBadges();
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
    var theme = document.documentElement.getAttribute('data-theme');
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
      '<div class="status-row"><button class="btn ' + (theme === 'dark' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" type="button" data-set-theme="dark">' + esc(COPY.themeDark) + '</button>' +
      '<button class="btn ' + (theme === 'light' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" type="button" data-set-theme="light">' + esc(COPY.themeLight) + '</button></div></fieldset>' +
      '<fieldset class="fieldset" style="margin-block-start:1.2rem"><legend>' + esc(COPY.languageLabel) + '</legend>' +
      '<p class="hint">' + esc(COPY.langHint) + '</p>' +
      '<a class="btn btn-ghost btn-sm" href="' + otherLang + '" hreflang="' + (isAr ? 'en' : 'ar') + '">' + (isAr ? 'English' : 'العربية') + '</a>' +
      '</fieldset></section></div>';
  }

  /* ---------- site content (CMS) ---------- */
  var CMS = window.MUBARMEG_CONTENT_MAP || { groups: [] };
  var CMS_TABS = ['texts', 'services', 'articles', 'images', 'sections'];
  var CMS_SECTIONS = [
    { k: 'home-services', en: 'Home: services', ar: 'الرئيسية: الخدمات' },
    { k: 'home-audience', en: 'Home: who we work with', ar: 'الرئيسية: بنشتغل مع مين' },
    { k: 'home-process', en: 'Home: how it works', ar: 'الرئيسية: إزاي بنشتغل' },
    { k: 'home-why', en: 'Home: why us', ar: 'الرئيسية: ليه إحنا' },
    { k: 'home-engineering', en: 'Home: engineering', ar: 'الرئيسية: الهندسة' },
    { k: 'home-tech', en: 'Home: technologies', ar: 'الرئيسية: التقنيات' },
    { k: 'home-faq', en: 'Home: FAQ', ar: 'الرئيسية: الأسئلة' },
    { k: 'home-insights', en: 'Home: articles', ar: 'الرئيسية: المقالات' },
    { k: 'home-cta', en: 'Home: closing call', ar: 'الرئيسية: قسم التواصل' },
    { k: 'services-list', en: 'Services: the list', ar: 'الخدمات: القائمة' },
    { k: 'services-price', en: 'Services: pricing', ar: 'الخدمات: التسعير' },
    { k: 'services-cta', en: 'Services: closing call', ar: 'الخدمات: قسم التواصل' },
    { k: 'contact-form', en: 'Contact: the form', ar: 'التواصل: الفورم' },
    { k: 'faq-list', en: 'FAQ: the questions', ar: 'الأسئلة: القائمة' },
    { k: 'faq-cta', en: 'FAQ: closing call', ar: 'الأسئلة: قسم التواصل' }
  ];
  var CMS_IMAGES = [
    { k: 'logo', en: 'Logo', ar: 'اللوجو' },
    { k: 'og', en: 'Social preview image', ar: 'صورة المشاركة' }
  ];

  function cmsGroups() { return (CMS && CMS.groups) || []; }

  function cmsGroup(id) {
    var groups = cmsGroups();
    for (var i = 0; i < groups.length; i++) if (groups[i].id === id) return groups[i];
    return null;
  }

  /* site_content is one row per key and language: <key>.en and <key>.ar. */
  function cmsBag(rows) {
    var bag = {};
    for (var i = 0; i < rows.length; i++) {
      var key = String((rows[i] && rows[i].key) || '');
      var dot = key.lastIndexOf('.');
      if (dot < 1) continue;
      var base = key.slice(0, dot);
      var lang = key.slice(dot + 1);
      if (lang !== 'en' && lang !== 'ar') continue;
      if (!bag[base]) bag[base] = {};
      bag[base][lang] = String(rows[i].value == null ? '' : rows[i].value);
    }
    return bag;
  }

  function cmsValue(key, lang) {
    var bag = state.cms[key];
    return bag && typeof bag[lang] === 'string' ? bag[lang] : null;
  }

  function cmsField(entry, lang) {
    var fallback = lang === 'ar' ? entry.ar : entry.en;
    var value = cmsValue(entry.k, lang);
    var edited = value !== null && value.trim() !== '' && value !== fallback;
    return '<label class="cms-field">' +
      '<span class="cms-lang">' + esc(lang === 'ar' ? COPY.cmsArabic : COPY.cmsEnglish) + '</span>' +
      '<textarea class="input" rows="2" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '"' +
      ' data-cms-key="' + esc(entry.k) + '" data-cms-lang="' + lang + '"' +
      ' placeholder="' + esc(fallback) + '">' + esc(value === null ? '' : value) + '</textarea>' +
      '<span class="cms-note">' + (edited ? esc(COPY.cmsEdited) : '') + '</span>' +
      '</label>';
  }

  function cmsTabBar() {
    var tabs = [
      ['texts', COPY.cmsTabTexts],
      ['services', COPY.cmsTabServices],
      ['articles', COPY.cmsTabArticles],
      ['images', COPY.cmsTabImages],
      ['sections', COPY.cmsTabSections]
    ];
    var out = '<div class="cms-tabs" role="tablist">';
    for (var i = 0; i < tabs.length; i++) {
      out += '<button class="cms-tab' + (state.cmsTab === tabs[i][0] ? ' is-active' : '') + '" type="button"' +
        ' role="tab" aria-selected="' + (state.cmsTab === tabs[i][0] ? 'true' : 'false') + '"' +
        ' data-cms-tab="' + tabs[i][0] + '">' + esc(tabs[i][1]) + '</button>';
    }
    return out + '</div>';
  }

  function contentHtml() {
    var intro = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.cmsIntroTitle) + '</h3></div>' +
      '<p class="hint">' + esc(COPY.cmsIntro) + '</p></section>';
    var body;
    if (state.cmsTab === 'services') body = servicesHtml();
    else if (state.cmsTab === 'articles') body = articlesHtml();
    else if (state.cmsTab === 'images') body = imagesHtml();
    else if (state.cmsTab === 'sections') body = sectionsHtml();
    else body = textsHtml();
    return '<div class="cms">' + intro + cmsTabBar() + body + '</div>';
  }

  function textsHtml() {
    var groups = cmsGroups();
    if (!groups.length) {
      return '<section class="panel"><p class="hint">' + esc(COPY.cmsNoMap) + '</p></section>';
    }
    var out = '';
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      var page = group.keys.length ? group.keys[0].page : 'index.html';
      out += '<section class="panel" data-cms-group="' + esc(group.id) + '">' +
        '<div class="panel-head"><h3>' + esc(isAr ? group.labelAr : group.label) + '</h3>' +
        '<a class="btn btn-ghost btn-sm" href="' + (isAr ? '/mubarmeg/ar/' : '/mubarmeg/') + esc(page) +
        '" target="_blank" rel="noopener">' + esc(COPY.cmsOpenPage) + '</a></div>';
      for (var i = 0; i < group.keys.length; i++) {
        var entry = group.keys[i];
        out += '<div class="cms-row">' +
          '<div class="cms-head"><b>' + esc(isAr ? entry.labelAr : entry.label) + '</b><code dir="ltr">' + esc(entry.k) + '</code></div>' +
          '<div class="cms-fields">' + cmsField(entry, 'en') + cmsField(entry, 'ar') + '</div>' +
          '</div>';
      }
      out += '<div class="cms-actions"><button class="btn btn-primary btn-sm" type="button" data-cms-save="' +
        esc(group.id) + '">' + esc(COPY.cmsSave) + '</button></div></section>';
    }
    return out;
  }

  function fieldInput(scope, id, field, lang, value, rows) {
    var dir = lang === 'ar' ? ' dir="rtl"' : '';
    if (rows > 1) {
      return '<textarea class="input" rows="' + rows + '"' + dir + ' data-' + scope + '-id="' + esc(id) + '" data-' + scope + '-field="' +
        field + '" data-' + scope + '-lang="' + lang + '">' + esc(value == null ? '' : value) + '</textarea>';
    }
    return '<input class="input" type="text"' + dir + ' data-' + scope + '-id="' + esc(id) + '" data-' + scope + '-field="' +
      field + '" data-' + scope + '-lang="' + lang + '" value="' + esc(value == null ? '' : value) + '">';
  }

  function servicesHtml() {
    var rows = state.svc || [];
    var out = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.cmsServicesTitle) + '</h3>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-svc-add>' + esc(COPY.cmsAdd) + '</button></div>' +
      '<p class="hint">' + esc(COPY.cmsServicesHint) + '</p>';
    if (!rows.length) out += '<p class="hint">' + esc(COPY.cmsServicesEmpty) + '</p>';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      out += '<div class="cms-item">' +
        '<div class="cms-item-head"><b>' + esc((isAr ? row.name_ar : row.name_en) || COPY.cmsNewItem) + '</b>' +
        '<span class="cms-item-tools">' +
        '<label class="switch"><input type="checkbox" data-svc-id="' + esc(row._id) + '" data-svc-field="visible"' + (row.visible === false ? '' : ' checked') + '><span>' + esc(COPY.cmsVisible) + '</span></label>' +
        '<button class="btn btn-icon btn-sm" type="button" data-svc-move="up" data-svc-id="' + esc(row._id) + '" aria-label="' + esc(COPY.cmsUp) + '">↑</button>' +
        '<button class="btn btn-icon btn-sm" type="button" data-svc-move="down" data-svc-id="' + esc(row._id) + '" aria-label="' + esc(COPY.cmsDown) + '">↓</button>' +
        '<button class="btn btn-icon btn-sm" type="button" data-svc-del="' + esc(row._id) + '" aria-label="' + esc(COPY.cmsRemove) + '">✕</button>' +
        '</span></div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsNameEn) + '</span>' + fieldInput('svc', row._id, 'name_en', 'en', row.name_en, 1) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsNameAr) + '</span>' + fieldInput('svc', row._id, 'name_ar', 'ar', row.name_ar, 1) + '</label>' +
        '</div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsDescEn) + '</span>' + fieldInput('svc', row._id, 'desc_en', 'en', row.desc_en, 2) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsDescAr) + '</span>' + fieldInput('svc', row._id, 'desc_ar', 'ar', row.desc_ar, 2) + '</label>' +
        '</div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsPriceEn) + '</span>' + fieldInput('svc', row._id, 'price_en', 'en', row.price_en, 1) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsPriceAr) + '</span>' + fieldInput('svc', row._id, 'price_ar', 'ar', row.price_ar, 1) + '</label>' +
        '</div></div>';
    }
    out += '<div class="cms-actions"><button class="btn btn-primary btn-sm" type="button" data-svc-save>' + esc(COPY.cmsSave) + '</button></div></section>';
    return out;
  }

  function articlesHtml() {
    var rows = state.arts || [];
    var out = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.cmsArticlesTitle) + '</h3>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-art-add>' + esc(COPY.cmsAdd) + '</button></div>' +
      '<p class="hint">' + esc(COPY.cmsArticlesHint) + '</p>';
    if (!rows.length) out += '<p class="hint">' + esc(COPY.cmsArticlesEmpty) + '</p>';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      out += '<div class="cms-item">' +
        '<div class="cms-item-head"><b>' + esc((isAr ? row.title_ar : row.title_en) || COPY.cmsNewItem) + '</b>' +
        '<span class="cms-item-tools">' +
        '<label class="switch"><input type="checkbox" data-art-id="' + esc(row._id) + '" data-art-field="published"' + (row.published ? ' checked' : '') + '><span>' + esc(COPY.cmsPublished) + '</span></label>' +
        '<button class="btn btn-icon btn-sm" type="button" data-art-del="' + esc(row._id) + '" aria-label="' + esc(COPY.cmsRemove) + '">✕</button>' +
        '</span></div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsTitleEn) + '</span>' + fieldInput('art', row._id, 'title_en', 'en', row.title_en, 1) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsTitleAr) + '</span>' + fieldInput('art', row._id, 'title_ar', 'ar', row.title_ar, 1) + '</label>' +
        '</div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsBodyEn) + '</span>' + fieldInput('art', row._id, 'body_en', 'en', row.body_en, 4) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsBodyAr) + '</span>' + fieldInput('art', row._id, 'body_ar', 'ar', row.body_ar, 4) + '</label>' +
        '</div>' +
        '<div class="cms-fields">' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsDate) + '</span>' + fieldInput('art', row._id, 'published_on', 'en', row.published_on, 1) + '</label>' +
        '<label class="cms-field"><span class="cms-lang">' + esc(COPY.cmsUrl) + '</span>' + fieldInput('art', row._id, 'url', 'en', row.url, 1) + '</label>' +
        '</div></div>';
    }
    out += '<div class="cms-actions"><button class="btn btn-primary btn-sm" type="button" data-art-save>' + esc(COPY.cmsSave) + '</button></div></section>';
    return out;
  }

  function imagesHtml() {
    var rows = state.imgs || [];
    var out = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.cmsImagesTitle) + '</h3></div>' +
      '<p class="hint">' + esc(COPY.cmsImagesHint) + '</p>';
    for (var i = 0; i < CMS_IMAGES.length; i++) {
      var item = CMS_IMAGES[i];
      var row = null;
      for (var j = 0; j < rows.length; j++) if (rows[j].key === item.k) row = rows[j];
      var url = row ? row.url : '';
      out += '<div class="cms-item"><div class="cms-item-head"><b>' + esc(isAr ? item.ar : item.en) + '</b>' +
        '<code dir="ltr">' + esc(item.k) + '</code></div>' +
        '<div class="cms-image-row">' +
        '<img class="cms-thumb" src="' + esc(url || '/mubarmeg/assets/logo-mark.png') + '" alt="">' +
        '<input class="input" type="url" dir="ltr" placeholder="https://" data-img-key="' + esc(item.k) + '" value="' + esc(url) + '">' +
        '<input class="cms-file" type="file" accept="image/*" data-img-upload="' + esc(item.k) + '">' +
        '</div></div>';
    }
    out += '<div class="cms-actions"><button class="btn btn-primary btn-sm" type="button" data-img-save>' + esc(COPY.cmsSave) + '</button></div></section>';
    return out;
  }

  function sectionsHtml() {
    var map = state.secs || {};
    var out = '<section class="panel"><div class="panel-head"><h3>' + esc(COPY.cmsSectionsTitle) + '</h3></div>' +
      '<p class="hint">' + esc(COPY.cmsSectionsHint) + '</p>';
    for (var i = 0; i < CMS_SECTIONS.length; i++) {
      var item = CMS_SECTIONS[i];
      var visible = map[item.k] !== false;
      out += '<div class="cms-row cms-row-tight"><label class="switch">' +
        '<input type="checkbox" data-sec-key="' + esc(item.k) + '"' + (visible ? ' checked' : '') + '>' +
        '<span>' + esc(isAr ? item.ar : item.en) + '</span></label></div>';
    }
    return out + '</section>';
  }

  function cmsLoad(kind) {
    if (!sb) return;
    if (kind === 'services' && !state.svcLoaded) {
      sb.from('site_services').select('*').order('sort').then(function (res) {
        state.svc = pick(res).map(function (row) { row._id = row.id; return row; });
        state.svcLoaded = true;
        render();
      }, function () { toast(COPY.cmsFail, false); });
    } else if (kind === 'articles' && !state.artsLoaded) {
      sb.from('site_articles').select('*').order('sort').then(function (res) {
        state.arts = pick(res).map(function (row) { row._id = row.id; return row; });
        state.artsLoaded = true;
        render();
      }, function () { toast(COPY.cmsFail, false); });
    } else if (kind === 'images' && !state.imgsLoaded) {
      sb.from('site_images').select('*').then(function (res) {
        state.imgs = pick(res);
        state.imgsLoaded = true;
        render();
      }, function () { toast(COPY.cmsFail, false); });
    } else if (kind === 'sections' && !state.secsLoaded) {
      sb.from('site_sections').select('*').then(function (res) {
        var map = {};
        pick(res).forEach(function (row) { map[row.key] = row.visible !== false; });
        state.secs = map;
        state.secsLoaded = true;
        render();
      }, function () { toast(COPY.cmsFail, false); });
    }
  }

  function saveServices() {
    var rows = state.svc || [];
    var jobs = [];
    var keep = [];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row._deleted) continue;
      var payload = {
        sort: i,
        visible: row.visible !== false,
        name_en: row.name_en || '', name_ar: row.name_ar || '',
        desc_en: row.desc_en || '', desc_ar: row.desc_ar || '',
        price_en: row.price_en || '', price_ar: row.price_ar || ''
      };
      if (row.id) { payload.id = row.id; keep.push(row.id); }
      jobs.push(payload);
    }
    var chain = Promise.resolve();
    var gone = (state.svcGone || []);
    if (gone.length) chain = chain.then(function () { return sb.from('site_services').delete().in('id', gone); });
    chain.then(function () {
      if (!jobs.length) return { data: [] };
      return sb.from('site_services').upsert(jobs, { onConflict: 'id' }).select('*');
    }).then(function (res) {
      if (res && res.error) { toast(COPY.cmsFail, false); return; }
      state.svcGone = [];
      state.svc = pick(res).map(function (row) { row._id = row.id; return row; });
      toast(COPY.cmsSaved, true);
      render();
    }, function () { toast(COPY.cmsFail, false); });
  }

  function saveArticles() {
    var rows = state.arts || [];
    var jobs = [];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row._deleted) continue;
      var payload = {
        sort: i,
        published: row.published === true,
        published_on: row.published_on || null,
        title_en: row.title_en || '', title_ar: row.title_ar || '',
        body_en: row.body_en || '', body_ar: row.body_ar || '',
        url: row.url || ''
      };
      if (row.id) payload.id = row.id;
      jobs.push(payload);
    }
    var gone = (state.artsGone || []);
    var chain = Promise.resolve();
    if (gone.length) chain = chain.then(function () { return sb.from('site_articles').delete().in('id', gone); });
    chain.then(function () {
      if (!jobs.length) return { data: [] };
      return sb.from('site_articles').upsert(jobs, { onConflict: 'id' }).select('*');
    }).then(function (res) {
      if (res && res.error) { toast(COPY.cmsFail, false); return; }
      state.artsGone = [];
      state.arts = pick(res).map(function (row) { row._id = row.id; return row; });
      toast(COPY.cmsSaved, true);
      render();
    }, function () { toast(COPY.cmsFail, false); });
  }

  function saveImages() {
    var rows = [];
    for (var i = 0; i < CMS_IMAGES.length; i++) {
      var key = CMS_IMAGES[i].k;
      var row = null;
      for (var j = 0; j < (state.imgs || []).length; j++) if (state.imgs[j].key === key) row = state.imgs[j];
      var url = row && row.url ? row.url : '';
      if (url) rows.push({ key: key, url: url, alt_en: row.alt_en || '', alt_ar: row.alt_ar || '' });
    }
    var chain = Promise.resolve();
    var keys = CMS_IMAGES.map(function (item) { return item.k; });
    chain = chain.then(function () {
      var empty = keys.filter(function (key) {
        var found = rows.some(function (row) { return row.key === key; });
        return !found;
      });
      if (!empty.length) return { data: [] };
      return sb.from('site_images').delete().in('key', empty);
    });
    chain.then(function () {
      if (!rows.length) return { data: [] };
      return sb.from('site_images').upsert(rows, { onConflict: 'key' }).select('*');
    }).then(function (res) {
      if (res && res.error) { toast(COPY.cmsFail, false); return; }
      state.imgs = rows;
      toast(COPY.cmsSaved, true);
      render();
    }, function () { toast(COPY.cmsFail, false); });
  }

  function uploadImage(key, file) {
    if (!sb || !file) return;
    var ext = (file.name.split('.').pop() || 'png').toLowerCase();
    var path = key + '-' + Date.now() + '.' + ext;
    toast(COPY.cmsUploading, true);
    sb.storage.from('site').upload(path, file, { upsert: true }).then(function (res) {
      if (res && res.error) { toast(COPY.cmsUploadFail, false); return; }
      var pub = sb.storage.from('site').getPublicUrl(path);
      var url = pub && pub.data ? pub.data.publicUrl : '';
      var rows = state.imgs || [];
      var found = false;
      for (var i = 0; i < rows.length; i++) if (rows[i].key === key) { rows[i].url = url; found = true; }
      if (!found) rows.push({ key: key, url: url, alt_en: '', alt_ar: '' });
      state.imgs = rows;
      toast(COPY.cmsUploaded, true);
      render();
    }, function () { toast(COPY.cmsUploadFail, false); });
  }

  function saveSection(key, visible) {
    if (!sb) return;
    sb.from('site_sections').upsert([{ key: key, visible: visible }], { onConflict: 'key' }).then(function (res) {
      if (res && res.error) { toast(COPY.cmsFail, false); return; }
      state.secs[key] = visible;
      toast(COPY.cmsSaved, true);
    }, function () { toast(COPY.cmsFail, false); });
  }

  /* Empty or back-to-the-original fields delete their row, so the page falls
     back to the text in the HTML. Everything else is written as it is typed. */
  function saveCms(id) {
    var group = cmsGroup(id);
    if (!group || !sb) return;
    var upserts = [];
    var deletes = [];
    for (var i = 0; i < group.keys.length; i++) {
      var entry = group.keys[i];
      var bag = state.cms[entry.k];
      if (!bag) continue;
      for (var j = 0; j < 2; j++) {
        var lang = j === 0 ? 'en' : 'ar';
        if (typeof bag[lang] !== 'string') continue;
        var value = bag[lang];
        var fallback = lang === 'ar' ? entry.ar : entry.en;
        if (value.trim() === '' || value === fallback) deletes.push(entry.k + '.' + lang);
        else upserts.push({ key: entry.k + '.' + lang, value: value });
      }
    }
    if (!upserts.length && !deletes.length) { toast(COPY.cmsSaved, true); return; }
    var chain = Promise.resolve();
    if (deletes.length) {
      chain = chain.then(function () { return sb.from('site_content').delete().in('key', deletes); });
    }
    if (upserts.length) {
      chain = chain.then(function () { return sb.from('site_content').upsert(upserts, { onConflict: 'key' }); });
    }
    chain.then(function (res) {
      if (res && res.error) { toast(COPY.cmsFail, false); return; }
      toast(COPY.cmsSaved, true);
      return sb.from('site_content').select('key,value').then(function (read) {
        state.cms = cmsBag(pick(read));
        render();
      });
    }, function () { toast(COPY.cmsFail, false); });
  }


  function cmsRowById(list, id) {
    for (var i = 0; i < list.length; i++) if (String(list[i]._id) === String(id)) return list[i];
    return null;
  }

  function setSvcField(t) {
    var row = cmsRowById(state.svc || [], t.getAttribute('data-svc-id'));
    if (!row) return;
    var field = t.getAttribute('data-svc-field');
    row[field] = t.type === 'checkbox' ? t.checked : t.value;
  }

  function setArtField(t) {
    var row = cmsRowById(state.arts || [], t.getAttribute('data-art-id'));
    if (!row) return;
    var field = t.getAttribute('data-art-field');
    row[field] = t.type === 'checkbox' ? t.checked : t.value;
  }

  function setImgUrl(t) {
    var key = t.getAttribute('data-img-key');
    var rows = state.imgs || [];
    var row = null;
    for (var i = 0; i < rows.length; i++) if (rows[i].key === key) row = rows[i];
    if (!row) { row = { key: key, url: '' }; rows.push(row); }
    row.url = t.value;
    state.imgs = rows;
  }

  function removeSvc(id) {
    var rows = state.svc || [];
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i]._id) !== String(id)) continue;
      if (rows[i].id) { state.svcGone = state.svcGone || []; state.svcGone.push(rows[i].id); }
      rows.splice(i, 1);
      break;
    }
    render();
  }

  function moveSvc(id, dir) {
    var rows = state.svc || [];
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i]._id) !== String(id)) continue;
      var to = dir === 'up' ? i - 1 : i + 1;
      if (to < 0 || to >= rows.length) return;
      var moved = rows.splice(i, 1)[0];
      rows.splice(to, 0, moved);
      break;
    }
    render();
  }

  function removeArt(id) {
    var rows = state.arts || [];
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i]._id) !== String(id)) continue;
      if (rows[i].id) { state.artsGone = state.artsGone || []; state.artsGone.push(rows[i].id); }
      rows.splice(i, 1);
      break;
    }
    render();
  }

  /* ---------- message drawer ---------- */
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
      '<button class="btn btn-ghost btn-sm" type="button" data-make-request="' + esc(row.id) + '">' + icon('file') + esc(COPY.newRequest) + '</button>' +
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
    state.record = null;
    state.stages = null;
    state.openId = null;
    state.recordId = null;
    if (scrim) scrim.classList.remove('is-on');
    if (!silent) {
      if (/^#\/inbox\/.+/.test(location.hash)) go('inbox');
      else if (/^#\/(customers|requests|projects)\/.+/.test(location.hash)) go(currentRouteName());
    }
  }

  function currentRouteName() {
    var hash = String(location.hash || '').replace(/^#\/?/, '');
    return hash.split('/').filter(Boolean)[0] || 'dashboard';
  }

  /* ---------- record forms ---------- */
  function customerOptions(current) {
    var opts = '<option value="">' + esc(COPY.pickCustomer) + '</option>';
    state.customers.slice().sort(function (a, b) { return String(a.name || '').localeCompare(String(b.name || '')); })
      .forEach(function (c) {
        opts += '<option value="' + esc(c.id) + '"' + (String(current) === String(c.id) ? ' selected' : '') + '>' + esc(c.name || c.email || c.phone || '—') + '</option>';
      });
    return opts;
  }

  var ENT = {
    customers: {
      table: 'customers',
      name: function (r) { return r.name || COPY.newCustomer; },
      required: 'name',
      fields: [
        { name: 'name', label: COPY.fName, type: 'text', required: true },
        { name: 'company', label: COPY.fCompany, type: 'text' },
        { name: 'email', label: COPY.fEmail, type: 'email', dir: 'ltr' },
        { name: 'phone', label: COPY.fPhone, type: 'tel', dir: 'ltr' },
        { name: 'business_type', label: COPY.fBusinessType, type: 'select', options: BIZTYPES, labeler: bizLabel, blank: true },
        { name: 'service', label: COPY.fService, type: 'select', options: SERVICES, labeler: svcLabel, blank: true },
        { name: 'contact_date', label: COPY.fContactDate, type: 'date' },
        { name: 'status', label: COPY.fStatus, type: 'select', options: CSTATUS_ORDER, labeler: function (k) { return labelOf(CSTATUS, k); } },
        { name: 'notes', label: COPY.fNotes, type: 'textarea', wide: true }
      ]
    },
    requests: {
      table: 'service_requests',
      name: function (r) { return r.title || COPY.newRequest; },
      required: 'title',
      fields: [
        { name: 'title', label: COPY.fTitle, type: 'text', required: true, wide: true },
        { name: 'customer_id', label: COPY.fCustomer, type: 'customers' },
        { name: 'service_type', label: COPY.fServiceType, type: 'select', options: SERVICES, labeler: svcLabel },
        { name: 'budget', label: COPY.fBudget, type: 'number' },
        { name: 'currency', label: COPY.fCurrency, type: 'select', options: CURRENCIES, labeler: function (c) { return COPY['cur_' + c] || c; } },
        { name: 'delivery_date', label: COPY.fDeliveryDate, type: 'date' },
        { name: 'status', label: COPY.fStatus, type: 'select', options: RSTATUS_ORDER, labeler: function (k) { return labelOf(RSTATUS, k); } },
        { name: 'details', label: COPY.fDetails, type: 'textarea', wide: true },
        { name: 'notes', label: COPY.fNotes, type: 'textarea', wide: true }
      ]
    },
    projects: {
      table: 'projects',
      name: function (r) { return r.name || COPY.newProject; },
      required: 'name',
      fields: [
        { name: 'name', label: COPY.fProjectName, type: 'text', required: true, wide: true },
        { name: 'customer_id', label: COPY.fCustomer, type: 'customers' },
        { name: 'service_type', label: COPY.fServiceType, type: 'select', options: SERVICES, labeler: svcLabel },
        { name: 'budget', label: COPY.fBudget, type: 'number' },
        { name: 'currency', label: COPY.fCurrency, type: 'select', options: CURRENCIES, labeler: function (c) { return COPY['cur_' + c] || c; } },
        { name: 'start_date', label: COPY.fStartDate, type: 'date' },
        { name: 'delivery_date', label: COPY.fDeliveryDate, type: 'date' },
        { name: 'notes', label: COPY.fNotes, type: 'textarea', wide: true }
      ]
    }
  };

  function fieldHtml(f, rec) {
    var value = rec && rec[f.name] != null ? rec[f.name] : '';
    var id = 'f-' + f.name;
    var cls = 'field' + (f.wide ? ' field-wide' : '');
    var input;
    if (f.type === 'select' || f.type === 'customers') {
      var opts;
      if (f.type === 'customers') opts = customerOptions(value);
      else {
        opts = f.blank ? '<option value="">—</option>' : '';
        f.options.forEach(function (o) {
          opts += '<option value="' + esc(o) + '"' + (String(value) === String(o) ? ' selected' : '') + '>' + esc(f.labeler ? f.labeler(o) : o) + '</option>';
        });
      }
      input = '<select class="select" id="' + id + '" name="' + f.name + '">' + opts + '</select>';
    } else if (f.type === 'textarea') {
      input = '<textarea class="input" id="' + id + '" name="' + f.name + '" rows="3">' + esc(value) + '</textarea>';
    } else {
      var step = f.type === 'number' ? ' step="0.01" min="0"' : '';
      input = '<input class="input" id="' + id + '" name="' + f.name + '" type="' + f.type + '" value="' + esc(value) + '"' +
        (f.dir ? ' dir="' + f.dir + '"' : '') + (f.required ? ' required' : '') + step + '>';
    }
    return '<div class="' + cls + '"><label for="' + id + '">' + esc(f.label) + '</label>' + input + '</div>';
  }

  function recordForm(entity, rec, mode) {
    var conf = ENT[entity];
    return '<form class="rec-form" data-record-form data-entity="' + entity + '" data-id="' + esc(mode === 'new' ? '' : (rec && rec.id) || '') + '">' +
      '<div class="field-grid">' + conf.fields.map(function (f) { return fieldHtml(f, rec); }).join('') + '</div>' +
      '<div class="rec-actions"><button class="btn btn-primary btn-sm" type="submit">' +
      esc(mode === 'new' ? COPY.create : COPY.saveChanges) + '</button></div></form>';
  }

  function linkedList(items, hrefFor, labelFor, emptyText) {
    if (!items.length) return '<p class="card-note">' + esc(emptyText) + '</p>';
    return '<ul class="link-list">' + items.map(function (it) {
      return '<li><a href="' + hrefFor(it) + '">' + esc(labelFor(it)) + '</a></li>';
    }).join('') + '</ul>';
  }

  function openRecord(entity, id) {
    var conf = ENT[entity];
    if (!conf) return;
    var isNew = id === 'new';
    var rec = isNew ? (state.prefill || {}) : (entity === 'customers' ? findCustomer(id) : entity === 'requests' ? findRequest(id) : findProject(id));
    if (!isNew && !rec) { closeDrawer(true); return; }
    state.record = { entity: entity, id: isNew ? 'new' : id, row: rec || {}, mode: isNew ? 'new' : 'edit' };
    if (entity === 'projects' && !isNew) loadStages(id);
    renderRecord();
  }

  function loadStages(projectId) {
    state.stages = null;
    sb.from('project_stages').select('id,created_at,status,note').eq('project_id', projectId).order('created_at', { ascending: true }).then(function (res) {
      state.stages = pick(res);
      if (state.record && state.record.entity === 'projects') renderRecord();
    }, function () { state.stages = []; });
  }

  function renderRecord() {
    if (!drawer || !state.record) return;
    var r = state.record;
    var rec = r.row || {};
    var conf = ENT[r.entity];
    var body = '';

    if (r.entity === 'customers' && r.mode === 'edit') {
      var reqs = requestsOf(rec.id);
      var projs = projectsOf(rec.id);
      var msgs = state.rows.filter(function (m) {
        return (rec.email && m.email && m.email.toLowerCase() === String(rec.email).toLowerCase()) ||
          (rec.phone && m.phone && String(m.phone).replace(/\D/g, '') === String(rec.phone).replace(/\D/g, ''));
      });
      body += '<div class="rec-stats">' +
        '<span><strong>' + reqs.length + '</strong>' + esc(COPY.openRequests) + '</span>' +
        '<span><strong>' + projs.length + '</strong>' + esc(COPY.openProjects) + '</span>' +
        '<span><strong>' + msgs.length + '</strong>' + esc(COPY.openMessages) + '</span></div>';
      body += '<div><span class="section-label">' + esc(COPY.openRequests) + '</span>' +
        linkedList(reqs, function (x) { return '#/requests/' + x.id; }, function (x) { return x.title || '—'; }, COPY.noRequestsYet) + '</div>';
      body += '<div><span class="section-label">' + esc(COPY.openProjects) + '</span>' +
        linkedList(projs, function (x) { return '#/projects/' + x.id; }, function (x) { return x.name || '—'; }, COPY.noProjectsYet) + '</div>';
      if (msgs.length) {
        body += '<div><span class="section-label">' + esc(COPY.openMessages) + '</span>' +
          linkedList(msgs, function (x) { return '#/inbox/' + x.id; }, function (x) { return when(x.created_at) + ' — ' + String(x.message || '').slice(0, 60); }, '') + '</div>';
      }
    }

    if (r.entity === 'requests' && r.mode === 'edit') {
      body += '<div class="rec-stats">' +
        '<span><strong>' + esc(svcLabel(rec.service_type)) + '</strong>' + esc(COPY.fServiceType) + '</span>' +
        '<span><strong>' + esc(rec.budget == null ? '—' : money(rec.budget, rec.currency)) + '</strong>' + esc(COPY.fBudget) + '</span>' +
        '<span><strong>' + esc(rec.delivery_date ? day(rec.delivery_date) : '—') + '</strong>' + esc(COPY.fDeliveryDate) + '</span></div>';
      if (rec.customer_id) {
        body += '<div><span class="section-label">' + esc(COPY.linkedCustomer) + '</span><p><a class="link" href="#/customers/' + esc(rec.customer_id) + '">' + esc(customerName(rec.customer_id)) + '</a></p></div>';
      }
      if (rec.message_id) {
        body += '<div><span class="section-label">' + esc(COPY.fromMessage) + '</span><p><a class="link" href="#/inbox/' + esc(rec.message_id) + '">' + esc(COPY.openIt) + '</a></p></div>';
      }
      body += '<div><button class="btn btn-ghost btn-sm" type="button" data-make-project="' + esc(rec.id) + '">' + icon('briefcase') + esc(COPY.makeProject) + '</button></div>';
    }

    if (r.entity === 'projects' && r.mode === 'edit') {
      var stages = state.stages;
      var stageHtml = stages === null ? '<div class="skel"><span style="height:44px"></span></div>'
        : stages.length ? '<ul class="timeline">' + stages.map(function (s) {
            return '<li><span class="dot"></span><span>' + esc(labelOf(RSTATUS, s.status)) + (s.note ? ' · ' + esc(s.note) : '') + '<time>' + esc(when(s.created_at)) + '</time></span></li>';
          }).join('') + '</ul>' : '<p class="card-note">' + esc(COPY.noStages) + '</p>';
      body += '<div class="rec-stats">' +
        '<span><strong>' + esc(svcLabel(rec.service_type)) + '</strong>' + esc(COPY.fServiceType) + '</span>' +
        '<span><strong>' + esc(rec.budget == null ? '—' : money(rec.budget, rec.currency)) + '</strong>' + esc(COPY.fBudget) + '</span>' +
        '<span><strong>' + esc(rec.delivery_date ? day(rec.delivery_date) : '—') + '</strong>' + esc(COPY.fDeliveryDate) + '</span></div>';
      if (rec.customer_id) {
        body += '<div><span class="section-label">' + esc(COPY.linkedCustomer) + '</span><p><a class="link" href="#/customers/' + esc(rec.customer_id) + '">' + esc(customerName(rec.customer_id)) + '</a></p></div>';
      }
      if (rec.request_id) {
        body += '<div><span class="section-label">' + esc(COPY.projectFrom) + '</span><p><a class="link" href="#/requests/' + esc(rec.request_id) + '">' + esc(COPY.openIt) + '</a></p></div>';
      }
      body += '<div><span class="section-label">' + esc(COPY.stages) + '</span>' + stageHtml +
        '<form class="stage-form" data-stage-form>' +
        '<select class="select" name="status">' + RSTATUS_ORDER.map(function (k) {
          return '<option value="' + k + '"' + ((rec.status || 'new') === k ? ' selected' : '') + '>' + esc(RSTATUS[k].label) + '</option>';
        }).join('') + '</select>' +
        '<input class="input" type="text" name="note" placeholder="' + esc(COPY.stageNote) + '">' +
        '<button class="btn btn-ghost btn-sm" type="submit">' + esc(COPY.addStage) + '</button></form></div>';
    }

    drawer.innerHTML =
      '<div class="drawer-head"><div><h3>' + esc(conf.name(rec)) + '</h3>' +
      '<div class="status-row" style="margin-block-start:.4rem">' +
      (r.entity === 'customers' ? cStatusPill(rec) : r.mode === 'edit' ? rStatusPill(rec) : '') + '</div></div>' +
      '<button class="btn btn-icon drawer-close" type="button" data-close aria-label="' + esc(COPY.close) + '">' + icon('close') + '</button></div>' +
      '<div class="drawer-body">' + body + recordForm(r.entity, rec, r.mode) + '</div>';
    drawer.hidden = false;
    if (scrim) scrim.classList.add('is-on');
  }

  function saveRecord(form) {
    var entity = form.getAttribute('data-entity');
    var id = form.getAttribute('data-id');
    var conf = ENT[entity];
    var data = {};
    conf.fields.forEach(function (f) {
      var el = form.querySelector('[name="' + f.name + '"]');
      if (!el) return;
      var v = el.value;
      if (v === '') v = null;
      if (f.type === 'number' && v !== null) v = Number(v);
      data[f.name] = v;
    });
    if (conf.required && !data[conf.required]) { toast(COPY.required, false); return; }
    if (entity === 'projects' && !id && state.pendingRequestId) data.request_id = state.pendingRequestId;
    var btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; }
    var q;
    if (id) q = sb.from(conf.table).update(data).eq('id', id).select();
    else q = sb.from(conf.table).insert([data]).select();
    q.then(function (res) {
      if (btn) btn.disabled = false;
      if (!res || res.error) { toast(COPY.saveFail, false); return; }
      var row = res.data && res.data[0];
      toast(id ? COPY.updated : COPY.created, true);
      state.record = null;
      state.prefill = null;
      load().then(function () {
        if (row) go(entity + '/' + row.id);
        else if (!id) go(entity);
      });
    }, function () { if (btn) btn.disabled = false; toast(COPY.saveFail, false); });
  }

  function saveStage(form) {
    var rec = state.record && state.record.row;
    if (!rec || !rec.id) return;
    var status = form.querySelector('[name="status"]').value;
    var note = form.querySelector('[name="note"]').value.trim();
    sb.from('project_stages').insert([{ project_id: rec.id, status: status, note: note || null }]).then(function (res) {
      if (!res || res.error) { toast(COPY.saveFail, false); return; }
      sb.from('projects').update({ status: status }).eq('id', rec.id).then(function (r2) {
        if (!r2 || r2.error) { toast(COPY.saveFail, false); return; }
        toast(COPY.stageSaved, true);
        state.record = null;
        load().then(function () { go('projects/' + rec.id); });
      }, function () { toast(COPY.saveFail, false); });
    }, function () { toast(COPY.saveFail, false); });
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
    view.addEventListener('click', function (event) {
      var t = event.target;
      if (t.closest('[data-reload]')) { load(); return; }
      var tab = t.closest('[data-tab]');
      if (tab) { state.tab = tab.getAttribute('data-tab'); render(); return; }
      var preset = t.closest('[data-preset]');
      if (preset) {
        state.range.preset = preset.getAttribute('data-preset');
        state.range.from = '';
        state.range.to = '';
        render();
        return;
      }
      if (t.closest('[data-apply-range]')) {
        var f = view.querySelector('[data-range-from]');
        var to = view.querySelector('[data-range-to]');
        state.range.from = f ? f.value : '';
        state.range.to = to ? to.value : '';
        state.range.preset = 'custom';
        render();
        return;
      }
      var csv = t.closest('[data-csv]');
      if (csv) { exportCsv(csv.getAttribute('data-csv')); return; }
      var newBtn = t.closest('[data-new]');
      if (newBtn) {
        state.prefill = null;
        go(newBtn.getAttribute('data-new') + '/new');
        return;
      }
      var rec = t.closest('[data-rec]');
      if (rec) {
        var bits = rec.getAttribute('data-rec').split(':');
        go(bits[0] + '/' + bits[1]);
        return;
      }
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
      var theme = t.closest('[data-set-theme]');
      if (theme) { applyTheme(theme.getAttribute('data-set-theme')); render(); return; }
      if (t.closest('[data-save-name]')) { saveName(); return; }
      if (t.closest('[data-save-email]')) { saveEmail(); return; }
      if (t.closest('[data-save-pass]')) { savePassword(); return; }
      var cmsTab = t.closest('[data-cms-tab]');
      if (cmsTab) { state.cmsTab = cmsTab.getAttribute('data-cms-tab'); render(); cmsLoad(state.cmsTab); return; }
      if (t.closest('[data-svc-add]')) { state.svc = state.svc || []; state.svc.push({ _id: 'new-' + Date.now(), visible: true }); render(); return; }
      var svcDel = t.closest('[data-svc-del]');
      if (svcDel) { removeSvc(svcDel.getAttribute('data-svc-del')); return; }
      var svcMove = t.closest('[data-svc-move]');
      if (svcMove) { moveSvc(svcMove.getAttribute('data-svc-id'), svcMove.getAttribute('data-svc-move')); return; }
      if (t.closest('[data-svc-save]')) { saveServices(); return; }
      if (t.closest('[data-art-add]')) { state.arts = state.arts || []; state.arts.push({ _id: 'new-' + Date.now(), published: false }); render(); return; }
      var artDel = t.closest('[data-art-del]');
      if (artDel) { removeArt(artDel.getAttribute('data-art-del')); return; }
      if (t.closest('[data-art-save]')) { saveArticles(); return; }
      if (t.closest('[data-img-save]')) { saveImages(); return; }
      var cmsSave = t.closest('[data-cms-save]');
      if (cmsSave) { saveCms(cmsSave.getAttribute('data-cms-save')); return; }
      var open = t.closest('[data-open]');
      if (open) go('inbox/' + open.getAttribute('data-open'));
    });

    view.addEventListener('input', function (event) {
      var t = event.target;
      if (t.matches('[data-svc-id][data-svc-field]')) { setSvcField(t); return; }
      if (t.matches('[data-art-id][data-art-field]')) { setArtField(t); return; }
      if (t.matches('[data-img-key]')) { setImgUrl(t); return; }
      if (t.matches('[data-cms-key]')) {
        var ckey = t.getAttribute('data-cms-key');
        var clang = t.getAttribute('data-cms-lang');
        state.cms[ckey] = state.cms[ckey] || {};
        state.cms[ckey][clang] = t.value;
        var note = t.parentNode ? t.parentNode.querySelector('.cms-note') : null;
        if (note) note.textContent = t.value.trim() === '' ? '' : COPY.cmsEdited;
        return;
      }
      var map = { '[data-search]': 'search', '[data-csearch]': 'cSearch', '[data-rsearch]': 'rSearch', '[data-psearch]': 'pSearch' };
      for (var sel in map) {
        if (!t.matches(sel)) continue;
        state[map[sel]] = t.value;
        var pos = t.selectionStart;
        render();
        var again = view.querySelector(sel);
        if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
        return;
      }
    });

    view.addEventListener('change', function (event) {
      var t = event.target;
      if (t.matches('[data-date]')) { state.date = t.value; render(); return; }
      if (t.matches('[data-status-filter]')) { state.status = t.value; render(); return; }
      if (t.matches('[data-cstatus]')) { state.cStatus = t.value; render(); return; }
      if (t.matches('[data-rstatus]')) { state.rStatus = t.value; render(); return; }
      if (t.matches('[data-rservice]')) { state.rService = t.value; render(); return; }
      if (t.matches('[data-pstatus]')) { state.pStatus = t.value; render(); return; }
      if (t.matches('[data-bulk-status]')) {
        var val = t.value;
        if (!val) return;
        var ids = pickedIds();
        updateRows(ids, { status: val }, 'status', null, COPY.savedMsg);
        return;
      }
      if (t.matches('[data-svc-id][data-svc-field]')) { setSvcField(t); return; }
      if (t.matches('[data-art-id][data-art-field]')) { setArtField(t); return; }
      if (t.matches('[data-sec-key]')) { saveSection(t.getAttribute('data-sec-key'), t.checked); return; }
      if (t.matches('[data-img-upload]')) { uploadImage(t.getAttribute('data-img-upload'), t.files && t.files[0]); return; }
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
      if (del) { askDelete([del.getAttribute('data-ask-delete')], 'one'); return; }
      var mk = t.closest('[data-make-request]');
      if (mk) {
        var m = findRow(mk.getAttribute('data-make-request'));
        if (m) {
          var match = state.customers.filter(function (c) {
            return (m.email && c.email && String(c.email).toLowerCase() === String(m.email).toLowerCase()) ||
              (m.phone && c.phone && String(c.phone).replace(/\D/g, '') === String(m.phone).replace(/\D/g, ''));
          })[0];
          state.prefill = {
            title: (m.service ? m.service + ' — ' : '') + (m.name || ''),
            customer_id: match ? match.id : null,
            details: m.message || '',
            service_type: 'other',
            status: 'new',
            currency: 'EGP'
          };
          go('requests/new');
        }
        return;
      }
      var mp = t.closest('[data-make-project]');
      if (mp) {
        var req = findRequest(mp.getAttribute('data-make-project'));
        if (req) {
          state.prefill = {
            name: req.title || '',
            customer_id: req.customer_id,
            service_type: req.service_type,
            budget: req.budget,
            currency: req.currency,
            delivery_date: req.delivery_date,
            notes: req.details || ''
          };
          state.pendingRequestId = req.id;
          go('projects/new');
        }
        return;
      }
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
      var form = event.target;
      if (form.matches('[data-note-form]')) {
        event.preventDefault();
        var bodyEl = form.querySelector('[data-note-body]');
        addNote(state.detail.row.id, bodyEl ? bodyEl.value : '');
        return;
      }
      if (form.matches('[data-record-form]')) {
        event.preventDefault();
        saveRecord(form);
        return;
      }
      if (form.matches('[data-stage-form]')) {
        event.preventDefault();
        saveStage(form);
      }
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
    if (state.notifOpen) { closeNotif(); return; }
    if (drawer && !drawer.hidden) closeDrawer();
  });

  /* ---------- notifications + search wiring ---------- */
  var bellBtn = document.querySelector('[data-bell]');
  if (bellBtn) {
    bellBtn.addEventListener('click', function (event) {
      event.preventDefault();
      state.notifOpen = !state.notifOpen;
      renderNotif();
    });
  }
  if (notifPanel) {
    notifPanel.addEventListener('click', function (event) {
      if (event.target.closest('[data-notif-clear]')) { markAllRead(); return; }
      if (event.target.closest('[data-notif-go]')) { closeNotif(); }
    });
  }
  document.addEventListener('click', function (event) {
    if (!state.notifOpen) return;
    if (notifPanel && notifPanel.contains(event.target)) return;
    if (bellBtn && bellBtn.contains(event.target)) return;
    closeNotif();
  });
  if (searchBox) {
    searchBox.addEventListener('input', function () { runSearch(searchBox.value); });
    searchBox.addEventListener('focus', function () { if (state.results) renderSearch(); });
    searchBox.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { searchBox.value = ''; state.results = null; renderSearch(); searchBox.blur(); }
      if (event.key === 'Enter' && state.results && state.results.length) { location.hash = state.results[0].href; searchBox.value = ''; state.results = null; renderSearch(); }
    });
  }
  if (searchOut) {
    searchOut.addEventListener('click', function (event) {
      if (event.target.closest('[data-search-go]')) {
        if (searchBox) searchBox.value = '';
        state.results = null;
        renderSearch();
      }
    });
  }
  document.addEventListener('click', function (event) {
    if (!searchOut || searchOut.hidden) return;
    if (searchOut.contains(event.target)) return;
    if (searchBox && searchBox.contains(event.target)) return;
    searchOut.hidden = true;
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

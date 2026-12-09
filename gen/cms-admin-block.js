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


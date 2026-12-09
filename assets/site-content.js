/* Public site content loader.
   The admin writes what it edits into Supabase: the texts into site_content
   (one row per key and language), the service list into site_services, the
   articles into site_articles, replaced images into site_images and the
   section switches into site_sections. This script reads them once and applies
   them to the page it runs on.

   The HTML is the fallback everywhere: no rows, no Supabase config, a blocked
   request or an answer that is not a list leaves the page exactly as shipped.
   An English page only takes the .en values, an Arabic page the .ar ones. */
(function () {
  'use strict';
  var cfg = window.MUBARMEG_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey) return;

  var base = String(cfg.url).replace(/\/+$/, '') + '/rest/v1/';
  var headers = { apikey: cfg.anonKey, Authorization: 'Bearer ' + cfg.anonKey };
  var lang = String(document.documentElement.getAttribute('lang') || 'en').toLowerCase().slice(0, 2);
  if (lang !== 'ar') lang = 'en';
  var isAr = lang === 'ar';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function get(path) {
    if (!window.fetch) {
      return new Promise(function (resolve) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', base + path, true);
        xhr.setRequestHeader('apikey', cfg.anonKey);
        xhr.setRequestHeader('Authorization', 'Bearer ' + cfg.anonKey);
        xhr.onload = function () { try { resolve(JSON.parse(xhr.responseText)); } catch (e) { resolve(null); } };
        xhr.onerror = function () { resolve(null); };
        xhr.send();
      });
    }
    return window.fetch(base + path, { headers: headers, credentials: 'omit', cache: 'no-store' })
      .then(function (res) { return res && res.ok ? res.json() : null; })
      .catch(function () { return null; });
  }

  function applyText(rows) {
    if (!rows || rows.length === undefined) return;
    var values = {};
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i] || {};
      if (typeof row.key === 'string' && typeof row.value === 'string') values[row.key] = row.value;
    }
    var nodes = document.querySelectorAll('[data-cms]');
    for (var j = 0; j < nodes.length; j++) {
      var text = values[nodes[j].getAttribute('data-cms') + '.' + lang];
      if (typeof text === 'string' && text.replace(/\s+/g, '') !== '') nodes[j].textContent = text;
    }
  }

  function applySections(rows) {
    if (!rows || rows.length === undefined) return;
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i] || {};
      if (!row.key || row.visible !== false) continue;
      var hits = document.querySelectorAll('[data-cms-section="' + row.key + '"]');
      for (var j = 0; j < hits.length; j++) hits[j].hidden = true;
    }
  }

  function applyImages(rows) {
    if (!rows || rows.length === undefined) return;
    var byKey = {};
    for (var i = 0; i < rows.length; i++) if (rows[i] && rows[i].key) byKey[rows[i].key] = rows[i];
    var nodes = document.querySelectorAll('[data-cms-img]');
    for (var j = 0; j < nodes.length; j++) {
      var row = byKey[nodes[j].getAttribute('data-cms-img')];
      if (!row || !row.url) continue;
      nodes[j].setAttribute('src', row.url);
      var alt = isAr ? row.alt_ar : row.alt_en;
      if (alt) nodes[j].setAttribute('alt', alt);
    }
    var metas = document.querySelectorAll('meta[data-cms-img]');
    for (var k = 0; k < metas.length; k++) {
      var meta = byKey[metas[k].getAttribute('data-cms-img')];
      if (meta && meta.url) metas[k].setAttribute('content', meta.url);
    }
  }

  function applyServices(rows) {
    var list = document.querySelector('[data-cms-list="services"]');
    if (!list || !rows || rows.length === undefined || !rows.length) return;
    var shown = rows.filter(function (row) { return row.visible !== false; });
    if (!shown.length) { list.innerHTML = ''; return; }
    shown.sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    var html = '';
    for (var i = 0; i < shown.length; i++) {
      var row = shown[i];
      var name = isAr ? (row.name_ar || row.name_en) : (row.name_en || row.name_ar);
      var desc = isAr ? (row.desc_ar || row.desc_en) : (row.desc_en || row.desc_ar);
      var price = isAr ? (row.price_ar || row.price_en) : (row.price_en || row.price_ar);
      if (!name) continue;
      html += '<div class="card" style="padding:clamp(1.5rem,3vw,2.2rem)">' +
        '<div style="display:flex;gap:1.2rem;align-items:flex-start;flex-wrap:wrap">' +
        '<div style="flex:1 1 320px"><h3 style="font-size:1.25rem">' + esc(name) + '</h3>' +
        (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div>' +
        (price ? '<div style="flex:0 0 auto;text-align:end"><div style="font-family:var(--font-head);font-size:1.15rem;font-weight:600">' + esc(price) + '</div></div>' : '') +
        '</div></div>';
    }
    list.innerHTML = html;
  }

  function applyArticles(rows) {
    var list = document.querySelector('[data-cms-list="articles"]');
    if (!list || !rows || rows.length === undefined || !rows.length) return;
    var shown = rows.filter(function (row) { return row.published === true; });
    if (!shown.length) { list.innerHTML = ''; return; }
    shown.sort(function (a, b) { return String(b.published_on || '').localeCompare(String(a.published_on || '')) || (a.sort || 0) - (b.sort || 0); });
    var html = '';
    for (var i = 0; i < shown.length; i++) {
      var row = shown[i];
      var title = isAr ? (row.title_ar || row.title_en) : (row.title_en || row.title_ar);
      var body = isAr ? (row.body_ar || row.body_en) : (row.body_en || row.body_ar);
      if (!title) continue;
      var excerpt = String(body || '').replace(/\s+/g, ' ').slice(0, 180);
      if (String(body || '').length > 180) excerpt += '…';
      var inner = '<h3>' + esc(title) + '</h3>' + (excerpt ? '<p>' + esc(excerpt) + '</p>' : '');
      html += row.url
        ? '<a class="card" href="' + esc(row.url) + '">' + inner + '<span class="more">' + (isAr ? 'اقرا' : 'Read') + '</span></a>'
        : '<div class="card">' + inner + '</div>';
    }
    list.innerHTML = html;
  }

  get('site_content?select=key,value').then(applyText);
  get('site_sections?select=key,visible').then(applySections);
  get('site_images?select=key,url,alt_en,alt_ar').then(applyImages);
  if (document.querySelector('[data-cms-list="services"]')) get('site_services?select=*').then(applyServices);
  if (document.querySelector('[data-cms-list="articles"]')) get('site_articles?select=*').then(applyArticles);
})();

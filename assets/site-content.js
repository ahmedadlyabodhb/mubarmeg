/* Public site content loader.
   The admin writes the texts he edits into the site_content table, one row per
   key and language (<key>.en / <key>.ar). This script reads those rows once and
   swaps the text of the elements that carry data-cms="<key>".

   The HTML is the fallback: with no rows, no Supabase config, a blocked request
   or an answer that is not a list, the page stays exactly as it shipped. An
   English page only ever takes the .en value, an Arabic page the .ar value. */
(function () {
  'use strict';
  var cfg = window.MUBARMEG_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey) return;

  var nodes = document.querySelectorAll('[data-cms]');
  if (!nodes.length) return;

  var lang = String(document.documentElement.getAttribute('lang') || 'en').toLowerCase().slice(0, 2);
  if (lang !== 'ar') lang = 'en';

  var url = String(cfg.url).replace(/\/+$/, '') + '/rest/v1/site_content?select=key,value';
  var settled = false;

  function apply(rows) {
    if (settled || !rows || rows.length === undefined) return;
    settled = true;
    var values = {};
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i] || {};
      if (typeof row.key === 'string' && typeof row.value === 'string') values[row.key] = row.value;
    }
    for (var j = 0; j < nodes.length; j++) {
      var node = nodes[j];
      var text = values[node.getAttribute('data-cms') + '.' + lang];
      if (typeof text === 'string' && text.replace(/\s+/g, '') !== '') node.textContent = text;
    }
  }

  if (window.fetch) {
    window.fetch(url, {
      headers: { apikey: cfg.anonKey, Authorization: 'Bearer ' + cfg.anonKey },
      credentials: 'omit',
      cache: 'no-store'
    }).then(function (res) {
      return res && res.ok ? res.json() : null;
    }).then(function (rows) {
      if (rows) apply(rows);
    }).catch(function () {});
    return;
  }

  var xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.setRequestHeader('apikey', cfg.anonKey);
  xhr.setRequestHeader('Authorization', 'Bearer ' + cfg.anonKey);
  xhr.onload = function () {
    try { apply(JSON.parse(xhr.responseText)); } catch (e) {}
  };
  xhr.onerror = function () {};
  xhr.send();
})();

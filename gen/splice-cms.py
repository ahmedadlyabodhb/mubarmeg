#!/usr/bin/env python3
"""Splice the structured CMS into assets/admin.js: the content block, the new
copy, the state fields and the delegated handlers."""
import io
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, 'assets', 'admin.js')
BLOCK = os.path.join(ROOT, 'gen', 'cms-admin-block.js')

src = io.open(JS, encoding='utf-8').read()
block = io.open(BLOCK, encoding='utf-8').read()

HELPERS = '''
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

'''

# 1. replace the old content block with the new one plus the helpers
start = src.index('  /* ---------- site content (CMS) ---------- */')
end = src.index('  /* ---------- message drawer ---------- */')
src = src[:start] + block + HELPERS + src[end:]

# 2. copy strings
EN = """      cmsEdited: 'Edited', cmsNoMap: 'The content list did not load. Reload the page.'"""
EN_NEW = """      cmsEdited: 'Edited', cmsNoMap: 'The content list did not load. Reload the page.',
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
      cmsUploadFail: 'The upload did not work. Try a smaller image.',"""
AR = """      cmsEdited: 'متعدّل', cmsNoMap: 'قائمة المحتوى ماجاتش. اعمل ريفريش للصفحة.'"""
AR_NEW = """      cmsEdited: 'متعدّل', cmsNoMap: 'قائمة المحتوى ماجاتش. اعمل ريفريش للصفحة.',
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
      cmsUploadFail: 'الرفع مشي. جرّب صورة أصغر.',"""
assert EN in src and AR in src
src = src.replace(EN, EN_NEW, 1).replace(AR, AR_NEW, 1)

# 3. state
OLD_STATE = "    seenAt: 0, notifOpen: false, query: '', results: null,\n    cms: {},"
NEW_STATE = ("    seenAt: 0, notifOpen: false, query: '', results: null,\n"
             "    cms: {}, cmsTab: 'texts', svc: [], arts: [], imgs: [], secs: {},\n"
             "    svcLoaded: false, artsLoaded: false, imgsLoaded: false, secsLoaded: false,\n"
             "    svcGone: [], artsGone: [],")
assert OLD_STATE in src
src = src.replace(OLD_STATE, NEW_STATE, 1)

# 4. click handlers
OLD_CLICK = "      var cmsSave = t.closest('[data-cms-save]');"
NEW_CLICK = """      var cmsTab = t.closest('[data-cms-tab]');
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
      var cmsSave = t.closest('[data-cms-save]');"""
assert OLD_CLICK in src
src = src.replace(OLD_CLICK, NEW_CLICK, 1)

# 5. input handler
OLD_INPUT = """      if (t.matches('[data-cms-key]')) {"""
NEW_INPUT = """      if (t.matches('[data-svc-id][data-svc-field]')) { setSvcField(t); return; }
      if (t.matches('[data-art-id][data-art-field]')) { setArtField(t); return; }
      if (t.matches('[data-img-key]')) { setImgUrl(t); return; }
      if (t.matches('[data-cms-key]')) {"""
assert OLD_INPUT in src
src = src.replace(OLD_INPUT, NEW_INPUT, 1)

# 6. change handler
OLD_CHANGE = """      if (t.matches('[data-notify]')) {"""
NEW_CHANGE = """      if (t.matches('[data-svc-id][data-svc-field]')) { setSvcField(t); return; }
      if (t.matches('[data-art-id][data-art-field]')) { setArtField(t); return; }
      if (t.matches('[data-sec-key]')) { saveSection(t.getAttribute('data-sec-key'), t.checked); return; }
      if (t.matches('[data-img-upload]')) { uploadImage(t.getAttribute('data-img-upload'), t.files && t.files[0]); return; }
      if (t.matches('[data-notify]')) {"""
assert OLD_CHANGE in src
src = src.replace(OLD_CHANGE, NEW_CHANGE, 1)

io.open(JS, 'w', encoding='utf-8').write(src)
print('admin.js patched, bytes', len(src))

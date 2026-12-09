#!/usr/bin/env python3
"""Mark the seed enquiries as demo in the admin: labels, excluded numbers, demo note."""
import io
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, 'assets', 'admin.js')
CSS = os.path.join(ROOT, 'assets', 'admin.css')
s = io.open(JS, encoding='utf-8').read()


def between(text, start, end, new):
    i = text.index(start)
    j = text.index(end, i)
    return text[:i] + new + text[j:]


# 1. fetch the flag
s = s.replace(
    "var COLS = 'id,created_at,name,phone,email,service,message,lang,path,is_read,status,is_important,is_archived';",
    "var COLS = 'id,created_at,name,phone,email,service,message,lang,path,is_read,status,is_important,is_archived,is_demo';")
s = s.replace(
    "var CCOLS = 'id,created_at,updated_at,name,email,phone,company,business_type,service,contact_date,status,notes';",
    "var CCOLS = 'id,created_at,updated_at,name,email,phone,company,business_type,service,contact_date,status,notes,is_demo';")
s = s.replace(
    "var RCOLS = 'id,created_at,updated_at,customer_id,message_id,title,service_type,details,budget,currency,delivery_date,status,notes';",
    "var RCOLS = 'id,created_at,updated_at,customer_id,message_id,title,service_type,details,budget,currency,delivery_date,status,notes,is_demo';")
s = s.replace(
    "var PCOLS = 'id,created_at,updated_at,customer_id,request_id,name,service_type,budget,currency,start_date,delivery_date,status,notes';",
    "var PCOLS = 'id,created_at,updated_at,customer_id,request_id,name,service_type,budget,currency,start_date,delivery_date,status,notes,is_demo';")

# 2. helpers + unread count
s = s.replace(
    "  function unreadCount() { return state.rows.filter(function (r) { return !r.is_read; }).length; }",
    """  function isDemo(row) { return !!(row && row.is_demo === true); }

  function realRows(rows) {
    return (rows || []).filter(function (r) { return !isDemo(r); });
  }

  function demoPill(row) {
    return isDemo(row) ? ' <span class="pill demo-pill">' + esc(COPY.demoTag) + '</span>' : '';
  }

  function unreadCount() { return state.rows.filter(function (r) { return !r.is_read && !isDemo(r); }).length; }""")

# 3. dashboard numbers
s = between(s, '  function statsHtml() {', '  function activityLine(ev) {', '''  function statsHtml() {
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

''')

# 4. chart series skips demo
s = s.replace("""      (rows || []).forEach(function (r) {
        var raw = r[field];
        if (!raw) return;""",
              """      (rows || []).forEach(function (r) {
        if (isDemo(r)) return;
        var raw = r[field];
        if (!raw) return;""")

# 5. reports / csv data
s = between(s, '  function reportData() {', '  function reportsHtml() {', '''  function reportData() {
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

''')

s = s.replace("""      (!d.requests.length && !d.messages.length ? '<p class="card-note" style="margin-block-start:.8rem">' + esc(COPY.nothingInRange) + '</p>' : '') +""",
              """      (!d.requests.length && !d.messages.length ? '<p class="card-note" style="margin-block-start:.8rem">' + esc(COPY.nothingInRange) + '</p>' : '') +
      (d.demo ? '<p class="demo-note">' + esc(COPY.demoNote.replace('{n}', String(d.demo))) + '</p>' : '') +""")

# 6. dashboard recent list skips demo
s = s.replace("  function recentHtml() {\n    var rows = state.rows.slice(0, 5);",
              "  function recentHtml() {\n    var rows = realRows(state.rows).slice(0, 5);")

# 7. inbox + customers labels
s = s.replace("""'<td class="name-cell" data-label="' + esc(COPY.colName) + '">' + esc(r.name || '—') + '</td>' +""",
              """'<td class="name-cell" data-label="' + esc(COPY.colName) + '">' + esc(r.name || '—') + demoPill(r) + '</td>' +""")
s = s.replace("""'<td class="name-cell" data-label="' + esc(COPY.custName) + '">' + esc(c.name || '—') + '</td>' +""",
              """'<td class="name-cell" data-label="' + esc(COPY.custName) + '">' + esc(c.name || '—') + demoPill(c) + '</td>' +""")

# 8. copy
s = s.replace("      cmsEdited: 'Edited', cmsNoMap: 'The content list did not load. Reload the page.'",
              "      cmsEdited: 'Edited', cmsNoMap: 'The content list did not load. Reload the page.',\n"
              "      demoTag: 'Demo',\n"
              "      demoNote: '{n} sample enquiries from the setup are marked Demo and left out of these numbers, the chart and the exports.'")
s = s.replace("      cmsEdited: 'متعدّل', cmsNoMap: 'قائمة المحتوى ماجاتش. اعمل ريفريش للصفحة.'",
              "      cmsEdited: 'متعدّل', cmsNoMap: 'قائمة المحتوى ماجاتش. اعمل ريفريش للصفحة.',\n"
              "      demoTag: 'تجريبي',\n"
              "      demoNote: '{n} استفسار تجريبي من التجهيز متعلّم «تجريبي» ومش محسوب في الأرقام دي ولا في الشارت ولا في التصدير.'")

io.open(JS, 'w', encoding='utf-8').write(s)

css = io.open(CSS, encoding='utf-8').read()
if '.demo-pill' not in css:
    css += """
/* ---------- demo rows ---------- */
.pill.demo-pill{background:rgba(224,165,74,.16);border-color:rgba(224,165,74,.45);color:#E9BC72;font-weight:600}
.demo-note{margin-block-start:.7rem;font-size:.82rem;color:var(--muted);border-inline-start:2px solid rgba(224,165,74,.55);padding-inline-start:.6rem}
html[data-theme="light"] .pill.demo-pill{background:rgba(224,165,74,.2);border-color:rgba(196,138,40,.5);color:#835509}
"""
    io.open(CSS, 'w', encoding='utf-8').write(css)
print('patched admin.js + admin.css')

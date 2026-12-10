/* MBCO – التوجيه والإرشاد (2.22) · صفحة مستقلة تُحمَّل من index.html وتستدعيها app.js عبر MBCO_GUIDE.render */
(function () {
  'use strict';
  var X = null, G = { tab: 'cases', f: 'open', k: '', q: '', sel: '', mail: {}, rec: '' };

  /* ---------------- النصوص ---------------- */
  var TXT = {
    ar: {
      t_cases: 'الحالات', t_mail: 'إيميل إداري', t_rec: 'سجل الموظف', t_stats: 'الإحصائيات', t_mine: 'بلاغاتي',
      k_new: 'بانتظار الفرز', k_sess: 'جلسات مجدولة', k_dec: 'قيد القرار', k_hr: 'محوّلة HR', k_month: 'هذا الشهر',
      f_open: 'المفتوحة', f_new: 'للفرز', f_decide: 'للقرار', f_hr: 'HR', f_closed: 'المغلقة', f_all: 'الكل',
      kinds: 'كل الأنواع', kind_case: 'حالة توجيه', kind_warn: 'إنذار داخلي', kind_hr: 'إيميل HR', search: 'بحث',
      c_id: 'الرقم', c_kind: 'النوع', c_emp: 'المعني', c_cat: 'التصنيف / المخالفة', c_st: 'الحالة', c_info: 'الجلسة / الترتيب', c_upd: 'آخر تحديث', c_by: 'رفعها', c_inc: 'الواقعة',
      none: 'ما فيه سجلات', newCase: '+ بلاغ جديد', conf: 'سرّي · التفاصيل لأصحاب القرار فقط', mineNote: 'تشوف بلاغاتك وحالتها بس، والتفاصيل عند الإدارة.',
      emp: 'الموظف', cat: 'التصنيف', date: 'تاريخ الواقعة', desc: 'الوصف', send: 'رفع البلاغ', cancel: 'إلغاء', close: 'إغلاق', sent_ok: 'انرفع البلاغ',
      s1: 'البلاغ', s2: 'رد الموظف المكتوب', s3: 'الجلسة', s4: 'القرار', tl: 'الخط الزمني', noReply: 'ما قدّم رداً مكتوباً',
      tri: 'الفرز', triOpen: 'فتح حالة وتحديد جلسة', triDecide: 'قرار مباشر بدون جلسة', triDrop: 'حفظ بدون إجراء', at: 'الموعد', place: 'المكان', note: 'ملاحظة / سبب',
      start: '▶ بدء الجلسة', noshow: 'لم يحضر', postpone: 'تأجيل بطلب الموظف', resched: 'تحديد الموعد', saveMin: 'حفظ المحضر', end: '■ إنهاء الجلسة',
      minEmp: 'أقوال الموظف', minRep: 'أقوال مقدّم البلاغ والشهود', minGuide: 'التوجيه المقدَّم والتوصيات', post: 'التأجيل', of: 'من', refused: 'رافض الحضور',
      verdict: 'النتيجة', action: 'الإجراء', why: 'سبب القرار (إلزامي)', decide: 'اعتماد القرار وإبلاغ الطرفين',
      v_innocent: 'غير مذنب · بدون أثر', v_minor: 'مذنب · بسيطة', v_medium: 'مذنب · متوسطة', v_major: 'مذنب · جسيمة',
      a_oral: 'انحلّت عندنا · توجيه شفهي', a_written: 'انحلّت عندنا · تنبيه كتابي', a_hr: 'تحويل لـ HR',
      kpiHint: 'مذنب (موظف محطات أو تذاكر) ← ملاحظة معتمدة في KPI بتاريخ الواقعة. المشرف والإداري: من التقييم الشهري.',
      hrDone: 'تسجيل رد HR وإغلاق', reopen: 'إعادة فتح', reopenW: 'إلغاء من السجل', reopenQ: 'متأكد؟ يلغي أثره على KPI.', print: 'نموذج الحالة PDF',
      copyS: 'نسخ العنوان', copyB: 'نسخ النص', mailto: 'فتح في البريد', copied: 'انسخ ✓', record: '✓ تم الإرسال · سجّل',
      wtype: 'نوع الإيميل', ladder: 'سجل الموظف لنفس المخالفة (آخر 6 شهور)', days: 'أيام / يوم الواقعة', addDay: 'إضافة', sick: 'قدّم عذر طبي',
      pct: 'نسبة التحقيق %', details: 'التفاصيل (تنكتب في الإيميل)', sentOn: 'تاريخ الإرسال', subject: 'العنوان', body: 'النص', refill: 'إعادة التعبئة',
      nextWarn: 'الجاي: إنذار داخلي', nextHr: 'الجاي: إيميل HR', hrDirect: 'غياب بدون عذر ← HR مباشر', repeatHr: 'وصل الحد ← التكرار يروح HR',
      recNote: 'بعد الضغط ينسجل الإنذار في سجل الموظف ويطبّق أثره على KPI. المسودة ما تنحسب.', pickEmp: 'اختر موظف',
      rec_types: 'الإنذارات الحالية حسب النوع', rec_all: 'كل السجلات', active: 'فعّال', expired: 'ساقط',
      st_month: 'حسب الشهر', st_type: 'حسب النوع', st_cat: 'أكثر التصنيفات', st_status: 'حسب الحالة', noBot: 'GDC_BOT_TOKEN مو مضبوط: الإشعارات ما بتطلع للموظفين.',
      ord: ['', 'أول', 'ثاني', 'أخير'], loading: 'جاري التحميل…', archive: 'سجل سابق', needV: 'اختر النتيجة: غير مذنب، أو مذنب ودرجتها', needA: 'اختر الإجراء', needWhy: 'اكتب سبب القرار', noHr: 'غير مذنب ما يتحوّل لـ HR', source: 'المصدر', src_bot: 'بوت الروستر', src_portal: 'البوابة', src_email: 'إيميل', src_archive: 'سجل سابق'
    },
    en: {
      t_cases: 'Cases', t_mail: 'Admin email', t_rec: 'Employee record', t_stats: 'Statistics', t_mine: 'My reports',
      k_new: 'To triage', k_sess: 'Sessions', k_dec: 'Awaiting decision', k_hr: 'Referred to HR', k_month: 'This month',
      f_open: 'Open', f_new: 'Triage', f_decide: 'Decide', f_hr: 'HR', f_closed: 'Closed', f_all: 'All',
      kinds: 'All kinds', kind_case: 'Case', kind_warn: 'Internal warning', kind_hr: 'HR email', search: 'Search',
      c_id: 'No.', c_kind: 'Kind', c_emp: 'Employee', c_cat: 'Category / violation', c_st: 'Status', c_info: 'Session / order', c_upd: 'Updated', c_by: 'Raised by', c_inc: 'Incident',
      none: 'No records', newCase: '+ New report', conf: 'Confidential · details for decision makers only', mineNote: 'You see your reports and their status only.',
      emp: 'Employee', cat: 'Category', date: 'Incident date', desc: 'Description', send: 'Submit', cancel: 'Cancel', close: 'Close', sent_ok: 'Report submitted',
      s1: 'Report', s2: 'Written response', s3: 'Session', s4: 'Decision', tl: 'Timeline', noReply: 'No written response',
      tri: 'Triage', triOpen: 'Open case & schedule session', triDecide: 'Decide without session', triDrop: 'Archive, no action', at: 'Date & time', place: 'Place', note: 'Note / reason',
      start: '▶ Start session', noshow: 'No-show', postpone: 'Postpone (employee request)', resched: 'Set date', saveMin: 'Save minutes', end: '■ End session',
      minEmp: 'Employee statement', minRep: 'Reporter / witnesses', minGuide: 'Guidance & recommendations', post: 'Postponed', of: 'of', refused: 'Refused to attend',
      verdict: 'Verdict', action: 'Action', why: 'Reason (required)', decide: 'Confirm & notify both parties',
      v_innocent: 'Not at fault', v_minor: 'At fault · minor', v_medium: 'At fault · medium', v_major: 'At fault · major',
      a_oral: 'Resolved · verbal guidance', a_written: 'Resolved · written notice', a_hr: 'Refer to HR',
      kpiHint: 'At fault (station/ticket staff) → approved KPI note on the incident date. Supervisors/admin: monthly rating.',
      hrDone: 'Record HR reply & close', reopen: 'Reopen', reopenW: 'Remove from record', reopenQ: 'Sure? This removes its KPI effect.', print: 'Case form PDF',
      copyS: 'Copy subject', copyB: 'Copy body', mailto: 'Open in mail', copied: 'Copied ✓', record: '✓ Sent · record it',
      wtype: 'Email type', ladder: 'Record for the same violation (last 6 months)', days: 'Incident day(s)', addDay: 'Add', sick: 'Medical excuse provided',
      pct: 'Achievement %', details: 'Details (goes in the email)', sentOn: 'Sent on', subject: 'Subject', body: 'Body', refill: 'Refill',
      nextWarn: 'Next: internal warning', nextHr: 'Next: HR email', hrDirect: 'Unauthorized absence → HR directly', repeatHr: 'Limit reached → repeat goes to HR',
      recNote: 'Recording adds it to the employee record and applies the KPI effect. Drafts do not count.', pickEmp: 'Choose employee',
      rec_types: 'Current warnings by type', rec_all: 'All records', active: 'active', expired: 'expired',
      st_month: 'By month', st_type: 'By type', st_cat: 'Top categories', st_status: 'By status', noBot: 'GDC_BOT_TOKEN missing: employees will not get notifications.',
      ord: ['', '1st', '2nd', 'final'], loading: 'Loading…', archive: 'Previous record', needV: 'Choose the verdict', needA: 'Choose the action', needWhy: 'Write the reason', noHr: 'Not at fault cannot go to HR', source: 'Source', src_bot: 'Roster bot', src_portal: 'Portal', src_email: 'Email', src_archive: 'Previous record'
    }
  };
  function g(k) { var L = TXT[X.lang()] || TXT.ar; return L[k] !== undefined ? L[k] : TXT.ar[k] !== undefined ? TXT.ar[k] : k; }
  var esc = function (v) { return X.esc(v); };
  var TONE = { 'new': 'b-accent', wait: 'b-warn', resched: 'b-warn', decide: 'b-bad', hr: 'b-bad', closed: 'b-ok', dropped: 'b-muted' };
  var ST_EN = { 'new': 'To triage', wait: 'Session scheduled', resched: 'Awaiting new date', decide: 'Awaiting decision', hr: 'Referred to HR', closed: 'Closed', dropped: 'Archived' };
  function stName(s) { return X.lang() === 'en' ? ST_EN[s] || s : (G.data.st || {})[s] || s; }
  function typeName(w) { var t = (G.data.types || {})[w]; return t ? (X.lang() === 'en' ? t.en : t.ar) : w; }
  function person(id) { return (G.data.people || []).filter(function (p) { return p.id === String(id); })[0] || null; }
  function today() { return new Date(Date.now() + 3 * 3600e3 - 7 * 3600e3).toISOString().slice(0, 10); }
  function addDays(d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function dmy(d) { d = String(d || ''); return /^\d{4}-\d\d-\d\d/.test(d) ? d.slice(8, 10) + '-' + d.slice(5, 7) + (d.length > 10 ? ' ' + d.slice(11, 16) : '') : d; }

  /* ---------------- منطق الإيميلات (نفس Guide.gs) ---------------- */
  var MON_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MON_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var ORD_AR = ['', 'أول', 'ثاني', 'أخير'], ORD_ACC = ['', 'أول', 'ثانيًا', 'أخيرًا'], ORD_EN = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
  var CLOSE_AR = 'يرجى اعتبار هذا البريد إنذارًا داخليًا {ord_acc}، علمًا بأن تكرار هذه المخالفة سيؤدي إلى رفعها رسميًا إلى إدارة شؤون الموظفين لاتخاذ الإجراءات النظامية والتأديبية اللازمة وفقًا لسياسات ولوائح الشركة المعتمدة.';
  var CLOSE_LAST_AR = 'يرجى اعتبار هذا البريد إنذارًا داخليًا أخيرًا، علمًا بأن أي تكرار لهذه المخالفة سيتم رفعه مباشرة إلى إدارة شؤون الموظفين لاتخاذ الإجراءات النظامية والتأديبية اللازمة وفقًا لسياسات ولوائح الشركة المعتمدة، دون إنذار إضافي.';
  function days(v) { return String(v || '').split(/[,،\s]+/).filter(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d); }).sort().filter(function (d, i, a) { return a.indexOf(d) === i; }); }
  function datesTxt(v, lang) {
    var D = days(v); if (!D.length) return ''; var en = lang === 'en', gr = [];
    D.forEach(function (d) { var k = d.slice(0, 7), x = gr[gr.length - 1]; if (!x || x.k !== k) gr.push(x = { k: k, d: [] }); x.d.push(Number(d.slice(8))); });
    var join = function (a) { return a.length === 1 ? String(a[0]) : en ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join(' و '); };
    return gr.map(function (x, i) { var m = Number(x.k.slice(5)) - 1, y = x.k.slice(0, 4), last = i === gr.length - 1, ny = !last && gr[i + 1].k.slice(0, 4) !== y; return join(x.d) + ' ' + (en ? MON_EN[m] : MON_AR[m]) + (last || ny ? ' ' + y : ''); }).join(en ? ' and ' : ' و ');
  }
  function dayAr(d) { if (!/^\d{4}-\d\d-\d\d$/.test(String(d))) return ''; var w = new Date(d + 'T00:00:00Z').getUTCDay(); return 'يوم ' + DAY_AR[w] + ' الموافق ' + datesTxt(d, 'ar'); }
  function fill(s, v) { return String(s || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] === undefined || v[k] === null ? m : String(v[k]); }); }
  function sentD(c) { return String(c.mail_at || c.created_at).slice(0, 10); }
  function ladder(emp, wtype, asOf) {
    var C = G.data.cfg || { win: 183, maxWarn: 3 }, from = addDays(asOf, -C.win), t = (G.data.types || {})[wtype] || {};
    var mine = (G.data.cases || []).filter(function (c) { return c.status !== 'dropped' && c.emp_id === String(emp) && c.wtype === wtype; });
    var warns = mine.filter(function (c) { return c.kind === 'warn' && sentD(c) >= from && sentD(c) <= asOf; }).sort(function (a, b) { return sentD(a).localeCompare(sentD(b)); });
    var hrs = mine.filter(function (c) { return c.kind === 'hr' && sentD(c) <= asOf; });
    var r = { wtype: wtype, prev: warns.map(function (c) { return { id: c.case_id, d: sentD(c), ord: c.ordinal }; }), hrN: hrs.length + 1, old: mine.filter(function (c) { return c.kind === 'warn' && sentD(c) < from; }).length };
    if (t.kind === 'hr') { r.next = 'hr'; r.tpl = wtype; r.n = hrs.length + 1; }
    else if (warns.length >= C.maxWarn) { r.next = 'hr'; r.tpl = 'REPEAT_HR'; r.n = hrs.length + 1; }
    else { r.next = 'warn'; r.tpl = wtype; r.n = warns.length + 1; }
    return r;
  }
  function mailFor(p, L, x) {
    var C = G.data.cfg || {}, ord = L.next === 'warn' ? L.n : 0, D = days(x.days);
    var v = { emp: p.id, name_ar: p.name, name_en: p.name_en || p.name, dates_ar: datesTxt(D, 'ar'), dates_en: datesTxt(D, 'en'), ord_ar: ORD_AR[ord] || '', ord_acc: ORD_ACC[ord] || '', n: L.n,
      again_en: L.n >= 2 ? ' for the ' + (ORD_EN[L.n] || L.n + 'th') + ' time' : '', circ_ar: datesTxt(C.circ, 'ar'), circ_en: datesTxt(C.circ, 'en'), circ_ins_ar: datesTxt(C.circIns, 'ar'),
      hr_name: C.hrName, target: C.target, pct: x.pct === undefined || x.pct === '' ? 0 : x.pct, day_ar: D.length ? dayAr(D[0]) : '', details: String(x.details || '').trim(),
      excuse_ar: x.sick ? 'ورغم تقديمكم عذرًا طبيًا عن الغياب، إلا أن ذلك لا يبرر عدم إشعاركم للمشرف المسؤول قبل بداية العمل للتنسيق وضمان تغطية أي نقص.\n' : '',
      type_en: ((G.data.types || {})[L.wtype] || {}).en || L.wtype, count: L.prev.length,
      prev_en: L.prev.map(function (w, i) { return '- ' + (ORD_EN[i + 1] || '') + ' internal warning: ' + datesTxt(w.d, 'en'); }).join('\n') };
    v.closing_ar = fill(ord >= (C.maxWarn || 3) ? CLOSE_LAST_AR : CLOSE_AR, v);
    var t = (G.data.tpls || {})[L.tpl] || { subject: '', body: '' };
    var clean = function (s) { return s.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim(); };
    return { subject: clean(fill(t.subject, v)), body: clean(fill(t.body, v)) };
  }

  /* ---------------- التحميل ---------------- */
  function render(wrap, ctx) {
    X = ctx; G.wrap = wrap;
    if (G.data) draw(); else wrap.innerHTML = '<div class="loading"><div class="spin"></div>' + esc(g('loading')) + '</div>';
    load();
  }
  function load(after) {
    X.setSync(true);
    X.api('guide', { op: 'list' }).then(function (j) { G.data = j.data; if (!G.data.decider) G.tab = 'mine'; else if (G.tab === 'mine') G.tab = 'cases'; if (X.route() === 'guide') { draw(); if (after) after(); } })
      .catch(function (e) { if (G.data) X.toast(X.errText(e)); else X.failBox(G.wrap, e, function () { render(G.wrap, X); }); })
      .then(function () { X.setSync(false); });
  }
  function op(payload, okMsg) {
    X.setSync(true);
    return X.api('guide', payload).then(function (j) { if (okMsg) X.toast(okMsg); return j; })
      .catch(function (e) { X.toast(X.errText(e)); throw e; }).then(function (j) { X.setSync(false); return j; }, function (e) { X.setSync(false); throw e; });
  }

  /* ---------------- الرسم ---------------- */
  function draw() {
    var D = G.data, w = G.wrap, tabs = D.decider ? ['cases', 'mail', 'rec', 'stats'] : ['mine'];
    var h = '<div class="toolbar noprint gdhead"><div class="seg" role="tablist" id="gdTabs">' + tabs.map(function (t) {
      return '<button type="button" role="tab" data-t="' + t + '" class="' + (G.tab === t ? 'on' : '') + '" aria-selected="' + (G.tab === t) + '">' + esc(g('t_' + t)) + '</button>'; }).join('') + '</div>' +
      '<span class="muted gdconf">' + esc(D.decider ? g('conf') : g('mineNote')) + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn primary sm" id="gdNew">' + esc(g('newCase')) + '</button></div>' +
      (D.decider && D.cfg && !D.cfg.bot ? '<div class="ctlmsg gdwarn"><p>' + esc(g('noBot')) + '</p></div>' : '') +
      '<div id="gdForm"></div><div id="gdBody"></div>';
    w.innerHTML = h;
    w.querySelectorAll('#gdTabs button').forEach(function (b) { b.onclick = function () { G.tab = b.getAttribute('data-t'); G.sel = ''; draw(); }; });
    document.getElementById('gdNew').onclick = newForm;
    var B = document.getElementById('gdBody');
    if (G.tab === 'mine') drawMine(B); else if (G.tab === 'cases') drawCases(B); else if (G.tab === 'mail') drawMail(B); else if (G.tab === 'rec') drawRec(B); else drawStats(B);
  }

  function newForm() {
    var box = document.getElementById('gdForm'), D = G.data;
    if (box.innerHTML) { box.innerHTML = ''; return; }
    box.innerHTML = '<div class="card gdcard"><h2>' + esc(g('newCase').replace('+ ', '')) + '</h2><div class="gdgrid3">' +
      '<label class="field">' + esc(g('emp')) + '<select class="input" id="gnEmp"><option value="">' + esc(g('pickEmp')) + '</option>' + D.people.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + ' · ' + esc(p.id) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">' + esc(g('cat')) + '<select class="input" id="gnCat">' + D.cats.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">' + esc(g('date')) + '<input class="input" type="date" id="gnDate" value="' + today() + '" max="' + today() + '"></label></div>' +
      '<label class="field">' + esc(g('desc')) + '<textarea class="input gdta" id="gnText" rows="3"></textarea></label>' +
      '<div class="toolbar"><button type="button" class="btn primary" id="gnSend">' + esc(g('send')) + '</button><button type="button" class="btn" id="gnX">' + esc(g('cancel')) + '</button></div></div>';
    document.getElementById('gnX').onclick = function () { box.innerHTML = ''; };
    document.getElementById('gnSend').onclick = function () {
      var b = this; b.disabled = true;
      op({ op: 'add', emp: val('gnEmp'), cat: val('gnCat'), date: val('gnDate'), text: val('gnText') }, g('sent_ok')).then(function () { box.innerHTML = ''; load(); }, function () { b.disabled = false; });
    };
  }
  function val(id) { var e = document.getElementById(id); return e ? e.value : ''; }

  function drawMine(B) {
    var L = G.data.cases || [];
    B.innerHTML = '<div class="card"><div class="tblwrap"><table class="tbl"><thead><tr>' + ['c_id', 'c_emp', 'c_cat', 'c_inc', 'c_st'].map(function (k) { return '<th>' + esc(g(k)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (L.length ? L.map(function (c) { return '<tr><td class="b ltr">' + esc(c.case_id) + '</td><td>' + esc(c.emp_name) + '</td><td>' + esc(c.category) + '</td><td class="num">' + esc(dmy(c.incident_date)) + '</td><td><span class="tag ' + TONE[c.status] + '">' + esc(stName(c.status)) + '</span></td></tr>'; }).join('')
        : '<tr><td colspan="5" class="muted">' + esc(g('none')) + '</td></tr>') + '</tbody></table></div></div>';
  }

  /* ---------- الحالات ---------- */
  function rows() {
    var q = G.q.trim().toLowerCase();
    return (G.data.cases || []).filter(function (c) {
      if (G.k && c.kind !== G.k) return false;
      if (G.f === 'open' && !/^(new|wait|resched|decide|hr)$/.test(c.status)) return false;
      if (G.f === 'new' && c.status !== 'new') return false;
      if (G.f === 'decide' && c.status !== 'decide') return false;
      if (G.f === 'hr' && c.status !== 'hr') return false;
      if (G.f === 'closed' && !/^(closed|dropped)$/.test(c.status)) return false;
      if (q && [c.case_id, c.emp_name, c.emp_id, c.category, c.by_name, c.hr_ref, c.mail_subject].join(' ').toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return String(b.updated_at || b.created_at).localeCompare(String(a.updated_at || a.created_at)); });
  }
  function kindTag(c) { return '<span class="tag ' + (c.kind === 'case' ? 'b-accent' : c.kind === 'hr' ? 'b-bad' : 'b-warn') + '">' + esc(g('kind_' + c.kind)) + '</span>'; }
  function infoCell(c) {
    if (c.kind === 'case') return c.session_at && /^(wait|resched)$/.test(c.status) ? esc(dmy(c.session_at)) + (c.postpones ? ' <b class="gdpost' + (c.postpones >= ((G.data.cfg || {}).maxPost || 2) ? ' max' : '') + '">' + c.postpones + '/' + ((G.data.cfg || {}).maxPost || 2) + '</b>' : '') : c.refused === 'نعم' ? '<b class="gdpost max">' + esc(g('refused')) + '</b>' : '—';
    return c.kind === 'warn' ? esc(g('ord')[c.ordinal] || c.ordinal) : '<span class="ltr">' + esc(c.hr_ref || '') + '</span>' + (c.wtype === 'ABS_HR' ? ' · #' + c.ordinal : '');
  }
  function drawCases(B) {
    var all = G.data.cases || [], m = today().slice(0, 7);
    var cnt = function (f) { return all.filter(f).length; };
    var h = '<div class="card"><div class="kpis k4">' + [
      ['k_new', cnt(function (c) { return c.status === 'new'; }), 'accent'], ['k_sess', cnt(function (c) { return /^(wait|resched)$/.test(c.status); }), ''],
      ['k_dec', cnt(function (c) { return c.status === 'decide'; }), 'warn'], ['k_hr', cnt(function (c) { return c.status === 'hr'; }), 'bad'],
      ['k_month', cnt(function (c) { return String(c.created_at).slice(0, 7) === m || sentD(c).slice(0, 7) === m; }), 'ok']].map(function (k) {
      return '<div class="kpi ' + k[2] + '"><span class="l">' + esc(g(k[0])) + '</span><span class="v num">' + k[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="toolbar noprint"><div class="seg" role="tablist" id="gdF">' + ['open', 'new', 'decide', 'hr', 'closed', 'all'].map(function (f) {
        return '<button type="button" role="tab" data-f="' + f + '" class="' + (G.f === f ? 'on' : '') + '" aria-selected="' + (G.f === f) + '">' + esc(g('f_' + f)) + '</button>'; }).join('') + '</div>' +
      '<select class="input" id="gdK" aria-label="' + esc(g('c_kind')) + '">' + [['', 'kinds'], ['case', 'kind_case'], ['warn', 'kind_warn'], ['hr', 'kind_hr']].map(function (o) { return '<option value="' + o[0] + '"' + (G.k === o[0] ? ' selected' : '') + '>' + esc(g(o[1])) + '</option>'; }).join('') + '</select>' +
      '<label class="field search">' + esc(g('search')) + '<input class="input" type="search" id="gdQ" value="' + esc(G.q) + '"></label></div>' +
      '<div id="gdDet"></div><div class="tblwrap"><table class="tbl twrap"><thead><tr>' + ['c_id', 'c_kind', 'c_emp', 'c_cat', 'c_st', 'c_info', 'c_upd'].map(function (k) { return '<th>' + esc(g(k)) + '</th>'; }).join('') + '</tr></thead><tbody>';
    var R = rows();
    h += R.length ? R.map(function (c) {
      return '<tr class="clk' + (G.sel === c.case_id ? ' sel' : '') + '" data-id="' + esc(c.case_id) + '" tabindex="0"><td class="b ltr">' + esc(c.case_id) + '</td><td>' + kindTag(c) + (c.source === 'archive' ? ' <span class="tag b-muted">' + esc(g('archive')) + '</span>' : '') + '</td>' +
        '<td>' + esc(c.emp_name) + ' <span class="muted num">' + esc(c.emp_id) + '</span></td><td>' + esc(c.kind === 'case' ? c.category : typeName(c.wtype)) + '</td>' +
        '<td><span class="tag ' + TONE[c.status] + '">' + esc(stName(c.status)) + '</span></td><td class="num">' + infoCell(c) + '</td><td class="num">' + esc(dmy(c.updated_at || c.created_at)) + '</td></tr>';
    }).join('') : '<tr><td colspan="7" class="muted">' + esc(g('none')) + '</td></tr>';
    B.innerHTML = h + '</tbody></table></div></div>';
    B.querySelectorAll('#gdF button').forEach(function (b) { b.onclick = function () { G.f = b.getAttribute('data-f'); draw(); }; });
    document.getElementById('gdK').onchange = function () { G.k = this.value; draw(); };
    var qi = document.getElementById('gdQ'), qt;
    qi.oninput = function () { clearTimeout(qt); qt = setTimeout(function () { G.q = qi.value; var p = qi.selectionStart; draw(); var n = document.getElementById('gdQ'); n.focus(); try { n.setSelectionRange(p, p); } catch (e) {} }, 250); };
    B.querySelectorAll('tr[data-id]').forEach(function (tr) {
      var go = function () { G.sel = G.sel === tr.getAttribute('data-id') ? '' : tr.getAttribute('data-id'); draw(); };
      tr.onclick = go; tr.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    });
    if (G.sel) openCase(G.sel);
  }

  function openCase(id) {
    var box = document.getElementById('gdDet'); if (!box) return;
    box.innerHTML = '<div class="card gdcard"><div class="loading"><div class="spin"></div></div></div>';
    X.api('guide', { op: 'get', id: id }).then(function (j) { if (G.sel === id) detail(j.item); }).catch(function (e) { box.innerHTML = ''; X.toast(X.errText(e)); });
  }
  function crow(l, v) { return v ? '<div class="crow"><span>' + esc(l) + '</span><b>' + v + '</b></div>' : ''; }
  function detail(c) {
    var box = document.getElementById('gdDet'), C = G.data.cfg || { maxPost: 2, place: '' }, h = '';
    var head = '<div class="gdtop"><h2><span class="ltr">' + esc(c.case_id) + '</span> ' + kindTag(c) + ' <span class="tag ' + TONE[c.status] + '">' + esc(stName(c.status)) + '</span></h2>' +
      '<span class="muted">' + esc(c.emp_name) + ' · <span class="num">' + esc(c.emp_id) + '</span>' + (c.grp ? ' · ' + esc(c.grp) : '') + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn sm" id="gdPrint">' + X.icon('print') + esc(g('print')) + '</button><button type="button" class="btn sm" id="gdClose">' + esc(g('close')) + '</button></div>';
    if (c.kind !== 'case') {
      h += '<div class="dvgrid"><div>' + crow(g('wtype'), esc(typeName(c.wtype))) + crow(g('c_info'), infoCell(c)) + crow(g('days'), esc(datesTxt(c.days, X.lang() === 'en' ? 'en' : 'ar'))) +
        crow(g('sentOn'), '<span class="num">' + esc(dmy(c.mail_at)) + '</span>') + crow(g('c_by'), esc(c.decided_by)) + (c.kpi_note ? crow('KPI', '<span class="ltr">' + esc(c.kpi_note) + '</span>') : '') + '</div>' +
        '<div><div class="dvtext"><b>' + esc(c.mail_subject) + '</b></div>' + (c.text ? '<div class="dvtext">' + esc(c.text) + '</div>' : '') + (c.mail_body ? '<details><summary>' + esc(g('body')) + '</summary><pre class="gdpre">' + esc(c.mail_body) + '</pre></details>' : '') + '</div></div>';
    } else {
      h += '<div class="gdsec"><h3>1 · ' + esc(g('s1')) + '</h3><div class="dvgrid"><div>' + crow(g('c_by'), esc(c.by_name)) + crow(g('cat'), esc(c.category)) + crow(g('date'), '<span class="num">' + esc(dmy(c.incident_date)) + '</span>') + crow(g('source'), esc(g('src_' + c.source))) + '</div><div class="dvtext">' + esc(c.text) + '</div></div></div>';
      h += '<div class="gdsec"><h3>2 · ' + esc(g('s2')) + '</h3><div class="dvtext">' + (c.emp_reply ? esc(c.emp_reply) + ' <span class="muted num">· ' + esc(dmy(c.emp_reply_at)) + '</span>' : '<span class="muted">' + esc(g('noReply')) + '</span>') + '</div></div>';
      // الجلسة
      h += '<div class="gdsec"><h3>3 · ' + esc(g('s3')) + '</h3>';
      if (c.session_at) h += '<p>' + esc(dmy(c.session_at)) + ' · ' + esc(c.session_place) + ' · ' + esc(g('post')) + ' <b class="gdpost' + (c.postpones >= C.maxPost ? ' max' : '') + '">' + c.postpones + ' ' + esc(g('of')) + ' ' + C.maxPost + '</b>' + (c.refused === 'نعم' ? ' · <b class="gdpost max">' + esc(g('refused')) + '</b>' : '') + (c.started_at ? ' · ▶ ' + esc(dmy(c.started_at)) : '') + (c.ended_at ? ' · ■ ' + esc(dmy(c.ended_at)) : '') + '</p>';
      var when = '<div class="gdgrid3"><label class="field">' + esc(g('at')) + '<input class="input" type="datetime-local" id="gdAt"></label><label class="field">' + esc(g('place')) + '<input class="input" id="gdPl" value="' + esc(c.session_place || C.place) + '"></label><label class="field">' + esc(g('note')) + '<input class="input" id="gdNt"></label></div>';
      if (c.status === 'new') h += '<div class="gdbox"><b>' + esc(g('tri')) + '</b>' + when + '<div class="toolbar"><button type="button" class="btn primary" data-a="triage:open">' + esc(g('triOpen')) + '</button><button type="button" class="btn" data-a="triage:decide">' + esc(g('triDecide')) + '</button><button type="button" class="btn" data-a="triage:drop">' + esc(g('triDrop')) + '</button></div></div>';
      if (c.status === 'resched') h += '<div class="gdbox">' + when + '<div class="toolbar"><button type="button" class="btn primary" data-a="schedule">' + esc(g('resched')) + '</button></div></div>';
      if (c.status === 'wait') {
        h += '<div class="toolbar">' + (!c.started_at ? '<button type="button" class="btn gdgo" data-a="start">' + esc(g('start')) + '</button>' : '') +
          '<button type="button" class="btn" data-a="postpone"' + (c.postpones >= C.maxPost ? ' disabled' : '') + '>' + esc(g('postpone')) + '</button><button type="button" class="btn gdno" data-a="noshow">' + esc(g('noshow')) + '</button></div>';
        h += '<details class="gdbox"><summary>' + esc(g('resched')) + '</summary>' + when + '<button type="button" class="btn" data-a="schedule">' + esc(g('resched')) + '</button></details>';
      }
      if (/^(wait|decide)$/.test(c.status) || c.min_emp || c.min_guide) {
        var ro = !/^(wait|decide)$/.test(c.status) ? ' readonly' : '';
        h += '<div class="gdgrid2"><label class="field">' + esc(g('minEmp')) + '<textarea class="input gdta" id="gdM1" rows="3"' + ro + '>' + esc(c.min_emp) + '</textarea></label><label class="field">' + esc(g('minRep')) + '<textarea class="input gdta" id="gdM2" rows="3"' + ro + '>' + esc(c.min_rep) + '</textarea></label></div>' +
          '<label class="field">' + esc(g('minGuide')) + '<textarea class="input gdta" id="gdM3" rows="2"' + ro + '>' + esc(c.min_guide) + '</textarea></label>' +
          (ro ? '' : '<div class="toolbar"><button type="button" class="btn" data-a="minutes">' + esc(g('saveMin')) + '</button>' + (c.status === 'wait' && c.started_at ? '<button type="button" class="btn primary" data-a="end">' + esc(g('end')) + '</button>' : '') + '</div>');
      }
      h += '</div>';
      // القرار
      h += '<div class="gdsec gddec"><h3>4 · ' + esc(g('s4')) + '</h3>';
      if (c.status === 'decide') {
        h += '<div class="gdgrid2"><fieldset class="gdfs"><legend>' + esc(g('verdict')) + '</legend>' + ['innocent', 'minor', 'medium', 'major'].map(function (v) { return '<label><input type="radio" name="gdV" value="' + v + '"> ' + esc(g('v_' + v)) + '</label>'; }).join('') + '</fieldset>' +
          '<fieldset class="gdfs"><legend>' + esc(g('action')) + '</legend>' + ['oral', 'written', 'hr'].map(function (v) { return '<label><input type="radio" name="gdA" value="' + v + '"> ' + esc(g('a_' + v)) + '</label>'; }).join('') + '</fieldset></div>' +
          '<p class="muted gdsm">' + esc(g('kpiHint')) + '</p><label class="field">' + esc(g('why')) + '<textarea class="input gdta" id="gdWhy" rows="2"></textarea></label>' +
          '<button type="button" class="btn primary" data-a="decide">' + esc(g('decide')) + '</button>';
      } else if (c.verdict) {
        h += crow(g('verdict'), esc(g('v_' + c.verdict))) + crow(g('action'), esc(g('a_' + c.action))) + crow(g('note'), esc(c.decision_note)) + crow(g('c_by'), esc(c.decided_by) + ' · <span class="num">' + esc(dmy(c.decided_at)) + '</span>') + (c.hr_ref ? crow('HR', '<span class="ltr">' + esc(c.hr_ref) + '</span>') : '') + (c.hr_result ? crow('HR ←', esc(c.hr_result)) : '');
      } else h += '<p class="muted">—</p>';
      h += '</div>';
    }
    if (c.status === 'hr' && c.mail_subject) {
      h += '<div class="gdsec"><h3>HR · <span class="ltr">' + esc(c.hr_ref) + '</span></h3>' + mailBox(c.mail_subject, c.mail_body || '', true) +
        '<div class="toolbar"><input class="input" id="gdHr" placeholder="' + esc(g('note')) + '"><button type="button" class="btn" data-a="hrdone">' + esc(g('hrDone')) + '</button></div></div>';
    }
    if (/^(closed|hr|dropped)$/.test(c.status) && c.status !== 'dropped') h += '<div class="toolbar"><button type="button" class="btn sm gdno" data-a="reopen">' + esc(c.kind === 'case' ? g('reopen') : g('reopenW')) + '</button></div>';
    h += '<details class="gdsec"><summary><b>' + esc(g('tl')) + '</b> (' + (c.log || []).length + ')</summary><div class="gdtl">' + (c.log || []).map(function (x) {
      return '<span class="num muted">' + esc(dmy(x.at)) + '</span><span>' + esc(x.event) + (x.by ? ' · <span class="muted">' + esc(x.by) + '</span>' : '') + (x.detail ? '<br><small class="muted">' + esc(x.detail) + '</small>' : '') + '</span><span class="' + (x.delivery === 'sent' ? 'gdok' : x.delivery === 'failed' ? 'gdbad' : 'muted') + '">' + esc(x.delivery === 'sent' ? '✓' : x.delivery === 'failed' ? '✕' : x.delivery === 'no_chat' ? '—' : '') + '</span>';
    }).join('') + '</div></details>';
    box.innerHTML = '<div class="card gdcard">' + head + h + '</div>';
    document.getElementById('gdClose').onclick = function () { G.sel = ''; draw(); };
    document.getElementById('gdPrint').onclick = function () { printCase(c); };
    bindMail(box);
    box.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { act(c, b.getAttribute('data-a'), b); }; });
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function act(c, a, btn) {
    var p = { op: a.split(':')[0], id: c.case_id, act: a.split(':')[1] };
    var at = val('gdAt'); if (at) p.at = at.replace('T', ' ').slice(0, 16);
    p.place = val('gdPl'); p.note = val('gdNt');
    if (a === 'minutes' || a === 'end') { p.min_emp = val('gdM1'); p.min_rep = val('gdM2'); p.min_guide = val('gdM3'); }
    if (a === 'decide') {
      var v = document.querySelector('input[name=gdV]:checked'), ac = document.querySelector('input[name=gdA]:checked'); p.verdict = v ? v.value : ''; p.act = ac ? ac.value : ''; p.note = val('gdWhy');
      var miss = !p.verdict ? 'needV' : !p.act ? 'needA' : !p.note.trim() ? 'needWhy' : p.verdict === 'innocent' && p.act === 'hr' ? 'noHr' : '';
      if (miss) { X.toast(g(miss)); var el = miss === 'needWhy' ? document.getElementById('gdWhy') : document.querySelector('input[name=' + (miss === 'needA' || miss === 'noHr' ? 'gdA' : 'gdV') + ']'); if (el) { el.focus(); var fs = el.closest('fieldset'); if (fs) { fs.classList.add('gdneed'); setTimeout(function () { fs.classList.remove('gdneed'); }, 2500); } } return; }
    }
    if (a === 'hrdone') p.note = val('gdHr');
    if (a === 'reopen' && !confirm(g('reopenQ'))) return;
    btn.disabled = true;
    op(p, '✓').then(function () { load(function () { openCase(c.case_id); }); }, function () { btn.disabled = false; });
  }

  function mailBox(subj, body, ro) {
    return '<div class="gdmail"><label class="field">' + esc(g('subject')) + '<input class="input" id="gmS" value="' + esc(subj) + '"' + (ro ? ' readonly' : '') + '></label>' +
      '<label class="field">' + esc(g('body')) + '<textarea class="input gdbody" id="gmB" rows="16"' + (ro ? ' readonly' : '') + '>' + esc(body) + '</textarea></label>' +
      '<div class="toolbar"><button type="button" class="btn sm" id="gmCs">' + esc(g('copyS')) + '</button><button type="button" class="btn sm" id="gmCb">' + esc(g('copyB')) + '</button><button type="button" class="btn sm" id="gmTo">' + esc(g('mailto')) + '</button></div></div>';
  }
  function copy(t) {
    var done = function () { X.toast(g('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb); else fb();
    function fb() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (e) {} a.remove(); }
  }
  function bindMail(root) {
    var s = root.querySelector('#gmS'), b = root.querySelector('#gmB'); if (!s) return;
    root.querySelector('#gmCs').onclick = function () { copy(s.value); };
    root.querySelector('#gmCb').onclick = function () { copy(b.value); };
    root.querySelector('#gmTo').onclick = function () { location.href = 'mailto:?subject=' + encodeURIComponent(s.value) + '&body=' + encodeURIComponent(b.value.slice(0, 1800)); };
  }

  function printCase(c) {
    var w = window.open('', '_blank'); if (!w) return;
    var r = function (l, v) { return v ? '<tr><th>' + esc(l) + '</th><td>' + esc(v).replace(/\n/g, '<br>') + '</td></tr>' : ''; };
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>' + esc(c.case_id) + '</title><style>body{font-family:"Noto Sans Arabic",system-ui,sans-serif;color:#1A1F2E;margin:28px;border-top:10px solid #7B1E8F;padding-top:14px}' +
      'h1{font-size:20px;margin:6px 0 2px}.l{color:#7B1E8F;font-weight:800;font-size:26px;direction:ltr;text-align:right}table{width:100%;border-collapse:collapse;margin-top:10px}th{width:24%;text-align:start;background:#F5EFF8;color:#5E1570;padding:7px 10px;vertical-align:top}td{padding:7px 10px;border-bottom:1px solid #E5E7EB}' +
      '.f{margin-top:24px;font-size:11px;color:#6B7280;display:flex;justify-content:space-between}</style></head><body><div class="l">MBCO</div><div style="color:#6B7280;font-size:12px;direction:ltr;text-align:right">Modern Bus Company Limited</div>' +
      '<h1>نموذج حالة توجيه وإرشاد · ' + esc(c.case_id) + '</h1><table>' +
      r('الموظف', c.emp_name + ' (' + c.emp_id + ')') + r('النوع', c.kind === 'case' ? 'حالة توجيه وإرشاد' : typeName(c.wtype)) + r('الحالة', stName(c.status)) + r('رفعها', c.by_name) + r('التصنيف', c.category) + r('الواقعة', datesTxt(c.days || c.incident_date, 'ar')) +
      r('الوصف', c.text) + r('رد الموظف', c.emp_reply) + r('الجلسة', c.session_at ? dmy(c.session_at) + ' · ' + c.session_place : '') + r('التأجيل', c.postpones ? c.postpones + ' مرة' : '') + r('رافض الحضور', c.refused) +
      r('أقوال الموظف', c.min_emp) + r('أقوال مقدّم البلاغ والشهود', c.min_rep) + r('التوجيه والتوصيات', c.min_guide) + r('النتيجة', c.verdict ? g('v_' + c.verdict) : '') + r('الإجراء', c.action ? g('a_' + c.action) : '') +
      r('سبب القرار', c.decision_note) + r('القرار بواسطة', c.decided_by ? c.decided_by + ' · ' + dmy(c.decided_at) : '') + r('مرجع HR', c.hr_ref) + r('الإيميل', c.mail_subject) +
      '</table><table>' + (c.log || []).map(function (x) { return '<tr><th>' + esc(dmy(x.at)) + '</th><td>' + esc(x.event) + (x.by ? ' · ' + esc(x.by) : '') + '</td></tr>'; }).join('') + '</table>' +
      '<div class="f"><span>إدارة العمليات · حافلات مكة</span><span>' + esc(today()) + '</span></div><script>setTimeout(function(){print()},400)<\/script></body></html>');
    w.document.close();
  }

  /* ---------- الإيميل الإداري ---------- */
  function drawMail(B) {
    var M = G.mail, D = G.data, T = ['ABS_HR', 'ABS_NOTICE', 'TASK_INS', 'TASK_SUP'];
    M.wtype = M.wtype || 'ABS_NOTICE'; M.days = M.days || []; M.sent = M.sent || today();
    if (M.sick === undefined) M.sick = true;
    var p = person(M.emp), L = p ? ladder(p.id, M.wtype, M.sent) : null;
    var h = '<div class="gdmailwrap"><aside class="card gdside"><label class="field">' + esc(g('emp')) + '<select class="input" id="gmE"><option value="">' + esc(g('pickEmp')) + '</option>' +
      D.people.map(function (x) { return '<option value="' + esc(x.id) + '"' + (M.emp === x.id ? ' selected' : '') + '>' + esc(x.name) + ' · ' + esc(x.id) + '</option>'; }).join('') + '</select></label>' +
      '<fieldset class="gdfs"><legend>' + esc(g('wtype')) + '</legend>' + T.map(function (t) {
        var k = (D.types[t] || {}).kind; return '<label class="gdopt' + (M.wtype === t ? ' on' : '') + '"><input type="radio" name="gmT" value="' + t + '"' + (M.wtype === t ? ' checked' : '') + '> ' + esc(typeName(t)) + ' <span class="tag ' + (k === 'hr' ? 'b-bad' : 'b-accent') + '">' + (k === 'hr' ? 'HR · EN' : esc(g('kind_warn'))) + '</span></label>'; }).join('') + '</fieldset>';
    if (L) {
      var C = D.cfg || { maxWarn: 3 };
      h += '<div><b class="gdsm">' + esc(g('ladder')) + '</b><div class="gdlad">';
      if ((D.types[M.wtype] || {}).kind === 'hr') h += '<span class="on">HR #' + L.n + '</span>';
      else { for (var i = 1; i <= C.maxWarn; i++) { var pv = L.prev[i - 1]; h += '<span class="' + (pv ? 'done' : L.next === 'warn' && L.n === i ? 'on' : '') + '">' + esc(g('ord')[i] || i) + (pv ? '<small>' + esc(dmy(pv.d)) + '</small>' : '') + '</span>'; } h += '<span class="' + (L.next === 'hr' ? 'on' : '') + '">HR</span>'; }
      h += '</div><p class="muted gdsm">' + esc((D.types[M.wtype] || {}).kind === 'hr' ? g('hrDirect') : L.next === 'hr' ? g('repeatHr') : g('nextWarn') + ' ' + (g('ord')[L.n] || '')) + (L.old ? ' · ' + L.old + ' ' + esc(g('expired')) : '') + '</p></div>';
    }
    h += '<label class="field">' + esc(g('days')) + '<span class="gdrow"><input class="input" type="date" id="gmD" max="' + today() + '"><button type="button" class="btn sm" id="gmDa">' + esc(g('addDay')) + '</button></span></label>' +
      '<div class="gdchips">' + M.days.map(function (d) { return '<button type="button" class="tag b-accent" data-d="' + d + '">' + esc(dmy(d)) + ' ✕</button>'; }).join('') + '</div>' +
      (M.wtype === 'ABS_NOTICE' ? '<label class="gdopt"><input type="checkbox" id="gmSick"' + (M.sick ? ' checked' : '') + '> ' + esc(g('sick')) + '</label>' : '') +
      (M.wtype === 'TASK_INS' ? '<label class="field">' + esc(g('pct')) + '<input class="input" type="number" min="0" max="100" id="gmP" value="' + esc(M.pct || 0) + '"></label>' : '') +
      (/TASK|REPEAT/.test(M.wtype) || (L && L.tpl === 'REPEAT_HR') ? '<label class="field">' + esc(g('details')) + '<textarea class="input gdta" id="gmX" rows="4">' + esc(M.details || '') + '</textarea></label>' : '') +
      '<label class="field">' + esc(g('sentOn')) + '<input class="input" type="date" id="gmSd" value="' + esc(M.sent) + '" max="' + today() + '"></label></aside>';
    var mail = p && L && M.days.length ? mailFor(p, L, M) : null;
    if (mail && !M.dirty) { M.subject = mail.subject; M.body = mail.body; }
    h += '<section class="card gdprev">' + (mail ? mailBox(M.subject, M.body, false) + '<div class="toolbar"><button type="button" class="btn sm" id="gmR">' + esc(g('refill')) + '</button><span class="spacer"></span><button type="button" class="btn primary" id="gmOk">' + esc(g('record')) + '</button></div><p class="muted gdsm">' + esc(g('recNote')) + '</p>'
      : '<div class="ctlmsg"><p>' + esc(g('pickEmp')) + ' · ' + esc(g('days')) + '</p></div>') + '</section></div>';
    B.innerHTML = h;
    var redraw = function () { drawMail(B); };
    document.getElementById('gmE').onchange = function () { M.emp = this.value; M.dirty = false; redraw(); };
    B.querySelectorAll('input[name=gmT]').forEach(function (r) { r.onchange = function () { M.wtype = this.value; M.dirty = false; redraw(); }; });
    document.getElementById('gmDa').onclick = function () { var d = val('gmD'); if (d && M.days.indexOf(d) < 0) { M.days.push(d); M.days.sort(); M.dirty = false; redraw(); } };
    B.querySelectorAll('.gdchips [data-d]').forEach(function (b) { b.onclick = function () { M.days = M.days.filter(function (d) { return d !== b.getAttribute('data-d'); }); M.dirty = false; redraw(); }; });
    var on = function (id, k, f) { var e = document.getElementById(id); if (e) e.onchange = function () { M[k] = f ? f(e) : e.value; M.dirty = false; redraw(); }; };
    on('gmSick', 'sick', function (e) { return e.checked; }); on('gmP', 'pct'); on('gmX', 'details'); on('gmSd', 'sent');
    if (!mail) return;
    bindMail(B);
    document.getElementById('gmS').oninput = function () { M.subject = this.value; M.dirty = true; };
    document.getElementById('gmB').oninput = function () { M.body = this.value; M.dirty = true; };
    document.getElementById('gmR').onclick = function () { M.dirty = false; redraw(); };
    document.getElementById('gmOk').onclick = function () {
      var b = this; b.disabled = true;
      op({ op: 'mail', emp: M.emp, wtype: M.wtype, days: M.days.join(','), sent: M.sent, subject: M.subject, body: M.body, details: M.details || '', expect: L.next + ':' + L.n }, '✓ ' + g('record').replace('✓ ', ''))
        .then(function () { G.mail = { wtype: M.wtype }; load(); }, function () { b.disabled = false; });
    };
  }

  /* ---------- سجل الموظف ---------- */
  function drawRec(B) {
    var D = G.data, p = person(G.rec), h = '<div class="card"><label class="field">' + esc(g('emp')) + '<select class="input" id="grE"><option value="">' + esc(g('pickEmp')) + '</option>' +
      D.people.map(function (x) { return '<option value="' + esc(x.id) + '"' + (G.rec === x.id ? ' selected' : '') + '>' + esc(x.name) + ' · ' + esc(x.id) + '</option>'; }).join('') + '</select></label>';
    if (p) {
      var mine = (D.cases || []).filter(function (c) { return c.emp_id === p.id; });
      h += '<h3>' + esc(g('rec_types')) + '</h3><div class="kpis k4">' + ['ABS_HR', 'ABS_NOTICE', 'TASK_INS', 'TASK_SUP'].map(function (t) {
        var L = ladder(p.id, t, today()), hr = (D.types[t] || {}).kind === 'hr';
        return '<div class="kpi ' + (L.next === 'hr' && !hr ? 'bad' : L.prev.length ? 'warn' : '') + '"><span class="l">' + esc(typeName(t)) + '</span><span class="v num">' + (hr ? L.hrN - 1 : L.prev.length + '/' + ((D.cfg || {}).maxWarn || 3)) + '</span>' +
          '<small class="muted">' + esc(hr ? 'HR' : L.next === 'hr' ? g('nextHr') : g('nextWarn') + ' ' + (g('ord')[L.n] || '')) + '</small></div>'; }).join('') + '</div>';
      h += '<h3>' + esc(g('rec_all')) + ' (' + mine.length + ')</h3><div class="tblwrap"><table class="tbl twrap"><thead><tr>' + ['c_id', 'c_kind', 'c_cat', 'c_inc', 'c_st', 'c_info'].map(function (k) { return '<th>' + esc(g(k)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        (mine.length ? mine.sort(function (a, b) { return sentD(b).localeCompare(sentD(a)); }).map(function (c) {
          var exp = c.kind === 'warn' && sentD(c) < addDays(today(), -((D.cfg || {}).win || 183));
          return '<tr><td class="b ltr">' + esc(c.case_id) + '</td><td>' + kindTag(c) + '</td><td>' + esc(c.kind === 'case' ? c.category : typeName(c.wtype)) + '</td><td class="num">' + esc(datesTxt(c.days || c.incident_date, X.lang() === 'en' ? 'en' : 'ar')) + '</td><td><span class="tag ' + TONE[c.status] + '">' + esc(stName(c.status)) + '</span>' + (exp ? ' <span class="tag b-muted">' + esc(g('expired')) + '</span>' : '') + '</td><td class="num">' + infoCell(c) + '</td></tr>';
        }).join('') : '<tr><td colspan="6" class="muted">' + esc(g('none')) + '</td></tr>') + '</tbody></table></div>';
    }
    B.innerHTML = h + '</div>';
    document.getElementById('grE').onchange = function () { G.rec = this.value; drawRec(B); };
  }

  /* ---------- الإحصائيات ---------- */
  function bars(m, label) {
    var K = Object.keys(m), mx = Math.max.apply(null, K.map(function (k) { return m[k]; }).concat([1]));
    return K.length ? '<div class="gdbars">' + K.map(function (k) { return '<span>' + esc(label ? label(k) : k) + '</span><span class="gdbar"><i style="width:' + Math.round(m[k] / mx * 100) + '%"></i></span><b class="num">' + m[k] + '</b>'; }).join('') + '</div>' : '<p class="muted">' + esc(g('none')) + '</p>';
  }
  function drawStats(B) {
    var all = (G.data.cases || []).filter(function (c) { return c.status !== 'dropped'; }), by = function (f) { var o = {}; all.forEach(function (c) { var k = f(c); if (k) o[k] = (o[k] || 0) + 1; }); return o; };
    var months = by(function (c) { return sentD(c).slice(0, 7); }), mk = Object.keys(months).sort().slice(-6), m6 = {}; mk.forEach(function (k) { m6[k] = months[k]; });
    var cats = by(function (c) { return c.kind === 'case' ? c.category : ''; }), top = {}; Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).slice(0, 6).forEach(function (k) { top[k] = cats[k]; });
    B.innerHTML = '<div class="gdgrid2"><div class="card"><h2>' + esc(g('st_month')) + '</h2>' + bars(m6) + '</div><div class="card"><h2>' + esc(g('st_type')) + '</h2>' + bars(by(function (c) { return c.wtype; }), typeName) + '</div>' +
      '<div class="card"><h2>' + esc(g('st_status')) + '</h2>' + bars(by(function (c) { return c.status; }), stName) + '</div><div class="card"><h2>' + esc(g('st_cat')) + '</h2>' + bars(top) + '</div></div>';
  }

  window.MBCO_GUIDE = { render: render, _t: { datesTxt: datesTxt, dayAr: dayAr, ladder: ladder, mailFor: mailFor, G: G } };
})();

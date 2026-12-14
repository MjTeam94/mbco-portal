/* MBCO – تشغيل رمضان (2.24) · لوحة الموسم + روستر رمضان + التقارير (يومي · أسبوعي · الموسم كامل)
   البيانات من بوت الموسم عبر الـ Hub (action: ramadan) · تستدعيها app.js عبر MBCO_RAMADAN.render */
(function () {
  'use strict';
  var X = null, R = { tab: 'dash', per: 'season', from: '', to: '', data: null, rep: { kind: 'daily', day: '', week: 1, data: null }, roster: null };

  var TXT = {
    ar: {
      t_dash: 'لوحة الموسم', t_roster: 'روستر رمضان', t_rep: 'التقارير', p_today: 'اليوم', p_yday: 'أمس', p_7: 'آخر 7 أيام', p_season: 'الموسم كامل', p_custom: 'فترة', refresh: 'تحديث',
      season: 'رمضان 1448', dayOf: 'اليوم {n} من {m}', before: 'يبدأ الموسم بعد {n} يوم ({d})', after: 'انتهى الموسم ({d})', period: 'الفترة',
      k_standby: 'حافلات احتياط مسجّلة', k_dispatch: 'تشغيل حافلات احتياط', k_route: 'تغيير المسار يدوياً', k_peak: 'أوقات الذروة', k_att: 'الحضور', k_visit: 'زيارات الهيئة أو ممثلها', k_note: 'ملاحظات تشغيلية', k_ot: 'ساعات إضافية معتمدة',
      times: 'مرة', hrs: 'ساعة', min: 'د', pend: 'بانتظار', abs: 'غياب', late: 'تأخير', shifts: 'وردية',
      bySite: 'حسب الموقع', site: 'الموقع', team: 'الفريق', c_shifts: 'ورديات', c_sb: 'احتياط', c_dp: 'تشغيل', c_rc: 'تغيير مسار', c_pk: 'الذروة', c_nt: 'ملاحظات', c_vs: 'زيارات', c_pr: 'حضور', c_ab: 'غياب', c_ot: 'إضافي (س)', total: 'الإجمالي',
      ext: 'خارجي', ours: 'تبعنا', extStaff: 'موظفين', peakSite: 'مجموع أوقات الذروة حسب الموقع', peakHour: 'بداية الذروة حسب الساعة', daily: 'النشاط اليومي', dailyNote: 'تشغيل احتياط + تغيير مسار + ملاحظات في كل يوم',
      att: 'الحضور والغياب', present: 'حاضر', absent: 'غائب', lateS: 'متأخر', rate: 'نسبة الحضور', absList: 'الغياب والتأخير حسب الموظف', emp: 'الموظف', days: 'الأيام',
      notes: 'ملخص الملاحظات التشغيلية', latest: 'أحدث الملاحظات', at: 'الوقت', cat: 'التصنيف', text: 'الملاحظة', by: 'المشرف',
      visits: 'زيارات موظف الهيئة أو ممثلها', party: 'الجهة', person: 'الزائر', ot: 'الساعات الإضافية', approved: 'معتمد', pending: 'بانتظار الاعتماد', rejected: 'مرفوض', reason: 'السبب', hours: 'الساعات', status: 'الحالة',
      routes: 'تغييرات المسار', dispatches: 'تشغيل حافلات الاحتياط', bus: 'الحافلة', from: 'من', to: 'إلى', route: 'المسار',
      open: 'ورديات مفتوحة الحين', none: 'ما فيه بيانات في الفترة', loading: 'جاري التحميل…', ot_sup: 'بانتظار المشرف', ot_adm: 'بانتظار الإدارة',
      r_daily: 'يومي', r_weekly: 'أسبوعي', r_season: 'الموسم كامل', r_week: 'الأسبوع', r_day: 'اليوم', show: 'عرض التقرير', print: 'طباعة / PDF',
      r_title: 'تقرير تشغيل رمضان', r_sub: 'إدارة العمليات · فريق التذاكر والمحطات', r_kpis: 'المؤشرات الرئيسية', r_gen: 'أُنشئ',
      ro_note: 'الروستر من «جدول الشفتات» لأيام الموسم. للتعديل افتح جدول الشفتات.', ro_missing: 'أيام الموسم مو موجودة في الروستر بعد. أضفها من «جدول الشفتات» بورديات رمضان.', legend: 'الرموز',
      lastN: 'آخر 15', lastN20: 'آخر 20',
      noLink: 'نظام تشغيل رمضان غير مربوط بعد (URL_RMD / KEY_RMD في الـ Hub).'
    },
    en: {
      t_dash: 'Season dashboard', t_roster: 'Ramadan roster', t_rep: 'Reports', p_today: 'Today', p_yday: 'Yesterday', p_7: 'Last 7 days', p_season: 'Whole season', p_custom: 'Period', refresh: 'Refresh',
      season: 'Ramadan 1448', dayOf: 'Day {n} of {m}', before: 'Season starts in {n} days ({d})', after: 'Season ended ({d})', period: 'Period',
      k_standby: 'Standby buses registered', k_dispatch: 'Standby buses dispatched', k_route: 'Manual route changes', k_peak: 'Peak times', k_att: 'Attendance', k_visit: 'RCMC visits', k_note: 'Operation notes', k_ot: 'Approved overtime',
      times: 'times', hrs: 'h', min: 'm', pend: 'pending', abs: 'absent', late: 'late', shifts: 'shifts',
      bySite: 'By site', site: 'Site', team: 'Team', c_shifts: 'Shifts', c_sb: 'Standby', c_dp: 'Dispatched', c_rc: 'Route chg.', c_pk: 'Peak', c_nt: 'Notes', c_vs: 'Visits', c_pr: 'Present', c_ab: 'Absent', c_ot: 'OT (h)', total: 'Total',
      ext: 'external', ours: 'ours', extStaff: 'staff', peakSite: 'Total peak time by site', peakHour: 'Peak start by hour', daily: 'Daily activity', dailyNote: 'Dispatches + route changes + notes per day',
      att: 'Attendance', present: 'Present', absent: 'Absent', lateS: 'Late', rate: 'Attendance rate', absList: 'Absence & lateness by employee', emp: 'Employee', days: 'Days',
      notes: 'Operation notes summary', latest: 'Latest notes', at: 'Time', cat: 'Category', text: 'Note', by: 'Supervisor',
      visits: 'RCMC staff / representative visits', party: 'Party', person: 'Visitor', ot: 'Overtime', approved: 'Approved', pending: 'Pending', rejected: 'Rejected', reason: 'Reason', hours: 'Hours', status: 'Status',
      routes: 'Route changes', dispatches: 'Standby dispatches', bus: 'Bus', from: 'From', to: 'To', route: 'Route',
      open: 'Shifts open now', none: 'No data in this period', loading: 'Loading…', ot_sup: 'Awaiting supervisor', ot_adm: 'Awaiting management',
      r_daily: 'Daily', r_weekly: 'Weekly', r_season: 'Whole season', r_week: 'Week', r_day: 'Day', show: 'Show report', print: 'Print / PDF',
      r_title: 'Ramadan Operations Report', r_sub: 'Operations · Enforcement & Stations', r_kpis: 'Key indicators', r_gen: 'Generated',
      ro_note: 'From the roster for the season days. Edit it in Roster.', ro_missing: 'Season days are not in the roster yet. Add them in Roster with Ramadan shifts.', legend: 'Codes',
      lastN: 'last 15', lastN20: 'last 20',
      noLink: 'Ramadan system is not connected yet (URL_RMD / KEY_RMD in the Hub).'
    }
  };
  var L = function () { return X && X.lang() === 'en' ? 'en' : 'ar'; };
  var g = function (k, o) { var s = (TXT[L()][k] || TXT.ar[k] || k); if (o) Object.keys(o).forEach(function (x) { s = s.replace('{' + x + '}', o[x]); }); return s; };
  var esc = function (s) { return X.esc(s == null ? '' : s); };
  var fmt = function (n) { return n == null || n === '' ? '—' : Number(n).toLocaleString('en-US'); };
  var hm = function (m) { m = Number(m || 0); var h = Math.floor(m / 60), r = m % 60; return h ? h + ':' + ('0' + r).slice(-2) : r + ' ' + g('min'); };
  var siteName = function (s) { return L() === 'en' && s.en ? s.en : s.site; };
  function today() { return new Date(Date.now() + 3 * 3600e3 - 6 * 3600e3).toISOString().slice(0, 10); }
  function addD(d, n) { var p = d.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
  function dayDiff(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }

  /* ---------------- الهيكل ---------------- */
  function render(el, ctx) {
    X = ctx; R.el = el;
    el.innerHTML = '<div class="toolbar noprint rmdtabs"><div class="seg" id="rmTabs">' + ['dash', 'roster', 'rep'].map(function (t) { return '<button type="button" data-rt="' + t + '"' + (R.tab === t ? ' class="on"' : '') + '>' + esc(g('t_' + t)) + '</button>'; }).join('') + '</div></div><div id="rmBody"></div>';
    el.querySelector('#rmTabs').addEventListener('click', function (e) { var b = e.target.closest('[data-rt]'); if (!b) return; R.tab = b.getAttribute('data-rt'); render(el, ctx); });
    if (R.tab === 'roster') return loadRoster();
    if (R.tab === 'rep') return drawRepTool();
    return loadDash();
  }
  function body() { return R.el.querySelector('#rmBody'); }
  function loading() { body().innerHTML = '<div class="loading"><span class="spin"></span> ' + esc(g('loading')) + '</div>'; }
  function fail(e) {
    var m = X.errText ? X.errText(e) : String(e && e.message || e);
    body().innerHTML = '<div class="card"><p class="empty">' + esc(/غير مربوط|not connected/.test(m) ? g('noLink') + ' · ' + m : m) + '</p></div>';
  }

  /* ---------------- الفترة ---------------- */
  function range() {
    var S = (R.data && R.data.season) || null, t = today();
    if (R.per === 'today') return { from: t, to: t };
    if (R.per === 'yday') return { from: addD(t, -1), to: addD(t, -1) };
    if (R.per === '7') return { from: addD(t, -6), to: t };
    if (R.per === 'custom' && R.from && R.to) return { from: R.from, to: R.to };
    return { from: '', to: '' };   // الموسم كامل (الـ Hub يحدده)
  }
  function perBar() {
    return '<div class="toolbar noprint"><div class="seg" id="rmPer">' + ['today', 'yday', '7', 'season', 'custom'].map(function (p) { return '<button type="button" data-p="' + p + '"' + (R.per === p ? ' class="on"' : '') + '>' + esc(g(p === '7' ? 'p_7' : 'p_' + p)) + '</button>'; }).join('') + '</div>' +
      (R.per === 'custom' ? '<input type="date" class="input" id="rmFrom" value="' + esc(R.from) + '"> <input type="date" class="input" id="rmTo" value="' + esc(R.to) + '">' : '') +
      '<span class="spacer"></span><button type="button" class="btn sm" id="rmRef">↻ ' + esc(g('refresh')) + '</button></div>';
  }
  function bindPer() {
    var b = body();
    b.querySelector('#rmPer').addEventListener('click', function (e) { var x = e.target.closest('[data-p]'); if (!x) return; R.per = x.getAttribute('data-p'); if (R.per === 'custom' && !R.from) { R.from = (R.data && R.data.from) || today(); R.to = (R.data && R.data.to) || today(); } loadDash(); });
    var f = b.querySelector('#rmFrom'), t = b.querySelector('#rmTo');
    if (f) [f, t].forEach(function (i) { i.addEventListener('change', function () { R.from = f.value; R.to = t.value; if (R.from && R.to) loadDash(); }); });
    b.querySelector('#rmRef').addEventListener('click', function () { loadDash(true); });
  }

  /* ---------------- لوحة الموسم ---------------- */
  function loadDash(fresh) {
    loading();
    var r = range();
    X.api('ramadan', { from: r.from, to: r.to, fresh: !!fresh }).then(function (j) { R.data = j.data; drawDash(); }).catch(fail);
  }
  function seasonLine(D) {
    var S = D.season, t = today();
    var s = S.day ? g('dayOf', { n: S.day, m: S.length }) : t < S.from ? g('before', { n: dayDiff(t, S.from), d: S.from }) : g('after', { d: S.to });
    return '🌙 <b>' + esc(g('season')) + '</b> · ' + esc(s) + ' <span class="muted">· ' + esc(g('period')) + ': <span class="ltr num">' + esc(D.from) + (D.to !== D.from ? ' → ' + esc(D.to) : '') + '</span></span>';
  }
  function kpiTiles(D) {
    var K = D.kpi;
    var t = [
      ['k_standby', fmt(K.standby), '', ''], ['k_dispatch', fmt(K.dispatch), 'accent', ''], ['k_route', fmt(K.route), 'warn', ''],
      ['k_peak', fmt(K.peaks) + ' <small>' + esc(g('times')) + '</small>', 'bad', hm(K.peakMin)],
      ['k_att', K.attRate == null ? '—' : K.attRate + '%', K.attRate != null && K.attRate < 90 ? 'warn' : 'ok', g('abs') + ' ' + fmt(K.absent) + ' · ' + g('late') + ' ' + fmt(K.late)],
      ['k_visit', fmt(K.visits), '', ''], ['k_note', fmt(K.notes), '', ''],
      ['k_ot', fmt(K.otApproved) + ' <small>' + esc(g('hrs')) + '</small>', '', K.otPending ? g('pend') + ' ' + fmt(K.otPending) + ' ' + g('hrs') : '']
    ];
    return '<div class="kpis k4 rmkpis">' + t.map(function (k) { return '<div class="kpi ' + k[2] + '"><span class="l">' + esc(g(k[0])) + '</span><span class="v num">' + k[1] + '</span>' + (k[3] ? '<span class="l">' + esc(k[3]) + '</span>' : '') + '</div>'; }).join('') + '</div>';
  }
  function siteTable(D) {
    var cols = ['c_shifts', 'c_sb', 'c_dp', 'c_rc', 'c_pk', 'c_nt', 'c_vs', 'c_pr', 'c_ab', 'c_ot'], keys = ['shifts', 'standby', 'dispatch', 'route', 'peakMin', 'notes', 'visits', 'present', 'absent', 'ot'];
    var tot = {}; keys.forEach(function (k) { tot[k] = D.bySite.reduce(function (a, s) { return a + Number(s[k] || 0); }, 0); });
    var cell = function (s, k) { return k === 'peakMin' ? hm(s[k]) : (k === 'present' && s.owner === 'external') ? (s.extStaff ? fmt(s.extStaff) + ' <small class="muted">' + esc(g('extStaff')) + '</small>' : '—') : (s.owner === 'external' && /^(absent|ot)$/.test(k)) ? '—' : fmt(s[k]); };
    return '<div class="tblwrap"><table class="tbl rmtbl"><thead><tr><th>' + esc(g('site')) + '</th>' + cols.map(function (c) { return '<th>' + esc(g(c)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      D.bySite.map(function (s) { return '<tr><td><b>' + esc(siteName(s)) + '</b>' + (s.owner === 'external' ? ' <span class="rmext">' + esc(s.ownerName || g('ext')) + '</span>' : '') + '</td>' + keys.map(function (k) { return '<td class="num">' + cell(s, k) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody><tfoot><tr><td>' + esc(g('total')) + '</td>' + keys.map(function (k) { return '<td class="num">' + (k === 'peakMin' ? hm(tot[k]) : fmt(Math.round(tot[k] * 10) / 10)) + '</td>'; }).join('') + '</tr></tfoot></table></div>';
  }
  function hbars(items, val, lab, f) {
    var mx = Math.max.apply(null, [1].concat(items.map(val)));
    return '<div class="rmbars">' + items.map(function (x) { return '<div class="rmbar"><span class="l">' + lab(x) + '</span><span class="t"><i style="width:' + (val(x) / mx * 100).toFixed(1) + '%"></i></span><span class="v num">' + f(x) + '</span></div>'; }).join('') + '</div>';
  }
  function vbars(items, val, lab, tip, hl) {
    var mx = Math.max.apply(null, [1].concat(items.map(val)));
    return '<div class="rmcols">' + items.map(function (x, i) { var v = val(x); return '<div class="rmcol' + (hl && hl(x) ? ' on' : '') + '" title="' + esc(tip(x)) + '"><span class="v num">' + (v ? v : '') + '</span><i style="height:' + Math.max(v ? 3 : 0, v / mx * 100).toFixed(1) + '%"></i><span class="l">' + lab(x, i) + '</span></div>'; }).join('') + '</div>';
  }
  function card(title, inner, extra) { return '<div class="card"><div class="chead"><span class="bar4"></span><h2>' + esc(title) + '</h2>' + (extra || '') + '</div>' + inner + '</div>'; }
  function table(head, rows) {
    if (!rows.length) return '<p class="empty">' + esc(g('none')) + '</p>';
    return '<div class="tblwrap"><table class="tbl rmtbl"><thead><tr>' + head.map(function (h) { return '<th>' + esc(g(h)) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function otStatus(s) { return s === 'approved' ? g('approved') : s === 'rejected' ? g('rejected') : s === 'pending_sup' ? g('ot_sup') : g('ot_adm'); }

  function sections(D, rep) {
    var h = '';
    h += card(g('bySite'), siteTable(D));
    var pk = D.bySite.filter(function (s) { return s.peakMin; });
    h += '<div class="rmgrid2">' + card(g('peakSite'), pk.length ? hbars(pk.sort(function (a, b) { return b.peakMin - a.peakMin; }), function (s) { return s.peakMin; }, function (s) { return esc(siteName(s)); }, function (s) { return hm(s.peakMin) + ' · ' + s.peaks + ' ' + g('times'); }) : '<p class="empty">' + esc(g('none')) + '</p>') +
      card(g('peakHour'), D.kpi.peaks ? vbars(D.peakHours.filter(function (x) { return x.h >= 6 || x.n; }), function (x) { return x.n; }, function (x) { return String(x.h); }, function (x) { return x.h + ':00 · ' + x.n + ' · ' + hm(x.min); }) : '<p class="empty">' + esc(g('none')) + '</p>') + '</div>';
    if (D.daily.length > 1) h += card(g('daily'), vbars(D.daily, function (x) { return x.dispatch + x.route + x.notes; }, function (x) { return String(x.n > 0 ? x.n : x.d.slice(8)); }, function (x) { return x.d + ' · ' + g('c_dp') + ' ' + x.dispatch + ' · ' + g('c_rc') + ' ' + x.route + ' · ' + g('c_nt') + ' ' + x.notes + ' · ' + g('c_pk') + ' ' + hm(x.peakMin); }, function (x) { return x.d === today(); }) + '<p class="muted rmsm">' + esc(g('dailyNote')) + '</p>');
    var K = D.kpi;
    h += card(g('att'), '<div class="kpis k4"><div class="kpi ok"><span class="l">' + esc(g('present')) + '</span><span class="v num">' + fmt(K.present) + '</span></div><div class="kpi bad"><span class="l">' + esc(g('absent')) + '</span><span class="v num">' + fmt(K.absent) + '</span></div><div class="kpi warn"><span class="l">' + esc(g('lateS')) + '</span><span class="v num">' + fmt(K.late) + '</span></div><div class="kpi"><span class="l">' + esc(g('rate')) + '</span><span class="v num">' + (K.attRate == null ? '—' : K.attRate + '%') + '</span></div></div>' +
      '<h3>' + esc(g('absList')) + '</h3>' + table(['emp', 'absent', 'lateS', 'days'], D.absentees.map(function (a) { return [esc(a.name) + ' <span class="muted num">' + esc(a.id) + '</span>', '<span class="num">' + a.absent + '</span>', '<span class="num">' + a.late + '</span>', '<span class="ltr num rmsm">' + esc(a.dates.join('، ')) + '</span>']; })));
    var cats = Object.keys(D.noteCats).sort(function (a, b) { return D.noteCats[b] - D.noteCats[a]; });
    h += card(g('notes'), (cats.length ? '<div class="chips rmchips">' + cats.map(function (c) { return '<span class="chip">' + esc(c) + ' <b class="num">' + D.noteCats[c] + '</b></span>'; }).join('') + '</div>' : '') +
      '<h3>' + esc(g('latest')) + '</h3>' + table(['at', 'site', 'cat', 'text', 'by'], D.notes.slice(0, rep ? 25 : 20).map(function (n) { return ['<span class="ltr num rmsm">' + esc(n.at.slice(5, 16)) + '</span>', esc(n.site), esc(n.cat), esc(n.text) + (n.photo ? ' 📷' : ''), esc(n.by)]; })));
    h += card(g('visits') + ' (' + D.visits.length + ')' + (D.visits.length > 20 ? ' · ' + g('lastN20') : ''), table(['at', 'site', 'party', 'person', 'text'], D.visits.slice(0, 20).map(function (v) { return ['<span class="ltr num rmsm">' + esc(v.at.slice(5, 16)) + '</span>', esc(v.site), esc(v.party), esc(v.person), esc(v.text)]; })));
    h += card(g('ot'), table(['emp', 'approved', 'pending', 'rejected'], D.otByEmp.map(function (o) { return [esc(o.name) + ' <span class="muted num">' + esc(o.id) + '</span>', '<b class="num">' + o.approved + '</b>', '<span class="num">' + o.pending + '</span>', '<span class="num">' + o.rejected + '</span>']; })) +
      (D.otPending.length ? '<h3>' + esc(g('pending')) + ' (' + D.otPending.length + ')</h3>' + table(['at', 'site', 'emp', 'hours', 'reason', 'status'], D.otPending.map(function (o) { return ['<span class="ltr num rmsm">' + esc(o.d) + '</span>', esc(o.site), esc(o.emp), '<span class="num">' + o.hours + '</span>', esc(o.reason), esc(otStatus(o.status))]; })) : ''));
    h += '<div class="rmgrid2">' + card(g('routes') + ' (' + D.routes.length + ')' + (D.routes.length > 15 ? ' · ' + g('lastN') : ''), table(['at', 'site', 'bus', 'from', 'to', 'reason'], D.routes.slice(-15).reverse().map(function (r) { return ['<span class="ltr num rmsm">' + esc(r.at.slice(5, 16)) + '</span>', esc(r.site), '<span class="num">' + esc(r.bus) + '</span>', esc(r.from), esc(r.to), esc(r.why)]; }))) +
      card(g('dispatches') + ' (' + D.dispatches.length + ')' + (D.dispatches.length > 15 ? ' · ' + g('lastN') : ''), table(['at', 'site', 'bus', 'route', 'reason'], D.dispatches.slice(-15).reverse().map(function (r) { return ['<span class="ltr num rmsm">' + esc(r.at.slice(5, 16)) + '</span>', esc(r.site), '<span class="num">' + esc(r.bus) + '</span>', esc(r.route), esc(r.why)]; }))) + '</div>';
    return h;
  }
  function drawDash() {
    var D = R.data;
    var h = perBar() + '<div class="card rmhead"><p>' + seasonLine(D) + '</p>' + kpiTiles(D) +
      (D.open.length ? '<p class="rmopen">🟢 ' + esc(g('open')) + ': ' + D.open.map(function (o) { return esc(o.site) + ' · ' + esc(o.by) + ' <span class="ltr num">' + esc(o.since.slice(11, 16)) + '</span>'; }).join(' · ') + '</p>' : '') + '</div>' + sections(D, false);
    body().innerHTML = '<div class="rmwrap">' + h + '</div>';
    bindPer();
  }

  /* ---------------- روستر رمضان ---------------- */
  function loadRoster() {
    loading();
    X.api('ramadan', { roster: true }).then(function (j) { R.data = R.data || j.data; R.roster = j.data.roster; drawRoster(j.data); }).catch(fail);
  }
  function drawRoster(D) {
    var RO = D.roster || {};
    if (RO.error) return fail(new Error(RO.error));
    if (!RO.days || !RO.days.length) { body().innerHTML = '<div class="card"><p>' + seasonLine(D) + '</p><p class="empty">' + esc(g('ro_missing')) + '</p></div>'; return; }
    var sh = RO.shifts || {}, teams = {};
    RO.rows.forEach(function (r) { (teams[r.team] = teams[r.team] || []).push(r); });
    var head = '<tr><th class="rmname">' + esc(g('emp')) + '</th>' + RO.days.map(function (d, i) { return '<th class="num"><span>' + (i + 1) + '</span><small>' + d.slice(8) + '/' + d.slice(5, 7) + '</small></th>'; }).join('') + '<th>' + esc(g('days')) + '</th></tr>';
    var rows = '';
    ['ADM', 'ENF', 'STN'].concat(Object.keys(teams).filter(function (t) { return ['ADM', 'ENF', 'STN'].indexOf(t) < 0; })).forEach(function (t) {
      if (!teams[t]) return;
      rows += '<tr class="rmteam"><td class="rmname">' + esc(t === 'ADM' ? (L() === 'en' ? 'Administration' : 'الإدارة') : t === 'ENF' ? (L() === 'en' ? 'Enforcement' : 'التذاكر') : t === 'STN' ? (L() === 'en' ? 'Stations' : 'المحطات') : t) + ' (' + teams[t].length + ')</td><td colspan="' + (RO.days.length + 1) + '"></td></tr>';
      teams[t].forEach(function (r) {
        var work = r.codes.filter(function (c) { return sh[c] && sh[c].kind === 'WORK'; }).length;
        rows += '<tr><td class="rmname">' + esc(r.name) + ' <span class="muted num">' + esc(r.id) + '</span></td>' + r.codes.map(function (c) {
          var s = sh[c] || {}; return '<td class="rmc' + (s.kind === 'OFF' ? ' off' : s.kind === 'LEAVE' ? ' lv' : '') + '" style="' + (s.color ? 'background:' + esc(s.color) + ';color:#222' : '') + '" title="' + esc((s.name || c) + (s.start ? ' ' + s.start + '–' + s.end : '')) + '">' + esc(c) + '</td>';
        }).join('') + '<td class="num"><b>' + work + '</b></td></tr>';
      });
    });
    var leg = Object.keys(sh).filter(function (c) { return RO.rows.some(function (r) { return r.codes.indexOf(c) >= 0; }); }).map(function (c) { var s = sh[c]; return '<span class="chip" style="' + (s.color ? 'background:' + esc(s.color) + ';color:#222' : '') + '"><b>' + esc(c) + '</b> ' + esc(s.name) + (s.start ? ' <span class="ltr num">' + esc(s.start) + '–' + esc(s.end) + '</span>' : '') + '</span>'; }).join('');
    body().innerHTML = '<div class="rmwrap"><div class="card"><p>' + seasonLine(D) + '</p><div class="chips">' + leg + '</div><p class="muted rmsm">' + esc(g('ro_note')) + '</p>' +
      '<div class="tblwrap rmros"><table class="tbl"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div></div></div>';
  }

  /* ---------------- التقارير ---------------- */
  function repRange(S) {
    var k = R.rep.kind;
    if (k === 'season') return { from: S.from, to: S.to };
    if (k === 'weekly') { var f = addD(S.from, (R.rep.week - 1) * 7), t = addD(f, 6); return { from: f, to: t > S.to ? S.to : t }; }
    var d = R.rep.day || (S.day ? today() : S.from); return { from: d, to: d };
  }
  function drawRepTool() {
    var S = R.data && R.data.season;
    if (!S) { loading(); X.api('ramadan', {}).then(function (j) { R.data = j.data; drawRepTool(); }).catch(fail); return; }
    var weeks = Math.ceil(S.length / 7), k = R.rep.kind;
    if (!R.rep.day) R.rep.day = S.day ? today() : S.from;
    var opts = '';
    if (k === 'daily') opts = '<label class="field"><span>' + esc(g('r_day')) + '</span><input type="date" class="input" id="rpDay" min="' + S.from + '" max="' + S.to + '" value="' + esc(R.rep.day) + '"></label>';
    if (k === 'weekly') { opts = '<div class="seg" id="rpWeek">'; for (var w = 1; w <= weeks; w++) opts += '<button type="button" data-w="' + w + '"' + (R.rep.week === w ? ' class="on"' : '') + '>' + esc(g('r_week')) + ' ' + w + '</button>'; opts += '</div>'; }
    body().innerHTML = '<div class="rmwrap"><div class="card noprint"><p>' + seasonLine(R.data) + '</p><div class="toolbar"><div class="seg" id="rpKind">' + ['daily', 'weekly', 'season'].map(function (x) { return '<button type="button" data-k="' + x + '"' + (k === x ? ' class="on"' : '') + '>' + esc(g('r_' + x)) + '</button>'; }).join('') + '</div>' + opts +
      '<span class="spacer"></span><button type="button" class="btn primary" id="rpShow">' + esc(g('show')) + '</button><button type="button" class="btn" id="rpPrint" disabled>🖨 ' + esc(g('print')) + '</button></div></div><div id="rpOut"></div></div>';
    var b = body();
    b.querySelector('#rpKind').addEventListener('click', function (e) { var x = e.target.closest('[data-k]'); if (!x) return; R.rep.kind = x.getAttribute('data-k'); drawRepTool(); });
    var wk = b.querySelector('#rpWeek'); if (wk) wk.addEventListener('click', function (e) { var x = e.target.closest('[data-w]'); if (!x) return; R.rep.week = +x.getAttribute('data-w'); drawRepTool(); });
    var dy = b.querySelector('#rpDay'); if (dy) dy.addEventListener('change', function () { R.rep.day = dy.value; });
    b.querySelector('#rpShow').addEventListener('click', showRep);
    b.querySelector('#rpPrint').addEventListener('click', function () { printRep(); });
  }
  function showRep() {
    var out = body().querySelector('#rpOut'), rg = repRange(R.data.season);
    out.innerHTML = '<div class="loading"><span class="spin"></span> ' + esc(g('loading')) + '</div>';
    X.api('ramadan', { from: rg.from, to: rg.to, fresh: true }).then(function (j) {
      R.rep.data = j.data;
      out.innerHTML = repSheet(j.data);
      body().querySelector('#rpPrint').disabled = false;
    }).catch(function (e) { out.innerHTML = '<p class="empty">' + esc(X.errText ? X.errText(e) : e) + '</p>'; });
  }
  function repTitle(D) {
    var k = R.rep.kind, S = D.season;
    var n1 = Math.max(1, dayDiff(S.from, D.from) + 1), n2 = dayDiff(S.from, D.to) + 1;
    return g('r_title') + ' – ' + g('r_' + k) + (k === 'daily' ? ' · ' + g('r_day') + ' ' + n1 : k === 'weekly' ? ' · ' + g('r_week') + ' ' + R.rep.week + ' (' + n1 + '–' + n2 + ')' : '');
  }
  function repSheet(D) {
    var now = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
    return '<div class="rmrep" id="rmRep" dir="' + (L() === 'en' ? 'ltr' : 'rtl') + '"><div class="rmrhead"><div><b class="rmlogo">MBCO</b><span>Modern Bus Company Limited</span></div><div class="rmrt"><h1>' + esc(repTitle(D)) + '</h1><p>' + esc(g('r_sub')) + ' · <span class="ltr num">' + esc(D.from) + (D.to !== D.from ? ' → ' + esc(D.to) : '') + '</span></p></div><div class="rmmoon">🌙</div></div>' +
      '<h2 class="rmh2">' + esc(g('r_kpis')) + '</h2>' + kpiTiles(D) + sections(D, true) +
      '<div class="rmrfoot"><span>' + esc(g('r_gen')) + ' <span class="ltr num">' + now + '</span></span><span>MBCO · ' + esc(g('season')) + '</span></div></div>';
  }
  function printRep() {
    var sh = document.getElementById('rmRep'); if (!sh) return;
    var box = document.getElementById('kpPrint') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'kpPrint' }));
    box.innerHTML = ''; box.appendChild(sh.cloneNode(true)); box.firstChild.removeAttribute('id');
    var pg = document.createElement('style'); pg.textContent = '@page{size:A4 portrait;margin:10mm}'; document.head.appendChild(pg);
    var t0 = document.title, D = R.rep.data || {};
    document.title = 'MBCO-Ramadan-' + R.rep.kind + '-' + (D.from || '') + (D.to && D.to !== D.from ? '_' + D.to : '');
    document.body.classList.add('kpprint', 'rmprint');
    var done = function () { document.body.classList.remove('kpprint', 'rmprint'); pg.remove(); box.innerHTML = ''; document.title = t0; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print(); setTimeout(done, 1500);
  }

  window.MBCO_RAMADAN = { render: render, _t: { range: range, repRange: repRange } };
})();

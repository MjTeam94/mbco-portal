/* MBCO – التقرير الشهري للإدارة (2.23): معاينة في صفحة التقارير + ملف Word (.docx) بنفس أسلوب «Route Inspector Monthly Report».
   أرقام تشغيلية فقط: لا أسماء ولا أرقام وظيفية ولا حضور ولا ملاحظات. يُستدعى من app.js عبر window.MBCO_MONTHREP. */
(function () {
  'use strict';
  var BRAND = '7B1E8F', TINT = 'F5EFF8', LINE = 'D9CCE0', INK = '1A1F2E', MUTED = '6B7280';
  var COLORS = ['#7B1E8F', '#eb6834', '#1baf7a', '#B39AC0', '#9CA3AF', '#D9A441'];

  /* ---------------- النصوص ---------------- */
  var L = {
    en: {
      title: 'Ticket Enforcement & Stations Report', docTitle: 'Ticket Enforcement & Stations Monthly Report', sub: 'Modern Bus Company Limited — Makkah, Kingdom of Saudi Arabia',
      monthly: 'Monthly Report', period: 'Period Report', dt: 'Document Title', dn: 'Document No.', date: 'Date', prep: 'Prepared By', status: 'Status', dept: 'Operations Department', company: 'Modern Bus Company Limited',
      stDone: 'Complete', stDraft: 'Draft',
      toc: 'Table of Contents', s1: 'Executive Summary', s2: 'Monthly Statistics', s21: 'Ticket Enforcement', s22: 'Station Inspections', s23: 'CDC Cases (Outcalls)', s3: 'Activity Overview', s4: 'Key Operational Observations', obs: 'Observations',
      page: 'Page', of: 'of', no: 'No.', type: 'Activity Type', recs: 'Records', share: '% of Total', total: 'TOTAL', ind: 'Indicator', num: 'Number', pct: '%', outOf: 'Out of',
      a_ins: 'Ticket Inspections (buses)', a_rdy: 'Station Inspections (buses)', a_vio: 'Violations Issued', a_cdc: 'CDC Cases Received (Outcalls)',
      t_pax: 'Passengers Checked', t_vio: 'Violations Issued', t_vtypes: 'Violations by Type', t_stn: 'Buses Inspected at Stations', t_items: 'Findings by Inspection Item', t_status: 'Case Status',
      t_resp: 'Response Times', t_out: 'Outcome of Cases Closed After Acceptance', t_shift: 'Cases by Shift',
      e_buses: 'Buses inspected', e_pax: 'Passengers checked', e_valid: 'With a valid ticket', e_noT: 'Without a ticket',
      v_total: 'Violations issued', v_cdc: 'On CDC cases (outcalls)', v_field: 'During field inspections', v_police: 'With police support (of all violations)', v_fines: 'Total fines value', v_unlisted: 'Other (type not in the violations list)',
      vtype: 'Violation Type', cases: 'Cases', value: 'Value (SAR)', sar: 'SAR',
      r_buses: 'Buses inspected', r_ok: 'Fully compliant', r_bad: 'With one or more findings', item: 'Inspection Item', checked: 'Buses Checked', nok: 'Non-compliant',
      items_note: 'A bus can have more than one finding, so the item counts add up to more than the number of buses with findings.',
      c_rec: 'Cases received', c_acc: 'Accepted by an inspector', c_field: 'Closed after field response', c_remote: 'Closed remotely (no field visit)', c_accOpen: 'Accepted, still open',
      c_nt: 'Closed without acceptance (inspector busy / off duty / shift change)', c_pend: 'Awaiting acceptance at period end', c_closed: 'Total closed', c_open: 'Total open',
      c_take: 'Accepted within {m} minutes', c_arr: 'Inspector arrived within {m} minutes', c_avgTake: 'Average acceptance time', c_avgArr: 'Average arrival time', c_patrol: 'Police patrol requested', min: 'min',
      cdc_note: 'Each case is counted once. Received = accepted + closed without acceptance + awaiting acceptance. Closed = closed after field response + closed remotely + closed without acceptance. Percentages are of cases received.',
      resp_note: 'Acceptance time is measured for accepted cases; arrival time for cases closed after a field response.',
      out_note: 'Each closed case is counted under its main outcome only, so the total equals the cases closed after acceptance.',
      outcome: 'Outcome', shift: 'Shift', sh1: 'First shift (07:00–15:00)', sh2: 'Second shift (15:00–23:00)', sh3: 'Third shift (23:00–07:00)', sh0: 'Outside shifts',
      fig1: 'Figure 3.1 — Activity share (period total)', fig2: 'Figure 3.2 — Daily activity', fig3: 'Figure 3.3 — Activity by route', rt: 'Route', rtOther: 'Other routes ({n})', a_bus: 'Bus inspections (tickets + readiness)', rtT: 'Table 3.3 — Share of each activity by route', rtBus: 'Bus inspections', rtAll: 'Total', rtNote: 'Readiness inspections without a recorded route ({n}) are not shown in Figure 3.3.', totalRec: 'Total Records',
      items: { chk_clean: 'Cleanliness', chk_reader: 'Ticket validator', chk_screens: 'Screens', chk_uniform: 'Driver uniform', chk_cameras: 'CCTV cameras', chk_boarding: 'Boarding without ticket allowed' },
      oc: { offload: 'Passenger offloaded', fine: 'Violation issued', valid: 'Valid ticket found', bought: 'Ticket purchased', left: 'Passenger left before arrival', 'false': 'Incorrect report', left_patrol: 'Passenger left before patrol', nocoop: 'No patrol cooperation', unreachable: 'Driver unreachable', none: 'No outcome recorded' }
    },
    ar: {
      title: 'تقرير فريق التذاكر والمحطات', docTitle: 'التقرير الشهري لفريق التذاكر والمحطات', sub: 'شركة الحافلات الحديثة المحدودة — مكة المكرمة، المملكة العربية السعودية',
      monthly: 'التقرير الشهري', period: 'تقرير الفترة', dt: 'عنوان المستند', dn: 'رقم المستند', date: 'التاريخ', prep: 'إعداد', status: 'الحالة', dept: 'إدارة العمليات', company: 'شركة الحافلات الحديثة المحدودة',
      stDone: 'مكتمل', stDraft: 'مسودة',
      toc: 'المحتويات', s1: 'الملخص التنفيذي', s2: 'الإحصائيات الشهرية', s21: 'فحص التذاكر', s22: 'فحص المحطات', s23: 'بلاغات العمليات (CDC)', s3: 'نظرة عامة على النشاط', s4: 'أبرز الملاحظات التشغيلية', obs: 'الملاحظات',
      page: 'صفحة', of: 'من', no: 'م', type: 'نوع النشاط', recs: 'العدد', share: 'النسبة من الإجمالي', total: 'الإجمالي', ind: 'المؤشر', num: 'العدد', pct: 'النسبة', outOf: 'من أصل',
      a_ins: 'فحص التذاكر (حافلات)', a_rdy: 'فحص المحطات (حافلات)', a_vio: 'المخالفات المحررة', a_cdc: 'بلاغات العمليات المستلمة (CDC)',
      t_pax: 'الركاب المفحوصون', t_vio: 'المخالفات المحررة', t_vtypes: 'المخالفات حسب النوع', t_stn: 'الحافلات المفحوصة في المحطات', t_items: 'الملاحظات حسب بند الفحص', t_status: 'حالة البلاغات',
      t_resp: 'أزمنة الاستجابة', t_out: 'نتائج البلاغات المغلقة بعد الاستلام', t_shift: 'البلاغات حسب الوردية',
      e_buses: 'الحافلات المفحوصة', e_pax: 'الركاب المفحوصون', e_valid: 'بتذكرة صالحة', e_noT: 'بدون تذكرة',
      v_total: 'المخالفات المحررة', v_cdc: 'على بلاغات العمليات', v_field: 'أثناء الفحص الميداني', v_police: 'بمساندة الدوريات (من كل المخالفات)', v_fines: 'إجمالي قيمة المخالفات', v_unlisted: 'أخرى (نوع غير مدرج في اللائحة)',
      vtype: 'نوع المخالفة', cases: 'العدد', value: 'القيمة (ريال)', sar: 'ريال',
      r_buses: 'الحافلات المفحوصة', r_ok: 'مطابقة بالكامل', r_bad: 'عليها ملاحظة واحدة أو أكثر', item: 'بند الفحص', checked: 'حافلات تم فحصها', nok: 'غير مطابق',
      items_note: 'قد تحمل الحافلة الواحدة أكثر من ملاحظة، لذا يتجاوز مجموع البنود عدد الحافلات التي عليها ملاحظات.',
      c_rec: 'البلاغات المستلمة', c_acc: 'استلمها مفتش', c_field: 'أُغلقت بعد وصول ميداني', c_remote: 'أُغلقت عن بعد (بدون زيارة)', c_accOpen: 'مستلمة ولا تزال مفتوحة',
      c_nt: 'أُغلقت دون استلام (المفتش مشغول / خارج الدوام / تبديل وردية)', c_pend: 'بانتظار الاستلام نهاية الفترة', c_closed: 'إجمالي المغلقة', c_open: 'إجمالي المفتوحة',
      c_take: 'الاستلام خلال {m} دقائق', c_arr: 'وصول المفتش خلال {m} دقيقة', c_avgTake: 'متوسط زمن الاستلام', c_avgArr: 'متوسط زمن الوصول', c_patrol: 'طلب الدوريات', min: 'دقيقة',
      cdc_note: 'يُحتسب كل بلاغ مرة واحدة. البلاغات المستلمة = ما استلمه المفتشون + ما أُغلق دون استلام + ما ينتظر الاستلام. البلاغات المغلقة = المغلقة بعد وصول ميداني + عن بعد + دون استلام. النسب من إجمالي البلاغات المستلمة.',
      resp_note: 'يُقاس زمن الاستلام للبلاغات التي استلمها المفتشون، وزمن الوصول للبلاغات المغلقة بعد وصول ميداني.',
      out_note: 'يُحتسب كل بلاغ مغلق ضمن نتيجته الرئيسية فقط، لذا يساوي الإجمالي عدد البلاغات المغلقة بعد الاستلام.',
      outcome: 'النتيجة', shift: 'الوردية', sh1: 'الوردية الأولى (07:00–15:00)', sh2: 'الوردية الثانية (15:00–23:00)', sh3: 'الوردية الثالثة (23:00–07:00)', sh0: 'خارج الورديات',
      fig1: 'شكل 3.1 — توزيع النشاط (إجمالي الفترة)', fig2: 'شكل 3.2 — النشاط اليومي', fig3: 'شكل 3.3 — العمليات حسب المسار', rt: 'مسار', rtOther: 'مسارات أخرى ({n})', a_bus: 'فحص الحافلات (تذاكر + جاهزية)', rtT: 'جدول 3.3 — نسبة كل نشاط حسب المسار', rtBus: 'فحص الحافلات', rtAll: 'الإجمالي', rtNote: 'فحوصات الجاهزية اللي ما انسجل لها مسار ({n}) ما تظهر في شكل 3.3.', totalRec: 'إجمالي السجلات',
      items: { chk_clean: 'النظافة', chk_reader: 'قارئ التذاكر', chk_screens: 'الشاشات', chk_uniform: 'زي السائق', chk_cameras: 'الكاميرات', chk_boarding: 'السماح بالصعود دون تذاكر' },
      oc: { offload: 'إنزال الراكب', fine: 'تحرير مخالفة', valid: 'تذكرة فعّالة', bought: 'شراء تذكرة', left: 'نزل الراكب قبل الوصول', 'false': 'بلاغ غير صحيح', left_patrol: 'نزل الراكب قبل الدوريات', nocoop: 'عدم تعاون الدوريات', unreachable: 'تعذر التواصل مع السائق', none: 'بدون نتيجة مسجلة' }
    }
  };
  var MON = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };

  /* لائحة المخالفات المعتمدة (20) بالإنجليزي – الاسم المختصر نفسه حق تبويب ViolationTypes */
  var VIO_EN = { 'عدم إثبات الهوية': 'Failure to prove identity', 'حمل مواد ذات روائح كريهة': 'Carrying strong-smelling materials', 'حيوانات خارج الصندوق المخصص': 'Animals outside designated carrier',
    'النوم في مكان يُحظر فيه النوم': 'Sleeping in a prohibited area', 'إضرار بالحافلة أو المرافق': 'Damage to bus or facilities', 'عدم تقديم تذكرة صالحة': 'Failure to present a valid ticket',
    'عدم إثبات استحقاق التذكرة الخاصة': 'Failure to prove eligibility for a special ticket', 'دراجات أو ألواح تزلج': 'Bicycles or skateboards', 'حقائب في غير أماكنها': 'Luggage outside designated areas',
    'إشغال مقاعد ذوي الإعاقة وكبار السن': 'Occupying seats for disabled / elderly passengers', 'الوصول بالتسلق أو القفز': 'Boarding by climbing or jumping', 'إلهاء أو تشتيت السائق': 'Distracting the driver',
    'الوصول لمناطق غير مسموحة': 'Accessing restricted areas', 'إزعاج المستفيدين والموظفين': 'Disturbing passengers or staff', 'إغلاق المداخل والممرات': 'Blocking entrances and aisles',
    'التدخين': 'Smoking', 'وضع القدم على المقعد': 'Feet on seats', 'الدخول والحافلة ممتلئة': 'Boarding a full bus', 'وسائل نقل صغيرة ذات عجلات': 'Small wheeled transport devices',
    'الأكل والشرب داخل الحافلة': 'Eating or drinking on the bus' };
  function fmt(n) { return n === null || n === undefined ? '—' : Number(n).toLocaleString('en-US'); }
  function pc(a, b) { return b ? (Math.round(a / b * 1000) / 10).toFixed(1) + '%' : '—'; }
  function lastDay(ym) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7); return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function dTxt(d, lang, long) { var m = MON[lang][+d.slice(5, 7) - 1], dd = +d.slice(8, 10); return lang === 'en' ? (long ? ord(dd) + ' of ' + m + ' ' + d.slice(0, 4) : dd + ' ' + m) : dd + ' ' + m + (long ? ' ' + d.slice(0, 4) : ''); }
  /** «Monthly Report — November 2026» أو «Period Report — 1–15 November 2026» */
  function periodLabel(D, lang) {
    var T = L[lang], f = D.from, t = D.to, ym = f.slice(0, 7);
    var full = f.slice(8) === '01' && t.slice(0, 7) === ym && (+t.slice(8) === lastDay(ym) || t >= D.generated.slice(0, 10));
    var my = MON[lang][+f.slice(5, 7) - 1] + ' ' + f.slice(0, 4);
    if (full) return { kind: T.monthly, label: T.monthly + ' — ' + my, short: my, month: true };
    var span = f.slice(0, 7) === t.slice(0, 7) ? +f.slice(8) + '–' + +t.slice(8) + ' ' + my : dTxt(f, lang) + ' – ' + dTxt(t, lang) + ' ' + t.slice(0, 4);
    return { kind: T.period, label: T.period + ' — ' + span, short: span, month: false };
  }
  /* 2.23.1: المطابقة بعد توحيد الكتابة (همزات · ة/ه · ى/ي · تشكيل · مسافات) عشان أي اختلاف بسيط في التبويب ما يطلّع الاسم بالعربي */
  function vnorm(x) { return String(x || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim(); }
  var VIO_EN_N = {}; Object.keys(VIO_EN).forEach(function (k) { VIO_EN_N[vnorm(k)] = VIO_EN[k]; });
  function trf(o, v) { if (o && o.lang !== 'ar' && VIO_EN_N[vnorm(v)]) return VIO_EN_N[vnorm(v)]; return o && o.tr ? o.tr(v) : v; }

  /* ---------------- المحتوى (كتل واحدة للمعاينة وللوورد: نفس الأرقام بالضبط) ----------------
     الكتل: {t:'h1'|'h2'|'h3'|'p'|'note'|'table'|'fig'|'ul'|'pb'}. الجدول: {head, rows, widths, foot, lvl:[مستوى الإزاحة لكل صف], num:[أعمدة الأرقام]} */
  function content(D, o) {
    var lang = o.lang === 'ar' ? 'ar' : 'en', T = L[lang], P = periodLabel(D, lang), E = D.enf, V = D.vio, S = D.stn, C = D.cdc, en = lang === 'en';
    var acts = [[T.a_ins, E.buses], [T.a_rdy, S.buses], [T.a_vio, V.n], [T.a_cdc, C.received]];
    var tot = acts.reduce(function (a, x) { return a + x[1]; }, 0);
    var name = function (x) { return x === '__other' ? T.v_unlisted : trf(o, x); }, sar = function (n) { return en ? 'SAR ' + fmt(n) : fmt(n) + ' ' + T.sar; };
    var mm = function (s, m) { return s.replace('{m}', m); }, B = [];
    // 1) الملخص
    var sum = [];
    if (en) {
      sum.push('During ' + P.short + ', the Ticket Enforcement and Stations teams logged ' + fmt(tot) + ' operational records: ' + fmt(E.buses) + ' ticket inspections on buses, ' + fmt(S.buses) + ' station inspections, ' + fmt(V.n) + ' violations issued and ' + fmt(C.received) + ' CDC cases (outcalls) received.');
      if (E.pax) sum.push('Inspectors checked ' + fmt(E.pax) + ' passengers: ' + fmt(E.valid) + ' (' + pc(E.valid, E.pax) + ') had a valid ticket and ' + fmt(E.noT) + ' (' + pc(E.noT, E.pax) + ') had no ticket.');
      if (V.n) sum.push(fmt(V.n) + ' violations were issued with a total value of ' + sar(V.fines) + ': ' + fmt(V.fromCdc) + ' on CDC cases and ' + fmt(V.other) + ' during field inspections.');
      if (C.received) sum.push('Of the ' + fmt(C.received) + ' CDC cases received, ' + fmt(C.accepted) + ' (' + pc(C.accepted, C.received) + ') were accepted by an inspector and ' + fmt(C.notTaken) + ' (' + pc(C.notTaken, C.received) + ') were closed without acceptance. In total, ' + fmt(C.closed) + ' cases (' + pc(C.closed, C.received) + ') were closed and ' + fmt(C.open) + ' remained open at the end of the period.' + (C.arrived ? ' The inspector reached the bus within ' + D.targets.arriveMin + ' minutes in ' + fmt(C.arrWithin) + ' of ' + fmt(C.arrived) + ' field responses (' + pc(C.arrWithin, C.arrived) + ').' : ''));
      if (S.buses) sum.push('Station inspections covered ' + fmt(S.buses) + ' buses: ' + fmt(S.compliant) + ' (' + pc(S.compliant, S.buses) + ') were fully compliant and ' + fmt(S.withIssues) + ' (' + pc(S.withIssues, S.buses) + ') had one or more findings.');
      sum.push('Activity was recorded on ' + D.activeDays + ' of the ' + D.days + ' days of the period' + (D.routesCovered ? ', across ' + D.routesCovered + ' routes.' : '.'));
    } else {
      sum.push('خلال ' + P.short + '، سجّل فريقا التذاكر والمحطات ' + fmt(tot) + ' سجلاً تشغيلياً: ' + fmt(E.buses) + ' فحص تذاكر على الحافلات، و' + fmt(S.buses) + ' فحص في المحطات، و' + fmt(V.n) + ' مخالفة محررة، و' + fmt(C.received) + ' بلاغاً مستلماً من العمليات (CDC).');
      if (E.pax) sum.push('فحص المفتشون ' + fmt(E.pax) + ' راكباً: ' + fmt(E.valid) + ' (' + pc(E.valid, E.pax) + ') بتذكرة صالحة، و' + fmt(E.noT) + ' (' + pc(E.noT, E.pax) + ') بدون تذكرة.');
      if (V.n) sum.push('حُررت ' + fmt(V.n) + ' مخالفة بقيمة إجمالية ' + sar(V.fines) + ': ' + fmt(V.fromCdc) + ' على بلاغات العمليات، و' + fmt(V.other) + ' أثناء الفحص الميداني.');
      if (C.received) sum.push('من أصل ' + fmt(C.received) + ' بلاغاً مستلماً، استلم المفتشون ' + fmt(C.accepted) + ' (' + pc(C.accepted, C.received) + ')، وأُغلق ' + fmt(C.notTaken) + ' (' + pc(C.notTaken, C.received) + ') دون استلام. الإجمالي: ' + fmt(C.closed) + ' بلاغاً مغلقاً (' + pc(C.closed, C.received) + ') و' + fmt(C.open) + ' مفتوحاً نهاية الفترة.' + (C.arrived ? ' ووصل المفتش للحافلة خلال ' + D.targets.arriveMin + ' دقيقة في ' + fmt(C.arrWithin) + ' من أصل ' + fmt(C.arrived) + ' استجابة ميدانية (' + pc(C.arrWithin, C.arrived) + ').' : ''));
      if (S.buses) sum.push('شمل فحص المحطات ' + fmt(S.buses) + ' حافلة: ' + fmt(S.compliant) + ' (' + pc(S.compliant, S.buses) + ') مطابقة بالكامل، و' + fmt(S.withIssues) + ' (' + pc(S.withIssues, S.buses) + ') عليها ملاحظة أو أكثر.');
      sum.push('سُجّل نشاط في ' + D.activeDays + ' من أصل ' + D.days + ' يوماً' + (D.routesCovered ? ' على ' + D.routesCovered + ' مساراً.' : '.'));
    }
    B.push({ t: 'h1', x: '1. ' + T.s1, pb: true });
    sum.forEach(function (s) { B.push({ t: 'p', x: s }); });
    // 2) الإحصائيات
    B.push({ t: 'h1', x: '2. ' + T.s2 });
    B.push({ t: 'table', head: [T.no, T.type, T.recs, T.share], widths: [700, 4900, 1500, 1500], num: [0, 2, 3],
      rows: acts.map(function (x, i) { return [String(i + 1), x[0], fmt(x[1]), pc(x[1], tot)]; }), foot: ['', T.total, fmt(tot), tot ? '100.0%' : '—'] });
    // 2.1 التذاكر
    B.push({ t: 'h2', x: '2.1 ' + T.s21 });
    B.push({ t: 'h3', x: T.t_pax });
    B.push({ t: 'table', head: [T.ind, T.num, T.pct], widths: [5400, 1600, 1600], num: [1, 2], lvl: [0, 0, 1, 1],
      rows: [[T.e_buses, fmt(E.buses), '—'], [T.e_pax, fmt(E.pax), E.pax ? '100.0%' : '—'], [T.e_valid, fmt(E.valid), pc(E.valid, E.pax)], [T.e_noT, fmt(E.noT), pc(E.noT, E.pax)]] });
    B.push({ t: 'h3', x: T.t_vio });
    B.push({ t: 'table', head: [T.ind, T.num, T.pct], widths: [5400, 1600, 1600], num: [1, 2], lvl: [0, 1, 1, 0, 0], bold: [4],
      rows: [[T.v_total, fmt(V.n), V.n ? '100.0%' : '—'], [T.v_cdc, fmt(V.fromCdc), pc(V.fromCdc, V.n)], [T.v_field, fmt(V.other), pc(V.other, V.n)], [T.v_police, fmt(V.police), pc(V.police, V.n)], [T.v_fines, sar(V.fines), '—']] });
    var vt = D.top.vioTypes;
    if (vt.length) {
      B.push({ t: 'h3', x: T.t_vtypes });
      B.push({ t: 'table', head: [T.no, T.vtype, T.cases, T.share, T.value], widths: [600, 3900, 1200, 1300, 1600], num: [0, 2, 3, 4],
        rows: vt.map(function (x, i) { return [String(i + 1), name(x.k), fmt(x.n), pc(x.n, V.n), fmt((D.vioFines || {})[x.k] || 0)]; }),
        foot: ['', T.total, fmt(V.n), V.n ? '100.0%' : '—', fmt(V.fines)] });
    }
    // 2.2 المحطات
    B.push({ t: 'h2', x: '2.2 ' + T.s22, pbv: true });
    B.push({ t: 'h3', x: T.t_stn });
    B.push({ t: 'table', head: [T.ind, T.num, T.pct], widths: [5400, 1600, 1600], num: [1, 2], lvl: [0, 1, 1],
      rows: [[T.r_buses, fmt(S.buses), S.buses ? '100.0%' : '—'], [T.r_ok, fmt(S.compliant), pc(S.compliant, S.buses)], [T.r_bad, fmt(S.withIssues), pc(S.withIssues, S.buses)]] });
    if (D.items.length) {
      B.push({ t: 'h3', x: T.t_items });
      B.push({ t: 'table', head: [T.item, T.checked, T.nok, T.pct], widths: [4200, 1500, 1500, 1400], num: [1, 2, 3],
        rows: D.items.slice().sort(function (a, b) { return b.nok - a.nok; }).map(function (x) { return [T.items[x.key] || name(x.label), fmt(x.checked), fmt(x.nok), pc(x.nok, x.checked)]; }) });
      B.push({ t: 'note', x: T.items_note });
    }
    // 2.3 CDC
    B.push({ t: 'h2', x: '2.3 ' + T.s23, pbv: true });
    B.push({ t: 'h3', x: T.t_status });
    B.push({ t: 'table', head: [T.ind, T.num, T.pct], widths: [5800, 1400, 1400], num: [1, 2], lvl: [0, 1, 2, 2, 2, 1, 1, 0, 0], bold: [0, 7, 8],
      rows: [[T.c_rec, fmt(C.received), C.received ? '100.0%' : '—'], [T.c_acc, fmt(C.accepted), pc(C.accepted, C.received)],
        [T.c_field, fmt(C.closedField), pc(C.closedField, C.received)], [T.c_remote, fmt(C.closedRemote), pc(C.closedRemote, C.received)], [T.c_accOpen, fmt(C.acceptedOpen), pc(C.acceptedOpen, C.received)],
        [T.c_nt, fmt(C.notTaken), pc(C.notTaken, C.received)], [T.c_pend, fmt(C.pending), pc(C.pending, C.received)],
        [T.c_closed, fmt(C.closed), pc(C.closed, C.received)], [T.c_open, fmt(C.open), pc(C.open, C.received)]] });
    B.push({ t: 'note', x: T.cdc_note });
    B.push({ t: 'h3', x: T.t_resp });
    B.push({ t: 'table', head: [T.ind, T.num, T.outOf, T.pct], widths: [4600, 1300, 1300, 1400], num: [1, 2, 3],
      rows: [[mm(T.c_take, D.targets.takeMin), fmt(C.takeWithin), fmt(C.takeN), pc(C.takeWithin, C.takeN)], [mm(T.c_arr, D.targets.arriveMin), fmt(C.arrWithin), fmt(C.arrived), pc(C.arrWithin, C.arrived)],
        [T.c_avgTake, C.avgTake === null ? '—' : C.avgTake + ' ' + T.min, '—', '—'], [T.c_avgArr, C.avgArrive === null ? '—' : C.avgArrive + ' ' + T.min, '—', '—'], [T.c_patrol, fmt(C.patrol), fmt(C.received), pc(C.patrol, C.received)]] });
    B.push({ t: 'note', x: T.resp_note });
    if (D.outcomes.length) {
      B.push({ t: 'h3', x: T.t_out });
      B.push({ t: 'table', head: [T.no, T.outcome, T.cases, T.share], widths: [700, 4900, 1500, 1500], num: [0, 2, 3],
        rows: D.outcomes.map(function (x, i) { return [String(i + 1), T.oc[x.k] || x.k, fmt(x.n), pc(x.n, C.closedAcc)]; }), foot: ['', T.total, fmt(C.closedAcc), C.closedAcc ? '100.0%' : '—'] });
      B.push({ t: 'note', x: T.out_note });
    }
    var shK = ['1', '2', '3', '0'].filter(function (k) { return D.shifts[k]; });
    if (shK.length) {
      B.push({ t: 'h3', x: T.t_shift });
      B.push({ t: 'table', head: [T.shift, T.cases, T.share], widths: [5400, 1600, 1600], num: [1, 2],
        rows: shK.map(function (k) { return [T['sh' + k], fmt(D.shifts[k]), pc(D.shifts[k], C.received)]; }), foot: [T.total, fmt(C.received), C.received ? '100.0%' : '—'] });
    }
    // 3) الرسوم
    B.push({ t: 'h1', x: '3. ' + T.s3, pb: true });
    B.push({ t: 'fig', k: 'donut', cap: T.fig1, w: 500 }); B.push({ t: 'fig', k: 'bars', cap: T.fig2, w: 560 });
    if ((D.byRoute || []).length) {   // 2.26.5
      B.push({ t: 'fig', k: 'routes', cap: T.fig3, w: 560 });
      // جدول 3.3: العدد ونسبته من إجمالي نفس النشاط (كل عمود يجمع 100%)
      var R3 = D.byRoute, S3 = R3.reduce(function (a, r) { a.ins += r.ins; a.vio += r.vio; a.cdc += r.cdc; return a; }, { ins: 0, vio: 0, cdc: 0 });
      S3.all = S3.ins + S3.vio + S3.cdc;
      var cell = function (n, t) { return fmt(n) + '  (' + pc(n, t) + ')'; };
      B.push({ t: 'h3', x: T.rtT });
      B.push({ t: 'table', head: [T.no, T.rt, T.a_ins, T.a_vio, T.a_cdc, T.rtAll], widths: [500, 1300, 1800, 1700, 1700, 1600], num: [0, 1, 2, 3, 4, 5], bcol: [1],
        rows: R3.map(function (r, i) { var all = r.ins + r.vio + r.cdc; return [String(i + 1), r.k, cell(r.ins, S3.ins), cell(r.vio, S3.vio), cell(r.cdc, S3.cdc), cell(all, S3.all)]; }),
        foot: ['', T.total, cell(S3.ins, S3.ins), cell(S3.vio, S3.vio), cell(S3.cdc, S3.cdc), cell(S3.all, S3.all)] });

    }
    // 4) الملاحظات
    var obs = [], lst = function (a, f) { return a.map(f).join(en ? ', ' : '، '); }, dd = function (x) { return dTxt(x.d, lang) + ' (' + fmt(x.n) + ')'; };
    var wi = D.items.slice().sort(function (a, b) { return b.nok - a.nok; })[0];
    if (en) {
      if (E.pax) obs.push('Passengers without a valid ticket: ' + pc(E.noT, E.pax) + ' (' + fmt(E.noT) + ' of ' + fmt(E.pax) + ' passengers checked).');
      if (D.top.noTRoutes.length) obs.push('Routes with the most passengers without a ticket: ' + lst(D.top.noTRoutes.slice(0, 3), function (x) { return 'Route ' + x.k + ' (' + fmt(x.n) + ')'; }) + '.');
      if (vt.length) obs.push('The most frequent violation was “' + name(vt[0].k) + '”: ' + fmt(vt[0].n) + ' of ' + fmt(V.n) + ' violations (' + pc(vt[0].n, V.n) + '), value ' + sar((D.vioFines || {})[vt[0].k] || 0) + '.');
      if (S.buses) obs.push(pc(S.compliant, S.buses) + ' of buses inspected at stations were fully compliant' + (wi && wi.nok ? '; the most frequent finding was ' + (T.items[wi.key] || name(wi.label)) + ' (' + fmt(wi.nok) + ' buses).' : '.'));
      if (C.received) obs.push('CDC cases: ' + pc(C.closed, C.received) + ' closed and ' + pc(C.accepted, C.received) + ' accepted by an inspector; ' + fmt(C.notTaken) + ' cases were closed without acceptance (inspector busy, off duty or shift change).');
      if (D.top.cdcRoutes.length) obs.push('Routes with the most CDC cases: ' + lst(D.top.cdcRoutes.slice(0, 3), function (x) { return 'Route ' + x.k + ' (' + fmt(x.n) + ')'; }) + '.');
      if (D.busyCdc.length) obs.push('Busiest days for CDC cases: ' + lst(D.busyCdc, dd) + '.');
    } else {
      if (E.pax) obs.push('الركاب بدون تذكرة صالحة: ' + pc(E.noT, E.pax) + ' (' + fmt(E.noT) + ' من ' + fmt(E.pax) + ' راكباً).');
      if (D.top.noTRoutes.length) obs.push('أكثر المسارات في الركاب بدون تذكرة: ' + lst(D.top.noTRoutes.slice(0, 3), function (x) { return 'مسار ' + x.k + ' (' + fmt(x.n) + ')'; }) + '.');
      if (vt.length) obs.push('أكثر مخالفة «' + name(vt[0].k) + '»: ' + fmt(vt[0].n) + ' من ' + fmt(V.n) + ' (' + pc(vt[0].n, V.n) + ')، بقيمة ' + sar((D.vioFines || {})[vt[0].k] || 0) + '.');
      if (S.buses) obs.push(pc(S.compliant, S.buses) + ' من الحافلات المفحوصة في المحطات مطابقة بالكامل' + (wi && wi.nok ? '، وأكثر ملاحظة ' + (T.items[wi.key] || wi.label) + ' (' + fmt(wi.nok) + ' حافلة).' : '.'));
      if (C.received) obs.push('بلاغات العمليات: أُغلق ' + pc(C.closed, C.received) + ' واستلم المفتشون ' + pc(C.accepted, C.received) + '، وأُغلق ' + fmt(C.notTaken) + ' بلاغاً دون استلام (المفتش مشغول أو خارج الدوام أو تبديل وردية).');
      if (D.top.cdcRoutes.length) obs.push('أكثر المسارات في البلاغات: ' + lst(D.top.cdcRoutes.slice(0, 3), function (x) { return 'مسار ' + x.k + ' (' + fmt(x.n) + ')'; }) + '.');
      if (D.busyCdc.length) obs.push('أكثر الأيام في البلاغات: ' + lst(D.busyCdc, dd) + '.');
    }
    B.push({ t: 'h1', x: '4. ' + T.s4 });
    B.push({ t: 'h3', x: T.obs }); B.push({ t: 'ul', items: obs });
    // التاريخ والحالة: اليوم التالي لنهاية الفترة (لو مضى) وإلا اليوم
    var gen = D.generated.slice(0, 10), nx = new Date(D.to + 'T00:00:00Z'); nx.setUTCDate(nx.getUTCDate() + 1); nx = nx.toISOString().slice(0, 10);
    var issued = nx <= gen ? nx : gen;
    return { lang: lang, T: T, P: P, tot: tot, acts: acts, B: B, issued: issued, status: D.to < gen ? T.stDone : T.stDraft,
      header: (en ? 'Ticket Enforcement & Stations Monthly Report' : 'التقرير الشهري لفريق التذاكر والمحطات') + ' | ' + P.short };
  }

  /* ---------------- الرسوم (canvas ← PNG للوورد والمعاينة) ---------------- */
  function donut(K) {
    var W = 1200, H = 560, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'), rtl = K.lang === 'ar', font = '"Noto Sans Arabic", Tahoma, Arial, sans-serif';
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    var cx = rtl ? 860 : 340, cy = 280, R = 220, r = 132, a0 = -Math.PI / 2, tot = K.tot || 1;
    K.acts.forEach(function (it, i) { var a1 = a0 + Math.PI * 2 * (it[1] / tot); if (it[1]) { x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, a0, a1); x.closePath(); x.fillStyle = COLORS[i]; x.fill(); } a0 = a1; });
    if (!K.tot) { x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fillStyle = '#E5E7EB'; x.fill(); }
    x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill();
    x.textAlign = 'center'; x.fillStyle = '#' + INK; x.font = 'bold 64px ' + font; x.fillText(fmt(K.tot), cx, cy + 14);
    x.fillStyle = '#' + MUTED; x.font = '28px ' + font; x.fillText(K.T.totalRec, cx, cy + 58);
    x.textAlign = rtl ? 'right' : 'left'; x.direction = rtl ? 'rtl' : 'ltr';
    var lx = rtl ? 580 : 620;
    K.acts.forEach(function (it, i) {
      var y = 150 + i * 72; x.fillStyle = COLORS[i];
      x.fillRect(rtl ? lx - 34 : lx, y - 24, 30, 30);
      x.fillStyle = '#' + INK; x.font = '30px ' + font; x.fillText(it[0], rtl ? lx - 50 : lx + 50, y);
      x.fillStyle = '#' + MUTED; x.font = '26px ' + font; x.fillText(fmt(it[1]) + '  ·  ' + pc(it[1], K.tot), rtl ? lx - 50 : lx + 50, y + 34);
    });
    return c;
  }
  function bars(D, K) {
    var W = 1200, H = 520, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'), font = '"Noto Sans Arabic", Tahoma, Arial, sans-serif', rtl = K.lang === 'ar';
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    var days = [], d = D.from, map = {}; D.daily.forEach(function (z) { map[z.d] = z; });
    while (d <= D.to && days.length < 93) { days.push(map[d] || { d: d, ins: 0, rdy: 0, vio: 0, cdc: 0 }); var t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + 1); d = t.toISOString().slice(0, 10); }
    var keys = ['ins', 'rdy', 'vio', 'cdc'], mx = Math.max.apply(null, days.map(function (z) { return z.ins + z.rdy + z.vio + z.cdc; }).concat([1]));
    var L0 = 80, R0 = W - 30, T0 = 30, B0 = H - 120, bw = (R0 - L0) / days.length;
    x.strokeStyle = '#E5E7EB'; x.fillStyle = '#' + MUTED; x.font = '20px ' + font; x.textAlign = 'right';
    for (var g = 0; g <= 4; g++) { var yv = B0 - (B0 - T0) * g / 4; x.beginPath(); x.moveTo(L0, yv); x.lineTo(R0, yv); x.stroke(); x.fillText(fmt(Math.round(mx * g / 4)), L0 - 10, yv + 7); }
    days.forEach(function (z, i) {
      var xi = rtl ? R0 - (i + 1) * bw : L0 + i * bw, y = B0;
      keys.forEach(function (k, j) { var h = (B0 - T0) * z[k] / mx; if (!h) return; x.fillStyle = COLORS[j]; x.fillRect(xi + bw * 0.15, y - h, bw * 0.7, h); y -= h; });
      if (days.length <= 31 || i % 2 === 0) { x.fillStyle = '#' + MUTED; x.textAlign = 'center'; x.font = '18px ' + font; x.fillText(String(+z.d.slice(8)), xi + bw / 2, B0 + 26); }
    });
    var lg = [K.T.a_ins, K.T.a_rdy, K.T.a_vio, K.T.a_cdc], lx = 60; x.font = '20px ' + font; x.textAlign = 'left';
    var ly = H - 66;
    lg.forEach(function (s, j) { var w = x.measureText(s).width + 70; if (lx + w > W - 20) { lx = 60; ly += 34; } x.fillStyle = COLORS[j]; x.fillRect(lx, ly, 22, 22); x.fillStyle = '#' + INK; x.fillText(s, lx + 30, ly + 18); lx += w; });
    return c;
  }

  /** 2.26.5 – شكل 3.3: العمليات حسب المسار (أعمدة أفقية متراكمة: فحص التذاكر · المخالفات · بلاغات CDC) */
  function routes(D, K) {
    var MAXR = 20, list = (D.byRoute || []).slice(), rest = list.slice(MAXR);
    list = list.slice(0, MAXR);
    if (rest.length) list.push(rest.reduce(function (a, r) { a.ins += r.ins; a.vio += r.vio; a.cdc += r.cdc; return a; }, { k: '__other', n: rest.length, ins: 0, vio: 0, cdc: 0 }));
    var rowH = 38, top = 20, W = 1200, H = top + list.length * rowH + 110, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'), font = '"Noto Sans Arabic", Tahoma, Arial, sans-serif', rtl = K.lang === 'ar';
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    var keys = ['ins', 'vio', 'cdc'], col = { ins: COLORS[0], vio: COLORS[2], cdc: COLORS[3] };
    var tot = function (r) { return r.ins + r.vio + r.cdc; }, mx = Math.max.apply(null, list.map(tot).concat([1]));
    var labW = 190, numW = 90, L0 = rtl ? 30 + numW : labW, R0 = rtl ? W - labW : W - 30 - numW, span = R0 - L0, B0 = top + list.length * rowH;
    x.strokeStyle = '#E5E7EB'; x.fillStyle = '#' + MUTED; x.font = '18px ' + font; x.textAlign = 'center';
    for (var g = 0; g <= 4; g++) { var xv = rtl ? R0 - span * g / 4 : L0 + span * g / 4; x.beginPath(); x.moveTo(xv, top - 6); x.lineTo(xv, B0); x.stroke(); x.fillText(fmt(Math.round(mx * g / 4)), xv, B0 + 26); }
    list.forEach(function (r, i) {
      var y = top + i * rowH, h = rowH * 0.62, yb = y + (rowH - h) / 2, px = rtl ? R0 : L0;
      keys.forEach(function (k) { var w = span * r[k] / mx; if (!w) return; x.fillStyle = col[k]; if (rtl) { x.fillRect(px - w, yb, w, h); px -= w; } else { x.fillRect(px, yb, w, h); px += w; } });
      x.fillStyle = '#' + INK; x.font = '20px ' + font; x.textAlign = rtl ? 'left' : 'right'; x.direction = rtl ? 'rtl' : 'ltr';
      var lab = r.k === '__other' ? K.T.rtOther.replace('{n}', r.n) : K.T.rt + ' ' + r.k;
      x.textAlign = rtl ? 'right' : 'right';
      x.fillText(lab, rtl ? W - 20 : labW - 14, yb + h - 5);
      x.fillStyle = '#' + MUTED; x.font = 'bold 18px ' + font; x.textAlign = rtl ? 'right' : 'left';
      x.fillText(fmt(tot(r)), rtl ? px - 8 : px + 8, yb + h - 5);
    });
    var lg = [['ins', K.T.a_ins], ['vio', K.T.a_vio], ['cdc', K.T.a_cdc]], lx = 60, ly = H - 50; x.font = '20px ' + font; x.textAlign = 'left'; x.direction = 'ltr';
    lg.forEach(function (s) { var w = x.measureText(s[1]).width + 70; x.fillStyle = col[s[0]]; x.fillRect(lx, ly, 22, 22); x.fillStyle = '#' + INK; x.fillText(s[1], lx + 30, ly + 18); lx += w; });
    return c;
  }

  /* ---------------- المعاينة (صفحات البوابة، ونفسها للـ PDF) ---------------- */
  function pages(D, o) {
    var K = content(D, o), T = K.T, esc = o.esc, dir = K.lang === 'ar' ? 'rtl' : 'ltr';
    var head = '<div class="mrhead"><img src="mbco-mark.png" alt="MBCO"><span>' + esc(K.header) + '</span></div>';
    var cover = '<div class="mrpage mrcover" dir="' + dir + '"><div class="mrline"></div><img class="mrlogo" src="mbco-logo.png" alt="Modern Bus Company Limited"><h1>' + esc(T.title) + '</h1><p class="mrsub">' + esc(T.sub) + '</p><p class="mrper">' + esc(K.P.label) + '</p>' +
      '<table class="mrdoc"><tr><th>' + esc(T.dt) + '</th><td>' + esc(T.docTitle) + '</td></tr><tr><th>' + esc(T.dn) + '</th><td></td></tr><tr><th>' + esc(T.date) + '</th><td>' + esc(dTxt(K.issued, K.lang, true)) + '</td></tr><tr><th>' + esc(T.prep) + '</th><td>' + esc(T.dept) + '</td></tr><tr><th>' + esc(T.status) + '</th><td>' + esc(K.status) + '</td></tr></table>' +
      '<p class="mrco">' + esc(T.company) + '</p></div>';
    var out = [cover], cur = '', figs = { donut: function () { return donut(K); }, bars: function () { return bars(D, K); }, routes: function () { return routes(D, K); } };
    var flush = function () { if (cur) out.push('<div class="mrpage" dir="' + dir + '">' + head + cur + '</div>'); cur = ''; };
    K.B.forEach(function (b) {
      if (b.pb || b.pbv) flush();
      if (b.t === 'h1') cur += '<h2 class="mrh2">' + esc(b.x) + '</h2>';
      else if (b.t === 'h2') cur += '<h3 class="mrh3">' + esc(b.x) + '</h3>';
      else if (b.t === 'h3') cur += '<h4 class="mrh4">' + esc(b.x) + '</h4>';
      else if (b.t === 'p') cur += '<p>' + esc(b.x) + '</p>';
      else if (b.t === 'note') cur += '<p class="mrnote">' + esc(b.x) + '</p>';
      else if (b.t === 'ul') cur += '<ul>' + b.items.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>';
      else if (b.t === 'fig') cur += '<figure><img class="mrfig" src="' + figs[b.k]().toDataURL('image/png') + '" alt="' + esc(b.cap) + '"><figcaption>' + esc(b.cap) + '</figcaption></figure>';
      else if (b.t === 'table') {
        cur += '<div class="tblwrap"><table class="tbl mrtbl"><thead><tr>' + b.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          b.rows.map(function (r, ri) {
            var lv = (b.lvl || [])[ri] || 0, bd = (b.bold || []).indexOf(ri) >= 0;
            return '<tr class="' + (bd ? 'mrb' : '') + '">' + r.map(function (v, i) { return '<td class="' + ((b.num || []).indexOf(i) >= 0 ? 'num' : '') + (i === 0 && lv ? ' mrl' + lv : '') + '"' + ((b.bcol || []).indexOf(i) >= 0 ? ' style="font-weight:700"' : '') + '>' + esc(v) + '</td>'; }).join('') + '</tr>';
          }).join('') + (b.foot ? '<tr class="mrtot">' + b.foot.map(function (v, i) { return '<td class="' + ((b.num || []).indexOf(i) >= 0 ? 'num' : '') + '">' + esc(v) + '</td>'; }).join('') + '</tr>' : '') + '</tbody></table></div>';
      }
    });
    flush();
    return out;
  }

  /* ---------------- Word (.docx) ---------------- */
  var enc = new TextEncoder();
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(entries) {
    var parts = [], central = [], off = 0;
    entries.forEach(function (e) {
      var name = enc.encode(e.name), data = typeof e.data === 'string' ? enc.encode(e.data) : e.data, crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name); off += 30 + name.length + data.length;
    });
    var cs = central.reduce(function (a, x) { return a + x.length; }, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, entries.length, true); e.setUint16(10, entries.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  function xe(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function canvasBytes(c) { var b = atob(c.toDataURL('image/png').split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function fetchBytes(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).then(function (b) { return new Uint8Array(b); }).catch(function () { return null; }); }
  function pngSize(u) { return u && u.length > 24 ? { w: (u[16] << 24 | u[17] << 16 | u[18] << 8 | u[19]) >>> 0, h: (u[20] << 24 | u[21] << 16 | u[22] << 8 | u[23]) >>> 0 } : { w: 1, h: 1 }; }

  function docx(D, o) {
    var K = content(D, o), T = K.T, rtl = K.lang === 'ar';
    return Promise.all([fetchBytes('mbco-logo.png'), fetchBytes('mbco-mark.png')]).then(function (imgs) {
      var media = [], rels = [], nImg = 0;
      var addImg = function (bytes) { if (!bytes) return null; nImg++; var id = 'rIdImg' + nImg; media.push({ name: 'word/media/image' + nImg + '.png', data: bytes }); var file = 'media/image' + nImg + '.png'; rels.push('<Relationship Id="' + id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image' + nImg + '.png"/>'); return { id: id, sz: pngSize(bytes), file: file }; };
      var EMU = 9525;
      var drawing = function (img, wPx, docPr, align) {
        if (!img) return '';
        var hPx = Math.round(wPx * img.sz.h / img.sz.w), cx = wPx * EMU, cy = hPx * EMU;
        return '<w:p><w:pPr><w:jc w:val="' + (align || 'center') + '"/><w:spacing w:before="0" w:after="120"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + docPr + '" name="Picture ' + docPr + '"/>' +
          '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + docPr + '" name="image' + docPr + '.png"/><pic:cNvPicPr/></pic:nvPicPr>' +
          '<pic:blipFill><a:blip r:embed="' + img.id + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
      };
      var bidi = rtl ? '<w:bidi/>' : '', rr = rtl ? '<w:rtl/>' : '';
      var run = function (t, p) { p = p || {}; return '<w:r><w:rPr>' + (p.b ? '<w:b/><w:bCs/>' : '') + (p.i ? '<w:i/><w:iCs/>' : '') + (p.color ? '<w:color w:val="' + p.color + '"/>' : '') + (p.sz ? '<w:sz w:val="' + p.sz + '"/><w:szCs w:val="' + p.sz + '"/>' : '') + rr + '</w:rPr><w:t xml:space="preserve">' + xe(t) + '</w:t></w:r>'; };
      var para = function (t, p) { p = p || {}; return '<w:p><w:pPr>' + (p.style ? '<w:pStyle w:val="' + p.style + '"/>' : '') + bidi + (p.jc ? '<w:jc w:val="' + p.jc + '"/>' : '') + (p.after !== undefined ? '<w:spacing w:after="' + p.after + '"' + (p.before !== undefined ? ' w:before="' + p.before + '"' : '') + '/>' : '') + (p.pb ? '<w:pageBreakBefore/>' : '') + '</w:pPr>' + (t === '' ? '' : run(t, p)) + '</w:p>'; };
      var cellP = function (t, p) { p = p || {}; return '<w:p><w:pPr>' + (p.keep ? '<w:keepNext/>' : '') + bidi + '<w:spacing w:before="30" w:after="30" w:line="252" w:lineRule="auto"/>' + (p.ind ? '<w:ind w:' + (rtl ? 'right' : 'left') + '="' + p.ind + '"/>' : '') + '<w:jc w:val="' + (p.jc || (rtl ? 'right' : 'left')) + '"/></w:pPr>' + run(t, p) + '</w:p>'; };
      var cell = function (t, w, p) { p = p || {}; return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (p.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + p.fill + '"/>' : '') + '<w:vAlign w:val="center"/></w:tcPr>' + cellP(t, p) + '</w:tc>'; };
      var BORD = '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="' + LINE + '"/><w:left w:val="single" w:sz="4" w:color="' + LINE + '"/><w:bottom w:val="single" w:sz="4" w:color="' + LINE + '"/><w:right w:val="single" w:sz="4" w:color="' + LINE + '"/><w:insideH w:val="single" w:sz="4" w:color="' + LINE + '"/><w:insideV w:val="single" w:sz="4" w:color="' + LINE + '"/></w:tblBorders>';
      var table = function (b, keepLast) {
        var W = b.widths, tw = W.reduce(function (a, x) { return a + x; }, 0), isNum = function (i) { return (b.num || []).indexOf(i) >= 0; };
        var x = '<w:tbl><w:tblPr>' + (rtl ? '<w:bidiVisual/>' : '') + '<w:tblW w:w="' + tw + '" w:type="dxa"/><w:jc w:val="center"/>' + BORD + '<w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + W.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>';
        x += '<w:tr><w:trPr><w:tblHeader/></w:trPr>' + b.head.map(function (h, i) { return cell(h, W[i], { fill: BRAND, color: 'FFFFFF', b: true, jc: 'center', sz: 19, keep: true }); }).join('') + '</w:tr>';
        b.rows.forEach(function (r, ri) {
          var keep = ri < b.rows.length - 1 || !!b.foot || !!keepLast, lv = (b.lvl || [])[ri] || 0, bd = (b.bold || []).indexOf(ri) >= 0;
          x += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + r.map(function (v, i) {
            return cell((i === 0 && lv ? (rtl ? '\u200F' : '') + (lv > 1 ? '–– ' : '– ') : '') + v, W[i], { fill: ri % 2 ? TINT : null, jc: isNum(i) ? 'center' : null, sz: 19, keep: keep, b: bd || (b.bcol || []).indexOf(i) >= 0, ind: i === 0 && lv ? lv * 280 : 0, color: i === 0 && lv ? '374151' : null });
          }).join('') + '</w:tr>';
        });
        if (b.foot) x += '<w:tr>' + b.foot.map(function (v, i) { return cell(v, W[i], { b: true, jc: isNum(i) || i > 0 ? 'center' : null, sz: 19, fill: 'EDE3F2', keep: !!keepLast }); }).join('') + '</w:tr>';
        return x + '</w:tbl>';
      };
      var logo = addImg(imgs[0]), mark = addImg(imgs[1]), FIG = { donut: addImg(canvasBytes(donut(K))), bars: addImg(canvasBytes(bars(D, K))), routes: (D.byRoute || []).length ? addImg(canvasBytes(routes(D, K))) : null };
      var B = '';
      // الغلاف
      B += '<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="1" w:color="' + BRAND + '"/></w:pBdr><w:spacing w:after="2400"/></w:pPr></w:p>';
      B += drawing(logo, 300, 1);
      B += para(T.title, { style: 'Title', jc: 'center', after: 80, before: 360 });
      B += para(T.sub, { jc: 'center', i: true, color: MUTED, sz: 18, after: 360 });
      B += para(K.P.label, { jc: 'center', color: '9B3BB0', sz: 24, after: 720 });
      var dRow = function (k, v) { return '<w:tr>' + cell(k, 2600, { fill: TINT, b: true, sz: 19 }) + cell(v, 6000, { sz: 19 }) + '</w:tr>'; };
      B += '<w:tbl><w:tblPr>' + (rtl ? '<w:bidiVisual/>' : '') + '<w:tblW w:w="8600" w:type="dxa"/><w:jc w:val="center"/>' + BORD + '<w:tblCellMar><w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="2600"/><w:gridCol w:w="6000"/></w:tblGrid>' +
        dRow(T.dt, T.docTitle) + dRow(T.dn, '') + dRow(T.date, dTxt(K.issued, K.lang, true)) + dRow(T.prep, T.dept) + dRow(T.status, K.status) + '</w:tbl>';
      B += para(T.company, { jc: 'center', color: MUTED, sz: 18, before: 1200, after: 0 });
      // المحتويات
      B += para(T.toc, { style: 'TOCHeading', pb: true });
      [['1.', T.s1], ['2.', T.s2], ['2.1', T.s21], ['2.2', T.s22], ['2.3', T.s23], ['3.', T.s3], ['4.', T.s4]].forEach(function (x) { B += para(x[0] + '  ' + x[1], { after: 120, b: x[0].length === 2 }); });
      // الكتل
      var nPic = 3;
      K.B.forEach(function (b, bi) {
        var nxt = K.B[bi + 1] || {};
        if (b.t === 'h1') B += para(b.x, { style: 'Heading1', pb: !!b.pb });
        else if (b.t === 'h2') B += para(b.x, { style: 'Heading2' });
        else if (b.t === 'h3') B += para(b.x, { style: 'Heading3' });
        else if (b.t === 'p') B += para(b.x, { jc: 'both', after: 160 });
        else if (b.t === 'note') B += para(b.x, { style: 'Caption', after: 200, before: 60 });
        else if (b.t === 'table') B += table(b, nxt.t === 'note') + (nxt.t === 'note' ? '' : para('', { after: 60 }));
        else if (b.t === 'fig') { B += drawing(FIG[b.k], b.w, nPic++); B += para(b.cap, { style: 'Caption', jc: 'center' }); }
        else if (b.t === 'ul') b.items.forEach(function (s) { B += '<w:p><w:pPr><w:pStyle w:val="ListParagraph"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>' + bidi + '<w:spacing w:after="100"/></w:pPr>' + run(s) + '</w:p>'; });
      });
      var sect = '<w:sectPr><w:headerReference w:type="default" r:id="rIdH1"/><w:footerReference w:type="default" r:id="rIdF1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1300" w:right="1134" w:bottom="1200" w:left="1134" w:header="560" w:footer="560" w:gutter="0"/><w:titlePg/>' + (rtl ? '<w:bidi/>' : '') + '</w:sectPr>';
      var NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
      var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + NS + '><w:body>' + B + sect + '</w:body></w:document>';
      // الرأس والتذييل
      var hdrRels = [], hImg = '';
      if (mark) { hdrRels.push('<Relationship Id="rIdM" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="' + mark.file + '"/>'); hImg = drawing({ id: 'rIdM', sz: mark.sz }, 44, 9, rtl ? 'right' : 'left').replace(/<w:p><w:pPr>[\s\S]*?<\/w:pPr>/, '').replace(/<\/w:p>$/, ''); }
      var header = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ' + NS + '><w:p><w:pPr>' + bidi + '<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="4" w:color="' + LINE + '"/></w:pBdr><w:tabs><w:tab w:val="right" w:pos="9638"/></w:tabs><w:spacing w:after="0"/></w:pPr>' + hImg + '<w:r><w:tab/></w:r>' + run(K.header, { i: true, color: MUTED, sz: 16 }) + '</w:p></w:hdr>';
      var fld = function (code) { return '<w:r><w:rPr><w:color w:val="' + MUTED + '"/><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:color w:val="' + MUTED + '"/><w:sz w:val="16"/></w:rPr><w:instrText xml:space="preserve"> ' + code + ' </w:instrText></w:r><w:r><w:rPr><w:color w:val="' + MUTED + '"/><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:color w:val="' + MUTED + '"/><w:sz w:val="16"/></w:rPr><w:t>1</w:t></w:r><w:r><w:rPr><w:color w:val="' + MUTED + '"/><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>'; };
      var footer = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ' + NS + '><w:p><w:pPr>' + bidi + '<w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="' + LINE + '"/></w:pBdr><w:jc w:val="center"/></w:pPr>' + run(T.company + '  ·  ' + T.page + ' ', { color: MUTED, sz: 16 }) + fld('PAGE') + run(' ' + T.of + ' ', { color: MUTED, sz: 16 }) + fld('NUMPAGES') + '</w:p></w:ftr>';
      var font = rtl ? 'Arial' : 'Calibri';
      var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="' + font + '" w:hAnsi="' + font + '" w:cs="Arial" w:eastAsia="' + font + '"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:color w:val="' + INK + '"/><w:lang w:val="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="288" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
        '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
        '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:qFormat/><w:rPr><w:b/><w:bCs/><w:color w:val="' + BRAND + '"/><w:sz w:val="48"/><w:szCs w:val="48"/></w:rPr></w:style>' +
        '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="3" w:color="' + BRAND + '"/></w:pBdr><w:spacing w:before="320" w:after="160"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="' + BRAND + '"/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr></w:style>' +
        '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:bCs/><w:color w:val="' + BRAND + '"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>' +
        '<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="4" w:space="2" w:color="' + LINE + '"/></w:pBdr><w:spacing w:before="200" w:after="100"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:bCs/><w:i/><w:iCs/><w:color w:val="' + BRAND + '"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:style>' +
        '<w:style w:type="paragraph" w:styleId="TOCHeading"><w:name w:val="TOC Heading"/><w:basedOn w:val="Heading1"/><w:qFormat/></w:style>' +
        '<w:style w:type="paragraph" w:styleId="Caption"><w:name w:val="caption"/><w:basedOn w:val="Normal"/><w:qFormat/><w:rPr><w:i/><w:iCs/><w:color w:val="' + MUTED + '"/><w:sz w:val="17"/><w:szCs w:val="17"/></w:rPr></w:style>' +
        '<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:ind w:left="720"/></w:pPr></w:style></w:styles>';
      var numbering = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr><w:rPr><w:color w:val="' + BRAND + '"/></w:rPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>';
      var settings = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:updateFields w:val="true"/><w:defaultTabStop w:val="720"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>';
      var docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/><Relationship Id="rIdSt" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/><Relationship Id="rIdH1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rIdF1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' + rels.join('') + '</Relationships>';
      var title = T.docTitle + ' — ' + K.P.short;
      var files = [
        { name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>' },
        { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>' },
        { name: 'docProps/core.xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + xe(title) + '</dc:title><dc:creator>' + xe(T.dept) + '</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + new Date().toISOString().slice(0, 19) + 'Z</dcterms:created></cp:coreProperties>' },
        { name: 'word/document.xml', data: doc }, { name: 'word/styles.xml', data: styles }, { name: 'word/numbering.xml', data: numbering }, { name: 'word/settings.xml', data: settings },
        { name: 'word/header1.xml', data: header }, { name: 'word/footer1.xml', data: footer }, { name: 'word/_rels/document.xml.rels', data: docRels },
        { name: 'word/_rels/header1.xml.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + hdrRels.join('') + '</Relationships>' }
      ].concat(media);
      return zip(files);
    });
  }

  function fileName(D, lang, ext) { var P = periodLabel(D, lang === 'ar' ? 'ar' : 'en'); return 'MBCO-Enforcement-Stations-' + (P.month ? 'Monthly-' + D.from.slice(0, 7) : D.from + '_' + D.to) + (lang === 'ar' ? '-AR' : '') + '.' + ext; }
  function caption(D, o) {
    var K = content(D, o), E = D.enf, C = D.cdc;
    return '📊 MBCO · ' + K.T.docTitle + '\n📅 ' + K.P.short + '\n' + K.T.a_ins + ': ' + fmt(E.buses) + ' · ' + K.T.e_pax + ': ' + fmt(E.pax) + ' (' + K.T.e_noT + ': ' + fmt(E.noT) + ')\n' +
      K.T.a_vio + ': ' + fmt(D.vio.n) + ' · ' + K.T.a_rdy + ': ' + fmt(D.stn.buses) + '\n' + K.T.a_cdc + ': ' + fmt(C.received) + ' · ' + K.T.c_closed + ': ' + fmt(C.closed) + ' (' + pc(C.closed, C.received) + ')';
  }
  /* 2.23.1: صندوق المطابقة – يطلع في المعاينة بس (مو في Word ولا PDF): أرقام يقارنها المسؤول مع الشيت مباشرة */
  function checkBox(D, o) {
    var e = (o && o.esc) || function (x) { return String(x); }, C = D.check || {}, V = D.vio || {};
    var li = function (a, b) { return '<li>' + a + ': <b class="num">' + b + '</b></li>'; };
    var h = '<div class="card mrchk noprint" id="mrCheck"><div class="chead"><span class="bar4"></span><h2>🔎 مطابقة الأرقام مع الشيت</h2></div>' +
      '<p class="muted">التقرير يقرأ نفس بيانات صفحتي الفحص وبلاغات العمليات (بدون الحالات الملغاة). للتأكد افتح شيت «Inspection and Violations» وفلتر عمود «اليوم التشغيلي» من <b class="ltr num">' + e(D.from) + '</b> إلى <b class="ltr num">' + e(D.to) + '</b>:</p><ul>' +
      li('ENF_Violations — عدد الصفوف', fmt(C.vioLive)) + li('ENF_Violations — مجموع عمود «قيمة المخالفة»', fmt(C.finesLive)) +
      li('ENF_Inspections — عدد الصفوف', fmt(C.insLive)) + li('STN_Readiness — عدد الصفوف', fmt(C.rdyLive)) +
      li('بلاغات العمليات المستلمة (نظام CDC)', fmt(C.cdcLive)) + '</ul>' +
      (C.vioArc || C.insArc || C.rdyArc || C.cdcArc ? '<p class="muted">ومن أرشيف 2026 (قبل بداية النظام): مخالفات ' + fmt(C.vioArc) + ' بقيمة ' + fmt(C.finesArc) + ' · فحص تذاكر ' + fmt(C.insArc) + ' · محطات ' + fmt(C.rdyArc) + ' · بلاغات ' + fmt(C.cdcArc) + '</p>' : '');
    var U = D.unlisted || [];
    if (U.length) {
      var n = U.reduce(function (a, x) { return a + x.n; }, 0);
      h += '<div class="mrwarn">⚠️ <b>' + fmt(n) + ' مخالفة نوعها مكتوب يدوياً ومو من اللائحة</b>، وتطلع في التقرير سطر واحد «أخرى» بدون قيمة:<ul>' +
        U.map(function (x) { return '<li>' + e(x.k) + ' <span class="num">×' + fmt(x.n) + '</span></li>'; }).join('') +
        '</ul>صحّحها قبل ما ترسل التقرير: في نظام الفحص شغّل <code>fixViolationTypes</code> للمعاينة ثم <code>fixViolationTypesApply</code>، وبعدها حدّث التقرير.</div>';
    }
    return h + '</div>';
  }

  window.MBCO_MONTHREP = { pages: pages, checkBox: checkBox, docx: docx, caption: caption, fileName: fileName, _t: { content: content, periodLabel: periodLabel } };
})();

/* MBCO – وضع العرض: بيانات تجريبية للتجربة قبل التركيب (يعمل عندما يكون HUB_URL فارغاً أو ?demo=1) */
window.MBCO_DEMO = (function () {
  var SECTIONS = [
    ['home', 'الرئيسية', 'Home', ''], ['cdc', 'بلاغات العمليات', 'Operations cases', 'ops'], ['ins', 'الفحص والمخالفات', 'Inspections & violations', 'ops'],
    ['car', 'إدارة الأسطول', 'Carlog', 'ops'], ['ramadan', 'تشغيل رمضان', 'Ramadan Operations', 'ops'], ['drvc', 'شكاوى ومقترحات السائقين', 'Driver complaints & suggestions', 'ops'], ['roster', 'جدول الشفتات', 'Roster', 'staff'], ['dist', 'توزيع الموظفين', 'Staff distribution', 'staff'], ['att', 'الحضور والغياب', 'Attendance', 'staff'],
    ['leaves', 'الإجازات', 'Leaves', 'staff'], ['requests', 'الطلبات الإدارية', 'Admin requests', 'staff'], ['guide', 'التوجيه والإرشاد', 'Guidance & counseling', 'staff'], ['people', 'أداء الموظفين', 'Staff performance', 'analysis'], ['teams', 'أداء الفرق', 'Team performance', 'analysis'],
    ['reports', 'التقرير اليومي', 'Daily report', 'analysis'], ['settings', 'الإعدادات والمستخدمين', 'Settings & users', 'system']
  ].map(function (s) { return { key: s[0], ar: s[1], en: s[2], group: s[3] }; });
  var USER = { emp_id: '10190', name: 'ماجد', role: 'Admin', team: 'ADM', team_name: 'الإدارة' };
  var DUSER = { emp_id: '11626', name: 'هتان سندي', role: 'Drivers', team: '', team_name: '' }, DRV_ONLY = false;
  var DSECTIONS = [{ key: 'drvrep', ar: 'تقرير إدارة السائقين', en: 'Drivers report', group: 'analysis' }, { key: 'settings', ar: 'الإعدادات والمستخدمين', en: 'Settings & users', group: 'system' }];
  function opDay() { return new Date(Date.now() + 3 * 3600e3 - 7 * 3600e3).toISOString().slice(0, 10); }
  function add(d, n) { var p = d.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
  function ok(x) { return new Promise(function (res) { setTimeout(function () { res(Object.assign({ ok: true }, x)); }, 250); }); }
  function fail(e) { return new Promise(function (res, rej) { setTimeout(function () { rej(new Error(e)); }, 250); }); }

  var DRV = null;
  function drvDemo() {
    if (DRV) return DRV;
    var D = opDay(), y = add(D, -1), y2 = add(D, -2);
    DRV = { users: [{ emp_id: '11626', name: 'هتان سندي', active: true, linked: true, tg_name: 'Hattan @hattan', linked_at: y2 + ' 09:12' }],
      cases: [
        { id: 'DS-0002', kind: 'S', status: 'new', created: D + ' 10:20', by_emp: '11626', by_name: 'هتان سندي', driver: '11512', date: '', time: '', st_type: 'وسطية', station: 'الأحوال المدنية (100)', inspector: '', category: 'منع الصعود بدون تذاكر', when_txt: '10:00 الصباح', desc: 'طلاب كثير يركبون من المحطة الساعة 10 بدون تذاكر ويأخرون حركة الحافلات. نقترح تواجد مفتش تذاكر وقت الذروة.', photo: false, updated: D + ' 10:20', updated_by: '', reply: '', history: [{ at: D + ' 10:20', by: 'هتان سندي', status: 'new', note: '' }] },
        { id: 'DC-0003', kind: 'C', status: 'wip', created: y + ' 16:05', by_emp: '11626', by_name: 'هتان سندي', driver: '12364', date: y, time: '14:30', st_type: 'رئيسية', station: 'المروة', inspector: 'غير معروف', category: '', when_txt: '', desc: 'المفتش رفع صوته على السائق أمام الركاب ورفض يسمع توضيحه عن الراكب.', photo: true, updated: y + ' 18:40', updated_by: 'ماجد', reply: 'نراجع كاميرات المحطة', history: [{ at: y + ' 16:05', by: 'هتان سندي', status: 'new', note: '' }, { at: y + ' 18:40', by: 'ماجد', status: 'wip', note: 'نراجع كاميرات المحطة' }] },
        { id: 'DC-0002', kind: 'C', status: 'done', created: y2 + ' 11:00', by_emp: '11626', by_name: 'هتان سندي', driver: '11274', date: y2, time: '09:15', st_type: 'وسطية', station: 'الزاهر (103)', inspector: '12010', category: '', when_txt: '', desc: 'المفتش أوقف الحافلة 15 دقيقة بدون سبب واضح.', photo: false, updated: y + ' 12:10', updated_by: 'ماجد', reply: 'تم التحقيق مع المفتش وتنبيهه كتابياً', history: [{ at: y2 + ' 11:00', by: 'هتان سندي', status: 'new', note: '' }, { at: y2 + ' 13:00', by: 'ماجد', status: 'wip', note: '' }, { at: y + ' 12:10', by: 'ماجد', status: 'done', note: 'تم التحقيق مع المفتش وتنبيهه كتابياً' }] },
        { id: 'DC-0001', kind: 'C', status: 'invalid', created: add(D, -5) + ' 20:30', by_emp: '11626', by_name: 'هتان سندي', driver: '10485', date: add(D, -5), time: '19:50', st_type: 'رئيسية', station: 'التنعيم', inspector: '', category: '', when_txt: '', desc: 'السائق يقول المفتش حرر مخالفة غلط على الراكب.', photo: false, updated: add(D, -4) + ' 09:00', updated_by: 'ماجد', reply: 'المخالفة صحيحة حسب التسجيل', history: [{ at: add(D, -5) + ' 20:30', by: 'هتان سندي', status: 'new', note: '' }, { at: add(D, -4) + ' 09:00', by: 'ماجد', status: 'invalid', note: 'المخالفة صحيحة حسب التسجيل' }] },
        { id: 'DS-0001', kind: 'S', status: 'done', created: add(D, -6) + ' 08:00', by_emp: '11626', by_name: 'هتان سندي', driver: '11837', date: '', time: '', st_type: 'رئيسية', station: 'قطار الحرمين', inspector: '', category: 'تحرير مخالفات', when_txt: '7–9 م', desc: 'ركاب كثير يرفضون الدفع بعد وصول القطار.', photo: false, updated: add(D, -3) + ' 10:00', updated_by: 'ماجد', reply: 'أضفنا مفتش في الفترة المسائية', history: [{ at: add(D, -6) + ' 08:00', by: 'هتان سندي', status: 'new', note: '' }, { at: add(D, -3) + ' 10:00', by: 'ماجد', status: 'done', note: 'أضفنا مفتش في الفترة المسائية' }] }
      ] };
    return DRV;
  }

  function home(date, heatDays) {
    var D = date || opDay();
    var mul = heatDays === 30 ? 4 : 1;
    var heat = [[1, 2, 4, 3, 1, 0], [0, 1, 2, 2, 0, 0], [2, 3, 6, 5, 1, 0], [0, 1, 1, 2, 0, 0], [1, 2, 5, 4, 2, 1], [0, 0, 1, 1, 0, 0], [3, 5, 14, 9, 3, 1], [2, 4, 8, 7, 2, 0], [0, 1, 2, 1, 0, 0], [1, 1, 3, 2, 1, 0], [0, 2, 4, 3, 0, 0], [1, 3, 7, 6, 2, 0], [0, 1, 2, 1, 0, 0]];
    var routes = ['1', '2', '3', '4', '5', '6', '7A', '7B', '8', '9', '10', '11', '12'];
    var last7 = [44, 58, 51, 66, 48, 61, 64].map(function (n, i) { return { date: add(D, i - 6), n: n }; });
    return {
      date: D, today: opDay(), isToday: D === opDay(), updated: new Date().toTimeString().slice(0, 5), heatDays: heatDays,
      systems: [],
      shifts: [
        { team: 'المحطات · الثانية (Team B)', time: '15:00–00:00', state: 'running', lead: 'صقر المجنوني', att: '5 / 6', dist: { label: 'معتمد', tone: 'ok' }, prep: { label: 'معتمد', tone: 'ok' } },
        { team: 'التذاكر · الثانية (Team D2)', time: '15:00–00:00', state: 'running', lead: 'سليمان الحازمي', att: '8 / 9', dist: { label: 'معتمد', tone: 'ok' }, prep: { label: 'بانتظار', tone: 'warn' } },
        { team: 'المحطات · الثالثة (Team C)', time: '23:00–08:00', state: 'upcoming', lead: 'مخلد العتيبي', att: '—', dist: { label: 'لم يُوزَّع بعد', tone: 'warn' }, prep: { label: 'قادمة', tone: 'muted' } }
      ],
      kpis: [
        { label: 'الحضور', sys: 'الروستر', val: 91, target: 95 }, { label: 'التوزيع قبل بداية الوردية', sys: 'الروستر', val: 83, target: 100 },
        { label: 'استلام بلاغ CDC خلال 10 د', sys: 'CDC', val: 78, target: 90 }, { label: 'الوصول للبلاغ خلال 30 د', sys: 'CDC', val: 86, target: 90 },
        { label: 'طلبات عولجت قبل التصعيد', sys: 'الإجازات · 7 أيام', val: 100, target: 100 }, { label: 'بلاغات فعّالة', sys: 'CDC', val: 63, target: 80 }, { label: 'تسليم السيارة بنفسه', sys: 'Carlog · 7 أيام', val: 88, target: 95 }
      ],
      cdc: { today: 27, open: 4, avgArrive: 18, waitingPatrol: 2, outcomes: [{ name: 'إنزال الراكب', n: 9 }, { name: 'مخالفة', n: 6 }, { name: 'تعذر التواصل', n: 5 }, { name: 'أخرى', n: 7 }] },
      ins: { inspections: 64, violations: 9, fines: 1800, coverageH: 14, last7: last7, rdy: { n: 41, items: [{ k: 'cctv', n: 3 }, { k: 'screens', n: 2 }, { k: 'validator', n: 2 }, { k: 'clean', n: 1 }, { k: 'uniform', n: 4 }] } },
      rst: { present: 31, absent: 2, leaveOff: 9, expected: 33, late: 3, lateMin: 47, permissions: 1, withdrawals: 0, rate: 94 },
      req: { pendingSup: 3, pendingMena: 2, adminNew: 4, adminDoing: 1, recent: [
        { type: 'مرضية · يومان', who: 'موظف من المحطات', status: 'بانتظار المشرف', tone: 'warn' },
        { type: 'سنوية · 5 أيام', who: 'موظف من التذاكر', status: 'موافقة المشرف – بانتظار Mena-Me', tone: 'accent' },
        { type: 'تعريف بالراتب', who: 'موظف من التذاكر', status: 'قيد التنفيذ', tone: 'ok' }] },
      car: { kmToday: 212, handoversToday: 5, openFaults: 1, vehicles: [
        { id: '6765', plate: 'DSR 6765', where: 'في المكتب', tone: 'ok', odo: 197863, oilLeft: 2137, oilPct: 21, oilTone: 'ok', inShop: false },
        { id: '6768', plate: 'DSR 6768', where: 'مع موظف · 3 س', tone: 'warn', odo: 220796, oilLeft: 340, oilPct: 3, oilTone: 'warn', inShop: false },
        { id: '6755', plate: 'DSR 6755', where: 'في الورشة', tone: 'bad', odo: 192722, oilLeft: null, oilPct: null, oilTone: 'bad', inShop: true }] },
      alerts: [
        { sys: 'CDC', tone: 'bad', text: 'بلاغ مسار 7A بدون استلام منذ 32 دقيقة' },
        { sys: 'الروستر', tone: 'warn', text: 'المحطات · الثالثة لم تُوزَّع بعد' },
        { sys: 'الإجازات', tone: 'warn', text: 'طلب قارب التصعيد (11 ساعة)' },
        { sys: 'Carlog', tone: 'warn', text: 'مركبة 6768 باقي 340 كم على تغيير الزيت' }
      ], alertsTotal: 4,
      heat: { cols: ['07–11', '11–15', '15–19', '19–23', '23–03', '03–07'], rows: routes.map(function (r, i) { return { route: r, cells: heat[i].map(function (n) { return n * mul; }) }; }), top: { route: '7A', col: '15–19', n: 14 * mul } },
      stations: [{ name: 'المروة', n: 23 * mul }, { name: 'قطار الحرمين', n: 18 * mul }, { name: 'جبل الكعبة', n: 12 * mul }, { name: 'التنعيم', n: 9 * mul }, { name: 'الأحوال المدنية (100)', n: 6 * mul }],
      buses: [{ no: 'MA1234', what: 'بلاغات CDC', n: 4 }, { no: 'MS5678', what: 'مخالفات', n: 3 }, { no: 'MA4321', what: 'بلاغات CDC', n: 3 }],
      people: [
        { name: 'موظف تجريبي 1', id: '10001', team: 'التذاكر · 2', post: 'استلام حالات CDC · مسارات 3، 7A', cdc: 6, ins: 4, vio: 2, car: '6768', att: 'حاضر', attTone: 'ok' },
        { name: 'موظف تجريبي 2', id: '10002', team: 'التذاكر · 2', post: 'فحص ميداني · مسارات 1، 5', cdc: 2, ins: 11, vio: 3, car: '', att: 'حاضر · متأخر 15 د', attTone: 'warn' },
        { name: 'موظف تجريبي 3', id: '10003', team: 'المحطات · 2', post: 'المروة', cdc: 0, ins: 9, vio: 1, car: '', att: 'حاضر', attTone: 'ok' },
        { name: 'موظف تجريبي 4', id: '10004', team: 'المحطات · 2', post: 'قطار الحرمين', cdc: 0, ins: 7, vio: 0, car: '', att: 'حاضر', attTone: 'ok' },
        { name: 'موظف تجريبي 5', id: '10005', team: 'التذاكر · 2', post: 'دعم المحطات · التنعيم', cdc: 1, ins: 5, vio: 1, car: '', att: 'غائب', attTone: 'bad' }
      ],
      dict: { 'صقر المجنوني': 'Saqer Almajnuni', 'سليمان الحازمي': 'Sulaiman Alhazmi', 'مخلد العتيبي': 'Mukhlid Alotaibi', 'موظف تجريبي 1': 'Demo employee 1', 'موظف تجريبي 2': 'Demo employee 2', 'موظف تجريبي 3': 'Demo employee 3', 'موظف تجريبي 4': 'Demo employee 4', 'موظف تجريبي 5': 'Demo employee 5' },
      badges: { cdc: 4, leaves: 5, requests: 4, car: 2 }
    };
  }

  /** التقرير اليومي المطوّر (v2.7): نفس أرقام التصور المعتمد */
  function reportX(date) {
    var D = date || opDay();
    var dr = function (id, name, ph, issue, reason, bus, route, time, n30, coord, place, pax) { return { id: id, name: name, phone: ph, issue: issue, reason: reason || '', bus: bus, route: route, time: time, n30: n30, coord: !!coord, place: place || '', pax: pax || 0 }; };
    return {
      date: D, generated: D + ' 23:10', repeatMin: 3,
      sum: { cdc: { n: 27, avg7: 23 }, eff: { rate: 63, avg7: 71, effective: 17, wasted: 10 }, unreach: { n: 5, wrong: 2, off: 2, noans: 1 }, uniform: { n: 4, avg7: 5 },
        its: { buses: 6, recurring: 3 }, top: { route: '7A', n: 14, col: '15–19' }, repeaters: ['48213', '47102'], oldest: { bus: 'MA1234', faults: ['cctv'], open: 6 } },
      act: { drivers: 9, its: 6, cdc: 4, enf: 3, fleet: 1 },
      drivers: [
        dr('48213', 'سائق تجريبي 1', '055 000 0101', 'unreach', 'wrong', 'MA1234', '7A', '16:40', 4, true),
        dr('47102', 'سائق تجريبي 2', '055 000 0102', 'unreach', 'off', 'MS5678', '3', '17:15', 3, true),
        dr('49330', 'سائق تجريبي 3', '055 000 0103', 'noticket', '', 'MA4321', '7B', '18:05', 2, false, '', 2),
        dr('46021', 'سائق تجريبي 4', '055 000 0104', 'unreach', 'noans', 'MA2210', '11', '15:50', 2),
        dr('45590', 'سائق تجريبي 6', '055 000 0106', 'uniform', '', 'MA3007', '1', '08:30', 2, false, 'الزاهر'),
        dr('48877', 'سائق تجريبي 5', '055 000 0105', 'unreach', 'wrong', 'MS1180', '5', '19:20', 1, true),
        dr('47745', 'سائق تجريبي 7', '055 000 0107', 'uniform', '', 'MS2045', '9', '10:10', 1, false, 'المنصور'),
        dr('49012', 'سائق تجريبي 8', '055 000 0108', 'uniform', '', 'MA0981', '4', '11:45', 1, false, 'النوارية'),
        dr('46688', 'سائق تجريبي 9', '055 000 0109', 'unreach', 'off', 'MA1502', '10', '20:35', 1, true)
      ], driversTotal: 9,
      its: [
        { bus: 'MA1234', faults: ['cctv'], src: 'rdy', place: 'الزاهر', cdcN: 0, first: add(D, -6), n30: 4, open: 6 },
        { bus: 'MS5678', faults: ['screens'], src: 'rdy', place: 'المنصور', cdcN: 0, first: add(D, -4), n30: 3, open: 4 },
        { bus: 'MA4321', faults: ['validator'], src: 'cdc', place: '', cdcN: 2, first: add(D, -3), n30: 3, open: 3 },
        { bus: 'MA3007', faults: ['cctv'], src: 'rdy', place: 'العزيزية', cdcN: 0, first: add(D, -1), n30: 2, open: 1 },
        { bus: 'MA2210', faults: ['cctv', 'screens'], src: 'rdy', place: 'النوارية', cdcN: 0, first: D, n30: 1, open: 0 },
        { bus: 'MS1180', faults: ['validator'], src: 'cdc', place: '', cdcN: 1, first: D, n30: 1, open: 0 }
      ], itsTotal: 6,
      fleet: [{ bus: 'MA0981', place: 'الأحوال المدنية', n30: 1 }],
      cdcq: { total: 27, effective: 17, wasted: 10, lostMin: 140, phoneIssues: 4, reasons: { off: 2, noans: 1, wrong: 2, unreach: 0, valid: 3, left: 2, 'false': 0, not_taken: 0 },
        ops: [{ name: 'منسق أ', n: 11, wasted: 6, pct: 55 }, { name: 'منسق ب', n: 9, wasted: 3, pct: 33 }, { name: 'منسق ج', n: 7, wasted: 1, pct: 14 }] },
      hot: { routes: [{ name: '7A', n: 14, avg: 8, d: 6 }, { name: '7B', n: 8, avg: 6, d: 2 }, { name: '11', n: 7, avg: 7, d: 0 }, { name: '3', n: 6, avg: 7, d: -1 }],
        stations: [{ name: 'الزاهر', n: 9, avg: 5, d: 4 }, { name: 'المنصور', n: 7, avg: 5, d: 2 }, { name: 'النوارية', n: 6, avg: 6, d: 0 }, { name: 'العزيزية', n: 4, avg: 5, d: -1 }],
        peak: { route: '7A', n: 14, col: '15–19' } },
      systems: [{ code: 'CDC', ok: true }, { code: 'INS', ok: true }]
    };
  }

  function section(key, from, to) {
    to = to || opDay(); from = from || add(to, -6);
    var cols = function (a) { return a.map(function (c) { return { key: c[0], ar: c[1], en: c[2] }; }); };
    var R = function (n, fn) { var a = []; for (var i = 0; i < n; i++) a.push(fn(i)); return a; };
    var day = function (i) { return add(to, -(i % 7)); };
    var res = { key: key, from: from, to: to, systems: [], canOpenDashboard: true };
    var routes = ['3', '7A', '7B', '11', '5', '1'], sts = ['المروة', 'قطار الحرمين', 'جبل الكعبة', 'التنعيم'];
    if (key === 'dist') {
      var people = [['10131', 'مخلد العتيبي', 'Mukhlid Alotaibi', 'STN', 'fixedTL'], ['12271', 'علي سلامي', 'Ali Salami', 'STN', 'fixed'], ['12279', 'نزار الحربي', 'Nezar Alharbi', 'STN', 'rot'], ['12310', 'زياد المالكي', 'Ziyad Almalki', 'STN', 'rot'], ['12400', 'عبدالعزيز الزهراني', 'Abdulaziz Alzahrani', 'STN', 'fixed2'],
        ['10171', 'سليمان الحازمي', 'Sulaiman Alhazmi', 'ENF', 'rot'], ['10675', 'عماد برناوي', 'Emad Barnawi', 'ENF', 'fixedCDC'], ['11686', 'عمر رمضان', 'Omar Ramadan', 'ENF', 'rot']];
      var enf = ['CDC Route Calls +(Violations)', 'Field Inspection (Bus Hopping)', 'تمركز: الزاهر', 'Station Support: المروة'];
      var nd = Math.round((Date.parse(to) - Date.parse(from)) / 864e5) + 1, items = [];
      people.forEach(function (pp, k) {
        for (var i = 0; i < nd; i++) {
          if ((i + k) % 8 >= 6) continue;
          var d = add(from, i), place;
          if (pp[4] === 'fixedTL') place = 'TL';
          else if (pp[4] === 'fixed') place = 'المروة';
          else if (pp[4] === 'fixed2') place = i % 5 === 0 ? 'التنعيم' : 'قطار الحرمين';
          else if (pp[4] === 'fixedCDC') place = enf[0];
          else place = pp[3] === 'STN' ? sts[(i + k) % 4] : enf[(i + k) % 4];
          items.push({ shift_date: d, shift: String(1 + k % 3), team: pp[3], emp_id: pp[0], emp_name: pp[2], report_label: place, location_type: pp[3] === 'STN' ? 'محطة' : 'ميداني', route: '', break_start: '' });
        }
      });
      var by = {}, places = {};
      items.forEach(function (r) { var pl = /^TL/.test(r.report_label) ? 'مسؤول الوردية (TL)' : r.report_label; r.place = pl; (by[r.emp_id] = by[r.emp_id] || []).push(r); places[pl] = (places[pl] || 0) + 1; });
      var emps = people.filter(function (pp) { return by[pp[0]]; }).map(function (pp) {
        var l = by[pp[0]], cnt = {}; l.forEach(function (x) { cnt[x.place] = (cnt[x.place] || 0) + 1; });
        var locs = Object.keys(cnt).map(function (k2) { return { p: k2, n: cnt[k2] }; }).sort(function (a, b) { return b.n - a.n; });
        var last = l[l.length - 1].place, streak = 0; for (var j = l.length - 1; j >= 0 && l[j].place === last; j--) streak++;
        var share = Math.round(locs[0].n / l.length * 100), isTL = /TL/.test(locs[0].p);
        return { emp_id: pp[0], name: pp[1], name_en: pp[2], team: pp[3], shifts: l.length, distinct: locs.length, top: locs[0].p, topN: locs[0].n, share: share, streak: streak, lastPlace: last, state: l.length < 3 ? 'few' : (!isTL && (share >= 70 || (streak >= 3 && !/TL/.test(last)))) ? 'fixed' : 'rotating', locs: locs, timeline: l.slice(-14).map(function (x) { return { d: x.shift_date, s: x.shift, p: x.place }; }) };
      }).sort(function (a, b) { var o = { fixed: 0, rotating: 1, few: 2 }; return o[a.state] - o[b.state] || b.share - a.share; });
      res.dist = { emps: emps, places: Object.keys(places).map(function (k2) { return { p: k2, n: places[k2] }; }).sort(function (a, b) { return b.n - a.n; }) };
      res.kpis = [{ label: 'موظفين موزعين', value: emps.length }, { label: 'ثابتين في نفس الموقع', value: emps.filter(function (e) { return e.state === 'fixed'; }).length, tone: 'warn' }, { label: 'يتنقلون بين المواقع', value: emps.filter(function (e) { return e.state === 'rotating'; }).length, tone: 'ok' }, { label: 'بنود توزيع', value: items.length }];
      res.columns = cols([['shift_date', 'التاريخ', 'Date'], ['shift', 'الوردية', 'Shift'], ['team', 'الفريق', 'Team'], ['emp_name', 'الموظف', 'Employee'], ['place', 'الموقع', 'Location'], ['location_type', 'نوع الموقع', 'Location type']]);
      res.rows = items.map(function (r) { return Object.assign({}, r, { team_code: r.team, team: r.team === 'STN' ? 'فريق المحطات' : 'فريق التذاكر' }); }).reverse();
      return res;
    }
    if (key === 'cdc') {
      res.kpis = [{ label: 'عدد البلاغات', value: 168 }, { label: 'مفتوحة', value: 4, tone: 'bad' }, { label: 'متوسط الوصول (د)', value: 19 }, { label: 'مخالفات محررة', value: 31 }];
      res.columns = cols([['id', 'رقم البلاغ', 'Case'], ['time', 'الوقت', 'Time'], ['route', 'المسار', 'Route'], ['station', 'المحطة', 'Station'], ['bus', 'الحافلة', 'Bus'], ['empName', 'المفتش', 'Inspector'], ['status', 'الحالة', 'Status'], ['outcome', 'النتيجة', 'Outcome']]);
      res.rows = R(40, function (i) { return { id: 'T-' + (1400 - i), time: day(i) + ' ' + (10 + i % 12) + ':' + (10 + i % 49), route: routes[i % 6], station: sts[i % 4], bus: 'MA' + (1200 + i * 7), empName: 'موظف تجريبي ' + (1 + i % 5), status: i < 4 ? 'في الطريق' : 'مغلق', outcome: i < 4 ? '' : ['إنزال', 'مخالفة', 'شراء تذكرة'][i % 3] }; });
    } else if (key === 'car') {
      var h = home(to, 7);
      res.vehicles = h.car.vehicles;
      res.kpis = [{ label: 'عهدات', value: 34 }, { label: 'كيلومترات', value: '1,486' }, { label: 'بلاغات أعطال مفتوحة', value: 1, tone: 'warn' }, { label: 'لم يسلّم بنفسه', value: 4 }];
      res.columns = cols([['case_id', 'الرقم', 'ID'], ['type', 'النوع', 'Type'], ['vehicle_id', 'المركبة', 'Vehicle'], ['emp_name', 'الموظف', 'Employee'], ['start_time', 'البداية', 'Start'], ['end_time', 'النهاية', 'End'], ['distance_km', 'كم', 'km'], ['status', 'الحالة', 'Status']]);
      res.rows = R(20, function (i) { return { case_id: 'VEH-HND-' + day(i).replace(/-/g, '') + '-000' + (1 + i % 5), type: 'عهدة مركبة', vehicle_id: ['6765', '6768', '6755'][i % 3], emp_name: 'موظف تجريبي ' + (1 + i % 5), start_time: day(i) + ' 08:1' + i % 10, end_time: i ? day(i) + ' 15:4' + i % 10 : '', distance_km: i ? 30 + i * 3 : '', status: i ? 'مغلقة' : 'مفتوحة' }; });
    } else if (key === 'att') {
      res.kpis = [{ label: 'نسبة الحضور', value: '94%' }, { label: 'غياب', value: 6, tone: 'bad' }, { label: 'تأخير (مرات / دقائق)', value: '11 / 164', tone: 'warn' }, { label: 'استئذان أو انسحاب', value: 3 }];
      res.columns = cols([['shift_date', 'التاريخ', 'Date'], ['shift', 'الوردية', 'Shift'], ['team', 'الفريق', 'Team'], ['emp_name', 'الموظف', 'Employee'], ['att_status', 'الحالة', 'Status'], ['late_min', 'التأخير (د)', 'Late (min)'], ['late_type', 'نوع التأخير', 'Late type'], ['exit_time', 'استئذان/انسحاب', 'Exit']]);
      res.rows = R(30, function (i) { return { shift_date: day(i), shift: String(1 + i % 2), team: i % 2 ? 'التذاكر' : 'المحطات', emp_name: 'موظف تجريبي ' + (1 + i % 5), att_status: i % 9 === 3 ? 'غائب' : i % 11 === 5 ? 'انسحاب' : i % 13 === 6 ? 'استئذان' : i % 10 === 8 ? 'إجازة' : 'حاضر', late_min: i % 7 === 2 ? 15 : '', late_type: i % 7 === 2 ? 'متأخر عن بصمة الدخول' : '', exit_time: i % 11 === 5 || i % 13 === 6 ? '13:20' : '' }; });
    } else {
      res.kpis = [{ label: 'سجلات', value: 24 }, { label: 'مفتوحة', value: 3, tone: 'warn' }, { label: 'مغلقة', value: 21 }, { label: 'ملاحظات', value: 2 }];
      res.columns = cols([['case_id', 'الرقم', 'ID'], ['shift_date', 'التاريخ', 'Date'], ['team', 'الفريق', 'Team'], ['emp_name', 'الموظف', 'Employee'], ['station', 'المحطة', 'Station'], ['route', 'المسار', 'Route'], ['status', 'الحالة', 'Status']]);
      res.rows = R(24, function (i) { return { case_id: key.toUpperCase() + '-' + day(i).replace(/-/g, '') + '-000' + (1 + i % 9), shift_date: day(i), team: i % 2 ? 'التذاكر' : 'المحطات', emp_name: 'موظف تجريبي ' + (1 + i % 5), station: sts[i % 4], route: routes[i % 6], status: i < 3 ? 'مفتوحة' : 'مغلقة' }; });
    }
    return res;
  }




  /* بيانات تجريبية لإدارة الأسطول */
  var CAR_DEMO = null;
  function carDemo(from, to) {
    var today = opDay(), F = from || today, T = to || today;
    var ms = function (d, hm) { return Date.parse(d + 'T' + hm + ':00+03:00'); };
    if (!CAR_DEMO) {
      var y = add(today, -1);
      CAR_DEMO = {
        handovers: [
          { case_id: 'VEH-HND-' + y.replace(/-/g, '') + '-0001', vehicle_id: '6768', plate: 'DSR 6768', emp_id: '10093', emp_name: 'Anwar M. Allahyani', team: 'STN', shift: 'الأولى', start_time: ms(y, '07:30'), end_time: ms(y, '15:41'), duration_min: 491, start_odometer: 223552, end_odometer: 223714, distance_km: 162, start_condition: 'سليمة', end_condition: 'سليمة', close_method: 'تسليم للمكتب', start_photo_url: 'https://example.com/a', end_photo_url: 'https://example.com/b' },
          { case_id: 'VEH-HND-' + y.replace(/-/g, '') + '-0002', vehicle_id: '6755', plate: 'DSR 6755', emp_id: '10090', emp_name: 'Sami A. Alhawsawi', team: 'ENF', shift: 'الأولى', start_time: ms(y, '07:55'), end_time: ms(y, '14:56'), duration_min: 421, start_odometer: 195533, end_odometer: 195654, distance_km: 121, start_condition: 'سليمة', end_condition: 'سليمة', close_method: 'تسليم للمكتب' },
          { case_id: 'VEH-HND-' + y.replace(/-/g, '') + '-0003', vehicle_id: '6765', plate: 'DSR 6765', emp_id: '11935', emp_name: 'Ali A. Alshahrani', team: 'ADM', shift: 'الإدارية', start_time: ms(y, '10:05'), end_time: ms(y, '11:19'), duration_min: 73, start_odometer: 198860, end_odometer: 198888, distance_km: 28, start_condition: 'سليمة', end_condition: 'يوجد ملاحظة', end_note: 'المكيف ضعيف', close_method: 'تسليم للمكتب' },
          { case_id: 'VEH-HND-' + today.replace(/-/g, '') + '-0001', vehicle_id: '6755', plate: 'DSR 6755', emp_id: '11687', emp_name: 'Turki K. Bakhashwin', team: 'ENF', shift: 'الأولى', start_time: ms(today, '07:40'), end_time: ms(today, '09:10'), duration_min: 90, start_odometer: 195654, end_odometer: 195700, distance_km: 46, start_condition: 'سليمة', end_condition: 'سليمة', close_method: 'استلام من زميل', end_emp_name: 'Muteb S. Alharbi', next_case_id: 'VEH-HND-' + today.replace(/-/g, '') + '-0002' },
          { case_id: 'VEH-HND-' + today.replace(/-/g, '') + '-0002', vehicle_id: '6755', plate: 'DSR 6755', emp_id: '12293', emp_name: 'Muteb S. Alharbi', team: 'STN', shift: 'الأولى', start_time: ms(today, '09:10'), start_odometer: 223790, start_condition: 'سليمة', prev_case_id: 'VEH-HND-' + today.replace(/-/g, '') + '-0001' }
        ],
        faults: [{ case_id: 'VEH-FLT-' + today.replace(/-/g, '') + '-0001', vehicle_id: '6765', plate: 'DSR 6765', fault_type: 'المكيف', severity: 'تعمل', description: 'التكييف لا يبرد', emp_id: '11935', emp_name: 'Ali A. Alshahrani', team: 'ADM', start_time: ms(today, '08:20'), status: 'مفتوحة' }],
        maint: [{ case_id: 'VEH-MNT-' + y.replace(/-/g, '') + '-0001', vehicle_id: '6765', plate: 'DSR 6765', maint_type: 'Engine Oil and Filter Change / تغيير زيت المحرك والفلتر', status: 'مغلقة', start_time: ms(y, '12:00'), end_time: ms(y, '16:30'), duration_min: 270, start_odometer: 188888, end_odometer: 188888, interval_km: 10000, next_due_km: 198888, start_note: 'ورشة الشركة', end_note: 'تم تغيير الزيت والفلتر', closed_by_name: 'Ali A. Alshahrani' }]
      };
    }
    var Dm = CAR_DEMO, now = Date.now(), ws = ms(F, '07:00'), we = ms(add(T, 1), '07:00');
    var hs = Dm.handovers.filter(function (r) { return r.start_time < we && (!r.end_time || r.end_time >= ws); });
    var open = function (vid) { return Dm.handovers.filter(function (r) { return r.vehicle_id === vid && !r.end_time; })[0]; };
    var lastOdo = function (vid) { var m = 0; Dm.handovers.forEach(function (r) { if (r.vehicle_id === vid) m = Math.max(m, r.end_odometer || 0, r.start_odometer || 0); }); return m; };
    var veh = [['6765', 'DSR 6765', 'NC-4002'], ['6768', 'DSR 6768', 'NC-0003'], ['6755', 'DSR 6755', 'NC-0002']].map(function (v) {
      var o = open(v[0]), lo = lastOdo(v[0]), fl = Dm.faults.filter(function (f) { return f.vehicle_id === v[0] && f.status === 'مفتوحة'; });
      var due = v[0] === '6765' ? 198888 + 10000 : v[0] === '6768' ? 231881 : 200898, rem = due - lo;
      return { vehicle_id: v[0], plate: v[1], vehicle_code: v[2], state: o ? 'out' : 'in', cond: fl.length ? 'warn' : 'ok', holder: o ? { case_id: o.case_id, emp_name: o.emp_name, team: o.team, start_time: o.start_time } : null, lastOdo: lo, faults: fl, maint: null,
        dues: [{ name: 'Engine Oil and Filter Change / تغيير زيت المحرك والفلتر', due: due, rem: rem, level: rem <= 0 ? 'over' : rem < 500 ? 'warn' : 'ok', interval: 10000 }], maintAlert: rem <= 0 ? 'over' : rem < 500 ? 'warn' : '' };
    });
    return { vehicles: veh, handovers: hs, faults: Dm.faults, maint: Dm.maint, requests: [], labels: { note: 'يوجد ملاحظة', peer: 'استلام من زميل', stop: 'متوقفة', open: 'مفتوحة' }, teams: { ENF: 'التذاكر', STN: 'المحطات', ADM: 'الإدارة' },
      ws: ws, we: we, now: now, today: today, from: F, to: T, templateReady: true, admins: [{ id: '10190', name: 'Majid N. Alhashmy', phone: '0540000000' }, { id: '11935', name: 'Ali A. Alshahrani', phone: '0547000000' }],
      maintTypes: [{ code: 'PM', name: 'Preventive Maintenance / الصيانة الوقائية' }, { code: 'OIL', name: 'Engine Oil and Filter Change / تغيير زيت المحرك والفلتر' }, { code: 'BRK_INS', name: 'Brake System Inspection / فحص نظام الفرامل' }, { code: 'AC', name: 'Air Conditioning Service / صيانة نظام تكييف الهواء' }], warnKm: 500 };
  }
  function carDemoAct(p) {
    var Dm = CAR_DEMO, now = Date.now();
    if (p.kind === 'cancel') {
      var i = Dm.handovers.findIndex(function (r) { return r.case_id === p.id; }), r = Dm.handovers[i], restored = '', to = '';
      if (r.prev_case_id) { var pr = Dm.handovers.filter(function (x) { return x.case_id === r.prev_case_id; })[0]; if (pr) { ['end_time', 'end_odometer', 'distance_km', 'close_method', 'end_emp_name', 'next_case_id', 'duration_min', 'end_condition'].forEach(function (k) { delete pr[k]; }); restored = pr.case_id; to = pr.emp_name; } }
      Dm.handovers.splice(i, 1);
      return { id: p.id, restored: restored, restored_to: to };
    }
    if (p.kind === 'fault') { Dm.faults.forEach(function (f) { if (f.case_id === p.id) { f.status = 'مغلقة'; f.end_time = now; f.duration_min = Math.round((now - f.start_time) / 60000); f.resolution_note = p.note; f.resolved_by_name = USER.name; } }); return {}; }
    if (p.kind === 'close') { Dm.handovers.forEach(function (r) { if (r.case_id === p.id) { r.end_time = now; r.end_odometer = +p.odo || r.start_odometer; r.distance_km = r.end_odometer - r.start_odometer; r.close_method = 'إغلاق إداري'; r.duration_min = Math.round((now - r.start_time) / 60000); } }); return {}; }
    return { id: 'VEH-REQ-DEMO', pdf: null, xlsx: null };
  }

  /* بيانات تجريبية لمحرر الروستر */
  var ROS_DEMO = null;
  function rosDemoInit() {
    if (ROS_DEMO) return ROS_DEMO;
    var shifts = [['1', 'الوردية الأولى', '07:00', '16:00', 'WORK', '#EDE3F3'], ['2', 'الوردية الثانية', '15:00', '00:00', 'WORK', '#D9C6E8'], ['3', 'الوردية الثالثة', '23:00', '08:00', 'WORK', '#C3A5DB'],
      ['4', 'دوام مكتبي', '09:00', '18:00', 'WORK', '#E9DDF0'], ['5', 'دوام مكتبي (2)', '10:00', '19:00', 'WORK', '#E9DDF0'], ['T', 'تدريب', '08:00', '17:00', 'OTHER', '#FDE7C8'],
      ['X', 'أوف', '', '', 'OFF', '#E5E7EB'], ['AL', 'إجازة سنوية', '', '', 'LEAVE', '#F6D7B0'], ['SL', 'إجازة مرضية', '', '', 'LEAVE', '#F4C7C3']].map(function (x) { return { code: x[0], name: x[1], start: x[2], end: x[3], kind: x[4], color: x[5] }; });
    var emps = [['10190', 'Majid N. Alhashmy', 'ماجد الهاشمي', 'ADM', 'Senior Enforcement Supervisor', 'Operation Management', '4', 7, 5], ['12166', 'Fahad A. AlMalki', 'فهد المالكي', 'ADM', 'Operation Adminstrator', 'Operation Adminstrator', '4', 7, 5],
      ['10090', 'Sami A. Alhawsawi', 'سامي الهوساوي', 'ENF', 'Enforcement Officer', 'Team D1 Responsible', '1', 8, 6], ['10675', 'Emad A. Barnawi', 'عماد برناوي', 'ENF', 'Enforcement Officer', 'Backup Team D1 Responsible', '1', 8, 6],
      ['10171', 'Sulaiman A. Alhazmi', 'سليمان الحازمي', 'ENF', 'Enforcement Officer', 'Team D2 Responsible', '2', 8, 6], ['10093', 'Anwar M. Allahyani', 'أنور اللحياني', 'STN', 'Driver Team Leader', 'Team A Responsible', '1', 8, 6],
      ['10546', 'Saqer A. Almajnuni', 'صقر المجنوني', 'STN', 'Driver Team Leader', 'Team B Responsible', '2', 8, 6], ['10131', 'Mukhlid M. Alotaibi', 'مخلد العتيبي', 'STN', 'Driver Team Leader', 'Team C Responsible', '3', 8, 6],
      ['12400', 'Abdulaziz M. Alzahrani', 'عبدالعزيز الزهراني', 'STN', 'Bus Operation Attendant', 'Station Team', '1', 8, 6]];
    var codes = {}, start = '2026-10-01';
    emps.forEach(function (e, k) {
      var c = codes[e[0]] = {};
      for (var i = 0; i < 61; i++) {
        var d = new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10);
        c[d] = ((i + k * 3) % e[7]) < e[8] ? e[6] : 'X';
      }
      if (k === 3) ['2026-11-20', '2026-11-21', '2026-11-22'].forEach(function (d) { c[d] = 'AL'; });
    });
    ROS_DEMO = { shifts: shifts, emps: emps.map(function (e) { var lead = /Responsible/.test(e[5]) ? (/Backup|Standby/.test(e[5]) ? 'STANDBY' : 'TL') : ''; return { id: e[0], en: e[1], ar: e[2], team: e[3], position: e[4], task: e[5], role: e[3] === 'ADM' ? 'Admin' : lead ? 'Supervisor' : 'Officer', lead: lead, lshift: lead ? e[6] : '', def: e[6], active: true }; }), names: emps, codes: codes, backup: null };
    ROS_DEMO.emps.push({ id: '12999', en: 'New K. Employee', ar: 'موظف جديد', team: 'STN', position: 'Bus Operation Attendant', task: 'Station Team', def: '2', active: true });
    return ROS_DEMO;
  }
  function rosDemoGet(p) {
    var D = rosDemoInit(), dates = Object.keys(D.codes['10190']).sort();
    return { from: p.from, to: p.to, dates: dates.filter(function (d) { return d >= p.from && d <= p.to; }), rows: D.names.filter(function (e) { return D.codes[e[0]]; }).map(function (e) { var c = {}; Object.keys(D.codes[e[0]]).forEach(function (d) { if (d >= p.from && d <= p.to && D.codes[e[0]][d]) c[d] = D.codes[e[0]][d]; }); return { id: e[0], name: e[1], team: e[3], codes: c }; })
      .concat(Object.keys(D.codes).filter(function (id) { return !D.names.some(function (e) { return e[0] === id; }); }).map(function (id) { var c = {}; Object.keys(D.codes[id]).forEach(function (d) { if (d >= p.from && d <= p.to && D.codes[id][d]) c[d] = D.codes[id][d]; }); return { id: id, name: (D.extra && D.extra[id] || {}).name || id, team: (D.extra && D.extra[id] || {}).team || '', codes: c }; })),
      emps: D.emps, shifts: D.shifts, hr: { '1': 59, '2': 58, '3': 30, '4': 26, '5': 27, 'T': 22 }, canEdit: true, hasBackup: !!D.backup, range: [dates[0], dates[dates.length - 1]] };
  }
  function rosDemoSave(p) {
    var D = rosDemoInit(), n = 0; D.backup = JSON.stringify(D.codes); D.extra = D.extra || {};
    (p.emps || []).forEach(function (e) { D.extra[e[0]] = { name: e[1], team: e[2] }; });
    (p.cells || []).forEach(function (c) { var m = D.codes[c[0]] = D.codes[c[0]] || {}; if ((m[c[1]] || '') !== c[2]) { m[c[1]] = c[2]; n++; } });
    return { changed: n };
  }

  /* بيانات تجريبية للوحة الروستر داخل البوابة */
  function rstDemo(month, date) {
    var D = date || opDay(), M = month || D.slice(0, 7);
    var y = +M.slice(0, 4), m = +M.slice(5, 7), n = new Date(Date.UTC(y, m, 0)).getUTCDate(), days = [];
    for (var i = 1; i <= n; i++) days.push(M + '-' + (i < 10 ? '0' : '') + i);
    var emps = [
      { id: '10190', ar: 'ماجد', en: 'Majed', team: 'ADM', role: 'مشرف عمليات أول', lead: '', reg: true, task: 'الإدارة' },
      { id: '10090', ar: 'سامي الهوساوي', en: 'Sami Alhawsawi', team: 'ENF', role: 'مشرف', lead: 'قائد وردية', reg: true, task: 'فحص' },
      { id: '10101', ar: 'خالد العتيبي', en: 'Khalid Alotaibi', team: 'ENF', role: 'مفتش', lead: '', reg: true, task: 'فحص' },
      { id: '10102', ar: 'فهد الحربي', en: 'Fahad Alharbi', team: 'ENF', role: 'مفتش', lead: '', reg: false, task: 'فحص' },
      { id: '10201', ar: 'عبدالله الزهراني', en: 'Abdullah Alzahrani', team: 'STN', role: 'مشرف محطات', lead: 'قائد وردية', reg: true, task: 'محطات' },
      { id: '10202', ar: 'تركي الشهري', en: 'Turki Alshehri', team: 'STN', role: 'موظف محطة', lead: '', reg: true, task: 'محطات' },
      { id: '10203', ar: 'نواف القرشي', en: 'Nawaf Alqurashi', team: 'STN', role: 'موظف محطة', lead: '', reg: true, task: 'محطات' }
    ];
    var shifts = { A: { name_ar: 'صباحي', color: '#E9DDF0' }, B: { name_ar: 'مسائي', color: '#FBE3D3' }, C: { name_ar: 'ليلي', color: '#D7EDE3' }, O: { name_ar: 'أوف', color: '#F1F2F4' }, AL: { name_ar: 'إجازة سنوية', color: '#F6D7B0' } };
    var pat = ['A', 'A', 'B', 'B', 'C', 'O', 'O'];
    var grid = emps.map(function (e, k) {
      return { id: e.id, cells: days.map(function (d, i) {
        var c = { c: pat[(i + k) % 7] };
        if (d < D && c.c !== 'O') c.a = (i + k) % 11 === 0 ? 'غائب' : 'حاضر';
        if (c.a === 'حاضر' && (i + k) % 9 === 0) c.late = 12;
        if (e.id === '10102' && i >= 20 && i <= 24) { c.lv = 'AL'; c.lvf = i > 22; }
        return c;
      }) };
    });
    var LV = { PENDING_SUP: 'بانتظار المشرف', SUP_APPROVED: 'موافقة المشرف – بانتظار Mena-Me', SUP_REJECTED: 'مرفوض من المشرف', FINAL: 'معتمد نهائياً (Mena-Me)', ADMIN_REJECTED: 'مرفوض إدارياً', CANCELLED: 'ملغى من الموظف', PENDING_ADMIN: 'بانتظار الإدارة' };
    var REQ = { NEW: 'جديد', WIP: 'قيد التنفيذ', DONE: 'منفذ', REJECTED: 'مرفوض', CANCELLED: 'ملغى من الموظف' };
    var lv = function (id, eid, nm, tm, type, f, t, days, st, extra) { return Object.assign({ case_id: id, emp_id: eid, emp_name: nm, team: tm, leave_type: type, from_date: f, to_date: t, days: days, request_status: st, created_at: D + ' 08:15', approver_name: 'سامي الهوساوي', approver_level: 'مشرف', escalated: '', emp_note: '', sup_note: '', admin_note: '', admin_by: '', admin_at: '', attachment_url: '' }, extra || {}); };
    var leaves = [
      lv('RST-LV-' + D.replace(/-/g, '') + '-0003', '10202', 'تركي الشهري', 'STN', 'إجازة اضطرارية', D, D, 1, LV.PENDING_SUP, { emp_note: 'ظرف عائلي' }),
      lv('RST-LV-' + D.replace(/-/g, '') + '-0002', '10102', 'فهد الحربي', 'ENF', 'إجازة سنوية', days[20], days[24], 5, LV.SUP_APPROVED, { sup_note: 'موافق، البديل خالد' }),
      lv('RST-LV-' + D.replace(/-/g, '') + '-0001', '10203', 'نواف القرشي', 'STN', 'إجازة مرضية', D, days[Math.min(n - 1, +D.slice(8) + 1)], 2, LV.PENDING_ADMIN, { attachment_url: 'https://example.com/report.pdf', escalated: 'Y' }),
      lv('RST-LV-20261101-0004', '10101', 'خالد العتيبي', 'ENF', 'إجازة سنوية', days[2], days[4], 3, LV.FINAL, { admin_by: 'ماجد', admin_at: M + '-01 10:20' })
    ];
    var reqs = [
      { case_id: 'RST-REQ-' + D.replace(/-/g, '') + '-0002', emp_id: '10101', emp_name: 'خالد العتيبي', team: 'ENF', req_type: 'تعريف بالراتب', details: 'مطلوب للبنك\nباللغة العربية', request_status: REQ.NEW, created_at: D + ' 09:02', attachment_url: '', admin_note: '', admin_by: '', admin_at: '' },
      { case_id: 'RST-REQ-' + D.replace(/-/g, '') + '-0001', emp_id: '10201', emp_name: 'عبدالله الزهراني', team: 'STN', req_type: 'تعديل بيانات', details: 'تحديث رقم الجوال', request_status: REQ.WIP, created_at: D + ' 07:40', attachment_url: '', admin_note: 'جاري التنفيذ مع HR', admin_by: 'ماجد', admin_at: D + ' 08:00' }
    ];
    var att = function (code, sup, items) { var c = { present: 0, late: 0, absent: 0, leave: 0, off: 0, permission: 0, withdrawal: 0 }; items.forEach(function (x) { if (x.att_status === 'حاضر') c.present++; if (x.att_status === 'غائب') c.absent++; if (x.att_status === 'إجازة') c.leave++; if (x.att_status === 'أوف') c.off++; if (+x.late_min > 0) c.late++; }); return Object.assign({ case_id: 'RST-ATT-' + D.replace(/-/g, '') + '-' + code, supervisor_name: sup }, c); };
    var it = function (id, nm, s, late, note) { return { emp_id: id, emp_name: nm, att_status: s, late_min: late || 0, note: note || '' }; };
    var stnItems = [it('10201', 'عبدالله الزهراني', 'حاضر'), it('10202', 'تركي الشهري', 'حاضر', 15, 'تأخير 15 د'), it('10203', 'نواف القرشي', 'إجازة', 0, 'إجازة مرضية')];
    var day = {
      STN: [{ code: 'A', hours: '07:00-15:00', dist: { case_id: 'RST-DST-' + D.replace(/-/g, '') + '-0001', version: 2 }, distItems: [{ emp_id: '10201', emp_name: 'عبدالله الزهراني', report_label: 'الزاهر (103)', break_start: '11:00', break_end: '11:30' }, { emp_id: '10202', emp_name: 'تركي الشهري', report_label: 'المروة', break_start: '11:30', break_end: '12:00' }], att: att('A', 'عبدالله الزهراني', stnItems), attItems: stnItems, scheduled: ['10201', '10202'], leave: [], off: [] },
            { code: 'B', hours: '15:00-23:00', dist: null, distItems: [], att: null, attItems: [], scheduled: ['10203'], leave: [], off: ['10202'] }],
      ENF: [{ code: 'A', hours: '07:00-15:00', dist: { case_id: 'RST-DSE-' + D.replace(/-/g, '') + '-0001', version: 1 }, distItems: [{ emp_id: '10101', emp_name: 'خالد العتيبي', report_label: 'فحص ميداني – مسار 10' }], att: null, attItems: [], scheduled: ['10090', '10101'], leave: [{ id: '10102', label: 'إجازة سنوية' }], off: [] }],
      ADM: []
    };
    var kpi = {}; emps.forEach(function (e, k) { kpi[e.id] = { work: 20 - k, present: 18 - k, absent: k % 3, late: k % 4, lateMin: (k % 4) * 9, permission: k % 2, withdrawal: 0, leaveDays: k === 3 ? 5 : 0, notes: k % 3, pending: k === 6 ? 1 : 0 }; });
    return { emps: emps, grid: grid, shifts: shifts, days: days, day: day, leaves: leaves, reqs: reqs, LV: LV, REQ: REQ, admins: ['ماجد'], kpi: kpi, rosterRange: [days[0], days[n - 1]], today: opDay(), now: opDay() + ' ' + new Date().toTimeString().slice(0, 5), month: M, date: D };
  }

  /* الفحص والمخالفات (v2.1): ثلاث مجموعات + التغطية + مؤشرات الموظفين بنفس شكل insKpi_ في الـ Hub */
  /* 2.12: البوت بدأ قبل 20 يوم، وقبله أرشيف 2026 (ملخص يومي لكل مفتش). موظف واحد = لين 400 يوم */
  function insDemoArc(p) {
    var T = opDay(), to = p.to || T, from = p.from || to, emp = String(p.emp || ''), clamped = false;
    var span = function (a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); };
    if (span(from, to) > (emp ? 400 : 92)) { from = add(to, emp ? -400 : -92); clamped = true; }
    var liveFrom = add(T, -20), D = insDemo(from > liveFrom ? from : liveFrom, to);
    if (to < liveFrom) { D.rdy = []; D.ins = []; D.vio = []; D.cov = []; }
    D.from = from;
    var PH = [['2026-01-01', '1'], ['2026-06-10', '2'], ['2026-07-15', '3'], ['2026-10-28', '4']], ph = function (d) { var x = ''; PH.forEach(function (q) { if (q[0] <= d) x = q[1]; }); return x; };
    var E = [['10090', 'سامي الهوساوي', 'ENF'], ['10675', 'عماد برناوي', 'ENF'], ['10171', 'سليمان الحازمي', 'ENF'], ['10093', 'أنور اللحياني', 'STN'], ['12162', 'بديع ساعاتي', 'STN'], ['10546', 'صقر المجنوني', 'STN']];
    var seed = 11, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, k = 0;
    var arcTo = to < add(liveFrom, -1) ? to : add(liveFrom, -1);
    for (var d = from; d <= arcTo; d = add(d, 1)) {
      E.forEach(function (e) {
        if (emp && e[0] !== emp) return; if (rnd() < 0.25) return;
        var P = ph(d), stn = e[2] === 'STN', n = Math.round((stn ? 26 : P === '1' ? 15 : 22) + rnd() * 8), id = 'ARC-' + e[2] + '-' + ('0000' + (++k)).slice(-5);
        var base = { arc: 1, case_id: id, status: 'مغلقة', shift_date: d, shift: '', team: e[2], emp_id: e[0], emp_name: e[1], start_time: '', end_time: '', duration_min: 0, location_type: '', station: '', bus_no: '', route: '', entry_method: 'أرشيف', notes: 'أرشيف 2026', phase: P };
        var rdyOn = P === '2' || P === '3' || (P === '4' && stn), tixOn = P === '1' || P === '3' || (P === '4' && !stn);
        if (rdyOn) {
          var r = Object.assign({}, base, { n: n, failed_count: '' }), f = [];
          [['chk_cameras', 'الكاميرات'], ['chk_reader', 'قارئ التذاكر'], ['chk_clean', 'النظافة'], ['chk_uniform', 'زي السائق']].forEach(function (it) { var no = Math.floor(rnd() * 3); r['ok_' + it[0]] = n - no; r['nok_' + it[0]] = no; if (no) f.push(it[1] + ' ' + no); });
          r.failed_items = f.join('، '); D.rdy.push(r);
        }
        if (tixOn) { var pax = Math.round(n * (6 + rnd() * 8)), noT = Math.floor(pax * rnd() * 0.05); D.ins.push(Object.assign({}, base, { n: n, source: 'أرشيف 2026', valid_tickets: pax - noT, no_tickets: noT, total_pax: pax, violations_count: 0 })); }
        if (!stn && rnd() < 0.4) D.vio.push(Object.assign({}, base, { case_id: 'ARC-VIO-' + ('0000' + k).slice(-5), start_time: d + ' 1' + Math.floor(rnd() * 9) + ':15', location_type: 'حافلة', bus_no: 'MS' + (1000 + Math.floor(rnd() * 80)), route: String(1 + Math.floor(rnd() * 12)), violation_type: rnd() < .6 ? 'وضع القدم على المقعد' : 'عدم تقديم تذكرة صالحة', fine_amount: rnd() < .6 ? 100 : 200, violation_no: String(40000 + k), police: false, at_station: false, source: 'أرشيف 2026' }));
      });
    }
    var mine = function (r) { return !emp || String(r.emp_id) === emp; };
    ['rdy', 'ins', 'vio', 'cov'].forEach(function (x) { D[x] = D[x].filter(mine).sort(function (a, b) { var A = a.start_time || a.shift_date, B = b.start_time || b.shift_date; return String(B).localeCompare(String(A)); }); });
    D.emp = emp; D.clamped = clamped; D.archive = { rows: k, cut: { stn: liveFrom, enf: liveFrom, vio: liveFrom, cdc: liveFrom } };
    D.emps = E.map(function (e) { return { id: e[0], ar: e[1], en: '', team: e[2] }; });
    return D;
  }
  function insDemo(from, to) {
    var T = opDay(); to = to || T; from = from || to;
    var seed = 7; var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var pickA = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var ENF = [['10090', 'سامي الهوساوي'], ['10675', 'عماد برناوي'], ['10171', 'سليمان الحازمي'], ['12272', 'سعدي المالكي'], ['10101', 'خالد العتيبي'], ['10102', 'فيصل الغامدي']];
    var STN = [['10093', 'أنور اللحياني'], ['12162', 'بديع ساعاتي'], ['10546', 'صقر المجنوني'], ['12293', 'متعب الحربي'], ['10131', 'مخلد العتيبي'], ['10201', 'عبدالله الزهراني']];
    var stations = ['المروة', 'قطار الحرمين', 'جبل الكعبة', 'التنعيم', 'الأحوال المدنية (100)'], routes = ['1', '2', '3', '4', '5', '6', '7A', '7B', '8', '9', '10', '11', '12'];
    var VT = [['3', 'عدم حمل تذكرة سارية', 100], ['7', 'التدخين داخل الحافلة', 200], ['11', 'الإضرار بممتلكات الحافلة', 500], ['5', 'إعاقة الأبواب', 100], ['9', 'تناول الطعام داخل الحافلة', 100]];
    var items = [['chk_clean', 'النظافة'], ['chk_reader', 'قارئ التذاكر'], ['chk_screens', 'الشاشات'], ['chk_uniform', 'زي السائق'], ['chk_cameras', 'الكاميرات']];
    var bus = function () { return (rnd() < .5 ? 'MA' : 'MS') + (1000 + Math.floor(rnd() * 80)); };
    var tm = function (d, sh) { var h = sh === '1' ? 7 + Math.floor(rnd() * 9) : sh === '2' ? 15 + Math.floor(rnd() * 9) : 23 + Math.floor(rnd() * 8); var dd = h >= 24 ? add(d, 1) : d; return dd + ' ' + ('0' + (h % 24)).slice(-2) + ':' + ('0' + Math.floor(rnd() * 60)).slice(-2); };
    var plus = function (ts, m) { var x = new Date(ts.replace(' ', 'T') + ':00Z'); x = new Date(x.getTime() + m * 60000); return x.toISOString().slice(0, 16).replace('T', ' '); };
    var rdy = [], ins = [], vio = [], cov = [], n = { r: 0, i: 0, v: 0, c: 0 };
    var id = function (p, d, k) { return p + '-' + d.replace(/-/g, '') + '-' + ('000' + k).slice(-4); };
    for (var d = from; d <= to; d = add(d, 1)) {
      var k = 0, perDay = d === T ? 0.55 : 1;
      for (var a = 0; a < Math.round(26 * perDay); a++) {
        var sh = pickA(['1', '2', '3']), e = pickA(STN), st0 = tm(d, sh), r = { case_id: id('STN-RDY', d, ++k), status: 'مغلقة', shift_date: d, shift: sh, team: 'STN', emp_id: e[0], emp_name: e[1], start_time: st0, end_time: plus(st0, 4 + Math.floor(rnd() * 6)), duration_min: 5, location_type: 'محطة', station: pickA(stations), bus_no: bus(), route: pickA(routes), map_link: '', parent_case_id: '', entry_method: rnd() < .1 ? 'نموذج ورقي' : 'البوت', notes: '', photo_url: 'https://drive.google.com/' };
        var failed = []; items.forEach(function (it, j) { var bad = rnd() < [.12, .09, .05, .04, .03][j]; r[it[0]] = bad ? 'غير مطابق' : 'مطابق'; if (bad) failed.push(it[1]); });
        r.failed_count = failed.length; r.failed_items = failed.join('، '); if (failed.length) r.notes = pickA(['تم إبلاغ السائق', 'تم الرفع للصيانة', '']); rdy.push(r);
      }
      k = 0;
      for (var b = 0; b < Math.round(22 * perDay); b++) {
        var sh2 = pickA(['1', '2']), e2 = pickA(ENF), st2 = tm(d, sh2), valid = 15 + Math.floor(rnd() * 40), noT = rnd() < .45 ? Math.floor(rnd() * 5) : 0, cdc = rnd() < .25, dur = 6 + Math.floor(rnd() * 14);
        var r2 = { case_id: id('ENF-INS', d, ++k), status: 'مغلقة', shift_date: d, shift: sh2, team: 'ENF', emp_id: e2[0], emp_name: e2[1], start_time: st2, end_time: plus(st2, dur), duration_min: dur, location_type: 'حافلة', station: '', bus_no: bus(), route: pickA(routes), map_link: 'https://maps.google.com/', parent_case_id: '', entry_method: rnd() < .15 ? 'نموذج ورقي' : 'البوت', notes: '',
          source: cdc ? 'بلاغ عمليات' : pickA(['فحص ميداني', 'تمركز محطة']), cdc_ref: cdc ? 'T-' + (1200 + Math.floor(rnd() * 300)) : '', driver_id: String(40000 + Math.floor(rnd() * 900)), valid_tickets: valid, no_tickets: noT, total_pax: valid + noT, violations_count: 0, form_photo_url: '', from_cdc: cdc };
        ins.push(r2);
        if (noT && rnd() < .5) {
          var vt = pickA(VT), vt0 = plus(st2, 3), pol = rnd() < .15;
          r2.violations_count = 1;
          vio.push({ case_id: id('ENF-VIO', d, ++n.v), status: 'مغلقة', shift_date: d, shift: sh2, team: 'ENF', emp_id: e2[0], emp_name: e2[1], start_time: vt0, end_time: '', duration_min: 0, location_type: 'حافلة', station: '', bus_no: r2.bus_no, route: r2.route, map_link: '', parent_case_id: r2.case_id, entry_method: 'البوت', notes: '',
            violation_code: vt[0], violation_type: vt[1], fine_amount: vt[2], violation_no: String(880000 + Math.floor(rnd() * 9999)), source: r2.source, cdc_ref: r2.cdc_ref, police: pol, police_call_time: pol ? plus(vt0, 2) : '', police_arrival_time: pol ? plus(vt0, 14 + Math.floor(rnd() * 20)) : '', photo_url: 'https://drive.google.com/', at_station: false });
        }
      }
      for (var c = 0; c < Math.round(4 * perDay); c++) {
        var e3 = pickA(ENF), sh3 = pickA(['1', '2']), vt3 = pickA(VT), t3 = tm(d, sh3);
        vio.push({ case_id: id('ENF-VIO', d, ++n.v), status: 'مغلقة', shift_date: d, shift: sh3, team: 'ENF', emp_id: e3[0], emp_name: e3[1], start_time: t3, end_time: '', duration_min: 0, location_type: 'محطة', station: pickA(stations), bus_no: '', route: '', map_link: '', parent_case_id: '', entry_method: 'البوت', notes: '',
          violation_code: vt3[0], violation_type: vt3[1], fine_amount: vt3[2], violation_no: String(880000 + Math.floor(rnd() * 9999)), source: 'تمركز محطة', cdc_ref: '', police: false, police_call_time: '', police_arrival_time: '', photo_url: '', at_station: true });
      }
      for (var q = 0; q < Math.round(2 * perDay); q++) {
        var e4 = pickA(ENF), t4 = tm(d, '1'), m4 = 60 + Math.floor(rnd() * 180);
        cov.push({ case_id: id('ENF-COV', d, ++n.c), status: 'مغلقة', shift_date: d, shift: '1', team: 'ENF', emp_id: e4[0], emp_name: e4[1], start_time: t4, end_time: plus(t4, m4), duration_min: m4, location_type: 'محطة', station: pickA(stations), bus_no: '', route: '', map_link: '', parent_case_id: '', entry_method: 'البوت', notes: '', reason: pickA(['نقص في فريق المحطات', 'دعم وقت الذروة']) });
      }
    }
    var srt = function (a, b) { return String(b.start_time).localeCompare(String(a.start_time)); };
    [rdy, ins, vio, cov].forEach(function (l) { l.sort(srt); });
    var m = {};
    var g = function (r) { return m[r.emp_id] || (m[r.emp_id] = { id: r.emp_id, name: r.emp_name, team: r.team, _d: {}, stn: { n: 0, ok: 0, failed: 0, okRate: null, buses: 0, _b: {} }, enf: { n: 0, pax: 0, noT: 0, rate: null, dur: 0, avgDur: null, cdc: 0 }, vio: { n: 0, fines: 0, police: 0, bus: 0, station: 0 }, cov: { n: 0, min: 0 } }); };
    rdy.forEach(function (r) { var p = g(r); p._d[r.shift_date] = 1; p.stn.n++; if (r.failed_count) p.stn.failed++; else p.stn.ok++; p.stn._b[r.bus_no] = 1; });
    ins.forEach(function (r) { var p = g(r); p._d[r.shift_date] = 1; p.enf.n++; p.enf.pax += r.total_pax; p.enf.noT += r.no_tickets; p.enf.dur += r.duration_min; if (r.from_cdc) p.enf.cdc++; });
    vio.forEach(function (r) { var p = g(r); p._d[r.shift_date] = 1; p.vio.n++; p.vio.fines += r.fine_amount; if (r.police) p.vio.police++; if (r.at_station) p.vio.station++; else p.vio.bus++; });
    cov.forEach(function (r) { var p = g(r); p._d[r.shift_date] = 1; p.cov.n++; p.cov.min += r.duration_min; });
    var kpi = Object.keys(m).map(function (x) { var p = m[x]; p.days = Object.keys(p._d).length; delete p._d; p.stn.buses = Object.keys(p.stn._b).length; delete p.stn._b;
      p.stn.okRate = p.stn.n ? Math.round(p.stn.ok / p.stn.n * 100) : null; p.enf.rate = p.enf.pax ? Math.round(p.enf.noT / p.enf.pax * 1000) / 10 : null; p.enf.avgDur = p.enf.n ? Math.round(p.enf.dur / p.enf.n) : null;
      p.total = p.stn.n + p.enf.n + p.vio.n; p.perDay = p.days ? Math.round(p.total / p.days * 10) / 10 : 0; return p; }).sort(function (a, b) { return b.total - a.total; });
    return { from: from, to: to, today: T, generated: T + ' ' + new Date().toTimeString().slice(0, 5), rdy: rdy, ins: ins, vio: vio, cov: cov, items: items, kpi: kpi, emps: [], shifts: [], dict: {}, systems: [] };
  }

  /* بلاغات العمليات (v2.2): لوحة الـ Hub (cdcDash) + محاكاة واجهة CDC (board/step/close…) بنفس شكل الردود */
  var CDCX = (function () {
    var seed = 11, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var INSP = [['sami', 'سامي الهوساوي', '10090'], ['emad', 'عماد برناوي', '10675'], ['sulaiman', 'سليمان الحازمي', '10171'], ['saadi', 'سعدي المالكي', '12272'], ['khaled', 'خالد العتيبي', '10101'], ['faisal', 'فيصل الغامدي', '10102']];
    var ST = ['المروة', 'قطار الحرمين', 'جبل الكعبة', 'التنعيم', 'الأحوال المدنية (100)', 'شارع الحج (130)', 'العزيزية'], RT = ['1', '2', '3', '4', '5', '6', '7A', '7B', '8', '9', '10', '11', '12'];
    var OPS = ['أحمد (CDC)', 'ناصر', 'محمد'], outs = ['offload', 'fine', 'valid', 'bought', 'left', 'false'];
    var cases = [], nid = 1, no = 1500, now = Date.now();
    var mk = function (minsAgo, status) {
      var t0 = now - minsAgo * 60000, ins = pick(INSP), c = { id: nid++, caseNo: 'T-' + (no++), status: 'new', bus: (rnd() < .5 ? 'MA' : 'MS') + (1000 + Math.floor(rnd() * 80)), route: pick(RT), dest: pick(ST), type: 'ركاب بدون تذاكر',
        driverId: String(11000 + Math.floor(rnd() * 900)), driverName: pick(['Amir Khan', 'Saleem Ali', 'Rashid Noor']), driverPhone: '5' + Math.floor(10000000 + rnd() * 89999999), opsName: pick(OPS), opsUser: 'ops1',
        source: rnd() < .55 ? 'CDC app' : 'web', stationUrl: 'https://maps.google.com/', stationName: '', times: { requested: t0 }, outcomes: [], inspector: null, photos: [], transfers: [], passengers: 1 };
      c.stationName = c.dest;
      var flow = ['accepted', 'contacted', 'enroute', 'arrived', 'closed'], stop = flow.indexOf(status), t = t0;
      if (status === 'closed') stop = 4;
      for (var i = 0; i <= stop && stop >= 0; i++) { t += (2 + Math.floor(rnd() * (i === 2 ? 15 : 6))) * 60000; c.times[flow[i]] = Math.min(t, now - 30000); if (i === 0) c.inspector = { username: ins[0], name: ins[1], id: ins[2] }; }
      c.status = stop >= 0 ? flow[stop] : 'new';
      if (c.status === 'closed') { c.outcomes = [pick(outs)]; if (c.outcomes[0] === 'fine') c.violationNo = String(880000 + Math.floor(rnd() * 9999)); c.notes = 'تم التعامل مع الحالة'; if (rnd() < .2) { c.remote = true; delete c.times.enroute; delete c.times.arrived; } }
      cases.push(c); return c;
    };
    mk(3, 'new'); mk(1, 'new'); mk(14, 'accepted'); mk(22, 'contacted'); mk(31, 'enroute'); var a = mk(40, 'arrived'); a.status = 'patrol_called'; a.times.patrol_called = now - 6 * 60000;
    for (var k = 0; k < 9; k++) mk(60 + k * 45, 'closed');
    var me = { username: 'majed', name: 'ماجد', role: 'admin' };
    var users = [{ username: 'majed', name: 'ماجد', employeeId: '10190', role: 'admin', active: true, telegram: '@majed', lastLogin: now - 3600e3 },
      { username: 'ops1', name: 'أحمد', employeeId: '20001', role: 'ops', active: true, lastLogin: now - 7200e3 }, { username: 'newguy', name: 'موظف جديد', employeeId: '', role: 'pending', active: false }]
      .concat(INSP.map(function (x) { return { username: x[0], name: x[1], employeeId: x[2], role: 'insp', active: true, telegram: '@' + x[0], lastLogin: now - rnd() * 86400e3 }; }));
    var get = function (id) { return cases.filter(function (c) { return String(c.id) === String(id); })[0]; };
    var ok = function (d) { return Promise.resolve(JSON.parse(JSON.stringify(d))); };
    var bad = function (m) { return Promise.reject(new Error(m)); };
    return function (b) {
      var c = b.id !== undefined ? get(b.id) : null, t = Date.now();
      switch (b.action) {
        case 'board': return ok({ cases: cases, tg: false });
        case 'day': return ok({ date: b.date, cases: cases.filter(function (x) { var d = new Date(x.times.requested); return d.toISOString().slice(0, 10) === b.date || true; }) });
        case 'getCase': return c ? ok(c) : bad('not found');
        case 'photo': return ok({ data: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#E9DDF0"/><text x="160" y="105" font-size="22" text-anchor="middle" fill="#7B1E8F">🚌 bus photo</text></svg>') });
        case 'step':
          if (b.step === 'accepted') c.inspector = { username: me.username, name: me.name, id: '10190' };
          c.status = b.step; c.times[b.step] = t; return ok(c);
        case 'arrive': c.status = 'arrived'; c.times.arrived = t; (b.photos || []).forEach(function (p, i) { c.photos.push({ id: 'p' + c.id + i, name: 'arrival_' + (i + 1) + '.jpg' }); }); return ok(c);
        case 'close': c.status = 'closed'; c.times.closed = t; c.outcomes = b.outcomes; c.remote = !!b.remote; c.violationNo = b.violationNo; c.passengers = b.passengers; c.notes = b.notes; return ok(c);
        case 'closeUnattended': c.status = 'closed'; c.times.closed = t; c.outcomes = ['not_taken']; c.inspector = { username: me.username, name: me.name }; return ok(c);
        case 'closeUnreachable': c.status = 'closed'; c.times.closed = t; c.outcomes = ['unreachable']; return ok(c);
        case 'cancel': c.status = 'cancelled'; c.cancelReason = b.reason; c.times.closed = t; return ok(c);
        case 'policeNo': c.policeNo = (String(b.text).match(/\(([^)]+)\)/) || [0, b.text])[1]; return ok(c);
        case 'inspectors': return ok(INSP.map(function (x) { return { username: x[0], name: x[1], employeeId: x[2] }; }));
        case 'transfer':
          if (b.direct) { var x = INSP.filter(function (i) { return i[0] === b.to; })[0]; c.inspector = { username: x[0], name: x[1], id: x[2] }; c.transfers.push('تعيين مباشر إلى ' + x[1]); }
          else c.transferPending = { to: b.to, toName: b.to ? (INSP.filter(function (i) { return i[0] === b.to; })[0] || [])[1] : '', fromName: me.name };
          return ok(c);
        case 'transferAccept': c.inspector = { username: me.username, name: me.name }; delete c.transferPending; return ok(c);
        case 'transferDecline': case 'transferCancel': delete c.transferPending; return ok(c);
        case 'create': var n = mk(0, 'new'); Object.keys(b['case']).forEach(function (k) { if (b['case'][k]) n[k] = b['case'][k]; }); n.source = 'web'; return ok(n);
        case 'users': return ok(users);
        case 'saveUser': var u = users.filter(function (x) { return x.username === b.user.username; })[0]; if (!u) { u = { username: b.user.username }; users.push(u); }
          u.name = b.user.name; u.employeeId = b.user.employee_id; u.role = b.user.role; u.active = b.user.active; return ok(users);
        case 'tgLink': return ok({ url: 'https://t.me/CDC_tickets_bot?start=link_demo', hours: 6 });
      }
      return bad('unknown action');
    };
  })();
  function cdcDashDemo(from, to) {
    var T = opDay(); to = to || T; from = from || to;
    var seed = 5, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    var INSP = [['10090', 'سامي الهوساوي'], ['10675', 'عماد برناوي'], ['10171', 'سليمان الحازمي'], ['12272', 'سعدي المالكي'], ['10101', 'خالد العتيبي'], ['10102', 'فيصل الغامدي']];
    var ST = ['المروة', 'قطار الحرمين', 'جبل الكعبة', 'التنعيم', 'الأحوال المدنية (100)', 'شارع الحج (130)', 'العزيزية'], RT = ['1', '2', '3', '4', '5', '6', '7A', '7B', '8', '9', '10', '11', '12'];
    var OW = [['offload', 30], ['fine', 18], ['valid', 14], ['bought', 12], ['left', 12], ['false', 5], ['unreachable', 4], ['not_taken', 3], ['left_patrol', 1], ['nocoop', 1]];
    var wpick = function () { var s = 0, r = rnd() * 100; for (var i = 0; i < OW.length; i++) { s += OW[i][1]; if (r < s) return OW[i][0]; } return 'offload'; };
    var pad = function (n) { return ('0' + n).slice(-2); }, plus = function (ts, m) { var x = new Date(ts.replace(' ', 'T') + ':00Z'); return new Date(x.getTime() + m * 60000).toISOString().slice(0, 16).replace('T', ' '); };
    var rows = [], n = 1200;
    for (var d = from; d <= to; d = add(d, 1)) {
      var cnt = d === T ? 9 : 14 + Math.floor(rnd() * 8);
      for (var i = 0; i < cnt; i++) {
        var h = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0][Math.floor(Math.pow(rnd(), 0.8) * 18)], ins = pick(INSP), time = (h < 7 ? add(d, 1) : d) + ' ' + pad(h) + ':' + pad(Math.floor(rnd() * 60));
        var key = wpick(), take = key === 'not_taken' ? null : 2 + Math.floor(rnd() * rnd() * 22), remote = ['valid', 'left', 'false', 'bought'].indexOf(key) >= 0 && rnd() < .4, arr = remote || take === null ? null : take + 6 + Math.floor(rnd() * 28);
        var open = d === T && i >= cnt - 3, canc = rnd() < .03, pc = key === 'left_patrol' || key === 'nocoop' || (key === 'fine' && rnd() < .2);
        var close = take === null ? 25 : (arr || take) + 4 + Math.floor(rnd() * 15);
        rows.push({ no: 'T-' + (n++), date: d, time: time, shift: h >= 15 ? '2' : h >= 7 ? '1' : '0', status: canc ? 'cancelled' : open ? pick(['new', 'accepted', 'enroute']) : 'closed', statusAr: '',
          keys: open || canc ? [] : [key], route: pick(RT), station: pick(ST), bus: (rnd() < .5 ? 'MA' : 'MS') + (1000 + Math.floor(rnd() * 60)), dest: '',
          emp: take === null ? '' : ins[0], empName: take === null ? '' : ins[1], taken: take === null ? '' : plus(time, take), contacted: '', enroute: '', arrived: arr === null ? '' : plus(time, arr),
          pCalled: pc ? plus(time, (arr || 10) + 2) : '', pArrived: pc && key !== 'left_patrol' ? plus(time, (arr || 10) + 14 + Math.floor(rnd() * 15)) : '', closed: open ? '' : plus(time, close),
          fine: key === 'fine' && !open ? String(880000 + Math.floor(rnd() * 9999)) : '', police: '', remote: remote, pax: 1 + (rnd() < .2 ? 1 : 0), ops: pick(['أحمد', 'ناصر', 'محمد']), driver: '', source: '', src: rnd() < .55 ? 'app' : rnd() < .6 ? 'tg' : 'web',
          notes: '', cancelReason: canc ? 'بلاغ مكرر' : '', transferred: rnd() < .05, cancelled: canc, mTake: open && take > 15 ? null : take, mArrive: open ? null : arr, mClose: open ? null : close, mPatrol: pc && key !== 'left_patrol' ? 12 + Math.floor(rnd() * 15) : null });
        if (open) { var r = rows[rows.length - 1]; if (r.status === 'new') { r.emp = ''; r.empName = ''; r.mTake = null; } }
      }
    }
    rows.sort(function (a, b) { return String(b.time).localeCompare(String(a.time)); });
    var live = rows.filter(function (r) { return !r.cancelled; }), m = {};
    live.forEach(function (c) {
      if (!c.emp) return; var p = m[c.emp] || (m[c.emp] = { id: c.emp, name: c.empName, n: 0, closed: 0, open: 0, remote: 0, fines: 0, notTaken: 0, unreachable: 0, pax: 0, take: { n: 0, avg: null, within: 0, rate: null, s: 0 }, arrive: { n: 0, avg: null, within: 0, rate: null, s: 0 }, close: { n: 0, avg: null, s: 0 }, patrol: { n: 0, avg: null }, outcomes: {} });
      p.n++; if (c.status === 'closed') { p.closed++; p.pax += c.pax; } else p.open++; if (c.remote) p.remote++; if (c.keys[0] === 'fine') p.fines++; if (c.keys[0] === 'unreachable') p.unreachable++;
      c.keys.forEach(function (k) { p.outcomes[k] = (p.outcomes[k] || 0) + 1; });
      if (c.mTake !== null) { p.take.n++; p.take.s += c.mTake; if (c.mTake <= 10) p.take.within++; } if (c.mArrive !== null) { p.arrive.n++; p.arrive.s += c.mArrive; if (c.mArrive <= 30) p.arrive.within++; }
      if (c.mClose !== null) { p.close.n++; p.close.s += c.mClose; } if (c.pCalled) p.patrol.n++;
    });
    var kpi = Object.keys(m).map(function (k) { var p = m[k]; ['take', 'arrive', 'close'].forEach(function (g) { p[g].avg = p[g].n ? Math.round(p[g].s / p[g].n) : null; delete p[g].s; });
      p.take.rate = p.take.n ? Math.round(p.take.within / p.take.n * 100) : null; p.arrive.rate = p.arrive.n ? Math.round(p.arrive.within / p.arrive.n * 100) : null; return p; }).sort(function (a, b) { return b.n - a.n; });
    return { from: from, to: to, today: T, generated: T + ' ' + new Date().toTimeString().slice(0, 5), rows: rows, kpi: kpi, targets: { takeMin: 10, arriveMin: 30, take: 90, arrive: 90 },
      outcomes: {}, fields: ['pCalled', 'pArrived', 'remote', 'pax', 'ops'], dict: {}, systems: [] };
  }

  /* معايير الأداء KPI (v2.3): نفس شكل رد kpi_ في Kpi.gs ببيانات تجريبية */

  /* 2.18 أداء الفرق (تجريبي): نفس منطق Teams.gs */
  function teamsDemo(KD) {
    var r1 = function (v) { return v === null || isNaN(v) ? null : Math.round(v * 10) / 10; }, seed = 7, rn = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var TDEF = [
  ['D1', 'قائد', '10090', 'سامي هوساوي'], ['D1', 'احتياطي', '10675', 'عماد برناوي'], ['D1', 'عضو', '10659', 'أدم هوساوي'], ['D1', 'عضو', '11686', 'عمر رمضان'], ['D1', 'عضو', '10660', 'عبدالله هوساوي'],
  ['D1', 'عضو', '10126', 'يوسف الصاعدي'], ['D1', 'عضو', '10664', 'نواف فلمبان'], ['D1', 'عضو', '11704', 'عريف الفهمي'],
  ['D2', 'قائد', '10171', 'سليمان الحازمي'], ['D2', 'احتياطي', '12272', 'سعدي المالكي'], ['D2', 'عضو', '10669', 'سعد الجحدلي'], ['D2', 'عضو', '10667', 'عبدالمحسن العتيبي'], ['D2', 'عضو', '11687', 'تركي باخشوين'],
  ['D2', 'عضو', '11671', 'أحمد الهيج'], ['D2', 'عضو', '11673', 'هاشم الهاشمي'], ['D2', 'عضو', '11653', 'أحمد بوقري'], ['D2', 'عضو', '10101', 'عبدالله عبدالمطلب'],
  ['D3', 'قائد', '10093', 'أنور اللحياني'], ['D3', 'احتياطي', '12271', 'علي سلامي'], ['D3', 'عضو', '12163', 'أصيل علواني'], ['D3', 'عضو', '12162', 'بديع الساعاتي'], ['D3', 'عضو', '12270', 'محمد العتيبي'],
  ['D3', 'عضو', '11707', 'يوسف الزهراني'], ['D3', 'عضو', '10681', 'محمود برناوي'], ['D3', 'عضو', '12279', 'نزار الحربي'],
  ['A', 'قائد', '11294', 'مهند الأمير'], ['A', 'احتياطي', '10678', 'أحمد قدير'], ['A', 'عضو', '12400', 'عبدالعزيز الزهراني'], ['A', 'عضو', '12402', 'نواف الجهني'], ['A', 'عضو', '12309', 'رامي مجلد'],
  ['B', 'قائد', '10546', 'صقر المجنوني'], ['B', 'احتياطي', '12293', 'متعب الحربي'], ['B', 'عضو', '12310', 'زياد المالكي'], ['B', 'عضو', '12341', 'أمجد العوفي'], ['B', 'عضو', '12280', 'عماد عاشور'],
  ['C', 'قائد', '10657', 'أشرف اللقماني'], ['C', 'احتياطي', '10131', 'مخلد العتيبي'], ['C', 'عضو', '12342', 'عبدالله السالم'], ['C', 'عضو', '11733', 'عبدالله الحربي'], ['C', 'عضو', '12348', 'حسام الطويرقي']
];
    var tagK = { D1: 'ENF|1', D2: 'ENF|2', D3: 'ENF|3', A: 'STN|1', B: 'STN|2', C: 'STN|3' }, T = {}, byId = {};
    KD.rank.forEach(function (r) { byId[r.id] = r; });
    Object.keys(tagK).forEach(function (g) { var k = tagK[g]; T[k] = { key: k, base: k.slice(0, 3), code: k.slice(4), tag: g, lead: null, members: [] }; });
    TDEF.forEach(function (x) {
      var t = T[tagK[x[0]]], isE = t.base === 'ENF';
      if (x[1] === 'قائد') { t.lead = { id: x[2], name: x[3], name_en: (byId[x[2]] || {}).name_en || '' }; return; }
      var r = byId[x[2]], w = r ? r.raw.workDays || 1 : 4 + Math.round(rn() * 3), R = r ? r.raw : {};
      t.members.push({ id: x[2], name: x[3], name_en: r ? r.name_en : '', sb: x[1] === 'احتياطي', work: w, cdc: isE ? Math.round(w * (0.5 + rn() * 2.5)) : 0, vio: isE ? (R.vio || Math.round(w * rn() * 2)) : 0,
        ins: isE ? (R.enf || Math.round(w * (10 + rn() * 15))) : (R.stn || Math.round(w * (18 + rn() * 14))), fines: 0, overall: r ? r.overall : Math.round(75 + rn() * 20), present: w, absent: Math.round(rn() * 1.4), sick: Math.round(rn()), leave: 0, late: Math.round(rn() * 2), exit: Math.round(rn()), noVio: x[0] === 'D3' && x[2] !== '11707' });
    });
    var L = Object.keys(T).map(function (k) { return T[k]; }), B = { STN: { ins: 0 }, ENF: { cdc: 0, vio: 0, ins: 0 } };
    L.forEach(function (t) { t.members.forEach(function (m) { B[t.base].ins += m.ins; if (t.base === 'ENF') { B.ENF.cdc += m.cdc; B.ENF.vio += m.vio; } }); });
    var bal = function (v) { if (v.length < 2) return v.length ? 100 : null; var m = v.reduce(function (a, x) { return a + x; }, 0) / v.length; if (!(m > 0)) return null; var sd = Math.sqrt(v.reduce(function (a, x) { return a + (x - m) * (x - m); }, 0) / v.length); return r1(Math.max(0, Math.min(100, (1 - sd / m) * 100))); };
    L.forEach(function (t) {
      var M = t.members, isE = t.base === 'ENF', types = isE ? ['cdc', 'vio', 'ins'] : ['ins'], sum = function (k) { return M.reduce(function (a, m) { return a + (m[k] || 0); }, 0); }, W = sum('work');
      M.forEach(function (m) { if (isE) { m.cR = Math.round(m.cdc * (t.tag === 'D2' ? 0.55 : 0.12)); m.cOn = m.cdc - m.cR; m.cOk = Math.round(m.cOn * 0.8); } });
      var on0 = sum('cOn'), rm0 = sum('cR');
      t.cdcQ = isE ? { onPct: r1(on0 / (on0 + rm0) * 100), rmPct: r1(rm0 / (on0 + rm0) * 100), eff: r1((on0 + rm0 * 0.5) / (on0 + rm0) * 100), spd: r1(sum('cOk') / on0 * 100) } : null;
      t.size = M.length; t.tot = { cdc: sum('cdc'), vio: sum('vio'), ins: sum('ins'), fines: sum('fines'), work: W };
      var shiftN = isE ? Math.round(t.tot.cdc * 1.06) : 0;
      t.pct = { cdc: isE ? r1(t.tot.cdc / shiftN * 100) : null, cdcShift: isE ? shiftN : null, vio: isE ? r1(t.tot.vio / B.ENF.vio * 100) : null, ins: r1(t.tot.ins / B[t.base].ins * 100) };
      t.perDay = r1(t.tot.ins / W);
      var rate = {}; types.forEach(function (k) { rate[k] = t.tot[k] / W; });
      M.forEach(function (m) { var v = types.map(function (k) { return m[k] / m.work / rate[k]; }); m.share = {}; m.perf = r1(v.reduce(function (a, x) { return a + x; }, 0) / v.length * 100); m.balance = isE ? bal(v) : null; m.perDay = r1(m.ins / m.work); var tk = types.filter(function (k) { return t.tot[k] > 0; }); m.pct = r1(tk.reduce(function (a, k) { return a + m[k] / t.tot[k]; }, 0) / tk.length * 100); });
      t.balance = isE ? r1(M.reduce(function (a, m) { return a + m.balance; }, 0) / M.length) : bal(M.map(function (m) { return m.perDay; }));
      t.comp = isE ? r1(55 + rn() * 35) : null; t.supScore = isE ? r1(0.6 * t.balance + 0.4 * t.comp) : t.balance;
      var a = { absent: sum('absent'), sick: sum('sick'), leave: sum('leave'), late: sum('late'), exit: sum('exit'), present: sum('present') };
      a.notes = a.absent + a.sick + a.late + a.exit; a.commit = r1(a.present / (a.present + a.absent + a.sick * 0.5) * 100); t.att = a;
      t.perf = r1(M.reduce(function (x, m) { return x + (m.overall || 0); }, 0) / M.length);
      if (t.cdcQ) { t.cdcQ.cov = t.pct.cdc; t.cdcQ.score = r1(0.4 * Math.min(100, t.pct.cdc) + 0.4 * t.cdcQ.eff + 0.2 * t.cdcQ.spd); }
      t.index = r1((a.commit + t.perf + t.balance + (t.cdcQ ? t.cdcQ.score : 0)) / (t.cdcQ ? 4 : 3));
      t.top = M.slice().sort(function (x, y) { return y.pct - x.pct; }).slice(0, 3).map(function (m) { return { id: m.id, name: m.name, name_en: m.name_en, pct: m.pct }; });
      M.sort(function (x, y) { return y.pct - x.pct; });
    });
    L.forEach(function (t) { var o = L.filter(function (x) { return x.base === t.base && x !== t; }), avg = o.reduce(function (a, x) { return a + x.index; }, 0) / (o.length || 1); t.othersAvg = r1(avg); t.vsOthers = r1((t.index - avg) / avg * 100); });
    ['STN', 'ENF'].forEach(function (b) { L.filter(function (t) { return t.base === b; }).sort(function (x, y) { return y.index - x.index; }).forEach(function (t, i, A) { t.rank = i + 1; t.of = A.length; }); });
    return { list: L, unassigned: [], cdcSh: {}, noVio: ['ENF|3'], vioUsers: ['11707'] };
  }
  function kpiDemo(from, to, emp) {
    kpnInit();
    var T = opDay(); to = to || T; from = from || to.slice(0, 8) + '01';
    var S = { weights: { ENF: { att: 25, punc: 15, prod: 30, cdc: 20, notes: 10 }, STN: { att: 30, punc: 20, prod: 30, notes: 20 }, SUP: { att: 15, punc: 10, visit: 30, distatt: 15, teamins: 10, rate: 20 }, ADM: { att: 30, punc: 20, rate: 50 } }, sup: { brk: 3, chk: 3, late: 0.5 }, target: 25, vioEq: 3, rankK: 30, cdcMin: 30, bands: [90, 80, 70], sickW: 0.5, notesOn: true, notesFrom: T.slice(0, 8) + '01' };
    var P = [['10171', 'سليمان الحازمي', 'Sulaiman A. Alhazmi', 'ENF', 'قائد فريق الضبط', 'Enforcement Team Leader', '2021-09-07'], ['10090', 'سامي الهوساوي', 'Sami A. Alhawsawi', 'SUP', 'مشرف وردية', 'Shift Supervisor', '2021-01-06', 'ENF'],
      ['10675', 'عماد برناوي', 'Emad A. Barnawi', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2022-03-14'], ['12272', 'سعدي المالكي', 'Sadi S. Almalki', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2024-02-01'],
      ['10101', 'عبدالله عبدالمطلب', 'Abdullah Z. Abdulmuttalib', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2021-01-06'], ['11686', 'عمر رمضان', 'Omar A. Ramadan', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2023-05-20'],
      ['10664', 'نواف فلمبان', 'Nawaf Y. Felmban', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2022-08-01'], ['11653', 'أحمد بخاري', 'Ahmad M. Bogari', 'ENF', 'مفتش تذاكر', 'Ticket Inspector', '2023-01-15'],
      ['10093', 'أنور اللحياني', 'Anwar M. Allahyani', 'SUP', 'مشرف وردية', 'Shift Supervisor', '2021-01-06', 'STN'], ['12162', 'بديع ساعاتي', 'Badia A. Saati', 'STN', 'مفتش محطات', 'Station Inspector', '2024-06-01'],
      ['12293', 'متعب الحربي', 'Muteb S. Alharbi', 'STN', 'مفتش محطات', 'Station Inspector', '2025-08-10'], ['12309', 'رامي مجلد', 'Rami G. Mjlid', 'STN', 'مفتش محطات', 'Station Inspector', '2025-08-10'],
      ['12280', 'عماد عاشور', 'Emad Ashour', 'STN', 'مفتش محطات', 'Station Inspector', '2025-08-10'], ['12341', 'أمجد العوفي', 'Amjad K. Aloufi', 'STN', 'مفتش محطات', 'Station Inspector', '2025-10-01'],
      ['10657', 'أشرف اللقماني', 'Ashraf A. Alluqmani', 'ADM', 'مشرف أول – فريق التذاكر', 'Senior Supervisor – Tickets', '2022-04-23', 'ENF'], ['10678', 'أحمد قدير', 'Ahmed Y. Qidair', 'ADM', 'مشرف أول – المحطات', 'Senior Supervisor – Stations', '2022-04-24', 'STN'],
      ['11294', 'مهند الأمير', 'Muhannad E. Alamir', 'ADM', 'إداري عمليات', 'Operations Admin', '2023-04-16'], ['11935', 'علي الشهراني', 'Ali A. Alshahrani', 'ADM', 'إداري عمليات', 'Operations Admin', '2024-03-17']];
    var seed = 3, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var days = Math.max(1, Math.round((new Date(to) - new Date(from)) / 864e5) + 1);
    var mk = function (q, team, n, base) {
      var work = Math.max(1, Math.round(n * (0.75 + rnd() * 0.2))), pres = work - Math.round(rnd() * 2), abs = Math.round(rnd() * 2), onT = pres - Math.round(rnd() * 3 * (1 - q));
      var enf = team === 'ENF' ? Math.round(work * (12 + q * 12)) : 0, vio = team === 'ENF' ? Math.round(work * (0.6 + q * 1.8)) : 0, stn = team === 'STN' ? Math.round(work * (18 + q * 14)) : 0;
      var arrN = team === 'ENF' ? Math.round(work * (1 + rnd() * 2)) : 0, arrOk = Math.round(arrN * (0.75 + q * 0.24));
      var ops = team === 'STN' ? stn : enf + vio * 3, r1 = function (v) { return Math.round(v * 10) / 10; };
      var isA = team === 'SUP' || team === 'ADM', nN = isA ? 0 : Math.round(rnd() * 2 * (1 - q) * 2);
      var sc = isA ? { att: r1(pres / (pres + abs) * 100), punc: r1(onT / Math.max(1, pres) * 100), rate: r1(Math.round((3 + q * 2) * 5) / 5 / 5 * 100) }
        : { att: r1(pres / (pres + abs) * 100), punc: r1(onT / Math.max(1, pres) * 100), prod: r1(Math.min(100, ops / (work * 25) * 100)), notes: 100 - nN * 5 };
      if (team === 'ENF') sc.cdc = arrN ? r1(arrOk / arrN * 100) : null;
      var sup = null;   // 2.8: معايير المشرفين (المحطات فيها زيارات، التذاكر بدون)
      if (team === 'SUP') {
        var sh = Math.max(1, Math.round(work * 0.9)), stnSup = base === 'STN', vD = stnSup ? Math.round(sh * 6 * (0.45 + q * 0.5)) : 0, ot = Math.round(sh * (0.7 + q * 0.3)), at = Math.round(sh * (0.85 + q * 0.15)), tN = sh, z = Math.round(sh * (1 - q) * 0.3);
        sup = { shifts: sh, tl: sh - 1, sb: 1, vShifts: stnSup ? sh : 0, brk: Math.round(vD / 2), chk: vD - Math.round(vD / 2), vDone: vD, vTarget: stnSup ? sh * 6 : 0, dist: sh, onTime: ot, att: at, tN: tN, tOk: tN - z,
          zero: Array.from({ length: z }, function (_, i) { return add(to, -3 - i * 4) + ' · STN 1'; }) };
        sc.visit = stnSup ? r1(vD / (sh * 6) * 100) : null; sc.distatt = r1((ot + (sh - ot) * 0.5 + at) / (sh * 2) * 100); sc.teamins = r1((tN - z) / tN * 100);
      }
      if (isA) { enf = vio = stn = arrN = arrOk = 0; ops = 0; }
      var W = S.weights[team], sw = 0, sv = 0, contrib = {};
      Object.keys(W).forEach(function (k) { if (sc[k] !== null && sc[k] !== undefined) { sw += W[k]; sv += W[k] * sc[k]; } });
      Object.keys(W).forEach(function (k) { if (sc[k] !== null && sc[k] !== undefined) contrib[k] = r1(W[k] * sc[k] / sw); });
      var ov = r1(sv / sw), band = ov >= 90 ? 'A' : ov >= 80 ? 'B' : ov >= 70 ? 'C' : 'D';
      return { overall: ov, band: band, scores: sc, contrib: contrib, raw: { workDays: work, activeDays: work, present: pres, absent: abs, leave: 0, onTime: onT, late: pres - onT, stn: stn, enf: enf, vio: vio, fines: vio * 140, ops: ops, perDay: r1(ops / work), expected: isA ? null : r1(work * (team === 'STN' ? 26.4 : 17.5)), cdc: isA ? 0 : arrN + 1, arrN: arrN, arrOk: arrOk, arrAvg: isA ? null : Math.round(8 + (1 - q) * 20), notesN: nN, notesPts: nN * 5, sup: sup } };
    };
    var qual = {}; P.forEach(function (p, i) { qual[p[0]] = [0.95, 0.85, 0.7, 0.9, 0.55, 0.8, 0.65, 0.75, 0.97, 0.88, 0.92, 0.6, 0.78, 0.83, 0.9, 0.86, 0.8, 0.7][i]; });
    var rank = P.map(function (p) { var x = mk(qual[p[0]], p[3], days, p[7] || p[3]); return { id: p[0], name: p[1], name_en: p[2], team: p[3], base: p[7] || p[3], overall: x.overall, band: x.band, scores: x.scores, raw: x.raw }; })
;
    var avg = function (t) { var l = rank.filter(function (r) { return r.team === t; }); return Math.round(l.reduce(function (a, r) { return a + r.overall; }, 0) / l.length * 10) / 10; };
    rank.forEach(function (r) { var a = avg(r.team), w = r.raw.workDays; r.rankScore = Math.round((w * r.overall + 30 * a) / (w + 30) * 10) / 10; });   // 2.14 درجة الترتيب
    rank.sort(function (a, b) { return b.rankScore - a.rankScore; });
    var mvD = T.slice(0, 8) + '01', mvSeg = from < mvD ? [{ team: 'STN', from: from, to: add(mvD, -1), overall: 91.2, workDays: 210 }, { team: 'ENF', from: mvD, to: to, overall: 74.5, workDays: 5 }] : null;   // 2.15: موظف منقول من المحطات للتذاكر
    rank.forEach(function (r) { if (r.id === '11653' && mvSeg) r.segs = mvSeg; });
    var out = { from: from, to: to, today: T, generated: T + ' ' + new Date().toTimeString().slice(0, 5), settings: S, rank: rank, teamAvg: { ENF: avg('ENF'), STN: avg('STN'), SUP: avg('SUP'), ADM: avg('ADM') }, sources: { historyRows: 5164 }, dict: {}, me: { id: '10190', group: 'MGR', approve: true, note: true, rate: true, pending: KPN.filter(function (n) { return n.status === 'بانتظار الاعتماد'; }).length }, excluded: { unknown: [{ id: '11035', name: '', name_en: '', stn: 0, enf: 0, vio: 0, cdc: 5 }, { id: 'مدير النظام', name: '', name_en: '', stn: 0, enf: 0, vio: 0, cdc: 1 }], adm: [] } };
    if (emp) {
      var p = P.filter(function (x) { return x[0] === emp; })[0];
      if (p) {
        var x = mk(qual[emp], p[3], days, p[7] || p[3]), long = days > 62, series = [], q0 = qual[emp];
        if (long) { for (var m = from.slice(0, 7); m <= to.slice(0, 7); m = add(m + '-28', 5).slice(0, 7)) series.push({ k: m, overall: Math.round(Math.min(100, (q0 * 100 - 8) + rnd() * 16) * 10) / 10 }); }
        else { for (var d = from; d <= to; d = add(d, 1)) series.push({ k: d, overall: rnd() < 0.15 ? null : Math.round(Math.min(100, (q0 * 100 - 15) + rnd() * 25) * 10) / 10 }); }
        var team = rank.filter(function (r) { return r.team === p[3]; }), pos = 0; team.forEach(function (r, i) { if (r.id === emp) pos = i + 1; });
        out.emp = { segs: emp === '11653' ? mvSeg : null, extra: { notes: KPN.filter(function (n) { return n.emp === emp && n.status === 'معتمدة'; }).map(function (n) { return { d: n.d, kind: n.kind, cat: n.cat, text: n.text, by: n.byName }; }), rates: p[3] === 'SUP' || p[3] === 'ADM' ? [{ m: to.slice(0, 7), score: x.scores.rate, items: [4, 4, 5, 4, 4], by: p[3] === 'SUP' ? 'أشرف اللقماني' : 'ماجد الهاشمي', comment: '' }] : [] }, profile: { id: p[0], team: p[3], base: p[7] || p[3], name: p[1], name_en: p[2], role: '', hire: p[6], title_ar: p[4], title_en: p[5] }, overall: x.overall, band: x.band, scores: x.scores, contrib: x.contrib, raw: x.raw, series: series, unit: long ? 'month' : 'day', rank: pos, of: team.length, notes: [] };
      }
    }
    return out;
  }
  /* 2.5: سجل الحضور التجريبي */
  var ATL = null, ATLE = { '10090': ['سامي الهوساوي', 'Sami Alhawsawi', 'ENF'], '10101': ['عبدالله عبدالمطلب', 'Abdullah Abdulmuttalib', 'ENF'], '10171': ['سليمان الحازمي', 'Sulaiman Alhazmi', 'ENF'],
    '10664': ['نواف فلمبان', 'Nawaf Filmban', 'ENF'], '11707': ['يوسف الزهراني', 'Yousef Alzahrani', 'ENF'], '12309': ['رامي مجلد', 'Rami Mjlid', 'STN'], '12402': ['نواف الجهني', 'Nawaf Aljohani', 'STN'],
    '12293': ['متعب الحربي', 'Muteb Alharbi', 'STN'], '10131': ['مخلد العتيبي', 'Mukhlid Alotaibi', 'STN'], '11294': ['مهند الأمير', 'Muhannad Alamir', 'ADM'], '10660': ['عبدالله هوساوي', 'Abdullah Hawsawi', 'ENF'] };
  function atlInit() {
    if (ATL) return ATL; ATL = []; var T = opDay(), ids = Object.keys(ATLE), seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, n = 0;
    var mk = function (d, emp, st, lt, min, note, src, rev) { n++; ATL.push(['ATT-' + d.replace(/-/g, '') + '-' + n, d, emp, ATLE[emp][0], st, lt || '', min || '', '', note || '', src || 'أرشيف', rev || '', rev === 'مؤكد' ? 'ماجد الهاشمي' : '', '', '', '', '', '']); };
    for (var i = 1; i <= 300; i++) {
      var d = add(T, -i); if (d < T.slice(0, 4) + '-01-01') break;
      ids.forEach(function (e) {
        var x = rnd();
        if (x < 0.012) mk(d, e, 'غياب');
        else if (x < 0.04) mk(d, e, 'تأخير', '', [5, 8, 12, 20, 35][Math.floor(rnd() * 5)], 'IN ' + [5, 8, 12, 20, 35][Math.floor(rnd() * 5)] + ' min');
        else if (x < 0.055) mk(d, e, 'استئذان', '', '', 'مستأذن من الساعة 11:00 إلى 13:00');
        else if (x < 0.058) mk(d, e, 'انسحاب');
        else if (x < 0.1) mk(d, e, 'إجازة', ['سنوية', 'سنوية', 'مرضية', 'يوم بديل'][Math.floor(rnd() * 4)]);
      });
    }
    var p = function (d, e, sh) { n++; ATL.push(['ATT-P-' + n, d, e, ATLE[e][0], 'غياب', '', '', sh, '', 'تحضير', 'بانتظار المراجعة', '', '', '', '', sh, 'AB']); };
    p(T, '10101', '1'); p(add(T, -1), '12309', '2'); p(add(T, -1), '10664', '3');
    return ATL;
  }
  function atlDemo(from, to) {
    var L = atlInit(), T = opDay(); from = from || T.slice(0, 8) + '01'; to = to || T;
    var emps = {}; Object.keys(ATLE).forEach(function (k) { emps[k] = { ar: ATLE[k][0], en: ATLE[k][1], team: ATLE[k][2], active: true }; });
    return { from: from, to: to, today: T, rows: L.filter(function (r) { return (r[1] >= from && r[1] <= to) || r[10] === 'بانتظار المراجعة'; }), emps: emps, canReview: true,
      leaveTypes: ['سنوية', 'مرضية', 'يوم بديل', 'وفاة'], codes: { 'غياب': 'AB', 'سنوية': 'AL', 'مرضية': 'SL', 'يوم بديل': 'AD', 'وفاة': 'DV' }, sync: { added: 0 } };
  }
  function atlReviewDemo(p) {
    var r = atlInit().filter(function (x) { return x[0] === p.id; })[0]; if (!r) return { ok: false, error: 'not found' };
    if (p.act === 'confirm') { r[10] = 'مؤكد'; r[11] = USER.name; r[13] = p.note || ''; return { ok: true }; }
    r[14] = r[14] || r[4] + (r[5] ? ' – ' + r[5] : ''); r[10] = 'معدّل'; r[11] = USER.name; r[13] = p.note || '';
    if (p.status === 'حاضر') r[4] = 'ملغى'; else { r[4] = p.status; r[5] = p.status === 'إجازة' ? p.leave_type : ''; r[6] = p.status === 'تأخير' ? p.minutes : ''; }
    return { ok: true, roster: 'updated' };
  }
  var KPN = [];
  function kpnInit() {
    if (KPN.length) return; var T = opDay(), d = function (n) { return add(T, -n); };
    KPN.push({ id: 'NT-1', created: d(1) + ' 09:10', d: d(1), emp: '10101', name: 'عبدالله عبدالمطلب', kind: 'medium', cat: 'ترك الموقع بدون إذن', text: 'ترك محطة الحجون 40 دقيقة بدون إبلاغ', by: '10090', byName: 'سامي الهوساوي', src: 'bot', status: 'بانتظار الاعتماد', decBy: '', decNote: '' });
    KPN.push({ id: 'NT-2', created: d(2) + ' 15:30', d: d(2), emp: '12309', name: 'رامي مجلد', kind: 'minor', cat: 'المظهر والزي', text: 'بدون البطاقة التعريفية', by: '10093', byName: 'أنور اللحياني', src: 'bot', status: 'بانتظار الاعتماد', decBy: '', decNote: '' });
    KPN.push({ id: 'NT-3', created: d(4) + ' 11:00', d: d(4), emp: '10171', name: 'سليمان الحازمي', kind: 'praise', cat: 'أداء مميز', text: 'ضبط 6 حالات تزوير تذاكر في وردية واحدة', by: '10657', byName: 'أشرف اللقماني', src: 'portal', status: 'معتمدة', decBy: 'ماجد الهاشمي', decNote: '' });
    KPN.push({ id: 'NT-4', created: d(6) + ' 08:20', d: d(6), emp: '10664', name: 'نواف فلمبان', kind: 'minor', cat: 'تأخر عن الموقع', text: '', by: '10090', byName: 'سامي الهوساوي', src: 'bot', status: 'مرفوضة', decBy: 'ماجد الهاشمي', decNote: 'التأخير بسبب تغيير التوزيع' });
  }
  /* v2.9: تقارير الفترات */
  function repAttDemo(from, to) {
    var A = atlDemo(from, to), sched = {};
    var n = Math.max(1, Math.round((new Date(A.to) - new Date(A.from)) / 864e5) + 1);
    Object.keys(A.emps).forEach(function (id, k) { sched[id] = Math.round(n * (0.7 + (k % 3) * 0.04)); });
    var sick = /مرضية/;
    return { from: A.from, to: A.to, today: A.today, generated: opDay() + ' ' + new Date().toTimeString().slice(0, 5), emps: A.emps, sched: sched,
      rows: A.rows.filter(function (r) { return r[1] >= A.from && r[1] <= A.to; }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; })
        .map(function (r) { return [r[1], r[2], r[3], r[4], r[5], r[6], r[8], r[10], r[9], sick.test(r[5]) ? 1 : 0]; }) };
  }
  function repSupDemo(from, to) {
    var T = opDay(); to = to || T; from = from || to.slice(0, 8) + '01';
    var days = Math.max(1, Math.round((new Date(to) - new Date(from)) / 864e5) + 1);
    var L = [['10093', 'أنور اللحياني', 'Anwar M. Allahyani', 'STN', 'TL', '1', 'Team A Responsible', 0.92], ['12162', 'بديع ساعاتي', 'Badia A. Saati', 'STN', 'STANDBY', '1', 'Standby Team A Responsible', 0.7],
      ['10546', 'صقر المجنوني', 'Saqer A. Almajnuni', 'STN', 'TL', '2', 'Team B Responsible', 0.81], ['10131', 'مخلد العتيبي', 'Mukhlid M. Alotaibi', 'STN', 'TL', '3', 'Team C Responsible', 0.6],
      ['10090', 'سامي الهوساوي', 'Sami A. Alhawsawi', 'ENF', 'TL', '1', 'Team D1 Responsible', 0.95], ['10171', 'سليمان الحازمي', 'Sulaiman A. Alhazmi', 'ENF', 'TL', '2', 'Team D2 Responsible', 0.78],
      ['12272', 'سعدي المالكي', 'Sadi S. Almalki', 'ENF', 'STANDBY', '2', 'Backup Team D2 Responsible', 0.66]];
    var r1 = function (v) { return Math.round(v * 10) / 10; };
    var sups = L.map(function (x, k) {
      var q = x[7], stn = x[3] === 'STN', sb = x[4] !== 'TL';
      var sh = Math.max(1, Math.round(days * (sb ? 0.18 : 0.62))), ot = Math.round(sh * q), ds = Math.min(sh, ot + Math.round(sh * (1 - q) * 0.6)), at = Math.round(sh * (0.8 + q * 0.2));
      var vT = stn ? sh * 6 : 0, vD = stn ? Math.round(vT * (q - 0.15)) : 0, tN = sh, z = Math.round(sh * (1 - q) * 0.35);
      var zero = []; for (var i = 0; i < Math.min(z, 6); i++) zero.push(add(to, -2 - i * 3) + ' · ' + x[3] + ' ' + x[5]);
      var pres = Math.max(3, Math.round(days * 0.7) - (k % 3)), abs = k % 3 === 2 ? 2 : k % 2, late = Math.round((1 - q) * 6);
      var sc = { att: r1(pres / (pres + abs) * 100), punc: r1(Math.max(0, pres - late) / pres * 100), visit: stn ? r1(vD / vT * 100) : null, distatt: r1((ot + (ds - ot) * 0.5 + at) / (sh * 2) * 100), teamins: r1((tN - z) / tN * 100), rate: r1(60 + q * 40) };
      var W = { att: 15, punc: 10, visit: 30, distatt: 15, teamins: 10, rate: 20 }, sw = 0, sv = 0;
      Object.keys(W).forEach(function (k2) { if (sc[k2] !== null) { sw += W[k2]; sv += W[k2] * sc[k2]; } });
      var ov = r1(sv / sw);
      var cn = stn ? 0 : Math.round(days * 0.4 * q), cl = Math.max(0, cn - (k === 5 ? 1 : 0));
      return { id: x[0], name: x[1], name_en: x[2], base: x[3], level: x[4], shift: x[5], task: x[6], overall: ov, band: ov >= 90 ? 'A' : ov >= 80 ? 'B' : ov >= 70 ? 'C' : 'D', scores: sc,
        raw: { present: pres, absent: abs, late: late, sick: k === 3 ? 1 : 0, leave: k === 1 ? 2 : 0, enf: stn ? 0 : Math.round(days * 6 * q), stn: stn ? Math.round(days * 4 * q) : 0, vio: stn ? 0 : Math.round(days * q), fines: stn ? 0 : Math.round(days * q) * 140,
          cdc: stn ? 0 : Math.round(days * 0.8), arrN: stn ? 0 : Math.round(days * 0.8), arrAvg: stn ? null : Math.round(12 + (1 - q) * 20), notesN: k % 4 === 3 ? 1 : 0,
          sup: { shifts: sh, tl: sb ? 0 : sh, sb: sb ? sh : 0, vShifts: stn ? sh : 0, brk: Math.round(vD / 2), chk: vD - Math.round(vD / 2), vDone: vD, vTarget: vT, dist: ds, onTime: ot, att: at, tN: tN, tOk: tN - z, zero: zero } },
        car: { n: cn + (stn ? Math.round(days * 0.3) : 0), closed: cl + (stn ? Math.round(days * 0.3) : 0), self: Math.round((cl + (stn ? Math.round(days * 0.3) : 0)) * q), open: k === 5 ? 1 : 0, km: (cn + 3) * 41 } };
    }).sort(function (a, b) { return b.overall - a.overall; });
    return { from: from, to: to, today: T, generated: T + ' ' + new Date().toTimeString().slice(0, 5), sups: sups, weights: { att: 15, punc: 10, visit: 30, distatt: 15, teamins: 10, rate: 20 }, cfg: { brk: 3, chk: 3, late: 0.5 }, bands: [90, 80, 70], dict: {} };
  }
  var KPR = {};
  function kpDemoPeople() { var r = kpiDemo().rank; return r.map(function (x) { return { id: x.id, name: x.name, name_en: x.name_en, group: x.team, base: x.base }; }); }
  function kpiNotesDemo() {
    kpnInit(); var P = kpDemoPeople();
    return { from: '', to: '', notes: KPN.slice().sort(function (a, b) { return (a.status === 'بانتظار الاعتماد' ? 0 : 1) - (b.status === 'بانتظار الاعتماد' ? 0 : 1) || b.created.localeCompare(a.created); }), targets: P,
      types: { minor: -5, medium: -10, major: -15, praise: 5 }, cats: 'تأخر عن الموقع,ترك الموقع بدون إذن,المظهر والزي,التعامل مع الركاب,استخدام الجوال أثناء العمل,تقصير في المهام,عدم الالتزام بالتعليمات,أخرى'.split(','),
      praiseCats: 'أداء مميز,تعامل مميز مع الركاب,مبادرة,التزام مميز'.split(','), approve: true, me: '10190', notesOn: true, notesFrom: opDay().slice(0, 8) + '01' };
  }
  function kpiRatesDemo(month) {
    month = month || opDay().slice(0, 7); var P = kpDemoPeople(), R = KPR[month] || {};
    var items = 'الالتزام,جودة العمل,سرعة الإنجاز,التعاون,المبادرة'.split(',');
    var rt = function (x) { return R[x.id] || null; };
    return { month: month, items: items, targets: P.filter(function (x) { return x.group === 'ADM'; }).map(function (x) { return Object.assign({}, x, { rating: rt(x) }); }),
      all: P.filter(function (x) { return x.group === 'ADM' || x.group === 'SUP'; }).map(function (x) { return Object.assign({}, x, { rater: x.group === 'ADM' ? '10190' : (x.base === 'ENF' ? '10657' : '10678'), rating: rt(x) }); }),
      names: { '10190': 'ماجد الهاشمي', '10657': 'أشرف اللقماني', '10678': 'أحمد قدير' } };
  }
  var KPI_AVATAR = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e4ef"/><stop offset="1" stop-color="#cfc6da"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><circle cx="200" cy="190" r="86" fill="#9d8fb0"/><path d="M40 500c10-120 80-180 160-180s150 60 160 180z" fill="#9d8fb0"/></svg>');


  /* 2.23: التقرير الشهري للإدارة – أرقام تجريبية مجمّعة (نفس شكل repMonthAgg_ في hub/MonthRep.gs) */

  /* 2.24: تشغيل رمضان (نفس شكل ramadan_ في الـ Hub) */
  var RMD = null;
  function rmdDemo(p) {
    var T = opDay(), SF = add(T, -9), ST = add(SF, 28);
    if (!RMD) {
      var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      var sites = [['قطار الحرمين', 'Haramain Train', 'ours', ''], ['التنعيم', 'Al Taneem', 'ours', ''], ['جبل الكعبة 2 (الشرقي)', 'Jabal Al Kaaba 2 (East)', 'ours', ''], ['برج الساعة', 'Clock Tower', 'ours', ''], ['المروة', 'Al Marwah', 'external', 'فريق حاتم'], ['جبل الكعبة', 'Jabal Al Kaaba', 'external', 'فريق سلطان']];
      var sups = ['سليمان الحازمي', 'سامي الهوساوي', 'أنور اللحياني', 'صقر المجنوني', 'حاتم (المروة)', 'سلطان (جبل الكعبة)'];
      var staff = [['11687', 'تركي باخشوين'], ['10669', 'سعد الجحدلي'], ['10101', 'عبدالله عبدالمطلب'], ['12163', 'أصيل علواني'], ['12400', 'عبدالعزيز الزهراني'], ['12342', 'عبدالله السالم'], ['10664', 'نواف فلمبان'], ['11671', 'أحمد الهيج']];
      var cats = ['السائقين', 'الفريق', 'الأمن', 'الهيئة أو ممثلها', 'أخرى', 'السائقين'], texts = ['تأخر عن موعد الانطلاق 15 دقيقة', 'نقص موظف عند البوابة وقت الإفطار', 'تنظيم الحشود مع أمن الحرم بعد التراويح', 'طلب ممثل الهيئة فتح مسار إضافي', 'تراكم نفايات عند المظلة', 'ما التزم بمسار الإنزال المخصص'];
      var drivers = ['10357', '11402', '12088', '10561', '11930'];
      var EV = [], AT = [], OT = [], SES = [];
      for (var d = SF; d <= T; d = add(d, 1)) sites.forEach(function (s, si) {
        SES.push({ d: d, site: s[0], ext: s[2] === 'external', staff: s[2] === 'external' ? 10 + Math.round(rnd() * 6) : 0 });
        var k = 1 + (si < 2 ? 1 : 0);
        for (var i = 0; i < k + Math.round(rnd() * 2); i++) EV.push({ d: d, site: s[0], type: 'standby', bus: String(1200 + Math.round(rnd() * 400)) });
        if (rnd() < 0.55) { var om = 5 + Math.round(rnd() * 15), oa = rnd() < 0.2; EV.push({ d: d, site: s[0], type: 'outage', at: d + ' 2' + Math.floor(rnd() * 3) + ':' + (10 + Math.floor(rnd() * 40)), minutes: oa ? 20 : om, auto: oa, by: sups[si] }); }
        for (i = 0; i < Math.round(rnd() * 2); i++) EV.push({ d: d, site: s[0], type: 'dispatch', driver: drivers[Math.floor(rnd() * 5)], bus: String(1200 + Math.round(rnd() * 400)), route: ['7A', '7B', '3', '11'][Math.floor(rnd() * 4)], why: ['ازدحام ركاب', 'تعطل حافلة'][Math.floor(rnd() * 2)], at: d + ' 1' + (8 + Math.floor(rnd() * 2)) + ':' + (10 + Math.floor(rnd() * 49)) });
        if (rnd() < 0.5) EV.push({ d: d, site: s[0], type: 'route', bus: 'MA' + (4000 + Math.round(rnd() * 900)), from: '7A', to: '7B', why: 'زحام طريق', at: d + ' 2' + Math.floor(rnd() * 3) + ':15' });
        var h = rnd() < 0.7 ? 18 : 21; EV.push({ d: d, site: s[0], type: 'peak', at: d + ' ' + h + ':' + (10 + Math.floor(rnd() * 40)), level: ['عالي', 'حرج', 'متوسط'][Math.floor(rnd() * 3)], minutes: 30 + Math.round(rnd() * 70) });
        if (rnd() < 0.45) { var c = Math.floor(rnd() * cats.length); EV.push({ d: d, site: s[0], type: 'note', at: d + ' 2' + Math.floor(rnd() * 3) + ':' + (10 + Math.floor(rnd() * 49)), cat: cats[c], driver: cats[c] === 'السائقين' ? drivers[Math.floor(rnd() * 3)] : '', text: texts[c], by: sups[si], photo: rnd() < 0.4 }); }
        if (rnd() < 0.12) EV.push({ d: d, site: s[0], type: 'visit', at: d + ' 1' + (5 + Math.floor(rnd() * 5)) + ':30', party: rnd() < 0.6 ? 'موظف الهيئة الملكية (RCMC)' : 'ممثل الهيئة', person: rnd() < 0.5 ? 'م. خالد' : '', text: 'جولة على المحطة وتنظيم الركاب', by: sups[si] });
        if (s[2] === 'ours') staff.slice(si * 2, si * 2 + 2).forEach(function (e) { var r = rnd(); AT.push({ d: d, site: s[0], id: e[0], name: e[1], st: r < 0.06 ? 'absent' : r < 0.12 ? 'late' : 'present' }); });
        if (s[2] === 'ours' && rnd() < 0.25) { var e2 = staff[Math.floor(rnd() * staff.length)]; OT.push({ d: d, site: s[0], id: e2[0], name: e2[1], hours: 1 + Math.floor(rnd() * 3), st: d === T ? 'pending_adm' : rnd() < 0.85 ? 'approved' : 'rejected', reason: 'تغطية الذروة بعد التراويح', by: sups[si] }); }
      });
      RMD = { sites: sites, EV: EV, AT: AT, OT: OT, SES: SES, sups: sups };
    }
    var from = p.from || SF, to = p.to || (T < ST ? T : ST), D = RMD, inR = function (x) { return x.d >= from && x.d <= to; };
    var ev = D.EV.filter(inR), at = D.AT.filter(inR), ot = D.OT.filter(inR), ses = D.SES.filter(inR);
    var of = function (L, t) { return L.filter(function (e) { return e.type === t; }); }, sumM = function (L) { return L.reduce(function (a, e) { return a + (e.minutes || 0); }, 0); };
    var hsum = function (L) { return L.reduce(function (a, o) { return a + o.hours; }, 0); }, dn = function (d) { return Math.round((Date.parse(d) - Date.parse(SF)) / 864e5) + 1; };
    var bySite = D.sites.map(function (s) {
      var e = ev.filter(function (x) { return x.site === s[0]; }), a = at.filter(function (x) { return x.site === s[0]; });
      return { site: s[0], en: s[1], owner: s[2], ownerName: s[3], shifts: ses.filter(function (x) { return x.site === s[0]; }).length, standby: of(e, 'standby').length, dispatch: of(e, 'dispatch').length, route: of(e, 'route').length,
        peaks: of(e, 'peak').length, peakMin: sumM(of(e, 'peak')), outages: of(e, 'outage').length, outMin: sumM(of(e, 'outage')), notes: of(e, 'note').length, visits: of(e, 'visit').length, present: a.filter(function (x) { return x.st === 'present'; }).length, absent: a.filter(function (x) { return x.st === 'absent'; }).length,
        late: a.filter(function (x) { return x.st === 'late'; }).length, extStaff: ses.filter(function (x) { return x.site === s[0]; }).reduce(function (q, x) { return q + x.staff; }, 0), ot: hsum(ot.filter(function (o) { return o.site === s[0] && o.st === 'approved'; })) };
    });
    var days = []; for (var d = from; d <= to; d = add(d, 1)) days.push(d);
    var hours = []; for (var h = 0; h < 24; h++) hours.push({ h: h, n: 0, min: 0 });
    of(ev, 'peak').forEach(function (p) { var hh = +p.at.slice(11, 13); hours[hh].n++; hours[hh].min += p.minutes; });
    var cats = {}; of(ev, 'note').forEach(function (n) { cats[n.cat] = (cats[n.cat] || 0) + 1; });
    var P = at.filter(function (x) { return x.st === 'present'; }).length, A = at.filter(function (x) { return x.st === 'absent'; }).length, Lt = at.filter(function (x) { return x.st === 'late'; }).length;
    var abs = {}; at.filter(function (x) { return x.st !== 'present'; }).forEach(function (x) { abs[x.id] = abs[x.id] || { id: x.id, name: x.name, absent: 0, late: 0, dates: [] }; abs[x.id][x.st === 'absent' ? 'absent' : 'late']++; abs[x.id].dates.push(x.d + (x.st === 'late' ? ' ⏰' : '')); });
    var ob = {}; ot.forEach(function (o) { ob[o.id] = ob[o.id] || { id: o.id, name: o.name, approved: 0, pending: 0, rejected: 0, n: 0 }; ob[o.id].n++; ob[o.id][o.st === 'approved' ? 'approved' : o.st === 'rejected' ? 'rejected' : 'pending'] += o.hours; });
    var data = { from: from, to: to, days: days.length, season: { from: SF, to: ST, today: T, day: dn(T), length: 29 },
      sites: D.sites.map(function (s) { return { site: s[0], en: s[1], owner: s[2], ownerName: s[3], active: true }; }),
      kpi: { shifts: ses.length, standby: of(ev, 'standby').length, dispatch: of(ev, 'dispatch').length, route: of(ev, 'route').length, peaks: of(ev, 'peak').length, peakMin: sumM(of(ev, 'peak')), outages: of(ev, 'outage').length, outMin: sumM(of(ev, 'outage')), outAuto: of(ev, 'outage').filter(function (o) { return o.auto; }).length, driverNotes: of(ev, 'note').filter(function (n) { return n.driver; }).length, notes: of(ev, 'note').length, visits: of(ev, 'visit').length,
        present: P, absent: A, late: Lt, attRate: P + A + Lt ? Math.round(P / (P + A + Lt) * 1000) / 10 : null, otApproved: hsum(ot.filter(function (o) { return o.st === 'approved'; })), otPending: hsum(ot.filter(function (o) { return /^pending/.test(o.st); })), otRejected: hsum(ot.filter(function (o) { return o.st === 'rejected'; })) },
      bySite: bySite, peakHours: hours, peakLevels: {},
      daily: days.map(function (dd) { var e = ev.filter(function (x) { return x.d === dd; }), a = at.filter(function (x) { return x.d === dd; }); return { d: dd, n: dn(dd), standby: of(e, 'standby').length, dispatch: of(e, 'dispatch').length, route: of(e, 'route').length, peakMin: sumM(of(e, 'peak')), outMin: sumM(of(e, 'outage')), notes: of(e, 'note').length, visits: of(e, 'visit').length, present: a.filter(function (x) { return x.st === 'present'; }).length, absent: a.filter(function (x) { return x.st === 'absent'; }).length }; }),
      routes: of(ev, 'route').map(function (r) { return { at: r.at, site: r.site, bus: r.bus, from: r.from, to: r.to, why: r.why }; }), dispatches: of(ev, 'dispatch').map(function (r) { return { at: r.at, site: r.site, bus: r.bus, driver: r.driver, route: r.route, why: r.why }; }),
      outages: of(ev, 'outage').slice().reverse().map(function (o) { return { at: o.at, end: '', site: o.site, min: o.minutes, auto: o.auto, open: false, by: o.by }; }),
      driverNotes: (function () { var L = of(ev, 'note').filter(function (n) { return n.driver; }), c = {}; L.forEach(function (n) { c[n.driver] = (c[n.driver] || 0) + 1; }); return L.slice().reverse().map(function (n) { return { at: n.at, site: n.site, driver: n.driver, text: n.text, by: n.by, photo: n.photo, times: c[n.driver] }; }); })(),
      driverTop: (function () { var c = {}; of(ev, 'note').forEach(function (n) { if (n.driver) c[n.driver] = (c[n.driver] || 0) + 1; }); return Object.keys(c).map(function (k) { return { driver: k, n: c[k] }; }).sort(function (a, b) { return b.n - a.n; }); })(),
      noteCats: cats, notes: of(ev, 'note').slice().reverse().map(function (n) { return { at: n.at, site: n.site, cat: n.cat, driver: n.driver, text: n.text, by: n.by, photo: n.photo }; }),
      visits: of(ev, 'visit').slice().reverse().map(function (v) { return { at: v.at, site: v.site, party: v.party, person: v.person, text: v.text, by: v.by }; }), parties: {},
      absentees: Object.keys(abs).map(function (k) { return abs[k]; }).sort(function (a, b) { return b.absent - a.absent; }),
      otByEmp: Object.keys(ob).map(function (k) { return ob[k]; }).sort(function (a, b) { return b.approved - a.approved; }),
      otPending: ot.filter(function (o) { return /^pending/.test(o.st); }).map(function (o) { return { d: o.d, site: o.site, emp: o.name, empId: o.id, hours: o.hours, reason: o.reason, status: o.st, by: o.by }; }),
      open: [{ site: 'التنعيم', by: 'سليمان الحازمي', since: T + ' 09:02', d: T }, { site: 'المروة', by: 'حاتم (المروة)', since: T + ' 10:00', d: T }] };
    if (p.roster) {
      var sh = { R1: { name: 'رمضان الأولى', start: '09:00', end: '17:00', kind: 'WORK', color: '#EDE3F3' }, R2: { name: 'رمضان الثانية', start: '17:00', end: '01:00', kind: 'WORK', color: '#D9C6E8' }, R3: { name: 'رمضان الثالثة', start: '01:00', end: '09:00', kind: 'WORK', color: '#C9B8D2' }, X: { name: 'أوف', kind: 'OFF', color: '#E5E7EB' }, AL: { name: 'إجازة سنوية', kind: 'LEAVE', color: '#F6D7B0' }, 4: { name: 'دوام مكتبي', start: '08:00', end: '17:00', kind: 'WORK', color: '#E9DDF0' } };
      var sd = []; for (var x = SF; x <= ST; x = add(x, 1)) sd.push(x);
      var ppl = [['10190', 'ماجد الهاشمي', 'ADM'], ['12166', 'فهد المالكي', 'ADM'], ['10090', 'سامي الهوساوي', 'ENF'], ['10171', 'سليمان الحازمي', 'ENF'], ['11687', 'تركي باخشوين', 'ENF'], ['10669', 'سعد الجحدلي', 'ENF'], ['10101', 'عبدالله عبدالمطلب', 'ENF'], ['10664', 'نواف فلمبان', 'ENF'], ['10093', 'أنور اللحياني', 'STN'], ['10546', 'صقر المجنوني', 'STN'], ['12163', 'أصيل علواني', 'STN'], ['12400', 'عبدالعزيز الزهراني', 'STN'], ['12342', 'عبدالله السالم', 'STN']];
      data.roster = { from: SF, to: ST, days: sd, shifts: sh, rows: ppl.map(function (e, i) { return { id: e[0], name: e[1], team: e[2], codes: sd.map(function (q, j) { return e[2] === 'ADM' ? ((j + i) % 7 > 4 ? 'X' : '4') : (j + i) % 7 === 6 ? 'X' : i === 6 && j > 12 && j < 16 ? 'AL' : ['R1', 'R2', 'R3'][i % 3]; }) }; }) };
    }
    return data;
  }

  function repMonthDemo(from, to) {
    // أرقام تجريبية متطابقة: كل جدول يجمع على إجماليه (نفس قواعد repMonthAgg_)
    var seed = 7, rnd = function (a, b) { seed = (seed * 9301 + 49297) % 233280; return a + Math.floor(seed / 233280 * (b - a + 1)); };
    var daily = [], d = from, E = { buses: 0, pax: 0, valid: 0, noT: 0, fromCdc: 0, stationChecks: 0 }, Vn = 0, S = 0, C = 0;
    while (d <= to && daily.length < 93) {
      var x = { d: d, ins: rnd(70, 140), rdy: rnd(120, 190), vio: rnd(6, 22), cdc: rnd(5, 17), pax: 0 };
      var valid = x.ins * rnd(18, 26), nt = Math.round(valid * rnd(18, 34) / 1000); x.pax = valid + nt;
      E.buses += x.ins; E.valid += valid; E.noT += nt; E.pax += valid + nt; Vn += x.vio; S += x.rdy; C += x.cdc;
      daily.push(x); var t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + 1); d = t.toISOString().slice(0, 10);
    }
    E.noTRate = E.pax ? Math.round(E.noT / E.pax * 1000) / 10 : null; E.validRate = E.pax ? Math.round(E.valid / E.pax * 1000) / 10 : null;
    // CDC: المستلمة = مستلمة + دون استلام + بانتظار · المستلمة = ميداني + عن بعد + مفتوحة
    var nt2 = Math.round(C * 0.05), pend = 2, acc = C - nt2 - pend, accOpen = 5, closedAcc = acc - accOpen, field = Math.round(closedAcc * 0.78), remote = closedAcc - field;
    var arrWithin = Math.round(field * 0.88), takeWithin = Math.round(acc * 0.9);
    var oc = [['offload', 0.34], ['fine', 0.24], ['bought', 0.16], ['valid', 0.11], ['left', 0.08], ['unreachable', 0.04]], used = 0;
    var outcomes = oc.map(function (o) { var n = Math.round(closedAcc * o[1]); used += n; return { k: o[0], n: n }; });
    outcomes.push({ k: 'none', n: closedAcc - used });
    var fineN = outcomes[1].n;
    // المخالفات: من بلاغات العمليات = نتيجة «مخالفة» في البلاغات
    var types = [['عدم تقديم تذكرة صالحة', 0.86, 200], ['عدم إثبات الهوية', 0.07, 200], ['وضع القدم على المقعد', 0.03, 100], ['الاكل والشرب داخل الحافله', 0.01, 200], ['__other', 0, 0]], left = Vn, vioTypes = [], vioFines = {}, fines = 0;
    types.forEach(function (ty, i) { var n = i === types.length - 1 ? left : Math.round(Vn * ty[1]); left -= n; vioTypes.push({ k: ty[0], n: n }); vioFines[ty[0]] = n * ty[2]; fines += n * ty[2]; });
    var stn = { buses: S, compliant: Math.round(S * 0.81) }; stn.withIssues = S - stn.compliant; stn.compliantRate = Math.round(stn.compliant / S * 1000) / 10;
    var items = [['chk_clean', 'النظافة', 0.06], ['chk_reader', 'قارئ التذاكر', 0.05], ['chk_screens', 'الشاشات', 0.04], ['chk_uniform', 'زي السائق', 0.03], ['chk_cameras', 'الكاميرات', 0.02], ['chk_boarding', 'السماح بالصعود دون تذاكر', 0.01]]
      .map(function (i) { return { key: i[0], label: i[1], checked: S, nok: Math.round(S * i[2]) }; });
    var busy = daily.slice().sort(function (a, b) { return b.cdc - a.cdc; }).slice(0, 3).map(function (x) { return { d: x.d, n: x.cdc }; });
    var s1 = Math.round(C * 0.42), s2 = Math.round(C * 0.43);
    return { from: from, to: to, days: daily.length, generated: opDay() + ' 10:00', enf: E,
      vio: { n: Vn, police: Math.round(Vn * 0.08), fromCdc: fineN, other: Vn - fineN, atStation: Math.round(Vn * 0.1), fines: fines }, stn: stn,
      cdc: { received: C, accepted: acc, notTaken: nt2, pending: pend, closedField: field, closedRemote: remote, acceptedOpen: accOpen, closed: field + remote + nt2, open: accOpen + pend, closedAcc: closedAcc,
        arrived: field, arrWithin: arrWithin, takeN: acc, takeWithin: takeWithin, patrol: Math.round(C * 0.05), closeRate: 0, acceptRate: 0, arrRate: 0, takeRate: 0, avgArrive: 19, avgTake: 4 },
      targets: { takeMin: 10, arriveMin: 30 }, items: items, outcomes: outcomes, outcomeNames: {}, vioFines: vioFines,
      shifts: { '1': s1, '2': s2, '3': C - s1 - s2, '0': 0 },
      unlisted: (vioFines.__other === 0 && vioTypes[4].n) ? [{ k: 'الاكل داخل الحافلة', n: vioTypes[4].n }] : [],
      check: { vioLive: Vn, finesLive: fines, vioArc: 0, finesArc: 0, insLive: E.buses, insArc: 0, rdyLive: stn.buses, rdyArc: 0, cdcLive: C, cdcArc: 0 },
      top: { noTRoutes: [{ k: '7A', n: Math.round(E.noT * 0.18) }, { k: '3', n: Math.round(E.noT * 0.14) }, { k: '11', n: Math.round(E.noT * 0.11) }], insRoutes: [], vioTypes: vioTypes.filter(function (v) { return v.n > 0; }),
        vioRoutes: [], cdcRoutes: [{ k: '7A', n: Math.round(C * 0.2) }, { k: '1', n: Math.round(C * 0.13) }, { k: '5', n: Math.round(C * 0.1) }], stations: [] },
      routesCovered: 13, daily: daily, busiest: [], busyCdc: busy, activeDays: daily.length, archive: false,
      byRoute: ['7A', '3', '11', '1', '2', '5', '7', '9', '4', '6', '8', '10', '12'].map(function (k, i) { var f = Math.pow(0.82, i); return { k: k, ins: Math.round(E.buses * 0.19 * f), vio: Math.round(Vn * 0.2 * f), cdc: Math.round(C * 0.18 * f) }; }) };
  }
  var GDB_DATA = {"tpls": {"ABS_HR": {"key": "ABS_HR", "kind": "hr", "name": "غياب بدون عذر ← HR", "subject": "{emp} Absence Notification {n} – {name_en}", "body": "Dear {hr_name}\nI hope you have a great day\n\nBased on Department Management instructions,\nPlease be informed that Mr. {name_en} ({emp}) was absent from work on {dates_en} without providing a valid justification or notifying his direct supervisor in advance.\nFollowing the Department Director's instructions and Senior Management's request, an official circular was recirculated on {circ_en}, emphasizing the following requirements:\n\n* Strict compliance with operational instructions and attendance schedules.\n* Prior notification to the direct supervisor in case of absence.\n* Ensuring adequate manpower and site coverage to avoid operational shortages and potential observations raised by the Client or its field representatives.\n\nDespite this clear communication, the employee failed to comply with the instructions{again_en}.\nSuch non-compliance negatively impacts operational continuity, manpower allocation, and the department's ability to maintain the required operational standards.\nAccordingly, we kindly request that HR take the necessary disciplinary action in accordance with the company's policies and regulations regarding unauthorized absence and failure to comply with the instructions{again_en}.\n\nPlease find attached a screenshot of the circular published on {circ_en} for your reference.\nThank you for your continued support and cooperation.\nRegards,,,"}, "ABS_NOTICE": {"key": "ABS_NOTICE", "kind": "warn", "name": "غياب بعذر دون إبلاغ مسبق", "subject": "{emp} إنذار داخلي {ord_ar} – الغياب وعدم الالتزام بتعليمات الإبلاغ المسبق", "body": "الزميل/ {name_ar} ({emp}) المحترم،\nالسلام عليكم ورحمة الله وبركاته،،\n\nبناءً على توجيهات إدارة القسم، نفيدكم بأن هذا البريد يُعد إنذارًا داخليًا {ord_acc} بشأن غيابكم عن العمل بتاريخ {dates_ar} دون إبلاغ المشرف المباشر مسبقًا.\n{excuse_ar}\nوحسب توجيهات مدير القسم وطلب الإدارة العليا، تمت إعادة نشر تعميم رسمي بتاريخ {circ_ar}، يؤكد على ضرورة الالتزام بما يلي:\n\n* الالتزام التام بالتعليمات التشغيلية وجداول العمل المعتمدة.\n* إبلاغ المشرف المباشر مسبقًا في حال الغياب عن العمل، أيًا كان سبب الغياب.\n* ضمان التغطية الميدانية الكافية لتجنب النقص التشغيلي وأي ملاحظات قد يتم رصدها من قبل العميل أو ممثليه ميدانيًا.\n\nوعلى الرغم من وضوح التعليمات، إلا أنكم لم تلتزموا بالتعليمات والإجراءات المعتمدة.\nكما أن عدم الإبلاغ المسبق عن الغياب حال دون اتخاذ الإجراءات اللازمة لتوفير البديل وتغطية الموقع، مما تسبب في نقص القوى العاملة والتأثير سلبًا على سير العمليات الميدانية.\nوعليه، نؤكد عليكم ضرورة الالتزام التام بما يلي:\n\n* الالتزام بالحضور وفقًا لجداول العمل المعتمدة وعدم الغياب دون عذر مقبول.\n* إبلاغ المشرف المباشر مسبقًا عند الغياب لأي سبب كان، بما في ذلك الغياب لأسباب صحية.\n* الالتزام بجميع التعليمات والتعاميم الصادرة عن إدارة القسم.\n\n{closing_ar}\n\nنأمل منكم التعامل مع هذا الإنذار بالجدية اللازمة والحرص على عدم تكرار المخالفة مستقبلًا.\nشاكرين لكم تعاونكم والتزامكم.\nوتقبلوا تحياتنا،،،"}, "TASK_INS": {"key": "TASK_INS", "kind": "warn", "name": "التقصير في الفحص والمهام التشغيلية", "subject": "{emp} إنذار داخلي {ord_ar} – عدم الالتزام بتعليمات فحص الحافلات والمهام التشغيلية", "body": "الزميل/ {name_ar} ({emp}) المحترم،\nالسلام عليكم ورحمة الله وبركاته،،\n\nبناءً على توجيهات إدارة القسم، نفيدكم بأن هذا البريد يُعد إنذارًا داخليًا {ord_acc} بشأن عدم الالتزام بالتعليمات التشغيلية وتنفيذ المهام الموكلة إليكم خلال فترة عملكم {day_ar}.\n{details}\n\nوحسب التعميم الصادر بتاريخ {circ_ins_ar} (مرفق)، والذي يؤكد على ضرورة الالتزام بالحد الأدنى المعتمد لفحص الحافلات، والبالغ {target} فحصًا لكل موظف يوميًا، والتأكد من دقة البيانات وجودة الفحوصات المرفوعة، فقد تبين عدم التزامكم بالتعليمات الواردة في التعميم، حيث بلغت نسبة تحقيقكم للمستهدف خلال يوم العمل المذكور {pct}%.\n\nإن عدم الالتزام بتنفيذ المهام التشغيلية وتحقيق المستهدفات المعتمدة يؤثر سلبًا على الأداء العام للفريق ومؤشرات الأداء التشغيلية للقسم، كما ينعكس بشكل مباشر على مستوى أدائكم الفردي ونتائج تقييمكم الوظيفي.\nوعليه، نؤكد عليكم ضرورة الالتزام التام بما يلي:\n\n* تنفيذ جميع المهام التشغيلية والميدانية الموكلة إليكم خلال فترة العمل.\n* الالتزام بالحد الأدنى المعتمد لفحص الحافلات، والبالغ {target} فحصًا يوميًا.\n* رفع الفحوصات عبر البوت الإلكتروني المخصص، واستخدام النماذج الورقية المعتمدة عند تعذر استخدام النظام الإلكتروني.\n* إبلاغ المشرف المباشر فورًا في حال وجود أي معوقات تحول دون تنفيذ المهام أو تحقيق المستهدفات المطلوبة.\n* الالتزام بجميع التعليمات والتعاميم الصادرة عن إدارة القسم.\n\n{closing_ar}\nنأمل منكم التعامل مع هذا الإنذار بالجدية اللازمة، والعمل على تحسين مستوى الأداء والإنتاجية، وتحمل المسؤوليات الوظيفية الموكلة إليكم، والحرص على عدم تكرار هذه المخالفة مستقبلًا.\n\nشاكرين لكم تعاونكم والتزامكم.\nوتقبلوا تحياتنا،،،"}, "TASK_SUP": {"key": "TASK_SUP", "kind": "warn", "name": "التقصير في المهام الإشرافية", "subject": "{emp} إنذار داخلي {ord_ar} – التقصير في أداء المهام الإشرافية", "body": "الزميل/ {name_ar} ({emp}) المحترم،\nالسلام عليكم ورحمة الله وبركاته،،\n\nبناءً على توجيهات إدارة القسم، نفيدكم بأن هذا البريد يُعد إنذارًا داخليًا {ord_acc} بشأن التقصير في أداء المهام والمسؤوليات الإشرافية {day_ar}.\n\n{details}\n\nإن وجود نقص في القوى العاملة أو عدم توفير الدعم المطلوب من الفرق الأخرى لا يعفيكم من مسؤولياتكم الإشرافية، والتي تشمل التنسيق المباشر مع المسؤولين المستلمين لفترات العمل، ومتابعة طلبات الدعم والتأكد من تنفيذها، والتصعيد الفوري إلى إدارة القسم في حال تعذر معالجة النقص.\nكما نود التأكيد على أنه سبق نشر تعميم واضح بتاريخ {circ_ar} (مرفق)، يؤكد على عدم السماح بترك أي موقع دون تغطية إشرافية، حتى خلال أوقات الراحة أو تبديل فترات العمل، وضرورة التأكد من وجود البديل قبل مغادرة الموقع.\n\nوعليه، نؤكد عليكم ضرورة الالتزام التام بما يلي:\n\n* ضمان التغطية المستمرة لجميع المواقع الواقعة ضمن نطاق مسؤولياتكم الإشرافية.\n* عدم السماح بترك أي موقع دون مشرف أو موظف مسؤول، بما في ذلك أوقات الراحة وتبديل فترات العمل.\n* التنسيق المباشر مع المسؤولين المستلمين لفترات العمل عند الحاجة إلى الدعم، ومتابعة الطلبات حتى تنفيذها فعليًا.\n* إبلاغ إدارة القسم فورًا عند وجود أي نقص في القوى العاملة أو تعذر توفير التغطية المطلوبة.\n* المتابعة الميدانية المستمرة والتأكد من سير العمليات وفقًا للتعليمات والإجراءات المعتمدة.\n* الالتزام بجميع التعليمات والتعاميم الصادرة عن إدارة القسم.\n\n{closing_ar}\n\nنأمل منكم التعامل مع هذا الإنذار بالجدية اللازمة، والعمل على تحسين مستوى الأداء الإشرافي والرقابة الميدانية، وتعزيز التنسيق بين الفرق، والحرص على عدم تكرار هذه الملاحظات مستقبلًا.\n\nشاكرين لكم تعاونكم والتزامكم.\nوتقبلوا تحياتنا،،،"}, "REPEAT_HR": {"key": "REPEAT_HR", "kind": "hr", "name": "تكرار بعد الإنذار الأخير ← HR", "subject": "{emp} Repeated Violation Notification – {type_en} – {name_en}", "body": "Dear {hr_name}\nI hope you have a great day\n\nBased on Department Management instructions,\nPlease be informed that Mr. {name_en} ({emp}) has repeated the following violation: {type_en}, on {dates_en}.\n\nThe employee had already received {count} internal warnings for the same violation within the last six months:\n{prev_en}\n\n{details}\n\nDespite these clear and repeated warnings, the employee failed to comply with the department instructions.\nAccordingly, we kindly request that HR take the necessary disciplinary action in accordance with the company's policies and regulations.\n\nThank you for your continued support and cooperation.\nRegards,,,"}, "SESSION_HR": {"key": "SESSION_HR", "kind": "hr", "name": "تحويل حالة توجيه وإرشاد ← HR", "subject": "تحويل حالة توجيه وإرشاد {hr_ref} · {name_ar} ({emp}) · {category}", "body": "السلام عليكم ورحمة الله وبركاته،\nنحيل إليكم حالة الموظف الموضحة أدناه بعد استكمال إجراءات التوجيه والإرشاد في إدارة العمليات، لاتخاذ ما ترونه مناسباً.\n\n1) بيانات الموظف\nالاسم: {name_ar} · الرقم الوظيفي: {emp} · الفريق: {team_ar}\nرقم الحالة لدينا: {case_id} · مرجع HR: {hr_ref}\n\n2) الواقعة\nالتاريخ: {incident_ar} · التصنيف: {category}\nالوصف كما رُفع: {text}\n\n3) رد الموظف المكتوب\n{reply}\n\n4) جلسة التوجيه والإرشاد\nالموعد: {session_ar} · المكان: {place}\nالتأجيل: {postpones}{refused_ar}\nأقوال الموظف: {min_emp}\nأقوال مقدم البلاغ والشهود: {min_rep}\nالتوجيه المقدَّم: {min_guide}\n\n5) القرار وسبب التحويل\nالنتيجة: {verdict_ar} · السبب: {decision_note}\n\nمرفق: نموذج الحالة (PDF).\nمع التحية،\n{decider} · إدارة العمليات · حافلات مكة"}}, "types": {"ABS_HR": {"ar": "غياب بدون عذر", "en": "Unauthorized absence", "kind": "hr", "kpi": "punc", "sev": "major"}, "ABS_NOTICE": {"ar": "غياب بعذر دون إبلاغ مسبق", "en": "Absence without prior notice", "kind": "warn", "kpi": "punc", "sev": "medium"}, "TASK_INS": {"ar": "التقصير في الفحص والمهام التشغيلية", "en": "Non-compliance with inspection and operational tasks", "kind": "warn", "kpi": "notes", "sev": "medium"}, "TASK_SUP": {"ar": "التقصير في المهام الإشرافية", "en": "Shortfall in supervisory duties", "kind": "warn", "kpi": "rate", "sev": "medium"}, "SESSION": {"ar": "حالة توجيه وإرشاد", "en": "Guidance & counseling case", "kind": "case", "kpi": "notes", "sev": ""}}, "st": {"new": "بانتظار الفرز", "wait": "جلسة مجدولة", "resched": "بانتظار موعد جديد", "decide": "قيد القرار", "hr": "محوّلة HR", "closed": "مغلقة", "dropped": "محفوظة بدون إجراء"}, "seed": [["2026-11-29", "11707", "ABS_HR", "2026-11-26,2026-11-27,2026-11-28", "HR-2026-0001", "3 days Absence Notification 1 – Yousef Al-Zahrani (11707)", "جاب سكليف لاحقاً بعد الإيميل، والمخالفة (الغياب دون إشعار) قائمة."], ["2026-11-29", "10681", "ABS_HR", "2026-11-26,2026-11-27", "HR-2026-0002", "Absence Notification 1 – Mahmoud Barnawi (10681)", "جاب سكليف لاحقاً بعد الإيميل، والمخالفة (الغياب دون إشعار) قائمة."], ["2026-11-29", "10660", "ABS_NOTICE", "2026-11-27", "", "10660 إنذار داخلي أول – عدم الالتزام بتعليمات الإبلاغ المسبق عن الغياب", "عذر طبي دون إبلاغ المشرف مسبقاً."], ["2026-11-29", "11686", "ABS_NOTICE", "2026-11-28", "", "11686 إنذار داخلي أول – الغياب دون عذر وعدم الالتزام بتعليمات الإبلاغ المسبق", "عذر طبي دون إبلاغ المشرف مسبقاً."], ["2026-12-01", "12342", "ABS_HR", "2026-11-30", "HR-2026-0003", "Unauthorized Absence Notification 1 – Abdullah Al-Salem (12342)", ""], ["2026-12-01", "12342", "TASK_INS", "2026-11-29", "", "12342 إنذار داخلي أول – عدم الالتزام بتعليمات فحص الحافلات والمهام التشغيلية", "يوم الأحد 29-11 بدون أي فحص (بوت أو ورقي) · نسبة التحقيق 0%."], ["2026-12-03", "10657", "TASK_SUP", "2026-12-03", "", "10657 إنذار داخلي أول – التقصير في أداء المهام الإشرافية", "عدم تغطية موقع جبل الكعبة خلال زيارة مدير القسم 11:30 ص."], ["2026-12-09", "10126", "ABS_NOTICE", "2026-12-01,2026-12-02", "", "10126 إنذار داخلي أول – الغياب دون عذر وعدم الالتزام بتعليمات الإبلاغ المسبق", "عذر طبي دون إبلاغ المشرف مسبقاً."], ["2026-12-09", "10101", "ABS_NOTICE", "2026-12-04,2026-12-05", "", "10101 إنذار داخلي أول – الغياب دون عذر وعدم الالتزام بتعليمات الإبلاغ المسبق", "عذر طبي ليومي 4 و5 دون إبلاغ مسبق (يوم 3 بدون عذر في إيميل HR)."], ["2026-12-09", "10101", "ABS_HR", "2026-12-03", "HR-2026-0004", "10101 Absence Notification 1 – Abdullah Abdulmutalib", ""], ["2026-12-09", "11673", "ABS_HR", "2026-12-03,2026-12-09", "HR-2026-0005", "11673 Absence Notification 1 – Hashem Alhashmy", ""], ["2026-12-09", "12342", "ABS_HR", "2026-12-05,2026-12-08", "HR-2026-0006", "Unauthorized Absence Notification 2 – Abdullah Al-Salem (12342)", "الإيميل المرسل ذكر «November» بالغلط، والصحيح ديسمبر."], ["2026-12-09", "11671", "ABS_HR", "2026-12-06", "HR-2026-0007", "11671 Absence Notification 1 – Ahmed Alhaij", ""]], "names": {"10101": "عبدالله عبدالمطلب", "10126": "يوسف الصاعدي", "10657": "أشرف اللقماني", "10660": "عبدالله هوساوي", "10681": "محمود برناوي", "11671": "أحمد الهيج", "11673": "هاشم الهاشمي", "11686": "عمر رمضان", "11707": "يوسف الزهراني", "12342": "عبدالله السالم"}, "cats": ["التعامل مع الركاب", "ترك الموقع", "الانضباط والحضور", "الزي والمظهر", "عدم تنفيذ التوجيهات", "التعامل مع الزملاء", "شكوى على مشرف", "أخرى"]};
  /* 2.22 التوجيه والإرشاد – وضع العرض (القوالب منسوخة من hub/Guide.gs) */
  var GDD = null;
  function gdcDemoInit() {
    if (GDD) return GDD;
    var B = GDB_DATA, d = opDay(), at = function (n, hm) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10) + (hm ? ' ' + hm : ''); };
    var people = [['11707', 'يوسف الزهراني', 'Yousef Al-Zahrani', 'STN'], ['10681', 'محمود برناوي', 'Mahmoud Barnawi', 'STN'], ['10660', 'عبدالله هوساوي', 'Abdullah Hawsawi', 'STN'], ['11686', 'عمر رمضان', 'Omar Ramadan', 'ENF'],
      ['12342', 'عبدالله السالم', 'Abdullah Al-Salem', 'STN'], ['10657', 'أشرف اللقماني', 'Ashraf Allugmani', 'SUP'], ['10126', 'يوسف الصاعدي', 'Yousef Alsaedi', 'STN'], ['10101', 'عبدالله عبدالمطلب', 'Abdullah Abdulmutalib', 'STN'],
      ['11673', 'هاشم الهاشمي', 'Hashem Alhashmy', 'ENF'], ['11671', 'أحمد الهيج', 'Ahmed Alhaij', 'ENF'], ['10001', 'موظف تجريبي 1', 'Demo Officer 1', 'ENF'], ['10003', 'موظف تجريبي 3', 'Demo Officer 3', 'STN']]
      .map(function (x) { return { id: x[0], name: x[1], name_en: x[2], team: x[3] === 'SUP' ? 'STN' : x[3], group: x[3], bot: true }; });
    var P = {}; people.forEach(function (p) { P[p.id] = p; });
    var cases = [], seq = {}, hrN = 0, nid = function (dd) { var k = dd.replace(/-/g, ''); seq[k] = (seq[k] || 0) + 1; return 'GDC-' + k + '-' + ('000' + seq[k]).slice(-4); };
    B.seed.forEach(function (s) {
      var t = B.types[s[2]], p = P[s[1]];
      var prevW = cases.filter(function (c) { return c.emp_id === s[1] && c.wtype === s[2] && c.kind === 'warn'; }).length, prevH = cases.filter(function (c) { return c.emp_id === s[1] && c.wtype === s[2] && c.kind === 'hr'; }).length;
      cases.push({ case_id: nid(s[0]), kind: t.kind, wtype: s[2], status: t.kind === 'hr' ? 'hr' : 'closed', created_at: s[0] + ' 12:00', source: 'archive', by_id: '10190', by_name: 'ماجد (سجل سابق)', emp_id: s[1], emp_name: p.name, grp: p.group,
        category: t.ar, incident_date: s[3].slice(0, 10), days: s[3], text: s[6], ordinal: t.kind === 'hr' ? prevH + 1 : prevW + 1, hr_ref: s[4], mail_subject: s[5], mail_at: s[0], decided_by: 'ماجد (سجل سابق)', decided_at: s[0] + ' 12:00', verdict: t.sev, action: t.kind === 'hr' ? 'hr' : 'written', postpones: 0, updated_at: s[0] + ' 12:00' });
      if (s[4]) hrN++;
    });
    var mk = function (o) { var c = Object.assign({ kind: 'case', wtype: 'SESSION', source: 'bot', by_id: '10090', by_name: 'سامي الهوساوي', postpones: 0, created_at: at(-1, '09:14'), updated_at: at(-1, '11:00') }, o); c.case_id = nid(String(c.created_at).slice(0, 10)); cases.push(c); return c; };
    mk({ status: 'new', emp_id: '10001', emp_name: P['10001'].name, grp: 'ENF', category: 'التعامل مع الركاب', incident_date: at(-1), days: at(-1), text: 'رفع صوته على راكب عند التفتيش في مسار 7A.', created_at: at(0, '08:20'), updated_at: at(0, '08:20') });
    mk({ status: 'wait', emp_id: '10003', emp_name: P['10003'].name, grp: 'STN', category: 'ترك الموقع', incident_date: at(-2), days: at(-2), text: 'ترك موقعه في محطة المروة قرابة 40 دقيقة بدون إبلاغ المشرف.', session_at: at(1, '10:00'), session_place: 'مكتب العمليات', postpones: 1, emp_reply: 'طلعت للحمّام وتأخرت بسبب الزحمة.', emp_reply_at: at(-1, '18:42') });
    mk({ status: 'decide', emp_id: '11686', emp_name: P['11686'].name, grp: 'ENF', category: 'عدم تنفيذ التوجيهات', incident_date: at(-4), days: at(-4), text: 'ما التزم بموقع التوزيع في الوردية الثانية.', session_at: at(-1, '10:00'), session_place: 'مكتب العمليات', started_at: at(-1, '10:05'), ended_at: at(-1, '10:30'), min_emp: 'أقر بالخطأ ووعد بالالتزام.', min_guide: 'توضيح أهمية الالتزام بالتوزيع.' });
    GDD = { people: people, cases: cases, hrN: hrN, P: P, log: {} };
    return GDD;
  }
  function gdcDemo(p) {
    var D = gdcDemoInit(), B = GDB_DATA, now = opDay() + ' ' + new Date().toTimeString().slice(0, 5), c = D.cases.filter(function (x) { return x.case_id === p.id; })[0];
    var lg = function (cc, e) { (D.log[cc.case_id] = D.log[cc.case_id] || []).push({ at: now, event: e, by: USER.name, detail: '', delivery: /إشعار|قرار/.test(e) ? 'sent' : '' }); cc.updated_at = now; };
    var cp = function (x) { return JSON.parse(JSON.stringify(x)); };
    if (p.op === 'list') return ok({ data: { decider: true, me: '10190', people: D.people, cats: B.cats, st: B.st, types: B.types, tpls: B.tpls, cases: cp(D.cases),
      cfg: { win: 183, maxWarn: 3, maxPost: 2, hrName: 'Mr. Abdulaziz', circ: '2026-11-26', circIns: '2026-11-24', target: 25, place: 'مكتب العمليات', bot: true } } });
    if (p.op === 'add') {
      var t = D.P[p.emp]; if (!t || String(p.text || '').trim().length < 3) return fail('اكتب التصنيف والوصف');
      var n = { case_id: 'GDC-' + opDay().replace(/-/g, '') + '-' + ('000' + (D.cases.length + 1)).slice(-4), kind: 'case', wtype: 'SESSION', status: 'new', source: 'portal', by_id: '10190', by_name: USER.name, emp_id: t.id, emp_name: t.name, grp: t.group, category: p.cat, incident_date: p.date, days: p.date, text: p.text, postpones: 0, created_at: now };
      D.cases.push(n); lg(n, 'رفع البلاغ'); return ok({ id: n.case_id });
    }
    if (p.op === 'get') return c ? ok({ item: Object.assign(cp(c), { log: D.log[c.case_id] || [{ at: c.created_at, event: c.source === 'archive' ? 'سجل سابق (إيميل مرسل)' : 'رفع البلاغ', by: c.by_name, detail: '', delivery: '' }] }) }) : fail('notfound');
    if (p.op === 'mail') {
      var pp = D.P[p.emp], ty = B.types[p.wtype], w = D.cases.filter(function (x) { return x.emp_id === p.emp && x.wtype === p.wtype && x.status !== 'dropped'; });
      var nw = w.filter(function (x) { return x.kind === 'warn'; }).length, nh = w.filter(function (x) { return x.kind === 'hr'; }).length, kind = ty.kind === 'hr' || nw >= 3 ? 'hr' : 'warn', ref = kind === 'hr' ? 'HR-2026-' + ('000' + (++D.hrN)).slice(-4) : '';
      var m = { case_id: 'GDC-' + String(p.sent).replace(/-/g, '') + '-' + ('000' + (D.cases.length + 1)).slice(-4), kind: kind, wtype: p.wtype, status: kind === 'hr' ? 'hr' : 'closed', source: 'email', by_id: '10190', by_name: USER.name, emp_id: pp.id, emp_name: pp.name, grp: pp.group,
        category: ty.ar, incident_date: p.days.slice(0, 10), days: p.days, text: p.details, ordinal: kind === 'hr' ? nh + 1 : nw + 1, hr_ref: ref, mail_subject: p.subject, mail_body: p.body, mail_at: p.sent, decided_by: USER.name, decided_at: now, postpones: 0, created_at: now };
      D.cases.push(m); lg(m, kind === 'hr' ? 'إيميل HR ' + ref : 'إنذار داخلي'); return ok({ id: m.case_id, kind: kind, ordinal: m.ordinal, hr_ref: ref });
    }
    if (!c) return fail('notfound');
    var a = p.op;
    if (a === 'triage') { if (p.act === 'drop') { c.status = 'dropped'; lg(c, 'فرز: حفظ بدون إجراء'); } else if (p.act === 'decide') { c.status = 'decide'; lg(c, 'فرز: قرار مباشر'); } else { if (!p.at) return fail('حدد موعد الجلسة (التاريخ والوقت)'); c.status = 'wait'; c.session_at = p.at; c.session_place = p.place; lg(c, 'فرز: فتح حالة · إشعار الموظف بالموعد'); } }
    else if (a === 'schedule') { if (!p.at) return fail('حدد موعد الجلسة (التاريخ والوقت)'); c.status = 'wait'; c.session_at = p.at; c.session_place = p.place; lg(c, 'تحديد موعد · إشعار الموظف'); }
    else if (a === 'noshow' || a === 'postpone') { if (c.postpones >= 2) { if (a === 'postpone') return fail('استنفدت مرات التأجيل'); c.status = 'decide'; c.refused = 'نعم'; lg(c, 'لم يحضر بعد تأجيلين ← رافض الحضور'); } else { c.postpones++; c.status = 'resched'; lg(c, (a === 'noshow' ? 'لم يحضر' : 'تأجيل') + ' (' + c.postpones + ' من 2)'); } }
    else if (a === 'start') { c.started_at = now; lg(c, 'بدء الجلسة'); }
    else if (a === 'minutes' || a === 'end') { c.min_emp = p.min_emp; c.min_rep = p.min_rep; c.min_guide = p.min_guide; if (a === 'end') { c.ended_at = now; c.status = 'decide'; } lg(c, a === 'end' ? 'نهاية الجلسة' : 'حفظ المحضر'); }
    else if (a === 'decide') {
      if (!p.verdict) return fail('اختر النتيجة: غير مذنب، أو مذنب ودرجتها'); if (!p.act) return fail('اختر الإجراء'); if (!String(p.note || '').trim()) return fail('اكتب سبب القرار');
      c.verdict = p.verdict; c.action = p.act; c.decision_note = p.note; c.decided_by = USER.name; c.decided_at = now;
      if (p.act === 'hr') { c.status = 'hr'; c.hr_ref = 'HR-2026-' + ('000' + (++D.hrN)).slice(-4); c.mail_subject = 'تحويل حالة توجيه وإرشاد ' + c.hr_ref + ' · ' + c.emp_name + ' (' + c.emp_id + ') · ' + c.category; c.mail_body = '(وضع العرض) نص الإيميل الكامل يطلع من الـ Hub بقالب SESSION_HR.'; } else c.status = 'closed';
      lg(c, 'القرار · إبلاغ الطرفين');
    }
    else if (a === 'hrdone') { c.status = 'closed'; c.hr_result = p.note || 'تم'; lg(c, 'رد HR ← إغلاق'); }
    else if (a === 'reopen') { c.status = c.kind === 'case' ? 'decide' : 'dropped'; if (c.kind === 'case') c.verdict = ''; lg(c, 'إعادة فتح'); }
    return ok({ item: cp(c) });
  }
  return {
    cdc: function (b) { return CDCX(b); },
    handle: function (p) {
      if (p.action === 'login' && p.emp_id === '11626' && p.pin === '1234') { DRV_ONLY = true; return ok({ token: 'demo', user: DUSER, mustChange: false, sections: DSECTIONS }); }   // v2.11: دور Drivers
      if (p.action === 'login') { DRV_ONLY = false; return p.emp_id === '10190' && p.pin === '1234' ? ok({ token: 'demo', user: USER, mustChange: false, sections: SECTIONS }) : fail('badpin'); }
      if (DRV_ONLY) {
        if (p.action === 'me') return ok({ user: DUSER, sections: DSECTIONS });
        if (p.action === 'reportX') { var fx = reportX(p.date), s0 = fx.sum; return ok({ data: { date: fx.date, generated: fx.generated, repeatMin: fx.repeatMin, driversOnly: true, sum: { unreach: { n: s0.unreach.n }, uniform: { n: s0.uniform.n }, repeaters: s0.repeaters }, cdcq: { phoneIssues: fx.cdcq.phoneIssues }, drivers: fx.drivers, driversTotal: fx.driversTotal, systems: fx.systems } }); }
        if (p.action === 'changePin') return p.old === '1234' ? ok({ token: 'demo' }) : fail('badpin');
        return fail('forbidden');
      }
      if (!p.token) return fail('auth');
      switch (p.action) {
        case 'me': return ok({ user: USER, sections: SECTIONS });
        case 'home': return ok({ data: home(p.date, Number(p.heatDays) === 30 ? 30 : 7) });
        case 'reportX': return ok({ data: reportX(p.date) });
        case 'repAtt': return ok({ data: repAttDemo(p.from, p.to) });
        case 'repSup': return ok({ data: repSupDemo(p.from, p.to) });
        case 'repMonth': return ok({ data: repMonthDemo(p.from || opDay().slice(0, 8) + '01', p.to || opDay()) });
        case 'ramadan': return ok({ data: rmdDemo(p) });
        case 'section': return ok({ data: section(p.key, p.from, p.to) });
        case 'changePin': return p.old === '1234' ? ok({ token: 'demo' }) : fail('badpin');
        case 'users': return ok({ users: [{ emp_id: '10190', name: 'ماجد', team: 'ADM', role: 'Admin', access: 'نعم', last_login: opDay() + ' 13:40' }, { emp_id: '10090', name: 'سامي الهوساوي', team: 'ENF', role: 'Supervisor', access: 'نعم', last_login: '' }, { emp_id: '10001', name: 'موظف تجريبي 1', team: 'ENF', role: 'Officer', access: 'لا', last_login: '' }] });
        case 'setUser': return ok({ pin: p.resetPin ? '482913' : null });
        case 'ping': return ok({ systems: [{ code: 'CDC', name: 'بلاغات العمليات', ok: true, file: 'CDC cases passenger without ticket', ms: 820 }, { code: 'INS', name: 'الفحص والمخالفات', ok: true, file: 'Inspection and Violations', ms: 760 }, { code: 'RST', name: 'الروستر والطلبات', ok: true, file: 'MBCO Roster & Attendance', ms: 910 }, { code: 'CAR', name: 'إدارة الأسطول', ok: true, file: 'Carlog – تسليم واستلام السيارات', ms: 700 }] });
        case 'dashLink': return ok({ url: null });
        case 'embed': return ok({ reason: 'demo' });
        case 'rstDash': return ok({ data: rstDemo(p.month, p.date), canLeave: true, canReq: true, by: USER.name });
        case 'rstAct': return ok({});
        case 'carDash': return ok({ data: carDemo(p.from, p.to), canAct: true, me: { id: '10190', name: USER.name } });
        case 'carAct': return ok({ result: carDemoAct(p) });
        case 'insDash': return ok({ data: insDemoArc(p) });
        case 'cdcDash': return ok({ data: cdcDashDemo(p.from, p.to) });
        case 'kpi': { if (typeof window !== 'undefined' && window.MBCO_KPI_DEMO) return ok({ data: window.MBCO_KPI_DEMO(p) });   // للاختبار (معايير 2027)
          var KD = kpiDemo(p.from, p.to, p.emp); KD.phases = { avgScore: 85, list: [{ from: '2026-01-01', p: '1' }, { from: '2026-06-10', p: '2' }, { from: '2026-07-15', p: '3' }, { from: '2026-10-28', p: '4' }],
          targets: { '1': { STN: { avg: 28.8 }, ENF: { avg: 18.6 } }, '2': { STN: { avg: 26.2 }, ENF: { avg: 25.4 } }, '3': { STN: { avg: 27.3 }, ENF: { avg: 23.5 } }, '4': { STN: { avg: 25.7 }, ENF: { avg: 26.7 } } } };
          KD.archive = { stn: add(opDay(), -20) }; if (p.teams) KD.teams = teamsDemo(KD); return ok({ data: KD }); }
        case 'kpiPhoto': return ok({ data: KPI_AVATAR });
        case 'kpiNotes': return ok({ data: kpiNotesDemo() });
        case 'kpiNoteAdd': { kpnInit(); var tg = kpDemoPeople().filter(function (x) { return x.id === p.emp; })[0] || {}; KPN.push({ id: 'NT-' + (KPN.length + 1), created: opDay() + ' ' + new Date().toTimeString().slice(0, 5), d: p.date, emp: p.emp, name: tg.name, kind: p.kind, cat: p.cat, text: p.text, by: '10190', byName: USER.name, src: 'portal', status: 'معتمدة', decBy: USER.name, decNote: '' }); return ok({ note: { status: 'معتمدة' } }); }
        case 'kpiNoteDecide': { kpnInit(); var n0 = KPN.filter(function (x) { return x.id === p.id; })[0]; if (n0) { n0.status = p.act === 'approve' ? 'معتمدة' : p.act === 'reject' ? 'مرفوضة' : 'بانتظار الاعتماد'; n0.decBy = p.act === 'reopen' ? '' : USER.name; n0.decNote = p.note || ''; } return ok({}); }
        case 'kpiRates': return ok({ data: kpiRatesDemo(p.month) });
        case 'attLog': return ok({ data: atlDemo(p.from, p.to) });
        case 'attReview': return ok(atlReviewDemo(p));
        case 'attAdd': { atlInit(); var E0 = ATLE[p.emp] || ['', '', '']; ATL.push(['ATT-M-' + Date.now(), p.date, p.emp, E0[0], p.status, p.leave_type || '', p.minutes || '', '', p.note || '', 'البوابة', 'مؤكد', USER.name, '', '', '', '', '']); return ok({ id: 'x' }); }
        case 'kpiRateSave': { var sc0 = Math.round(p.items.reduce(function (a, v) { return a + v; }, 0) / p.items.length / 5 * 1000) / 10; (KPR[p.month] = KPR[p.month] || {})[p.emp] = { items: p.items, score: sc0, comment: p.comment, by: USER.name, at: opDay() + ' ' + new Date().toTimeString().slice(0, 5) }; return ok({ score: sc0 }); }
        case 'rosterGet': return ok(rosDemoGet(p));
        case 'rosterSave': return ok(rosDemoSave(p));
        case 'empUpdate': { var RD = rosDemoInit(); (p.upd || []).forEach(function (o) { var e = RD.emps.filter(function (x) { return x.id === o.id; })[0]; if (e) { if (o.team) e.team = o.team; if ('role' in o) e.role = o.role; if ('task' in o) e.task = o.task; if ('lead_level' in o) e.lead = o.lead_level; if ('lead_shift' in o) e.lshift = o.lead_shift; } }); return ok({ cells: (p.upd || []).length, grid: true, missing: [] }); }
        case 'rosterUndo': { var D0 = rosDemoInit(); if (D0.backup) { D0.codes = JSON.parse(D0.backup); D0.backup = null; } return ok({}); }
        case 'guide': return gdcDemo(p);
        case 'drvList': return ok({ cases: JSON.parse(JSON.stringify(drvDemo().cases)), canAct: true, bot: true, group: true });
        case 'drvAct': { var dc = drvDemo().cases.filter(function (x) { return x.id === p.id; })[0]; if (!dc) return fail('غير موجود'); if (p.status !== 'wip' && String(p.note || '').trim().length < 3) return fail('اكتب تفاصيل الإجراء قبل الإغلاق'); var at = opDay() + ' ' + new Date().toTimeString().slice(0, 5); dc.status = p.status; dc.reply = p.note || ''; dc.updated = at; dc.updated_by = USER.name; dc.history.push({ at: at, by: USER.name, status: p.status, note: p.note || '' }); return ok({ sent: { user: true, group: true }, at: at }); }
        case 'drvPhoto': return ok({ mime: 'image/svg+xml', b64: btoa('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#E9DDF0"/><text x="160" y="105" font-size="22" text-anchor="middle" fill="#7B1E8F">photo</text></svg>') });
        case 'drvUsers': return ok({ users: drvDemo().users });
        case 'drvUserSave': { var DU = drvDemo().users, du = DU.filter(function (x) { return x.emp_id === String(p.emp_id); })[0]; if (!du) DU.push({ emp_id: String(p.emp_id), name: p.name || '', active: true, linked: false }); else { if (p.active !== undefined) du.active = !!p.active; if (p.unlink) { du.linked = false; du.tg_name = ''; } if (p.remove) { du.active = false; du.linked = false; } } return ok({ users: DU }); }
        case 'sendReport': window.__sentReport = { filename: p.filename, size: (p.pdf || '').length, caption: p.caption }; return ok({});
        default: return fail('unknown');
      }
    }
  };
})();

/* Echo - ملف مشترك: الدارك مود + اللغة (عربي/إنجليزي) + تخزين الحجوزات + التحقق من البيانات */
(function (w, d) {
  'use strict';
  var root = d.documentElement;
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lang = read('echoLang') === 'ar' ? 'ar' : 'en';
  var theme = read('echoTheme') || (w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyRoot() { // بنطبقها بدري عشان الصفحة ما تومضش
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-theme', theme);
  }
  applyRoot();

  /* ===== قاموس الترجمة: النص الإنجليزي ← العربي ===== */
  var AR = {
    'Sign in · Echo Hospital': 'تسجيل الدخول · مستشفى إيكو',
    'Create account · Echo Hospital': 'إنشاء حساب · مستشفى إيكو',
    'Support · Echo Hospital': 'الدعم · مستشفى إيكو',
    'Departments · Echo Hospital': 'الأقسام · مستشفى إيكو',
    'Select a bed · Echo Hospital': 'اختيار سرير · مستشفى إيكو',
    'Patient details · Echo Hospital': 'بيانات المريض · مستشفى إيكو',
    'Admission ticket · Echo Hospital': 'تذكرة الدخول · مستشفى إيكو',
    'My bookings · Echo Hospital': 'حجوزاتي · مستشفى إيكو',
    'Echo': 'إيكو', 'Echo Hospital': 'مستشفى إيكو',
    'Book a hospital bed': 'احجز سرير في المستشفى',
    'in minutes': 'في دقايق', 'with no queues': 'من غير طوابير', 'with no calls': 'من غير مكالمات',
    'Echo lets you book a hospital bed online. Choose a department, pick a bed and get your admission ticket.': 'إيكو بيخليك تحجز سرير في المستشفى أونلاين. اختار القسم والسرير واستلم تذكرة الدخول.',
    'Pick a department and a bed in a few clicks': 'اختار القسم والسرير في كام ضغطة',
    'Get an admission ticket with a QR code': 'استلم تذكرة دخول فيها كود QR',
    'No queues and no phone calls': 'من غير طوابير ولا مكالمات',
    'Good morning 👋': 'صباح الخير 👋', 'Good afternoon 👋': 'مساء الخير 👋', 'Good evening 👋': 'مساء الخير 👋',
    'Welcome back': 'أهلاً بيك تاني',
    'Sign in to book a bed and get your admission ticket.': 'سجل دخولك عشان تحجز سرير وتستلم التذكرة.',
    'Signed in as': 'مسجل دخول باسم', 'Continue': 'متابعة', 'Not you?': 'مش انت؟',
    'Account created successfully. Please sign in.': 'الحساب اتعمل بنجاح. سجل دخولك.',
    'Email': 'البريد الإلكتروني', 'Password': 'كلمة السر', 'Remember my email': 'افتكر الإيميل',
    'Caps Lock is on': 'زرار Caps Lock مفعّل', 'Sign in': 'تسجيل الدخول', 'New here?': 'جديد هنا؟',
    'Create an account': 'اعمل حساب', 'Create your account': 'اعمل حسابك', 'It takes less than a minute.': 'مش هياخد دقيقة.',
    'Full name': 'الاسم بالكامل', 'Ahmed Hassan': 'أحمد حسن', 'At least 8 characters': '8 حروف على الأقل',
    'Create account': 'إنشاء الحساب', 'Already registered?': 'عندك حساب؟',
    'Use 8+ characters with letters, numbers and symbols.': 'استخدم 8 حروف أو أكتر فيها حروف وأرقام ورموز.',
    'Weak password': 'كلمة سر ضعيفة', 'Fair password': 'كلمة سر مقبولة', 'Good password': 'كلمة سر جيدة', 'Strong password': 'كلمة سر قوية',
    'Show password': 'إظهار كلمة السر', 'Hide password': 'إخفاء كلمة السر',
    'Signing in…': 'جاري الدخول…', 'Creating account…': 'جاري إنشاء الحساب…',
    'This email is already registered. Please sign in.': 'الإيميل ده متسجل قبل كده. سجل دخولك.',
    'No account found with this email. Please create an account first.': 'مفيش حساب بالإيميل ده. اعمل حساب الأول.',
    'Incorrect password. Please try again.': 'كلمة السر غلط. جرب تاني.',
    'Your browser is blocking storage, so accounts cannot be saved. Please enable it and try again.': 'المتصفح مانع التخزين فمش هينفع نحفظ الحساب. فعّله وجرب تاني.',
    'Please enter a valid email address, like name@example.com': 'اكتب إيميل صحيح، زي name@example.com',
    'Please enter a valid Egyptian mobile number (11 digits starting with 010, 011, 012 or 015).': 'اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015).',
    '· Tech': '· الدعم الفني', 'Support': 'الدعم', ':': ':', 'Inquiries:': 'الاستفسارات:', '· Hotline:': '· الخط الساخن:',
    'Tech support': 'الدعم الفني', 'Inquiries': 'الاستفسارات', 'Hotline:': 'الخط الساخن:',
    "What's next for Echo": 'الجاي في إيكو', 'In-hospital pharmacy': 'صيدلية داخل المستشفى',
    'Order medicines from the app using the booking code. Collect them at the pharmacy or get them delivered to the bed.': 'اطلب الأدوية من التطبيق بكود الحجز، واستلمها من الصيدلية أو توصلك لحد السرير.',
    'Medicine capsule': 'كبسولة دواء', 'Payment and insurance': 'الدفع والتأمين',
    'Pay deposits and check coverage before arrival.': 'ادفع العربون واعرف تغطية التأمين قبل ما توصل.',
    'Lab and radiology': 'المعمل والأشعة', 'See results and reports in the patient account.': 'شوف النتايج والتقارير في حساب المريض.',
    'Project team': 'فريق المشروع',
    'Mostafa Yasser': 'مصطفى ياسر', 'Mahmoud Yasser': 'محمود ياسر', 'Youssef Saber': 'يوسف صابر', 'Moataz Sayed': 'معتز سيد',
    'Mariam Mohamed': 'مريم محمد', 'Mariam Tamer': 'مريم تامر', 'Nourhan Wagih': 'نورهان وجيه', 'Mawada Mohamed': 'مودة محمد',
    'Under the supervision of Dr. Esraa Raslan and Eng. Salwa': 'تحت إشراف د. إسراء رسلان و م. سلوى',
    'Department': 'القسم', 'Bed & duration': 'السرير والمدة', 'Patient details': 'بيانات المريض', 'Ticket': 'التذكرة',
    'Choose a department': 'اختار القسم', '92 beds': '92 سرير', 'beds ·': 'سرير ·', 'Select': 'اختيار',
    'Cardiology': 'القلب', 'Surgery': 'الجراحة', 'Orthopedics': 'العظام', 'Internal Medicine': 'الباطنة', 'Emergency': 'الطوارئ', 'Dermatology': 'الجلدية',
    'Available': 'متاح', 'Booked': 'محجوز', 'Selected': 'مختار', 'Duration': 'المدة', 'Number of days': 'عدد الأيام',
    'From 1 to 90 days': 'من 1 لحد 90 يوم', 'Enter a whole number of days from 1 to 90.': 'اكتب عدد أيام صحيح من 1 لحد 90.',
    'Please select a bed.': 'اختار سرير الأول.', 'All beds in this department are booked.': 'كل أسرّة القسم ده محجوزة.',
    'Enter patient details': 'اكتب بيانات المريض', 'Patient name': 'اسم المريض', 'Disease': 'المرض', 'Phone': 'رقم الموبايل',
    'Address': 'العنوان', 'Age': 'السن', 'Gender': 'النوع', 'Select gender': 'اختار النوع', 'Male': 'ذكر', 'Female': 'أنثى',
    'Companion name': 'اسم المرافق', 'Notes (optional)': 'ملاحظات (اختياري)', 'Confirm booking': 'تأكيد الحجز',
    'This bed was just booked. Please choose another one.': 'السرير ده اتحجز. اختار سرير تاني.',
    'The booking could not be saved. Please enable browser storage.': 'الحجز ما اتحفظش. فعّل التخزين في المتصفح.',
    'Your booking is confirmed': 'حجزك اتأكد', 'Your booking': 'حجزك', 'Admission ticket': 'تذكرة دخول', 'Patient': 'المريض',
    'Bed': 'السرير', 'Bed number': 'رقم السرير', 'Booking code': 'كود الحجز', 'Start date': 'تاريخ الدخول', 'End date': 'تاريخ الخروج',
    'Scan at reception': 'امسح الكود في الاستقبال', 'Show this ticket at reception': 'وري التذكرة دي في الاستقبال',
    'Print ticket': 'طباعة التذكرة', 'Book another bed': 'احجز سرير تاني', 'No booking yet': 'مفيش حجز لسه',
    'Choose a department and book a bed to get your ticket.': 'اختار قسم واحجز سرير عشان تستلم تذكرتك.', 'Start booking': 'ابدأ الحجز',
    'Please fill in all required fields.': 'املأ كل الحقول المطلوبة.', 'Please enter an age from 0 to 120.': 'اكتب سن من 0 لحد 120.',
    'QR code with booking details': 'كود QR فيه بيانات الحجز',
    'My bookings': 'حجوزاتي', 'Departments': 'الأقسام', 'Current bookings': 'الحجوزات الحالية', 'Previous bookings': 'الحجوزات القديمة',
    'No current bookings.': 'مفيش حجوزات حالية.', 'No previous bookings.': 'مفيش حجوزات قديمة.',
    'Active': 'ساري', 'Ended': 'منتهي', 'Cancelled': 'ملغي', 'View ticket': 'عرض التذكرة', 'Cancel booking': 'إلغاء الحجز',
    'Cancel this booking? The bed will become available again.': 'تلغي الحجز ده؟ السرير هيرجع متاح.'
  };

  function T(s) { return lang === 'ar' && Object.prototype.hasOwnProperty.call(AR, s) ? AR[s] : s; }
  function daysText(n) {
    n = Number(n);
    if (lang !== 'ar') { return n === 1 ? '1 day' : n + ' days'; }
    if (n === 1) { return 'يوم واحد'; }
    if (n === 2) { return 'يومين'; }
    return n + (n <= 10 ? ' أيام' : ' يوم');
  }

  /* ===== ترجمة نصوص الصفحة ===== */
  function trText(node) {
    var p = node.parentNode;
    if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('[data-no-i18n]'))) { return; }
    if (node.__out !== node.nodeValue) { node.__en = node.nodeValue; } // نص جديد: نعتبره الأصل الإنجليزي
    var key = node.__en.replace(/\s+/g, ' ').trim();
    if (!key) { return; }
    var out = node.__en;
    if (lang === 'ar' && Object.prototype.hasOwnProperty.call(AR, key)) {
      out = node.__en.match(/^\s*/)[0] + AR[key] + node.__en.match(/\s*$/)[0];
    }
    node.__out = out;
    if (node.nodeValue !== out) { node.nodeValue = out; }
  }
  function trAttrs(el) {
    ['placeholder', 'aria-label', 'alt'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (v === null || el.closest('[data-no-i18n]')) { return; }
      el.__a = el.__a || {};
      var s = el.__a[a];
      if (!s || s.out !== v) { s = el.__a[a] = { en: v }; }
      s.out = T(s.en);
      if (v !== s.out) { el.setAttribute(a, s.out); }
    });
  }
  function translate(n) {
    if (n.nodeType === 3) { trText(n); return; }
    if (n.nodeType !== 1) { return; }
    trAttrs(n);
    Array.prototype.forEach.call(n.childNodes, translate);
  }
  var titleEn = null;
  function translateAll() {
    if (titleEn === null) { titleEn = d.title; }
    d.title = T(titleEn);
    translate(d.body);
  }

  /* ===== الأقسام وعدد أسرّة كل قسم ===== */
  var DEPTS = { 'Cardiology': 20, 'Surgery': 15, 'Orthopedics': 10, 'Internal Medicine': 7, 'Emergency': 30, 'Dermatology': 10 };

  /* ===== الحجوزات (localStorage: بتفضل محفوظة بعد قفل المتصفح) ===== */
  var KEY = 'echoBookings';
  function all() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(x) { return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); }
  function toDate(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function endDate(b) { var s = toDate(b.start); return new Date(s.getFullYear(), s.getMonth(), s.getDate() + Number(b.days)); }
  function status(b) { return b.cancelled ? 'cancelled' : (ymd(new Date()) < ymd(endDate(b)) ? 'active' : 'ended'); }
  function takenBeds(dept) { return all().filter(function (b) { return b.dept === dept && status(b) === 'active'; }).map(function (b) { return String(b.bed); }); }
  function validDays(v) { return /^\d+$/.test(v) && +v >= 1 && +v <= 90; }
  function validBed(dept, bed) { return Object.prototype.hasOwnProperty.call(DEPTS, dept) && /^[1-9]\d*$/.test(bed) && +bed <= DEPTS[dept]; }
  function me() { var u = w.EchoAuth && w.EchoAuth.currentUser(); return u ? u.email : null; }
  function mine() { var u = me(); return all().filter(function (b) { return b.user === u; }).reverse(); } // الأحدث الأول
  function create(data) { // بيرجّع { ok, id } أو { ok:false, error }
    if (takenBeds(data.dept).indexOf(String(data.bed)) !== -1) { return { ok: false, error: 'This bed was just booked. Please choose another one.' }; }
    var list = all(), id;
    do { id = 'BK-' + (10000 + Math.floor(Math.random() * 90000)); } while (list.some(function (b) { return b.id === id; }));
    var b = Object.assign({}, data, { id: id, user: me(), start: ymd(new Date()), cancelled: false });
    list.push(b);
    try { save(list); } catch (e) { return { ok: false, error: 'The booking could not be saved. Please enable browser storage.' }; }
    return { ok: true, id: id };
  }
  function cancel(id) { // المستخدم يلغي حجزه بس
    var list = all(), u = me();
    list.forEach(function (b) { if (b.id === id && b.user === u) { b.cancelled = true; } });
    save(list);
  }
  function fmt(x) { return x.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }

  /* ===== التحقق من الموبايل والإيميل ===== */
  function normPhone(v) { // بيقبل الأرقام العربية والمسافات و +20
    return String(v || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; })
      .replace(/[\s\-()]/g, '').replace(/^(\+20|0020)/, '0');
  }
  function validPhone(v) { return /^01[0125]\d{8}$/.test(normPhone(v)); }
  function validEmail(v) { return /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(String(v || '').trim()); }

  w.Echo = {
    T: T, daysText: daysText, DEPTS: DEPTS, mine: mine, create: create, cancel: cancel, takenBeds: takenBeds,
    status: status, endDate: endDate, toDate: toDate, fmt: fmt, validDays: validDays, validBed: validBed,
    validPhone: validPhone, normPhone: normPhone, validEmail: validEmail,
    EMAIL_ERR: 'Please enter a valid email address, like name@example.com',
    PHONE_ERR: 'Please enter a valid Egyptian mobile number (11 digits starting with 010, 011, 012 or 015).'
  };

  /* ===== أزرار الهيدر: حجوزاتي + اللغة + الدارك مود ===== */
  function el(tag, cls, text) { var x = d.createElement(tag); if (cls) { x.className = cls; } if (text) { x.textContent = text; } return x; }
  d.addEventListener('DOMContentLoaded', function () {
    var nav = d.querySelector('.site-header .nav');
    var tools = el('div', 'nav-tools');
    var isAuthPage = d.getElementById('loginForm') || d.getElementById('registerForm'); // صفحتي الدخول والتسجيل
    if (!isAuthPage && me()) { // حجوزاتي تظهر بعد تسجيل الدخول بس
      var bl = el('a', 'nav-link', 'My bookings'); bl.href = 'bookings.html';
      tools.append(bl);
    }
    var lb = el('button', 'tool-btn'); lb.type = 'button'; lb.id = 'langBtn'; lb.setAttribute('data-no-i18n', '');
    var tb = el('button', 'tool-btn'); tb.type = 'button'; tb.id = 'themeBtn'; tb.setAttribute('data-no-i18n', '');
    function labels() {
      lb.textContent = lang === 'ar' ? 'English' : 'عربي';
      tb.textContent = theme === 'dark' ? '☀️' : '🌙';
      var t = lang === 'ar' ? (theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن') : (theme === 'dark' ? 'Light mode' : 'Dark mode');
      tb.setAttribute('aria-label', t); tb.title = t;
    }
    lb.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar'; write('echoLang', lang); applyRoot(); labels(); translateAll();
      d.dispatchEvent(new CustomEvent('echo:lang')); // الصفحات الديناميكية تعيد الرسم
    });
    tb.addEventListener('click', function () { theme = theme === 'dark' ? 'light' : 'dark'; write('echoTheme', theme); applyRoot(); labels(); });
    labels();
    tools.append(lb, tb);
    if (nav) { nav.appendChild(tools); }
    translateAll();
    new MutationObserver(function (muts) { // أي نص يتغير بالجافاسكريبت يتترجم تلقائي
      muts.forEach(function (m) {
        if (m.type === 'characterData') { trText(m.target); }
        else if (m.type === 'attributes') { trAttrs(m.target); }
        else { m.addedNodes.forEach(translate); }
      });
    }).observe(d.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label'] });
  });
})(window, document);

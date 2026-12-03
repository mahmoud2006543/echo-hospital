/* Echo - حسابات تجريبية بتتخزن في متصفح المستخدم (localStorage). مش مناسبة للاستخدام الحقيقي. */
(function (w) {
  var USERS = 'echoUsers'; // مكان تخزين كل الحسابات
  var CUR = 'echoCurrentUser'; // مكان تخزين الإيميل اللي داخل دلوقتي

  function norm(email) { return String(email || '').trim().toLowerCase(); } // نوحّد شكل الإيميل (حروف صغيرة وبدون مسافات)

  function hash(str) { // تشفير بسيط للباسورد عشان ما يتخزنش نص صريح (للتجربة بس)
    var h1 = 5381, h2 = 52711;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = ((h1 * 33) ^ c) >>> 0;
      h2 = ((h2 * 31) ^ c) >>> 0;
    }
    return h1.toString(16) + h2.toString(16);
  }

  function load() { try { return JSON.parse(localStorage.getItem(USERS)) || {}; } catch (e) { return {}; } } // نقرا الحسابات

  function save(users) { localStorage.setItem(USERS, JSON.stringify(users)); } // نحفظ الحسابات

  var STORAGE_ERR = 'Your browser is blocking storage, so accounts cannot be saved. Please enable it and try again.';

  w.EchoAuth = {
    register: function (name, email, password) { // إنشاء حساب جديد
      email = norm(email);
      try {
        var users = load();
        if (users[email]) { return { ok: false, error: 'This email is already registered. Please sign in.' }; } // الإيميل متسجل قبل كده
        users[email] = { name: String(name || '').trim(), email: email, pass: hash(email + '|' + password) };
        save(users);
        // مش بندخّله تلقائي: بيرجع لصفحة الدخول ويسجّل بنفسه
        return { ok: true };
      } catch (e) { return { ok: false, error: STORAGE_ERR }; }
    },

    login: function (email, password) { // تسجيل الدخول والتحقق من الحساب
      email = norm(email);
      try {
        var user = load()[email];
        if (!user) { return { ok: false, error: 'No account found with this email. Please create an account first.' }; } // مفيش حساب بالإيميل ده
        if (user.pass !== hash(email + '|' + password)) { return { ok: false, error: 'Incorrect password. Please try again.' }; } // الباسورد غلط
        localStorage.setItem(CUR, email);
        return { ok: true };
      } catch (e) { return { ok: false, error: STORAGE_ERR }; }
    },

    currentUser: function () { // بيرجّع بيانات الحساب الداخل دلوقتي (أو null)
      try { return load()[localStorage.getItem(CUR)] || null; } catch (e) { return null; }
    },

    requireLogin: function () { // بيحمي الصفحة: لو مش داخل يرجّعه لصفحة الدخول
      if (!this.currentUser()) { location.replace('index.html'); }
    },

    logout: function () { try { localStorage.removeItem(CUR); } catch (e) {} } // تسجيل خروج
  };
})(window);

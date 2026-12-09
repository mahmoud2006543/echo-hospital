/* Echo - لمسات تفاعلية لصفحتي الدخول وإنشاء الحساب */
(function () {
  // زرار العين: يظهر/يخفي الباسورد
  document.querySelectorAll('.pw-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.parentElement.querySelector('input'); // حقل الباسورد اللي جنب الزرار
      var show = input.type === 'password'; // هل هنظهره؟
      input.type = show ? 'text' : 'password'; // نبدّل النوع
      btn.classList.toggle('on', show); // نغيّر شكل الأيقونة
      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      input.focus(); // نرجّع الفوكس للحقل
    });
  });

  // تنبيه Caps Lock
  var caps = document.getElementById('capsWarn');
  if (caps) {
    document.querySelectorAll('input[type=password], input[data-pw]').forEach(function (input) {
      var check = function (e) { caps.hidden = !(e.getModifierState && e.getModifierState('CapsLock')); };
      input.addEventListener('keydown', check);
      input.addEventListener('keyup', check);
      input.addEventListener('blur', function () { caps.hidden = true; });
    });
  }

  // تحية حسب الوقت
  var g = document.getElementById('greeting');
  if (g) {
    var h = new Date().getHours();
    g.textContent = (h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + ' 👋';
  }

  // الكلمة المتغيرة في عنوان اللوحة الزرقا
  var rot = document.getElementById('rotator');
  if (rot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var words = [];
    try { words = JSON.parse(rot.getAttribute('data-words')); } catch (e) { words = []; }
    if (words.length > 1) {
      var i = 0;
      setInterval(function () {
        rot.classList.add('out'); // تختفي بنعومة
        setTimeout(function () { i = (i + 1) % words.length; rot.textContent = words[i]; rot.classList.remove('out'); }, 350);
      }, 2800);
    }
  }

  // دوال مساعدة للصفحات
  window.EchoUI = {
    shake: function (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }, // هزّة لما يحصل خطأ
    busy: function (btn, on, text) { // حالة "جاري التحميل" للزرار
      if (on) { btn.dataset.label = btn.textContent; btn.textContent = text; btn.disabled = true; }
      else { btn.textContent = btn.dataset.label || btn.textContent; btn.disabled = false; }
    }
  };
})();

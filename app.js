(function () {
  var toastEl = document.getElementById('toast');
  var timer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  var lines = [
    'Шмоньк. Денег от этого не прибавилось.',
    'На Ваню нет денег. На вас, видимо, тоже.',
    'Шмоньк принят. Результат: чё нет-то, когда да?',
    'Ошибка 402: Payment Required. Предоплата 100%.'
  ];
  var si = 0;
  ['shmonk', 'shmonk2'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', function () { toast(lines[si++ % lines.length]); });
  });

  document.querySelectorAll('[data-toast]').forEach(function (el) {
    el.addEventListener('click', function () { toast(el.getAttribute('data-toast')); });
  });

  var outcomes = [
    'Честно говоря, никто не знает, это лотерея',
    'Приехали. Чет поделали. Всё как заказывали (нет)',
    'Конкурсяка прошла. Один гость плакал. Непонятно от чего',
    'Про стремянку так и не рассказали. Забыли',
    'Пожрали, поугарали, прибухли. Деньги не вернём',
    'Завышенные ожидания не оправдались. Как и предупреждали',
    'Илья вёл. Антон фокусничал. Гости не поняли, кто главный. Отлично.'
  ];
  var ri = 0;
  var out = document.getElementById('roll-out');
  var roll = document.getElementById('roll');
  if (roll) {
    roll.addEventListener('click', function () {
      var next;
      do { next = Math.floor(Math.random() * outcomes.length); } while (next === ri);
      ri = next;
      out.textContent = outcomes[ri];
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }
})();

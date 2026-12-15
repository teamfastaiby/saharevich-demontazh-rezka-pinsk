/* ИП Сахаревич А.И. — демонтаж, монтаж, алмазная резка. Пинск */
(function () {
  'use strict';

  /* ---------- меню ---------- */
  var burger = document.querySelector('.bg');
  var mnav = document.querySelector('.mnav');
  var mask = document.querySelector('.mnav__mask');
  var mx = document.querySelector('.mnav__x');
  function closeMenu() {
    if (!mnav) return;
    mnav.classList.remove('open');
    if (mask) mask.classList.remove('on');
    document.body.style.overflow = '';
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      mnav.classList.add('open');
      if (mask) mask.classList.add('on');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mx) mx.addEventListener('click', closeMenu);
  if (mask) mask.addEventListener('click', closeMenu);
  Array.prototype.forEach.call(document.querySelectorAll('.mnav a'), function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(rv, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  /* ---------- конструктор проёма ---------- */
  var cfg = document.getElementById('cfg');
  if (cfg) {
    var st = { mat: '' };
    var w = 1200, h = 2100, t = 200, qty = 1;

    function $(id) { return document.getElementById(id); }
    function set(id, txt) { var el = $(id); if (el) el.textContent = txt; }
    function mm(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

    var rect = $('cutRect');
    var dimW = $('cutDimW');
    var dimH = $('cutDimH');
    var txW = $('cutTxW');
    var txH = $('cutTxH');

    function render() {
      set('cfgMat', st.mat || 'не выбрана');
      set('cfgW', mm(w) + ' мм');
      set('cfgH', mm(h) + ' мм');
      set('cfgT', mm(t) + ' мм');
      set('cfgQty', qty + ' шт.');
      set('rngWV', mm(w));
      set('rngHV', mm(h));
      set('rngTV', mm(t));
      set('rngQV', String(qty));

      var per = (2 * (w + h)) / 1000;
      var total = per * qty;
      set('cfgPer', per.toFixed(1).replace('.', ',') + ' м');
      set('cfgTot', total.toFixed(1).replace('.', ',') + ' м');
      set('cfgArea', ((w * h) / 1000000).toFixed(2).replace('.', ',') + ' м²');

      if (rect) {
        var pw = 40 + ((w - 400) / 2600) * 250;
        var ph = 34 + ((h - 400) / 2100) * 130;
        var cx = 210, cy = 132;
        rect.setAttribute('x', (cx - pw / 2).toFixed(1));
        rect.setAttribute('y', (cy - ph / 2).toFixed(1));
        rect.setAttribute('width', pw.toFixed(1));
        rect.setAttribute('height', ph.toFixed(1));
        if (dimW) {
          var y = (cy + ph / 2 + 22).toFixed(1);
          dimW.setAttribute('y1', y); dimW.setAttribute('y2', y);
          dimW.setAttribute('x1', (cx - pw / 2).toFixed(1));
          dimW.setAttribute('x2', (cx + pw / 2).toFixed(1));
        }
        if (txW) {
          txW.setAttribute('x', cx);
          txW.setAttribute('y', (cy + ph / 2 + 40).toFixed(1));
          txW.textContent = mm(w);
        }
        if (dimH) {
          var x = (cx + pw / 2 + 22).toFixed(1);
          dimH.setAttribute('x1', x); dimH.setAttribute('x2', x);
          dimH.setAttribute('y1', (cy - ph / 2).toFixed(1));
          dimH.setAttribute('y2', (cy + ph / 2).toFixed(1));
        }
        if (txH) {
          txH.setAttribute('x', (cx + pw / 2 + 30).toFixed(1));
          txH.setAttribute('y', cy + 4);
          txH.textContent = mm(h);
        }
      }
    }

    Array.prototype.forEach.call(cfg.querySelectorAll('.chip'), function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-v');
        st.mat = (st.mat === v) ? '' : v;
        Array.prototype.forEach.call(cfg.querySelectorAll('.chip'), function (x) {
          x.classList.toggle('on', x.getAttribute('data-v') === st.mat);
        });
        render();
      });
    });

    function bindRange(id, fn) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('input', function () { fn(parseFloat(el.value)); render(); });
    }
    bindRange('rngW', function (v) { w = v; });
    bindRange('rngH', function (v) { h = v; });
    bindRange('rngT', function (v) { t = v; });
    bindRange('rngQ', function (v) { qty = v; });
    render();

    var go = $('cfgGo');
    if (go) {
      go.addEventListener('click', function () {
        var per = (2 * (w + h)) / 1000;
        var lines = ['Заявка с сайта: алмазная резка / демонтаж'];
        lines.push('Конструкция: ' + (st.mat || 'уточним'));
        lines.push('Проём: ' + mm(w) + ' × ' + mm(h) + ' мм');
        lines.push('Толщина: ' + mm(t) + ' мм');
        lines.push('Количество: ' + qty + ' шт.');
        lines.push('Метраж реза: ' + (per * qty).toFixed(1) + ' м');
        window.open('https://wa.me/375445178434?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      });
    }
  }

  /* ---------- формы ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      function g(n) { var el = form.querySelector('[name="' + n + '"]'); return el && el.value ? el.value.trim() : ''; }
      var lines = ['Заявка с сайта: строительные работы, Пинск'];
      if (g('name')) lines.push('Имя: ' + g('name'));
      if (g('tel')) lines.push('Телефон: ' + g('tel'));
      if (g('type')) lines.push('Что нужно: ' + g('type'));
      if (g('obj')) lines.push('Объект: ' + g('obj'));
      if (g('msg')) lines.push('Детали: ' + g('msg'));
      var ok = form.querySelector('.form__ok');
      if (ok) { ok.textContent = 'Открываем WhatsApp с готовым сообщением. Если не открылось — позвоните: +375 (44) 517-84-34'; ok.classList.add('on'); }
      window.open('https://wa.me/375445178434?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });
})();

/* =============================================================================
   main.js — поведение страницы:
   навбар, мобильное меню, появление при скролле, тумблер цен,
   подсветка активного раздела, валидация формы.
   ============================================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- Навбар -- */
  function initNav() {
    var nav = document.querySelector('[data-nav]');
    var burger = document.querySelector('[data-burger]');
    var mobile = document.querySelector('[data-mobile-menu]');
    if (!nav) return;

    /* Уплотняем панель после небольшой прокрутки */
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!burger || !mobile) return;

    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobile.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    /* Закрываем по клику на пункт и по Escape */
    mobile.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* ------------------------------------------- Подсветка активного раздела -- */
  function initActiveLink() {
    var links = document.querySelectorAll('[data-nav-link]');
    var sections = [];
    if (!links.length || !('IntersectionObserver' in window)) return;

    for (var i = 0; i < links.length; i++) {
      var target = document.querySelector(links[i].getAttribute('href'));
      if (target) sections.push(target);
    }

    /* Держим множество секций в центральной полосе экрана и пересобираем
       подсветку целиком — иначе последний активный пункт «залипает»,
       когда в полосе не осталось ни одной секции (например, на самом верху) */
    var inBand = [];

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var at = inBand.indexOf(entry.target);

        if (entry.isIntersecting && at === -1) inBand.push(entry.target);
        else if (!entry.isIntersecting && at !== -1) inBand.splice(at, 1);
      });

      var activeId = inBand.length ? '#' + inBand[inBand.length - 1].id : null;

      for (var i = 0; i < links.length; i++) {
        links[i].classList.toggle('is-active', links[i].getAttribute('href') === activeId);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ------------------------------------------------ Появление при скролле -- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    /* Без IntersectionObserver просто показываем всё сразу */
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    for (var j = 0; j < items.length; j++) {
      /* Небольшая каскадная задержка внутри одной группы */
      var index = Number(items[j].getAttribute('data-reveal-index') || 0);
      items[j].style.setProperty('--reveal-delay', (index * 80) + 'ms');
      observer.observe(items[j]);
    }
  }

  /* ------------------------------------------------------ Тумблер цен ------ */
  function initPricing() {
    var buttons = document.querySelectorAll('[data-entity]');
    var values = document.querySelectorAll('[data-plan]');
    if (!values.length) return;

    var entity = 'ip';

    var render = function () {
      var lang = (window.SaldoI18n && window.SaldoI18n.lang) || 'ru';
      var table = (PRICING[lang] || PRICING.ru)[entity];
      if (!table) return;

      for (var i = 0; i < values.length; i++) {
        var index = Number(values[i].getAttribute('data-plan'));
        if (table[index]) values[i].textContent = table[index];
      }

      for (var j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute(
          'aria-pressed',
          buttons[j].getAttribute('data-entity') === entity ? 'true' : 'false'
        );
      }
    };

    for (var k = 0; k < buttons.length; k++) {
      buttons[k].addEventListener('click', function (event) {
        entity = event.currentTarget.getAttribute('data-entity');
        render();
      });
    }

    render();
    /* Валюта зависит от языка — пересобираем при переключении */
    document.addEventListener('langchange', render);
  }

  /* ---------------------------------------------------- Валидация формы ---- */
  function initForm() {
    var form = document.querySelector('[data-form]');
    if (!form) return;

    var success = form.querySelector('[data-form-success]');
    var again = form.querySelector('[data-form-again]');

    var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    var t = function (key) {
      return (window.SaldoI18n && window.SaldoI18n.t(key)) || '';
    };

    /* Правила: имя поля → проверка + ключ сообщения об ошибке */
    var rules = {
      name: {
        error: 'contact.errName',
        test: function (value) { return value.trim().length >= 2; }
      },
      phone: {
        error: 'contact.errPhone',
        test: function (value) {
          var digits = value.replace(/\D/g, '');
          return /^[\d\s+()-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15;
        }
      },
      email: {
        error: 'contact.errEmail',
        test: function (value) { return EMAIL.test(value.trim()); }
      },
      entity: {
        error: 'contact.errType',
        test: function (value) { return value !== ''; }
      },
      message: {
        error: 'contact.errMsg',
        test: function (value) { return value.trim().length >= 5; }
      },
      consent: {
        error: 'contact.errConsent',
        test: function (value, field) { return field.checked; }
      }
    };

    var wrapperOf = function (field) {
      return field.closest('.field') || field.closest('.checkbox');
    };

    var showError = function (field, messageKey) {
      var wrapper = wrapperOf(field);
      if (!wrapper) return;

      wrapper.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');

      var slot = wrapper.querySelector('.field__error');
      if (slot) {
        slot.textContent = t(messageKey);
        slot.setAttribute('data-i18n', messageKey);
      }
    };

    var clearError = function (field) {
      var wrapper = wrapperOf(field);
      if (!wrapper) return;

      wrapper.classList.remove('has-error');
      field.removeAttribute('aria-invalid');

      var slot = wrapper.querySelector('.field__error');
      /* Снимаем ключ, иначе при смене языка ошибка «всплывёт» заново */
      if (slot) slot.removeAttribute('data-i18n');
    };

    var validateField = function (name) {
      var field = form.elements[name];
      var rule = rules[name];
      if (!field || !rule) return true;

      if (rule.test(field.value, field)) {
        clearError(field);
        return true;
      }

      showError(field, rule.error);
      return false;
    };

    /* Проверяем на blur, а после первой ошибки — сразу при вводе */
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;

      field.addEventListener('blur', function () { validateField(name); });

      field.addEventListener('input', function () {
        var wrapper = wrapperOf(field);
        if (wrapper && wrapper.classList.contains('has-error')) validateField(name);
      });

      if (field.type === 'checkbox' || field.tagName === 'SELECT') {
        field.addEventListener('change', function () { validateField(name); });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var firstInvalid = null;

      Object.keys(rules).forEach(function (name) {
        if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      /* ------------------------------------------------------------------
         ЗДЕСЬ ПОДКЛЮЧАЕТСЯ РЕАЛЬНАЯ ОТПРАВКА.
         Сейчас заявка никуда не уходит — показываем только экран успеха.
         Пример для Formspree (нужен свой endpoint):

           fetch('https://formspree.io/f/ВАШ_ID', {
             method: 'POST',
             headers: { Accept: 'application/json' },
             body: new FormData(form)
           }).then(...)

         Внимание: fetch не работает при открытии файла по file:// —
         проверять отправку нужно на нормальном хостинге или локальном сервере.
         ------------------------------------------------------------------ */

      form.classList.add('is-sent');
      if (success) {
        success.classList.add('is-shown');
        success.setAttribute('tabindex', '-1');
        success.focus();
      }
    });

    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        form.classList.remove('is-sent');
        if (success) success.classList.remove('is-shown');

        Object.keys(rules).forEach(function (name) {
          if (form.elements[name]) clearError(form.elements[name]);
        });

        form.elements.name.focus();
      });
    }
  }

  /* ------------------------------------------------------------------ init -- */
  function init() {
    initNav();
    initActiveLink();
    initReveal();
    initPricing();
    initForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

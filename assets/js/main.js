/* =============================================================================
   main.js — поведение страницы:
   навбар, мобильное меню, появление при скролле, тумблер цен,
   подсветка активного раздела, валидация формы.
   ============================================================================= */
(function () {
  'use strict';

  /* ===========================================================================
     НАСТРОЙКА ОТПРАВКИ ЗАЯВОК

     Вставьте сюда endpoint формы — и заявки начнут приходить на почту.
     Пока строка пустая, форма работает в демо-режиме: валидирует поля
     и показывает экран успеха, но никуда не отправляет.

     Formspree:  зарегистрируйтесь на formspree.io, создайте форму,
                 скопируйте её адрес вида https://formspree.io/f/xxxxxxxx
     Web3Forms, Getform, Basin настраиваются так же — любой сервис,
     принимающий POST с FormData и отвечающий 2xx, подойдёт.

     Важно: fetch не работает при открытии файла по file:// — проверять
     отправку нужно на хостинге (GitHub Pages подойдёт).
     =========================================================================== */
  var FORM_ENDPOINT = '';

  /* ---------------------------------------------------------------- Навбар -- */
  function initNav() {
    var nav = document.querySelector('[data-nav]');
    var burger = document.querySelector('[data-burger]');
    var mobile = document.querySelector('[data-mobile-menu]');
    var main = document.getElementById('main');
    var footer = document.querySelector('.footer');
    if (!nav) return;

    var menuOpen = false;

    /* Уплотняем панель после небольшой прокрутки.
       Пока меню открыто, body переведён в position:fixed и scrollY обнуляется —
       без этой проверки навбар на глазах терял бы фон при открытии меню */
    var onScroll = function () {
      if (menuOpen) return;
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!burger || !mobile) return;

    var savedScrollY = 0;

    /* overflow:hidden на body не держит скролл в Safari на iOS — фон всё
       равно можно протащить пальцем. Фиксируем body через position:fixed
       со смещением на текущий scrollY и возвращаем его при закрытии. */
    var lockScroll = function () {
      savedScrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = -savedScrollY + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
    };

    var unlockScroll = function () {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      window.scrollTo(0, savedScrollY);
    };

    var setOpen = function (open) {
      menuOpen = open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobile.classList.toggle('is-open', open);

      if (open) lockScroll(); else unlockScroll();

      /* Пока открыт оверлей, контент под ним визуально скрыт, но без inert
         остаётся в порядке табуляции — Tab и скринридер уходят «под» меню.
         inert выключает фокус и доступность для всего, что лежит ниже. */
      if (main) main.toggleAttribute('inert', open);
      if (footer) footer.toggleAttribute('inert', open);

      /* Позиция восстановлена — пересчитываем фон навбара по реальному скроллу */
      if (!open) onScroll();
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
    /* Если content.js не подгрузился (сеть моргнула, опечатка в пути),
       PRICING не существует — без этой проверки ReferenceError уронит init()
       и до initForm() дело не дойдёт: форма перестанет работать целиком */
    if (typeof PRICING === 'undefined') return;

    var buttons = document.querySelectorAll('[data-entity]');
    var values = document.querySelectorAll('[data-plan]');
    if (!values.length) return;

    var entity = 'ii';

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

    var submitBtn = form.querySelector('button[type="submit"]');
    var sendError = form.querySelector('[data-form-send-error]');

    var showSuccess = function () {
      form.classList.add('is-sent');
      if (!success) return;

      success.classList.add('is-shown');
      success.setAttribute('tabindex', '-1');
      success.focus();
    };

    /* Блокируем повторные нажатия, пока запрос в полёте */
    var setBusy = function (busy) {
      if (!submitBtn) return;

      submitBtn.disabled = busy;
      submitBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
      submitBtn.textContent = busy
        ? (t('contact.sending') || 'Отправляем…')
        : (t('contact.submit') || 'Отправить заявку');
    };

    var showSendError = function () {
      if (!sendError) return;
      sendError.textContent = t('contact.errSend');
      sendError.setAttribute('data-i18n', 'contact.errSend');
      sendError.hidden = false;
    };

    var hideSendError = function () {
      if (!sendError) return;
      sendError.hidden = true;
      sendError.removeAttribute('data-i18n');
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

      /* Honeypot: скрытое от людей поле, которое видят и заполняют только
         боты. Если оно непустое — молча отбрасываем заявку, без ошибок
         и без экрана успеха, чтобы не подсказывать боту, что его поймали */
      var honeypot = form.elements.website;
      if (honeypot && honeypot.value) return;

      var firstInvalid = null;

      Object.keys(rules).forEach(function (name) {
        if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      /* Endpoint не настроен — демо-режим: показываем успех без отправки */
      if (!FORM_ENDPOINT) {
        showSuccess();
        return;
      }

      setBusy(true);
      hideSendError();

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          setBusy(false);
          showSuccess();
        })
        .catch(function () {
          /* Не теряем заполненные поля: показываем ошибку и оставляем
             форму как есть, чтобы человек мог просто нажать ещё раз */
          setBusy(false);
          showSendError();
        });
    });

    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        form.classList.remove('is-sent');
        if (success) success.classList.remove('is-shown');
        hideSendError();

        Object.keys(rules).forEach(function (name) {
          if (form.elements[name]) clearError(form.elements[name]);
        });

        form.elements.name.focus();
      });
    }
  }

  /* ------------------------------------------------------------------ init -- */
  /* Каждый блок инициализации независим: если один упадёт (например, из-за
     отсутствующего файла или неожиданной разметки), остальные всё равно
     должны запуститься — форма не должна умирать из-за поломки навбара */
  function safeInit(fn) {
    try {
      fn();
    } catch (e) {
      if (window.console) console.error(e);
    }
  }

  function init() {
    safeInit(initNav);
    safeInit(initActiveLink);
    safeInit(initReveal);
    safeInit(initPricing);
    safeInit(initForm);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

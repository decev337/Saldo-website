/* =============================================================================
   content.js — весь текст сайта на двух языках.
   Правьте контент здесь: ключи в ru и en должны совпадать один в один.
   В index.html русский вариант продублирован как fallback на случай отказа JS.
   ============================================================================= */

var I18N = {

  /* ------------------------------------------------------------------ RU -- */
  ru: {
    meta: {
      title: 'Сальдо — бухгалтерское обслуживание бизнеса',
      description: 'Бухгалтерия, налоги, зарплата и отчётность на аутсорсе. Фиксированная цена, ответственность по договору, ответ за 2 часа.'
    },

    nav: {
      services: 'Услуги',
      process: 'Как работаем',
      pricing: 'Цены',
      team: 'Команда',
      faq: 'Вопросы',
      contacts: 'Контакты',
      cta: 'Оставить заявку',
      menu: 'Меню',
      lang: 'Язык интерфейса'
    },

    hero: {
      title1: 'Бухгалтерия,',
      title2: 'о которой вы просто',
      title3: 'перестаёте думать',
      lead: 'Учёт, налоги, зарплата и отчётность под ключ. Мы отвечаем за сроки и за результат — вы занимаетесь бизнесом, а не сверкой платёжек в час ночи.',
      ctaPrimary: 'Оставить заявку',
      ctaSecondary: 'Как мы работаем',
      trustLabel: 'Работаем в ваших системах'
    },

    /* Подписи в макете сводки рядом с заголовком. Цифры вымышленные —
       это иллюстрация того, что видит клиент, а не реальные данные. */
    heroCard: {
      label: 'Сводка за август',
      metricLabel: 'Прибыль за месяц',
      metricValue: '142 800 MDL',
      metricDelta: '+12,4%',
      taskLabel: 'Отчётность',
      t1: 'TVA за август',
      t1s: 'Сдано',
      t2: 'CNAS и CNAM',
      t2s: 'Сдано',
      t3: 'Отчёт в SFS',
      t3s: '25 сентября'
    },

    stats: {
      s1num: '12 лет',
      s1label: 'на рынке бухгалтерского аутсорса',
      s2num: '400+',
      s2label: 'компаний и предпринимателей на обслуживании',
      s3num: '0 MDL',
      s3label: 'штрафов по нашей вине за 2025 год',
      s4num: '2 часа',
      s4label: 'среднее время ответа в рабочий день'
    },

    about: {
      label: 'О нас',
      statement1: '«Сальдо» — это бухгалтерия, которая берёт на себя',
      statementAccent: 'ответственность',
      statement2: ', а не только отчётность.',
      founderName: 'Ирина Соколова',
      founderRole: 'Основатель «Сальдо»'
    },

    services: {
      label: 'Услуги',
      title: 'Что мы закрываем',
      lead: 'Шесть направлений, которые вместе дают полный контур учёта. Можно взять всё сразу или только то, что болит.',
      more: 'Что входит',

      s1title: 'Бухгалтерское обслуживание',
      s1desc: 'Ведём учёт целиком: от первичных документов до готового баланса. Вы просто передаёте документы.',
      s1i1: 'Обработка и хранение первичных документов',
      s1i2: 'Проводки, банк, касса, авансовые отчёты',
      s1i3: 'Учёт основных средств и материалов',
      s1i4: 'Сверки с контрагентами и с налоговой',
      s1i5: 'Бухгалтерский баланс и отчёт о финрезультатах',
      s1i6: 'Хранение архива и выгрузка по запросу',

      s2title: 'Налоги и отчётность',
      s2desc: 'Считаем налоги, сдаём отчётность в срок и сами общаемся с SFS, когда приходят запросы.',
      s2i1: 'Расчёт налогов на общем режиме, режиме для МСП и в IT Park',
      s2i2: 'Декларации и отчёты во все инстанции',
      s2i3: 'Контроль сроков и платёжный календарь налогов',
      s2i4: 'Ответы на запросы и пояснения в SFS',
      s2i5: 'Учёт TVA, налоговые накладные и сверка с бюджетом',
      s2i6: 'Подбор законного режима налогообложения',

      s3title: 'Зарплата и кадры',
      s3desc: 'Считаем зарплату точно и в срок, ведём кадровый документооборот и закрываем отчётность по сотрудникам.',
      s3i1: 'Расчёт зарплаты, аванса и премий',
      s3i2: 'Отпускные, больничные, компенсации при увольнении',
      s3i3: 'Подоходный налог, взносы CNAS и CNAM',
      s3i4: 'Приказы, трудовые договоры, кадровый документооборот',
      s3i5: 'Отчётность по сотрудникам в SFS, CNAS и CNAM',
      s3i6: 'Договоры с подрядчиками и независимыми исполнителями',

      s4title: 'Восстановление учёта',
      s4desc: 'Если учёт запущен, база не сходится или счёт заблокирован — приводим всё в порядок и снимаем последствия.',
      s4i1: 'Бесплатный аудит текущего состояния',
      s4i2: 'Восстановление первички и регистров',
      s4i3: 'Корректировочные и уточнённые декларации',
      s4i4: 'Снятие блокировки расчётного счёта',
      s4i5: 'Урегулирование задолженности перед SFS',
      s4i6: 'Фиксированная смета до начала работ',

      s5title: 'Регистрация и сопровождение',
      s5desc: 'Помогаем открыть бизнес правильно с первого дня и вносить изменения без походов по инстанциям.',
      s5i1: 'Регистрация ÎI и SRL',
      s5i2: 'Выбор системы налогообложения под модель бизнеса',
      s5i3: 'Открытие счёта в банке и электронная подпись',
      s5i4: 'Изменения в госреестре ASP, устав, смена директора',
      s5i5: 'Подключение и регистрация кассового аппарата',
      s5i6: 'Ликвидация и реорганизация',

      s6title: 'Управленческий учёт',
      s6desc: 'Показываем не «как для налоговой», а как на самом деле: где деньги, на чём зарабатываете и что с этим делать.',
      s6i1: 'Отчёт о прибылях и убытках (P&L)',
      s6i2: 'Движение денег и платёжный календарь',
      s6i3: 'Юнит-экономика по продуктам и каналам',
      s6i4: 'Бюджет и разбор план-факт',
      s6i5: 'Дашборд с ключевыми цифрами для собственника',
      s6i6: 'Ежемесячная встреча с разбором цифр'
    },

    process: {
      label: 'Как работаем',
      title: 'Четыре шага до спокойствия',
      lead: 'Прозрачно с первого дня: вы всегда знаете, что происходит с вашим учётом и сколько это стоит.',

      p1title: 'Бесплатный аудит',
      p1desc: 'Смотрим текущее состояние учёта, находим риски, пропущенные сроки и лишние налоги. Показываем результат честно — даже если выяснится, что у вас всё в порядке.',
      p1meta: '1–2 дня',

      p2title: 'Смета и договор',
      p2desc: 'Фиксируем объём работ, цену и нашу ответственность в договоре. Никаких «доплатите за квартал» — стоимость меняется только при росте объёма, и мы предупреждаем заранее.',
      p2meta: '1 день',

      p3title: 'Передача дел',
      p3desc: 'Забираем базу и документы у прежнего бухгалтера, настраиваем обмен и доступы. Подписываем акт приёма-передачи, чтобы зоны ответственности были чёткими.',
      p3meta: '3–5 дней',

      p4title: 'Работа и отчётность',
      p4desc: 'Ведём учёт, сдаём отчётность, отвечаем на требования. Раз в месяц созваниваемся и разбираем цифры на человеческом языке.',
      p4meta: 'Постоянно'
    },

    pricing: {
      label: 'Цены',
      title: 'Фиксированная стоимость',
      lead: 'Цена зависит от формы бизнеса и объёма операций, а не от настроения. Всё, что в тарифе, уже включено.',
      entityIp: 'ÎI',
      entityOoo: 'SRL',
      entityLabel: 'Форма бизнеса',
      period: '/ мес',
      badge: 'Выбирают чаще',

      p1name: 'Старт',
      p1for: 'Для небольшого бизнеса без сотрудников или с парой человек',
      p1i1: 'До 30 операций в месяц',
      p1i2: 'Одна система налогообложения',
      p1i3: 'Вся обязательная отчётность',
      p1i4: 'Зарплата до 2 сотрудников',
      p1i5: 'Личный бухгалтер в чате',
      p1i6: 'Ответ в течение рабочего дня',

      p2name: 'Бизнес',
      p2for: 'Для растущей компании со штатом и регулярными сделками',
      p2i1: 'До 120 операций в месяц',
      p2i2: 'Зарплата и кадры до 15 сотрудников',
      p2i3: 'Ответы на запросы SFS',
      p2i4: 'Сверки с контрагентами',
      p2i5: 'Управленческий P&L раз в месяц',
      p2i6: 'Ответ в течение 2 часов',

      p3name: 'Полный аутсорс',
      p3for: 'Замена штатной бухгалтерии целиком, включая финансовую функцию',
      p3i1: 'Без лимита операций и сотрудников',
      p3i2: 'ВЭД и валютный контроль',
      p3i3: 'Налоговое планирование',
      p3i4: 'Представление интересов в SFS',
      p3i5: 'Финансовый директор на part-time',
      p3i6: 'Ответ в течение 30 минут',

      choose: 'Выбрать тариф',
      noteTitle: 'Нестандартный случай?',
      noteText: 'Несколько юрлиц, маркетплейсы, производство или ВЭД — считаем индивидуально после бесплатного аудита.',
      noteCta: 'Запросить расчёт'
    },

    team: {
      label: 'Команда',
      title: 'Люди, которые ведут ваш учёт',
      lead: 'Не безымянный колл-центр. У каждого клиента есть конкретный бухгалтер, которого можно назвать по имени.',

      expLabel: 'Опыт',
      specLabel: 'Специализация',
      certLabel: 'Аттестат',

      m1name: 'Ирина Соколова',
      m1role: 'Основатель, главный бухгалтер',
      m1exp: '18 лет',
      m1spec: 'Общий режим, TVA, ВЭД',
      m1cert: 'ACAP Moldova, ДипИФР',
      m1bio: 'Начинала бухгалтером на производстве, прошла четыре выездные проверки без доначислений. Основала «Сальдо» в 2014 году, потому что устала объяснять клиентам чужие ошибки.',
      m1quote: '«Хороший учёт — это когда собственник спит спокойно, а не когда красиво выглядит отчёт»',
      m1meter1a: 'Скорость',
      m1meter1b: 'Глубина',
      m1meter2a: 'Форма',
      m1meter2b: 'Суть',
      m1meter3a: 'Осторожность',
      m1meter3b: 'Оптимизация',
      metersLabel: 'Подход к работе',

      m2name: 'Дмитрий Ковалёв',
      m2role: 'Налоговый консультант',
      m2exp: '12 лет',
      m2spec: 'Споры с SFS, проверки',
      m2quote: '«Требование из налоговой — это не приговор, а переписка. Важно отвечать вовремя и по существу»',

      m3name: 'Анна Мельник',
      m3role: 'Руководитель расчётной группы',
      m3exp: '9 лет',
      m3spec: 'Зарплата, кадры, CNAS',
      m3quote: '«Зарплата должна приходить в срок и до последнего бана. Всё остальное — детали моей работы»',

      m4name: 'Павел Ершов',
      m4role: 'Управленческий учёт',
      m4exp: '11 лет',
      m4spec: 'P&L, cash flow, юнит-экономика',
      m4quote: '«Цифры не управляют бизнесом. Им управляют люди — если цифрам можно верить»'
    },

    reviews: {
      label: 'Отзывы',
      title: 'Что говорят клиенты',
      lead: 'Три истории из тех, что мы можем публиковать с согласия клиентов.',

      r1text: '«Перешли в «Сальдо» после того, как прежний бухгалтер пропустил срок и нам заблокировали счёт. За месяц восстановили учёт, блокировку сняли, сдали всё, что висело. С тех пор — ни одного сюрприза».',
      r1name: 'Марина Гущина',
      r1co: 'Основатель, дизайн-студия «Форма»',

      r2text: '«Мне важно понимать цифры, а не просто получать пачку отчётов. Раз в месяц садимся и разбираем P&L. Впервые за пять лет я реально знаю, на каком направлении зарабатываю, а какое тяну на себе».',
      r2name: 'Артём Лазарев',
      r2co: 'Генеральный директор, Nordwell',

      r3text: '«15 человек в штате, часть на удалёнке в разных регионах, вечные больничные и отпуска. Зарплата и кадры полностью на «Сальдо» — я про это просто не думаю».',
      r3name: 'Сергей Дёмин',
      r3co: 'Операционный директор, Технобыт'
    },

    faq: {
      label: 'Вопросы',
      title: 'Что спрашивают чаще всего',
      lead: 'Не нашли свой вопрос? Напишите — ответим по-человечески, без ссылок на статьи кодекса.',

      q1: 'Как проходит переход от текущего бухгалтера?',
      a1: 'Обычно 3–5 дней. Мы забираем базу и документы, делаем аудит, фиксируем состояние учёта на дату передачи и подписываем акт приёма-передачи. Это важно: акт разделяет ответственность, и за прошлые периоды отвечает тот, кто их вёл. Участие с вашей стороны — одно письмо прежнему бухгалтеру.',

      q2: 'Кто отвечает, если из-за ошибки придёт штраф?',
      a2: 'Мы. Ответственность прописана в договоре: штрафы и пени, возникшие по нашей вине, компенсируем. Профессиональная ответственность застрахована на 1 000 000 MDL. За периоды до начала обслуживания мы не отвечаем, но помогаем разобраться с последствиями.',

      q3: 'Работаете в моей программе или нужна ваша?',
      a3: 'Как удобнее вам. Можем подключиться к вашей базе удалённо или через облако, можем развернуть учётную систему на нашей стороне и дать вам доступ. База в любом случае остаётся вашей: при расторжении договора выгружаем всё в течение трёх дней.',

      q4: 'Что если у меня совсем нет документов за прошлый период?',
      a4: 'Это восстановление учёта, и это решаемо. Сначала бесплатный аудит: смотрим, что есть, что запрашивать у банка и контрагентов, какие отчёты придётся уточнять. После аудита даём фиксированную смету — без «плюс-минус по ходу дела».',

      q5: 'Можно сначала попробовать, а потом решить?',
      a5: 'Да. Первичная консультация и аудит бесплатны. Первый месяц обслуживания можно расторгнуть в любой день без штрафов и удержаний — мы отдаём всё, что успели сделать. Долгосрочный договор на старте не требуется.',

      q6: 'Как быстро вы отвечаете?',
      a6: 'В рабочее время: до конца дня на тарифе «Старт», в течение 2 часов на «Бизнесе» и в течение 30 минут на «Полном аутсорсе». Срочные вопросы по запросам SFS и блокировкам берём в работу вне очереди на любом тарифе.'
    },

    contact: {
      label: 'Обратная связь',
      title: 'Расскажите про свой бизнес',
      lead: 'Ответим в течение рабочего дня, зададим несколько уточняющих вопросов и предложим бесплатный аудит. Без навязчивых звонков.',

      phoneLabel: 'Телефон',
      emailLabel: 'Почта',
      addressLabel: 'Офис',
      addressValue: 'Кишинёв, бул. Штефан чел Маре, 148, офис 6',
      hoursLabel: 'Часы работы',
      hoursValue: 'Пн–Пт, 09:00–18:00 (EET)',

      fName: 'Как вас зовут',
      fNamePh: 'Иван Петров',
      fPhone: 'Телефон',
      fPhonePh: '+373 69 123 456',
      fEmail: 'Почта',
      fEmailPh: 'you@company.ru',
      fType: 'Форма бизнеса',
      fTypeOpt0: 'Выберите вариант',
      fTypeOpt1: 'ÎI (индивидуальное предприятие)',
      fTypeOpt2: 'SRL',
      fTypeOpt3: 'Независимая деятельность',
      fTypeOpt4: 'Ещё не зарегистрирован',
      fMsg: 'Что нужно',
      fMsgPh: 'Например: SRL на общем режиме, 8 сотрудников, нужен полный учёт с сентября',
      fConsent: 'Согласен на обработку персональных данных и ознакомлен с политикой конфиденциальности',
      submit: 'Отправить заявку',
      formNote: 'Нажимая кнопку, вы не берёте на себя никаких обязательств — это просто заявка на разговор.',

      errName: 'Укажите имя — хотя бы два символа',
      errPhone: 'Введите телефон в формате +373 69 123 456',
      errEmail: 'Проверьте адрес почты',
      errType: 'Выберите форму бизнеса',
      errMsg: 'Опишите задачу хотя бы в двух словах',
      errConsent: 'Без согласия мы не сможем обработать заявку',
      errSend: 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз — или напишите нам на почту.',
      sending: 'Отправляем…',

      okTitle: 'Заявка отправлена',
      okText: 'Спасибо! Мы свяжемся с вами в течение рабочего дня.',
      okAgain: 'Отправить ещё одну'
    },

    footer: {
      about: 'Бухгалтерское обслуживание бизнеса с 2014 года. Учёт, налоги, зарплата и управленческая отчётность на аутсорсе.',
      colNav: 'Разделы',
      colContacts: 'Контакты',
      copyright: '© 2026 SRL «Сальдо». Все права защищены.',
      disclaimer: 'Данные на сайте демонстрационные.'
    }
  },

  /* ------------------------------------------------------------------ EN -- */
  en: {
    meta: {
      title: 'Saldo — accounting services for growing businesses',
      description: 'Bookkeeping, tax, payroll and reporting, fully outsourced. Fixed pricing, contractual liability, 2-hour response.'
    },

    nav: {
      services: 'Services',
      process: 'How it works',
      pricing: 'Pricing',
      team: 'Team',
      faq: 'FAQ',
      contacts: 'Contact',
      cta: 'Get in touch',
      menu: 'Menu',
      lang: 'Interface language'
    },

    hero: {
      title1: 'The accounting',
      title2: 'you simply stop',
      title3: 'thinking about',
      lead: 'Bookkeeping, tax, payroll and reporting — handled end to end. We own the deadlines and the outcome, so you can run the business instead of reconciling payments at 1 a.m.',
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'How it works',
      trustLabel: 'We work inside your systems'
    },

    heroCard: {
      label: 'August summary',
      metricLabel: 'Profit this month',
      metricValue: '142,800 MDL',
      metricDelta: '+12.4%',
      taskLabel: 'Filings',
      t1: 'TVA for August',
      t1s: 'Filed',
      t2: 'CNAS and CNAM',
      t2s: 'Filed',
      t3: 'SFS report',
      t3s: '25 September'
    },

    stats: {
      s1num: '12 years',
      s1label: 'of outsourced accounting practice',
      s2num: '400+',
      s2label: 'companies and sole traders on retainer',
      s3num: '0 MDL',
      s3label: 'in penalties caused by us in 2025',
      s4num: '2 hours',
      s4label: 'average response time on a working day'
    },

    about: {
      label: 'About',
      statement1: 'Saldo is accounting that takes on the',
      statementAccent: 'responsibility',
      statement2: ', not just the paperwork.',
      founderName: 'Irina Sokolova',
      founderRole: 'Founder of Saldo'
    },

    services: {
      label: 'Services',
      title: 'What we cover',
      lead: 'Six areas that together form a complete accounting loop. Take all of it, or only the part that hurts.',
      more: "What's included",

      s1title: 'Full bookkeeping',
      s1desc: 'We run the books end to end — from source documents to a finished balance sheet. You just hand over the paperwork.',
      s1i1: 'Processing and storage of source documents',
      s1i2: 'Journal entries, bank, cash desk, expense reports',
      s1i3: 'Fixed assets and inventory accounting',
      s1i4: 'Reconciliation with counterparties and SFS',
      s1i5: 'Balance sheet and profit & loss statement',
      s1i6: 'Archive storage and export on request',

      s2title: 'Tax and filings',
      s2desc: 'We calculate your taxes, file on time, and deal with SFS ourselves when queries arrive.',
      s2i1: 'Tax calculation on the standard regime, the SME regime and in IT Park',
      s2i2: 'Returns and filings to every authority',
      s2i3: 'Deadline tracking and a tax payment calendar',
      s2i4: 'Responses to SFS queries and notices',
      s2i5: 'TVA accounting, tax invoices and budget reconciliation',
      s2i6: 'Choosing the lawful tax regime that fits you',

      s3title: 'Payroll and HR',
      s3desc: 'We calculate payroll to the cent, keep HR records in order and close out all employee-related reporting.',
      s3i1: 'Salary, advances and bonus calculation',
      s3i2: 'Holiday pay, sick leave, severance',
      s3i3: 'Income tax, CNAS and CNAM contributions',
      s3i4: 'Orders, contracts, HR document flow',
      s3i5: 'Employee reporting to SFS, CNAS and CNAM',
      s3i6: 'Contractor and independent-activity arrangements',

      s4title: 'Books restoration',
      s4desc: 'If the books are neglected, the ledger will not reconcile, or the account is frozen — we clean it up and undo the damage.',
      s4i1: 'Free audit of the current state',
      s4i2: 'Restoring source documents and ledgers',
      s4i3: 'Corrected and amended returns',
      s4i4: 'Unfreezing the business bank account',
      s4i5: 'Settling outstanding liabilities with SFS',
      s4i6: 'Fixed quote agreed before any work starts',

      s5title: 'Setup and corporate support',
      s5desc: 'We help you open the business correctly on day one, and make changes later without queueing at government offices.',
      s5i1: 'ÎI and SRL registration',
      s5i2: 'Tax regime chosen around your business model',
      s5i3: 'Bank account opening and digital signature',
      s5i4: 'ASP registry changes, charter, director replacement',
      s5i5: 'Cash register setup and registration',
      s5i6: 'Liquidation and reorganisation',

      s6title: 'Management accounting',
      s6desc: 'Not the version written for SFS — the real one: where the money is, what actually earns, and what to do about it.',
      s6i1: 'Profit and loss statement (P&L)',
      s6i2: 'Cash flow and a payment calendar',
      s6i3: 'Unit economics by product and channel',
      s6i4: 'Budgeting and plan-versus-actual review',
      s6i5: 'Owner dashboard with the numbers that matter',
      s6i6: 'A monthly call to walk through the figures'
    },

    process: {
      label: 'How it works',
      title: 'Four steps to peace of mind',
      lead: 'Transparent from day one: you always know what is happening with your books and what it costs.',

      p1title: 'Free audit',
      p1desc: 'We review the current state of your books, find risks, missed deadlines and taxes you did not have to pay. We report honestly — including when everything turns out to be fine.',
      p1meta: '1–2 days',

      p2title: 'Quote and contract',
      p2desc: 'We fix the scope, the price and our liability in writing. No "there is a surcharge this quarter" — the price only changes when volume grows, and we tell you in advance.',
      p2meta: '1 day',

      p3title: 'Handover',
      p3desc: 'We collect the ledger and documents from your previous accountant and set up access and document exchange. A signed handover statement keeps responsibility unambiguous.',
      p3meta: '3–5 days',

      p4title: 'Ongoing work',
      p4desc: 'We keep the books, file the reports and answer the queries. Once a month we get on a call and go through the numbers in plain language.',
      p4meta: 'Ongoing'
    },

    pricing: {
      label: 'Pricing',
      title: 'Fixed monthly cost',
      lead: 'The price depends on your legal form and transaction volume — nothing else. Everything listed in a plan is already included.',
      entityIp: 'ÎI',
      entityOoo: 'SRL',
      entityLabel: 'Legal form',
      period: '/ mo',
      badge: 'Most chosen',

      p1name: 'Start',
      p1for: 'For a small business with no staff, or just a couple of people',
      p1i1: 'Up to 30 transactions per month',
      p1i2: 'One tax regime',
      p1i3: 'All mandatory reporting',
      p1i4: 'Payroll for up to 2 employees',
      p1i5: 'A named accountant in chat',
      p1i6: 'Response within the working day',

      p2name: 'Business',
      p2for: 'For a growing company with staff and regular transactions',
      p2i1: 'Up to 120 transactions per month',
      p2i2: 'Payroll and HR for up to 15 employees',
      p2i3: 'Responses to SFS queries',
      p2i4: 'Counterparty reconciliations',
      p2i5: 'A management P&L every month',
      p2i6: 'Response within 2 hours',

      p3name: 'Full outsourcing',
      p3for: 'A complete replacement for an in-house finance department',
      p3i1: 'No limit on transactions or employees',
      p3i2: 'Cross-border trade and currency control',
      p3i3: 'Tax planning',
      p3i4: 'Representation before SFS',
      p3i5: 'A part-time finance director',
      p3i6: 'Response within 30 minutes',

      choose: 'Choose this plan',
      noteTitle: 'Something non-standard?',
      noteText: 'Multiple legal entities, marketplaces, manufacturing or cross-border trade — we quote individually after a free audit.',
      noteCta: 'Request a quote'
    },

    team: {
      label: 'Team',
      title: 'The people who keep your books',
      lead: 'Not an anonymous call centre. Every client has a specific accountant they can call by name.',

      expLabel: 'Experience',
      specLabel: 'Focus',
      certLabel: 'Certified',

      m1name: 'Irina Sokolova',
      m1role: 'Founder, chief accountant',
      m1exp: '18 years',
      m1spec: 'Standard regime, TVA, foreign trade',
      m1cert: 'ACAP Moldova, DipIFR',
      m1bio: 'Started as an accountant in manufacturing and went through four field tax audits without a single additional assessment. Founded Saldo in 2014, tired of explaining other people’s mistakes to clients.',
      m1quote: '"Good accounting is when the owner sleeps well — not when the report looks pretty"',
      m1meter1a: 'Speed',
      m1meter1b: 'Depth',
      m1meter2a: 'Form',
      m1meter2b: 'Substance',
      m1meter3a: 'Caution',
      m1meter3b: 'Optimisation',
      metersLabel: 'How she works',

      m2name: 'Dmitry Kovalev',
      m2role: 'Tax consultant',
      m2exp: '12 years',
      m2spec: 'SFS disputes and audits',
      m2quote: '"A notice from SFS is not a verdict, it is correspondence. What matters is replying on time and to the point"',

      m3name: 'Anna Melnik',
      m3role: 'Head of payroll',
      m3exp: '9 years',
      m3spec: 'Payroll, HR, CNAS',
      m3quote: '"Salaries should arrive on the day, down to the last ban. Everything else is the detail of my job"',

      m4name: 'Pavel Ershov',
      m4role: 'Management accounting',
      m4exp: '11 years',
      m4spec: 'P&L, cash flow, unit economics',
      m4quote: '"Numbers do not run a business. People do — provided the numbers can be trusted"'
    },

    reviews: {
      label: 'Reviews',
      title: 'What clients say',
      lead: 'Three of the stories we are allowed to publish with our clients’ consent.',

      r1text: '"We moved to Saldo after our previous accountant missed a deadline and our account was frozen. In a month they rebuilt the books, got the freeze lifted and filed everything outstanding. No surprises since."',
      r1name: 'Marina Gushchina',
      r1co: 'Founder, Forma design studio',

      r2text: '"I need to understand the numbers, not just receive a stack of reports. Once a month we sit down and go through the P&L. For the first time in five years I actually know which line earns and which one I am carrying."',
      r2name: 'Artem Lazarev',
      r2co: 'CEO, Nordwell',

      r3text: '"Fifteen people on staff, some remote across different regions, endless sick days and holidays. Payroll and HR sit entirely with Saldo — I genuinely do not think about it."',
      r3name: 'Sergey Demin',
      r3co: 'COO, Tehnobyt'
    },

    faq: {
      label: 'FAQ',
      title: 'What people ask most',
      lead: 'Did not find your question? Write to us — we answer like humans, without quoting statute numbers.',

      q1: 'How does the switch from my current accountant work?',
      a1: 'Usually 3–5 days. We collect the ledger and documents, run an audit, record the state of the books as of the handover date and sign a handover statement. That statement matters: it separates responsibility, so prior periods stay with whoever handled them. Your involvement is one email to your previous accountant.',

      q2: 'Who is liable if a penalty arrives because of a mistake?',
      a2: 'We are. It is written into the contract: penalties and interest caused by us are reimbursed. Our professional liability is insured for 1,000,000 MDL. We are not liable for periods before our engagement began, but we do help you deal with the consequences.',

      q3: 'Do you work in my accounting system or do I need yours?',
      a3: 'Whichever suits you. We can connect to your existing ledger remotely or through the cloud, or host it on our side and give you access. Either way the ledger stays yours: if you leave, we export everything within three days.',

      q4: 'What if I have no documents at all for a past period?',
      a4: 'That is books restoration, and it is solvable. First a free audit: we establish what exists, what to request from the bank and counterparties, and which filings need amending. After the audit you get a fixed quote — not a moving estimate.',

      q5: 'Can I try first and decide later?',
      a5: 'Yes. The initial consultation and audit are free. The first month can be terminated on any day with no penalties or withholdings, and we hand over everything we have completed. No long-term commitment is required to start.',

      q6: 'How quickly do you respond?',
      a6: 'During working hours: by end of day on Start, within 2 hours on Business, within 30 minutes on Full outsourcing. Urgent matters — SFS notices, frozen accounts — jump the queue on every plan.'
    },

    contact: {
      label: 'Get in touch',
      title: 'Tell us about your business',
      lead: 'We reply within the working day, ask a few clarifying questions and offer a free audit. No pushy phone calls.',

      phoneLabel: 'Phone',
      emailLabel: 'Email',
      addressLabel: 'Office',
      addressValue: '148 Ștefan cel Mare Blvd, office 6, Chișinău',
      hoursLabel: 'Working hours',
      hoursValue: 'Mon–Fri, 09:00–18:00 (EET)',

      fName: 'Your name',
      fNamePh: 'John Smith',
      fPhone: 'Phone',
      fPhonePh: '+373 69 123 456',
      fEmail: 'Email',
      fEmailPh: 'you@company.com',
      fType: 'Legal form',
      fTypeOpt0: 'Select an option',
      fTypeOpt1: 'ÎI (individual enterprise)',
      fTypeOpt2: 'SRL',
      fTypeOpt3: 'Independent activity',
      fTypeOpt4: 'Not registered yet',
      fMsg: 'What do you need',
      fMsgPh: 'For example: an SRL on the standard regime, 8 employees, full bookkeeping from September',
      fConsent: 'I consent to the processing of my personal data and have read the privacy policy',
      submit: 'Send request',
      formNote: 'Sending this commits you to nothing — it is a request for a conversation.',

      errName: 'Enter your name — at least two characters',
      errPhone: 'Enter a phone number, e.g. +373 69 123 456',
      errEmail: 'Check the email address',
      errType: 'Select a legal form',
      errMsg: 'Describe the task in a few words',
      errConsent: 'We cannot process the request without your consent',
      errSend: 'Could not send the request. Check your connection and try again — or email us directly.',
      sending: 'Sending…',

      okTitle: 'Request sent',
      okText: 'Thank you! We will get back to you within the working day.',
      okAgain: 'Send another one'
    },

    footer: {
      about: 'Outsourced accounting for businesses since 2014. Bookkeeping, tax, payroll and management reporting.',
      colNav: 'Sections',
      colContacts: 'Contact',
      copyright: '© 2026 Saldo SRL. All rights reserved.',
      disclaimer: 'Site content is for demonstration.'
    }
  }
};

/* -----------------------------------------------------------------------------
   Цены вынесены отдельно: они зависят и от языка (валюта), и от формы бизнеса.
   Порядок в массиве соответствует data-plan="0|1|2" в разметке.
   -------------------------------------------------------------------------- */
var PRICING = {
  ru: {
    ii:  ['1 900 MDL', '3 900 MDL', '7 900 MDL'],
    srl: ['2 900 MDL', '4 900 MDL', '9 900 MDL']
  },
  en: {
    ii:  ['1,900 MDL', '3,900 MDL', '7,900 MDL'],
    srl: ['2,900 MDL', '4,900 MDL', '9,900 MDL']
  }
};

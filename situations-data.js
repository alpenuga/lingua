'use strict';

window.LINGUA_SITUATIONS = [
  /* ========================================================
     УРОВЕНЬ A1: ЭЛЕМЕНТАРНОЕ ОБЩЕНИЕ И ВЫЖИВАНИЕ
  ======================================================== */
  {
    id: "en-a1-1",
    lang: "en",
    title: "Знакомство и имя",
    level: "A1",
    lines: [
      { speaker: "Alex", text: "Hello! My name is Alex. What is your name?", ru: "Здравствуйте! Меня зовут Алекс. Как вас зовут?" },
      { speaker: "You", text: "Nice to meet you. My name is Anna.", ru: "Приятно познакомиться. Меня зовут Анна." }
    ],
    prompt: "Скажите: «Приятно познакомиться. Меня зовут Анна.»",
    answer: "Nice to meet you. My name is Anna."
  },
  {
    id: "uz-a1-1",
    lang: "uz",
    title: "Tanişuv va ism",
    level: "A1",
    lines: [
      { speaker: "Ali", text: "Assalomu alaykum! Mening ismim Ali. Ismingiz nima?", ru: "Здравствуйте! Меня зовут Али. Как вас зовут?" },
      { speaker: "You", text: "Tanişganimdan xursandman. Mening ismim Anvar.", ru: "Приятно познакомиться. Меня зовут Анвар." }
    ],
    prompt: "Скажите: «Приятно познакомиться. Меня зовут Анвар.»",
    answer: "Tanişganimdan xursandman. Mening ismim Anvar."
  },

  {
    id: "en-a1-2",
    lang: "en",
    title: "Заказ в кофейне",
    level: "A1",
    lines: [
      { speaker: "Barista", text: "Good morning! What can I get for you?", ru: "Доброе утро! Что я могу вам предложить?" },
      { speaker: "You", text: "Could I have a black coffee and water, please?", ru: "Можно мне черный кофе и воду, пожалуйста?" }
    ],
    prompt: "Скажите: «Можно мне черный кофе и воду, пожалуйста?»",
    answer: "Could I have a black coffee and water, please?"
  },
  {
    id: "uz-a1-2",
    lang: "uz",
    title: "Qahvaxonada buyurtma",
    level: "A1",
    lines: [
      { speaker: "Ofitsiant", text: "Xayrli tong! Sizga nima olib kelay?", ru: "Доброе утро! Что вам принести?" },
      { speaker: "You", text: "Iltimos, menga qora qahva va suv bering.", ru: "Пожалуйста, дайте мне черный кофе и воду." }
    ],
    prompt: "Скажите: «Пожалуйста, дайте мне черный кофе и воду.»",
    answer: "Iltimos, menga qora qahva va suv bering."
  },

  /* ========================================================
     УРОВЕНЬ A2: БЫТ, ТРАНСПОРТ И ПУТЕШЕСТВИЯ
  ======================================================== */
  {
    id: "en-a2-1",
    lang: "en",
    title: "Городской транспорт",
    level: "A2",
    lines: [
      { speaker: "Driver", text: "Tickets, please. Where are you heading?", ru: "Билеты, пожалуйста. Куда вы направляетесь?" },
      { speaker: "You", text: "Does this bus go straight to the airport?", ru: "Этот автобус едет прямо в аэропорт?" }
    ],
    prompt: "Спросите: «Этот автобус едет прямо в аэропорт?»",
    answer: "Does this bus go straight to the airport?"
  },
  {
    id: "uz-a2-1",
    lang: "uz",
    title: "Şahar transporti",
    level: "A2",
    lines: [
      { speaker: "Haydovçi", text: "Çiptalar bölsa körsating. Qayerga bormoqçisiz?", ru: "Билеты, пожалуйста. Куда вы направляетесь?" },
      { speaker: "You", text: "Bu avtobus töğri aeroportga boradimi?", ru: "Этот автобус едет прямо в аэропорт?" }
    ],
    prompt: "Спросите: «Этот автобус едет прямо в аэропорт?»",
    answer: "Bu avtobus töğri aeroportga boradimi?"
  },

  {
    id: "en-a2-2",
    lang: "en",
    title: "Заселение в отель",
    level: "A2",
    lines: [
      { speaker: "Receptionist", text: "Welcome to Grand Hotel. How can I help you?", ru: "Добро пожаловать в Гранд Отель. Чем могу помочь?" },
      { speaker: "You", text: "I have a reservation for three nights under Smith.", ru: "У меня бронь на три ночи на фамилию Смит." }
    ],
    prompt: "Скажите: «У меня бронь на три ночи на фамилию Смит.»",
    answer: "I have a reservation for three nights under Smith."
  },
  {
    id: "uz-a2-2",
    lang: "uz",
    title: "Mehmonxonaga joylaşiş",
    level: "A2",
    lines: [
      { speaker: "Administrator", text: "Xuş kelibsiz! Qanday yordam bera olaman?", ru: "Добро пожаловать! Чем могу помочь?" },
      { speaker: "You", text: "Menda uç keçaga Karim nomiga bron bor.", ru: "У меня бронь на три ночи на имя Карим." }
    ],
    prompt: "Скажите: «У меня бронь на три ночи на имя Карим.»",
    answer: "Menda uç keçaga Karim nomiga bron bor."
  },

  /* ========================================================
     УРОВЕНЬ B1: ЗДОРОВЬЕ, РАБОТА И РЕШЕНИЕ ПРОБЛЕМ
  ======================================================== */
  {
    id: "en-b1-1",
    lang: "en",
    title: "Визит к врачу",
    level: "B1",
    lines: [
      { speaker: "Doctor", text: "Good afternoon. How long have you had these symptoms?", ru: "Добрый день. Как давно у вас эти симптомы?" },
      { speaker: "You", text: "I have had a severe headache and fever since yesterday.", ru: "Со вчерашнего дня у меня сильная головная боль и температура." }
    ],
    prompt: "Скажите: «Со вчерашнего дня у меня сильная головная боль и температура.»",
    answer: "I have had a severe headache and fever since yesterday."
  },
  {
    id: "uz-b1-1",
    lang: "uz",
    title: "Şifokor qabulida",
    level: "B1",
    lines: [
      { speaker: "Şifokor", text: "Xayrli kun. Bu belgilar qaçondan beri bezovta qilyapti?", ru: "Добрый день. Как давно вас беспокоят эти симптомы?" },
      { speaker: "You", text: "Keçadan beri boşim qattiq oğriyapti va isitmam bor.", ru: "Со вчерашнего дня у меня сильно болит голова и температура." }
    ],
    prompt: "Скажите: «Со вчерашнего дня у меня сильно болит голова и температура.»",
    answer: "Keçadan beri boşim qattiq oğriyapti va isitmam bor."
  },

  {
    id: "en-b1-2",
    lang: "en",
    title: "Рабочий созвон",
    level: "B1",
    lines: [
      { speaker: "Colleague", text: "Can we review the quarterly project status tomorrow?", ru: "Можем ли мы завтра обсудить статус квартального проекта?" },
      { speaker: "You", text: "Tomorrow morning works for me. Let us meet at ten.", ru: "Завтра утром мне подходит. Давайте встретимся в десять." }
    ],
    prompt: "Скажите: «Завтра утром мне подходит. Давайте встретимся в десять.»",
    answer: "Tomorrow morning works for me. Let us meet at ten."
  },
  {
    id: "uz-b1-2",
    lang: "uz",
    title: "İşdagi uçraşuv",
    level: "B1",
    lines: [
      { speaker: "Hamkasb", text: "Ertaga choraklik loyiha holatini muhokama qila olamizmi?", ru: "Можем ли мы завтра обсудить статус квартального проекта?" },
      { speaker: "You", text: "Ertaga ertalab menga töğri keladi. Soat önda körışaylik.", ru: "Завтра утром мне подходит. Давайте встретимся в десять часов." }
    ],
    prompt: "Скажите: «Завтра утром мне подходит. Давайте встретимся в десять часов.»",
    answer: "Ertaga ertalab menga töğri keladi. Soat önda körışaylik."
  },

  /* ========================================================
     УРОВЕНЬ B2: ДЕЛОВОЕ ОБЩЕНИЕ, СПОРЫ И ВОЗВРАТЫ
  ======================================================== */
  {
    id: "en-b2-1",
    lang: "en",
    title: "Претензия и возврат средств",
    level: "B2",
    lines: [
      { speaker: "Manager", text: "What seems to be the problem with this device?", ru: "В чем проблема с этим устройством?" },
      { speaker: "You", text: "I would like to request a full refund due to a technical defect.", ru: "Я хотел бы запросить полный возврат средств из-за технического дефекта." }
    ],
    prompt: "Скажите: «Я хотел бы запросить полный возврат средств из-за технического дефекта.»",
    answer: "I would like to request a full refund due to a technical defect."
  },
  {
    id: "uz-b2-1",
    lang: "uz",
    title: "E’tiroz va pulni qaytariş",
    level: "B2",
    lines: [
      { speaker: "Menejer", text: "Bu qurilmada qanday muammo yuz berdi?", ru: "В чем проблема с этим устройством?" },
      { speaker: "You", text: "Texnik nosozlik sababli pulimni töliq qaytarişingizni sörayman.", ru: "Я прошу полностью вернуть мои деньги из-за технической неисправности." }
    ],
    prompt: "Скажите: «Я прошу полностью вернуть мои деньги из-за технической неисправности.»",
    answer: "Texnik nosozlik sababli pulimni töliq qaytarişingizni sörayman."
  },

  {
    id: "en-b2-2",
    lang: "en",
    title: "Собеседование на работу",
    level: "B2",
    lines: [
      { speaker: "Interviewer", text: "Why do you consider yourself qualified for this senior position?", ru: "Почему вы считаете себя подходящим кандидатом на эту руководящую должность?" },
      { speaker: "You", text: "I have over six years of relevant experience leading development teams.", ru: "У меня более шести лет релевантного опыта руководства командами разработки." }
    ],
    prompt: "Скажите: «У меня более шести лет релевантного опыта руководства командами разработки.»",
    answer: "I have over six years of relevant experience leading development teams."
  },
  {
    id: "uz-b2-2",
    lang: "uz",
    title: "İşga qabul suhbati",
    level: "B2",
    lines: [
      { speaker: "İş beruvçi", text: "Nega aynan siz bu lavozimga mosman deb öylaysiz?", ru: "Почему вы считаете, что именно вы подходите на эту должность?" },
      { speaker: "You", text: "Menda jamoani boşqariş böyiça olti yildan ortiq tajriba bor.", ru: "У меня более шести лет опыта управления командой." }
    ],
    prompt: "Скажите: «У меня более шести лет опыта управления командой.»",
    answer: "Menda jamoani boşqariş böyiça olti yildan ortiq tajriba bor."
  },

  /* ========================================================
     УРОВЕНЬ C1: ДЕЛОВЫЕ ПЕРЕГОВОРЫ И ЮРИСПРУДЕНЦИЯ
  ======================================================== */
  {
    id: "en-c1-1",
    lang: "en",
    title: "Переговоры по контракту",
    level: "C1",
    lines: [
      { speaker: "Legal Counsel", text: "Clause 7 imposes strict penalties in the event of any project delay.", ru: "Пункт 7 налагает строгие штрафы в случае любой задержки проекта." },
      { speaker: "You", text: "We are willing to proceed, provided that the liability clause is amended.", ru: "Мы готовы продолжить при условии, что пункт об ответственности будет изменен." }
    ],
    prompt: "Скажите: «Мы готовы продолжить при условии, что пункт об ответственности будет изменен.»",
    answer: "We are willing to proceed, provided that the liability clause is amended."
  },
  {
    id: "uz-c1-1",
    lang: "uz",
    title: "Şartnoma muzokaralari",
    level: "C1",
    lines: [
      { speaker: "Yurist", text: "Yettinçi moddada loyiha keçiksa qat’iy jarimalar nazarda tutilgan.", ru: "В статье 7 предусмотрены строгие штрафы в случае задержки проекта." },
      { speaker: "You", text: "Javobgarlik moddasiga tuzatiş kiritilsa, biz davom ettiirşga tayyormiz.", ru: "Мы готовы продолжить, если в статью об ответственности будут внесены поправки." }
    ],
    prompt: "Скажите: «Мы готовы продолжить, если в статью об ответственности будут внесены поправки.»",
    answer: "Javobgarlik moddasiga tuzatiş kiritilsa, biz davom ettiirşga tayyormiz."
  },

  {
    id: "en-c1-2",
    lang: "en",
    title: "Академическая дискуссия",
    level: "C1",
    lines: [
      { speaker: "Professor", text: "Some scholars argue that these statistical outcomes are entirely coincidental.", ru: "Некоторые ученые утверждают, что эти статистические результаты совершенно случайны." },
      { speaker: "You", text: "I see your point, but empirical evidence strongly contradicts that hypothesis.", ru: "Я понимаю вашу точку зрения, однако эмпирические данные убедительно опровергают эту гипотезу." }
    ],
    prompt: "Скажите: «Я понимаю вашу точку зрения, однако эмпирические данные убедительно опровергают эту гипотезу.»",
    answer: "I see your point, but empirical evidence strongly contradicts that hypothesis."
  },
  {
    id: "uz-c1-2",
    lang: "uz",
    title: "İlmiy bahs-munozara",
    level: "C1",
    lines: [
      { speaker: "Professor", text: "Ayrim olimlar bu statistik natijalarni tasodif deb hisoblamoqda.", ru: "Некоторые ученые считают эти статистические результаты случайностью." },
      { speaker: "You", text: "Fikringizni tuşunaman, ammo empirik dalillar bu farazni rad etadi.", ru: "Я понимаю вашу мысль, но эмпирические данные опровергают это предположение." }
    ],
    prompt: "Скажите: «Я понимаю вашу мысль, но эмпирические данные опровергают это предположение.»",
    answer: "Fikringizni tuşunaman, ammo empirik dalillar bu farazni rad etadi."
  },

  /* ========================================================
     УРОВЕНЬ C2: ДИПЛОМАТИЯ, НОСИТЕЛЬ ЯЗЫКА (MASTERY)
  ======================================================== */
  {
    id: "en-c2-1",
    lang: "en",
    title: "Дипломатический протокол",
    level: "C2",
    lines: [
      { speaker: "Ambassador", text: "Does your delegation unconditionally endorse the proposed multilateral accord?", ru: "Безоговорочно ли ваша делегация одобряет предложенное многостороннее соглашение?" },
      { speaker: "You", text: "I would be somewhat reluctant to endorse such a definitive commitment at this juncture.", ru: "На данном этапе я бы несколько воздержался от столь безоговорочных обязательств." }
    ],
    prompt: "Скажите: «На данном этапе я бы несколько воздержался от столь безоговорочных обязательств.»",
    answer: "I would be somewhat reluctant to endorse such a definitive commitment at this juncture."
  },
  {
    id: "uz-c2-1",
    lang: "uz",
    title: "Diplomatik muzokara",
    level: "C2",
    lines: [
      { speaker: "Elçi", text: "Sizning delegatsiyangiz taklif qilingan bitimni sözsiz ma’qullaydimi?", ru: "Одобряет ли ваша делегация предложенное соглашение безоговорочно?" },
      { speaker: "You", text: "Ayni damda bunday qat’iy majburiyatni qabul qilişga biroz ikkilangan bölar edim.", ru: "В данный момент я бы несколько колебался принимать столь категоричные обязательства." }
    ],
    prompt: "Скажите: «В данный момент я бы несколько колебался принимать столь категоричные обязательства.»",
    answer: "Ayni damda bunday qat’iy majburiyatni qabul qilişga biroz ikkilangan bölar edim."
  },

  {
    id: "en-c2-2",
    lang: "en",
    title: "Антикризисный менеджмент",
    level: "C2",
    lines: [
      { speaker: "Stakeholder", text: "Given the market volatility, how do you intend to navigate these headwinds?", ru: "Учитывая волатильность рынка, как вы намерены преодолевать эти неблагоприятные факторы?" },
      { speaker: "You", text: "Notwithstanding these hurdles, our overarching strategic objectives remain completely inviolable.", ru: "Несмотря на эти препятствия, наши ключевые стратегические цели остаются абсолютно незыблемыми." }
    ],
    prompt: "Скажите: «Несмотря на эти препятствия, наши ключевые стратегические цели остаются абсолютно незыблемыми.»",
    answer: "Notwithstanding these hurdles, our overarching strategic objectives remain completely inviolable."
  },
  {
    id: "uz-c2-2",
    lang: "uz",
    title: "Inqirozli vaziyat boshqaruvi",
    level: "C2",
    lines: [
      { speaker: "Aksiyador", text: "Bozordagi beqarorlik sharoitida qiyin vaziyatdan qanday çiqmoqçisiz?", ru: "В условиях рыночной нестабильности как вы намерены выходить из этой сложной ситуации?" },
      { speaker: "You", text: "Bunday tösiqlarga qaramasdan, bizning bosh strategik maqsadlarimiz mutlaqo özgarmasdir.", ru: "Несмотря на подобные преграды, наши главные стратегические цели абсолютно неизменны." }
    ],
    prompt: "Скажите: «Несмотря на подобные преграды, наши главные стратегические цели абсолютно неизменны.»",
    answer: "Bunday tösiqlarga qaramasdan, bizning bosh strategik maqsadlarimiz mutlaqo özgarmasdir."
  }
];
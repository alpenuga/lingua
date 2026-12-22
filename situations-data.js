// situations-data.js — Диалоги и ситуации Lingua Master (A1–C2)
// Полная академическая программа: ровно 24 ситуации (по 4 на каждый уровень)
// Стандарт узбекской латиницы 2026 года (ö, ğ, ş, ç) + EN + RU
window.SITUATIONS_DATA = [
  // ==========================================
  // УРОВЕНЬ A1 (ELEMENTARY) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-a1-1",
    level: "A1",
    title: {
      ru: "Знакомство и имя",
      uz: "Tanişuv va ism",
      en: "Introductions and Names"
    },
    dialog: [
      {
        speaker: "Alex",
        en: "Hello! My name is Alex. What is your name?",
        uz: "Salom! Mening ismim Aleks. Sizning ismingiz nima?",
        ru: "Привет! Меня зовут Алекс. Как тебя зовут?"
      },
      {
        speaker: "You",
        en: "Nice to meet you. My name is Anna.",
        uz: "Tanişganimdan xursandman. Mening ismim Anna.",
        ru: "Приятно познакомиться. Меня зовут Анна."
      },
      {
        speaker: "Alex",
        en: "Where are you from, Anna?",
        uz: "Anna, siz qayerdansiz?",
        ru: "Откуда ты, Анна?"
      },
      {
        speaker: "You",
        en: "I am from Tashkent. And you?",
        uz: "Men Toşkentdanman. Siz-çi?",
        ru: "Я из Ташкента. А вы?"
      },
      {
        speaker: "Alex",
        en: "I am from London. Welcome!",
        uz: "Men Londondanman. Xuş kelibsiz!",
        ru: "Я из Лондона. Добро пожаловать!"
      }
    ]
  },
  {
    id: "en-a1-2",
    level: "A1",
    title: {
      ru: "Заказ в кофейне",
      uz: "Qahvaxonada buyurtma beriş",
      en: "Ordering at a Cafe"
    },
    dialog: [
      {
        speaker: "Barista",
        en: "Good morning! What can I get for you?",
        uz: "Xayrli tong! Sizga nima bera olaman?",
        ru: "Доброе утро! Что я могу для вас приготовить?"
      },
      {
        speaker: "You",
        en: "I would like a cappuccino and a croissant, please.",
        uz: "Iltimos, bitta kapuçino va kruassan bersangiz.",
        ru: "Я бы хотел капучино и круассан, пожалуйста."
      },
      {
        speaker: "Barista",
        en: "Sure. To have here or to take away?",
        uz: "Albatta. Şu yerda içasizmi yoki olib ketasizmi?",
        ru: "Конечно. Здесь или с собой?"
      },
      {
        speaker: "You",
        en: "To take away, please. How much is it?",
        uz: "Olib ketaman, iltimos. Narxi qança böladi?",
        ru: "С собой, пожалуйста. Сколько это стоит?"
      },
      {
        speaker: "Barista",
        en: "That is four dollars, please.",
        uz: "Jami tört dollar böladi.",
        ru: "С вас четыре доллара, пожалуйста."
      }
    ]
  },
  {
    id: "en-a1-3",
    level: "A1",
    title: {
      ru: "Покупки в супермаркете",
      uz: "Supermarketda xarid qiliş",
      en: "Grocery Shopping"
    },
    dialog: [
      {
        speaker: "You",
        en: "Excuse me, where can I find fresh milk and eggs?",
        uz: "Keçirasiz, yangi sut va tuxumlarni qayerdan topsam böladi?",
        ru: "Извините, где я могу найти свежее молоко и яйца?"
      },
      {
        speaker: "Clerk",
        en: "Dairy products are in aisle three, right next to the bakery.",
        uz: "Sut mahsulotlari uçinçi qatorda, non bölimining yonida joylaşgan.",
        ru: "Молочные продукты в третьем ряду, прямо рядом с выпечкой."
      },
      {
        speaker: "You",
        en: "Thank you. Do you accept credit card payments?",
        uz: "Rahmat. Bank kartasi orqali tölov qabul qilasizmi?",
        ru: "Спасибо. Вы принимаете оплату банковской картой?"
      },
      {
        speaker: "Clerk",
        en: "Yes, both card and cash are accepted at all cash registers.",
        uz: "Ha, barcha kassalarda naqd pul ham, karta ham qabul qilinadi.",
        ru: "Да, и карты, и наличные принимаются на всех кассах."
      }
    ]
  },
  {
    id: "en-a1-4",
    level: "A1",
    title: {
      ru: "Вызов и поездка на такси",
      uz: "Taksi chaqiriş va manzilga yetiş",
      en: "Taking a Taxi"
    },
    dialog: [
      {
        speaker: "Driver",
        en: "Hello! Where are we heading today?",
        uz: "Assalomu alaykum! Bugun qayerga boramiz?",
        ru: "Здравствуйте! Куда мы направляемся сегодня?"
      },
      {
        speaker: "You",
        en: "To the central railway station, please. I have a train in forty minutes.",
        uz: "Markaziy temir yöl vokzaliga, iltimos. Qirq daqiqadan söng poyezdim jönaydi.",
        ru: "На центральный вокзал, пожалуйста. У меня поезд через сорок минут."
      },
      {
        speaker: "Driver",
        en: "Do not worry, the traffic is light. We will be there in twenty minutes.",
        uz: "Xavotir olmang, yöllar oçiq. Yigirma daqiqada yetib boramiz.",
        ru: "Не волнуйтесь, пробок нет. Доедем за двадцать минут."
      },
      {
        speaker: "You",
        en: "Great. Can you please open the trunk for my luggage?",
        uz: "Ajoyib. Yuklarim uçun yukxonani oçib yubora olasizmi?",
        ru: "Отлично. Не могли бы вы открыть багажник для моих вещей?"
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ A2 (PRE-INTERMEDIATE) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-a2-1",
    level: "A2",
    title: {
      ru: "Ориентация в городе",
      uz: "Şaharda yönalişni topiş",
      en: "Asking for Directions"
    },
    dialog: [
      {
        speaker: "You",
        en: "Excuse me, could you tell me how to get to the museum?",
        uz: "Keçirasiz, muzeyga qanday borişni ayta olmaysizmi?",
        ru: "Извините, не подскажете, как добраться до музея?"
      },
      {
        speaker: "Passerby",
        en: "Go straight ahead for two blocks, then turn left.",
        uz: "Ikki kvartal töğriga boring, söngra çapga buriling.",
        ru: "Идите прямо два квартала, затем поверните налево."
      },
      {
        speaker: "You",
        en: "Is it far from here? Can I walk there?",
        uz: "Bu yerdan uzoqdami? Piyoda borsa böladimi?",
        ru: "Это далеко отсюда? Можно дойти пешком?"
      },
      {
        speaker: "Passerby",
        en: "It takes only five minutes on foot.",
        uz: "Piyoda bor-yöği beş daqiqa vaqt ketadi.",
        ru: "Пешком всего пять минут ходьбы."
      }
    ]
  },
  {
    id: "en-a2-2",
    level: "A2",
    title: {
      ru: "Покупка билетов на вокзале",
      uz: "Temir yöl vokzalida chipta xarid qiliş",
      en: "At the Train Station"
    },
    dialog: [
      {
        speaker: "You",
        en: "Hello, I need a one-way ticket to Samarkand for tomorrow morning.",
        uz: "Assalomu alaykum, menga ertaga ertalab Samarqandga bir tomonlama chipta kerak.",
        ru: "Здравствуйте, мне нужен билет в один конец до Самарканда на завтрашнее утро."
      },
      {
        speaker: "Agent",
        en: "The express train departs at eight sharp. Would you prefer a window seat?",
        uz: "Tez yurar poyezd rosa soat sakkizda jönaydi. Deraza yonidagi örindiqni xohlaysizmi?",
        ru: "Скоростной поезд отправляется ровно в восемь. Предпочитаете место у окна?"
      },
      {
        speaker: "You",
        en: "Yes, a window seat please. Which platform does it leave from?",
        uz: "Ha, deraza yonidagi bölsin. Poyezd qaysi platformadan jönab ketadi?",
        ru: "Да, у окна, пожалуйста. С какой платформы он отправляется?"
      },
      {
        speaker: "Agent",
        en: "Platform two. Please make sure to arrive thirty minutes prior to departure.",
        uz: "Ikkinçi platforma. Jönaşdan kamida öttiz daqiqa oldin kelişingizni iltimos qilamiz.",
        ru: "Вторая платформа. Пожалуйста, прибудьте за тридцать минут до отправления."
      }
    ]
  },
  {
    id: "en-a2-3",
    level: "A2",
    title: {
      ru: "Аренда квартиры и коммунальные услуги",
      uz: "Ijaraga xonadon qidiriş va şaroitlar",
      en: "Renting an Apartment"
    },
    dialog: [
      {
        speaker: "Landlord",
        en: "Welcome to the apartment. As you can see, it was renovated recently.",
        uz: "Xonadonga xuş kelibsiz. Körganingizdek, yaqinda ta'mirdan çiqarilgan.",
        ru: "Добро пожаловать в квартиру. Как видите, недавно здесь был ремонт."
      },
      {
        speaker: "You",
        en: "It looks very bright and clean. Are utility bills included in the monthly rent?",
        uz: "Juda yoruğ va toza körinadi. Kommunal tölovlar oylik ijara narxiga kiritilganmi?",
        ru: "Выглядит очень светлой и чистой. Коммунальные услуги включены в арендную плату?"
      },
      {
        speaker: "Landlord",
        en: "Water and heating are covered, but electricity and internet are billed separately.",
        uz: "Suv va isitiş tizimi kiritilgan, ammo elektr va internet alohida hisoblanadi.",
        ru: "Вода и отопление включены, но электричество и интернет оплачиваются отдельно."
      },
      {
        speaker: "You",
        en: "Understood. Is there a security deposit required upon signing?",
        uz: "Tuşunarli. Şartnoma tuziş paytida kafolat puli (depozit) talab qilinadimi?",
        ru: "Понятно. Требуется ли внести залог при подписании договора?"
      }
    ]
  },
  {
    id: "en-a2-4",
    level: "A2",
    title: {
      ru: "Ужин в ресторане и счет",
      uz: "Restoranda keçki ovqat va hisob-kitob",
      en: "Dining at a Restaurant"
    },
    dialog: [
      {
        speaker: "Waiter",
        en: "Good evening. Are you ready to order, or would you like a few more minutes?",
        uz: "Xayrli oqşom. Buyurtma berişga tayyormisiz yoki yana bir oz vaqt kerakmi?",
        ru: "Добрый вечер. Вы готовы сделать заказ или вам нужно еще несколько минут?"
      },
      {
        speaker: "You",
        en: "We are ready. We would like traditional pilaf, grilled vegetables, and green tea.",
        uz: "Biz tayyormiz. Bizga milliy palov, dimlangan sabzavotlar va kök çoy keltirsangiz.",
        ru: "Мы готовы. Мы бы хотели традиционный плов, овощи на гриле и зеленый чай."
      },
      {
        speaker: "Waiter",
        en: "Excellent choice. Our chef prepares the finest pilaf in the city.",
        uz: "Ajoyib tanlov. Bizning oshpazimiz şahardagi eng mazali palovni tayyorlaydi.",
        ru: "Отличный выбор. Наш шеф готовит лучший плов в городе."
      },
      {
        speaker: "You",
        en: "Could we also have the bill, please? We would like to pay by card.",
        uz: "Iltimos, hisobni ham keltirib bersangiz. Karta orqali tölamoqçi edik.",
        ru: "Не могли бы вы также принести счет? Мы хотели бы оплатить картой."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ B1 (INTERMEDIATE) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-b1-1",
    level: "B1",
    title: {
      ru: "Бронирование отеля",
      uz: "Mehmonxonani band qiliş",
      en: "Booking a Hotel Room"
    },
    dialog: [
      {
        speaker: "Receptionist",
        en: "Grand Hotel, how may I assist you today?",
        uz: "Grand Hotel, sizga qanday yordam bera olaman?",
        ru: "Гранд Отель, чем могу вам помочь?"
      },
      {
        speaker: "You",
        en: "Hello, I would like to reserve a double room for three nights.",
        uz: "Salom, uç keçaga ikki kişilik xona band qilmoqçi edim.",
        ru: "Здравствуйте, я бы хотел забронировать двухместный номер на три ночи."
      },
      {
        speaker: "Receptionist",
        en: "Certainly. Does that include breakfast in your preference?",
        uz: "Albatta. Nonuşta qöşilişini xohlaysizmi?",
        ru: "Конечно. Желаете включить завтрак в стоимость?"
      },
      {
        speaker: "You",
        en: "Yes, please. Does the room have high-speed Wi-Fi?",
        uz: "Ha, iltimos. Xonada yuqori tezlikdagi Wi-Fi bormi?",
        ru: "Да, пожалуйста. В номере есть высокоскоростной Wi-Fi?"
      }
    ]
  },
  {
    id: "en-b1-2",
    level: "B1",
    title: {
      ru: "Визит к врачу и симптомы",
      uz: "Şifokor qabuli va alomatlar",
      en: "Visiting a Doctor"
    },
    dialog: [
      {
        speaker: "Doctor",
        en: "Good afternoon. What seems to be troubling you today?",
        uz: "Xayrli kun. Bugun sizni nima bezovta qilyapti?",
        ru: "Добрый день. На что вы жалуетесь?"
      },
      {
        speaker: "You",
        en: "I have had a sore throat, dizziness, and a mild fever since yesterday.",
        uz: "Keçadan beri tomoğim oğriyapti, başim aylanib, biroz haroratim kötarilmoqda.",
        ru: "Со вчерашнего дня у меня болит горло, кружится голова и небольшая температура."
      },
      {
        speaker: "Doctor",
        en: "Let me check your temperature and lungs. Please take a deep breath.",
        uz: "Haroratingiz va öpkaningizni tekşirib köray. Iltimos, çuqur nafas oling.",
        ru: "Позвольте проверить температуру и легкие. Пожалуйста, дышите глубоко."
      },
      {
        speaker: "Doctor",
        en: "It is a mild seasonal infection. I will prescribe medication for five days.",
        uz: "Bu mavsumiy yengil infeksiya. Beş kunga dori-darmon yozib beraman.",
        ru: "Это легкая сезонная инфекция. Я выпишу лекарства на пять дней."
      }
    ]
  },
  {
    id: "en-b1-3",
    level: "B1",
    title: {
      ru: "Открытие банковского счета",
      uz: "Bankda hisob raqam oçiş",
      en: "Opening a Bank Account"
    },
    dialog: [
      {
        speaker: "Bank Clerk",
        en: "Good morning. How can I assist you with financial services today?",
        uz: "Xayrli tong. Bugun sizga qanday moliyaviy xizmatlar böyiça yordam bera olaman?",
        ru: "Доброе утро. Чем я могу помочь вам в нашем банке сегодня?"
      },
      {
        speaker: "You",
        en: "I would like to open a multi-currency debit account for international transfers.",
        uz: "Xalqaro pul ötkazmalari uçun köp valyutali debet hisob raqami oçmoqçi edim.",
        ru: "Я хотел бы открыть мультивалютный дебетовый счет для международных переводов."
      },
      {
        speaker: "Bank Clerk",
        en: "We will need your passport and temporary residence registration.",
        uz: "Bizga pasportingiz va vaqtinça yashash joyi böyiça röyxatdan ötganlik ma'lumotnomangiz kerak böladi.",
        ru: "Нам понадобятся ваш паспорт и регистрация по месту пребывания."
      },
      {
        speaker: "You",
        en: "Here are all my official papers. How long does card issuance take?",
        uz: "Mana barcha rasmiy hujjatlarim. Plastik karta qança vaqtda tayyor böladi?",
        ru: "Вот все мои документы. Сколько времени занимает выпуск карты?"
      }
    ]
  },
  {
    id: "en-b1-4",
    level: "B1",
    title: {
      ru: "Аэропорт: регистрация и багаж",
      uz: "Aeroportda röyxatdan ötiş va yuk muammosi",
      en: "Airport Check-In & Luggage"
    },
    dialog: [
      {
        speaker: "Agent",
        en: "Passport and boarding pass, please. Are you checking any baggage?",
        uz: "Pasport va qöniş talonini bersangiz. Yuk topshirasizmi?",
        ru: "Паспорт и посадочный талон, пожалуйста. Вы сдаете багаж?"
      },
      {
        speaker: "You",
        en: "Yes, I have one suitcase to check in and one small carry-on backpack.",
        uz: "Ha, bitta topshiriladigan chamadonim va bitta kichik qöl yukim bor.",
        ru: "Да, у меня один чемодан в багаж и один небольшой рюкзак ручной клади."
      },
      {
        speaker: "Agent",
        en: "Your suitcase weighs twenty-one kilograms, which is well within the allowance.",
        uz: "Chamadoningiz yigirma bir kilogramm çiqdi, bu belgilangan me'yor doirasidadir.",
        ru: "Ваш чемодан весит двадцать один килограмм, что вполне укладывается в норму."
      },
      {
        speaker: "You",
        en: "Thank you. Could you please assign me an aisle seat near the front?",
        uz: "Rahmat. Iltimos, menga samolyot old qismidagi yölaq yonidagi örindiqni bersangiz?",
        ru: "Спасибо. Не могли бы вы выделить мне место у прохода в передней части салона?"
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ B2 (UPPER-INTERMEDIATE) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-b2-1",
    level: "B2",
    title: {
      ru: "Собеседование на работу",
      uz: "Iş böyiça suhbat",
      en: "Job Interview"
    },
    dialog: [
      {
        speaker: "Interviewer",
        en: "Could you highlight your key professional achievements in your previous role?",
        uz: "Oldingi lavozimingizdagi asosiy kasbiy yutuqlaringizni ta'riflab bera olasizmi?",
        ru: "Не могли бы вы выделить свои ключевые профессиональные достижения на прошлой должности?"
      },
      {
        speaker: "You",
        en: "I successfully led an engineering team that increased system efficiency by forty percent.",
        uz: "Men tizim samaradorligini qirq foizga oşirgan muhandislar jamoasini muvaffaqiyatli boşqardim.",
        ru: "Я успешно руководил инженерной командой, которая увеличила эффективность системы на сорок процентов."
      },
      {
        speaker: "Interviewer",
        en: "Impressive. How do you handle tight deadlines under intense pressure?",
        uz: "Ajoyib. Jiddiy bosim ostida qisqa muddatlarni qanday boşqarasiz?",
        ru: "Впечатляет. Как вы справляетесь с жесткими дедлайнами в условиях сильного стресса?"
      },
      {
        speaker: "You",
        en: "I prioritize critical tasks and maintain transparent communication with stakeholders.",
        uz: "Men eng muhim vazifalarni birinçi örinda bajaraman va manfaatdor tomonlar bilan oçiq muloqot qilaman.",
        ru: "Я расставляю приоритеты по ключевым задачам и поддерживаю прозрачную коммуникацию со стейкхолдерами."
      }
    ]
  },
  {
    id: "en-b2-2",
    level: "B2",
    title: {
      ru: "IT: отчет об ошибке и релиз",
      uz: "IT: xatolik hisoboti va dastur yangilanişi",
      en: "Software Bug Reporting & Release"
    },
    dialog: [
      {
        speaker: "Product Manager",
        en: "Users are reporting intermittent latency issues with the authentication service.",
        uz: "Foydalanuvçilar tizimga kiriş xizmatida vaqti-vaqti bilan keçikişlar yuz berayotganini xabar qilmoqdalar.",
        ru: "Пользователи сообщают о периодических задержках в работе сервиса аутентификации."
      },
      {
        speaker: "You",
        en: "I investigated the server logs and identified a bottleneck in the database query.",
        uz: "Men server jurnallarini örganib çiqdim va ma'lumotlar bazasi sörovida sekinlaşiş nuqtasini aniqladim.",
        ru: "Я исследовал серверные логи и выявил узкое место в запросе к базе данных."
      },
      {
        speaker: "Product Manager",
        en: "Can we deploy a hotfix before the European market opens tomorrow?",
        uz: "Ertaga Yevropa bozori oçilgunça tezkor tuzatmani joylaştira olamizmi?",
        ru: "Сможем ли мы развернуть хотфикс до открытия европейского рынка завтра?"
      },
      {
        speaker: "You",
        en: "The patch is currently passing unit tests. We will deploy it within two hours.",
        uz: "Tuzatish hozirda testlardan ötmoqda. Uni ikki soat içi da tizimga chiqaramiz.",
        ru: "Патч сейчас проходит модульные тесты. Мы развернем его в течение двух часов."
      }
    ]
  },
  {
    id: "en-b2-3",
    level: "B2",
    title: {
      ru: "Деловые переговоры и контракт",
      uz: "Biznes muzokaralari va şartnoma şartlari",
      en: "Contract Negotiations"
    },
    dialog: [
      {
        speaker: "Partner",
        en: "We propose a twelve-month exclusivity clause for distribution across the region.",
        uz: "Biz mintaqa böylab mahsulot tarqatiş uçun ön ikki oylik eksklyuzivlik şartini taklif qilamiz.",
        ru: "Мы предлагаем пункт об эксклюзивности дистрибуции в регионе сроком на двенадцать месяцев."
      },
      {
        speaker: "You",
        en: "We can agree to exclusivity provided that your firm guarantees minimum quarterly sales volumes.",
        uz: "Kompaniyangiz har chorakda eng kam savdo hajmini kafolatlasa, biz eksklyuzivlikka rozi bölamiz.",
        ru: "Мы можем согласиться на эксклюзивность при условии, что ваша фирма гарантирует минимальные квартальные объемы продаж."
      },
      {
        speaker: "Partner",
        en: "That is a reasonable compromise. What penalty clauses do you anticipate for non-compliance?",
        uz: "Bu asosli murosali taklif. Majburiyat bajarilmagan taqdirda qanday jarima choralari köriladi?",
        ru: "Это разумный компромисс. Какие штрафные санкции вы предусматриваете в случае невыполнения?"
      },
      {
        speaker: "You",
        en: "Failure to reach targets will result in the immediate forfeiture of exclusive rights.",
        uz: "Reja bajarilmasa, eksklyuziv huquqlar darhol bekor qilinadi.",
        ru: "Недостижение целевых показателей повлечет немедленную потерю эксклюзивных прав."
      }
    ]
  },
  {
    id: "en-b2-4",
    level: "B2",
    title: {
      ru: "Кризисный PR и пресс-релиз",
      uz: "Inqirozli PR va matbuot xabarnomasi",
      en: "Crisis PR & Media Briefing"
    },
    dialog: [
      {
        speaker: "PR Director",
        en: "A false rumor regarding product safety is circulating across social media platforms.",
        uz: "Ijtimoiy tarmoqlarda mahsulot xavfsizligi haqida asossiz miş-mişlar tarqalmoqda.",
        ru: "В социальных сетях циркулирует ложный слух о безопасности продукта."
      },
      {
        speaker: "You",
        en: "We must issue a transparent press statement accompanied by independent laboratory verification.",
        uz: "Biz mustaqil laboratoriya xulosasi ilova qilingan şaffof matbuot bayonotini çiqarişimiz lozim.",
        ru: "Мы должны выпустить открытое заявление для прессы с подтверждением независимой лаборатории."
      },
      {
        speaker: "PR Director",
        en: "Agreed. Prompt transparency is the only way to mitigate reputational damage.",
        uz: "Kelişdik. Tezkor şaffoflik obröga yetkaziladigan zararni kamaytirişning yagona yöli.",
        ru: "Согласен. Быстрая прозрачность — единственный способ минимизировать репутационный ущерб."
      },
      {
        speaker: "You",
        en: "I will draft the statement immediately and schedule a press briefing for tomorrow morning.",
        uz: "Men bayonot loyihasini darhol tayyorlayman va ertaga ertalabga matbuot brifingini rejalashtiraman.",
        ru: "Я немедленно подготовлю проект заявления и назначу пресс-брифинг на завтрашнее утро."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ C1 (ADVANCED) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-c1-1",
    level: "C1",
    title: {
      ru: "Академическая дискуссия: ИИ",
      uz: "Akademik munozara: Sun'iy intellekt",
      en: "Academic Debate: Artificial Intelligence"
    },
    dialog: [
      {
        speaker: "Professor",
        en: "To what extent will neural algorithms reshape autonomous decision-making?",
        uz: "Neyron algoritmlari mustaqil qaror qabul qiliş jarayonini qançalik darajada özgartiradi?",
        ru: "В какой степени нейросетевые алгоритмы трансформируют автономное принятие решений?"
      },
      {
        speaker: "You",
        en: "While operational efficiency is enhanced, ethical accountability must remain paramount.",
        uz: "Amaliy samaradorlik şubhasiz ortsa-da, axloqiy javobgarlik eng birinçi örinda qolişi şart.",
        ru: "Хотя операционная эффективность возрастает, этическая ответственность должна оставаться во главе угла."
      },
      {
        speaker: "Professor",
        en: "Does reliance on algorithmic governance pose a threat to individual agency?",
        uz: "Algoritmik boşqaruvga tayaniş insonning erkin irodasiga xavf tuğdiradimi?",
        ru: "Создает ли опора на алгоритмическое управление угрозу для свободы воли человека?"
      },
      {
        speaker: "You",
        en: "Undoubtedly, without rigorous regulatory oversight, cognitive biases become institutionalized.",
        uz: "Şubhasiz, qat'iy qonuniy nazoratsiz kognitiv yanglişişlar tizimli tus oladi.",
        ru: "Несомненно, без строгого регуляторного надзора когнитивные искажения институционализируются."
      }
    ]
  },
  {
    id: "en-c1-2",
    level: "C1",
    title: {
      ru: "Инвестиции и венчурный капитал",
      uz: "Investitsiyalar va vençur kapitali",
      en: "Venture Capital & Scalability"
    },
    dialog: [
      {
        speaker: "Investor",
        en: "What is your projected burn rate, and when do you foresee achieving operational break-even?",
        uz: "Mablağ sarflaş sur'atingiz qanday va operatsion xarajatlarni qoplashga qaçon erişasiz?",
        ru: "Какова прогнозируемая скорость расходования капитала и когда вы планируете выйти в безубыточность?"
      },
      {
        speaker: "You",
        en: "With our current runway of eighteen months, we expect profitability by the fourth quarter.",
        uz: "Ön sakkiz oylik zaxiramiz bilan törtinçi chorakka kelib sof foydaga çiqişni rejalashtirmoqdamiz.",
        ru: "Имея запас капитала на восемнадцать месяцев, мы рассчитываем на прибыльность к четвертому кварталу."
      },
      {
        speaker: "Investor",
        en: "How defensible is your intellectual property against emerging conglomerates?",
        uz: "Yangi yirik korporatsiyalar qarşisida intellektual mulkingiz qançalik himoyalangan?",
        ru: "Насколько ваша интеллектуальная собственность защищена от появляющихся конгломератов?"
      },
      {
        speaker: "You",
        en: "We have secured comprehensive utility patents across North America and Europe.",
        uz: "Biz Şimoliy Amerika va Yevropada keng qamrovli patent himoyasini rasmiylashtirdik.",
        ru: "Мы защитили свои разработки патентами на изобретение в Северной Америке и Европе."
      }
    ]
  },
  {
    id: "en-c1-3",
    level: "C1",
    title: {
      ru: "Антимонопольное регулирование и слияния",
      uz: "Monopoliyaga qarşi nazorat va kompaniyalar birlashuvi",
      en: "Antitrust Compliance & Mergers"
    },
    dialog: [
      {
        speaker: "Regulator",
        en: "The proposed horizontal merger raises significant competition concerns regarding market concentration.",
        uz: "Taklif etilayotgan korxonalar birlashuvi bozor monopoliyasi böyiça jiddiy xavotirlarni keltirib chiqarmoqda.",
        ru: "Предлагаемое горизонтальное слияние вызывает серьезные опасения регуляторов относительно концентрации рынка."
      },
      {
        speaker: "You",
        en: "Our empirical econometric analysis demonstrates that consumer welfare will increase via logistical synergies.",
        uz: "Ekonometrik tahlilimiz shuni körsatadiki, logistika samaradorligi hisobiga iste'molçilar manfaati ortadi.",
        ru: "Наш эмпирический эконометрический анализ показывает, что благосостояние потребителей вырастет благодаря синергии."
      },
      {
        speaker: "Regulator",
        en: "Will you agree to structural divestitures of regional data infrastructure to preserve competitive equilibrium?",
        uz: "Raqobat muvozanatini saqlash uçun hududiy ma'lumot markazlarini sotishga rozimisiz?",
        ru: "Согласитесь ли вы на структурное отчуждение региональной инфраструктуры данных для сохранения конкуренции?"
      },
      {
        speaker: "You",
        en: "We are prepared to negotiate behavioral remedies, including open access for third-party competitors.",
        uz: "Biz uçinçi tomon raqobatchilari uçun oçiq kirishni ta'minlash shartlarini muhokama qilishga tayyormiz.",
        ru: "Мы готовы согласовать поведенческие предписания, включая открытый доступ для сторонних конкурентов."
      }
    ]
  },
  {
    id: "en-c1-4",
    level: "C1",
    title: {
      ru: "Экологическая политика и декарбонизация",
      uz: "Iqlim siyosati va uglerod neytralligi",
      en: "Climate Policy & Decarbonisation"
    },
    dialog: [
      {
        speaker: "Policy Advisor",
        en: "Transitioning toward carbon neutrality requires substantial restructuring of industrial subsidies.",
        uz: "Uglerod neytralligiga ötiş sanoat subsidiyalarini tubdan qayta körishni talab qiladi.",
        ru: "Переход к углеродной нейтральности требует существенной реструктуризации промышленных субсидий."
      },
      {
        speaker: "You",
        en: "Moreover, a fiscal carbon tax mechanism must be instituted to disincentivize fossil fuel reliance.",
        uz: "Bundan taşqari, qazilma yoqilğiga boğliqlikni kamaytiriş uçun fiskal uglerod solig'i mexanizmi joriy etilişi şart.",
        ru: "Более того, необходимо ввести фискальный налог на выбросы углерода, чтобы снизить зависимость от ископаемого топлива."
      },
      {
        speaker: "Policy Advisor",
        en: "How can we safeguard low-income demographics from disproportionate energy tariff inflation?",
        uz: "Kam ta'minlangan aholi qatlamini energiya narxlarining keskin ösişidan qanday himoya qila olamiz?",
        ru: "Как мы можем защитить малоимущие слои населения от непропорционального роста тарифов на электроэнергию?"
      },
      {
        speaker: "You",
        en: "Revenue generated from emissions trading should be directly channeled into targeted social rebates.",
        uz: "Emissiya savdosidan olingan daromadlar töğridan-töğri maqsadli ijtimoiy yordamga yönaltirilişi lozim.",
        ru: "Доходы от торговли квотами на выбросы должны напрямую направляться на адресные социальные субсидии."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ C2 (MASTERY) — 4 ДИАЛОГА
  // ==========================================
  {
    id: "en-c2-1",
    level: "C2",
    title: {
      ru: "Дипломатический саммит и консенсус",
      uz: "Diplomatik sammit va xalqaro kelishuv",
      en: "Diplomatic Summit & Multilateral Accord"
    },
    dialog: [
      {
        speaker: "Ambassador",
        en: "Is your delegation prepared to ratify the protocol without supplementary caveats?",
        uz: "Sizning delegatsiyangiz bayonnomani qöşimça şartsiz ratifikatsiya qilişga tayyormi?",
        ru: "Готова ли ваша делегация ратифицировать протокол без дополнительных оговорок?"
      },
      {
        speaker: "You",
        en: "We stand resolute in our commitment, provided territorial sovereignty remains inviolable.",
        uz: "Hududiy daxlsizlik ta'minlansa, biz öz majburiyatimizga qat'iy sodiq qolamiz.",
        ru: "Мы твердо привержены обязательствам при условии, что территориальный суверенитет останется незыблемым."
      },
      {
        speaker: "Ambassador",
        en: "Then let us draft the communique to codify this hard-won multilateral consensus.",
        uz: "U holda ushbu qiyinchilik bilan erishilgan köptomonlama kelishuvni rasmiylashtiriş uçun bayonot tayyorlaylik.",
        ru: "В таком случае давайте составим коммюнике, чтобы закрепить этот нелегко достигнутый консенсус."
      }
    ]
  },
  {
    id: "en-c2-2",
    level: "C2",
    title: {
      ru: "Биоэтика и научное рецензирование",
      uz: "Bioetika va ilmiy xolis taqriz",
      en: "Bioethics & Empirical Peer Review"
    },
    dialog: [
      {
        speaker: "Reviewer",
        en: "The empirical rigor of your methodology is commendable, yet the bioethical ramifications require scrutiny.",
        uz: "Metodologiyangizning empirik aniqligi tahsinga loyiq, ammo bioetik oqibatlari sinçikov tahlilni talab qiladi.",
        ru: "Эмпирическая строгость вашей методологии похвальна, однако биоэтические последствия требуют тщательного анализа."
      },
      {
        speaker: "You",
        en: "We have preemptively instituted longitudinal safeguards to mitigate any plausible genetic drift.",
        uz: "Biz ehtimoliy genetik siljişlarning oldini oliş uçun uzoq muddatli himoya choralarini oldindan joriy qildik.",
        ru: "Мы превентивно внедрили долгосрочные протоколы защиты для минимизации любых возможных генетических рисков."
      },
      {
        speaker: "Reviewer",
        en: "Should the clinical trials validate these parameters, this paper will redefine the paradigm.",
        uz: "Klinik sinovlar bu körsatkiçlarni tasdiqlasa, ushbu ilmiy iş sohadagi qarashlarni butunlay yangilaydi.",
        ru: "Если клинические испытания подтвердят эти параметры, эта публикация переопределит научную парадигму."
      }
    ]
  },
  {
    id: "en-c2-3",
    level: "C2",
    title: {
      ru: "Конституционное право и Верховный Суд",
      uz: "Konstitutsiyaviy huquq va Oliy Sud muhokamasi",
      en: "Constitutional Jurisprudence & Amicus Curiae"
    },
    dialog: [
      {
        speaker: "Chief Justice",
        en: "Does the petitioner contend that executive discretion supersedes explicit statutory mandates?",
        uz: "Da'vogar ijro hokimiyatining vakolatlari qonun bilan belgilangan qat'iy me'yorlardan ustun deb hisoblaydimi?",
        ru: "Утверждает ли истец, что дискреционные полномочия исполнительной власти превалируют над прямыми нормами закона?"
      },
      {
        speaker: "You",
        en: "On the contrary, Your Honor, we posit that separation of powers precludes arbitrary administrative overreach.",
        uz: "Aksinça, Muhtaram Sudya, biz hokimiyatlar bölinishi tamoyili ma'muriy özboshimchalikka yöl qöymasligini ta'kidlaymiz.",
        ru: "Напротив, Ваша Честь, мы утверждаем, что разделение властей исключает произвольное превышение административных полномочий."
      },
      {
        speaker: "Chief Justice",
        en: "How do you reconcile this stance with longstanding jurisprudential precedent regarding emergency decrees?",
        uz: "Ushbu yondashuvni favqulodda farmonlar böyicha uzoq yillik sud amaliyoti bilan qanday muvofiqlashtirasiz?",
        ru: "Как вы сопоставляете эту позицию с многолетними судебными прецедентами в отношении чрезвычайных указов?"
      },
      {
        speaker: "You",
        en: "Emergency prerogatives are strictly contextual and cannot abrogate fundamental constitutional immunities.",
        uz: "Favqulodda vakolatlar vaqtinchalik xarakterga ega bölib, asosiy konstitutsiyaviy kafolatlarni bekor qila olmaydi.",
        ru: "Чрезвычайные прерогативы строго контекстуальны и не могут отменять фундаментальные конституционные гарантии."
      }
    ]
  },
  {
    id: "en-c2-4",
    level: "C2",
    title: {
      ru: "Эпистемология и природа познания",
      uz: "Gnoseologiya va ong falsafasi",
      en: "Epistemology & Cognitive Philosophy"
    },
    dialog: [
      {
        speaker: "Philosopher",
        en: "Can synthetic neural architectures ever transcend functional simulation to manifest genuine qualia?",
        uz: "Sun'iy neyron arxitekturalari şunçaki funksional simulyatsiyadan ötib, haqiqiy subyektiv hissiyotni namoyon qila oladimi?",
        ru: "Способны ли искусственные нейросети когда-либо преодолеть уровень функциональной симуляции и обрести подлинные квалиа?"
      },
      {
        speaker: "You",
        en: "Subjective phenomenology arguably requires embodiment; computation alone cannot bridge the explanatory gap.",
        uz: "Subyektiv ong jismoniy vujudlikni talab qiladi; faqat hisoblaş jarayoni bu tuşuntiriş jarligini bartaraf eta olmaydi.",
        ru: "Субъективная феноменология, вероятно, требует телесности; одних лишь вычислений недостаточно для преодоления объяснительного разрыва."
      },
      {
        speaker: "Philosopher",
        en: "Yet emergent properties within complex networks often defy reductive physicalist paradigms.",
        uz: "Biroq murakkab tarmoqlarda paydo böluvçi xususiyatlar reduksionistik fizik qarashlarga mos kelmaydi.",
        ru: "И все же эмерджентные свойства сложных сетей нередко бросают вызов редукционистским физикалистским парадигмам."
      },
      {
        speaker: "You",
        en: "Until intentionality is decoupled from mere syntactic manipulation, consciousness remains profoundly enigmatic.",
        uz: "Ongli maqsadlilik sintaktik manipulyatsiyadan ajratilmagunça, inson ongi sirli jumboq bölib qolaveradi.",
        ru: "Пока интенциональность не отделена от простых синтаксических манипуляций, природа сознания остается глубочайшей загадкой."
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = window.SITUATIONS_DATA;
}
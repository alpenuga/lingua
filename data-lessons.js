// data-lessons.js — Академический грамматический курс Lingua Master (A1–C2)
// Полная академическая программа: 24 урока (по 4 на каждый уровень)
// Стандарт узбекской латиницы 2026 года (ö, ğ, ş, ç)
window.LINGUA_LESSONS = [
  // ==========================================
  // УРОВЕНЬ A1 (ELEMENTARY)
  // ==========================================
  {
    id: "a1-to-be-present",
    level: "A1",
    title: {
      ru: "Глагол to be в настоящем времени",
      uz: "To be fe'lining hozirgi zamon shakllari",
      en: "The Verb 'to be' (Am / Is / Are)"
    },
    formula: "Subject + am/is/are + Complement",
    theory: {
      ru: "В английском языке глагол-связка обязателен в любом предложении, в отличие от русского и узбекского языков, где связка опускается.",
      uz: "Ingliz tilida 'to be' boğlovçi fe'li har bir gapda şart, rus va özbek tillarida esa tüşirib qoldiriladi."
    },
    trap: {
      ru: "Нельзя пропускать связку: 'He doctor' ❌ -> 'He is a doctor' ✅.",
      uz: "Boğlovçini tüşirib qoldiriş xato: 'He doctor' emas, 'He is a doctor' bölişi şart."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["She", "is", "a", "talented", "student."],
        correct: "She is a talented student.",
        ru: "Она талантливая студентка.",
        uz: "U iqtidorli talaba."
      },
      {
        type: "scramble",
        tokens: ["We", "are", "ready", "for", "the", "exam."],
        correct: "We are ready for the exam.",
        ru: "Мы готовы к экзамену.",
        uz: "Biz imtihonga tayyormiz."
      }
    ]
  },
  {
    id: "a1-present-simple-routines",
    level: "A1",
    title: {
      ru: "Present Simple: привычки и факты",
      uz: "Oddiy hozirgi zamon: doimiy harakatlar",
      en: "Present Simple for Habits and Facts"
    },
    formula: "Subject + V1 (-s/-es for he/she/it)",
    theory: {
      ru: "Используется для регулярных действий, законов природы и расписаний. В 3-м лице ед. ч. к глаголу добавляется окончание -s/-es.",
      uz: "Doimiy takrorlanadigan harakatlar va faktlar uçun qöllaniladi. Uçinçi şaxs birlikda fe'lga -s/-es qöşimçasi qöşiladi."
    },
    trap: {
      ru: "В вопросах и отрицаниях окончание -s уходит во вспомогательный глагол: 'Does he lives?' ❌ -> 'Does he live?' ✅.",
      uz: "Söroq va inkorda -s qöşimçasi tüşib qoladi: 'Does he works?' ❌ -> 'Does he work?' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["My", "brother", "works", "at", "a", "hospital."],
        correct: "My brother works at a hospital.",
        ru: "Мой брат работает в больнице.",
        uz: "Mening akam şifoxonada işlaydi."
      },
      {
        type: "scramble",
        tokens: ["Do", "you", "speak", "English", "fluently?"],
        correct: "Do you speak English fluently?",
        ru: "Вы свободно говорите по-английски?",
        uz: "Siz inglizçani ravon gapira olasizmi?"
      }
    ]
  },
  {
    id: "a1-articles-plurals",
    level: "A1",
    title: {
      ru: "Артикли A, An, The и множественное число",
      uz: "A, An, The artikllari va köplik shakli",
      en: "Articles (A/An/The) & Plural Nouns"
    },
    formula: "a/an + singular countable | the + specific noun | Noun + -s/-es",
    theory: {
      ru: "Артикль 'a/an' используется при первом упоминании исчисляемого предмета. 'The' указывает на конкретный, уже известный предмет.",
      uz: "'A/an' noaniq artikli sanaladigan birlik otlar oldidan, 'the' esa aniq ma'lum buyumlar oldidan qöllaniladi."
    },
    trap: {
      ru: "'An' ставится перед гласными ЗВУКАМИ, а не буквами: 'a university' (звук [j]), но 'an hour' (звук [aʊ]).",
      uz: "'An' artikli harfga emas, tovuşga qarab qöyiladi: 'a university' ✅, 'an hour' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["I", "bought", "an", "interesting", "book", "yesterday."],
        correct: "I bought an interesting book yesterday.",
        ru: "Я купил интересную книгу вчера.",
        uz: "Men keça qiziqarli kitob sotib oldim."
      },
      {
        type: "scramble",
        tokens: ["The", "sun", "rises", "in", "the", "east."],
        correct: "The sun rises in the east.",
        ru: "Солнце встает на востоке.",
        uz: "Quyosh şarqdan çiqadi."
      }
    ]
  },
  {
    id: "a1-can-prepositions",
    level: "A1",
    title: {
      ru: "Модальный глагол Can и предлоги In, At, On",
      uz: "Can modal fe'li va In, At, On predloglari",
      en: "Modal 'Can' & Basic Prepositions"
    },
    formula: "Subject + can/cannot + bare infinitive | in (city/month), on (day/street), at (time)",
    theory: {
      ru: "Глагол 'can' выражает физическую или умственную способность. После 'can' частица 'to' никогда не ставится.",
      uz: "'Can' jismoniy yoki aqliy imkoniyatni bildiradi. Undan keyin 'to' yuklamasi qöllanmaydi."
    },
    trap: {
      ru: "Нельзя говорить 'I can to swim' ❌ -> Правильно: 'I can swim' ✅.",
      uz: "'Can' dan söng 'to' qöyiş xato: 'I can to swim' ❌ -> 'I can swim' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["He", "can", "solve", "this", "complex", "task."],
        correct: "He can solve this complex task.",
        ru: "Он может решить эту сложную задачу.",
        uz: "U bu murakkab masalani yeça oladi."
      },
      {
        type: "scramble",
        tokens: ["The", "meeting", "starts", "at", "nine", "o'clock."],
        correct: "The meeting starts at nine o'clock.",
        ru: "Собрание начинается в девять часов.",
        uz: "Majlis soat töqqizda başlaydi."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ A2 (PRE-INTERMEDIATE)
  // ==========================================
  {
    id: "a2-past-simple-irregular",
    level: "A2",
    title: {
      ru: "Past Simple: неправильные глаголы",
      uz: "Past Simple: notöğri fe'llar",
      en: "Past Simple with Irregular Verbs"
    },
    formula: "Subject + V2 (Past Form) + Object",
    theory: {
      ru: "Для завершённых действий в прошлом используются особые формы V2 без окончания -ed. В вопросах и отрицаниях V2 заменяется на инфинитив с did.",
      uz: "Ötgan zamonda yakunlangan harakatlar uçun maxsus V2 shakllari qöllaniladi. Inkor va söroqda did bilan birga asosiy fe'l qaytadi."
    },
    trap: {
      ru: "Двойное прошедшее время — грубая ошибка: 'Did you went?' ❌ -> 'Did you go?' ✅.",
      uz: "Ikkita ötgan zamon qöllaş xato: 'Did you went?' ❌ -> 'Did you go?' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["They", "went", "to", "the", "conference", "yesterday."],
        correct: "They went to the conference yesterday.",
        ru: "Они пошли на конференцию вчера.",
        uz: "Ular keça konferensiyaga borişdi."
      },
      {
        type: "scramble",
        tokens: ["He", "did", "not", "find", "the", "necessary", "documents."],
        correct: "He did not find the necessary documents.",
        ru: "Он не нашёл нужные документы.",
        uz: "U zarur hujjatlarni topa olmadi."
      }
    ]
  },
  {
    id: "a2-comparatives-superlatives",
    level: "A2",
    title: {
      ru: "Степени сравнения прилагательных",
      uz: "Sifat darajalari (qiyosiy va orttirma)",
      en: "Comparatives and Superlatives"
    },
    formula: "Short: Adj-er than / the Adj-est | Long: more Adj than / the most Adj",
    theory: {
      ru: "Короткие прилагательные принимают суффиксы -er/-est, длинные сочетаются с more/most. Перед превосходной степенью обязателен артикль the.",
      uz: "Qisqa sifatlar -er/-est qöşimçalarini oladi, uzun sifatlar oldidan more/most qöllanadi. Orttirma darajada the artikli şart."
    },
    trap: {
      ru: "Двойное сравнение недопустимо: 'more better' ❌ -> 'better' ✅.",
      uz: "Ikkita qiyosiy shaklni birga qöllaş xato: 'more faster' ❌ -> 'faster' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["This", "laptop", "is", "much", "faster", "than", "mine."],
        correct: "This laptop is much faster than mine.",
        ru: "Этот ноутбук намного быстрее моего.",
        uz: "Bu noutbuk menikinikidan ança tezroq."
      },
      {
        type: "scramble",
        tokens: ["Tashkent", "is", "the", "largest", "city", "in", "the", "region."],
        correct: "Tashkent is the largest city in the region.",
        ru: "Ташкент — самый крупный город в регионе.",
        uz: "Toşkent mintaqadagi eng katta şahardir."
      }
    ]
  },
  {
    id: "a2-present-continuous-now",
    level: "A2",
    title: {
      ru: "Present Continuous: действие в момент речи",
      uz: "Hozirgi davomli zamon (ayni paytdagi harakat)",
      en: "Present Continuous for Immediate Actions"
    },
    formula: "Subject + am/is/are + V-ing",
    theory: {
      ru: "Выражает процесс, происходящий прямо сейчас, или временную ситуацию. Глаголы состояния (stative verbs: know, want, love) в Continuous не употребляются.",
      uz: "Ayni daqiqada sodir bölayotgan jarayonni bildiradi. Holat fe'llari (know, understand) davomli zamonda qöllanmaydi."
    },
    trap: {
      ru: "'I am knowing the answer' ❌ -> 'I know the answer' ✅ (know — глагол состояния).",
      uz: "'I am wanting' ❌ emas, 'I want' ✅ bölişi lozim."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["The", "engineers", "are", "testing", "the", "new", "software."],
        correct: "The engineers are testing the new software.",
        ru: "Инженеры тестируют новое программное обеспечение прямо сейчас.",
        uz: "Muhandislar ayni paytda yangi dasturni sinovdan ötkazmoqdalar."
      },
      {
        type: "scramble",
        tokens: ["Why", "are", "you", "working", "so", "late", "tonight?"],
        correct: "Why are you working so late tonight?",
        ru: "Почему ты работаешь так поздно сегодня вечером?",
        uz: "Nega bugun oqşom bu qadar keçgacha işlayapsiz?"
      }
    ]
  },
  {
    id: "a2-future-plans-going-to",
    level: "A2",
    title: {
      ru: "Будущее время: be going to против will",
      uz: "Kelasi zamon: be going to va will farqi",
      en: "Future Intentions: 'Going to' vs. 'Will'"
    },
    formula: "Plans: am/is/are + going to + V1 | Instant decisions: will + V1",
    theory: {
      ru: "'Be going to' используется для заранее спланированных намерений и очевидных прогнозов. 'Will' — для спонтанных решений в момент разговора.",
      uz: "Oldindan rejalashtirilgan ishlar uçun 'be going to', kutilmagan qarorlar uçun 'will' qöllaniladi."
    },
    trap: {
      ru: "Спонтанное решение требует will: 'The phone rings. I am going to answer' ❌ -> 'I will answer' ✅.",
      uz: "Kutilmagan qarorda 'will' qöllanadi: 'I will answer' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["We", "are", "going", "to", "launch", "a", "startup."],
        correct: "We are going to launch a startup.",
        ru: "Мы собираемся запустить стартап (запланировано).",
        uz: "Biz startapni yo'lga qöymoqçimiz."
      },
      {
        type: "scramble",
        tokens: ["It", "is", "too", "heavy,", "I", "will", "help", "you."],
        correct: "It is too heavy, I will help you.",
        ru: "Это слишком тяжело, я помогу тебе (спонтанное решение).",
        uz: "Bu juda o'ğir, men sizga yordam beraman."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ B1 (INTERMEDIATE)
  // ==========================================
  {
    id: "b1-present-perfect-vs-past",
    level: "B1",
    title: {
      ru: "Present Perfect против Past Simple",
      uz: "Present Perfect va Past Simple farqi",
      en: "Present Perfect vs. Past Simple"
    },
    formula: "Subject + have/has + V3 (Past Participle)",
    theory: {
      ru: "Present Perfect связывает прошлое действие с настоящим результатом. Past Simple указывает на завершенный факт в конкретное время в прошлом.",
      uz: "Present Perfect ötgan zamon harakatining hozirgi natijasini bildiradi. Past Simple esa aniq ötgan vaqtga ishora qiladi."
    },
    trap: {
      ru: "Не используйте Present Perfect с точным временем: 'I have seen him yesterday' ❌ -> 'I saw him yesterday' ✅.",
      uz: "Aniq vaqt körsatkiçlari (yesterday, ago) bilan Present Perfect qöllanmaydi."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["I", "have", "already", "completed", "the", "financial", "audit."],
        correct: "I have already completed the financial audit.",
        ru: "Я уже завершил финансовый аудит.",
        uz: "Men moliyaviy auditni allaqaçon yakunladim."
      },
      {
        type: "scramble",
        tokens: ["She", "has", "never", "visited", "Central", "Asia", "before."],
        correct: "She has never visited Central Asia before.",
        ru: "Она никогда ранее не посещала Центральную Азию.",
        uz: "U ilgari heç qaçon Markaziy Osiyoda bölmagan."
      }
    ]
  },
  {
    id: "b1-passive-voice-core",
    level: "B1",
    title: {
      ru: "Пассивный залог (Passive Voice)",
      uz: "Majhul nisbat shakllari",
      en: "Passive Voice Fundamentals"
    },
    formula: "Subject + be + V3 (Past Participle)",
    theory: {
      ru: "Переносит фокус внимания с лица, совершающего действие, на сам объект или результат действия.",
      uz: "Diqqat markazini harakat bajaruvçisidan obyektga yoki natijaga qaratadi."
    },
    trap: {
      ru: "Пропуск формы глагола to be: 'The road repaired' ❌ -> 'The road was repaired' ✅.",
      uz: "To be fe'lini tüşirib qoldiriş xato: 'The road was repaired' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["The", "new", "subway", "line", "was", "opened", "last", "month."],
        correct: "The new subway line was opened last month.",
        ru: "Новая линия метро была открыта в прошлом месяце.",
        uz: "Yangi metro yönalişi ötgan oyda oçildi."
      },
      {
        type: "scramble",
        tokens: ["All", "confidential", "files", "are", "protected", "by", "encryption."],
        correct: "All confidential files are protected by encryption.",
        ru: "Все конфиденциальные файлы защищены шифрованием.",
        uz: "Barcha maxfiy fayllar şifrlash orqali himoyalangan."
      }
    ]
  },
  {
    id: "b1-first-second-conditionals",
    level: "B1",
    title: {
      ru: "First и Second Conditionals (Реальное и Нереальное)",
      uz: "Birinçi va ikkinçi tur şart gaplari",
      en: "First vs. Second Conditionals"
    },
    formula: "1st: If + Present, will + V1 | 2nd: If + Past Simple, would + V1",
    theory: {
      ru: "1-й тип выражает реальное условие в будущем. 2-й тип выражает гипотетическую, маловероятную или воображаемую ситуацию в настоящем/будущем.",
      uz: "1-tur kelajakdagi real vaziyatni, 2-tur esa hozirgi yoki kelajakdagi xayoliy, ehtimoli kam holatni bildiradi."
    },
    trap: {
      ru: "Никогда не ставьте will/would в часть с If: 'If I will win' ❌ -> 'If I win' ✅.",
      uz: "If qismida heç qaçon will/would qöllanmaydi: 'If I win' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["If", "we", "sign", "the", "agreement,", "we", "will", "celebrate."],
        correct: "If we sign the agreement, we will celebrate.",
        ru: "Если мы подпишем соглашение, мы отпразднуем.",
        uz: "Agar bitimni imzolasaq, uni nishonlaymiz."
      },
      {
        type: "scramble",
        tokens: ["If", "I", "had", "more", "time,", "I", "would", "travel."],
        correct: "If I had more time, I would travel.",
        ru: "Если бы у меня было больше времени, я бы путешествовал (но времени нет).",
        uz: "Agar vaqtim köproq bölganida, sayohat qilgan bölar edim."
      }
    ]
  },
  {
    id: "b1-modal-deduction-advice",
    level: "B1",
    title: {
      ru: "Модальные глаголы предположения и совета",
      uz: "Ehtimol va maslahat modal fe'llari",
      en: "Modals of Deduction & Advice (Must / Might / Should)"
    },
    formula: "Must (95% уверенность) / Might (40% вероятность) / Should (рекомендация) + V1",
    theory: {
      ru: "'Must' выражает логическую уверенность ('должно быть'), 'might' — вероятность, а 'should' — совет.",
      uz: "'Must' qat'iy ishonchni, 'might' ehtimollikni, 'should' esa maslahatni ifodalaydi."
    },
    trap: {
      ru: "Для отрицательного предположения используется can't, а не mustn't: 'It can't be true' (не может быть правдой).",
      uz: "Inkor taxminda 'mustn't' emas, 'can't' qöllaniladi: 'It can't be true' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["He", "has", "worked", "all", "night,", "he", "must", "be", "exhausted."],
        correct: "He has worked all night, he must be exhausted.",
        ru: "Он работал всю ночь, он должно быть истощен.",
        uz: "U tun böyi işladi, u juda çarchagan bölsa kerak."
      },
      {
        type: "scramble",
        tokens: ["You", "should", "consult", "a", "lawyer", "before", "signing."],
        correct: "You should consult a lawyer before signing.",
        ru: "Вам следует проконсультироваться с юристом перед подписанием.",
        uz: "Imzolashdan oldin huquqshunos bilan maslahatlaşişingiz kerak."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ B2 (UPPER-INTERMEDIATE)
  // ==========================================
  {
    id: "b2-third-conditional",
    level: "B2",
    title: {
      ru: "Third Conditional: сожаление о прошлом",
      uz: "Uçinçi tur şart gaplari (ötgan zamon afsusi)",
      en: "Third Conditional (Unreal Past)"
    },
    formula: "If + Subject + had + V3, Subject + would have + V3",
    theory: {
      ru: "Служит для выражения сожаления или гипотетических сценариев о прошлом, которые уже невозможно изменить.",
      uz: "Ötgan zamonda yuz bermagan va endi özgartirib bölmaydigan voqealardan afsuslanişni bildiradi."
    },
    trap: {
      ru: "Никогда не ставьте 'would have' в придаточное с If: 'If I had known' ✅.",
      uz: "If qismida heç qaçon 'would have' qöllanmaydi: 'If I had known' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["If", "we", "had", "analyzed", "the", "risks,", "we", "would", "have", "prevented", "the", "crisis."],
        correct: "If we had analyzed the risks, we would have prevented the crisis.",
        ru: "Если бы мы проанализировали риски, мы бы предотвратили кризис.",
        uz: "Agar biz xavflarni tahlil qilganimizda, inqirozning oldini olgan bölar edik."
      },
      {
        type: "scramble",
        tokens: ["She", "would", "have", "accepted", "the", "offer", "if", "the", "salary", "had", "been", "higher."],
        correct: "She would have accepted the offer if the salary had been higher.",
        ru: "Она бы приняла предложение, если бы зарплата была выше.",
        uz: "Agar maos yuqoriroq bölganida, u taklifni qabul qilgan bölar edi."
      }
    ]
  },
  {
    id: "b2-mixed-conditionals",
    level: "B2",
    title: {
      ru: "Смешанные условные предложения",
      uz: "Aralaş turdagi şart gaplar",
      en: "Mixed Conditionals (Past Cause, Present Effect)"
    },
    formula: "If + had + V3 (Past action), Subject + would + V1 (Present result)",
    theory: {
      ru: "Объединяют нереальное действие в прошлом и его прямое последствие для настоящего момента времени.",
      uz: "Ötgan zamondagi gipotetik harakatning hozirgi paytga körsatgan ta'sirini ifodalaydi."
    },
    trap: {
      ru: "При наличии маркера настоящего времени (now, today) в главном предложении используется would V1, а не would have V3.",
      uz: "Hozirgi natija uçun 'would have' emas, 'would + fe'l' qöllaniladi."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["If", "I", "had", "learned", "coding", "earlier,", "I", "would", "earn", "more", "now."],
        correct: "If I had learned coding earlier, I would earn more now.",
        ru: "Если бы я выучил программирование раньше, я бы зарабатывал больше сейчас.",
        uz: "Agar dasturlaşni oldinroq örgangandim, hozir köproq daromad olar edim."
      }
    ]
  },
  {
    id: "b2-reported-speech-backshift",
    level: "B2",
    title: {
      ru: "Косвенная речь и сдвиг времен",
      uz: "Özgalar gapi va zamonlar moslaşuvi",
      en: "Reported Speech & Tense Backshift"
    },
    formula: "Direct Present -> Past | Direct Past -> Past Perfect | will -> would",
    theory: {
      ru: "Если вводящий глагол стоит в прошедшем времени (said, explained), времена в косвенной речи сдвигаются на шаг назад в прошлое.",
      uz: "Asosiy gap ötgan zamonda bölsa (said, told), ergash gapdagi fe'l zamoni bir bosqiç orqaga suriladi."
    },
    trap: {
      ru: "Глагол say не принимает прямое дополнение без предлога to: 'He said me' ❌ -> 'He told me' ✅ или 'He said to me' ✅.",
      uz: "'He said me' ❌ xato -> 'He told me' ✅ bölişi şart."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["The", "auditor", "stated", "that", "the", "revenue", "had", "declined."],
        correct: "The auditor stated that the revenue had declined.",
        ru: "Аудитор заявил, что выручка снизилась.",
        uz: "Auditor daromad kamayganligini ma'lum qildi."
      },
      {
        type: "scramble",
        tokens: ["She", "told", "us", "that", "the", "contract", "would", "be", "extended."],
        correct: "She told us that the contract would be extended.",
        ru: "Она сказала нам, что контракт будет продлен.",
        uz: "U şartnoma uzaytirilishini bizga aytdi."
      }
    ]
  },
  {
    id: "b2-gerund-vs-infinitive",
    level: "B2",
    title: {
      ru: "Герундий против Инфинитива со сменой смысла",
      uz: "Gerundiy va Infinitiv (ma'no özgarişi)",
      en: "Gerund vs. Infinitive with Meaning Shift"
    },
    formula: "stop doing (прекратить действие) vs. stop to do (остановиться ради действия)",
    theory: {
      ru: "Ряд глаголов (stop, remember, forget, regret) меняют значение в зависимости от того, следует за ними герундий или инфинитив.",
      uz: "Ayrim fe'llardan söng gerundiy yoki infinitiv kelişiga qarab gapning ma'nosi tubdan özgaradi."
    },
    trap: {
      ru: "'I stopped smoking' = бросил курить. 'I stopped to smoke' = остановился, чтобы закурить.",
      uz: "'I stopped smoking' = chekishni taşladim. 'I stopped to smoke' = chekish uçun töxtadim."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["He", "stopped", "checking", "emails", "during", "the", "presentation."],
        correct: "He stopped checking emails during the presentation.",
        ru: "Он перестал проверять почту во время презентации.",
        uz: "U taqdimot paytida xatlarni tekşirişni töxtatdi."
      },
      {
        type: "scramble",
        tokens: ["Remember", "to", "backup", "all", "databases", "before", "updating."],
        correct: "Remember to backup all databases before updating.",
        ru: "Не забудьте сделать резервную копию баз данных перед обновлением.",
        uz: "Yangilaşdan oldin barcha ma'lumotlar bazasini nusxalaşni unutmang."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ C1 (ADVANCED / IELTS 7.5–8.5)
  // ==========================================
  {
    id: "c1-negative-inversion",
    level: "C1",
    title: {
      ru: "Отрицательная инверсия для эмфазиса",
      uz: "Akademik urg'u uçun inkor inversiyasi",
      en: "Negative Inversion for Academic Emphasis"
    },
    formula: "Negative Adverb (Seldom / Rarely / Not only) + Aux + Subject + Main Verb",
    theory: {
      ru: "Применяется в академических эссе и докладах для придания речи стилистической весомости и риторической выразительности.",
      uz: "Akademik nutqda fikrni kuchaytiriş va yuqori uslubni namoyon qiliş uçun qöllaniladi."
    },
    trap: {
      ru: "Потеря вспомогательного глагола: 'Seldom scientists find' ❌ -> 'Seldom do scientists find' ✅.",
      uz: "Yordamçi fe'lni qoldirib ketiş: 'Seldom do scientists find' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["Rarely", "have", "we", "witnessed", "such", "unprecedented", "macroeconomic", "instability."],
        correct: "Rarely have we witnessed such unprecedented macroeconomic instability.",
        ru: "Редко мы были свидетелями столь беспрецедентной макроэкономической нестабильности.",
        uz: "Biz kamdan-kam hollarda bunday misli körilmagan makroiqtisodiy beqarorlikka guvoh bölganmiz."
      },
      {
        type: "scramble",
        tokens: ["Not", "only", "did", "the", "reform", "fail,", "but", "it", "also", "sparked", "protests."],
        correct: "Not only did the reform fail, but it also sparked protests.",
        ru: "Реформа не только провалилась, но и спровоцировала протесты.",
        uz: "Islohot nafaqat muvaffaqiyatsizlikka uçradi, balki noroziliklarga ham sabab böldi."
      }
    ]
  },
  {
    id: "c1-participle-clauses",
    level: "C1",
    title: {
      ru: "Причастные обороты (Participle Clauses)",
      uz: "Sifatdoşli iboralar orqali gapni ixçamlaş",
      en: "Participle Clauses for Concise Writing"
    },
    formula: "Having + V3 / V-ing / V3, Main Clause",
    theory: {
      ru: "Заменяют громоздкие придаточные предложения времени и причины, делая академический слог плотным и профессиональным.",
      uz: "Sabab va payt ergash gaplarini qisqartirib, ilmiy uslubni silliq va ixçam qilişga xizmat qiladi."
    },
    trap: {
      ru: "'Dangling participle': логический субъект действия в причастном обороте обязан совпадать с подлежащим главной части.",
      uz: "Sifatdoşdagi mantiqiy ega bilan bosh gapdagi ega bir xil şaxs bölişi şart."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["Having", "concluded", "the", "negotiations,", "the", "delegates", "signed", "the", "accord."],
        correct: "Having concluded the negotiations, the delegates signed the accord.",
        ru: "Завершив переговоры, делегаты подписали соглашение.",
        uz: "Muzokaralarni yakunlagaç, delegatlar bitimni imzoladilar."
      }
    ]
  },
  {
    id: "c1-academic-nominalisation",
    level: "C1",
    title: {
      ru: "Академическая номинализация (Nominalisation)",
      uz: "Akademik otlaşiş (Nominalizatsiya uslubi)",
      en: "Academic Nominalisation for Formal Register"
    },
    formula: "Transforming Verb/Adjective into Abstract Noun Phrase",
    theory: {
      ru: "Переход от глагольных конструкций ('The economy grew rapidly') к именным ('Rapid economic growth facilitated...') — ключевой признак академического письма IELTS Band 8+.",
      uz: "Harakat fe'llarini mavhum ot iboralariga aylantiriş orqali yuqori ilmiy va tahliliy matn yaratiladi."
    },
    trap: {
      ru: "Избегайте перегрузки предложений предлогами of: соблюдайте баланс между плотностью и читаемостью.",
      uz: "Matnni haddan ziyod 'of' boğlamalari bilan murakkablashtirib yubormaslik kerak."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["The", "rapid", "proliferation", "of", "technology", "transformed", "global", "commerce."],
        correct: "The rapid proliferation of technology transformed global commerce.",
        ru: "Быстрое распространение технологий трансформировало мировую торговлю.",
        uz: "Texnologiyalarning jadal kengayişi xalqaro savdoni tubdan özgartirdi."
      }
    ]
  },
  {
    id: "c1-past-modal-speculation",
    level: "C1",
    title: {
      ru: "Модальные глаголы упрека и ретроспективного анализа",
      uz: "Ötgan zamon gipotetik modal tahlili",
      en: "Past Modals of Deduction and Regret"
    },
    formula: "Must have + V3 / Can't have + V3 / Should have + V3",
    theory: {
      ru: "Применяются для критической оценки прошлых решений и формулирования судебно-следственных или научных гипотез.",
      uz: "Ötib ketgan voqealarni tanqidiy baholaş va ehtimolliklarni tahlil qiliş uçun qöllaniladi."
    },
    trap: {
      ru: "Не путайте 'must do' (настоящее обязательство) и 'must have done' (уверенность в прошлом событии).",
      uz: "'Should have done' harakat bajarilmaganidan afsuslanişni bildiradi."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["The", "board", "should", "have", "anticipated", "these", "regulatory", "sanctions."],
        correct: "The board should have anticipated these regulatory sanctions.",
        ru: "Совету директоров следовало предвидеть эти регуляторные санкции (но они этого не сделали).",
        uz: "Boshqaruv kengashi ushbu qonuniy cheklovlarni oldindan köra bilişi lozim edi."
      }
    ]
  },

  // ==========================================
  // УРОВЕНЬ C2 (MASTERY / IELTS 8.5–9.0)
  // ==========================================
  {
    id: "c2-subjunctive-cleft",
    level: "C2",
    title: {
      ru: "Расщепленные предложения и сослагательное наклонение",
      uz: "Sintaktik ajratiş (Cleft) va akademik istak mayli",
      en: "Cleft Sentences & Formulaic Subjunctive"
    },
    formula: "It is/was + Focus + that/who... / It is imperative that + Subject + bare infinitive",
    theory: {
      ru: "Используется авторами научных монографий и дипломатами для филигранного смещения логического фокуса и формулирования нормативных требований.",
      uz: "Ilmiy maqolalar va rasmiy muzokaralarda mantiqiy markazni ajratiş va qat'iy talablarni bildiriş uçun xizmat qiladi."
    },
    trap: {
      ru: "В сослагательном наклонении после imperative/crucial глагол 3-го лица не принимает -s: 'that he remain' ✅, а не 'remains'.",
      uz: "Subjunctive qoidasiga köra uçinçi şaxs birlikda -s qöşilmaydi: 'that he remain' ✅."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["It", "is", "imperative", "that", "every", "delegate", "remain", "strictly", "impartial."],
        correct: "It is imperative that every delegate remain strictly impartial.",
        ru: "Крайне важно, чтобы каждый делегат оставался строго беспристрастным.",
        uz: "Har bir delegatning qat'iy xolis qolişi nihoyatda muhimdir."
      },
      {
        type: "scramble",
        tokens: ["What", "the", "tribunal", "demanded", "was", "unconditional", "compliance", "with", "the", "treaty."],
        correct: "What the tribunal demanded was unconditional compliance with the treaty.",
        ru: "То, чего потребовал трибунал, было безоговорочным соблюдением договора.",
        uz: "Tribunal talab qilgan narsa şartnomaga sözsiz rioya qiliş edi."
      }
    ]
  },
  {
    id: "c2-inversion-conditionals",
    level: "C2",
    title: {
      ru: "Бессоюзные условные инверсии",
      uz: "Boğlovçisiz şart inversiyasi (Had I known, Were it)",
      en: "Inversion in Conditional Sentences"
    },
    formula: "Had + Subject + V3... / Were + Subject + to V... / Should + Subject + V...",
    theory: {
      ru: "Полное устранение союза 'If' через инверсию вспомогательного глагола. Маркер высшего регистра в международном праве и дипломатии.",
      uz: "If boğlovçisini tüşirib qoldirib, inversiya orqali yuqori rasmiy va huquqiy uslubda şart bildiriş."
    },
    trap: {
      ru: "Отрицание в инверсии не сокращается: 'Had we not intervened' ✅, а не 'Hadn't we'.",
      uz: "Inkor shaklida qisqartma qöllanmaydi: 'Had we not' ✅ bölişi lozim."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["Had", "we", "not", "intervened", "promptly,", "the", "corporation", "would", "have", "collapsed."],
        correct: "Had we not intervened promptly, the corporation would have collapsed.",
        ru: "Если бы мы не вмешались вовремя, корпорация бы потерпела крах.",
        uz: "Agar biz öz vaqtida aralaşmaganimizda, korporatsiya inqirozga yuz tutar edi."
      }
    ]
  },
  {
    id: "c2-parallelism-chiasmus",
    level: "C2",
    title: {
      ru: "Синтаксический параллелизм и риторический хиазм",
      uz: "Sintaktik parallelizm va ritorik xiazm",
      en: "Syntactic Parallelism & Rhetorical Chiasmus"
    },
    formula: "A + B, A' + B' (Симметрия грамматических конструкций)",
    theory: {
      ru: "Искусство построения симметричных синтаксических блоков для публичных речей мирового уровня и литературной эссеистики.",
      uz: "Davlat arboblari nutqi va yuksak adabiy uslubda tinglovçiga kuchli ta'sir ötkaziş san'ati."
    },
    trap: {
      ru: "Нарушение параллелизма разрушает ритм: 'to plan, organizing and execute' ❌ -> 'to plan, organize, and execute' ✅.",
      uz: "Uslubiy bir xillikni buziş nutq ta'sirini pasaytiradi."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["We", "must", "cultivate", "integrity", "in", "peace", "and", "fortitude", "in", "adversity."],
        correct: "We must cultivate integrity in peace and fortitude in adversity.",
        ru: "Мы должны взращивать честность в мире и стойкость в невзгодах.",
        uz: "Biz tinçlikda halollikni, qiyinçilikda esa matonatni tarbiyalaşimiz lozim."
      }
    ]
  },
  {
    id: "c2-fronting-topicalisation",
    level: "C2",
    title: {
      ru: "Фронтинг и топикализация (Fronting & Topicalisation)",
      uz: "Mavzuli urg'u beriş va sintaktik siljiş",
      en: "Fronting and Topicalisation for Textual Cohesion"
    },
    formula: "Adj/Adverb/Prepositional Phrase + Verb + Subject (Перенос компонента в абсолютное начало)",
    theory: {
      ru: "Вынос второстепенного члена в абсолютное начало предложения для безупречной связности аргументов и создания возвышенного повествовательного тона.",
      uz: "Fikrlar oqimini uzviy boğlaş va tinglovçi e'tiborini eng muhim jihatga qaratiş uçun gap bölagini oldinga suriş."
    },
    trap: {
      ru: "Требует полной инверсии, когда глагол движения соединяется с обстоятельством места: 'Down the hill rolled the stone'.",
      uz: "Örin holati oldinga çiqarilganda fe'l egadan oldinga ötadi."
    },
    drills: [
      {
        type: "scramble",
        tokens: ["So", "profound", "was", "her", "insight", "that", "the", "entire", "assembly", "fell", "silent."],
        correct: "So profound was her insight that the entire assembly fell silent.",
        ru: "Столь глубоким было ее прозрение, что вся ассамблея погрузилась в молчание.",
        uz: "Uning xulosasi shu qadar teran ediki, butun majlis sukunatga çömdi."
      }
    ]
  }
];
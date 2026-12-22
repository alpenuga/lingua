// data-lessons.js — Академический грамматический курс Lingua Master (A1–C2)
// Полная поддержка реформы узбекской латиницы 2026 года (ö, ğ, ş, ç)
window.LINGUA_LESSONS = [
  // ==========================================
  // УРОВЕНЬ A1 (BEGINNER / ELEMENTARY)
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
      ru: "В английском языке глагол-связка обязателен в любом предложении, в отличие от русского и узбекского языков, где связка часто опускается.",
      uz: "Ingliz tilida 'to be' boğlovçi fe'li har bir gapda şart, rus va özbek tillarida esa köpinça tüşirib qoldiriladi."
    },
    trap: {
      ru: "Нельзя пропускать связку: 'He doctor' ❌ -> Правильно: 'He is a doctor' ✅.",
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
      ru: "Используется для регулярных действий, законов природы и расписаний. В 3-м лице ед. ч. к глаголу обязательно добавляется окончание -s или -es.",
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
      ru: "Двойное прошедшее время — частая ошибка: 'Did you went?' ❌ -> 'Did you go?' ✅.",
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
      ru: "Короткие прилагательные принимают суффиксы -er/-est, длинные сочетаются со словами more/most. Перед превосходной степенью обязателен артикль the.",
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
      ru: "Present Perfect выражает связь прошлого действия с настоящим результатом или жизненным опытом без точного указания времени.",
      uz: "Present Perfect ötgan zamon harakatining hozirgi natija bilan boğliqligini yoki aniq vaqtsiz hayotiy tajribani bildiradi."
    },
    trap: {
      ru: "Не используйте Present Perfect с точными маркерами прошлого (yesterday, in 2020, ago).",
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
    formula: "Subject + be + V3 (Past Participle) (+ by Agent)",
    theory: {
      ru: "Пассивный залог переносит акцент с исполнителя действия на объект или результат. Широко используется в новостях, науке и деловой переписке.",
      uz: "Majhul nisbat e'tiborni harakat bajaruvçisidan natijaga qaratadi. Yangiliklar va ilmiy uslubda keng qöllaniladi."
    },
    trap: {
      ru: "Пропуск глагола to be: 'The bridge built in 2021' ❌ -> 'The bridge was built in 2021' ✅.",
      uz: "To be fe'lini unutib qoldiriş: 'Xat yozildi' -> 'The letter was written' ✅."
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

  // ==========================================
  // УРОВЕНЬ B2 (UPPER-INTERMEDIATE)
  // ==========================================
  {
    id: "b2-third-conditional",
    level: "B2",
    title: {
      ru: "Third Conditional: нереальное прошлое",
      uz: "Uçinçi tur şart gaplari (ötgan zamon afsusi)",
      en: "Third Conditional (Unreal Past)"
    },
    formula: "If + Subject + had + V3, Subject + would have + V3",
    theory: {
      ru: "Служит для выражения сожаления или гипотетических сценариев о прошлом, которые уже невозможно изменить.",
      uz: "Ötgan zamonda yuz bermagan va endi özgartirib bölmaydigan voqea-hodisalardan afsuslanişni bildiradi."
    },
    trap: {
      ru: "Никогда не ставьте would have в придаточное условие с If: 'If I would have known' ❌ -> 'If I had known' ✅.",
      uz: "If qismida heç qaçon 'would have' qöllanmaydi: 'If I had known' ✅ deb yozilişi şart."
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
    formula: "If + had + V3 (Past action), Subject + would + bare infinitive (Present result)",
    theory: {
      ru: "Объединяют нереальное действие в прошлом и его прямое последствие для настоящего момента времени.",
      uz: "Ötgan zamondagi gipotetik harakatning hozirgi paytga körsatgan ta'sirini ifodalaydi."
    },
    trap: {
      ru: "Не путайте чистый 3rd conditional с mixed: маркер now требует would V1, а не would have V3.",
      uz: "Hozirgi natija uçun 'would have' emas, oddiy 'would + fe'l' qöllaniladi."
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
    formula: "Negative Adverb + Auxiliary Verb + Subject + Main Verb",
    theory: {
      ru: "Применяется в академических эссе IELTS Task 2 и научных текстах для придания речи стилистической весомости и авторитетности.",
      uz: "IELTS inşolarida va akademik nutqda fikrni kuchaytiriş, yuqori saviyali uslubni körsatiş uçun qöllaniladi."
    },
    trap: {
      ru: "Частая потеря вспомогательного глагола: 'Seldom scientists find' ❌ -> 'Seldom do scientists find' ✅.",
      uz: "Yordamçi fe'lni qoldirib ketiş: 'Seldom scientists find' ❌ -> 'Seldom do scientists find' ✅."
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
      ru: "Заменяют громоздкие придаточные предложения времени и причины, делая письменную речь плотной, профессиональной и динамичной.",
      uz: "Sabab va payt ergash gaplarini ixçamlashtiriş, ilmiy uslubni silliq va tüşunarli qiliş uçun qöllaniladi."
    },
    trap: {
      ru: "'Dangling participle': субъект действия в причастном обороте обязан совпадать с подлежащим главного предложения.",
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
      ru: "Используется авторами научных монографий и дипломатами для филигранного смещения фокуса внимания и формулирования нормативных требований.",
      uz: "Ilmiy maqolalar va yuqori darajadagi muzokaralarda mantiqiy markazni ajratiş va qat'iy talablarni bildiriş uçun xizmat qiladi."
    },
    trap: {
      ru: "В сослагательном наклонении после imperative/crucial глагол 3-го лица не принимает -s: 'that he remain' ✅, а не 'remains'.",
      uz: "Subjunctive qoidasiga köra uçinçi şaxs birlikda -s qöşilmaydi: 'that he remain' ✅ shakli saqlanadi."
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
      ru: "Бессоюзные условные предложения (Inverted Conditionals)",
      uz: "Boğlovçisiz şart inversiyasi (Had I known, Were it)",
      en: "Inversion in Conditional Sentences"
    },
    formula: "Had + Subject + V3... / Were + Subject + to V... / Should + Subject + V...",
    theory: {
      ru: "Полное устранение союза 'If' через инверсию вспомогательного глагола. Маркер высшего стилистического регистра в юридической и деловой практике.",
      uz: "If boğlovçisini tüşirib qoldirib, inversiya orqali yuqori rasmiy va huquqiy uslubda şart bildiriş."
    },
    trap: {
      ru: "Отрицание в инверсии не сокращается: 'Had not we' ❌ -> 'Had we not received' ✅.",
      uz: "Inkor shaklida qisqartma qöllanmaydi: 'Hadn't we' ❌ emas, 'Had we not' ✅ bölişi lozim."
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
  }
];
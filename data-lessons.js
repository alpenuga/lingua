// data-lessons.js — Академический грамматический курс Lingua Master (A1–C2)
window.LINGUA_LESSONS = [
  // --- УРОВЕНЬ A1 ---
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
      ru: "В английском языке глагол-связка обязателен в любом предложении, в отличие от русского и узбекского языков, где связка может опускаться.",
      uz: "Ingliz tilida 'to be' boğlovçi fe'li har bir gapda şart, rus va özbek tillarida esa köpinça tüşirib qoldiriladi."
    },
    trap: {
      ru: "Нельзя пропускать связку: 'He doctor' — грубая ошибка. Правильно: 'He is a doctor'.",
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

  // --- УРОВЕНЬ A2 ---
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
      ru: "Двойное прошедшее время — частая ошибка: 'Did you went?' ❌ -> 'Did you go?' ✅",
      uz: "Ikkita ötgan zamon qöllaş xato: 'Did you went?' ❌ -> 'Did you go?' ✅"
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

  // --- УРОВЕНЬ B1 ---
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
      }
    ]
  },

  // --- УРОВЕНЬ B2 ---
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
      }
    ]
  },

  // --- УРОВЕНЬ C1 (IELTS Band 7.5–8.5) ---
  {
    id: "c1-negative-inversion",
    level: "C1",
    title: {
      ru: "Отрицательная инверсия для академического эмфазиса",
      uz: "Akademik urg'u uçun inkor inversiyasi",
      en: "Negative Inversion for Academic Emphasis"
    },
    formula: "Negative Adverb + Auxiliary Verb + Subject + Main Verb",
    theory: {
      ru: "Применяется в академических эссе IELTS Task 2 и докладах для придания речи авторитетности, весомости и стилистической выразительности.",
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

  // --- УРОВЕНЬ C2 (IELTS Band 8.5–9.0 / Mastery) ---
  {
    id: "c2-subjunctive-cleft",
    level: "C2",
    title: {
      ru: "Синтаксическое расщепление и академическое сослагательное наклонение",
      uz: "Sintaktik ajratiş (Cleft) va akademik istak mayli",
      en: "Cleft Sentences & Formulaic Subjunctive"
    },
    formula: "It is/was + Focus + that/who... / It is imperative that + Subject + (should) bare infinitive",
    theory: {
      ru: "Используется авторами научных монографий и на уровне носителей языка для безошибочного выделения логического фокуса и формулирования нормативных требований.",
      uz: "Ilmiy maqolalar va yuqori darajadagi muzokaralarda mantiqiy markazni ajratiş va qat'iy talablarni bildiriş uçun xizmat qiladi."
    },
    trap: {
      ru: "В сослагательном наклонении после imperative/crucial глагол третьего лица не принимает -s: 'that he be' ✅, а не 'that he is/was'.",
      uz: "Subjunctive qoidasiga köra uçinçi şaxs birlikda -s qöşilmaydi: 'that he be' ✅ shakli saqlanadi."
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
  }
];
// situations-data.js — Диалоги и ситуации Lingua Master (A1–C2)
// Стандарт узбекской латиницы 2026 года (ö, ğ, ş, ç) + EN + RU

const SITUATIONS_DATA = [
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
        en: "Yes, please. Does the room have a balcony?",
        uz: "Ha, iltimos. Xonada balkon bormi?",
        ru: "Да, пожалуйста. В номере есть балкон?"
      }
    ]
  },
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
        en: "Could you highlight your key professional achievements?",
        uz: "Asosiy kasbiy yutuqlaringizni ta'riflab bera olasizmi?",
        ru: "Не могли бы вы выделить свои ключевые профессиональные достижения?"
      },
      {
        speaker: "You",
        en: "I successfully led a team that increased system efficiency by forty percent.",
        uz: "Men tizim samaradorligini qirq foizga oşirgan jamoani muvaffaqiyatli boşqardim.",
        ru: "Я успешно руководил командой, увеличившей эффективность системы на сорок процентов."
      },
      {
        speaker: "Interviewer",
        en: "Impressive. How do you handle stressful deadlines under pressure?",
        uz: "Ajoyib. Bosim ostida qisqa muddatlarni qanday boşqarasiz?",
        ru: "Впечатляет. Как вы справляетесь со стрессом в условиях сжатых сроков?"
      }
    ]
  },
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
        en: "While efficiency is undeniably enhanced, ethical considerations must remain paramount.",
        uz: "Samaradorlik şubhasiz ortsa-da, axloqiy me'yorlar eng birinçi örinda qolişi şart.",
        ru: "Хотя эффективность несомненно возрастает, этические аспекты должны оставаться первостепенными."
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITUATIONS_DATA;
}
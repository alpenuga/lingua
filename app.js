/**
 * Lingua Master — 100% Offline PWA Engine
 * Fully synchronized with Header Language (EN / UZ), Theme,
 * Responsive Layout, Scramble Error Loop, and True Bilingual Dialogue System.
 */

// 1. ИНИЦИАЛИЗАЦИЯ ТЕМЫ И ЯЗЫКА ИЗ LOCALSTORAGE
let currentTheme = 'auto';
try {
  currentTheme = localStorage.getItem('lingua-theme') || 'auto';
  document.documentElement.dataset.theme = currentTheme;
} catch (e) {}

let currentTargetLang = 'en'; // 'en' или 'uz'
try {
  currentTargetLang = localStorage.getItem('lingua-target-lang') || 'en';
} catch (e) {}

// 2. ГЛОБАЛЬНОЕ СОСТОЯНИЕ
let currentPage = 'home';

// Курсы и петля ошибок
let currentLessonId = null;
let lessonDrillQueue = [];
let drillConstructedTokens = [];
let lessonLevelFilter = 'ALL';

// Квиз
let quizQuestion = null;
let quizStreak = 0;

// Флип-карточки
let fcIndex = 0;
let fcFlipped = false;
let fcLevel = 'ALL';
let fcFilteredWords = [];

// Повтор (SRS)
let srsCurrentCard = null;

// Словарь
let dictSearchQuery = '';
let dictLevelFilter = 'ALL';

// Диалоги
let currentSituationId = null;
let showDialogueTranslation = false;

// 3. УТИЛИТЫ, ОЗВУЧКА И КОНВЕРТЕР ЛАТИНИЦЫ 2026
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalize(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()"'?]/g, '')
    .replace(/\s+/g, ' ');
}

// Автоматический конвертер узбекской латиницы в реформу 2026 года (ö, ğ, ş, ç)
// Поддерживает все виды апострофов: U+0027, U+0060, U+02BB, U+2018, U+2019, U+02BC
function toUzbek2026(str) {
  if (!str) return '';
  return String(str)
    .replace(/o['`ʻ‘’’ʼ]/gi, m => m[0] === 'O' ? 'Ö' : 'ö')
    .replace(/g['`ʻ‘’’ʼ]/gi, m => m[0] === 'G' ? 'Ğ' : 'ğ')
    .replace(/sh/gi, m => m[0] === 'S' ? 'Ş' : 'ş')
    .replace(/ch/gi, m => m[0] === 'C' ? 'Ç' : 'ç');
}

// Посимвольный надежный парсер строк CSV (поддерживает и кавычки, и фразы с пробелами)
function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function matchAnswer(userAnswer, targetAnswer) {
  if (!userAnswer || !targetAnswer) return false;
  const userNorm = normalize(userAnswer);
  const targets = targetAnswer.split('/').map(t => normalize(t));
  return targets.some(t => t === userNorm);
}

// === ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ ОЗВУЧКИ ===
function uzbekToCyrillic(str) {
  if (!str) return '';
  const map = {
    'sh':'ш','Sh':'Ш','ch':'ч','Ch':'Ч','ş':'ш','Ş':'Ш','ç':'ч','Ç':'Ч',
    'ö':'ў','Ö':'Ў','ğ':'ғ','Ğ':'Ғ','o‘':'ў','O‘':'Ў','g‘':'ғ','G‘':'Ғ',
    "o'":'ў',"g'":'ғ','a':'а','b':'б','d':'д','e':'э','f':'ф','g':'г',
    'h':'х','i':'и','j':'ж','k':'к','l':'л','m':'м','n':'н','o':'о',
    'p':'п','q':'қ','r':'р','s':'с','t':'т','u':'у','v':'в','x':'х',
    'y':'й','z':'з','A':'А','B':'Б','D':'Д','E':'Э','F':'Ф','G':'Г',
    'H':'Х','I':'И','J':'Ж','K':'К','L':'Л','M':'М','N':'Н','O':'О',
    'P':'П','Q':'Қ','R':'Р','S':'С','T':'Т','U':'У','V':'В','X':'Х',
    'Y':'Й','Z':'З'
  };
  let res = String(str);
  ['sh','Sh','ch','Ch','o‘','O‘','g‘','G‘',"o'","g'"].forEach(k => {
    res = res.split(k).join(map[k] || k);
  });
  return res.split('').map(ch => map[ch] || ch).join('');
}

function prepareUzbekForTurkish(str) {
  if (!str) return '';
  return String(str)
    .replace(/q/gi, m => m === 'Q' ? 'K' : 'k')
    .replace(/x/gi, m => m === 'X' ? 'H' : 'h');
}

function getBestVoiceFor(langCode) {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  if (langCode === 'uz') {
    let v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith('uz'));
    if (v) return { voice: v, lang: v.lang, mode: 'native' };
    v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith('tr'));
    if (v) return { voice: v, lang: 'tr-TR', mode: 'turkish' };
    v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith('ru'));
    if (v) return { voice: v, lang: 'ru-RU', mode: 'cyrillic' };
    return null;
  }
  if (langCode === 'ru') {
    const v = voices.find(x => x.lang && x.lang.toLowerCase().startsWith('ru'));
    return { voice: v || null, lang: 'ru-RU', mode: 'native' };
  }
  // Английский по умолчанию
  const v = voices.find(x => x.lang && (x.lang.toLowerCase().startsWith('en-us') || x.lang.toLowerCase().startsWith('en')));
  return { voice: v || null, lang: 'en-US', mode: 'native' };
}

// ==================== ОЗВУЧКА (ФИКС "SUV" И ЯЗЫКОВ) ====================

function uzbekToCyrillic(text) {
  if (!text) return '';
  let s = String(text).toLowerCase().trim();
  if (s === 'suv' || s === 'suv.') return 'сув';
  if (s === 'it' || s === 'it.') return 'ит';

  const map = {
    'sh': 'ш', 'ch': 'ч', 'yo': 'ё', 'yu': 'ю', 'ya': 'я', 'ye': 'е',
    'oʻ': 'ў', 'o‘': 'ў', 'o\'': 'ў', 'gʻ': 'ғ', 'g‘': 'ғ', 'g\'': 'ғ',
    'ş': 'ш', 'ç': 'ч', 'ö': 'ў', 'ğ': 'ғ',
    'a': 'а', 'b': 'б', 'd': 'д', 'e': 'э', 'f': 'ф', 'g': 'г',
    'h': 'ҳ', 'i': 'и', 'j': 'ж', 'k': 'к', 'l': 'л', 'm': 'м',
    'n': 'н', 'o': 'о', 'p': 'п', 'q': 'қ', 'r': 'р', 's': 'с',
    't': 'т', 'u': 'у', 'v': 'в', 'x': 'х', 'y': 'й', 'z': 'з'
  };

  s = s.replace(/sh|ch|yo|yu|ya|ye|oʻ|o‘|o\'|gʻ|g‘|g\'|ş|ç|ö|ğ/gi, m => map[m.toLowerCase()] || m);
  s = s.replace(/[a-z]/gi, m => map[m.toLowerCase()] || m);
  return s;
}

function getUzbekAudioUrl(word) {
  let clean = String(word).split('/')[0].split('(')[0].trim();
  const lower = clean.toLowerCase().replace(/[.,!?;:]/g, '');

  // Словарь исключений: слова, где турецкий движок глотает буквы (barqaror -> барарор)
  // или читает как английскую аббревиатуру (suv -> эс-ю-ви).
  // Их отправляем русскому диктору в кириллице: идеальная чёткость всех согласных!
  const ruFixes = {
    'suv': 'сув',
    'it': 'ит',
    'barqaror': 'баркарор',
    'barqarorlik': 'баркарорлик',
    'nobarqaror': 'нобаркарор',
    'orqali': 'оркали',
    'taraqqiyot': 'тараккиёт',
    'iqtisodiyot': 'иктисодиёт'
  };

  if (ruFixes[lower]) {
    return 'https://translate.google.com/translate_tts?ie=UTF-8&tl=ru&client=tw-ob&q=' + encodeURIComponent(ruFixes[lower]);
  }

  // Для остальных узбекских слов — тюркская фонетика
  let trClean = clean
    .replace(/\bsuv\b/gi, 'сув')
    .replace(/\bit\b/gi, 'ит')
    .replace(/\bbarqaror\b/gi, 'баркарор')
    .replace(/q/gi, m => m === 'Q' ? 'K' : 'k')
    .replace(/x/gi, m => m === 'X' ? 'H' : 'h');

  return 'https://translate.google.com/translate_tts?ie=UTF-8&tl=tr&client=tw-ob&q=' + encodeURIComponent(trClean);
}

function speakOfflineFallback(text, langCode = 'uz', rate = 0.9) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    let clean = String(text).split('/')[0].split('(')[0].trim();
    const lower = clean.toLowerCase();

    const voices = window.speechSynthesis.getVoices() || [];
    const uzVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('uz'));
    const ruVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ru'));

    const u = new SpeechSynthesisUtterance();
    u.rate = rate || 0.88;

    if (langCode === 'uz') {
      // Если слово "suv", "it" или в системе нет узбекского голоса —
      // читаем русским голосом по кириллице (на Android русский голос всегда есть)
      if (lower === 'suv' || lower === 'it' || !uzVoice) {
        u.text = uzbekToCyrillic(clean);
        if (ruVoice) u.voice = ruVoice;
        u.lang = 'ru-RU';
      } else {
        u.voice = uzVoice;
        u.lang = uzVoice.lang;
        u.text = clean;
      }
    } else if (langCode === 'ru') {
      if (ruVoice) u.voice = ruVoice;
      u.lang = 'ru-RU';
      u.text = clean;
    } else {
      u.lang = 'en-US';
      u.text = clean;
    }

    window.speechSynthesis.speak(u);
  } catch (e) {
    console.error('TTS error:', e);
  }
}

let currentAudioPlayer = null;

function speak(text, lang = 'uz', rate = 0.9) {
  if (!text) return;
  const rawLang = String(lang || 'uz').toLowerCase();
  const isRu = rawLang.startsWith('ru');
  const isEn = rawLang.startsWith('en');
  const isUz = !isRu && !isEn; // Если язык не русский и не английский — считаем узбекским!

  if (isUz) {
    const clean = String(text).split('/')[0].split('(')[0].trim();
    if (currentAudioPlayer) {
      try { currentAudioPlayer.pause(); } catch (e) {}
      currentAudioPlayer = null;
    }

    const audioUrl = getUzbekAudioUrl(clean);
    const audio = new Audio(audioUrl);
    currentAudioPlayer = audio;

    let fallbackCalled = false;
    const triggerFallback = () => {
      if (!fallbackCalled) {
        fallbackCalled = true;
        speakOfflineFallback(clean, 'uz', rate);
      }
    };

    audio.onerror = triggerFallback;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => triggerFallback());
    }
    return;
  }

  // Для английского и русского языков
  speakOfflineFallback(text, isRu ? 'ru' : 'en', rate);
}

window.speak = speak;
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// 4. СИНХРОНИЗАЦИЯ КОНТРОЛОВ ШАПКИ (HEADER)
function syncHeaderControls() {
  const selects = document.querySelectorAll('header select, select');
  selects.forEach(sel => {
    const opts = Array.from(sel.options).map(o => (o.value || o.text).toLowerCase());
    const isTheme = opts.some(v => v.includes('light') || v.includes('dark') || v.includes('светл') || v.includes('темн') || v.includes('auto'));
    if (isTheme) {
      sel.value = currentTheme;
      sel.onchange = (e) => applyTheme(e.target.value);
    }
    const isLang = opts.some(v => v.includes('en') || v.includes('uz'));
    if (isLang) {
      Array.from(sel.options).forEach(opt => {
        const val = (opt.value || opt.text).toLowerCase();
        if (val.includes(currentTargetLang)) {
          sel.value = opt.value;
        }
      });
      sel.onchange = (e) => {
        const val = e.target.value.toLowerCase();
        currentTargetLang = val.includes('uz') ? 'uz' : 'en';
        try {
          localStorage.setItem('lingua-target-lang', currentTargetLang);
        } catch(err) {}
        if (routes[currentPage]) {
          routes[currentPage](document.getElementById('view'));
        }
      };
    }
  });
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('lingua-theme', theme);
  } catch (e) {}
  syncHeaderControls();
  if (currentPage === 'data') {
    renderData(document.getElementById('view'));
  }
}

// ==========================================
// 5. БАЗА ДАННЫХ И ХРАНИЛИЩЕ (LOCAL STORAGE)
// ==========================================
function getFreshStarter() {
  const starter = (typeof window !== 'undefined' && Array.isArray(window.LINGUA_STARTER_WORDS)) 
    ? window.LINGUA_STARTER_WORDS 
    : [];
  try {
    return JSON.parse(JSON.stringify(starter));
  } catch (e) {
    return starter.slice();
  }
}

function loadWords() {
  try {
    const starter = getFreshStarter();
    const raw = localStorage.getItem('lingua-words-v1');

    if (!raw) {
      if (starter.length > 0) saveWords(starter);
      return starter;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      if (starter.length > 0) saveWords(starter);
      return starter;
    }

    if (starter.length === 0) {
      return parsed;
    }

    // --- УМНОЕ НЕРАЗРУШАЮЩЕЕ СЛИЯНИЕ (GITHUB + LOCALSTORAGE) ---
    const map = new Map();

    // 1. Сначала загружаем свежие слова из data-words.js
    starter.forEach(w => {
      if (w && w.en) {
        const key = normalize(w.en);
        map.set(key, {
          en: String(w.en).trim(),
          ru: String(w.ru || '').trim(),
          uz: toUzbek2026(String(w.uz || '')).trim(),
          level: (w.level || 'A1').toUpperCase().trim(),
          category: String(w.category || 'общее').trim()
        });
      }
    });

    // 2. Накладываем данные из LocalStorage (сохраняя прогресс SRS, пользовательские слова и статус)
    let isChanged = false;
    parsed.forEach(w => {
      if (w && w.en) {
        const key = normalize(w.en);
        if (map.has(key)) {
          const fresh = map.get(key);
          map.set(key, {
            ...w,
            ru: fresh.ru || w.ru,
            uz: fresh.uz || w.uz,
            level: fresh.level || w.level,
            category: fresh.category || w.category
          });
        } else {
          map.set(key, w);
          isChanged = true;
        }
      }
    });

    const merged = Array.from(map.values());

    // Если база пополнилась новыми словами из GitHub — сохраняем в LocalStorage
    if (merged.length !== parsed.length || isChanged) {
      saveWords(merged);
    }

    return merged;
  } catch (e) {
    console.error('Ошибка в loadWords:', e);
    return getFreshStarter();
  }
}

function saveWords(words) {
  try {
    localStorage.setItem('lingua-words-v1', JSON.stringify(words));
  } catch (e) {
    console.error('Ошибка сохранения в LocalStorage:', e);
  }
}

function getLessonsProgress() {
  try {
    return JSON.parse(localStorage.getItem('lingua-lessons-mastery') || '{}');
  } catch (e) {
    return {};
  }
}

function saveLessonCompleted(id) {
  try {
    const p = getLessonsProgress();
    p[id] = { completedAt: Date.now(), mastered: true };
    localStorage.setItem('lingua-lessons-mastery', JSON.stringify(p));
  } catch (e) {}
}

// ==========================================
// 6. СТРАНИЦЫ ПРИЛОЖЕНИЯ
// ==========================================

// --- 🏠 ГЛАВНАЯ (HOME) ---
function renderHome(container) {
  const words = loadWords();
  const progress = getLessonsProgress();
  const masteredLessons = Object.values(progress).filter(p => p.mastered).length;
  const totalLessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS.length : 0;

  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div class="card" style="padding:1.5rem;">
        <span class="lesson-badge">Трек: ${currentTargetLang === 'uz' ? '🇺🇿 O\'zbek tili (2026)' : '🇬🇧 English (Academic)'}</span>
        <h1 style="margin:0.5rem 0 0.25rem 0; font-size:1.6rem;">Lingua Master Academy</h1>
        <p style="color:var(--text-muted); margin:0; font-size:0.9rem; line-height:1.45;">
          ${currentTargetLang === 'uz' 
            ? 'O\'zbek tili grammatikasi va leksikasini 2026-yilgi yangi alifbo islohoti asosida chuqur örganiŋ.'
            : 'Полный курс английского от A1 до академического C2 (IELTS 8.5–9.0) с контрастивным анализом.'}
        </p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:0.75rem;">
        <div class="card" style="text-align:center; padding:1rem;">
          <div style="font-size:1.8rem; font-weight:700; color:var(--accent);">${words.length}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Слов в базе</div>
        </div>
        <div class="card" style="text-align:center; padding:1rem;">
          <div style="font-size:1.8rem; font-weight:700; color:#10b981;">${masteredLessons}/${totalLessons}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Освоено уроков</div>
        </div>
        <div class="card" style="text-align:center; padding:1rem;">
          <div style="font-size:1.8rem; font-weight:700; color:#f59e0b;">2026</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">ö, ğ, ş, ç (Faol)</div>
        </div>
      </div>

      <div class="card" style="padding:1.25rem;">
        <h3 style="margin:0 0 0.75rem 0; font-size:1.1rem;">Быстрый запуск:</h3>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="navigate('course')">📚 Начать уроки</button>
          <button class="btn" onclick="navigate('quiz')">🎯 Экспресс-квиз</button>
          <button class="btn" onclick="navigate('flashcards')">🎴 Карточки</button>
          <button class="btn" onclick="navigate('situations')">🎭 Диалоги</button>
        </div>
      </div>
    </div>
  `;
}

// --- 📚 КУРСЫ (COURSE) ---
function renderCourse(container) {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const progress = getLessonsProgress();

  if (currentLessonId) {
    const activeLesson = lessons.find(l => String(l.id) === String(currentLessonId));
    if (activeLesson) {
      renderLessonWorkout(container, activeLesson);
      return;
    } else {
      currentLessonId = null;
    }
  }

  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const filtered = lessonLevelFilter === 'ALL'
    ? lessons
    : lessons.filter(l => l.level === lessonLevelFilter);

  let html = `
    <div class="lessons-container" style="max-width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <div>
          <h2 style="margin:0; font-size:1.4rem;">📚 Академические курсы</h2>
          <span style="font-size:0.82rem; color:var(--text-muted);">
            ${currentTargetLang === 'uz' ? 'Grammatika va sintaksis mashğulotlari' : 'Синтаксис носителей языка и Error Loop'}
          </span>
        </div>
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
          ${levels.map(lvl => `
            <button class="pill ${lessonLevelFilter === lvl ? 'active' : ''}" 
                    onclick="setLessonFilter('${lvl}')">${lvl}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1rem; margin-top:0.75rem;">
  `;

  if (filtered.length === 0) {
    html += `<div class="card" style="text-align:center; padding:2rem;">В этом уровне уроки скоро появятся.</div>`;
  } else {
    filtered.forEach((item, index) => {
      const isMastered = !!(progress[item.id] && progress[item.id].mastered);
      html += `
        <div class="card" style="padding:1.25rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.5rem;">
            <div>
              <span class="lesson-badge ${isMastered ? 'badge-mastered' : ''}">
                ${item.level} • Урок ${index + 1} ${isMastered ? '✓ Освоен' : ''}
              </span>
              <h3 style="margin:0.4rem 0 0.15rem 0; font-size:1.1rem;">
                ${currentTargetLang === 'uz' ? escapeHtml(item.title.uz) : escapeHtml(item.title.ru)}
              </h3>
              <div style="font-size:0.82rem; color:var(--text-muted); font-style:italic;">
                ${currentTargetLang === 'uz' ? escapeHtml(item.title.ru) : escapeHtml(item.title.uz)} (${escapeHtml(item.title.en)})
              </div>
            </div>
            <button class="btn btn-primary" style="white-space:nowrap;" onclick="startLesson('${item.id}')">
              ${isMastered ? 'Повтор 🔁' : 'Старт ▶'}
            </button>
          </div>

          <div class="formula-box" style="font-size:0.85rem; padding:0.6rem 0.8rem; margin:0.5rem 0; overflow-x:auto;">
            <b>Паттерн:</b> ${escapeHtml(item.formula)}
          </div>

          <p style="font-size:0.88rem; margin:0.4rem 0; line-height:1.4;">
            ${currentTargetLang === 'uz' ? escapeHtml(item.theory.uz) : escapeHtml(item.theory.ru)}
          </p>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            ${currentTargetLang === 'uz' ? escapeHtml(item.theory.ru) : escapeHtml(item.theory.uz)}
          </div>

          ${item.trap ? `
            <div class="exam-trap-box" style="margin-top:0.75rem; padding:0.75rem; font-size:0.82rem;">
              <div class="exam-trap-title">⚠️ ${currentTargetLang === 'uz' ? 'Imtihondagi xato (Trap)' : 'Ловушка на экзамене'}</div>
              <div><b>RU:</b> ${escapeHtml(item.trap.ru)}</div>
              <div style="margin-top:0.25rem;"><b>UZ:</b> ${escapeHtml(toUzbek2026(item.trap.uz))}</div>
            </div>
          ` : ''}
        </div>
      `;
    });
  }

  html += `</div></div>`;
  container.innerHTML = html;
}

window.setLessonFilter = function(lvl) {
  lessonLevelFilter = lvl;
  renderCourse(document.getElementById('view'));
};

window.startLesson = function(id) {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const target = lessons.find(l => String(l.id) === String(id));
  if (!target || !target.drills || target.drills.length === 0) {
    alert('В этом уроке формируются интерактивные упражнения.');
    return;
  }
  currentLessonId = id;
  lessonDrillQueue = JSON.parse(JSON.stringify(target.drills));
  drillConstructedTokens = [];
  renderCourse(document.getElementById('view'));
};

function renderLessonWorkout(container, lesson) {
  if (lessonDrillQueue.length === 0) {
    saveLessonCompleted(lesson.id);
    container.innerHTML = `
      <div style="text-align:center; padding:2rem 1rem;">
        <div class="card" style="padding:2rem 1.25rem; max-width:540px; margin:0 auto;">
          <div style="font-size:3rem; margin-bottom:0.5rem;">🎉</div>
          <h2>Урок успешно освоен!</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.45; margin:0.75rem 0 1.5rem 0;">
            Конструкция <b>«${escapeHtml(lesson.formula)}»</b> закреплена без ошибок.
          </p>
          <div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="currentLessonId = null; renderCourse(document.getElementById('view'));">
              К списку уроков
            </button>
            <button class="btn" onclick="startLesson('${lesson.id}')">Пройти снова 🔁</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const drill = lessonDrillQueue[0];
  const remaining = lessonDrillQueue.length;

  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <button class="btn" onclick="currentLessonId = null; renderCourse(document.getElementById('view'));">← Выход</button>
        <span class="lesson-badge">${lesson.level}: ${escapeHtml(lesson.title.ru)}</span>
        <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted);">Осталось: ${remaining}</span>
      </div>

      <div class="drill-progress-bar">
        <div class="drill-progress-fill" style="width: ${Math.max(10, 100 - (remaining * 15))}%;"></div>
      </div>

      <div class="card" style="padding:1.25rem;">
        <div style="font-size:0.8rem; text-transform:uppercase; font-weight:700; color:var(--accent); margin-bottom:0.4rem;">
          🧩 Конструктор фразы
        </div>
        <div style="font-size:1.1rem; font-weight:600; margin-bottom:0.25rem;">
          ${currentTargetLang === 'uz' ? escapeHtml(toUzbek2026(drill.uz)) : escapeHtml(drill.ru)}
        </div>
        <div style="font-size:0.88rem; color:var(--text-muted); font-style:italic; margin-bottom:1rem;">
          ${currentTargetLang === 'uz' ? escapeHtml(drill.ru) : escapeHtml(toUzbek2026(drill.uz))}
        </div>

        <div class="scramble-zone" id="scrambleDropzone">
          ${drillConstructedTokens.length === 0 
            ? '<span style="color:var(--text-muted); font-size:0.85rem;">Нажимайте слова в правильном порядке...</span>' 
            : drillConstructedTokens.map((w, idx) => `
                <span class="word-token placed" onclick="removeToken(${idx})">${escapeHtml(w)} ✕</span>
              `).join('')
          }
        </div>

        <div class="tokens-pool">
          ${drill.tokens.map((token) => {
            const usedCount = drillConstructedTokens.filter(t => t === token).length;
            const totalCount = drill.tokens.filter(t => t === token).length;
            const isUsed = usedCount >= totalCount;
            return `
              <button class="word-token ${isUsed ? 'selected' : ''}" 
                      onclick="addToken('${escapeHtml(token.replace(/'/g, "\\'"))}')">
                ${escapeHtml(token)}
              </button>
            `;
          }).join('')}
        </div>

        <div id="drillFeedback" class="drill-feedback"></div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.25rem; gap:0.5rem;">
          <button class="btn" onclick="resetDrillTokens()">Очистить 🔄</button>
          <button class="btn btn-primary" id="btnCheckDrill" onclick="verifyScrambleAnswer()">Проверить ✓</button>
        </div>
      </div>
    </div>
  `;
}

window.addToken = function(word) {
  drillConstructedTokens.push(word);
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => String(l.id) === String(currentLessonId)));
};

window.removeToken = function(idx) {
  drillConstructedTokens.splice(idx, 1);
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => String(l.id) === String(currentLessonId)));
};

window.resetDrillTokens = function() {
  drillConstructedTokens = [];
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => String(l.id) === String(currentLessonId)));
};

window.verifyScrambleAnswer = function() {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const lesson = lessons.find(l => String(l.id) === String(currentLessonId));
  if (!lesson || lessonDrillQueue.length === 0) return;

  const currentDrill = lessonDrillQueue[0];
  const userAnswer = drillConstructedTokens.join(' ').trim();
  const correctAnswer = currentDrill.correct.trim();
  const feedbackEl = document.getElementById('drillFeedback');
  const btnCheck = document.getElementById('btnCheckDrill');

  if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
    feedbackEl.className = 'drill-feedback feedback-success';
    feedbackEl.innerHTML = `<b>Верно!</b><br><span>${escapeHtml(correctAnswer)}</span>`;
    if (btnCheck) btnCheck.disabled = true;
    speak(correctAnswer, 'en-US');
    setTimeout(() => {
      lessonDrillQueue.shift();
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 1200);
  } else {
    feedbackEl.className = 'drill-feedback feedback-error';
    feedbackEl.innerHTML = `
      <b>Ошибка!</b> Порядок: <u>${escapeHtml(correctAnswer)}</u><br>
      <span style="font-size:0.8rem; margin-top:0.25rem; display:inline-block;">⚠️ Вопрос вернётся в конце очереди.</span>
    `;
    if (btnCheck) btnCheck.disabled = true;
    setTimeout(() => {
      const failed = lessonDrillQueue.shift();
      lessonDrillQueue.push(failed);
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 3000);
  }
};

// --- 🎯 КВИЗ (QUIZ) ---
function renderQuiz(container) {
  const words = loadWords();
  if (words.length < 4) {
    container.innerHTML = `<div class="card" style="text-align:center; padding:2rem;">Недостаточно слов в словаре.</div>`;
    return;
  }

  if (!quizQuestion) {
    const correctWord = words[Math.floor(Math.random() * words.length)];
    const options = [correctWord];
    while (options.length < 4) {
      const rand = words[Math.floor(Math.random() * words.length)];
      if (!options.some(o => o.en === rand.en)) {
        options.push(rand);
      }
    }
    options.sort(() => Math.random() - 0.5);
    quizQuestion = { correct: correctWord, options: options };
  }

  const isUzMode = currentTargetLang === 'uz';
  const promptWord = isUzMode ? toUzbek2026(quizQuestion.correct.uz) : quizQuestion.correct.en;
  const promptAudio = isUzMode ? quizQuestion.correct.uz : quizQuestion.correct.en;
  const promptLang = isUzMode ? 'uz-UZ' : 'en-US';

  container.innerHTML = `
    <div style="max-width:540px; margin:0 auto; display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="lesson-badge">🎯 ${isUzMode ? 'O\'zbek tili testi' : 'English Quiz'}</span>
        <span style="font-size:0.9rem; font-weight:700;">Серия: 🔥 ${quizStreak}</span>
      </div>

      <div class="card" style="text-align:center; padding:1.5rem 1rem; width:100%; box-sizing:border-box;">
        <span class="lesson-badge">${escapeHtml(quizQuestion.correct.level || 'A1')}</span>
        <h2 style="font-size:1.8rem; margin:0.75rem 0 0.35rem 0; word-break:break-word;">
          ${escapeHtml(promptWord)}
        </h2>
        <button class="btn" style="padding:0.35rem 0.8rem; font-size:0.85rem; margin-bottom:0.5rem;" 
                onclick="speak('${escapeHtml(promptAudio.replace(/'/g, "\\'"))}', '${promptLang}')">🔊 Произношение</button>
        
        <div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:1rem; width:100%; box-sizing:border-box;">
          ${quizQuestion.options.map((opt, i) => {
            const primaryText = escapeHtml(opt.ru.split('/')[0].trim());
            const secondaryText = isUzMode 
              ? escapeHtml(opt.en.trim()) 
              : escapeHtml(toUzbek2026(opt.uz.split('/')[0].trim()));
            return `
              <button class="btn quiz-opt-btn" onclick="handleQuizAnswer(${i}, this)" 
                      style="width:100%; box-sizing:border-box; padding:0.9rem 0.75rem; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0.25rem; border-radius:12px; border:1px solid rgba(255,255,255,0.15);">
                <div style="font-size:1.1rem; font-weight:700; color:#ffffff; line-height:1.2;">
                  ${primaryText}
                </div>
                <div style="font-size:0.92rem; font-weight:600; color:#bae6fd; line-height:1.2;">
                  ${secondaryText}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

window.handleQuizAnswer = function(chosenIdx, btnElem) {
  if (!quizQuestion) return;
  const isCorrect = quizQuestion.options[chosenIdx].en === quizQuestion.correct.en;
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (isCorrect) {
    btnElem.style.background = '#10b981';
    btnElem.style.color = '#fff';
    quizStreak++;
  } else {
    btnElem.style.background = '#ef4444';
    btnElem.style.color = '#fff';
    quizStreak = 0;
  }

  setTimeout(() => {
    quizQuestion = null;
    renderQuiz(document.getElementById('view'));
  }, 1100);
};

// --- 🎴 КАРТОЧКИ (FLASHCARDS) ---
function renderFlashcards(container) {
  const allWords = loadWords();
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  fcFilteredWords = fcLevel === 'ALL' 
    ? allWords 
    : allWords.filter(w => (w.level || '').toUpperCase() === fcLevel);

  if (fcFilteredWords.length === 0) {
    container.innerHTML = `
      <div style="max-width:540px; margin:0 auto;">
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap; margin-bottom:1rem;">
          ${levels.map(l => `<button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>`).join('')}
        </div>
        <div class="card" style="padding:2rem; text-align:center;">В выбранном уровне нет слов.</div>
      </div>
    `;
    return;
  }

  if (fcIndex >= fcFilteredWords.length) fcIndex = 0;
  if (fcIndex < 0) fcIndex = fcFilteredWords.length - 1;

  const word = fcFilteredWords[fcIndex];
  const isUzMode = currentTargetLang === 'uz';

  container.innerHTML = `
    <div style="max-width:540px; margin:0 auto; display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
          ${levels.map(l => `<button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>`).join('')}
        </div>
        <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">${fcIndex + 1} / ${fcFilteredWords.length}</div>
      </div>

      <div class="card" onclick="toggleFcFlip()" 
           style="min-height:280px; display:flex; flex-direction:column; justify-content:space-between; cursor:pointer; padding:1.5rem; text-align:center; user-select:none; border:2px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="lesson-badge">${escapeHtml(word.level || 'A1')}</span>
          <span style="font-size:0.8rem; color:var(--text-muted);">
            ${!fcFlipped ? (isUzMode ? 'Лицо (UZ)' : 'Лицо (EN)') : 'Оборот (Перевод)'}
          </span>
        </div>

        <div style="margin:2rem 0;">
          ${!fcFlipped ? `
            <div style="font-size:2.2rem; font-weight:700; word-break:break-word;">
              ${isUzMode ? escapeHtml(toUzbek2026(word.uz)) : escapeHtml(word.en)}
            </div>
            <div style="font-size:0.9rem; color:var(--text-muted); margin-top:0.5rem;">
              ${escapeHtml(word.category || 'общее')}
            </div>
          ` : `
            <div style="font-size:1.6rem; font-weight:700; color:var(--text); word-break:break-word;">
              ${escapeHtml(word.ru)}
            </div>
            <div style="font-size:1.35rem; color:var(--accent); margin-top:0.6rem; word-break:break-word; font-style:italic;">
              ${isUzMode ? escapeHtml(word.en) : escapeHtml(toUzbek2026(word.uz))}
            </div>
          `}
        </div>

        <div style="font-size:0.82rem; color:var(--text-muted);">
          ${!fcFlipped ? 'Нажмите, чтобы перевернуть 👆' : 'Нажмите, чтобы вернуть 👆'}
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <button class="btn" onclick="prevFcWord(event)">◀ Назад</button>
        <button class="btn btn-primary" onclick="speakFcCurrent(event, '${isUzMode ? escapeHtml(word.uz.replace(/'/g, "\\'")) : escapeHtml(word.en.replace(/'/g, "\\'"))}', '${isUzMode ? 'uz-UZ' : 'en-US'}')">
          🔊 Озвучить (${isUzMode ? 'UZ' : 'EN'})
        </button>
        <button class="btn" onclick="nextFcWord(event)">Вперёд ▶</button>
      </div>
    </div>
  `;
}

window.toggleFcFlip = function() {
  fcFlipped = !fcFlipped;
  renderFlashcards(document.getElementById('view'));
};

window.setFcLevel = function(lvl) {
  fcLevel = lvl;
  fcIndex = 0;
  fcFlipped = false;
  renderFlashcards(document.getElementById('view'));
};

window.nextFcWord = function(e) {
  if (e) e.stopPropagation();
  fcFlipped = false;
  fcIndex++;
  renderFlashcards(document.getElementById('view'));
};

window.prevFcWord = function(e) {
  if (e) e.stopPropagation();
  fcFlipped = false;
  fcIndex--;
  renderFlashcards(document.getElementById('view'));
};

window.speakFcCurrent = function(e, text, lang) {
  if (e) e.stopPropagation();
  speak(text, lang);
};

// ===========================================
// МОДУЛЬ: ДИАЛОГИ И СИТУАЦИИ (SITUATIONS)
// ===========================================
let currentSitFilter = 'all';
let currentSitId = null;
let sitTranslationsVisible = false;
let sitLineLangOverrides = {};

function renderSituations() {
  const view = document.getElementById('view');
  if (!view) return;
  const sits = typeof SITUATIONS_DATA !== 'undefined' ? SITUATIONS_DATA : [];
  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const filtered = currentSitFilter === 'all' 
    ? sits 
    : sits.filter(s => (s.level || 'A1').toUpperCase() === currentSitFilter.toUpperCase());

  view.innerHTML = `
    <div class="view-header" style="margin-bottom:14px;">
      <h2 style="margin:0 0 4px 0; font-size:1.4rem;">🎭 Диалоги и ситуации</h2>
      <p style="margin:0; opacity:0.8; font-size:0.9rem;">
        Живое общение и разговорная речь (A1–C2)
      </p>
    </div>

    <div style="display:flex; gap:6px; overflow-x:auto; padding:4px 2px 12px 2px; margin-bottom:12px; scrollbar-width:none;">
      ${levels.map(lvl => `
        <button class="btn btn-sm ${currentSitFilter === lvl ? 'btn-primary' : 'btn-outline'}" 
                onclick="filterSituations('${lvl}')" 
                style="white-space:nowrap; border-radius:18px; padding:5px 14px; font-weight:600;">
          ${lvl === 'all' ? 'Все уровни' : lvl}
        </button>
      `).join('')}
    </div>

    <div style="display:flex; flex-direction:column; gap:12px;">
      ${filtered.length === 0 ? `
        <div class="card text-center" style="padding:32px 16px;">
          <p style="margin:0; opacity:0.7;">В этой категории пока нет диалогов.</p>
        </div>
      ` : filtered.map(sit => {
        const titleText = (sit.title && typeof sit.title === 'object')
          ? (sit.title.ru || sit.title.uz || sit.title.en)
          : (sit.title || 'Ситуация');
        const linesCount = (sit.dialog || sit.lines || []).length;
        return `
          <div class="card" style="padding:16px; border-radius:14px; display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge" style="background:#2563eb; color:#fff; font-weight:700; padding:3px 10px; border-radius:8px; font-size:0.75rem;">
                ${sit.level || 'A1'}
              </span>
              <span style="font-size:0.8rem; opacity:0.65;">
                ${linesCount} ${linesCount === 1 ? 'реплика' : (linesCount < 5 ? 'реплики' : 'реплик')}
              </span>
            </div>
            
            <div style="font-weight:600; font-size:1.05rem; line-height:1.35;">
              ${escapeHtml(toUzbek2026(titleText))}
            </div>
            <button class="btn btn-primary" onclick="openSituation('${sit.id}')" 
                    style="width:100%; border-radius:10px; padding:10px; font-weight:600; margin-top:4px;">
              Открыть диалог ▶
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function filterSituations(lvl) {
  currentSitFilter = lvl;
  renderSituations();
}

function openSituation(id) {
  currentSitId = id;
  sitTranslationsVisible = false;
  sitLineLangOverrides = {};
  renderSituationDetail(id);
}

function renderSituationDetail(id) {
  const view = document.getElementById('view');
  if (!view) return;
  const sits = typeof SITUATIONS_DATA !== 'undefined' ? SITUATIONS_DATA : [];
  const sit = sits.find(s => s.id === id);
  if (!sit) {
    view.innerHTML = `
      <div class="card text-center" style="padding:24px;">
        <p>Диалог не найден.</p>
        <button class="btn btn-primary" onclick="renderSituations()">← Все ситуации</button>
      </div>
    `;
    return;
  }

  const lines = sit.dialog || sit.lines || [];
  const isUzTarget = currentTargetLang === 'uz';

  view.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px;">
      <button class="btn btn-primary" onclick="renderSituations()" 
              style="padding:8px 14px; border-radius:10px; font-weight:600; font-size:0.9rem;">
        ← Все ситуации
      </button>
      <div style="display:flex; gap:6px; align-items:center;">
        <span class="badge" style="background:#2563eb; color:#fff; font-weight:700; padding:4px 10px; border-radius:8px; font-size:0.8rem;">
          ${sit.level || 'A1'}
        </span>
        <span class="badge" style="background:rgba(255,255,255,0.08); padding:4px 8px; border-radius:8px; font-size:0.75rem; opacity:0.8;">
          ${sit.id} · ${lines.length} реплик
        </span>
      </div>
    </div>

    <div style="margin-bottom:16px;">
      <button class="btn btn-primary" onclick="toggleSitTranslations()" 
              style="width:100%; border-radius:10px; padding:9px 14px; font-size:0.9rem; font-weight:600;">
        ${sitTranslationsVisible ? 'Скрыть перевод 🙈' : 'Показать перевод 👁️'}
      </button>
    </div>

    <div style="display:flex; flex-direction:column; gap:14px; margin-bottom:30px;">
      ${lines.map((line, idx) => {
        const isUser = line.speaker === 'You' || line.speaker === 'Anna' || line.isUser;
        const uzText = toUzbek2026(line.uz || line.textUz || line.uzbek || '');
        const enText = line.en || line.textEn || line.text || '';
        const ruText = line.ru || line.translation || line.textRu || '';
        const activeLang = sitLineLangOverrides[idx] || (isUzTarget ? 'uz' : 'en');

        let mainDisplayText = '';
        if (activeLang === 'uz') {
          mainDisplayText = uzText || enText || ruText || '...';
        } else {
          mainDisplayText = enText || uzText || ruText || '...';
        }

        return `
          <div style="display:flex; flex-direction:column; align-items:${isUser ? 'flex-end' : 'flex-start'};">
            <span style="font-size:0.75rem; opacity:0.65; margin-bottom:3px; padding:0 4px;">
              ${escapeHtml(line.speaker || (isUser ? 'You' : 'Speaker'))}
            </span>
            <div style="
              max-width:85%;
              background:${isUser ? '#1e3a8a' : '#1e293b'};
              border:${isUser ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)'};
              color:#ffffff;
              padding:12px 14px;
              border-radius:${isUser ? '16px 16px 2px 16px' : '16px 16px 16px 2px'};
              font-size:0.98rem;
              line-height:1.45;
              word-break:break-word;
              box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            ">
              <div id="sit-bubble-text-${idx}" style="font-weight:500;">
                ${escapeHtml(mainDisplayText)}
              </div>
              <div id="sit-trans-${idx}" style="
                display:${sitTranslationsVisible ? 'block' : 'none'}; 
                margin-top:8px; 
                padding-top:8px; 
                border-top:1px solid rgba(255,255,255,0.15); 
                font-size:0.85rem; 
                line-height:1.35; 
                opacity:0.9;
              ">
                ${ruText ? `<div style="color:#93c5fd;">🇷🇺 ${escapeHtml(ruText)}</div>` : ''}
                ${(activeLang === 'uz' && enText) ? `<div style="opacity:0.8; margin-top:3px;">🇬🇧 ${escapeHtml(enText)}</div>` : ''}
                ${(activeLang === 'en' && uzText) ? `<div style="opacity:0.8; margin-top:3px;">🇺🇿 ${escapeHtml(uzText)}</div>` : ''}
              </div>
            </div>
            <div style="display:flex; gap:6px; margin-top:5px; padding:0 2px;">
              <button class="btn btn-sm ${activeLang === 'uz' ? 'btn-primary' : 'btn-outline'}" 
                      onclick="switchLineLanguage(${idx}, 'uz')"
                      style="padding:3px 9px; font-size:0.75rem; border-radius:8px;">
                ${activeLang === 'uz' ? '🔊 UZ' : 'UZ'}
              </button>
              <button class="btn btn-sm ${activeLang === 'en' ? 'btn-primary' : 'btn-outline'}" 
                      onclick="switchLineLanguage(${idx}, 'en')"
                      style="padding:3px 9px; font-size:0.75rem; border-radius:8px;">
                ${activeLang === 'en' ? '🔊 EN' : 'EN'}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function toggleSitTranslations() {
  sitTranslationsVisible = !sitTranslationsVisible;
  if (currentSitId) {
    renderSituationDetail(currentSitId);
  }
}

function switchLineLanguage(lineIdx, lang) {
  sitLineLangOverrides[lineIdx] = lang;
  const sits = typeof SITUATIONS_DATA !== 'undefined' ? SITUATIONS_DATA : [];
  const sit = sits.find(s => s.id === currentSitId);
  if (sit) {
    const lines = sit.dialog || sit.lines || [];
    const line = lines[lineIdx];
    if (line) {
      const textToSpeak = lang === 'uz' 
        ? toUzbek2026(line.uz || line.textUz || line.uzbek || '') 
        : (line.en || line.textEn || line.text || '');
      
      if (textToSpeak) {
        speak(textToSpeak, lang === 'uz' ? 'uz-UZ' : 'en-US');
      }
    }
  }
  renderSituationDetail(currentSitId);
}

// --- 🎙️ РЕЧЬ (PRONUNCIATION) ---
function renderPronunciation(container) {
  const words = loadWords();
  const sampleWords = words.slice(0, 25);
  container.innerHTML = `
    <div style="max-width:720px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">🎙️ Аудио-лаборатория речи</h2>
        <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">
          Тренируйте правильное произношение и слуховое восприятие для экзаменов
        </p>
      </div>
      <div class="card" style="padding:1.25rem;">
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${sampleWords.map(w => {
            const uzWord = toUzbek2026(w.uz);
            return `
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; padding:0.6rem 0; border-bottom:1px solid var(--border);">
                <div style="min-width:140px;">
                  <span style="font-weight:700; font-size:1.05rem;">
                    ${currentTargetLang === 'uz' ? escapeHtml(uzWord) : escapeHtml(w.en)}
                  </span>
                  <span style="font-size:0.75rem; color:var(--text-muted); margin-left:0.3rem;">[${escapeHtml(w.level || 'A1')}]</span>
                  <div style="font-size:0.82rem; color:var(--text-muted);">
                    ${escapeHtml(w.ru)} | <b style="color:var(--text);">${currentTargetLang === 'uz' ? escapeHtml(w.en) : escapeHtml(uzWord)}</b>
                  </div>
                </div>
                <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                  <button class="btn" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 0.75)">0.75x 🐢</button>
                  <button class="btn btn-primary" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 1.0)">1.0x 🇬🇧</button>
                  <button class="btn" style="border-color:var(--accent);" onclick="speak('${escapeHtml(uzWord.replace(/'/g, "\\'"))}', 'uz-UZ', 1.0)">1.0x 🇺🇿</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- 📖 СЛОВАРЬ (DICTIONARY) ---
function renderDictionary(container) {
  const words = loadWords();
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  
  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 style="margin:0; font-size:1.4rem;">📖 Словарь</h2>
          <span id="dictCounter" style="font-size:0.82rem; color:var(--text-muted);">Всего слов: ${words.length}</span>
        </div>
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
          ${levels.map(l => `<button class="pill ${dictLevelFilter === l ? 'active' : ''}" onclick="setDictLevel('${l}')">${l}</button>`).join('')}
        </div>
      </div>
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <input type="text" id="dictSearchInput" class="input-text" placeholder="Поиск слова или категории..." 
               value="${escapeHtml(dictSearchQuery)}" oninput="handleDictSearch(this.value)" 
               style="flex:1; min-width:180px; box-sizing:border-box;" />
        <input type="file" id="dictCsvFileInput" accept=".csv" style="display:none;" onchange="handleCSVImport(event)" />
        <input type="file" id="dictJsonFileInput" accept=".json" style="display:none;" onchange="handleSmartJSONImport(event)" />
        <button class="btn btn-primary" onclick="document.getElementById('dictCsvFileInput').click()">Импорт CSV 📥</button>
        <button class="btn" onclick="document.getElementById('dictJsonFileInput').click()">Импорт JSON 📥</button>
        <button class="btn" onclick="exportWordsCSV()">Экспорт CSV 📤</button>
      </div>
      <div class="card" style="padding:0; width:100%; overflow:hidden; box-sizing:border-box;">
        <div style="overflow-x:auto; -webkit-overflow-scrolling:touch; width:100%;">
          <table style="width:100%; min-width:560px; border-collapse:collapse; font-size:0.88rem; text-align:left;">
            <thead>
              <tr style="border-bottom:1px solid var(--border); background:var(--panel-subtle);">
                <th style="padding:0.65rem 0.85rem;">Ур.</th>
                <th style="padding:0.65rem 0.85rem;">English</th>
                <th style="padding:0.65rem 0.85rem;">Русский</th>
                <th style="padding:0.65rem 0.85rem;">O'zbekcha (2026)</th>
                <th style="padding:0.65rem 0.85rem;">Аудио</th>
              </tr>
            </thead>
            <tbody id="dictTableBody"></tbody>
          </table>
        </div>
        <div id="dictTableNotice" style="text-align:center; padding:0.6rem; font-size:0.8rem; color:var(--text-muted);"></div>
      </div>
    </div>
  `;
  updateDictRowsOnly();
}

function updateDictRowsOnly() {
  const tbody = document.getElementById('dictTableBody');
  const counter = document.getElementById('dictCounter');
  const notice = document.getElementById('dictTableNotice');
  if (!tbody) return;
  const words = loadWords();
  const q = dictSearchQuery.toLowerCase().trim();
  
  const filtered = words.filter(w => {
    const matchLvl = dictLevelFilter === 'ALL' || (w.level || '').toUpperCase() === dictLevelFilter;
    return matchLvl && (!q || 
      (w.en && w.en.toLowerCase().includes(q)) ||
      (w.ru && w.ru.toLowerCase().includes(q)) ||
      (w.uz && w.uz.toLowerCase().includes(q)) ||
      (w.category && w.category.toLowerCase().includes(q)));
  });

  if (counter) {
    counter.textContent = `Найдено: ${filtered.length} из ${words.length}`;
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--text-muted);">Ничего не найдено</td></tr>`;
    if (notice) notice.textContent = '';
    return;
  }

  const slice = filtered.slice(0, 150);
  tbody.innerHTML = slice.map(w => {
    const uzWord = toUzbek2026(w.uz);
    return `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:0.55rem 0.85rem;"><span class="lesson-badge">${escapeHtml(w.level || 'A1')}</span></td>
        <td style="padding:0.55rem 0.85rem; font-weight:600;">${escapeHtml(w.en)}</td>
        <td style="padding:0.55rem 0.85rem;">${escapeHtml(w.ru)}</td>
        <td style="padding:0.55rem 0.85rem; color:var(--text-muted);">${escapeHtml(uzWord)}</td>
        <td style="padding:0.55rem 0.85rem; white-space:nowrap;">
          <button class="btn" style="padding:0.2rem 0.5rem; font-size:0.75rem;" 
                  onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}')">🇬🇧</button>
          <button class="btn" style="padding:0.2rem 0.5rem; font-size:0.75rem;" 
                  onclick="speak('${escapeHtml(uzWord.replace(/'/g, "\\'"))}', 'uz-UZ')">🇺🇿</button>
        </td>
      </tr>
    `;
  }).join('');

  if (notice) {
    notice.textContent = filtered.length > 150 
      ? 'Показаны первые 150 совпадений. Уточните запрос в поиске для отображения остальных.' 
      : '';
  }
}

window.handleDictSearch = function(val) {
  dictSearchQuery = val;
  updateDictRowsOnly();
};

window.setDictLevel = function(lvl) {
  dictLevelFilter = lvl;
  renderDictionary(document.getElementById('view'));
};

// --- 🔁 ПОВТОР (REVIEW / SRS) ---
window.insertCharSrs = function(char) {
  const input = document.getElementById('srsInput');
  if (!input) return;
  const start = input.selectionStart || input.value.length;
  const end = input.selectionEnd || input.value.length;
  const val = input.value;
  input.value = val.substring(0, start) + char + val.substring(end);
  input.selectionStart = input.selectionEnd = start + char.length;
  input.focus();
};

function renderReview(container) {
  const words = loadWords();
  if (words.length === 0) {
    container.innerHTML = `<div class="card" style="text-align:center; padding:2rem;">Словарь пуст.</div>`;
    return;
  }

  if (!srsCurrentCard) {
    srsCurrentCard = words[Math.floor(Math.random() * words.length)];
  }

  const isUzMode = currentTargetLang === 'uz';
  const cardPrompt = isUzMode ? toUzbek2026(srsCurrentCard.uz) : srsCurrentCard.en;
  const audioText = isUzMode ? srsCurrentCard.uz : srsCurrentCard.en;
  const audioLang = isUzMode ? 'uz-UZ' : 'en-US';
  const showUzKeyboard = !isUzMode;
  const uzLetters = ['ö', 'ğ', 'ş', 'ç', 'Ö', 'Ğ', 'Ş', 'Ç'];

  container.innerHTML = `
    <div style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div class="card" style="padding:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="lesson-badge">${escapeHtml(srsCurrentCard.level || 'A1')}</span>
          <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(srsCurrentCard.category || 'общее')}</span>
        </div>
        <div style="text-align:center; margin:1.5rem 0;">
          <div style="font-size:1.8rem; font-weight:700;">${escapeHtml(cardPrompt)}</div>
          <button class="btn" style="margin-top:0.5rem; padding:0.25rem 0.6rem; font-size:0.85rem;" 
                  onclick="speak('${escapeHtml(audioText.replace(/'/g, "\\'"))}', '${audioLang}')">🔊 Слушать</button>
        </div>
        <form onsubmit="handleReviewSubmit(event)">
          <label style="font-size:0.85rem; color:var(--text-muted); display:block; margin-bottom:0.4rem;">
            ${isUzMode ? 'Введите перевод на русский или английский:' : 'Введите перевод на русский или узбекский (2026):'}
          </label>
          <input type="text" id="srsInput" class="input-text" autocomplete="off" autofocus 
                 placeholder="Введите перевод..." style="width:100%; box-sizing:border-box; margin-bottom:${showUzKeyboard ? '0.5rem' : '1rem'};" />
          
          ${showUzKeyboard ? `
            <div style="display:flex; gap:5px; justify-content:center; flex-wrap:wrap; margin-bottom:1rem;">
              ${uzLetters.map(ch => `
                <button type="button" class="btn" style="padding:5px 12px; font-weight:700; font-size:1.05rem; border-radius:8px;" 
                        onclick="insertCharSrs('${ch}')">${ch}</button>
              `).join('')}
            </div>
          ` : ''}

          <div id="srsResult" style="display:none; padding:0.75rem; border-radius:0.5rem; margin-bottom:1rem; font-size:0.88rem;"></div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn" onclick="nextReviewCard()">Пропустить ↷</button>
            <button type="submit" class="btn btn-primary" id="srsSubmitBtn">Проверить ✓</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.handleReviewSubmit = function(e) {
  e.preventDefault();
  const input = document.getElementById('srsInput');
  const res = document.getElementById('srsResult');
  const btn = document.getElementById('srsSubmitBtn');
  if (!input || !res || !srsCurrentCard) return;

  const val = input.value.trim();
  if (!val) return;

  const isRuMatch = matchAnswer(val, srsCurrentCard.ru);
  const isUzMatch = matchAnswer(val, srsCurrentCard.uz);
  const isEnMatch = matchAnswer(val, srsCurrentCard.en);

  res.style.display = 'block';
  if (isRuMatch || isUzMatch || isEnMatch) {
    res.style.background = 'rgba(16, 185, 129, 0.15)';
    res.style.color = '#10b981';
    res.innerHTML = `<b>Верно!</b><br>EN: ${escapeHtml(srsCurrentCard.en)}<br>RU: ${escapeHtml(srsCurrentCard.ru)}<br>UZ: ${escapeHtml(toUzbek2026(srsCurrentCard.uz))}`;
  } else {
    res.style.background = 'rgba(239, 68, 68, 0.12)';
    res.style.color = '#ef4444';
    res.innerHTML = `<b>Ошибка!</b><br>EN: <b>${escapeHtml(srsCurrentCard.en)}</b><br>RU: <b>${escapeHtml(srsCurrentCard.ru)}</b><br>UZ: <b>${escapeHtml(toUzbek2026(srsCurrentCard.uz))}</b>`;
  }

  btn.innerText = 'Далее ▶';
  btn.onclick = function() { nextReviewCard(); };
  input.disabled = true;
};

window.nextReviewCard = function() {
  srsCurrentCard = null;
  renderReview(document.getElementById('view'));
};

// --- ✏️ РЕДАКТОР (EDITOR) ---
function renderEditor(container) {
  container.innerHTML = `
    <div style="max-width:600px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">✏️ Редактор словаря</h2>
        <p style="color:var(--text-muted); font-size:0.85rem; margin:0;">
          Добавление новых терминов (узбекский автоматически адаптируется под стандарт 2026 г.)
        </p>
      </div>
      <div class="card" style="padding:1.25rem;">
        <form onsubmit="handleAddNewWord(event)">
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">English *</label>
            <input type="text" id="newWordEn" class="input-text" required placeholder="e.g. implementation" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">Русский перевод *</label>
            <input type="text" id="newWordRu" class="input-text" required placeholder="e.g. внедрение / реализация" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">O'zbekcha *</label>
            <input type="text" id="newWordUz" class="input-text" required placeholder="e.g. amalga oşiriş (2026)" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1.25rem;">
            <div>
              <label style="font-size:0.85rem; font-weight:600;">Уровень</label>
              <select id="newWordLevel" class="input-text" style="width:100%; box-sizing:border-box; margin-top:0.25rem;">
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="C1" selected>C1</option>
                <option value="C2">C2</option>
              </select>
            </div>
            <div>
              <label style="font-size:0.85rem; font-weight:600;">Категория</label>
              <input type="text" id="newWordCat" class="input-text" placeholder="наука, право..." style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Сохранить слово ✓</button>
        </form>
      </div>
    </div>
  `;
}

window.handleAddNewWord = function(e) {
  e.preventDefault();
  const en = document.getElementById('newWordEn').value.trim();
  const ru = document.getElementById('newWordRu').value.trim();
  const uz = toUzbek2026(document.getElementById('newWordUz').value.trim());
  const level = document.getElementById('newWordLevel').value;
  const category = document.getElementById('newWordCat').value.trim() || 'общее';

  if (!en || !ru || !uz) return;

  const words = loadWords();
  const normKey = normalize(en);
  const existingIdx = words.findIndex(w => normalize(w.en) === normKey);

  if (existingIdx >= 0) {
    words[existingIdx] = { ...words[existingIdx], en, ru, uz, level, category };
  } else {
    words.unshift({ en, ru, uz, level, category });
  }

  saveWords(words);
  alert(`Слово «${en}» сохранено!`);
  navigate('dictionary');
};

// --- 💾 ДАННЫЕ (DATA) ---
function renderData(container) {
  container.innerHTML = `
    <div style="max-width:640px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <h2>💾 Управление данными</h2>
      
      <div class="card" style="padding:1.25rem;">
        <h3 style="margin:0 0 0.5rem 0; font-size:1.1rem;">Тема оформления</h3>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          <button class="pill ${currentTheme === 'auto' ? 'active' : ''}" onclick="applyTheme('auto')">🌓 Системная</button>
          <button class="pill ${currentTheme === 'light' ? 'active' : ''}" onclick="applyTheme('light')">☀️ Светлая</button>
          <button class="pill ${currentTheme === 'dark' ? 'active' : ''}" onclick="applyTheme('dark')">🌙 Тёмная</button>
        </div>
      </div>

      <div class="card" style="padding:1.25rem;">
        <h3 style="margin:0 0 0.5rem 0; font-size:1.1rem;">Синхронизация словаря</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Если на GitHub был загружен обновленный data-words.js, нажмите для объединения без сброса вашего прогресса:
        </p>
        <button class="btn btn-primary" style="width:100%; margin-bottom:0.5rem;" onclick="forceSyncWithStarter()">
          🔄 Принудительно объединить с data-words.js
        </button>
      </div>

      <div class="card" style="padding:1.25rem;">
        <h3 style="margin:0 0 0.5rem 0; font-size:1.1rem;">Умный импорт и экспорт</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Загрузите CSV или JSON. Движок сам очистит мусор и переведёт узбекский на стандарт 2026 года:
        </p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="file" id="smartJsonInput" accept=".json" style="display:none;" onchange="handleSmartJSONImport(event)" />
          <input type="file" id="dataCsvInput" accept=".csv" style="display:none;" onchange="handleCSVImport(event)" />
          <button class="btn btn-primary" onclick="document.getElementById('dataCsvInput').click()">
            Загрузить CSV 📥
          </button>
          <button class="btn" onclick="document.getElementById('smartJsonInput').click()">
            Загрузить JSON 📥
          </button>
          <button class="btn" onclick="downloadCleanStarterJS()">
            Скачать чистый data-words.js 📦
          </button>
        </div>
      </div>

      <div class="card" style="padding:1.25rem; border-color:rgba(239, 68, 68, 0.4);">
        <h3 style="margin:0 0 0.5rem 0; color:#ef4444; font-size:1.1rem;">Сброс данных</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Сброс полностью очистит LocalStorage и вернёт стартовую базу.
        </p>
        <button class="btn" style="border-color:#ef4444; color:#ef4444;" onclick="resetAllProgress()">
          Сбросить локальные данные ⚠️
        </button>
      </div>
    <div class="card" style="margin-top:1.25rem;">
      <h3 style="margin-bottom:0.5rem;">🔊 Офлайн-озвучка узбекского языка</h3>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1rem;">
        Скачайте живой голос диктора по уровням, чтобы слова звучали чисто без интернета.
      </p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;margin-bottom:1rem;">
        <button class="btn btn-secondary" onclick="startAudioDownload('A1')">A1</button>
        <button class="btn btn-secondary" onclick="startAudioDownload('A2')">A2</button>
        <button class="btn btn-secondary" onclick="startAudioDownload('B1')">B1</button>
        <button class="btn btn-secondary" onclick="startAudioDownload('B2')">B2</button>
        <button class="btn btn-secondary" onclick="startAudioDownload('C1')">C1</button>
        <button class="btn btn-secondary" onclick="startAudioDownload('C2')">C2</button>
      </div>
      <div id="audioDownloadProgress" style="display:none;margin-bottom:1rem;background:rgba(0,0,0,0.2);border-radius:0.5rem;padding:0.75rem;">
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:0.35rem;">
          <span id="audioProgressText">Загрузка...</span>
          <span id="audioProgressPercent">0%</span>
        </div>
        <div style="background:#334155;height:8px;border-radius:4px;overflow:hidden;">
          <div id="audioProgressBar" style="background:#0284c7;height:100%;width:0%;transition:width 0.2s;"></div>
        </div>
        <button class="btn btn-danger btn-sm" style="margin-top:0.6rem;width:100%;" onclick="stopAudioDownload()">Остановить</button>
      </div>
      <button class="btn btn-outline" style="width:100%;font-size:0.8rem;" onclick="clearAudioCache()">🗑️ Очистить кэш озвучки</button>
    </div>
    </div>
  `;
}

// 7. ОБРАБОТЧИКИ ИМПОРТА И ЭКСПОРТА
window.forceSyncWithStarter = function() {
  const starter = getFreshStarter();
  if (!starter || starter.length === 0) {
    alert('Файл data-words.js пуст или ещё загружается.');
    return;
  }
  const current = loadWords();
  const map = new Map();

  // Добавляем слова из starter (data-words.js)
  starter.forEach(w => {
    if (w && w.en) {
      map.set(normalize(w.en), {
        en: String(w.en).trim(),
        ru: String(w.ru || '').trim(),
        uz: toUzbek2026(String(w.uz || '')).trim(),
        level: (w.level || 'A1').toUpperCase().trim(),
        category: String(w.category || 'общее').trim()
      });
    }
  });

  // Накладываем текущие локальные
  current.forEach(w => {
    if (w && w.en) {
      const k = normalize(w.en);
      if (map.has(k)) {
        map.set(k, { ...w, ...map.get(k) });
      } else {
        map.set(k, w);
      }
    }
  });

  const merged = Array.from(map.values());
  saveWords(merged);
  alert(`Синхронизация успешна! В базе теперь: ${merged.length} слов.`);
  navigate('dictionary');
};

window.handleSmartJSONImport = function(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      let rawData = JSON.parse(evt.target.result);
      let wordList = [];
      if (Array.isArray(rawData)) {
        wordList = rawData;
      } else if (rawData && Array.isArray(rawData.words)) {
        wordList = rawData.words;
      } else if (typeof rawData === 'object' && rawData !== null) {
        for (const k of Object.keys(rawData)) {
          if (Array.isArray(rawData[k])) {
            wordList = rawData[k];
            break;
          }
        }
      }

      if (!wordList || wordList.length === 0) {
        alert('В JSON файле не найден массив слов.');
        return;
      }

      const existing = loadWords();
      const map = new Map();
      existing.forEach(w => map.set(normalize(w.en), w));

      let importedCount = 0;
      wordList.forEach(item => {
        if (item && item.en && (item.ru || item.uz)) {
          const key = normalize(item.en);
          const prev = map.get(key) || {};
          map.set(key, {
            ...prev,
            en: String(item.en).trim(),
            ru: String(item.ru || '').trim(),
            uz: toUzbek2026(String(item.uz || item.uzb || '')).trim(),
            level: (item.level || 'A1').toUpperCase().trim(),
            category: (item.category || 'общее').trim()
          });
          importedCount++;
        }
      });

      const updated = Array.from(map.values());
      saveWords(updated);
      alert(`Готово! Обработано ${importedCount} слов без мусора и дублей. Всего в базе: ${updated.length}.`);
      navigate('dictionary');
    } catch (err) {
      alert('Ошибка при чтении JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
};

window.handleCSVImport = function(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const text = evt.target.result;
      const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length < 2) return;

      const existing = loadWords();
      const map = new Map();
      existing.forEach(w => map.set(normalize(w.en), w));

      let added = 0;
      for (let i = 1; i < lines.length; i++) {
        const row = parseCSVLine(lines[i]);
        if (row && row.length >= 3) {
          const en = row[0].replace(/^"|"$/g, '').trim();
          const ru = row[1].replace(/^"|"$/g, '').trim();
          const uz = toUzbek2026(row[2].replace(/^"|"$/g, '').trim());
          const level = (row[3] || 'A1').replace(/^"|"$/g, '').trim().toUpperCase();
          const category = (row[4] || 'общее').replace(/^"|"$/g, '').trim();

          if (en && ru) {
            const key = normalize(en);
            const prev = map.get(key) || {};
            map.set(key, {
              ...prev,
              en,
              ru,
              uz,
              level,
              category
            });
            added++;
          }
        }
      }

      const updated = Array.from(map.values());
      saveWords(updated);
      alert(`CSV успешно импортирован! Добавлено/обновлено: ${added}. Всего: ${updated.length}.`);
      navigate('dictionary');
    } catch (err) {
      alert('Ошибка импорта CSV: ' + err.message);
    }
  };
  reader.readAsText(file);
};

window.downloadCleanStarterJS = function() {
  const words = loadWords();
  const cleanArray = words.map(w => ({
    en: String(w.en || '').trim().replace(/\s+/g, ' '),
    ru: String(w.ru || '').trim().replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' '),
    uz: toUzbek2026(String(w.uz || '').trim().replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ')),
    level: (w.level || 'A1').toUpperCase().trim(),
    category: String(w.category || 'общее').trim()
  }));

  const jsContent = `// data-words.js — Чистая академическая база Lingua Master (2026 Uzbek Reform)\n` +
                    `window.LINGUA_STARTER_WORDS = ${JSON.stringify(cleanArray, null, 2)};\n`;

  const blob = new Blob([jsContent], { type: 'text/javascript;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data-words.js';
  a.click();
};

window.exportWordsCSV = function() {
  const words = loadWords();
  let csv = 'en,ru,uz,level,category\n';
  words.forEach(w => {
    const cleanEn = String(w.en || '').trim();
    const cleanRu = String(w.ru || '').trim().replace(/\s*\/\s*/g, '/');
    const cleanUz = toUzbek2026(String(w.uz || '').trim().replace(/\s*\/\s*/g, '/'));
    const cleanLvl = (w.level || 'A1').toUpperCase().trim();
    const cleanCat = String(w.category || 'общее').trim();

    const row = [cleanEn, cleanRu, cleanUz, cleanLvl, cleanCat].map(f => `"${f.replace(/"/g, '""')}"`);
    csv += row.join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `lingua_words_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
};

window.resetAllProgress = function() {
  if (!confirm('Вы точно хотите сбросить прогресс и вернуться к исходному data-words.js?')) return;
  try {
    localStorage.removeItem('lingua-words-v1');
    localStorage.removeItem('lingua-lessons-mastery');
    saveWords(getFreshStarter());
    alert('База возвращена к начальному состоянию.');
    navigate('home');
  } catch(e) {
    alert('Ошибка: ' + e);
  }
};

// ==========================================
// 8. РОУТЕР
// ==========================================
const routes = {
  home: renderHome,
  course: renderCourse,
  quiz: renderQuiz,
  flashcards: renderFlashcards,
  situations: renderSituations,
  pronunciation: renderPronunciation,
  dictionary: renderDictionary,
  review: renderReview,
  editor: renderEditor,
  data: renderData
};

function navigate(page) {
  if (!routes[page]) page = 'home';
  currentPage = page;
  document.querySelectorAll('button[data-page]').forEach(btn => {
    if (btn.getAttribute('data-page') === page) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  const view = document.getElementById('view');
  if (view) {
    routes[page](view);
  }
  syncHeaderControls();
}

// 9. СТАРТ ПРИЛОЖЕНИЯ
document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('button[data-page]');
    if (target) {
      const p = target.getAttribute('data-page');
      if (p) navigate(p);
    }
  });
  syncHeaderControls();
  navigate('home');
});

// === ЛОГИКА ПАКЕТНОЙ ЗАГРУЗКИ АУДИО В ОФЛАЙН ===
let isAudioDownloading = false;

window.startAudioDownload = async function(level) {
  if (isAudioDownloading) {
    alert('Загрузка уже идёт!');
    return;
  }
  const allWords = loadWords();
  const targetWords = allWords.filter(w => (w.level || 'A1').toUpperCase() === level.toUpperCase() && w.uz);
  if (!targetWords.length) {
    alert(`Слов уровня ${level} не найдено.`);
    return;
  }
  if (!confirm(`Скачать озвучку для ${targetWords.length} слов уровня ${level}? Это займет около 1–2 минут.`)) return;

  isAudioDownloading = true;
  const box = document.getElementById('audioDownloadProgress');
  const bar = document.getElementById('audioProgressBar');
  const txt = document.getElementById('audioProgressText');
  const pctEl = document.getElementById('audioProgressPercent');
  if (box) box.style.display = 'block';

  let done = 0;
  for (let i = 0; i < targetWords.length; i++) {
    if (!isAudioDownloading) break;
    const url = getUzbekAudioUrl(targetWords[i].uz);
    try {
      await fetch(url, { mode: 'no-cors' });
    } catch(e) {}
    done++;
    const p = Math.round((done / targetWords.length) * 100);
    if (bar) bar.style.width = p + '%';
    if (pctEl) pctEl.innerText = p + '%';
    if (txt) txt.innerText = `${level}: ${done} из ${targetWords.length}`;
    await new Promise(r => setTimeout(r, 220)); // безопасная пауза
  }

  isAudioDownloading = false;
  alert(`Уровень ${level} успешно сохранен в память телефона!`);
  if (box) box.style.display = 'none';
};

window.stopAudioDownload = function() {
  isAudioDownloading = false;
  const box = document.getElementById('audioDownloadProgress');
  if (box) box.style.display = 'none';
};

window.clearAudioCache = async function() {
  if (!confirm('Удалить сохраненную озвучку из памяти?')) return;
  if ('caches' in window) {
    await caches.delete('lingua-audio-v1');
    alert('Кэш озвучки очищен.');
  }
};

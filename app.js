/**
 * Lingua Master — 100% Offline PWA Engine
 * Fully responsive mobile layout & synced header controls
 */

// 1. ИНИЦИАЛИЗАЦИЯ ТЕМЫ И ЯЗЫКА
let currentTheme = 'auto';
try {
  currentTheme = localStorage.getItem('lingua-theme') || 'auto';
  document.documentElement.dataset.theme = currentTheme;
} catch (e) {}

let currentTargetLang = 'en';
try {
  currentTargetLang = localStorage.getItem('lingua-target-lang') || 'en';
} catch (e) {}

// 2. ГЛОБАЛЬНОЕ СОСТОЯНИЕ РОУТИНГА И МОДУЛЕЙ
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

// 3. УТИЛИТЫ И ОЗВУЧКА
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
  return String(str || '').trim().toLowerCase().replace(/[\.,-\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function matchAnswer(userAnswer, targetAnswer) {
  if (!userAnswer || !targetAnswer) return false;
  const userNorm = normalize(userAnswer);
  const targets = targetAnswer.split('/').map(t => normalize(t));
  return targets.some(t => t === userNorm);
}

function speak(text, lang = 'en-US', rate = 0.9) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    // Для узбекского языка fallback на tr-TR / ru-RU, если uz-UZ не установлен в системе
    u.lang = lang;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.error('TTS error:', e);
  }
}

// 4. СИНХРОНИЗАЦИЯ КОНТРОЛОВ В ШАПКЕ (HEADER)
function syncHeaderControls() {
  // Синхронизация селектора темы в шапке
  const headerSelects = document.querySelectorAll('header select, .header select, select');
  headerSelects.forEach(sel => {
    const opts = Array.from(sel.options).map(o => (o.value || o.text).toLowerCase());
    const isThemeSel = opts.some(v => v.includes('light') || v.includes('dark') || v.includes('светл') || v.includes('темн') || v.includes('auto'));
    if (isThemeSel) {
      if (currentTheme === 'light') sel.value = 'light';
      else if (currentTheme === 'dark') sel.value = 'dark';
      else sel.value = 'auto';

      sel.onchange = (e) => {
        applyTheme(e.target.value);
      };
    }

    const isLangSel = opts.some(v => v.includes('en') || v.includes('uz') || v.includes('ru'));
    if (isLangSel) {
      sel.onchange = (e) => {
        const val = e.target.value.toLowerCase();
        currentTargetLang = val.includes('uz') ? 'uz' : 'en';
        localStorage.setItem('lingua-target-lang', currentTargetLang);
        if (currentPage === 'pronunciation') renderPronunciation(document.getElementById('view'));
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

// 5. БАЗА СЛОВ (LOCAL STORAGE)
function getFreshStarter() {
  const starter = window.LINGUA_STARTER_WORDS;
  if (!Array.isArray(starter)) return [];
  return JSON.parse(JSON.stringify(starter));
}

function loadWords() {
  try {
    const raw = localStorage.getItem('lingua-words-v1');
    if (!raw) {
      const fresh = getFreshStarter();
      saveWords(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : getFreshStarter();
  } catch (e) {
    return getFreshStarter();
  }
}

function saveWords(words) {
  try {
    localStorage.setItem('lingua-words-v1', JSON.stringify(words));
  } catch (e) {}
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
        <span class="lesson-badge">Lingua Master • Academic Edition</span>
        <h1 style="margin:0.5rem 0 0.25rem 0; font-size:1.6rem;">Интерактивная Академия</h1>
        <p style="color:var(--text-muted); margin:0; font-size:0.9rem; line-height:1.45;">
          Полный цикл подготовки от A1 до академического C2 (IELTS 8.5–9.0) с латиницей узбекского языка 2026 года.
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
          <div style="font-size:0.8rem; color:var(--text-muted);">Латиница (ö, ğ, ş, ç)</div>
        </div>
      </div>

      <div class="card" style="padding:1.25rem;">
        <h3 style="margin:0 0 0.75rem 0; font-size:1.1rem;">Быстрый доступ:</h3>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="navigate('course')">📚 Начать уроки</button>
          <button class="btn" onclick="navigate('quiz')">🎯 Квиз</button>
          <button class="btn" onclick="navigate('flashcards')">🎴 Карточки</button>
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
          <span style="font-size:0.82rem; color:var(--text-muted);">Синтаксис носителей языка и петля ошибок</span>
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
              <h3 style="margin:0.4rem 0 0.15rem 0; font-size:1.1rem;">${escapeHtml(item.title.ru)}</h3>
              <div style="font-size:0.82rem; color:var(--text-muted); font-style:italic;">
                ${escapeHtml(item.title.uz)}
              </div>
            </div>
            <button class="btn btn-primary" style="white-space:nowrap;" onclick="startLesson('${item.id}')">
              ${isMastered ? 'Повтор 🔁' : 'Старт ▶'}
            </button>
          </div>

          <div class="formula-box" style="font-size:0.85rem; padding:0.6rem 0.8rem; margin:0.5rem 0; overflow-x:auto;">
            <b>Паттерн:</b> ${escapeHtml(item.formula)}
          </div>

          <p style="font-size:0.88rem; margin:0.4rem 0; line-height:1.4;">${escapeHtml(item.theory.ru)}</p>
          <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(item.theory.uz)}</div>

          ${item.trap ? `
            <div class="exam-trap-box" style="margin-top:0.75rem; padding:0.75rem; font-size:0.82rem;">
              <div class="exam-trap-title">⚠️ Ловушка на экзамене</div>
              <div><b>RU:</b> ${escapeHtml(item.trap.ru)}</div>
              <div style="margin-top:0.25rem;"><b>UZ:</b> ${escapeHtml(item.trap.uz)}</div>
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
        <div style="font-size:1.1rem; font-weight:600; margin-bottom:0.25rem;">${escapeHtml(drill.ru)}</div>
        <div style="font-size:0.88rem; color:var(--text-muted); font-style:italic; margin-bottom:1rem;">${escapeHtml(drill.uz)}</div>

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

// --- 🎯 КВИЗ (QUIZ) — АДАПТИРОВАН ПОД МОБИЛЬНЫЕ (1 КОЛОНКА) ---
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

  container.innerHTML = `
    <div style="max-width:540px; margin:0 auto; display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="lesson-badge">🎯 Академический Квиз</span>
        <span style="font-size:0.9rem; font-weight:700;">Серия: 🔥 ${quizStreak}</span>
      </div>

      <div class="card" style="text-align:center; padding:1.5rem 1rem; width:100%; box-sizing:border-box;">
        <span class="lesson-badge">${escapeHtml(quizQuestion.correct.level || 'A1')}</span>
        <h2 style="font-size:1.8rem; margin:0.75rem 0 0.35rem 0; word-break:break-word;">
          ${escapeHtml(quizQuestion.correct.en)}
        </h2>
        <button class="btn" style="padding:0.25rem 0.6rem; font-size:0.85rem;" 
                onclick="speak('${escapeHtml(quizQuestion.correct.en.replace(/'/g, "\\'"))}')">🔊 Произношение</button>

        <!-- Вертикальный список: никогда не вылезает за экран на мобильном -->
        <div style="display:flex; flex-direction:column; gap:0.65rem; margin-top:1.25rem; width:100%; box-sizing:border-box;">
          ${quizQuestion.options.map((opt, i) => `
            <button class="btn quiz-opt-btn" onclick="handleQuizAnswer(${i}, this)" 
                    style="width:100%; box-sizing:border-box; padding:0.85rem 0.75rem; font-size:0.95rem; text-align:center; line-height:1.35; white-space:normal; word-break:break-word;">
              <div><b>${escapeHtml(opt.ru.split('/')[0])}</b></div>
              <div style="font-size:0.8rem; color:var(--text-muted); font-style:italic; margin-top:0.2rem;">
                ${escapeHtml(opt.uz.split('/')[0])}
              </div>
            </button>
          `).join('')}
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

// --- 🎴 КАРТОЧКИ (FLASHCARDS) — НАДЁЖНЫЙ КЛИК-ПЕРЕВОРОТ ---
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

  container.innerHTML = `
    <div style="max-width:540px; margin:0 auto; display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
          ${levels.map(l => `<button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>`).join('')}
        </div>
        <div style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">${fcIndex + 1} / ${fcFilteredWords.length}</div>
      </div>

      <!-- Клик переворота гарантированно меняет сторону -->
      <div class="card" onclick="toggleFcFlip()" 
           style="min-height:280px; display:flex; flex-direction:column; justify-content:space-between; cursor:pointer; padding:1.5rem; text-align:center; user-select:none; border:2px solid var(--border); transition:border-color 0.2s;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="lesson-badge">${escapeHtml(word.level || 'A1')}</span>
          <span style="font-size:0.8rem; color:var(--text-muted);">${fcFlipped ? 'Оборот (RU / UZ)' : 'Лицо (EN)'}</span>
        </div>

        <div style="margin:2rem 0;">
          ${!fcFlipped ? `
            <div style="font-size:2.2rem; font-weight:700; word-break:break-word;">${escapeHtml(word.en)}</div>
            <div style="font-size:0.9rem; color:var(--text-muted); margin-top:0.5rem;">${escapeHtml(word.category || 'общее')}</div>
          ` : `
            <div style="font-size:1.6rem; font-weight:700; color:var(--text); word-break:break-word;">${escapeHtml(word.ru)}</div>
            <div style="font-size:1.35rem; color:var(--accent); margin-top:0.6rem; word-break:break-word; font-style:italic;">${escapeHtml(word.uz)}</div>
          `}
        </div>

        <div style="font-size:0.82rem; color:var(--text-muted);">
          ${!fcFlipped ? 'Нажмите, чтобы перевернуть 👆' : 'Нажмите, чтобы вернуть 👆'}
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
        <button class="btn" onclick="prevFcWord(event)">◀ Назад</button>
        <button class="btn btn-primary" onclick="speakFcWord(event, '${escapeHtml(word.en.replace(/'/g, "\\'"))}')">🔊 Озвучить</button>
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

window.speakFcWord = function(e, text) {
  if (e) e.stopPropagation();
  speak(text, 'en-US');
};

// --- 🎭 ДИАЛОГИ (SITUATIONS) — ПОЛНАЯ СОВМЕСТИМОСТЬ ДАННЫХ ---
function renderSituations(container) {
  const rawSituations = window.LINGUA_SITUATIONS || [];
  const situations = Array.isArray(rawSituations) ? rawSituations : [];

  if (currentSituationId !== null) {
    const sit = situations.find(s => String(s.id) === String(currentSituationId));
    if (sit) {
      renderActiveDialogue(container, sit);
      return;
    } else {
      currentSituationId = null;
    }
  }

  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">🎭 Диалоги и ситуации</h2>
        <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">
          Речевые сценарии по уровням от A1 до C2
        </p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:1rem;">
        ${situations.length === 0 ? `
          <div class="card" style="text-align:center; padding:2rem; grid-column:1/-1;">
            Диалоги загружаются...
          </div>
        ` : situations.map(s => {
          const titleRu = s.title?.ru || s.titleRu || s.title || s.id;
          const titleUz = s.title?.uz || s.titleUz || '';
          const contextRu = s.context?.ru || s.contextRu || s.context || '';
          return `
            <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; padding:1.25rem;">
              <div>
                <span class="lesson-badge">${escapeHtml(s.level || 'A1')}</span>
                <h3 style="margin:0.5rem 0 0.2rem 0; font-size:1.1rem;">${escapeHtml(titleRu)}</h3>
                <div style="font-size:0.82rem; color:var(--text-muted); font-style:italic;">${escapeHtml(titleUz)}</div>
                <p style="font-size:0.85rem; margin:0.6rem 0; line-height:1.4;">${escapeHtml(contextRu)}</p>
              </div>
              <button class="btn btn-primary" style="margin-top:0.75rem;" onclick="openSituation('${s.id}')">
                Открыть диалог ▶
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

window.openSituation = function(id) {
  currentSituationId = id;
  showDialogueTranslation = false;
  renderSituations(document.getElementById('view'));
};

function renderActiveDialogue(container, sit) {
  const lines = sit.dialogue || sit.lines || sit.phrases || sit.conversation || [];
  const titleRu = sit.title?.ru || sit.titleRu || sit.title || sit.id;

  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <button class="btn" onclick="currentSituationId = null; renderSituations(document.getElementById('view'));">
          ← Все ситуации
        </button>
        <span class="lesson-badge">${escapeHtml(sit.level || 'A1')}: ${escapeHtml(titleRu)}</span>
        <button class="btn" onclick="toggleDialogueTrans()">
          ${showDialogueTranslation ? 'Скрыть перевод 👁️' : 'Показать перевод 👁️'}
        </button>
      </div>

      <div class="card" style="padding:1.25rem; display:flex; flex-direction:column; gap:0.85rem;">
        ${lines.length === 0 ? '<div style="text-align:center;">Реплики готовятся к публикации.</div>' : ''}
        ${lines.map((msg, idx) => {
          const isRight = msg.side === 'right' || (!msg.side && idx % 2 === 1);
          const speaker = msg.speaker || (isRight ? 'Вы' : 'Собеседник');
          const enText = msg.en || msg.text || '';
          const ruText = msg.ru || msg.translation || '';
          const uzText = msg.uz || msg.translation_uz || '';

          return `
            <div style="display:flex; flex-direction:column; align-items:${isRight ? 'flex-end' : 'flex-start'}; width:100%;">
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:0.15rem;">
                ${escapeHtml(speaker)}
              </div>
              <div style="max-width:88%; padding:0.75rem 0.95rem; border-radius:0.75rem; 
                          background:${isRight ? 'var(--panel-subtle)' : 'var(--panel)'}; 
                          border:1px solid ${isRight ? 'var(--accent)' : 'var(--border)'};">
                <div style="font-size:0.95rem; font-weight:600;">${escapeHtml(enText)}</div>
                ${showDialogueTranslation ? `
                  <div style="font-size:0.82rem; color:var(--text-muted); margin-top:0.35rem; border-top:1px dashed var(--border); padding-top:0.35rem;">
                    <div><b>RU:</b> ${escapeHtml(ruText)}</div>
                    <div><b>UZ:</b> ${escapeHtml(uzText)}</div>
                  </div>
                ` : ''}
              </div>
              <button class="btn" style="padding:0.15rem 0.45rem; font-size:0.75rem; margin-top:0.25rem;" 
                      onclick="speak('${escapeHtml(enText.replace(/'/g, "\\'"))}')">🔊</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

window.toggleDialogueTrans = function() {
  showDialogueTranslation = !showDialogueTranslation;
  renderSituations(document.getElementById('view'));
};

// --- 🎙️ РЕЧЬ (PRONUNCIATION) — ПОДДЕРЖКА И EN, И UZ ---
function renderPronunciation(container) {
  const words = loadWords();
  const sampleWords = words.slice(0, 25);

  container.innerHTML = `
    <div style="max-width:720px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">🎙️ Аудио-лаборатория речи</h2>
        <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">
          Озвучивание на английском и узбекском языках (нормальная и замедленная скорость)
        </p>
      </div>

      <div class="card" style="padding:1.25rem;">
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${sampleWords.map(w => `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; padding:0.6rem 0; border-bottom:1px solid var(--border);">
              <div style="min-width:140px;">
                <span style="font-weight:700; font-size:1.05rem;">${escapeHtml(w.en)}</span>
                <span style="font-size:0.75rem; color:var(--text-muted); margin-left:0.3rem;">[${escapeHtml(w.level || 'A1')}]</span>
                <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(w.ru)} | <b style="color:var(--text);">${escapeHtml(w.uz)}</b></div>
              </div>
              <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                <button class="btn" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 0.75)">
                  0.75x 🐢
                </button>
                <button class="btn btn-primary" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 1.0)">
                  1.0x 🇬🇧
                </button>
                <button class="btn" style="border-color:var(--accent);" onclick="speak('${escapeHtml(w.uz.replace(/'/g, "\\'"))}', 'uz-UZ', 1.0)">
                  1.0x 🇺🇿
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- 📖 СЛОВАРЬ (DICTIONARY) — С ЗАЩИТОЙ ОТ ПЕРЕПОЛНЕНИЯ ЭКРАНА ---
function renderDictionary(container) {
  const words = loadWords();
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const filtered = words.filter(w => {
    const matchLvl = dictLevelFilter === 'ALL' || (w.level || '').toUpperCase() === dictLevelFilter;
    const q = dictSearchQuery.toLowerCase();
    return matchLvl && (!q || 
      (w.en && w.en.toLowerCase().includes(q)) ||
      (w.ru && w.ru.toLowerCase().includes(q)) ||
      (w.uz && w.uz.toLowerCase().includes(q)) ||
      (w.category && w.category.toLowerCase().includes(q)));
  });

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem; width:100%; box-sizing:border-box;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 style="margin:0; font-size:1.4rem;">📖 Словарь</h2>
          <span style="font-size:0.82rem; color:var(--text-muted);">Всего слов: ${words.length}</span>
        </div>
        <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
          ${levels.map(l => `<button class="pill ${dictLevelFilter === l ? 'active' : ''}" onclick="setDictLevel('${l}')">${l}</button>`).join('')}
        </div>
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <input type="text" class="input-text" placeholder="Поиск слова или категории..." 
               value="${escapeHtml(dictSearchQuery)}" oninput="handleDictSearch(this.value)" 
               style="flex:1; min-width:180px; box-sizing:border-box;" />
        <button class="btn" onclick="exportWordsCSV()">Экспорт CSV 📥</button>
      </div>

      <!-- Контейнер с горизонтальным скроллом, защищающий экран мобильного -->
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
            <tbody>
              ${filtered.slice(0, 150).map(w => `
                <tr style="border-bottom:1px solid var(--border);">
                  <td style="padding:0.55rem 0.85rem;"><span class="lesson-badge">${escapeHtml(w.level || 'A1')}</span></td>
                  <td style="padding:0.55rem 0.85rem; font-weight:600;">${escapeHtml(w.en)}</td>
                  <td style="padding:0.55rem 0.85rem;">${escapeHtml(w.ru)}</td>
                  <td style="padding:0.55rem 0.85rem; color:var(--text-muted);">${escapeHtml(w.uz)}</td>
                  <td style="padding:0.55rem 0.85rem; white-space:nowrap;">
                    <button class="btn" style="padding:0.2rem 0.5rem; font-size:0.75rem;" 
                            onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}')">🇬🇧</button>
                    <button class="btn" style="padding:0.2rem 0.5rem; font-size:0.75rem;" 
                            onclick="speak('${escapeHtml(w.uz.replace(/'/g, "\\'"))}', 'uz-UZ')">🇺🇿</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${filtered.length > 150 ? `
          <div style="text-align:center; padding:0.6rem; font-size:0.8rem; color:var(--text-muted);">
            Показаны первые 150 слов. Уточните запрос в поиске для отображения остальных.
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

window.handleDictSearch = function(val) {
  dictSearchQuery = val;
  renderDictionary(document.getElementById('view'));
};

window.setDictLevel = function(lvl) {
  dictLevelFilter = lvl;
  renderDictionary(document.getElementById('view'));
};

window.exportWordsCSV = function() {
  const words = loadWords();
  let csv = 'en,ru,uz,level,category\n';
  words.forEach(w => {
    const row = [w.en, w.ru, w.uz, w.level, w.category].map(f => `"${String(f || '').replace(/"/g, '""')}"`);
    csv += row.join(',') + '\n';
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `lingua_words_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
};

// --- 🔁 ПОВТОР (REVIEW / SRS) ---
function renderReview(container) {
  const words = loadWords();
  if (words.length === 0) {
    container.innerHTML = `<div class="card" style="text-align:center; padding:2rem;">Словарь пуст.</div>`;
    return;
  }

  if (!srsCurrentCard) {
    srsCurrentCard = words[Math.floor(Math.random() * words.length)];
  }

  container.innerHTML = `
    <div style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div class="card" style="padding:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="lesson-badge">${escapeHtml(srsCurrentCard.level || 'A1')}</span>
          <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(srsCurrentCard.category || 'общее')}</span>
        </div>

        <div style="text-align:center; margin:1.5rem 0;">
          <div style="font-size:1.8rem; font-weight:700;">${escapeHtml(srsCurrentCard.en)}</div>
          <button class="btn" style="margin-top:0.5rem; padding:0.25rem 0.6rem; font-size:0.85rem;" 
                  onclick="speak('${escapeHtml(srsCurrentCard.en.replace(/'/g, "\\'"))}')">🔊 Слушать</button>
        </div>

        <form onsubmit="handleReviewSubmit(event)">
          <label style="font-size:0.85rem; color:var(--text-muted); display:block; margin-bottom:0.4rem;">
            Введите перевод вручную (русский или узбекский):
          </label>
          <input type="text" id="srsInput" class="input-text" autocomplete="off" autofocus 
                 placeholder="Введите перевод..." style="width:100%; box-sizing:border-box; margin-bottom:1rem;" />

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

  res.style.display = 'block';
  if (isRuMatch || isUzMatch) {
    res.style.background = 'rgba(16, 185, 129, 0.15)';
    res.style.color = '#10b981';
    res.innerHTML = `<b>Верно!</b><br>RU: ${escapeHtml(srsCurrentCard.ru)}<br>UZ: ${escapeHtml(srsCurrentCard.uz)}`;
  } else {
    res.style.background = 'rgba(239, 68, 68, 0.12)';
    res.style.color = '#ef4444';
    res.innerHTML = `<b>Ошибка!</b><br>RU: <b>${escapeHtml(srsCurrentCard.ru)}</b><br>UZ: <b>${escapeHtml(srsCurrentCard.uz)}</b>`;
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
          Добавление терминов в персональный кэш приложения
        </p>
      </div>

      <div class="card" style="padding:1.25rem;">
        <form onsubmit="handleAddNewWord(event)">
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">English *</label>
            <input type="text" id="newWordEn" class="input-text" required placeholder="e.g. negotiation" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">Русский перевод *</label>
            <input type="text" id="newWordRu" class="input-text" required placeholder="e.g. переговоры" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">O'zbekcha (2026: ö, ğ, ş, ç) *</label>
            <input type="text" id="newWordUz" class="input-text" required placeholder="e.g. muzokaralar" style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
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
              <input type="text" id="newWordCat" class="input-text" placeholder="дипломатия..." style="width:100%; box-sizing:border-box; margin-top:0.25rem;" />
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
  const uz = document.getElementById('newWordUz').value.trim();
  const level = document.getElementById('newWordLevel').value;
  const category = document.getElementById('newWordCat').value.trim() || 'общее';

  if (!en || !ru || !uz) return;

  const words = loadWords();
  const normKey = normalize(en);
  const existingIdx = words.findIndex(w => normalize(w.en) === normKey);

  if (existingIdx >= 0) {
    words[existingIdx] = { en, ru, uz, level, category };
  } else {
    words.unshift({ en, ru, uz, level, category });
  }

  saveWords(words);
  alert(`Слово «${en}» сохранено!`);
  navigate('dictionary');
};

// --- 💾 ДАННЫЕ (DATA) — СИНХРОНИЗИРОВАННЫЙ БЛОК И ИМПОРТ JSON ---
function renderData(container) {
  const words = loadWords();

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
        <h3 style="margin:0 0 0.5rem 0; font-size:1.1rem;">Импорт и бэкап словаря (JSON / CSV)</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Загрузите ваш существующий файл JSON (A1–B3/C2) или сохраните резервную копию:
        </p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <input type="file" id="jsonFileInput" accept=".json" style="display:none;" onchange="handleJSONImport(event)" />
          <button class="btn btn-primary" onclick="document.getElementById('jsonFileInput').click()">
            Загрузить JSON-файл 📥
          </button>
          <button class="btn" onclick="exportJSONBackup()">Скачать бэкап JSON 📤</button>
          <button class="btn" onclick="exportWordsCSV()">Экспорт CSV</button>
        </div>
      </div>

      <div class="card" style="padding:1.25rem; border-color:rgba(239, 68, 68, 0.4);">
        <h3 style="margin:0 0 0.5rem 0; color:#ef4444; font-size:1.1rem;">Сброс данных</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Сброс очистит прогресс курсов и вернет словарь к встроенному файлу data-words.js.
        </p>
        <button class="btn" style="border-color:#ef4444; color:#ef4444;" onclick="resetAllProgress()">
          Сбросить локальные данные ⚠️
        </button>
      </div>
    </div>
  `;
}

// Загрузка пользовательского JSON-файла словаря (A1–B3 / C2)
window.handleJSONImport = function(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const imported = JSON.parse(evt.target.result);
      if (!Array.isArray(imported)) {
        alert('Ошибка: JSON файл должен содержать массив объектов слов.');
        return;
      }

      const existing = loadWords();
      const map = new Map();
      existing.forEach(w => map.set(normalize(w.en), w));

      let addedCount = 0;
      imported.forEach(item => {
        if (item.en && item.ru) {
          const key = normalize(item.en);
          map.set(key, {
            en: item.en.trim(),
            ru: (item.ru || '').trim(),
            uz: (item.uz || item.uzb || '').trim(),
            level: (item.level || 'A1').toUpperCase().trim(),
            category: (item.category || 'общее').trim()
          });
          addedCount++;
        }
      });

      const updated = Array.from(map.values());
      saveWords(updated);
      alert(`Успешно обработано! Всего слов в базе: ${updated.length} (добавлено/обновлено: ${addedCount}).`);
      navigate('dictionary');
    } catch (err) {
      alert('Ошибка чтения JSON файла: ' + err.message);
    }
  };
  reader.readAsText(file);
};

window.exportJSONBackup = function() {
  const words = loadWords();
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(words, null, 2));
  const a = document.createElement('a');
  a.href = dataStr;
  a.download = `lingua_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
};

window.resetAllProgress = function() {
  if (!confirm('Вы точно хотите восстановить стартовый словарь и сбросить прогресс?')) return;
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
// 7. СИНХРОНИЗИРОВАННЫЙ РОУТЕР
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

// 8. СТАРТ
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
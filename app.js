/**
 * Lingua Master — 100% Offline PWA Engine
 * Fully synchronized with Navigation:
 * home | course | quiz | flashcards | situations | pronunciation | dictionary | review | editor | data
 */

// 1. ИНИЦИАЛИЗАЦИЯ ТЕМЫ ДО ОТРИСОВКИ DOM
try {
  const savedTheme = localStorage.getItem('lingua-theme') || 'auto';
  document.documentElement.dataset.theme = savedTheme;
} catch (e) {
  console.warn('Theme init error:', e);
}

// 2. ГЛОБАЛЬНОЕ СОСТОЯНИЕ
let currentPage = 'home';

// Курсы и петля ошибок
let currentLessonId = null;
let lessonDrillQueue = [];
let drillConstructedTokens = [];
let lessonLevelFilter = 'ALL';

// Квиз
let quizQuestion = null;
let quizScore = 0;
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

// 3. БАЗОВЫЕ УТИЛИТЫ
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
    u.lang = lang;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.error('TTS error:', e);
  }
}

// 4. СЛОВАРНОЕ ХРАНИЛИЩЕ (LOCAL STORAGE)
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
  } catch (e) {
    console.error('Error saving words:', e);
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
// 5. МОДУЛИ ЭКРАНОВ (10 СТРАНИЦ)
// ==========================================

// --- СТРАНИЦА 1: 🏠 ГЛАВНАЯ (HOME) ---
function renderHome(container) {
  const words = loadWords();
  const progress = getLessonsProgress();
  const masteredLessons = Object.values(progress).filter(p => p.mastered).length;
  const totalLessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS.length : 0;

  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1.5rem;">
      <div class="card" style="background:linear-gradient(135deg, var(--panel), var(--panel-subtle)); padding:1.75rem;">
        <span class="lesson-badge">Lingua Master • Academic Edition</span>
        <h1 style="margin:0.5rem 0 0.25rem 0; font-size:1.8rem;">Добро пожаловать в Академию Языков</h1>
        <p style="color:var(--text-muted); margin:0; line-height:1.45;">
          Индивидуальная траектория от A1 до уровня носителя C2 и IELTS Band 8.5+.
          Изучайте грамматические структуры, проходите петлю ошибок и расширяйте академический вокабуляр.
        </p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1rem;">
        <div class="card" style="text-align:center;">
          <div style="font-size:2rem; font-weight:700; color:var(--accent);">${words.length}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Слов в базе (A1–C2)</div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:2rem; font-weight:700; color:#10b981;">${masteredLessons} / ${totalLessons}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Освоено уроков (100%)</div>
        </div>
        <div class="card" style="text-align:center;">
          <div style="font-size:2rem; font-weight:700; color:#f59e0b;">2026</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Реформа латиницы UZ (ö, ğ, ş, ç)</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 1rem 0;">Быстрый старт:</h3>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="navigate('course')">📚 Начать уроки курса</button>
          <button class="btn" onclick="navigate('quiz')">🎯 Экспресс-квиз</button>
          <button class="btn" onclick="navigate('flashcards')">🎴 Флип-карточки</button>
        </div>
      </div>
    </div>
  `;
}

// --- СТРАНИЦА 2: 📚 КУРСЫ (COURSE) — НОВЫЙ ДВИЖОК С ПЕТЛЕЙ ОШИБОК ---
function renderCourse(container) {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const progress = getLessonsProgress();

  if (currentLessonId) {
    const activeLesson = lessons.find(l => l.id === currentLessonId);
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
    <div class="lessons-container">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div>
          <h2 style="margin:0 0 0.25rem 0;">📚 Академические курсы (A1–C2)</h2>
          <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">
            Конструктор синтаксиса носителей языка и ликвидация ошибок через Error Loop
          </p>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${levels.map(lvl => `
            <button class="pill ${lessonLevelFilter === lvl ? 'active' : ''}" 
                    onclick="setLessonFilter('${lvl}')">${lvl}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr; gap:1.25rem; margin-top:0.5rem;">
  `;

  if (filtered.length === 0) {
    html += `
      <div class="lesson-card" style="text-align:center; padding:2.5rem 1rem;">
        <p style="color:var(--text-muted); margin:0;">В данном уровне уроки формируются.</p>
      </div>
    `;
  } else {
    filtered.forEach((item, index) => {
      const isMastered = !!(progress[item.id] && progress[item.id].mastered);
      html += `
        <div class="lesson-card">
          <div class="lesson-header">
            <div>
              <span class="lesson-badge ${isMastered ? 'badge-mastered' : ''}">
                ${item.level} • Урок ${index + 1} ${isMastered ? '✓ Освоен' : ''}
              </span>
              <h3 style="margin:0.4rem 0 0.2rem 0; font-size:1.15rem;">${escapeHtml(item.title.ru)}</h3>
              <div style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">
                ${escapeHtml(item.title.uz)} (${escapeHtml(item.title.en)})
              </div>
            </div>
            <button class="btn btn-primary" onclick="startLesson('${item.id}')">
              ${isMastered ? 'Повторить 🔁' : 'Начать урок ▶'}
            </button>
          </div>

          <div class="formula-box">
            <b>Шаблон синтаксиса:</b> ${escapeHtml(item.formula)}
          </div>

          <p style="font-size:0.9rem; margin:0.5rem 0; line-height:1.45;">
            ${escapeHtml(item.theory.ru)}
          </p>

          <div style="font-size:0.85rem; color:var(--text-muted); line-height:1.4;">
            <b>O'zbekcha:</b> ${escapeHtml(item.theory.uz)}
          </div>

          ${item.trap ? `
            <div class="exam-trap-box">
              <div class="exam-trap-title">⚠️ Ловушка на экзамене (Examiner's Trap)</div>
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
  const target = lessons.find(l => l.id === id);
  if (!target || !target.drills || target.drills.length === 0) {
    alert('В этом уроке пока нет интерактивных упражнений.');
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
      <div class="lessons-container" style="text-align:center; padding:2rem 1rem;">
        <div class="lesson-card" style="padding:2.5rem 1.5rem;">
          <div style="font-size:3.5rem; margin-bottom:0.5rem;">🎉</div>
          <h2>Урок успешно завершён на 100%!</h2>
          <p style="color:var(--text-muted); max-width:520px; margin:0.5rem auto 1.5rem auto; line-height:1.5;">
            Вы справились со всеми заданиями синтаксиса и отработали ошибки.
            Паттерн <b>«${escapeHtml(lesson.formula)}»</b> закреплён в долговременной памяти.
          </p>
          <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="currentLessonId = null; renderCourse(document.getElementById('view'));">
              К списку уроков
            </button>
            <button class="btn" onclick="startLesson('${lesson.id}')">
              Пройти снова 🔁
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const drill = lessonDrillQueue[0];
  const remaining = lessonDrillQueue.length;

  let workoutHtml = `
    <div class="lessons-container">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <button class="btn" onclick="currentLessonId = null; renderCourse(document.getElementById('view'));">
          ← Выход
        </button>
        <span class="lesson-badge">${lesson.level}: ${escapeHtml(lesson.title.ru)}</span>
        <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted);">
          Осталось в очереди: ${remaining}
        </span>
      </div>

      <div class="drill-progress-bar">
        <div class="drill-progress-fill" style="width: ${Math.max(10, 100 - (remaining * 15))}%;"></div>
      </div>

      <div class="drill-arena">
        <div style="font-size:0.82rem; text-transform:uppercase; font-weight:700; color:var(--accent); margin-bottom:0.5rem;">
          🧩 Конструктор фразы (Соберите академическое предложение)
        </div>

        <div style="font-size:1.2rem; font-weight:600; margin-bottom:0.35rem;">
          ${escapeHtml(drill.ru)}
        </div>
        <div style="font-size:0.95rem; color:var(--text-muted); font-style:italic; margin-bottom:1.25rem;">
          ${escapeHtml(drill.uz)}
        </div>

        <div class="scramble-zone" id="scrambleDropzone">
          ${drillConstructedTokens.length === 0 
            ? '<span style="color:var(--text-muted); font-size:0.88rem;">Нажимайте слова в правильном синтаксическом порядке...</span>' 
            : drillConstructedTokens.map((w, idx) => `
                <span class="word-token placed" onclick="removeToken(${idx})">${escapeHtml(w)} ✕</span>
              `).join('')
          }
        </div>

        <div class="tokens-pool" id="tokensPool">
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

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.5rem; flex-wrap:wrap; gap:0.5rem;">
          <button class="btn" onclick="resetDrillTokens()">Очистить 🔄</button>
          <button class="btn btn-primary" id="btnCheckDrill" onclick="verifyScrambleAnswer()">
            Проверить ответ ✓
          </button>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = workoutHtml;
}

window.addToken = function(word) {
  drillConstructedTokens.push(word);
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => l.id === currentLessonId));
};

window.removeToken = function(idx) {
  drillConstructedTokens.splice(idx, 1);
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => l.id === currentLessonId));
};

window.resetDrillTokens = function() {
  drillConstructedTokens = [];
  renderLessonWorkout(document.getElementById('view'), 
    window.LINGUA_LESSONS.find(l => l.id === currentLessonId));
};

window.verifyScrambleAnswer = function() {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const lesson = lessons.find(l => l.id === currentLessonId);
  if (!lesson || lessonDrillQueue.length === 0) return;

  const currentDrill = lessonDrillQueue[0];
  const userAnswer = drillConstructedTokens.join(' ').trim();
  const correctAnswer = currentDrill.correct.trim();

  const feedbackEl = document.getElementById('drillFeedback');
  const btnCheck = document.getElementById('btnCheckDrill');

  if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
    feedbackEl.className = 'drill-feedback feedback-success';
    feedbackEl.innerHTML = `<b>Отлично! Абсолютно верно.</b><br><span>${escapeHtml(correctAnswer)}</span>`;
    if (btnCheck) btnCheck.disabled = true;

    speak(correctAnswer, 'en-US');

    setTimeout(() => {
      lessonDrillQueue.shift();
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 1300);

  } else {
    // Петля ошибок (Error Loop): перенос в хвост очереди
    feedbackEl.className = 'drill-feedback feedback-error';
    feedbackEl.innerHTML = `
      <b>Ошибка в структуре!</b><br>
      Правильный синтаксис: <u>${escapeHtml(correctAnswer)}</u><br>
      <span style="font-size:0.8rem; margin-top:0.35rem; display:inline-block;">
        ⚠️ Этот пример вернётся в конце урока для повторного закрепления.
      </span>
    `;

    if (btnCheck) btnCheck.disabled = true;

    setTimeout(() => {
      const failed = lessonDrillQueue.shift();
      lessonDrillQueue.push(failed);
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 3200);
  }
};

// --- СТРАНИЦА 3: 🎯 КВИЗ (QUIZ) — ТЕСТ НА СКОРОСТЬ УЗНАВАНИЯ ---
function renderQuiz(container) {
  const words = loadWords();
  if (words.length < 4) {
    container.innerHTML = `<div class="card" style="text-align:center;">Недостаточно слов для квиза.</div>`;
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
    <div style="max-width:640px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="lesson-badge">🎯 Академический Квиз</span>
        <span style="font-size:0.9rem; font-weight:600;">Серия побед: 🔥 ${quizStreak}</span>
      </div>

      <div class="card" style="text-align:center; padding:2rem 1.5rem;">
        <span class="lesson-badge">${escapeHtml(quizQuestion.correct.level || 'A1')}</span>
        <h2 style="font-size:2rem; margin:1rem 0 0.5rem 0;">${escapeHtml(quizQuestion.correct.en)}</h2>
        <button class="btn" style="padding:0.25rem 0.6rem; font-size:0.85rem;" 
                onclick="speak('${escapeHtml(quizQuestion.correct.en.replace(/'/g, "\\'"))}')">🔊 Произношение</button>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-top:1.75rem;">
          ${quizQuestion.options.map((opt, i) => `
            <button class="btn quiz-opt-btn" onclick="handleQuizAnswer(${i}, this)" 
                    style="padding:1rem; font-size:0.95rem; text-align:center; min-height:60px;">
              ${escapeHtml(opt.ru.split('/')[0])}<br>
              <span style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">${escapeHtml(opt.uz.split('/')[0])}</span>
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
  }, 1200);
};

// --- СТРАНИЦА 4: 🎴 КАРТОЧКИ (FLASHCARDS) ---
function renderFlashcards(container) {
  const allWords = loadWords();
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  fcFilteredWords = fcLevel === 'ALL' 
    ? allWords 
    : allWords.filter(w => (w.level || '').toUpperCase() === fcLevel);

  if (fcFilteredWords.length === 0) {
    container.innerHTML = `
      <div class="flashcards-container">
        <div class="flashcard-controls">
          <div class="flashcard-filters">
            ${levels.map(l => `<button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>`).join('')}
          </div>
        </div>
        <div class="card" style="padding:2.5rem; text-align:center;">В выбранном уровне пока нет слов.</div>
      </div>
    `;
    return;
  }

  if (fcIndex >= fcFilteredWords.length) fcIndex = 0;
  if (fcIndex < 0) fcIndex = fcFilteredWords.length - 1;
  const word = fcFilteredWords[fcIndex];

  container.innerHTML = `
    <div class="flashcards-container">
      <div class="flashcard-controls">
        <div class="flashcard-filters">
          ${levels.map(l => `<button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>`).join('')}
        </div>
        <div class="flashcard-counter">${fcIndex + 1} / ${fcFilteredWords.length}</div>
      </div>

      <div class="flashcard-wrapper" onclick="toggleFcFlip()">
        <div class="flashcard-inner ${fcFlipped ? 'is-flipped' : ''}">
          <div class="flashcard-face flashcard-front">
            <span class="flashcard-badge">${escapeHtml(word.level || 'A1')}</span>
            <div class="flashcard-word">${escapeHtml(word.en)}</div>
            <div class="flashcard-category">${escapeHtml(word.category || 'общее')}</div>
            <div class="flashcard-hint">Нажмите, чтобы перевернуть 👆</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="flashcard-badge">${escapeHtml(word.level || 'A1')}</span>
            <div class="flashcard-trans-ru">${escapeHtml(word.ru)}</div>
            <div class="flashcard-trans-uz">${escapeHtml(word.uz)}</div>
            <div class="flashcard-hint">Нажмите, чтобы скрыть 👆</div>
          </div>
        </div>
      </div>

      <div class="flashcard-actions">
        <button class="btn" onclick="prevFcWord(event)">◀ Назад</button>
        <button class="btn btn-primary" onclick="speakFcWord(event, '${escapeHtml(word.en.replace(/'/g, "\\'"))}')">🔊 Озвучить</button>
        <button class="btn" onclick="nextFcWord(event)">Вперёд ▶</button>
      </div>
    </div>
  `;
}

window.toggleFcFlip = function() {
  fcFlipped = !fcFlipped;
  const inner = document.querySelector('.flashcard-inner');
  if (inner) {
    if (fcFlipped) inner.classList.add('is-flipped');
    else inner.classList.remove('is-flipped');
  }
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

// --- СТРАНИЦА 5: 🎭 ДИАЛОГИ (SITUATIONS) ---
function renderSituations(container) {
  const situations = Array.isArray(window.LINGUA_SITUATIONS) ? window.LINGUA_SITUATIONS : [];

  if (currentSituationId) {
    const sit = situations.find(s => s.id === currentSituationId);
    if (sit) {
      renderActiveDialogue(container, sit);
      return;
    } else {
      currentSituationId = null;
    }
  }

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">🎭 Диалоги и коммуникативные ситуации</h2>
        <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">
          Речевые кейсы от бытовых (A1) до дипломатических и академических переговоров (C2)
        </p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:1rem;">
        ${situations.length === 0 ? `
          <div class="card" style="text-align:center; padding:2rem; grid-column:1/-1;">
            Диалоги наполняются и будут доступны после завершения расширения курсов.
          </div>
        ` : situations.map(s => `
          <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <span class="lesson-badge">${escapeHtml(s.level || 'A1')}</span>
              <h3 style="margin:0.5rem 0 0.2rem 0;">${escapeHtml(s.title?.ru || s.id)}</h3>
              <div style="font-size:0.85rem; color:var(--text-muted); font-style:italic;">
                ${escapeHtml(s.title?.uz || '')}
              </div>
              <p style="font-size:0.88rem; margin:0.75rem 0;">${escapeHtml(s.context?.ru || '')}</p>
            </div>
            <button class="btn btn-primary" style="margin-top:0.75rem;" onclick="openSituation('${s.id}')">
              Открыть диалог ▶
            </button>
          </div>
        `).join('')}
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
  container.innerHTML = `
    <div style="max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <button class="btn" onclick="currentSituationId = null; renderSituations(document.getElementById('view'));">
          ← К списку ситуаций
        </button>
        <span class="lesson-badge">${escapeHtml(sit.level)}: ${escapeHtml(sit.title?.ru)}</span>
        <button class="btn" onclick="toggleDialogueTrans()">
          ${showDialogueTranslation ? 'Скрыть перевод 👁️' : 'Показать перевод 👁️'}
        </button>
      </div>

      <div class="card" style="padding:1.5rem; display:flex; flex-direction:column; gap:1rem;">
        ${sit.dialogue.map(msg => {
          const isRight = msg.side === 'right';
          return `
            <div style="display:flex; flex-direction:column; align-items:${isRight ? 'flex-end' : 'flex-start'};">
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:0.2rem;">
                ${escapeHtml(msg.speaker)}
              </div>
              <div style="max-width:85%; padding:0.85rem 1rem; border-radius:0.75rem; 
                          background:${isRight ? 'var(--panel-subtle)' : 'var(--panel)'}; 
                          border:1px solid ${isRight ? 'var(--accent)' : 'var(--border)'};">
                <div style="font-size:0.95rem; font-weight:600;">${escapeHtml(msg.en)}</div>
                ${showDialogueTranslation ? `
                  <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.35rem; border-top:1px dashed var(--border); padding-top:0.35rem;">
                    <div><b>RU:</b> ${escapeHtml(msg.ru)}</div>
                    <div><b>UZ:</b> ${escapeHtml(msg.uz)}</div>
                  </div>
                ` : ''}
              </div>
              <button class="btn" style="padding:0.15rem 0.45rem; font-size:0.75rem; margin-top:0.25rem;" 
                      onclick="speak('${escapeHtml(msg.en.replace(/'/g, "\\'"))}')">🔊</button>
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

// --- СТРАНИЦА 6: 🎙️ РЕЧЬ (PRONUNCIATION / SHADOWING LAB) ---
function renderPronunciation(container) {
  const words = loadWords();
  const sampleWords = words.slice(0, 15);

  container.innerHTML = `
    <div style="max-width:720px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">🎙️ Аудио-лаборатория речи (Shadowing Lab)</h2>
        <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">
          Тренировка беглости речи и фонетического связывания звуков в темпе носителей (IELTS Fluency)
        </p>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.75rem 0;">Разбор академической лексики по слогам:</h3>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${sampleWords.map(w => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0; border-bottom:1px solid var(--border);">
              <div>
                <span style="font-weight:700; font-size:1.05rem;">${escapeHtml(w.en)}</span>
                <span style="font-size:0.8rem; color:var(--text-muted); margin-left:0.5rem;">[${escapeHtml(w.level || 'A1')}]</span>
                <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(w.ru)} | ${escapeHtml(w.uz)}</div>
              </div>
              <div style="display:flex; gap:0.4rem;">
                <button class="btn" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 0.7)">
                  0.75x 🐢
                </button>
                <button class="btn btn-primary" onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}', 'en-US', 1.0)">
                  1.0x 🔊
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- СТРАНИЦА 7: 📖 СЛОВАРЬ (DICTIONARY) ---
function renderDictionary(container) {
  const words = loadWords();
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const filtered = words.filter(w => {
    const matchLvl = dictLevelFilter === 'ALL' || (w.level || '').toUpperCase() === dictLevelFilter;
    const q = dictSearchQuery.toLowerCase();
    const matchQ = !q || 
      (w.en && w.en.toLowerCase().includes(q)) ||
      (w.ru && w.ru.toLowerCase().includes(q)) ||
      (w.uz && w.uz.toLowerCase().includes(q)) ||
      (w.category && w.category.toLowerCase().includes(q));
    return matchLvl && matchQ;
  });

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div>
          <h2 style="margin:0;">📖 Академический словарь</h2>
          <span style="font-size:0.85rem; color:var(--text-muted);">Всего слов: ${words.length}</span>
        </div>
        <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
          ${levels.map(l => `<button class="pill ${dictLevelFilter === l ? 'active' : ''}" onclick="setDictLevel('${l}')">${l}</button>`).join('')}
        </div>
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <input type="text" class="input-text" placeholder="Поиск слова или категории..." 
               value="${escapeHtml(dictSearchQuery)}" oninput="handleDictSearch(this.value)" style="flex:1; min-width:220px;" />
        <button class="btn" onclick="exportWordsCSV()">Экспорт CSV 📥</button>
      </div>

      <div class="card" style="padding:0; overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.9rem; text-align:left;">
          <thead>
            <tr style="border-bottom:1px solid var(--border); background:var(--panel-subtle);">
              <th style="padding:0.75rem 1rem;">Уровень</th>
              <th style="padding:0.75rem 1rem;">English</th>
              <th style="padding:0.75rem 1rem;">Русский</th>
              <th style="padding:0.75rem 1rem;">O'zbekcha (2026)</th>
              <th style="padding:0.75rem 1rem;">Категория</th>
              <th style="padding:0.75rem 1rem;">Аудио</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.slice(0, 150).map(w => `
              <tr style="border-bottom:1px solid var(--border);">
                <td style="padding:0.6rem 1rem;"><span class="lesson-badge">${escapeHtml(w.level || 'A1')}</span></td>
                <td style="padding:0.6rem 1rem; font-weight:600;">${escapeHtml(w.en)}</td>
                <td style="padding:0.6rem 1rem;">${escapeHtml(w.ru)}</td>
                <td style="padding:0.6rem 1rem; color:var(--text-muted);">${escapeHtml(w.uz)}</td>
                <td style="padding:0.6rem 1rem; font-size:0.8rem;">${escapeHtml(w.category || '')}</td>
                <td style="padding:0.6rem 1rem;">
                  <button class="btn" style="padding:0.2rem 0.5rem; font-size:0.75rem;" 
                          onclick="speak('${escapeHtml(w.en.replace(/'/g, "\\'"))}')">🔊</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${filtered.length > 150 ? `
          <div style="text-align:center; padding:0.75rem; font-size:0.85rem; color:var(--text-muted);">
            Показаны первые 150 слов из ${filtered.length}. Уточните поиск для остальных.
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
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lingua_words_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
};

// --- СТРАНИЦА 8: 🔁 ПОВТОР (REVIEW / SRS ТРЕНАЖЁР) ---
function renderReview(container) {
  const words = loadWords();
  if (words.length === 0) {
    container.innerHTML = `<div class="card" style="text-align:center;">Словарь пуст.</div>`;
    return;
  }

  if (!srsCurrentCard) {
    srsCurrentCard = words[Math.floor(Math.random() * words.length)];
  }

  container.innerHTML = `
    <div style="max-width:600px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="lesson-badge">${escapeHtml(srsCurrentCard.level || 'A1')}</span>
          <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(srsCurrentCard.category || 'общее')}</span>
        </div>

        <div style="text-align:center; margin:1.5rem 0;">
          <div style="font-size:1.8rem; font-weight:700;">${escapeHtml(srsCurrentCard.en)}</div>
          <button class="btn" style="margin-top:0.5rem; padding:0.3rem 0.6rem; font-size:0.85rem;" 
                  onclick="speak('${escapeHtml(srsCurrentCard.en.replace(/'/g, "\\'"))}')">🔊 Слушать</button>
        </div>

        <form id="srsForm" onsubmit="handleReviewSubmit(event)">
          <label style="font-size:0.88rem; color:var(--text-muted); display:block; margin-bottom:0.4rem;">
            Введите перевод вручную (русский или узбекский):
          </label>
          <input type="text" id="srsInput" class="input-text" autocomplete="off" autofocus 
                 placeholder="Введите перевод..." style="width:100%; margin-bottom:1rem;" />

          <div id="srsResult" style="display:none; padding:0.75rem; border-radius:0.5rem; margin-bottom:1rem; font-size:0.9rem;"></div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn" onclick="nextReviewCard()">Пропустить ↷</button>
            <button type="submit" class="btn btn-primary" id="srsSubmitBtn">Проверить ответ ✓</button>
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
    res.style.border = '1px solid rgba(16, 185, 129, 0.3)';
    res.innerHTML = `<b>Верно! Отличная память.</b><br>RU: ${escapeHtml(srsCurrentCard.ru)}<br>UZ: ${escapeHtml(srsCurrentCard.uz)}`;
  } else {
    res.style.background = 'rgba(239, 68, 68, 0.12)';
    res.style.color = '#ef4444';
    res.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    res.innerHTML = `<b>Ошибка!</b><br>Правильный перевод:<br>RU: <b>${escapeHtml(srsCurrentCard.ru)}</b><br>UZ: <b>${escapeHtml(srsCurrentCard.uz)}</b>`;
  }

  btn.innerText = 'Следующее слово ▶';
  btn.onclick = function() { nextReviewCard(); };
  input.disabled = true;
};

window.nextReviewCard = function() {
  srsCurrentCard = null;
  renderReview(document.getElementById('view'));
};

// --- СТРАНИЦА 9: ✏️ РЕДАКТОР (EDITOR — ДОБАВЛЕНИЕ СВОИХ СЛОВ) ---
function renderEditor(container) {
  container.innerHTML = `
    <div style="max-width:620px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <div>
        <h2 style="margin:0 0 0.25rem 0;">✏️ Редактор словаря</h2>
        <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">
          Добавление новых терминов и идиом в персональное хранилище приложения
        </p>
      </div>

      <div class="card">
        <form onsubmit="handleAddNewWord(event)">
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">English *</label>
            <input type="text" id="newWordEn" class="input-text" required placeholder="e.g. comprehensive" style="width:100%; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">Русский перевод *</label>
            <input type="text" id="newWordRu" class="input-text" required placeholder="e.g. всесторонний / полный" style="width:100%; margin-top:0.25rem;" />
          </div>
          <div style="margin-bottom:0.75rem;">
            <label style="font-size:0.85rem; font-weight:600;">O'zbekcha (2026: ö, ğ, ş, ç) *</label>
            <input type="text" id="newWordUz" class="input-text" required placeholder="e.g. har tomonlama / kengkölamli" style="width:100%; margin-top:0.25rem;" />
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1.25rem;">
            <div>
              <label style="font-size:0.85rem; font-weight:600;">Уровень</label>
              <select id="newWordLevel" class="input-text" style="width:100%; margin-top:0.25rem;">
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
              <input type="text" id="newWordCat" class="input-text" placeholder="наука, экономика..." style="width:100%; margin-top:0.25rem;" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Сохранить слово в базу ✓</button>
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
  alert(`Слово «${en}» успешно сохранено!`);
  navigate('dictionary');
};

// --- СТРАНИЦА 10: 💾 ДАННЫЕ (DATA — НАСТРОЙКИ, ТЕМА, БЭКАП) ---
function renderData(container) {
  const words = loadWords();
  const currentTheme = document.documentElement.dataset.theme || 'auto';

  container.innerHTML = `
    <div style="max-width:680px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <h2>💾 Управление данными и настройками</h2>

      <div class="card">
        <h3 style="margin:0 0 0.5rem 0;">Тема оформления</h3>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="pill ${currentTheme === 'auto' ? 'active' : ''}" onclick="applyTheme('auto')">🌓 Системная</button>
          <button class="pill ${currentTheme === 'light' ? 'active' : ''}" onclick="applyTheme('light')">☀️ Светлая</button>
          <button class="pill ${currentTheme === 'dark' ? 'active' : ''}" onclick="applyTheme('dark')">🌙 Тёмная</button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.5rem 0;">Резервная копия словаря (JSON)</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Скачайте полный бэкап или загрузите словарь на другом устройстве.
        </p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn" onclick="exportJSONBackup()">Скачать бэкап JSON 📥</button>
          <button class="btn" onclick="exportWordsCSV()">Экспорт CSV 📥</button>
        </div>
      </div>

      <div class="card" style="border-color:rgba(239, 68, 68, 0.4);">
        <h3 style="margin:0 0 0.5rem 0; color:#ef4444;">Зона сброса данных</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1rem;">
          Сброс очистит прогресс прохождения уроков и восстановит исходную базу из 3300+ слов.
        </p>
        <button class="btn" style="border-color:#ef4444; color:#ef4444;" onclick="resetAllProgress()">
          Сбросить прогресс и кэш приложения ⚠️
        </button>
      </div>
    </div>
  `;
}

window.applyTheme = function(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('lingua-theme', theme);
  } catch(e) {}
  renderData(document.getElementById('view'));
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
  if (!confirm('Вы точно хотите сбросить прогресс прохождения уроков и вернуть оригинальный словарь?')) return;
  try {
    localStorage.removeItem('lingua-words-v1');
    localStorage.removeItem('lingua-lessons-mastery');
    saveWords(getFreshStarter());
    alert('База и прогресс успешно сброшены к начальному состоянию.');
    navigate('home');
  } catch(e) {
    alert('Ошибка сброса: ' + e);
  }
};

// ==========================================
// 6. СИНХРОНИЗИРОВАННЫЙ РОУТЕР НА 10 ПУНКТОВ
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

  // Подсветка активной кнопки в меню навигации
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
}

// 7. СТАРТ И ОБРАБОТЧИКИ НАЖАТИЙ
document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('button[data-page]');
    if (target) {
      const targetPage = target.getAttribute('data-page');
      if (targetPage) {
        navigate(targetPage);
      }
    }
  });

  // Запуск с домашнего экрана
  navigate('home');
});
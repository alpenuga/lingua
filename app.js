/**
 * Lingua Master — Single Page Offline PWA Engine
 * English + O'zbek (2026 reform) on Russian base
 */

// 1. БЕЗОПАСНАЯ ИНИЦИАЛИЗАЦИЯ ТЕМЫ (САМЫЙ ВЕРХ ФАЙЛА)
try {
  const savedTheme = localStorage.getItem('lingua-theme') || 'auto';
  document.documentElement.dataset.theme = savedTheme;
} catch (e) {
  console.warn('Theme init error:', e);
}

// 2. ГЛОБАЛЬНОЕ СОСТОЯНИЕ
let currentPage = 'lessons';

// Состояние уроков и тренажера ошибок
let currentLessonId = null;
let lessonDrillQueue = [];
let drillConstructedTokens = [];
let lessonLevelFilter = 'ALL';

// Состояние флип-карточек
let fcIndex = 0;
let fcFlipped = false;
let fcLevel = 'ALL';
let fcFilteredWords = [];

// Состояние практики (SRS)
let srsCurrentCard = null;
let srsInputSubmitted = false;

// Состояние словаря
let dictSearchQuery = '';
let dictLevelFilter = 'ALL';

// Состояние ситуаций
let currentSituationId = null;
let showDialogueTranslation = false;

// 3. УТИЛИТЫ И ХЕЛПЕРЫ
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

function speak(text, lang = 'en-US') {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.error('TTS error:', e);
  }
}

// 4. СЛОВАРНОЕ ХРАНИЛИЩЕ (LOCAL STORAGE & STARTER)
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

// 5. МОДУЛЬ УРОКОВ (LESSONS ENGINE) С ПЕТЛЕЙ ОШИБОК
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

function renderLessons(container) {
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
            Освоение грамматики уровня носителя и подготовка к экзаменам IELTS Band 7.5–9.0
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
        <p style="color:var(--text-muted); margin:0;">В выбранной категории уроки скоро появятся.</p>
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
            <b>Синтаксический шаблон:</b> ${escapeHtml(item.formula)}
          </div>

          <p style="font-size:0.9rem; margin:0.5rem 0; line-height:1.45;">
            ${escapeHtml(item.theory.ru)}
          </p>

          <div style="font-size:0.85rem; color:var(--text-muted); line-height:1.4;">
            <b>O'zbekcha tüşuntiriş:</b> ${escapeHtml(item.theory.uz)}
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
  renderLessons(document.getElementById('view'));
};

window.startLesson = function(id) {
  const lessons = Array.isArray(window.LINGUA_LESSONS) ? window.LINGUA_LESSONS : [];
  const target = lessons.find(l => l.id === id);
  if (!target || !target.drills || target.drills.length === 0) {
    alert('В этом уроке пока нет интерактивных упражнений.');
    return;
  }
  currentLessonId = id;
  // Создаем изолированную копию очереди упражнений
  lessonDrillQueue = JSON.parse(JSON.stringify(target.drills));
  drillConstructedTokens = [];
  renderLessons(document.getElementById('view'));
};

function renderLessonWorkout(container, lesson) {
  if (lessonDrillQueue.length === 0) {
    saveLessonCompleted(lesson.id);
    container.innerHTML = `
      <div class="lessons-container" style="text-align:center; padding:2rem 1rem;">
        <div class="lesson-card" style="padding:2.5rem 1.5rem;">
          <div style="font-size:3.5rem; margin-bottom:0.5rem;">🎉</div>
          <h2>Урок успешно освоен на 100%!</h2>
          <p style="color:var(--text-muted); max-width:520px; margin:0.5rem auto 1.5rem auto; line-height:1.5;">
            Все упражнения выполнены безошибочно, а допущенные неточности ликвидированы через цикл повторений.
            Конструкция <b>«${escapeHtml(lesson.formula)}»</b> надёжно усвоена.
          </p>
          <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="currentLessonId = null; renderLessons(document.getElementById('view'));">
              К списку уроков
            </button>
            <button class="btn" onclick="startLesson('${lesson.id}')">
              Пройти повторно 🔁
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
        <button class="btn" onclick="currentLessonId = null; renderLessons(document.getElementById('view'));">
          ← Выход к урокам
        </button>
        <span class="lesson-badge">${lesson.level}: ${escapeHtml(lesson.title.ru)}</span>
        <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted);">
          Осталось задач: ${remaining}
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

// ПРОВЕРКА ОТВЕТА С АДАПТИВНОЙ ПЕТЛЕЙ ОШИБОК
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
    // ВЕРНО
    feedbackEl.className = 'drill-feedback feedback-success';
    feedbackEl.innerHTML = `<b>Отлично! Абсолютно верно.</b><br><span>${escapeHtml(correctAnswer)}</span>`;
    if (btnCheck) btnCheck.disabled = true;

    speak(correctAnswer, 'en-US');

    setTimeout(() => {
      lessonDrillQueue.shift(); // Удаляем решённый вопрос
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 1300);

  } else {
    // ОШИБКА: отправка вопроса в конец очереди
    feedbackEl.className = 'drill-feedback feedback-error';
    feedbackEl.innerHTML = `
      <b>Ошибка в структуре предложения!</b><br>
      Правильный порядок: <u>${escapeHtml(correctAnswer)}</u><br>
      <span style="font-size:0.8rem; margin-top:0.35rem; display:inline-block;">
        ⚠️ Этот пример вернётся в конце урока для закрепления.
      </span>
    `;

    if (btnCheck) btnCheck.disabled = true;

    setTimeout(() => {
      const failedItem = lessonDrillQueue.shift();
      lessonDrillQueue.push(failedItem);
      drillConstructedTokens = [];
      renderLessonWorkout(document.getElementById('view'), lesson);
    }, 3200);
  }
};

// 6. МОДУЛЬ ФЛИП-КАРТОЧЕК (FLASHCARDS)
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
            ${levels.map(l => `
              <button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>
            `).join('')}
          </div>
        </div>
        <div class="flashcard-card" style="padding: 2.5rem; text-align: center;">
          <p style="color: var(--text-muted); margin: 0;">В выбранной категории нет слов.</p>
        </div>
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
          ${levels.map(l => `
            <button class="pill ${fcLevel === l ? 'active' : ''}" onclick="setFcLevel('${l}')">${l}</button>
          `).join('')}
        </div>
        <div class="flashcard-counter">
          ${fcIndex + 1} / ${fcFilteredWords.length}
        </div>
      </div>

      <div class="flashcard-wrapper" onclick="toggleFcFlip()">
        <div class="flashcard-inner ${fcFlipped ? 'is-flipped' : ''}">
          <!-- Лицевая сторона (EN) -->
          <div class="flashcard-face flashcard-front">
            <span class="flashcard-badge">${escapeHtml(word.level || 'A1')}</span>
            <div class="flashcard-word">${escapeHtml(word.en)}</div>
            <div class="flashcard-category">${escapeHtml(word.category || 'общее')}</div>
            <div class="flashcard-hint">Нажмите, чтобы перевернуть 👆</div>
          </div>
          <!-- Оборотная сторона (RU + UZ) -->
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
        <button class="btn btn-primary" onclick="speakFcWord(event, '${escapeHtml(word.en.replace(/'/g, "\\'"))}')">
          🔊 Озвучить
        </button>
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

// 7. МОДУЛЬ ПРАКТИКИ И SRS (PRACTICE)
function renderPractice(container) {
  const words = loadWords();
  if (words.length === 0) {
    container.innerHTML = `<div class="card" style="text-align:center; padding:2rem;">Словарь пуст.</div>`;
    return;
  }

  if (!srsCurrentCard) {
    srsCurrentCard = words[Math.floor(Math.random() * words.length)];
    srsInputSubmitted = false;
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

        <form id="srsForm" onsubmit="handleSrsSubmit(event)">
          <label style="font-size:0.88rem; color:var(--text-muted); display:block; margin-bottom:0.4rem;">
            Введите перевод (на русском или узбекском):
          </label>
          <input type="text" id="srsInput" class="input-text" autocomplete="off" autofocus 
                 placeholder="Например: ${escapeHtml(srsCurrentCard.ru.split('/')[0])}..." style="width:100%; margin-bottom:1rem;" />

          <div id="srsResult" style="display:none; padding:0.75rem; border-radius:0.5rem; margin-bottom:1rem; font-size:0.9rem;"></div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn" onclick="nextSrsCard()">Пропустить ↷</button>
            <button type="submit" class="btn btn-primary" id="srsSubmitBtn">Проверить ✓</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

window.handleSrsSubmit = function(e) {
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
    res.innerHTML = `<b>Верно!</b><br>RU: ${escapeHtml(srsCurrentCard.ru)}<br>UZ: ${escapeHtml(srsCurrentCard.uz)}`;
  } else {
    res.style.background = 'rgba(239, 68, 68, 0.12)';
    res.style.color = '#ef4444';
    res.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    res.innerHTML = `<b>Не совсем так.</b><br>Правильный ответ:<br>RU: <b>${escapeHtml(srsCurrentCard.ru)}</b><br>UZ: <b>${escapeHtml(srsCurrentCard.uz)}</b>`;
  }

  btn.innerText = 'Далее ▶';
  btn.onclick = function() { nextSrsCard(); };
  input.disabled = true;
};

window.nextSrsCard = function() {
  srsCurrentCard = null;
  renderPractice(document.getElementById('view'));
};

// 8. МОДУЛЬ СЛОВАРЯ (WORDS & CSV UPSERT)
function renderWords(container) {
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
          ${levels.map(l => `
            <button class="pill ${dictLevelFilter === l ? 'active' : ''}" onclick="setDictLevel('${l}')">${l}</button>
          `).join('')}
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
            Показаны первые 150 слов из ${filtered.length}. Уточните поисковый запрос для отображения остальных.
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

window.handleDictSearch = function(val) {
  dictSearchQuery = val;
  renderWords(document.getElementById('view'));
};

window.setDictLevel = function(lvl) {
  dictLevelFilter = lvl;
  renderWords(document.getElementById('view'));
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

// 9. МОДУЛЬ СИТУАЦИЙ (SITUATIONS)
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
        <h2 style="margin:0 0 0.25rem 0;">💬 Диалоги и речевые ситуации</h2>
        <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">
          Реальная живая коммуникация по уровням сложности (A1–C2)
        </p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:1rem;">
        ${situations.length === 0 ? `
          <div class="card" style="text-align:center; padding:2rem; grid-column:1/-1;">
            Модуль диалогов формируется и будет доступен после грамматического курса.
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

// 10. МОДУЛЬ СТАТИСТИКИ И НАСТРОЕК (STATS / SETTINGS)
function renderStats(container) {
  const words = loadWords();
  const progress = getLessonsProgress();
  const masteredCount = Object.values(progress).filter(p => p.mastered).length;
  const currentTheme = document.documentElement.dataset.theme || 'auto';

  container.innerHTML = `
    <div style="max-width:680px; margin:0 auto; display:flex; flex-direction:column; gap:1.25rem;">
      <h2>⚙️ Настройки и статистика прогресса</h2>

      <div class="card" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:1rem; text-align:center;">
        <div>
          <div style="font-size:1.8rem; font-weight:700; color:var(--accent);">${words.length}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Слов в словаре</div>
        </div>
        <div>
          <div style="font-size:1.8rem; font-weight:700; color:#10b981;">${masteredCount}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Освоено уроков (100%)</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.75rem 0;">Оформление интерфейса</h3>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="pill ${currentTheme === 'auto' ? 'active' : ''}" onclick="applyTheme('auto')">🌓 Системная</button>
          <button class="pill ${currentTheme === 'light' ? 'active' : ''}" onclick="applyTheme('light')">☀️ Светлая</button>
          <button class="pill ${currentTheme === 'dark' ? 'active' : ''}" onclick="applyTheme('dark')">🌙 Тёмная</button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.5rem 0;">Резервное копирование и сброс</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:1rem;">
          Сброс вернёт базу слов к оригинальному набору приложения и очистит прогресс тренировок.
        </p>
        <button class="btn" style="border-color:#ef4444; color:#ef4444;" onclick="resetAllProgress()">
          Сбросить локальные данные и кэш ⚠️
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
  renderStats(document.getElementById('view'));
};

window.resetAllProgress = function() {
  if (!confirm('Вы уверены, что хотите сбросить прогресс уроков и восстановить стартовый словарь?')) return;
  try {
    localStorage.removeItem('lingua-words-v1');
    localStorage.removeItem('lingua-lessons-mastery');
    saveWords(getFreshStarter());
    alert('Данные успешно сброшены к начальным.');
    navigate('lessons');
  } catch(e) {
    alert('Ошибка сброса: ' + e);
  }
};

// 11. ГЛОБАЛЬНЫЙ РОУТЕР
const routes = {
  lessons: renderLessons,
  flashcards: renderFlashcards,
  practice: renderPractice,
  words: renderWords,
  situations: renderSituations,
  stats: renderStats
};

function navigate(page) {
  if (!routes[page]) page = 'lessons';
  currentPage = page;

  // Обновляем визуальное состояние кнопок навигации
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

// 12. СТАРТ ПРИЛОЖЕНИЯ
document.addEventListener('DOMContentLoaded', () => {
  // Навешиваем клики на навигационные кнопки
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('button[data-page]');
    if (target) {
      const targetPage = target.getAttribute('data-page');
      if (targetPage) {
        navigate(targetPage);
      }
    }
  });

  // Запуск со страницы по умолчанию
  navigate('lessons');
});
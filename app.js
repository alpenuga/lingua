'use strict';

// Включение сохранённой темы при старте
try {
  document.documentElement.dataset.theme = localStorage.getItem('lingua-theme') || 'auto';
} catch (e) {}

const $ = s => document.querySelector(s);
const view = $('#view');
const scenarios = window.LINGUA_SITUATIONS || [];
const lessonTopics = window.LINGUA_LESSONS || [];
const KEY = 'lingua-master-v2';

// Чистое копирование дефолтных слов без мутации оригинала
function getFreshStarter() {
  return JSON.parse(JSON.stringify(window.LINGUA_STARTER_WORDS || []));
}

/* ================= 1. ЗВУКОВЫЕ ЭФФЕКТЫ ================= */
let audioCtx = null;
function playFx(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.25);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  } catch (e) {}
}

/* ================= 2. БАЗА ДАННЫХ ================= */
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch {}

if (!db || !Array.isArray(db.words) || db.words.length === 0) {
  db = { words: getFreshStarter() };
} else {
  const existing = new Set(db.words.map(w => (w.en || '').toLowerCase()));
  getFreshStarter().forEach(w => {
    if (!existing.has((w.en || '').toLowerCase())) db.words.push(w);
  });
}

db.courseProgress ||= { en: {}, uz: {} };
db.srs ||= { en: {}, uz: {} };
db.scenarioProgress ||= { en: {}, uz: {} };
db.pronProgress ||= { en: 0, uz: 0 };

let page = 'home', lang = 'en', situationIndex = 0, pronIndex = 0, activeLesson = null;
let page = 'home', lang = 'en', situationIndex = 0, pronIndex = 0, activeLesson = null, fcIndex = 0, fcFlipped = false, fcLevel = 'ALL';
let filterLevel = 'ALL', filterCategory = 'ALL', filterFav = false;
let quizState = { current: null, options: [], score: 0, total: 0, answered: false };

const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

const normalize = s => String(s).toLocaleLowerCase()
  .replace(/o['‘ʼ`ʻ’]/g, 'ö').replace(/g['‘ʼ`ʻ’]/g, 'ğ').replace(/sh/g, 'ş').replace(/ch/g, 'ç')
  .replace(/[.,!?ʼ'’]/g, '').replace(/\s+/g, ' ').trim();

// Проверка совпадения ответа с учётом вариантов через слэш (например, sen/siz)
function matchAnswer(userInput, target) {
  let u = normalize(userInput);
  let t = normalize(target);
  if (!u) return false;
  if (u === t) return true;
  let parts = String(target).split(/[/;,]/).map(p => normalize(p)).filter(Boolean);
  return parts.includes(u);
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch { alert('Хранилище браузера переполнено'); }
}

function speak(t, l) {
  if (!('speechSynthesis' in window)) return;
  let voices = speechSynthesis.getVoices();
  let voice = voices.find(v => v.lang.toLowerCase().startsWith(l));
  let u = new SpeechSynthesisUtterance(t);
  u.lang = l === 'en' ? 'en-US' : 'uz-UZ';
  u.rate = 0.85;
  if (voice) u.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

function voiceBtn(t, l) {
  return `<button class="btn-voice" data-speak="${safe(t)}" data-voice="${l}" title="Озвучить">🔊 ${l.toUpperCase()}</button>`;
}

function list() {
  return scenarios.filter(s => s.lang === lang);
}

function dueWords() {
  return db.words.filter(w => !db.srs[lang][w.id] || db.srs[lang][w.id].due <= Date.now());
}

/* ================= 3. CSV ЭКСПОРТ/ИМПОРТ ================= */
function exportToCSV() {
  let header = 'en,ru,uz,level,category\n';
  let rows = db.words.map(w => 
    `"${(w.en||'').replace(/"/g,'""')}","${(w.ru||'').replace(/"/g,'""')}","${(w.uz||'').replace(/"/g,'""')}","${w.level||'A1'}","${w.category||'Общее'}"`
  ).join('\n');
  let blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `lingua-words.csv`;
  a.click();
}

function importCSV(text) {
  let lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (lines.length < 2) return alert('Файл пуст или поврежден.');

  const wordMap = new Map();
  db.words.forEach(w => wordMap.set(normalize(w.en), w));

  let added = 0;
  let updated = 0;

  for (let i = 1; i < lines.length; i++) {
    let cells = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
    if (cells.length >= 3) {
      let [en, ru, uz, level, category] = cells;
      let norm = normalize(en);

      if (wordMap.has(norm)) {
        let existing = wordMap.get(norm);
        existing.ru = ru;
        existing.uz = uz;
        if (level) existing.level = level;
        if (category) existing.category = category;
        updated++;
      } else {
        let newWord = {
          id: 'csv-' + Date.now() + '-' + Math.random().toString(36).slice(2),
          en, ru, uz,
          level: level || 'A1',
          category: category || 'Пользовательские',
          favorite: false
        };
        db.words.push(newWord);
        wordMap.set(norm, newWord);
        added++;
      }
    }
  }

  save();
  alert(`Результат импорта:\n✅ Добавлено новых слов: ${added}\n🔄 Исправлено/обновлено существующих: ${updated}`);
  render();
}

/* ================= 4. СТРАНИЦЫ ИНТЕРФЕЙСА ================= */
function home() {
  let c2Count = db.words.filter(w => w.level === 'C2').length;
  let doneLessons = Object.values(db.courseProgress[lang]).filter(Boolean).length;
  return `
    <section>
      <h2>Lingua Master: Платформа A1 – C2</h2>
      <p>Освоение английского и узбекского языков с самопроверкой и интервальным повторением.</p>
      <div class="card">
        <h3>Выбран язык: <b>${lang === 'en' ? '🇬🇧 English (A1-C2)' : '🇺🇿 O‘zbek tili (A1-C2)'}</b></h3>
        <p>📚 Всего слов: <b>${db.words.length}</b> (Уровень C2: <b>${c2Count}</b>)</p>
        <p>🎓 Пройдено тем курса: <b>${doneLessons} / ${lessonTopics.length}</b></p>
        <p>🔁 Слов к повторению: <b>${dueWords().length}</b></p>
      </div>
    </section>
  `;
}

function course() {
  let doneCount = Object.values(db.courseProgress[lang]).filter(Boolean).length;
  if (activeLesson === null) {
    return `
      <section>
        <h2>📚 Интерактивный курс (${lang === 'en' ? 'English' : 'O‘zbek'})</h2>
        <p>Сдано тем: <b>${doneCount}</b> из <b>${lessonTopics.length}</b></p>
        <div class="progress"><span style="width:${(doneCount / lessonTopics.length) * 100}%"></span></div>
        <div style="display:grid;gap:12px;margin-top:15px">
          ${lessonTopics.map((t, i) => {
            let isPassed = !!db.courseProgress[lang][i];
            let focusText = lang === 'en' ? t[2] : t[3];
            return `
              <article class="card" style="border-left: 5px solid ${isPassed ? 'var(--success,#16a34a)' : 'var(--border)'}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-weight:bold;background:var(--panel-subtle);padding:2px 8px;border-radius:4px">${t[0]}</span>
                  <span style="font-size:0.9rem">${isPassed ? '✅ Сдано' : '⏳ Не пройден'}</span>
                </div>
                <h3 style="margin:8px 0">${i + 1}. ${safe(t[1])}</h3>
                <p class="muted" style="margin:0 0 10px 0">${safe(focusText)}</p>
                <button data-start-lesson="${i}" style="background:${isPassed ? 'var(--panel-subtle)' : 'var(--accent)'};color:${isPassed ? 'var(--text)' : '#fff'}">
                  ${isPassed ? 'Пройти повторно 🔄' : 'Начать урок ▶'}
                </button>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }
  let t = lessonTopics[activeLesson];
  let grammarFocus = lang === 'en' ? t[2] : t[3];
  let targetPhrase = lang === 'en' ? t[4] : t[5];
  let ruPrompt = t[6];
  let words = targetPhrase.replace(/[.,!?]/g, '').split(/\s+/).sort(() => Math.random() - 0.5);
  return `
    <section>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button id="backToCourseList">← К списку тем</button>
        <span style="background:var(--accent);color:#fff;padding:4px 10px;border-radius:6px;font-weight:bold">${t[0]}</span>
      </div>
      <article class="card">
        <h2 style="margin:4px 0 8px 0">${safe(t[1])}</h2>
        <p><b>Грамматика:</b> ${safe(grammarFocus)}</p>
        
        <details class="hint-spoiler">
          <summary>👁️ Показать подсказку и образец речи</summary>
          <div class="hint-content">
            <div style="font-size:1.15rem;font-weight:bold;color:var(--accent);margin-bottom:6px">
              ${safe(targetPhrase)}
            </div>
            ${voiceBtn(targetPhrase, lang)}
          </div>
        </details>

        <h3>✍️ Переведите фразу:</h3>
        <div class="lesson-prompt-box">${safe(ruPrompt)}</div>
        <input id="lessonInput" placeholder="Введите перевод или соберите словами..." style="width:100%;font-size:1.05rem;padding:10px;margin-bottom:12px">
        
        <div id="wordChips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
          ${words.map(w => `<button type="button" class="chip-word">${safe(w)}</button>`).join('')}
          <button type="button" id="clearLessonInput" class="chip-clear">⌫ Очистить</button>
        </div>
        <button id="checkLesson" style="background:var(--success,#16a34a);color:#fff;padding:12px 20px;font-size:1.1rem;width:100%">
          Проверить ответ
        </button>
        <div id="lessonFeedback" style="margin-top:15px;font-weight:bold;font-size:1.1rem"></div>
        <div id="lessonNextNav" style="margin-top:15px"></div>
      </article>
    </section>
  `;
}

function situations() {
  let s = list()[situationIndex];
  if (!s) return '<section>Нет доступных диалогов.</section>';
  let isDone = !!db.scenarioProgress[lang][s.id];
  return `
    <section>
      <h2>🎭 ${safe(s.title)} · ${s.level}</h2>
      <label>Выберите ситуацию:
        <select id="scenarioSelect" style="margin-top:4px">
          ${list().map((x, i) => `<option value="${i}" ${i === situationIndex ? 'selected' : ''}>${safe(x.title)} (${x.level})</option>`).join('')}
        </select>
      </label>
      <div style="margin:14px 0">
        ${s.lines.filter(x => x.speaker !== 'You').map(x => `
          <div class="card" style="border-left:4px solid var(--accent)">
            <b>${safe(x.speaker)}:</b> ${safe(x.text)} ${voiceBtn(x.text, lang)}
            <p class="muted" style="margin-top:4px">${safe(x.ru)}</p>
          </div>
        `).join('')}
        <div id="dialogueUserReply" class="${isDone ? '' : 'hidden'}">
          <div class="card" style="border-left:4px solid var(--success,#16a34a);background:rgba(22,163,74,0.1)">
            <b>You:</b> ${safe(s.answer)} ${voiceBtn(s.answer, lang)}
          </div>
        </div>
      </div>
      <div class="card">
        <h3>✍️ Ваша реплика:</h3>
        <p style="font-size:1.05rem;font-weight:bold;margin:8px 0">${safe(s.prompt)}</p>
        <input id="situationInput" placeholder="Введите ответ на ${lang === 'en' ? 'английском' : 'узбекском'}..." style="width:100%">
        <p id="feedback" role="status" style="margin-top:10px;font-weight:bold"></p>
        <div class="btn-row">
          <button id="checkSituation">Проверить</button>
          <button id="nextSituation" class="btn-secondary">Следующая →</button>
        </div>
      </div>
    </section>
  `;
}

function pronunciation() {
  let s = list()[pronIndex];
  if (!s) return '<section>Нет фраз для произношения.</section>';
  return `
    <section>
      <h2>🎙️ Тренировка произношения</h2>
      <div class="card">
        <h3 style="font-size:1.3rem;color:var(--accent);margin-bottom:6px">${safe(s.answer)}</h3>
        <p class="muted">${safe(s.prompt)}</p>
        <div style="margin-top:12px;display:flex;gap:8px">
          ${voiceBtn(s.answer, lang)} 
          <button id="startSpeech" style="flex:1">🎤 Сказать в микрофон</button>
        </div>
      </div>
      <p id="speechStatus" role="status" class="muted" style="margin-bottom:8px"></p>
      
      <input id="speechInput" placeholder="Текст появится здесь или введите вручную..." style="width:100%">
      <p id="feedback" role="status" style="margin-top:10px;font-weight:bold"></p>
      <div class="btn-row">
        <button id="checkSpeech">Сравнить речь</button>
        <button id="nextPron" class="btn-secondary">Следующая фраза →</button>
      </div>
    </section>
  `;
}

function review() {
  let due = dueWords(), w = due[0];
  return `
    <section>
      <h2>🔁 Интервальное повторение (${lang.toUpperCase()})</h2>
      <p class="muted">Осталось повторить сегодня: <b>${due.length}</b></p>
      ${w ? `
        <article class="card" style="text-align:center;padding:24px 16px;margin-top:12px">
          <span style="border:1px solid var(--border);padding:2px 8px;border-radius:10px;font-size:0.8rem">${w.level || 'A1'}</span>
          <h2 style="font-size:2.2rem;margin:16px 0 20px 0">${safe(w.ru)}</h2>
          
          <input id="srsInput" placeholder="Введите перевод..." style="width:100%;max-width:360px;margin:0 auto 12px auto;text-align:center;font-size:1.1rem;display:block">
          
          <div id="srsActionBtns" class="btn-row" style="max-width:360px;margin:0 auto">
            <button id="checkSrs">Проверить</button>
            <button id="reveal" class="btn-secondary">Не помню</button>
          </div>
          <div id="reviewAnswer" class="hidden" style="margin-top:20px;border-top:1px solid var(--border);padding-top:16px">
            <div id="srsFeedback" style="font-weight:bold;font-size:1.1rem;margin-bottom:10px"></div>
            <h2 style="color:var(--accent);margin-bottom:10px">${safe(w[lang])}</h2>
            ${voiceBtn(w[lang], lang)}
            <p style="margin:16px 0 10px 0" class="muted">Как легко вам далось это слово?</p>
            <div class="btn-row" style="max-width:360px;margin:0 auto">
              <button data-grade="again" style="background:#dc2626;color:#fff">Забыл (10 мин)</button>
              <button data-grade="good" style="background:#d97706;color:#fff">Помню</button>
              <button data-grade="easy" style="background:#16a34a;color:#fff">Легко</button>
            </div>
          </div>
        </article>
      ` : '<div class="card" style="text-align:center;padding:30px"><h3>🎉 Все слова повторены!</h3><p class="muted">Отличная работа на сегодня.</p></div>'}
    </section>
  `;
}

function flashcards() {
  let words = db.words;
  if (fcLevel !== 'ALL') {
    words = words.filter(w => w.level === fcLevel);
  }
  if (!words.length) {
    return `
      <section class="flashcards-container">
        <h2>🎴 Флип-карточки</h2>
        <div class="card" style="text-align:center;padding:24px;margin-top:12px">
          <p>Нет слов для выбранного уровня.</p>
          <select id="fcLevelSelect" style="margin-top:10px">
            ${['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => `<option value="${l}" ${fcLevel === l ? 'selected':''}>Уровень: ${l}</option>`).join('')}
          </select>
        </div>
      </section>
    `;
  }
  if (fcIndex >= words.length) fcIndex = 0;
  if (fcIndex < 0) fcIndex = words.length - 1;
  let w = words[fcIndex];
  let targetWord = w[lang] || w.en;
  let otherLang = lang === 'en' ? 'uz' : 'en';
  let otherText = w[otherLang] || '';

  return `
    <section class="flashcards-container">
      <div class="flashcards-header">
        <select id="fcLevelSelect" style="font-size:0.85rem;padding:4px 8px;border-radius:6px">
          ${['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => `<option value="${l}" ${fcLevel === l ? 'selected':''}>Уровень: ${l}</option>`).join('')}
        </select>
        <span id="fc-counter">${fcIndex + 1} / ${words.length}</span>
        <button class="fc-audio-btn" id="fc-sound" title="Озвучить">🔊</button>
      </div>

      <div class="flashcard-wrapper" id="fc-card-trigger">
        <div class="flashcard-inner ${fcFlipped ? 'flipped' : ''}" id="fc-card-inner">
          <!-- Лицевая сторона (Изучаемый язык: EN или UZ) -->
          <div class="flashcard-face flashcard-front">
            <div class="flashcard-badge-row">
              <span class="category-tag">${safe(w.category || 'Общее')}</span>
              <span class="level-badge ${(w.level || 'a1').toLowerCase()}">${w.level || 'A1'}</span>
            </div>
            <div class="flashcard-content">
              <div class="flashcard-term">${safe(targetWord)}</div>
              <div class="flashcard-hint">Нажмите для перевода ↻</div>
            </div>
            <div class="flashcard-hint">${lang === 'en' ? 'English' : 'O‘zbek tili'}</div>
          </div>

          <!-- Обратная сторона (Русский + альтернативный язык) -->
          <div class="flashcard-face flashcard-back">
            <div class="flashcard-badge-row">
              <span class="category-tag">ПЕРЕВОД / TARJIMA</span>
              <span class="level-badge ${(w.level || 'a1').toLowerCase()}">${w.level || 'A1'}</span>
            </div>
            <div class="flashcard-content">
              <div class="flashcard-translation-ru">${safe(w.ru)}</div>
              <div class="flashcard-translation-uz">${safe(otherText)}</div>
            </div>
            <div class="flashcard-hint">${lang === 'en' ? 'Русский / O‘zbek (2026)' : 'Русский / English'}</div>
          </div>
        </div>
      </div>

      <div class="flashcards-controls">
        <button class="flashcards-btn" id="fc-prev">← Назад</button>
        <button class="flashcards-btn" id="fc-shuffle" title="Случайная карточка">🔀</button>
        <button class="flashcards-btn primary" id="fc-next">Вперёд →</button>
      </div>
    </section>
  `;
}

function dictionary() {
  const categories = ['ALL', ...new Set(db.words.map(w => w.category || 'Общее'))];
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  return `
    <section>
      <h2>📚 Словарь (${db.words.length})</h2>
      <div class="card" style="display:flex;flex-wrap:wrap;gap:10px">
        <input id="search" placeholder="Поиск слов, идиом..." style="flex:2;min-width:180px">
        <select id="levelFilter">
          ${levels.map(lvl => `<option value="${lvl}" ${filterLevel === lvl ? 'selected':''}>Уровень: ${lvl}</option>`).join('')}
        </select>
        <select id="catFilter">
          ${categories.map(c => `<option value="${c}" ${filterCategory === c ? 'selected':''}>${c}</option>`).join('')}
        </select>
        <button id="toggleFav">${filterFav ? '★ Избранное' : '☆ Все'}</button>
      </div>
      <div id="resultsSummary" class="muted" style="margin:10px 0"></div>
      <div id="results"></div>
    </section>
  `;
}

function results() {
  let q = normalize($('#search').value);
  let listWords = db.words.filter(w => {
    if (filterFav && !w.favorite) return false;
    if (filterLevel !== 'ALL' && w.level !== filterLevel) return false;
    if (filterCategory !== 'ALL' && w.category !== filterCategory) return false;
    if (!q) return true;
    return [w.en, w.ru, w.uz].some(t => normalize(t).includes(q));
  });
  $('#resultsSummary').textContent = `Найдено записей: ${listWords.length}`;
  $('#results').innerHTML = listWords.map(w => `
    <div class="card">
      <div style="display:flex;justify-content:space-between">
        <div>
          <span style="font-size:0.75rem;background:var(--panel-subtle);padding:2px 6px;border-radius:4px;font-weight:bold">${w.level || 'A1'}</span>
          <span style="font-size:0.8rem;color:var(--text-muted);margin-left:5px">[${safe(w.category || 'Общее')}]</span>
          <h3 style="margin:6px 0">${safe(w.en)} — ${safe(w.uz)}</h3>
          <p class="muted" style="margin:0">${safe(w.ru)}</p>
        </div>
        <button data-fav="${safe(w.id)}">${w.favorite ? '★' : '☆'}</button>
      </div>
      <p style="margin:8px 0 0 0">${voiceBtn(w.en, 'en')} ${voiceBtn(w.uz, 'uz')}</p>
    </div>
  `).join('') || '<p>Ничего не найдено.</p>';
}

function quiz() {
  if (!quizState.current) {
    if (db.words.length < 4) return '<section>Нужно минимум 4 слова в словаре для квиза.</section>';
    let target = db.words[Math.floor(Math.random() * db.words.length)];
    let opts = [target];
    let attempts = 0;
    while (opts.length < 4 && attempts < 100) {
      attempts++;
      let r = db.words[Math.floor(Math.random() * db.words.length)];
      if (!opts.some(o => o.id === r.id)) opts.push(r);
    }
    quizState.current = target;
    quizState.options = opts.sort(() => Math.random() - 0.5);
    quizState.answered = false;
  }
  let w = quizState.current;
  return `
    <section>
      <h2>🎯 Квиз (${w.level || 'A1'})</h2>
      <p>Счёт: <b>${quizState.score}</b> из <b>${quizState.total}</b></p>
      <div class="card" style="text-align:center">
        <p class="muted">[${safe(w.category || 'Общее')}] Выберите верный перевод:</p>
        <h2 style="font-size:2rem;margin:10px 0">${safe(w.ru)}</h2>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:20px">
          ${quizState.options.map(o => `
            <button class="quiz-btn" data-qid="${o.id}" ${quizState.answered ? 'disabled':''}>${safe(o[lang])}</button>
          `).join('')}
        </div>
        <div id="quizFeedback" style="margin-top:15px;font-weight:bold"></div>
      </div>
    </section>
  `;
}

function editor() {
  return `
    <section>
      <h2>✏️ Добавить или изменить слово</h2>
      <form id="wordForm" class="card">
        <input name="id" type="hidden">
        <p><label>English:<br><input name="en" required maxlength="120"></label></p>
        <p><label>Русский:<br><input name="ru" required maxlength="120"></label></p>
        <p><label>O‘zbek (2026):<br><input name="uz" required maxlength="120"></label></p>
        <p><label>Уровень:
          <select name="level"><option selected>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option>C2</option></select>
        </label></p>
        <p><label>Категория:<br><input name="category" value="Общее"></label></p>
        <button type="submit" style="width:100%;margin-top:8px">Сохранить слово</button>
      </form>
    </section>
  `;
}

function data() {
  return `
    <section>
      <h2>💾 Управление базой и CSV</h2>
      <div class="card">
        <h3>Экспорт и Импорт CSV (Excel)</h3>
        <p class="muted" style="margin-bottom:12px">Массовая загрузка и выгрузка словарей.</p>
        <div class="btn-row">
          <button id="exportCSV">📥 Экспорт CSV</button>
          <button id="importCSVBtn" class="btn-secondary">📤 Импорт CSV</button>
        </div>
        <input type="file" id="csvFileInput" accept=".csv" class="hidden">
      </div>
      <div class="card" style="margin-top:15px">
        <h3>Резервное копирование и сброс</h3>
        <p class="muted" style="margin-bottom:12px">Управление целостностью базы данных приложения.</p>
        <div class="btn-row">
          <button id="exportJSON">Бэкап (JSON)</button>
          <button id="resetDefaults" class="btn-secondary">Сброс словаря к A1-C2</button>
          <button id="hardReset" style="background:#dc2626;color:#fff">⚠️ Очистить всё (Hard Reset)</button>
        </div>
      </div>
    </section>
  `;
}

/* ================= 5. ДИСПЕТЧЕР СОБЫТИЙ ================= */
function render() {
  const routes = { home, course, situations, pronunciation, flashcards, dictionary, review, quiz, editor, data };
  view.innerHTML = (routes[page] || routes.home)();

  // Логика активного урока в Курсе
  if (page === 'course' && activeLesson !== null) {
    $('#backToCourseList').onclick = () => { activeLesson = null; render(); };
    document.querySelectorAll('.chip-word').forEach(chip => {
      chip.onclick = () => {
        let inp = $('#lessonInput');
        inp.value = (inp.value ? inp.value.trim() + ' ' : '') + chip.textContent.trim();
        inp.focus();
      };
    });
    $('#clearLessonInput').onclick = () => {
      $('#lessonInput').value = '';
      $('#lessonInput').focus();
    };
    const doCheckLesson = () => {
      let t = lessonTopics[activeLesson];
      let target = lang === 'en' ? t[4] : t[5];
      let userText = $('#lessonInput').value.trim();
      if (!userText) {
        $('#lessonFeedback').textContent = '⚠️ Пожалуйста, соберите или введите фразу.';
        return;
      }
      if (normalize(userText) === normalize(target)) {
        db.courseProgress[lang][activeLesson] = true;
        save();
        playFx('correct');
        $('#lessonFeedback').innerHTML = '🎉 <span style="color:var(--success,#16a34a)">Верно! Урок успешно сдан!</span>';
        
        let nextIdx = activeLesson + 1;
        if (nextIdx < lessonTopics.length) {
          $('#lessonNextNav').innerHTML = `<button id="goNextLesson" style="width:100%">Следующий урок (${lessonTopics[nextIdx][0]}) →</button>`;
          $('#goNextLesson').onclick = () => { activeLesson = nextIdx; render(); };
        } else {
          $('#lessonNextNav').innerHTML = `<p style="color:var(--success,#16a34a)">🏆 Поздравляем! Весь курс пройден до уровня C2!</p>`;
        }
      } else {
        playFx('wrong');
        $('#lessonFeedback').innerHTML = `❌ <span style="color:#ef4444">Не совсем так.</span><br><small class="muted">Образец: ${safe(target)}</small>`;
      }
    };
    $('#checkLesson').onclick = doCheckLesson;
    $('#lessonInput').onkeydown = e => { if (e.key === 'Enter') doCheckLesson(); };
  }

  // Логика Диалогов
  if (page === 'situations') {
    $('#scenarioSelect').onchange = e => { situationIndex = +e.target.value; render(); };
    const doCheckSituation = () => {
      let s = list()[situationIndex];
      let ok = matchAnswer($('#situationInput').value, s.answer);
      if (ok) {
        playFx('correct');
        db.scenarioProgress[lang][s.id] = true;
        save();
        $('#feedback').innerHTML = '<span style="color:var(--success,#16a34a)">✅ Превосходно! Ответ совпал.</span>';
        $('#dialogueUserReply').classList.remove('hidden');
      } else {
        playFx('wrong');
        $('#feedback').innerHTML = '<span style="color:#ef4444">❌ Не совпало.</span> Образец: ' + safe(s.answer);
      }
    };
    $('#checkSituation').onclick = doCheckSituation;
    $('#situationInput').onkeydown = e => { if (e.key === 'Enter') doCheckSituation(); };
    $('#nextSituation').onclick = () => {
      situationIndex = (situationIndex + 1) % Math.max(1, list().length);
      render();
    };
  }

  // Логика Речи
  if (page === 'pronunciation') {
    $('#nextPron').onclick = () => {
      pronIndex = (pronIndex + 1) % Math.max(1, list().length);
      render();
    };
    $('#checkSpeech').onclick = () => {
      let text = $('#speechInput').value.trim();
      let ok = matchAnswer(text, list()[pronIndex].answer);
      if (ok) {
        playFx('correct');
        $('#feedback').innerHTML = '<span style="color:var(--success,#16a34a)">✅ Отлично! Фраза совпала.</span>';
      } else {
        playFx('wrong');
        $('#feedback').innerHTML = `Распознано: "${safe(text)}".<br>Образец: ${safe(list()[pronIndex].answer)}`;
      }
      db.pronProgress[lang]++;
      save();
    };
    $('#startSpeech').onclick = () => {
      let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return $('#speechStatus').textContent = 'Распознавание недоступно в этом браузере.';
      let r = new SR();
      r.lang = lang === 'en' ? 'en-US' : 'uz-UZ';
      r.onresult = e => { 
        $('#speechInput').value = e.results[0][0].transcript; 
        $('#speechStatus').textContent = 'Речь распознана!'; 
      };
      r.onerror = () => {
        $('#speechStatus').textContent = 'Ошибка распознавания или микрофон недоступен.';
      };
      try { r.start(); $('#speechStatus').textContent = 'Слушаю... говорите'; } catch {}
    };
  }

  // Логика Повторения (SRS)
  if (page === 'review') {
    let due = dueWords(), w = due[0];
    if (w) {
      const showAnswer = (isCorrect) => {
        $('#reviewAnswer').classList.remove('hidden');
        $('#srsActionBtns').classList.add('hidden');
        if (isCorrect !== undefined) {
          $('#srsFeedback').innerHTML = isCorrect ? '<span style="color:var(--success,#16a34a)">✅ Верно!</span>' : '<span style="color:#ef4444">❌ Ошибка в написании</span>';
          playFx(isCorrect ? 'correct' : 'wrong');
        }
      };
      const doCheckSrs = () => {
        let typed = $('#srsInput').value;
        showAnswer(matchAnswer(typed, w[lang]));
      };
      $('#checkSrs').onclick = doCheckSrs;
      $('#srsInput').onkeydown = e => { if (e.key === 'Enter') doCheckSrs(); };
      $('#reveal').onclick = () => showAnswer();
    }
  }

  // Логика Флип-карточек
  if (page === 'flashcards') {
    let words = db.words;
    if (fcLevel !== 'ALL') words = words.filter(w => w.level === fcLevel);
    let w = words[fcIndex];

    // Клик по карточке — плавный 3D-переворот без перерисовки страницы
    const trigger = $('#fc-card-trigger');
    if (trigger) {
      trigger.onclick = () => {
        fcFlipped = !fcFlipped;
        $('#fc-card-inner').classList.toggle('flipped', fcFlipped);
        playFx('click');
      };
    }

    // Озвучка текущего слова
    const soundBtn = $('#fc-sound');
    if (soundBtn && w) {
      soundBtn.onclick = (e) => {
        e.stopPropagation();
        speak(w[lang] || w.en, lang);
      };
    }

    // Кнопка Назад
    const prevBtn = $('#fc-prev');
    if (prevBtn && words.length) {
      prevBtn.onclick = () => {
        fcFlipped = false;
        fcIndex = (fcIndex - 1 + words.length) % words.length;
        render();
      };
    }

    // Кнопка Вперёд
    const nextBtn = $('#fc-next');
    if (nextBtn && words.length) {
      nextBtn.onclick = () => {
        fcFlipped = false;
        fcIndex = (fcIndex + 1) % words.length;
        render();
      };
    }

    // Кнопка Перемешать (случайная карточка)
    const shuffleBtn = $('#fc-shuffle');
    if (shuffleBtn && words.length) {
      shuffleBtn.onclick = () => {
        fcFlipped = false;
        if (words.length > 1) {
          let nextIdx;
          do {
            nextIdx = Math.floor(Math.random() * words.length);
          } while (nextIdx === fcIndex);
          fcIndex = nextIdx;
        }
        render();
      };
    }

    // Фильтр по уровням (A1-C2)
    const levelSelect = $('#fcLevelSelect');
    if (levelSelect) {
      levelSelect.onchange = (e) => {
        fcLevel = e.target.value;
        fcIndex = 0;
        fcFlipped = false;
        render();
      };
    }
  }

  if (page === 'dictionary') {
    $('#search').oninput = results;
    $('#levelFilter').onchange = e => { filterLevel = e.target.value; results(); };
    $('#catFilter').onchange = e => { filterCategory = e.target.value; results(); };
    $('#toggleFav').onclick = () => { filterFav = !filterFav; render(); };
    results();
  }

  if (page === 'editor') {
    $('#wordForm').onsubmit = e => {
      e.preventDefault();
      let f = new FormData(e.target);
      let enWord = f.get('en').trim();
      let exists = db.words.some(w => normalize(w.en) === normalize(enWord));
      if (exists) {
        alert(`Слово "${enWord}" уже есть в вашем словаре!`);
        return;
      }
      db.words.push({
        id: 'usr-' + Date.now(),
        en: enWord, 
        ru: f.get('ru').trim(), 
        uz: f.get('uz').trim(),
        level: f.get('level'), 
        category: f.get('category').trim(),
        favorite: false
      });
      save(); 
      alert('Слово успешно сохранено!'); 
      render();
    };
  }

  if (page === 'data') {
    $('#exportCSV').onclick = exportToCSV;
    $('#importCSVBtn').onclick = () => $('#csvFileInput').click();
    $('#csvFileInput').onchange = e => {
      let f = e.target.files[0];
      if (f) {
        let r = new FileReader();
        r.onload = ev => importCSV(ev.target.result);
        r.readAsText(f, 'UTF-8');
      }
    };
    $('#exportJSON').onclick = () => {
      let u = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
      let a = document.createElement('a'); a.href = u; a.download = 'lingua-backup.json'; a.click();
    };
    // Сброс только слов к исходному словарю
    $('#resetDefaults').onclick = () => {
      if (confirm('Сбросить словарный запас к базовому набору A1-C2?\nВсе добавленные через CSV и вручную слова будут удалены.')) {
        db.words = getFreshStarter();
        save();
        playFx('correct');
        alert('✅ Словарь успешно сброшен к исходному набору!');
        render();
      }
    };
    // Полное удаление всех данных приложения
    $('#hardReset').onclick = () => {
      if (confirm('⚠️ ВНИМАНИЕ: Это полностью удалит все пользовательские слова, статистику и сбросит прогресс всех курсов и диалогов!\n\nПродолжить?')) {
        localStorage.removeItem(KEY);
        location.reload();
      }
    };
  }
}

/* ================= 6. ГЛОБАЛЬНЫЕ КЛИКИ ================= */
document.addEventListener('click', e => {
  let b = e.target.closest('button');
  if (!b) return;
  playFx('click');

  if (b.dataset.page) {
    page = b.dataset.page;
    activeLesson = null;
    render();
    updateNavActive();
  }
  if (b.dataset.speak) speak(b.dataset.speak, b.dataset.voice);
  if (b.dataset.startLesson !== undefined) {
    activeLesson = +b.dataset.startLesson;
    render();
  }

  // Оценки интервального повторения
  if (b.dataset.grade) {
    let w = dueWords()[0];
    if (w) {
      let old = db.srs[lang][w.id] || { box: 0 };
      let box = b.dataset.grade === 'again' ? 0 : Math.min(5, old.box + (b.dataset.grade === 'easy' ? 2 : 1));
      let days = [0, 1, 3, 7, 14, 30][box];
      db.srs[lang][w.id] = { box, due: Date.now() + (box === 0 ? 600000 : days * 86400000) };
      save(); render();
    }
  }

  // Ответы в Квизе
  if (b.dataset.qid) {
    quizState.answered = true;
    quizState.total++;
    let correct = b.dataset.qid === quizState.current.id;
    if (correct) {
      quizState.score++;
      playFx('correct');
      b.style.background = 'var(--success,#16a34a)'; b.style.color = '#fff';
      $('#quizFeedback').textContent = '🎉 Верно!';
    } else {
      playFx('wrong');
      b.style.background = '#ef4444'; b.style.color = '#fff';
      $('#quizFeedback').textContent = `❌ Ошибка! Правильно: ${quizState.current[lang]}`;
    }
    let next = document.createElement('button');
    next.textContent = 'Следующее слово →';
    next.style.marginTop = '15px';
    next.style.width = '100%';
    next.onclick = () => { quizState.current = null; render(); };
    $('#quizFeedback').after(next);
  }

  if (b.dataset.fav) {
    let w = db.words.find(x => x.id === b.dataset.fav);
    if (w) { w.favorite = !w.favorite; save(); results(); }
  }
});

/* ================= 7. ИНИЦИАЛИЗАЦИЯ И ТЕМА ================= */
const langSelector = $('#language');
if (langSelector) {
  langSelector.value = lang;
  langSelector.onchange = e => {
    lang = e.target.value;
    activeLesson = null;
    quizState.current = null;
    render();
  };
}

let theme = 'auto';
try { theme = localStorage.getItem('lingua-theme') || 'auto'; } catch {}
const themeSelect = $('#theme');
if (themeSelect) {
  themeSelect.value = theme;
  themeSelect.onchange = e => {
    const val = e.target.value;
    document.documentElement.dataset.theme = val;
    try { localStorage.setItem('lingua-theme', val); } catch {}
  };
}
document.documentElement.dataset.theme = theme;

function updateNavActive() {
  document.querySelectorAll('#nav .pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

render();
updateNavActive();
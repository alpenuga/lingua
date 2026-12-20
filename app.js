'use strict';

const $ = s => document.querySelector(s);
const view = $('#view');
const scenarios = window.LINGUA_SITUATIONS || [];
const starter = window.LINGUA_STARTER_WORDS || [];
const lessonTopics = window.LINGUA_LESSONS || [];
const KEY = 'lingua-master-v2';

/* ================= 1. ЗВУКОВЫЕ ЭФФЕКТЫ (WEB AUDIO API) ================= */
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

/* ================= 2. БАЗА ДАННЫХ И СОСТОЯНИЕ ================= */
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch {}

if (!db || !Array.isArray(db.words) || db.words.length === 0) {
  db = { words: starter };
} else {
  const existing = new Set(db.words.map(w => (w.en || '').toLowerCase()));
  starter.forEach(w => {
    if (!existing.has((w.en || '').toLowerCase())) db.words.push(w);
  });
}

db.courseProgress ||= { en: {}, uz: {} };
db.srs ||= { en: {}, uz: {} };
db.scenarioProgress ||= { en: {}, uz: {} };
db.pronProgress ||= { en: 0, uz: 0 };

let page = 'home', lang = 'en', situationIndex = 0, pronIndex = 0, activeLesson = null;
let filterLevel = 'ALL', filterCategory = 'ALL', filterFav = false;
let quizState = { current: null, options: [], score: 0, total: 0, answered: false };

const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

const normalize = s => String(s).toLocaleLowerCase()
  .replace(/o['‘ʼ`]/g, 'ö').replace(/g['‘ʼ`]/g, 'ğ').replace(/sh/g, 'ş').replace(/ch/g, 'ç')
  .replace(/[.,!?ʼ'’]/g, '').replace(/\s+/g, ' ').trim();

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

/* ================= 3. CSV ИМПОРТ / ЭКСПОРТ ================= */
function exportToCSV() {
  let header = 'en,ru,uz,level,category\n';
  let rows = db.words.map(w => 
    `"${(w.en||'').replace(/"/g,'""')}","${(w.ru||'').replace(/"/g,'""')}","${(w.uz||'').replace(/"/g,'""')}","${w.level||'B1'}","${w.category||'Общее'}"`
  ).join('\n');
  
  let blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `lingua-words-c2.csv`;
  a.click();
}

function importCSV(text) {
  let lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (lines.length < 2) return alert('Файл пуст или поврежден.');

  let added = 0;
  for (let i = 1; i < lines.length; i++) {
    let cells = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
    if (cells.length >= 3) {
      let [en, ru, uz, level, category] = cells;
      db.words.push({
        id: 'csv-' + Date.now() + '-' + Math.random().toString(36).slice(2),
        en, ru, uz,
        level: level || 'B1',
        category: category || 'Пользовательские',
        favorite: false
      });
      added++;
    }
  }
  save();
  alert(`Импортировано слов: ${added}`);
  render();
}

/* ================= 4. СТРАНИЦЫ ИНТЕРФЕЙСА ================= */

function home() {
  let c2Count = db.words.filter(w => w.level === 'C2').length;
  let doneLessons = Object.values(db.courseProgress[lang]).filter(Boolean).length;
  return `
    <section>
      <h2>Lingua Master: Платформа A1 – C2</h2>
      <p>Освоение английского и узбекского языков от бытовой базы до уровня дипломатии и носителя языка.</p>
      <div class="card">
        <h3>Выбран язык: <b>${lang === 'en' ? '🇬🇧 English (A1-C2)' : '🇺🇿 O‘zbek tili (A1-C2)'}</b></h3>
        <p>📚 Всего слов: <b>${db.words.length}</b> (Уровень C2: <b>${c2Count}</b>)</p>
        <p>🎓 Пройдено тем курса: <b>${doneLessons} / ${lessonTopics.length}</b></p>
        <p>🔁 Слов к повторению: <b>${dueWords().length}</b></p>
      </div>
      <p class="muted">Узбекский алфавит реформы 2026 года: Ö, Ğ, Ş, Ç.</p>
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
            return `
              <article class="card" style="border-left: 5px solid ${isPassed ? '#2eb85c' : '#ccc'}">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-weight:bold;background:var(--bg-subtle,#eee);padding:2px 8px;border-radius:4px">${t[0]}</span>
                  <span style="font-size:0.9rem">${isPassed ? '✅ Сдано' : '⏳ Не пройден'}</span>
                </div>
                <h3 style="margin:8px 0">${i + 1}. ${safe(t[1])}</h3>
                <p class="muted" style="margin:0 0 10px 0">${safe(t[2])}</p>
                <button data-start-lesson="${i}" style="background:${isPassed ? 'var(--bg-subtle,#eee)' : 'var(--accent,#0066cc)'};color:${isPassed ? 'inherit' : '#fff'}">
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
  let targetPhrase = lang === 'en' ? t[3] : t[4];
  let ruPrompt = t[5];
  let words = targetPhrase.replace(/[.,!?]/g, '').split(/\s+/).sort(() => Math.random() - 0.5);

  return `
    <section>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <button id="backToCourseList">← К списку тем</button>
        <span style="background:var(--accent,#0066cc);color:#fff;padding:3px 10px;border-radius:4px;font-weight:bold">${t[0]}</span>
      </div>

      <article class="card">
        <p class="muted" style="margin:0">Тема урока:</p>
        <h2 style="margin:5px 0 10px 0">${safe(t[1])}</h2>
        <p><b>Фокус грамматики:</b> ${safe(t[2])}</p>
        
        <div style="background:var(--bg-subtle,#f4f6f8);padding:15px;border-radius:8px;margin:15px 0">
          <p class="muted" style="margin:0 0 5px 0">Образец носителя языка:</p>
          <div style="font-size:1.2rem;font-weight:bold;color:var(--accent,#0066cc);margin-bottom:5px">
            ${safe(targetPhrase)}
          </div>
          <p class="muted" style="margin:0 0 10px 0">${safe(ruPrompt)}</p>
          ${voiceBtn(targetPhrase, lang)}
        </div>

        <hr style="border:none;border-top:1px solid #ddd;margin:20px 0">

        <h3>✍️ Проверка знаний: переведите фразу</h3>
        <p>Переведите на <b>${lang === 'en' ? 'английский' : 'узбекский'}</b>:</p>
        <p style="font-size:1.1rem;font-weight:bold;padding:10px;background:var(--bg-subtle,#f9f9f9);border-left:4px solid var(--accent,#0066cc);border-radius:4px">${safe(ruPrompt)}</p>

        <input id="lessonInput" placeholder="Введите фразу или нажимайте на слова ниже..." style="width:100%;font-size:1.05rem;padding:10px;margin-bottom:10px">
        
        <div id="wordChips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:15px">
          ${words.map(w => `<button type="button" class="chip-word" style="background:var(--bg-subtle,#eef);border:1px solid #ccd;border-radius:15px;padding:5px 12px;cursor:pointer">${safe(w)}</button>`).join('')}
          <button type="button" id="clearLessonInput" style="background:#ffecec;border:1px solid #fcc;border-radius:15px;padding:5px 12px;color:#c00;cursor:pointer">⌫ Очистить</button>
        </div>

        <button id="checkLesson" style="background:#2eb85c;color:#fff;padding:12px 20px;font-size:1.1rem;width:100%">
          Проверить и зафиксировать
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
  return `
    <section>
      <h2>🎭 ${safe(s.title)} · ${s.level}</h2>
      <label>Ситуация: 
        <select id="scenarioSelect">
          ${list().map((x, i) => `<option value="${i}" ${i === situationIndex ? 'selected' : ''}>${safe(x.title)}</option>`).join('')}
        </select>
      </label>
      ${s.lines.map(x => `
        <div class="card">
          <b>${x.speaker}:</b> ${safe(x.text)} ${voiceBtn(x.text, lang)}
          <p class="muted">${safe(x.ru)}</p>
        </div>
      `).join('')}
      <h3>✍️ Ваш ответ</h3>
      <p>${safe(s.prompt)}</p>
      <input id="situationInput" style="width:100%;max-width:400px"><br><br>
      <button id="checkSituation">Проверить</button>
      <p id="feedback" role="status"></p>
      <button id="nextSituation">Следующая →</button>
    </section>
  `;
}

function pronunciation() {
  let s = list()[pronIndex];
  if (!s) return '<section>Нет фраз для произношения.</section>';
  return `
    <section>
      <h2>🎙️ Произношение</h2>
      <div class="card">
        <h3>${safe(s.answer)}</h3>
        <p class="muted">${safe(s.prompt)}</p>
        ${voiceBtn(s.answer, lang)} 
        <button id="startSpeech">🎤 Начать говорить</button>
      </div>
      <p id="speechStatus" role="status"></p>
      <input id="speechInput" placeholder="Распознанный текст..." style="width:100%;max-width:400px"><br><br>
      <button id="checkSpeech">Сравнить</button>
      <p id="feedback" role="status"></p>
      <button id="nextPron">Следующая фраза →</button>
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
          <span style="font-size:0.75rem;background:var(--bg-subtle,#eee);padding:2px 6px;border-radius:4px;font-weight:bold">${w.level || 'B1'}</span>
          <span style="font-size:0.8rem;color:#888;margin-left:5px">[${safe(w.category || 'Общее')}]</span>
          <h3 style="margin:6px 0">${safe(w.en)} — ${safe(w.uz)}</h3>
          <p class="muted" style="margin:0">${safe(w.ru)}</p>
        </div>
        <button data-fav="${safe(w.id)}">${w.favorite ? '★' : '☆'}</button>
      </div>
      <p style="margin:8px 0 0 0">${voiceBtn(w.en, 'en')} ${voiceBtn(w.uz, 'uz')}</p>
    </div>
  `).join('') || '<p>Ничего не найдено.</p>';
}

function review() {
  let due = dueWords(), w = due[0];
  return `
    <section>
      <h2>🔁 Интервальное повторение (${lang.toUpperCase()})</h2>
      <p>Осталось повторить: <b>${due.length}</b></p>
      ${w ? `
        <article class="card" style="text-align:center;padding:25px">
          <span style="border:1px solid #ccc;padding:2px 8px;border-radius:10px;font-size:0.8rem">${w.level || 'B1'}</span>
          <h2 style="font-size:2rem;margin:15px 0">${safe(w.ru)}</h2>
          <button id="reveal">Показать ответ</button>
          <div id="reviewAnswer" class="hidden" style="margin-top:20px;border-top:1px solid #eee;padding-top:15px">
            <h2 style="color:var(--accent,#0066cc)">${safe(w[lang])}</h2>
            ${voiceBtn(w[lang], lang)}
            <p style="margin-top:15px">Оцените запоминание:</p>
            <div style="display:flex;justify-content:center;gap:10px">
              <button data-grade="again" style="background:#ff4d4d;color:#fff">Забыл (10 мин)</button>
              <button data-grade="good" style="background:#ffa64d;color:#fff">Помню</button>
              <button data-grade="easy" style="background:#2eb85c;color:#fff">Легко</button>
            </div>
          </div>
        </article>
      ` : '<div class="card">🎉 Все запланированные слова повторены!</div>'}
    </section>
  `;
}

function quiz() {
  if (!quizState.current) {
    if (db.words.length < 4) return '<section>Нужно минимум 4 слова в словаре для квиза.</section>';
    let target = db.words[Math.floor(Math.random() * db.words.length)];
    let opts = [target];
    while (opts.length < 4) {
      let r = db.words[Math.floor(Math.random() * db.words.length)];
      if (!opts.includes(r)) opts.push(r);
    }
    quizState.current = target;
    quizState.options = opts.sort(() => Math.random() - 0.5);
    quizState.answered = false;
  }

  let w = quizState.current;
  return `
    <section>
      <h2>🎯 Квиз (${w.level || 'C1'})</h2>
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
        <p><label>English:<br><input name="en" required maxlength="120" style="width:100%"></label></p>
        <p><label>Русский:<br><input name="ru" required maxlength="120" style="width:100%"></label></p>
        <p><label>O‘zbek (2026):<br><input name="uz" required maxlength="120" style="width:100%"></label></p>
        <p><label>Уровень:
          <select name="level"><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>C1</option><option selected>C2</option></select>
        </label></p>
        <p><label>Категория:<br><input name="category" value="Общее" style="width:100%"></label></p>
        <button type="submit">Сохранить</button>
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
        <p>Массовая загрузка словарей уровня C2 из электронных таблиц.</p>
        <button id="exportCSV">📥 Экспорт в CSV</button>
        <button id="importCSVBtn">📤 Импорт из CSV</button>
        <input type="file" id="csvFileInput" accept=".csv" class="hidden">
      </div>
      <div class="card" style="margin-top:15px">
        <h3>Резервное копирование</h3>
        <button id="exportJSON">Резервная копия (JSON)</button>
        <button id="resetDefaults">Сбросить до стандартных A1-C2</button>
      </div>
    </section>
  `;
}

/* ================= 5. ДИСПЕТЧЕР СОБЫТИЙ И РЕНДЕР ================= */

function render() {
  const routes = { home, course, situations, pronunciation, dictionary, review, quiz, editor, data };
  view.innerHTML = (routes[page] || routes.home)();

  // Логика активного урока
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

    $('#checkLesson').onclick = () => {
      let t = lessonTopics[activeLesson];
      let target = lang === 'en' ? t[3] : t[4];
      let userText = $('#lessonInput').value.trim();

      if (!userText) {
        $('#lessonFeedback').textContent = '⚠️ Пожалуйста, соберите или введите фразу.';
        return;
      }

      if (normalize(userText) === normalize(target)) {
        db.courseProgress[lang][activeLesson] = true;
        save();
        playFx('correct');

        $('#lessonFeedback').innerHTML = '🎉 <span style="color:#2eb85c">Отлично! Урок сдан и сохранен в прогресс.</span>';
        
        let nextIdx = activeLesson + 1;
        if (nextIdx < lessonTopics.length) {
          $('#lessonNextNav').innerHTML = `<button id="goNextLesson" style="background:var(--accent,#0066cc);color:#fff;width:100%;padding:10px">Следующий урок (${lessonTopics[nextIdx][0]}) →</button>`;
          $('#goNextLesson').onclick = () => {
            activeLesson = nextIdx;
            render();
          };
        } else {
          $('#lessonNextNav').innerHTML = `<p style="color:#2eb85c">🏆 Поздравляем! Вы завершили все уроки до уровня C2!</p>`;
        }
      } else {
        playFx('wrong');
        $('#lessonFeedback').innerHTML = `❌ <span style="color:#c00">Не совсем совпало.</span><br><small class="muted">Образец: ${safe(target)}</small>`;
      }
    };
  }

  if (page === 'dictionary') {
    $('#search').oninput = results;
    $('#levelFilter').onchange = e => { filterLevel = e.target.value; results(); };
    $('#catFilter').onchange = e => { filterCategory = e.target.value; results(); };
    $('#toggleFav').onclick = () => { filterFav = !filterFav; render(); };
    results();
  }

  if (page === 'situations') {
    $('#scenarioSelect').onchange = e => { situationIndex = +e.target.value; render(); };
    $('#checkSituation').onclick = () => {
      let s = list()[situationIndex];
      let ok = normalize($('#situationInput').value) === normalize(s.answer);
      $('#feedback').textContent = ok ? '✅ Верно!' : 'Образец: ' + s.answer;
      if (ok) { playFx('correct'); db.scenarioProgress[lang][s.id] = true; save(); }
      else playFx('wrong');
    };
    $('#nextSituation').onclick = () => { situationIndex = (situationIndex + 1) % list().length; render(); };
  }

  if (page === 'pronunciation') {
    $('#nextPron').onclick = () => { pronIndex = (pronIndex + 1) % list().length; render(); };
    $('#checkSpeech').onclick = () => {
      let text = $('#speechInput').value.trim();
      let ok = normalize(text) === normalize(list()[pronIndex].answer);
      $('#feedback').textContent = ok ? '✅ Совпало!' : 'Распознано: ' + text + '. Образец: ' + list()[pronIndex].answer;
      if (ok) playFx('correct'); else playFx('wrong');
      db.pronProgress[lang]++; save();
    };
    $('#startSpeech').onclick = () => {
      let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return $('#speechStatus').textContent = 'Распознавание недоступно в этом браузере.';
      let r = new SR(); r.lang = lang === 'en' ? 'en-US' : 'uz-UZ';
      r.onresult = e => { $('#speechInput').value = e.results[0][0].transcript; $('#speechStatus').textContent = 'Готово!'; };
      try { r.start(); $('#speechStatus').textContent = 'Слушаю...'; } catch {}
    };
  }

  if (page === 'review' && $('#reveal')) {
    $('#reveal').onclick = () => $('#reviewAnswer').classList.remove('hidden');
  }

  if (page === 'editor') {
    $('#wordForm').onsubmit = e => {
      e.preventDefault();
      let f = new FormData(e.target);
      db.words.push({
        id: 'usr-' + Date.now(),
        en: f.get('en').trim(), ru: f.get('ru').trim(), uz: f.get('uz').trim(),
        level: f.get('level'), category: f.get('category').trim(),
        favorite: false
      });
      save(); alert('Слово добавлено!'); render();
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
    $('#resetDefaults').onclick = () => {
      if (confirm('Сбросить словарный запас к стандартному A1-C2?')) {
        db.words = starter; save(); render();
      }
    };
  }
}

document.addEventListener('click', e => {
  let b = e.target.closest('button');
  if (!b) return;

  playFx('click');

  if (b.dataset.page) {
    page = b.dataset.page;
    activeLesson = null;
    render();
  }

  if (b.dataset.speak) speak(b.dataset.speak, b.dataset.voice);

  if (b.dataset.startLesson !== undefined) {
    activeLesson = +b.dataset.startLesson;
    render();
  }

  if (b.dataset.grade) {
    let w = dueWords()[0];
    if (w) {
      let old = db.srs[lang][w.id] || { box: 0 };
      let box = b.dataset.grade === 'again' ? 0 : Math.min(5, old.box + (b.dataset.grade === 'easy' ? 2 : 1));
      let days = [0, 1, 3, 7, 14, 30][box];
      db.srs[lang][w.id] = { box, due: Date.now() + (box === 0 ? 600000 : days * 86400000) };
      playFx('correct');
      save(); render();
    }
  }

  if (b.dataset.qid) {
    quizState.answered = true;
    quizState.total++;
    let correct = b.dataset.qid === quizState.current.id;
    if (correct) {
      quizState.score++;
      playFx('correct');
      b.style.background = '#2eb85c'; b.style.color = '#fff';
      $('#quizFeedback').textContent = '🎉 Верно!';
    } else {
      playFx('wrong');
      b.style.background = '#ff4d4d'; b.style.color = '#fff';
      $('#quizFeedback').textContent = `❌ Ошибка! Правильно: ${quizState.current[lang]}`;
    }

    let next = document.createElement('button');
    next.textContent = 'Следующее слово →';
    next.style.marginTop = '15px';
    next.onclick = () => { quizState.current = null; render(); };
    $('#quizFeedback').after(next);
  }

  if (b.dataset.fav) {
    let w = db.words.find(x => x.id === b.dataset.fav);
    if (w) { w.favorite = !w.favorite; save(); results(); }
  }
});

/* ================= 6. ИНИЦИАЛИЗАЦИЯ, ТЕМА И СЕРВИС-ВОРКЕР ================= */

// Добавляем выбор языка в интерфейс
const selector = document.createElement('select');
selector.id = 'language';
selector.innerHTML = '<option value="en">🇬🇧 English (A1-C2)</option><option value="uz">🇺🇿 O‘zbek (A1-C2)</option>';
if ($('#nav')) $('#nav').after(selector);
selector.onchange = e => {
  lang = e.target.value;
  activeLesson = null;
  quizState.current = null;
  render();
};

// Восстановление темы оформления (Auto / Light / Dark)
let theme = 'auto';
try {
  theme = localStorage.getItem('lingua-theme') || 'auto';
} catch {}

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

// Регистрация Service Worker для PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

render();
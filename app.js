import { VOCAB_DATA, KANJI_DATA } from './data/vocab_kanji.js';
import { ROADMAP_STAGES, GRAMMAR_MODULES } from './data/grammar_map.js';
import { NOVEL_CHAPTERS } from './data/novel_chapters.js';
import { DAILY_VOCAB_DAYS, ALL_DAILY_WORDS } from './data/daily_vocab.js';
import {
  buildLookupEntries,
  annotateJapaneseHtml,
  countTargetWordOccurrences
} from './data/novel_glossary.js';
import {
  DIAGNOSTIC_TEST_20,
  BOSS_BATTLES,
  SURVIVAL_SCENARIOS,
  ERROR_HUNT_QUESTIONS,
  EXAM_SIMULATOR_SET
} from './data/games_exams.js';

const STORAGE_KEY = 'nihongo_n4_rpg_state_v2';
const THEME_KEY = 'nihongo_n4_theme';

// Gộp kho từ gốc + 200 từ theo ngày (giữ nguyên ID gốc v_* để Test 20 câu đồng bộ SRS 100%)
function buildUnifiedVocab() {
  const seenKanji = new Set();
  const list = [];
  for (const v of VOCAB_DATA) {
    seenKanji.add(v.kanji);
    list.push(v);
  }
  for (const dv of ALL_DAILY_WORDS) {
    if (!seenKanji.has(dv.kanji)) {
      seenKanji.add(dv.kanji);
      list.push(dv);
    }
  }
  return list;
}

const ALL_VOCAB = buildUnifiedVocab();
const GLOBAL_LOOKUP = buildLookupEntries(ALL_VOCAB);

const LEVELS = [
  { level: 1, title: 'N4 Beginner', minXp: 0, nextXp: 200 },
  { level: 2, title: 'Vocabulary Explorer', minXp: 200, nextXp: 500 },
  { level: 3, title: 'Grammar Fighter', minXp: 500, nextXp: 900 },
  { level: 4, title: 'Reading Master', minXp: 900, nextXp: 1400 },
  { level: 5, title: 'Listening Master', minXp: 1400, nextXp: 2000 },
  { level: 6, title: 'N4 Challenger', minXp: 2000, nextXp: 2800 },
  { level: 7, title: 'NAT-TEST 4Q Ready', minXp: 2800, nextXp: 5000 }
];

const SRS_INTERVALS = [1, 2, 4, 7, 14, 30];

function getDefaultState() {
  const srs = {};
  ALL_VOCAB.forEach((v, idx) => {
    srs[v.id] = {
      stageIdx: 0,
      status: idx < 10 ? 'review' : 'unsure',
      nextReviewDay: 1,
      correctCount: 0,
      wrongCount: 0,
      seen: false
    };
  });

  return {
    xp: 0,
    studyDay: 1,
    diagnosticResult: null,
    completedGrammar: [],
    completedDailyDays: [],
    customSentences: [],
    unlockedNovelChapter: 1,
    completedChapters: [],
    defeatedBosses: [],
    completedSurvival: [],
    quizScores: [],
    skillStats: {
      vocab: { correct: 0, total: 0, label: 'Từ vựng' },
      kanji: { correct: 0, total: 0, label: 'Kanji' },
      n5_core: { correct: 0, total: 0, label: 'Nền tảng N5' },
      grammar: { correct: 0, total: 0, label: 'Ngữ pháp N4' },
      reading: { correct: 0, total: 0, label: 'Đọc hiểu' },
      listening: { correct: 0, total: 0, label: 'Nghe hiểu' }
    },
    srs
  };
}

let state = loadState();
let currentTab = 'dashboard';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('nihongo_n4_rpg_state_v1');
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
      customSentences: Array.isArray(parsed.customSentences) ? parsed.customSentences : [],
      completedDailyDays: Array.isArray(parsed.completedDailyDays) ? parsed.completedDailyDays : [],
      skillStats: { ...def.skillStats, ...(parsed.skillStats || {}) },
      srs: { ...def.srs, ...(parsed.srs || {}) }
    };
  } catch {
    return getDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateHUD();
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// === THEME TOGGLE (LIGHT / WHITE DEFAULT) ===
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.textContent = theme === 'light' ? '🌙 Theme Tối' : '☀️ Theme Trắng';
  }
}

// === GLOBAL JAPANESE HOVER TOOLTIP ENGINE ===
function initHoverTooltip() {
  const tip = document.getElementById('jp-hover-tooltip');
  if (!tip) return;

  function showTipFor(el) {
    const word = el.dataset.word || '';
    const reading = el.dataset.reading || '';
    const romaji = el.dataset.romaji || '';
    const meaning = el.dataset.meaning || '';
    const note = el.dataset.note || '';

    tip.innerHTML = `
      <div class="jp-tooltip-head">
        <span class="jp-tooltip-word">${escapeAttr(word)}</span>
        <span class="jp-tooltip-reading">${escapeAttr(reading)}${romaji ? ` (${escapeAttr(romaji)})` : ''}</span>
      </div>
      <div class="jp-tooltip-meaning">🇻🇳 ${escapeAttr(meaning)}</div>
      <div class="jp-tooltip-note">${note ? escapeAttr(note) + ' • ' : ''}Bấm để nghe phát âm 🔊</div>
    `;
    tip.hidden = false;

    const rect = el.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - tipRect.width - 12));
    let top = rect.top - tipRect.height - 10;
    if (top < 12) {
      top = rect.bottom + 10;
    }
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  function hideTip() {
    tip.hidden = true;
  }

  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest('.jp-word');
    if (el) showTipFor(el);
  });
  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest('.jp-word');
    if (el) hideTip();
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest('.jp-word');
    if (el) showTipFor(el);
  });
  document.addEventListener('focusout', (e) => {
    const el = e.target.closest('.jp-word');
    if (el) hideTip();
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('.jp-word');
    if (el) {
      window.speakJP(el.dataset.reading || el.dataset.word || '');
    }
  });
}

// === JAPANESE TTS AUDIO ===
window.speakJP = function (text) {
  if (!text) return;
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt của bạn không hỗ trợ phát giọng đọc TTS.');
    return;
  }
  window.speechSynthesis.cancel();
  const cleanText = String(text).replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '');
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'ja-JP';
  utter.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes('ja'));
  if (jpVoice) utter.voice = jpVoice;
  window.speechSynthesis.speak(utter);
};

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function getLevelInfo(xp) {
  let current = LEVELS[0];
  for (const lv of LEVELS) {
    if (xp >= lv.minXp) current = lv;
  }
  return current;
}

function addXP(amount, reason = '') {
  const beforeLv = getLevelInfo(state.xp).level;
  state.xp += amount;
  const afterInfo = getLevelInfo(state.xp);
  saveState();
  showToast(`+${amount} XP! ${reason}`);
  if (afterInfo.level > beforeLv) {
    showToast(`🎉 LEVEL UP! Bạn đạt Level ${afterInfo.level}: ${afterInfo.title}!`);
  }
}

function recordSkill(skillKey, isCorrect) {
  if (!state.skillStats[skillKey]) return;
  state.skillStats[skillKey].total += 1;
  if (isCorrect) state.skillStats[skillKey].correct += 1;
  saveState();
}

function updateVocabSRS(vocabId, isCorrect) {
  if (!state.srs[vocabId]) {
    state.srs[vocabId] = {
      stageIdx: 0,
      status: 'unsure',
      nextReviewDay: state.studyDay,
      correctCount: 0,
      wrongCount: 0,
      seen: false
    };
  }
  const item = state.srs[vocabId];
  item.seen = true;
  if (isCorrect) {
    item.correctCount += 1;
    item.stageIdx = Math.min(SRS_INTERVALS.length - 1, item.stageIdx + 1);
    const gap = SRS_INTERVALS[item.stageIdx];
    item.nextReviewDay = state.studyDay + gap;
    item.status = item.stageIdx >= 2 && item.wrongCount <= item.correctCount ? 'mastered' : 'unsure';
  } else {
    item.wrongCount += 1;
    item.stageIdx = 0;
    item.nextReviewDay = state.studyDay;
    item.status = item.wrongCount >= 2 ? 'forgot' : 'review';
  }
  saveState();
}

function getDueVocabList() {
  return ALL_VOCAB.filter((v) => {
    const s = state.srs[v.id];
    return !s || s.nextReviewDay <= state.studyDay || s.status === 'forgot' || s.status === 'review';
  }).sort((a, b) => (state.srs[b.id]?.wrongCount || 0) - (state.srs[a.id]?.wrongCount || 0));
}

function updateHUD() {
  const lv = getLevelInfo(state.xp);
  document.getElementById('hud-level-badge').textContent = `LV.${lv.level}`;
  document.getElementById('hud-level-title').textContent = lv.title;
  document.getElementById('hud-xp').textContent = state.xp;
  document.getElementById('hud-next-xp').textContent = lv.nextXp;
  const pct = Math.min(100, Math.round(((state.xp - lv.minXp) / (lv.nextXp - lv.minXp)) * 100));
  document.getElementById('hud-xp-bar').style.width = `${pct}%`;
  document.getElementById('hud-day').textContent = state.studyDay;

  const srsValues = Object.values(state.srs);
  const masteredCount = srsValues.filter((s) => s.status === 'mastered').length;
  const dueCount = getDueVocabList().length;
  document.getElementById('hud-mastered').textContent = masteredCount;
  document.getElementById('hud-review-count').textContent = dueCount;
}

// === 120-MINUTE STUDY TIMER ===
let timerInterval = null;
let remainingSeconds = 25 * 60;

function initTimer() {
  const display = document.getElementById('timer-display');
  const select = document.getElementById('timer-phase-select');
  const btnToggle = document.getElementById('btn-timer-toggle');
  const btnReset = document.getElementById('btn-timer-reset');

  function renderClock() {
    const m = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
    const s = String(remainingSeconds % 60).padStart(2, '0');
    display.textContent = `${m}:${s}`;
  }

  select.addEventListener('change', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    btnToggle.textContent = '▶ Bắt đầu';
    remainingSeconds = Number(select.value) * 60;
    renderClock();
  });

  btnToggle.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btnToggle.textContent = '▶ Tiếp tục';
    } else {
      btnToggle.textContent = '⏸ Tạm dừng';
      timerInterval = setInterval(() => {
        if (remainingSeconds > 0) {
          remainingSeconds--;
          renderClock();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          btnToggle.textContent = '▶ Bắt đầu';
          addXP(25, 'Hoàn thành 1 phiên tập trung trong lịch 120 phút!');
        }
      }, 1000);
    }
  });

  btnReset.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    btnToggle.textContent = '▶ Bắt đầu';
    remainingSeconds = Number(select.value) * 60;
    renderClock();
  });
}

// === NAVIGATION ===
function switchTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  const container = document.getElementById('view-container');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const tip = document.getElementById('jp-hover-tooltip');
  if (tip) tip.hidden = true;

  switch (tabName) {
    case 'dashboard': renderDashboard(container); break;
    case 'diagnostic': renderDiagnostic(container); break;
    case 'daily_vocab': renderDailyVocab(container); break;
    case 'knowledge': renderKnowledge(container); break;
    case 'game1': renderGame1(container); break;
    case 'game2': renderGame2(container); break;
    case 'game3': renderGame3(container); break;
    case 'game4': renderGame4(container); break;
    case 'game5': renderGame5(container); break;
    case 'novel': renderNovel(container); break;
  }
}

window.goTab = switchTab;

// ============================================================================
// 1. DASHBOARD & PROGRESS REPORT + ROADMAP
// ============================================================================
function getSkillAnalysis() {
  const entries = Object.entries(state.skillStats)
    .filter(([, v]) => v.total > 0)
    .map(([k, v]) => ({ key: k, label: v.label, acc: Math.round((v.correct / v.total) * 100), total: v.total }));
  if (entries.length === 0) {
    return { strongest: 'Chưa có dữ liệu', weakest: 'Chưa có dữ liệu' };
  }
  entries.sort((a, b) => b.acc - a.acc);
  return {
    strongest: `${entries[0].label} (${entries[0].acc}%)`,
    weakest: `${entries[entries.length - 1].label} (${entries[entries.length - 1].acc}%)`
  };
}

function renderDashboard(container) {
  const srsList = Object.values(state.srs);
  const learnedCount = srsList.filter((s) => s.seen).length;
  const masteredCount = srsList.filter((s) => s.status === 'mastered').length;
  const unmasteredCount = ALL_VOCAB.length - masteredCount;
  const forgotCount = srsList.filter((s) => s.status === 'forgot').length;
  const avgQuiz = state.quizScores.length
    ? `${Math.round(state.quizScores.reduce((a, b) => a + b, 0) / state.quizScores.length)}%`
    : 'Chưa làm';
  const analysis = getSkillAnalysis();

  const customScheduleHTML = state.diagnosticResult
    ? `<div class="explain-box" style="margin-top:12px;">
        <strong>🎯 Lịch 120 Phút/Ngày Đã Cá Nhân Hóa (Điểm Test Đầu Vào: ${state.diagnosticResult.score}/20):</strong><br/>
        ${state.diagnosticResult.planText}
      </div>`
    : `<div class="explain-box" style="margin-top:12px;">
        💡 <strong>Gợi ý Ngày 1:</strong> Bạn đã có kho <b>200 từ N5–N4 (10 ngày × 20 từ)</b> kèm truyện lặp từ, <b>40 Kanji có Quiz</b>, và <b>Tiểu thuyết hover tra nghĩa tức thì</b>. Hãy bắt đầu với <b>Test Đầu Vào</b> hoặc vào ngay <b>Học 20 Từ/Ngày</b>!
      </div>`;

  container.innerHTML = `
    <div class="section-header">
      <h2>⛩️ Trung Tâm Chiến Dịch Chinh Phục JLPT N4 & NAT-TEST 4Q</h2>
      <p>Hồ sơ người học: Minna no Nihongo (N5 & Bài 26–30, khôi phục sau 1 tháng nghỉ • 120 phút/ngày)</p>
    </div>

    <div class="card card-highlight">
      <h3>🚀 Nhiệm Vụ Trọng Tâm Ngày ${state.studyDay}</h3>
      ${customScheduleHTML}
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:15px;">
        <button class="btn btn-accent" onclick="goTab('daily_vocab')">📅 1. Học 20 Từ/Ngày & Viết Câu</button>
        <button class="btn btn-primary" onclick="goTab('diagnostic')">🎯 2. Test Chẩn Đoán (20 Câu)</button>
        <button class="btn btn-success" onclick="goTab('novel')">📖 3. Tiểu Thuyết (Hover Tra Nghĩa)</button>
        <button class="btn btn-outline" onclick="goTab('knowledge')">🈯 4. 40 Kanji & Kanji Quiz</button>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:12px;">📊 Báo Cáo Tiến Độ & Hệ Thống Ghi Nhớ SRS (Ngày ${state.studyDay})</h3>
      <div class="grid-4">
        <div class="stat-box">
          <div class="label">Kho từ vựng N5–N4</div>
          <div class="value" style="color:var(--primary)">${learnedCount} / ${ALL_VOCAB.length}</div>
        </div>
        <div class="stat-box">
          <div class="label">🟢 Đã nhớ vững (SRS)</div>
          <div class="value" style="color:var(--success)">${masteredCount}</div>
        </div>
        <div class="stat-box">
          <div class="label">🟡🔴 Chưa nhớ / Quên</div>
          <div class="value" style="color:var(--gold)">${unmasteredCount} <span style="font-size:0.84rem;color:var(--danger-text);">(Quên: ${forgotCount})</span></div>
        </div>
        <div class="stat-box">
          <div class="label">✍️ Câu tự viết đã lưu</div>
          <div class="value" style="color:var(--purple)">${state.customSentences.length}</div>
        </div>
      </div>

      <div class="grid-3" style="margin-top:12px;">
        <div class="stat-box">
          <div class="label">Ngày học 20 từ hoàn thành</div>
          <div class="value" style="font-size:1.2rem;">${state.completedDailyDays.length} / ${DAILY_VOCAB_DAYS.length} ngày</div>
        </div>
        <div class="stat-box">
          <div class="label">💪 Kỹ năng mạnh nhất</div>
          <div class="value" style="font-size:1.05rem; color:var(--success);">${analysis.strongest}</div>
        </div>
        <div class="stat-box">
          <div class="label">🛠️ Kỹ năng cần ưu tiên</div>
          <div class="value" style="font-size:1.05rem; color:var(--accent-text);">${analysis.weakest}</div>
        </div>
      </div>

      <div style="margin-top:14px; font-size:0.9rem; color:var(--text-secondary);">
        📌 <strong>Điểm quiz trung bình:</strong> <b>${avgQuiz}</b> • <b>Ngữ pháp hoàn thành:</b> ${state.completedGrammar.length}/${GRAMMAR_MODULES.length} bài • <b>Từ đến hạn ôn hôm nay:</b> ${getDueVocabList().length} từ.
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:12px;">🗺️ Bản Đồ Kiến Thức N4 (Minna no Nihongo Bài 26–50 + Ôn N5)</h3>
      <div class="grid-2">
        ${ROADMAP_STAGES.map(
          (st) => `
          <div class="stat-box" style="border-left: 4px solid ${st.status === 'unlocked' ? 'var(--primary)' : 'var(--purple)'}">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span class="tag tag-lesson">${st.stage} • ${st.lessons}</span>
              <span style="font-size:0.78rem; color:${st.status === 'unlocked' ? 'var(--success)' : 'var(--text-muted)'}; font-weight:700;">
                ${st.status === 'unlocked' ? '🔓 Đang học' : '🔮 Chặng kế'}
              </span>
            </div>
            <div style="font-weight:700; margin-bottom:4px;">${st.title}</div>
            <div style="font-size:0.84rem; color:var(--text-muted);">${st.focus}</div>
          </div>
        `
        ).join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// 2. NEW FEATURE: HỌC 20 TỪ/NGÀY + TRUYỆN LẶP TỪ + TỰ VIẾT MẪU CÂU + QUIZ NGÀY
// ============================================================================
let activeDailyDayNum = 1;
let dailySubTab = 'words'; // words | story | writing | quiz
let dailyShowFuri = true;
let dailyShowTrans = false;
let selectedWriteWordIdx = 0;
let writeFeedback = null;
let dailyQuizState = null;

function buildDailyQuiz(dayObj) {
  const pool = [...dayObj.words].sort(() => Math.random() - 0.5).slice(0, 10);
  return pool.map((w, i) => {
    const distractors = dayObj.words.filter((x) => x.id !== w.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const mode = i % 3;
    if (mode === 0) {
      return {
        word: w,
        prompt: `Từ 「${w.kanji}」 (${w.hiragana}) có nghĩa là gì?`,
        options: [w.meaning, ...distractors.map((d) => d.meaning)].sort(() => Math.random() - 0.5),
        correct: w.meaning
      };
    }
    if (mode === 1) {
      return {
        word: w,
        prompt: `Cách đọc Hiragana đúng của từ 「${w.kanji}」 là gì?`,
        options: [w.hiragana, ...distractors.map((d) => d.hiragana)].sort(() => Math.random() - 0.5),
        correct: w.hiragana
      };
    }
    return {
      word: w,
      prompt: `Từ tiếng Nhật nào mang nghĩa: "${w.meaning}"?`,
      options: [w.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5),
      correct: w.kanji
    };
  });
}

function getWordStemForCheck(word) {
  const k = word.kanji;
  if (k.endsWith('します') && k.length > 3) return k.slice(0, -3);
  if (k.endsWith('ます') && k.length > 2) return k.slice(0, -2);
  return k;
}

function renderDailyVocab(container) {
  const dayObj = DAILY_VOCAB_DAYS.find((d) => d.day === activeDailyDayNum) || DAILY_VOCAB_DAYS[0];
  const dayDone = state.completedDailyDays.includes(dayObj.day);
  let bodyHTML = '';

  if (dailySubTab === 'words') {
    const srsBadgeMap = {
      mastered: '<span class="tag tag-srs-mastered">🟢 Đã nhớ</span>',
      unsure: '<span class="tag tag-srs-unsure">🟡 Chưa chắc</span>',
      forgot: '<span class="tag tag-srs-forgot">🔴 Đã quên</span>',
      review: '<span class="tag tag-srs-review">🔁 Cần ôn</span>'
    };
    bodyHTML = `
      <div class="card card-highlight" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3>Ngày ${dayObj.day}: ${dayObj.title}</h3>
          <p style="font-size:0.88rem; color:var(--text-muted);">Gồm đúng <b>${dayObj.words.length} từ vựng ${dayObj.levelTag}</b>. Học xong hãy chuyển sang <b>Câu chuyện lặp từ</b> và <b>Tự viết mẫu câu</b>!</p>
        </div>
        <button class="btn btn-primary" data-dsub-jump="story">📖 Đọc Truyện Lặp 20 Từ ➔</button>
      </div>
      <div class="grid-2">
        ${dayObj.words
          .map((w, idx) => {
            const st = state.srs[w.id]?.status || 'unsure';
            return `
            <div class="card" style="margin-bottom:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <div>
                  <span class="tag tag-lesson">#${idx + 1} • ${w.level}</span>
                  <span class="tag tag-core">${w.lesson}</span>
                </div>
                ${srsBadgeMap[st]}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin:6px 0;">
                <div>
                  <div class="jp-big">${w.kanji}</div>
                  <div style="color:var(--primary); font-weight:700; font-size:0.9rem;">${w.hiragana} • <i>${w.romaji}</i></div>
                </div>
                <button class="btn-sm btn-ghost" onclick="speakJP('${escapeAttr(w.hiragana)}')">🔊 Nghe</button>
              </div>
              <div style="margin:5px 0;">
                <b style="color:var(--gold); font-size:1.03rem;">${w.meaning}</b>
                <span style="font-size:0.8rem; color:var(--text-muted);"> (${w.pos})</span>
              </div>
              <div class="jp-example">
                <div style="display:flex; justify-content:space-between; gap:8px;">
                  <b>${w.example}</b>
                  <button class="btn-sm btn-outline" style="padding:2px 8px;" onclick="speakJP('${escapeAttr(w.example)}')">🔊</button>
                </div>
                <div style="font-size:0.85rem; color:var(--text-secondary);">→ ${w.exampleMeaning}</div>
              </div>
              <div style="font-size:0.82rem; color:var(--text-secondary);">💡 ${w.contextNote}</div>
              <div style="display:flex; gap:6px; margin-top:8px;">
                <button class="btn-xs btn-ghost" data-dv-srs="${w.id}" data-dv-val="mastered">🟢 Đã nhớ</button>
                <button class="btn-xs btn-ghost" data-dv-srs="${w.id}" data-dv-val="review">🔁 Ôn lại</button>
                <button class="btn-xs btn-outline" data-dv-write-idx="${idx}">✍️ Viết câu</button>
              </div>
            </div>`;
          })
          .join('')}
      </div>
    `;
  } else if (dailySubTab === 'story') {
    const counts = dayObj.words.map((w) => ({
      word: w,
      count: countTargetWordOccurrences(w, dayObj.story.paragraphs)
    }));
    const coveredCount = counts.filter((c) => c.count > 0).length;

    bodyHTML = `
      <div class="card card-highlight" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <h3>📖 ${dayObj.story.titleJp}</h3>
          <div style="font-size:0.88rem; color:var(--gold); font-weight:700;">${dayObj.story.titleVi} • Bao phủ <b>${coveredCount}/20</b> từ mục tiêu Ngày ${dayObj.day}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button id="btn-daily-furi" class="btn-sm btn-outline">${dailyShowFuri ? '🙈 Ẩn Furigana' : '👁️ Hiện Furigana'}</button>
          <button class="btn-sm btn-primary" onclick="speakJP('${escapeAttr(dayObj.story.paragraphs.join(' '))}')">🔊 Nghe cả câu chuyện</button>
        </div>
      </div>

      <div class="explain-box" style="margin-bottom:14px;">
        ✨ <b>Mẹo học nhanh:</b> <b>Di chuột lên bất kỳ từ tiếng Nhật nào</b> (hoặc chạm trên điện thoại) để xem ngay <b>nghĩa tiếng Việt + cách đọc Hiragana</b>, và <b>bấm vào từ đó</b> để nghe phát âm chuẩn!
      </div>

      <div class="novel-paper">
        ${dayObj.story.paragraphs.map((p) => `<p>${annotateJapaneseHtml(p, GLOBAL_LOOKUP, dailyShowFuri)}</p>`).join('')}
      </div>

      <div class="card">
        <h4>📊 Bảng Theo Dõi Số Lần Lặp Lại Của 20 Từ Trong Câu Chuyện</h4>
        <p style="font-size:0.84rem; color:var(--text-muted);">Số bên cạnh mỗi từ là số lần từ/gốc từ đó được lặp lại trong câu chuyện trên để khắc sâu trí nhớ ngữ cảnh.</p>
        <div class="rep-chip-grid">
          ${counts
            .map(
              (c) => `
            <span class="rep-chip ${c.count === 0 ? 'zero' : ''}" title="${escapeAttr(c.word.meaning)}">
              <b>${c.word.kanji}</b> <span style="color:var(--text-muted)">(${c.word.hiragana})</span>
              <span class="rep-chip-count">${c.count}×</span>
            </span>`
            )
            .join('')}
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <h4>🇻🇳 Bản Dịch Tiếng Việt (Tự đọc đoán nghĩa trước khi mở nhé!)</h4>
          <button id="btn-daily-trans" class="btn-sm btn-ghost">${dailyShowTrans ? 'Ẩn bản dịch' : '👁️ Mở bản dịch'}</button>
        </div>
        ${dailyShowTrans ? `<div class="explain-box" style="white-space:pre-line; margin-top:10px;">${dayObj.story.translationVi}</div>` : ''}
      </div>
    `;
  } else if (dailySubTab === 'writing') {
    const curW = dayObj.words[selectedWriteWordIdx] || dayObj.words[0];
    const daySaved = state.customSentences.filter((s) => s.day === dayObj.day);

    bodyHTML = `
      <div class="card card-highlight">
        <h3>✍️ Studio Tự Viết Mẫu Câu — Ngày ${dayObj.day} (${dayObj.title})</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:10px;">Chọn 1 trong 20 từ bên dưới, tự đặt một câu tiếng Nhật hoàn chỉnh có dùng từ đó để lưu vào Sổ tay cá nhân (+10 XP/câu)!</p>

        <div class="subtabs" style="margin-bottom:14px;">
          ${dayObj.words
            .map((w, idx) => {
              const practiced = state.customSentences.some((s) => s.wordId === w.id);
              return `<button class="subtab-btn ${idx === selectedWriteWordIdx ? 'active' : ''}" style="padding:5px 10px; font-size:0.78rem;" data-widx="${idx}">
                ${practiced ? '✅ ' : ''}${idx + 1}. ${w.kanji}
              </button>`;
            })
            .join('')}
        </div>

        <div class="stat-box" style="margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <div class="jp-big">${curW.kanji} <span style="font-size:1rem; color:var(--primary);">(${curW.hiragana} • ${curW.romaji})</span></div>
              <div style="font-weight:700; color:var(--gold); margin-top:2px;">Nghĩa: ${curW.meaning} <span style="font-size:0.8rem; color:var(--text-muted);">(${curW.pos})</span></div>
            </div>
            <button class="btn-sm btn-ghost" onclick="speakJP('${escapeAttr(curW.hiragana)}')">🔊 Nghe từ</button>
          </div>
          <div style="font-size:0.86rem; color:var(--text-secondary); margin-top:6px;">💡 <b>Gợi ý ngữ cảnh:</b> ${curW.contextNote}</div>
          <details style="margin-top:6px; font-size:0.86rem; color:var(--primary); cursor:pointer;">
            <summary>👁️ Xem câu ví dụ mẫu để tham khảo cấu trúc</summary>
            <div style="margin-top:4px; color:var(--text-main);"><b>${curW.example}</b> → ${curW.exampleMeaning}</div>
          </details>
        </div>

        <textarea id="daily-write-input" class="input-field" rows="3" style="width:100%; margin-bottom:10px;" placeholder="Gõ câu tiếng Nhật tự đặt có chứa từ 「${curW.kanji}」 (hoặc 「${curW.hiragana}」)..."></textarea>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button id="btn-save-sentence" class="btn btn-accent">💾 Kiểm Tra & Lưu Vào Sổ Tay (+10 XP)</button>
          <button class="btn btn-ghost" onclick="speakJP(document.getElementById('daily-write-input').value)">🔊 Nghe thử câu bạn viết</button>
          <button id="btn-next-write-word" class="btn btn-outline">Từ kế tiếp ➔</button>
        </div>

        ${
          writeFeedback
            ? `<div class="explain-box" style="margin-top:12px;">
                <b>${writeFeedback.title}</b><br/>
                ${writeFeedback.message}<br/>
                <span style="font-size:0.85rem; color:var(--text-secondary);">🌟 Câu mẫu đối chiếu: <b>${curW.example}</b> (${curW.exampleMeaning})</span>
              </div>`
            : ''
        }
      </div>

      <div class="card">
        <h4>📓 Sổ Tay Mẫu Câu Bạn Đã Tự Viết (Ngày ${dayObj.day}: ${daySaved.length} câu | Tổng cộng: ${state.customSentences.length} câu)</h4>
        ${
          state.customSentences.length === 0
            ? `<p style="font-size:0.88rem; color:var(--text-muted); margin-top:8px;">Chưa có câu nào được lưu. Hãy viết câu đầu tiên ở trên nhé!</p>`
            : state.customSentences
                .slice()
                .reverse()
                .slice(0, 20)
                .map(
                  (s) => `
              <div class="sentence-notebook-item">
                <div>
                  <span class="tag tag-lesson">Ngày ${s.day} • ${s.wordKanji}</span>
                  <div style="font-weight:700; font-size:1.03rem; margin-top:4px;">${escapeAttr(s.sentence)}</div>
                  <div style="font-size:0.8rem; color:var(--text-muted);">Nghĩa từ mục tiêu: ${escapeAttr(s.wordMeaning)}</div>
                </div>
                <div style="display:flex; gap:6px;">
                  <button class="btn-sm btn-outline" onclick="speakJP('${escapeAttr(s.sentence)}')">🔊</button>
                  <button class="btn-sm btn-danger-ghost" data-del-sent="${s.id}">✕</button>
                </div>
              </div>`
                )
                .join('')
        }
      </div>
    `;
  } else {
    if (!dailyQuizState || dailyQuizState.day !== dayObj.day) {
      dailyQuizState = { day: dayObj.day, questions: buildDailyQuiz(dayObj), answers: {}, submitted: false };
    }
    const qs = dailyQuizState.questions;
    const correctCount = dailyQuizState.submitted
      ? qs.filter((q, i) => dailyQuizState.answers[i] === q.correct).length
      : 0;

    bodyHTML = `
      <div class="card card-highlight">
        <h3>⚡ Quiz Kiểm Tra Nhanh 20 Từ — Ngày ${dayObj.day} (10 câu ngẫu nhiên)</h3>
        <p style="font-size:0.88rem; color:var(--text-muted);">Đạt ≥ 8/10 câu đúng để đánh dấu Hoàn Thành Ngày ${dayObj.day} (+50 XP)!</p>
        ${
          dailyQuizState.submitted
            ? `<div class="explain-box"><b>Kết quả: ${correctCount} / ${qs.length} câu đúng (${correctCount * 10}%)!</b> ${correctCount >= 8 ? '🎉 Chúc mừng bạn hoàn thành xuất sắc Ngày ' + dayObj.day + '!' : 'Hãy ôn lại các câu sai trong truyện lặp từ rồi làm lại nhé!'}</div>`
            : ''
        }
      </div>
      ${qs
        .map((q, i) => {
          const picked = dailyQuizState.answers[i];
          return `
          <div class="card">
            <div style="font-weight:700;">Câu ${i + 1}. ${q.prompt}</div>
            <div class="option-list">
              ${q.options
                .map((opt) => {
                  let cls = 'option-btn';
                  if (!dailyQuizState.submitted && picked === opt) cls += ' selected';
                  if (dailyQuizState.submitted) {
                    if (opt === q.correct) cls += ' correct';
                    else if (picked === opt) cls += ' wrong';
                  }
                  return `<button class="${cls}" ${dailyQuizState.submitted ? 'disabled' : ''} data-dq-idx="${i}" data-dq-opt="${escapeAttr(opt)}">${opt}</button>`;
                })
                .join('')}
            </div>
            ${
              dailyQuizState.submitted
                ? `<div class="explain-box">${picked === q.correct ? '✅ Chính xác!' : `❌ Sai! Đáp án đúng: <b>${q.correct}</b>.`} (${q.word.kanji} = ${q.word.hiragana} = ${q.word.meaning})</div>`
                : ''
            }
          </div>`;
        })
        .join('')}
      <div class="card">
        ${
          !dailyQuizState.submitted
            ? `<button id="btn-submit-dq" class="btn btn-accent">📩 Chấm Điểm Quiz Ngày ${dayObj.day}</button>`
            : `<button id="btn-retry-dq" class="btn btn-primary">🔄 Tạo Đề Quiz Mới Cho Ngày ${dayObj.day}</button>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>📅 Học Từ Vựng Theo Ngày (10 Ngày × 20 Từ = 200 Từ N5–N4)</h2>
      <p>Quy trình ghi nhớ sâu: Học 20 từ → Đọc câu chuyện lặp lại nhiều lần (di chuột tra nghĩa tức thì) → Tự viết mẫu câu → Quiz kiểm chứng!</p>
    </div>

    <div class="day-strip">
      ${DAILY_VOCAB_DAYS.map((d) => {
        const isDone = state.completedDailyDays.includes(d.day);
        return `
          <button class="day-card-btn ${d.day === dayObj.day ? 'active' : ''}" data-daynum="${d.day}">
            <div style="font-size:0.75rem; font-weight:700; color:${d.day === dayObj.day ? 'var(--primary)' : 'var(--text-muted)'}">
              ${isDone ? '✅ ' : ''}NGÀY ${d.day} • 20 từ
            </div>
            <div style="font-size:0.84rem; font-weight:700; margin-top:2px;">${d.title}</div>
          </button>`;
      }).join('')}
    </div>

    <div class="subtabs">
      <button class="subtab-btn ${dailySubTab === 'words' ? 'active' : ''}" data-dsub="words">📋 1. Danh Sách 20 Từ</button>
      <button class="subtab-btn ${dailySubTab === 'story' ? 'active' : ''}" data-dsub="story">📖 2. Câu Chuyện Lặp Từ (Hover Tra Nghĩa)</button>
      <button class="subtab-btn ${dailySubTab === 'writing' ? 'active' : ''}" data-dsub="writing">✍️ 3. Tự Viết Mẫu Câu (${state.customSentences.length})</button>
      <button class="subtab-btn ${dailySubTab === 'quiz' ? 'active' : ''}" data-dsub="quiz">⚡ 4. Quiz 20 Từ ${dayDone ? '✅' : ''}</button>
    </div>

    ${bodyHTML}
  `;

  container.querySelectorAll('[data-daynum]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDailyDayNum = Number(btn.dataset.daynum);
      selectedWriteWordIdx = 0;
      dailyShowTrans = false;
      writeFeedback = null;
      dailyQuizState = null;
      renderDailyVocab(container);
    });
  });

  container.querySelectorAll('[data-dsub], [data-dsub-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dailySubTab = btn.dataset.dsub || btn.dataset.dsubJump;
      renderDailyVocab(container);
    });
  });

  container.querySelectorAll('[data-dv-srs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.dvSrs;
      const val = btn.dataset.dvVal;
      if (!state.srs[id]) state.srs[id] = { stageIdx: 0, status: val, nextReviewDay: state.studyDay, correctCount: 0, wrongCount: 0, seen: true };
      state.srs[id].status = val;
      state.srs[id].seen = true;
      if (val === 'review') state.srs[id].nextReviewDay = state.studyDay;
      saveState();
      showToast('Đã cập nhật trạng thái SRS!');
      renderDailyVocab(container);
    });
  });

  container.querySelectorAll('[data-dv-write-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedWriteWordIdx = Number(btn.dataset.dvWriteIdx);
      dailySubTab = 'writing';
      writeFeedback = null;
      renderDailyVocab(container);
    });
  });

  const btnFuri = document.getElementById('btn-daily-furi');
  if (btnFuri) {
    btnFuri.addEventListener('click', () => {
      dailyShowFuri = !dailyShowFuri;
      renderDailyVocab(container);
    });
  }

  const btnTrans = document.getElementById('btn-daily-trans');
  if (btnTrans) {
    btnTrans.addEventListener('click', () => {
      dailyShowTrans = !dailyShowTrans;
      renderDailyVocab(container);
    });
  }

  container.querySelectorAll('[data-widx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedWriteWordIdx = Number(btn.dataset.widx);
      writeFeedback = null;
      renderDailyVocab(container);
    });
  });

  const btnNextWrite = document.getElementById('btn-next-write-word');
  if (btnNextWrite) {
    btnNextWrite.addEventListener('click', () => {
      selectedWriteWordIdx = (selectedWriteWordIdx + 1) % dayObj.words.length;
      writeFeedback = null;
      renderDailyVocab(container);
    });
  }

  const btnSaveSent = document.getElementById('btn-save-sentence');
  if (btnSaveSent) {
    btnSaveSent.addEventListener('click', () => {
      const val = document.getElementById('daily-write-input').value.trim();
      const curW = dayObj.words[selectedWriteWordIdx] || dayObj.words[0];
      if (val.length < 4) {
        showToast('Hãy viết một câu tiếng Nhật hoàn chỉnh (ít nhất 4 ký tự) nhé!');
        return;
      }
      const stemK = getWordStemForCheck(curW);
      const stemH = curW.hiragana.endsWith('します') && curW.hiragana.length > 3
        ? curW.hiragana.slice(0, -3)
        : curW.hiragana.endsWith('ます') && curW.hiragana.length > 2
          ? curW.hiragana.slice(0, -2)
          : curW.hiragana;

      const usesTarget = val.includes(curW.kanji) || val.includes(stemK) || val.includes(curW.hiragana) || (stemH.length >= 2 && val.includes(stemH));
      const hasEnding = /[。！？!?]$|です|ます|した|ました|ない|たい|だ$/.test(val);

      if (usesTarget) {
        state.customSentences.push({
          id: `s_${Date.now()}`,
          day: dayObj.day,
          wordId: curW.id,
          wordKanji: curW.kanji,
          wordMeaning: curW.meaning,
          sentence: val
        });
        updateVocabSRS(curW.id, true);
        addXP(10, `Đã lưu mẫu câu cho từ ${curW.kanji}!`);
        writeFeedback = {
          title: '✅ Tuyệt vời! Câu đã được kiểm tra và lưu vào Sổ tay!',
          message: hasEnding
            ? `Bạn đã sử dụng chính xác từ mục tiêu 「${curW.kanji}」 và kết câu tiếng Nhật rất hoàn chỉnh.`
            : `Bạn đã dùng đúng từ 「${curW.kanji}」. Mẹo nhỏ: hãy thêm đuôi lịch sự (です/ます) hoặc dấu câu 「。」 để câu hoàn hảo hơn nhé!`
        };
      } else {
        writeFeedback = {
          title: `⚠️ Chưa thấy từ mục tiêu 「${curW.kanji}」 (${curW.hiragana}) trong câu!`,
          message: `Bạn hãy lồng từ 「${curW.kanji}」 (hoặc dạng chia/hiragana 「${stemK} / ${stemH}」) vào câu rồi bấm lưu lại nhé.`
        };
      }
      renderDailyVocab(container);
    });
  }

  container.querySelectorAll('[data-del-sent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delSent;
      state.customSentences = state.customSentences.filter((s) => s.id !== id);
      saveState();
      renderDailyVocab(container);
    });
  });

  container.querySelectorAll('[data-dq-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.dqIdx);
      dailyQuizState.answers[i] = btn.dataset.dqOpt;
      renderDailyVocab(container);
    });
  });

  const btnSubDq = document.getElementById('btn-submit-dq');
  if (btnSubDq) {
    btnSubDq.addEventListener('click', () => {
      dailyQuizState.submitted = true;
      let c = 0;
      dailyQuizState.questions.forEach((q, i) => {
        const ok = dailyQuizState.answers[i] === q.correct;
        if (ok) c++;
        updateVocabSRS(q.word.id, ok);
        recordSkill('vocab', ok);
      });
      state.quizScores.push(c * 10);
      if (c >= 8 && !state.completedDailyDays.includes(dayObj.day)) {
        state.completedDailyDays.push(dayObj.day);
        addXP(50, `Hoàn thành xuất sắc Ngày ${dayObj.day} (${c}/10)!`);
      } else {
        addXP(c * 4, `Chấm điểm Quiz Ngày ${dayObj.day}!`);
      }
      renderDailyVocab(container);
    });
  }

  const btnRetryDq = document.getElementById('btn-retry-dq');
  if (btnRetryDq) {
    btnRetryDq.addEventListener('click', () => {
      dailyQuizState = { day: dayObj.day, questions: buildDailyQuiz(dayObj), answers: {}, submitted: false };
      renderDailyVocab(container);
    });
  }
}

// ============================================================================
// 3. BÀI KIỂM TRA CHẨN ĐOÁN ĐẦU VÀO (20 CÂU)
// ============================================================================
let diagAnswers = {};
let diagSubmitted = false;

function renderDiagnostic(container) {
  container.innerHTML = `
    <div class="section-header">
      <h2>🎯 Bài Kiểm Tra Chẩn Đoán Trình Độ Hiện Tại (20 Câu)</h2>
      <p>Đo mức độ nhớ kiến thức N5 + Minna no Nihongo Bài 26–30 sau 1 tháng nghỉ. Đáp án chỉ mở sau khi bạn nộp bài!</p>
    </div>

    ${
      state.diagnosticResult && !diagSubmitted
        ? `<div class="card card-highlight">
            <b>✅ Lần chấm gần nhất: ${state.diagnosticResult.score}/20 câu đúng (${state.diagnosticResult.percent}%).</b>
            <p style="margin-top:6px; font-size:0.9rem;">${state.diagnosticResult.planText}</p>
          </div>`
        : ''
    }

    <div id="diag-questions">
      ${DIAGNOSTIC_TEST_20.map((item, idx) => {
        const picked = diagAnswers[item.id];
        return `
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="tag tag-lesson">Câu ${idx + 1} / 20 • ${item.skill.toUpperCase()}</span>
            </div>
            <div style="font-weight:700; font-size:1.03rem;">${item.q}</div>
            <div class="option-list">
              ${item.options
                .map((opt, oIdx) => {
                  let cls = 'option-btn';
                  if (!diagSubmitted && picked === oIdx) cls += ' selected';
                  if (diagSubmitted) {
                    if (oIdx === item.answer) cls += ' correct';
                    else if (picked === oIdx && picked !== item.answer) cls += ' wrong';
                  }
                  return `<button class="${cls}" ${diagSubmitted ? 'disabled' : ''} data-qid="${item.id}" data-oidx="${oIdx}">
                    ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
                  </button>`;
                })
                .join('')}
            </div>
            ${
              diagSubmitted
                ? `<div class="explain-box">
                    ${picked === item.answer ? '✅ <b>Chính xác!</b>' : `❌ <b>Bạn chọn sai (${picked !== undefined ? ['A', 'B', 'C', 'D'][picked] : 'Chưa chọn'}). Đáp án đúng là ${['A', 'B', 'C', 'D'][item.answer]}.</b>`}<br/>
                    💡 <b>Giải thích:</b> ${item.explain}
                  </div>`
                : ''
            }
          </div>
        `;
      }).join('')}
    </div>

    <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      ${
        !diagSubmitted
          ? `<span style="color:var(--text-muted)">Đã chọn: <b id="diag-count">${Object.keys(diagAnswers).length}</b> / 20 câu</span>
             <button id="btn-submit-diag" class="btn btn-accent">📩 Nộp Bài & Xây Lịch Học 120 Phút/Ngày</button>`
          : `<button id="btn-retry-diag" class="btn btn-primary">🔄 Làm Lại Bài Chẩn Đoán</button>
             <button class="btn btn-success" onclick="goTab('dashboard')">🏠 Xem Lịch Học Trên Tổng Quan</button>`
      }
    </div>
  `;

  container.querySelectorAll('.option-btn[data-qid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      diagAnswers[Number(btn.dataset.qid)] = Number(btn.dataset.oidx);
      renderDiagnostic(container);
    });
  });

  const btnSubmit = document.getElementById('btn-submit-diag');
  if (btnSubmit) {
    btnSubmit.addEventListener('click', () => {
      if (Object.keys(diagAnswers).length < 20) {
        if (!confirm(`Bạn mới chọn ${Object.keys(diagAnswers).length}/20 câu. Những câu bỏ trống sẽ tính là 'Đã quên'. Nộp bài ngay?`)) return;
      }
      let score = 0;
      let n5Score = 0;
      let g26_30Score = 0;

      DIAGNOSTIC_TEST_20.forEach((item) => {
        const isOk = diagAnswers[item.id] === item.answer;
        if (isOk) score++;
        if (item.skill === 'n5_core' && isOk) n5Score++;
        if (item.skill === 'grammar' && isOk) g26_30Score++;
        recordSkill(item.skill, isOk);
        if (item.vocabRef) updateVocabSRS(item.vocabRef, isOk);
      });

      const percent = Math.round((score / 20) * 100);
      let planText = '';
      if (n5Score <= 2) {
        planText = '⚠️ Cần củng cố lại chia thể N5 sau 1 tháng nghỉ! Lịch 120p: 25p Ngày 1–2 Từ vựng N5 + Kanji | 25p Ôn chia thể & Bài 26 | 25p Game 1 & Game 4 | 25p Tiểu thuyết Chương 1 | 20p Test.';
      } else if (g26_30Score <= 5) {
        planText = '🔧 Nền tảng N5 còn chắc, nhưng Ngữ pháp Bài 26–30 hơi rơi rụng. Lịch 120p: 25p SRS 20 từ/ngày | 25p Ôn sâu Bài 27–30 | 25p Boss 1 & Boss 2 | 25p Tiểu thuyết | 20p Kanji Quiz.';
      } else {
        planText = '🌟 Trí nhớ cực kỳ tốt dù nghỉ 1 tháng! Lịch 120p: Ôn nhanh Ngày 1–5 trong 1–2 ngày rồi tiến thẳng sang Chặng 2 (Ngày 6–10: Bài 31–50) + Boss 3 & Final Boss!';
      }

      state.diagnosticResult = { score, percent, planText };
      state.quizScores.push(percent);
      diagSubmitted = true;
      addXP(60 + score * 3, `Hoàn thành Test đầu vào (${score}/20)!`);
      renderDiagnostic(container);
    });
  }

  const btnRetry = document.getElementById('btn-retry-diag');
  if (btnRetry) {
    btnRetry.addEventListener('click', () => {
      diagAnswers = {};
      diagSubmitted = false;
      renderDiagnostic(container);
    });
  }
}

// ============================================================================
// 4. KHO KIẾN THỨC N4 (TỪ VỰNG 200+ • 40 KANJI + KANJI QUIZ • NGỮ PHÁP)
// ============================================================================
let knowledgeSubTab = 'vocab';
let vocabLessonFilter = 'ALL';
let vocabSearchQuery = '';
let kanjiViewMode = 'list'; // list | quiz
let kanjiSearchQuery = '';
let kanjiQuizMode = 'mixed'; // mixed | meaning | reading | confuse
let kanjiQuizState = null;
let selectedGrammarId = GRAMMAR_MODULES[0].id;
let grammarExAnswers = {};

function buildKanjiQuiz(mode = 'mixed') {
  const pool = [...KANJI_DATA].sort(() => Math.random() - 0.5).slice(0, 10);
  return pool.map((k, idx) => {
    const pickMode = mode === 'mixed' ? ['meaning', 'reading', 'confuse'][idx % 3] : mode;
    const distractors = KANJI_DATA.filter((x) => x.id !== k.id).sort(() => Math.random() - 0.5).slice(0, 3);

    if (pickMode === 'reading') {
      const cw = k.commonWords[0];
      const dWords = distractors.map((d) => d.commonWords[0].reading);
      return {
        kanji: k,
        badge: 'Đoán cách đọc từ ghép',
        prompt: `Từ ghép chứa chữ 「${k.kanji}」: 【${cw.jp}】 (${cw.meaning}) đọc là gì?`,
        options: [cw.reading, ...dWords].sort(() => Math.random() - 0.5),
        correct: cw.reading
      };
    }
    if (pickMode === 'confuse') {
      return {
        kanji: k,
        badge: 'Phân biệt chữ Kanji dễ nhầm',
        prompt: `Chữ Kanji nào mang âm Hán Việt 【${k.hanViet}】 và nghĩa là "${k.meaning}"? (Dùng trong: ${k.commonWords[0].reading})`,
        options: [k.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5),
        correct: k.kanji
      };
    }
    return {
      kanji: k,
      badge: 'Đoán nghĩa & âm Hán Việt',
      prompt: `Chữ Kanji 「${k.kanji}」 (Onyomi: ${k.onyomi} | Kun: ${k.kunyomi}) có âm Hán Việt và nghĩa là gì?`,
      options: [
        `[${k.hanViet}] ${k.meaning}`,
        ...distractors.map((d) => `[${d.hanViet}] ${d.meaning}`)
      ].sort(() => Math.random() - 0.5),
      correct: `[${k.hanViet}] ${k.meaning}`
    };
  });
}

function renderKnowledge(container) {
  const lessons = ['ALL', ...new Set(ALL_VOCAB.map((v) => v.lesson))];
  let bodyHTML = '';

  if (knowledgeSubTab === 'vocab') {
    const filtered = ALL_VOCAB.filter((v) => {
      const matchLesson = vocabLessonFilter === 'ALL' || v.lesson === vocabLessonFilter;
      const q = vocabSearchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        v.kanji.toLowerCase().includes(q) ||
        v.hiragana.includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q);
      return matchLesson && matchQuery;
    });

    const srsBadgeMap = {
      mastered: '<span class="tag tag-srs-mastered">🟢 Đã nhớ</span>',
      unsure: '<span class="tag tag-srs-unsure">🟡 Chưa chắc</span>',
      forgot: '<span class="tag tag-srs-forgot">🔴 Đã quên</span>',
      review: '<span class="tag tag-srs-review">🔁 Cần ôn lại</span>'
    };

    bodyHTML = `
      <div class="filter-bar">
        <input id="vocab-search" class="input-field" placeholder="🔍 Tìm Kanji, Hiragana, Romaji hoặc nghĩa tiếng Việt..." value="${escapeAttr(vocabSearchQuery)}" />
        <select id="vocab-lesson-filter" class="select-field">
          ${lessons.map((l) => `<option value="${l}" ${vocabLessonFilter === l ? 'selected' : ''}>${l === 'ALL' ? `Tất cả bài học (${ALL_VOCAB.length} từ)` : l}</option>`).join('')}
        </select>
      </div>
      <div class="grid-2">
        ${filtered
          .slice(0, 60)
          .map((v) => {
            const srsState = state.srs[v.id]?.status || 'unsure';
            return `
            <div class="card" style="margin-bottom:0;">
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <div>
                  <span class="tag tag-lesson">${v.lesson}</span>
                  <span class="tag ${v.examFocus === 'core' ? 'tag-core' : 'tag-ext'}">
                    ${v.examFocus === 'core' ? '🔥 Trọng tâm thi' : '💬 Mở rộng'}
                  </span>
                </div>
                ${srsBadgeMap[srsState]}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin:6px 0;">
                <div>
                  <div class="jp-big">${v.kanji}</div>
                  <div style="color:var(--primary); font-weight:700; font-size:0.92rem;">${v.hiragana} • <i>${v.romaji}</i></div>
                </div>
                <button class="btn-sm btn-ghost" onclick="speakJP('${escapeAttr(v.hiragana)}')">🔊 Nghe</button>
              </div>
              <div style="margin:6px 0;">
                <b style="color:var(--gold); font-size:1.05rem;">Nghĩa: ${v.meaning}</b>
                <span style="font-size:0.8rem; color:var(--text-muted);"> (${v.pos})</span>
              </div>
              <div class="jp-example">
                <div style="display:flex; justify-content:space-between; gap:8px;">
                  <b>${v.example}</b>
                  <button class="btn-sm btn-outline" style="padding:2px 8px;" onclick="speakJP('${escapeAttr(v.example)}')">🔊</button>
                </div>
                <div style="font-size:0.86rem; color:var(--text-secondary); margin-top:3px;">→ ${v.exampleMeaning}</div>
              </div>
              <div style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:4px;">💡 <b>Ngữ cảnh:</b> ${v.contextNote}</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">🔗 <b>Liên hệ:</b> ${v.relatives}</div>
              <div style="display:flex; gap:6px; margin-top:10px;">
                <button class="btn-xs btn-ghost" data-srs-id="${v.id}" data-srs-val="mastered">🟢 Đã nhớ</button>
                <button class="btn-xs btn-ghost" data-srs-id="${v.id}" data-srs-val="review">🔁 Đánh dấu ôn lại</button>
              </div>
            </div>`;
          })
          .join('')}
      </div>
      ${filtered.length > 60 ? `<div class="explain-box" style="margin-top:14px;">Đang hiển thị 60/${filtered.length} từ. Hãy dùng bộ lọc bài học hoặc ô tìm kiếm ở trên để xem nhanh từ bạn cần!</div>` : ''}
    `;
  } else if (knowledgeSubTab === 'kanji') {
    const switchBar = `
      <div class="subtabs">
        <button class="subtab-btn ${kanjiViewMode === 'list' ? 'active' : ''}" data-kvm="list">📖 Tra Cứu & Học Kanji (${KANJI_DATA.length} chữ)</button>
        <button class="subtab-btn ${kanjiViewMode === 'quiz' ? 'active' : ''}" data-kvm="quiz">🎯 Kanji Quiz (10 Câu)</button>
      </div>
    `;

    if (kanjiViewMode === 'list') {
      const kq = kanjiSearchQuery.trim().toLowerCase();
      const filteredK = KANJI_DATA.filter((k) =>
        !kq ||
        k.kanji.includes(kq) ||
        k.hanViet.toLowerCase().includes(kq) ||
        k.meaning.toLowerCase().includes(kq) ||
        k.onyomi.toLowerCase().includes(kq) ||
        k.kunyomi.toLowerCase().includes(kq)
      );

      bodyHTML = `
        ${switchBar}
        <div class="filter-bar">
          <input id="kanji-search" class="input-field" placeholder="🔍 Tìm Kanji, âm Hán Việt (vd: THẬP, QUÁN), nghĩa hoặc âm đọc..." value="${escapeAttr(kanjiSearchQuery)}" />
        </div>
        <div class="grid-2">
          ${filteredK
            .map(
              (k) => `
            <div class="card" style="margin-bottom:0;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div style="display:flex; gap:14px; align-items:center;">
                  <div class="kanji-huge">${k.kanji}</div>
                  <div>
                    <span class="tag tag-lesson">${k.lesson}</span>
                    <div style="font-weight:800; font-size:1.1rem; margin-top:4px;">[${k.hanViet}] — ${k.meaning}</div>
                    <div style="font-size:0.84rem; margin-top:2px;">
                      🔸 <b>On:</b> <span style="color:var(--primary)">${k.onyomi}</span> •
                      🔹 <b>Kun:</b> <span style="color:var(--success)">${k.kunyomi}</span>
                    </div>
                  </div>
                </div>
                <button class="btn-sm btn-ghost" onclick="speakJP('${escapeAttr(k.example)}')">🔊</button>
              </div>

              <div class="kanji-meaning-box">
                🧠 <b>Giải thích nghĩa & Chiết tự:</b> ${k.meaningDetail}
              </div>

              <div style="margin-top:10px; font-size:0.85rem; font-weight:700;">🧩 4 Từ thường dùng chứa chữ ${k.kanji}:</div>
              <div class="kanji-word-list">
                ${k.commonWords
                  .map(
                    (cw) => `
                  <div class="kanji-word-pill">
                    <div>
                      <b>${cw.jp}</b> <span style="color:var(--primary); font-size:0.78rem;">(${cw.reading})</span><br/>
                      <span style="color:var(--text-muted); font-size:0.77rem;">${cw.meaning}</span>
                    </div>
                    <button class="btn-sm btn-outline" style="padding:2px 6px;" onclick="speakJP('${escapeAttr(cw.reading)}')">🔊</button>
                  </div>`
                  )
                  .join('')}
              </div>

              <div class="jp-example">
                <div><b>${k.example}</b></div>
                <div style="font-size:0.85rem; color:var(--text-secondary);">→ ${k.exampleMeaning}</div>
              </div>

              <div class="kanji-warning-box">
                ⚠️ <b>Kanji dễ nhầm lẫn:</b> ${k.confusing}
              </div>
            </div>`
            )
            .join('')}
        </div>
      `;
    } else {
      if (!kanjiQuizState || kanjiQuizState.mode !== kanjiQuizMode) {
        kanjiQuizState = { mode: kanjiQuizMode, questions: buildKanjiQuiz(kanjiQuizMode), answers: {}, submitted: false };
      }
      const qs = kanjiQuizState.questions;
      const correctCount = kanjiQuizState.submitted
        ? qs.filter((q, i) => kanjiQuizState.answers[i] === q.correct).length
        : 0;

      bodyHTML = `
        ${switchBar}
        <div class="card card-highlight">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <h3>🎯 Kanji Quiz — Luyện Phản Xạ ${KANJI_DATA.length} Chữ N5–N4</h3>
              <p style="font-size:0.86rem; color:var(--text-muted);">Chọn chế độ bên phải. Đáp án kèm <b>giải thích chiết tự, từ thường dùng & chữ dễ nhầm</b> sẽ mở sau khi bạn nộp bài!</p>
            </div>
            <select id="kanji-quiz-mode" class="select-field">
              <option value="mixed" ${kanjiQuizMode === 'mixed' ? 'selected' : ''}>Tổng hợp (Nghĩa + Đọc + Dễ nhầm)</option>
              <option value="meaning" ${kanjiQuizMode === 'meaning' ? 'selected' : ''}>Đoán nghĩa & Hán Việt</option>
              <option value="reading" ${kanjiQuizMode === 'reading' ? 'selected' : ''}>Đoán cách đọc từ ghép</option>
              <option value="confuse" ${kanjiQuizMode === 'confuse' ? 'selected' : ''}>Phân biệt Kanji dễ nhầm</option>
            </select>
          </div>
          ${
            kanjiQuizState.submitted
              ? `<div class="explain-box" style="margin-top:12px;">
                  <b>🏆 Kết quả Kanji Quiz: ${correctCount} / ${qs.length} câu đúng (${correctCount * 10}%)!</b>
                </div>`
              : ''
          }
        </div>

        ${qs
          .map((q, i) => {
            const picked = kanjiQuizState.answers[i];
            return `
            <div class="card">
              <span class="tag tag-lesson">Câu ${i + 1}/10 • ${q.badge}</span>
              <div style="font-weight:700; font-size:1.05rem; margin-top:6px;">${q.prompt}</div>
              <div class="option-list">
                ${q.options
                  .map((opt) => {
                    let cls = 'option-btn';
                    if (!kanjiQuizState.submitted && picked === opt) cls += ' selected';
                    if (kanjiQuizState.submitted) {
                      if (opt === q.correct) cls += ' correct';
                      else if (picked === opt) cls += ' wrong';
                    }
                    return `<button class="${cls}" ${kanjiQuizState.submitted ? 'disabled' : ''} data-kq-idx="${i}" data-kq-opt="${escapeAttr(opt)}">${opt}</button>`;
                  })
                  .join('')}
              </div>
              ${
                kanjiQuizState.submitted
                  ? `<div class="explain-box">
                      ${picked === q.correct ? '✅ Chính xác!' : `❌ Sai! Đáp án đúng: <b>${q.correct}</b>.`}<br/>
                      🧠 <b>Giải thích chữ ${q.kanji.kanji} [${q.kanji.hanViet}]:</b> ${q.kanji.meaningDetail}<br/>
                      🧩 <b>Từ thường dùng:</b> ${q.kanji.commonWords.map((w) => `${w.jp} (${w.reading}: ${w.meaning})`).join(' • ')}<br/>
                      ⚠️ <b>Dễ nhầm với:</b> ${q.kanji.confusing}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}

        <div class="card">
          ${
            !kanjiQuizState.submitted
              ? `<button id="btn-submit-kq" class="btn btn-accent">📩 Chấm Điểm Kanji Quiz</button>`
              : `<button id="btn-retry-kq" class="btn btn-primary">🔄 Tạo Đề Kanji Quiz Mới</button>`
          }
        </div>
      `;
    }
  } else {
    const mod = GRAMMAR_MODULES.find((g) => g.id === selectedGrammarId) || GRAMMAR_MODULES[0];
    const isCompleted = state.completedGrammar.includes(mod.id);

    bodyHTML = `
      <div class="subtabs">
        ${GRAMMAR_MODULES.map(
          (g) => `
          <button class="subtab-btn ${g.id === mod.id ? 'active' : ''}" data-gmod="${g.id}">
            ${state.completedGrammar.includes(g.id) ? '✅ ' : ''}${g.lesson}
          </button>`
        ).join('')}
      </div>

      <div class="card card-highlight">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <h3>${mod.lesson}: ${mod.title}</h3>
          <span class="tag tag-core">${isCompleted ? '✅ Đã nắm vững (≥80%)' : '🔥 Trọng tâm thi'}</span>
        </div>
        <div class="jp-example" style="white-space:pre-line; font-weight:700; color:var(--gold); border-left-color:var(--gold);">
          📐 CÔNG THỨC:\n${mod.formula}
        </div>
        <p style="margin:10px 0;"><b>🎯 Ý nghĩa:</b> ${mod.meaning}</p>
        <div style="margin:10px 0;">
          <b>🔧 Cách chia Động từ / Tính từ / Danh từ:</b>
          <ul style="padding-left:20px; margin-top:4px; font-size:0.92rem;">
            ${mod.conjugation.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>
        <div style="margin:10px 0;">
          <b>📌 Khi nào nên sử dụng (Ngữ cảnh thực tế):</b>
          <ul style="padding-left:20px; margin-top:4px; font-size:0.92rem;">
            ${mod.usageCases.map((u) => `<li>${u}</li>`).join('')}
          </ul>
        </div>
        <div class="explain-box" style="white-space:pre-line; margin:12px 0;">
          ⚖️ <b>PHÂN BIỆT CẤU TRÚC TƯƠNG TỰ & BẪY ĐỀ THI:</b>\n${mod.comparison}
        </div>
        <h4 style="margin-top:14px;">🗣️ 3 Ví Dụ Thực Tế:</h4>
        ${mod.examples
          .map(
            (ex) => `
          <div class="jp-example" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <div style="font-weight:700;">${ex.jp}</div>
              <div style="font-size:0.86rem; color:var(--text-secondary);">→ ${ex.vi}</div>
            </div>
            <button class="btn-sm btn-outline" onclick="speakJP('${escapeAttr(ex.jp)}')">🔊</button>
          </div>`
          )
          .join('')}
      </div>

      <div class="card">
        <h3>✍️ 5 Câu Luyện Tập Kiểm Chứng ${mod.lesson} (Đạt ≥ 4/5 để hoàn thành)</h3>
        ${mod.exercises
          .map((ex, idx) => {
            const key = `${mod.id}_${idx}`;
            const picked = grammarExAnswers[key];
            return `
            <div class="stat-box" style="margin-bottom:12px;">
              <div style="font-weight:700;">Câu ${idx + 1}. ${ex.q}</div>
              <div class="option-list">
                ${ex.options
                  .map((opt, oIdx) => {
                    let cls = 'option-btn';
                    if (picked !== undefined) {
                      if (oIdx === ex.answer) cls += ' correct';
                      else if (picked === oIdx) cls += ' wrong';
                    }
                    return `<button class="${cls}" ${picked !== undefined ? 'disabled' : ''} data-gex-idx="${idx}" data-gex-opt="${oIdx}">
                      ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
                    </button>`;
                  })
                  .join('')}
              </div>
              ${
                picked !== undefined
                  ? `<div class="explain-box">${picked === ex.answer ? '✅ Chính xác!' : `❌ Sai rồi! Đáp án đúng là ${['A', 'B', 'C', 'D'][ex.answer]}.`}<br/>💡 ${ex.explain}</div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
        <button id="btn-reset-gex" class="btn btn-ghost">↺ Làm lại 5 câu bài tập này</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>📚 Kho Kiến Thức N4 Có Hệ Thống</h2>
      <p>Kho ${ALL_VOCAB.length} từ vựng N5–N4 • ${KANJI_DATA.length} Kanji có giải thích & Quiz • Ngữ pháp chuyên sâu Bài 26–50</p>
    </div>

    <div class="subtabs">
      <button class="subtab-btn ${knowledgeSubTab === 'vocab' ? 'active' : ''}" data-ksub="vocab">🔤 1. Từ Vựng (${ALL_VOCAB.length})</button>
      <button class="subtab-btn ${knowledgeSubTab === 'kanji' ? 'active' : ''}" data-ksub="kanji">🈯 2. Kanji & Quiz (${KANJI_DATA.length})</button>
      <button class="subtab-btn ${knowledgeSubTab === 'grammar' ? 'active' : ''}" data-ksub="grammar">⚙️ 3. Ngữ Pháp & Bài Tập</button>
    </div>

    ${bodyHTML}
  `;

  container.querySelectorAll('[data-ksub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      knowledgeSubTab = btn.dataset.ksub;
      renderKnowledge(container);
    });
  });

  const searchInput = document.getElementById('vocab-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      vocabSearchQuery = e.target.value;
      renderKnowledge(container);
      const ni = document.getElementById('vocab-search');
      ni.focus();
      ni.setSelectionRange(vocabSearchQuery.length, vocabSearchQuery.length);
    });
  }

  const lessonSel = document.getElementById('vocab-lesson-filter');
  if (lessonSel) {
    lessonSel.addEventListener('change', (e) => {
      vocabLessonFilter = e.target.value;
      renderKnowledge(container);
    });
  }

  container.querySelectorAll('[data-srs-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.srsId;
      const val = btn.dataset.srsVal;
      state.srs[id].status = val;
      state.srs[id].seen = true;
      if (val === 'review') state.srs[id].nextReviewDay = state.studyDay;
      saveState();
      showToast('Đã cập nhật trạng thái SRS!');
      renderKnowledge(container);
    });
  });

  // Kanji events
  container.querySelectorAll('[data-kvm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      kanjiViewMode = btn.dataset.kvm;
      renderKnowledge(container);
    });
  });

  const kSearch = document.getElementById('kanji-search');
  if (kSearch) {
    kSearch.addEventListener('input', (e) => {
      kanjiSearchQuery = e.target.value;
      renderKnowledge(container);
      const ni = document.getElementById('kanji-search');
      ni.focus();
      ni.setSelectionRange(kanjiSearchQuery.length, kanjiSearchQuery.length);
    });
  }

  const kModeSel = document.getElementById('kanji-quiz-mode');
  if (kModeSel) {
    kModeSel.addEventListener('change', (e) => {
      kanjiQuizMode = e.target.value;
      kanjiQuizState = null;
      renderKnowledge(container);
    });
  }

  container.querySelectorAll('[data-kq-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      kanjiQuizState.answers[Number(btn.dataset.kqIdx)] = btn.dataset.kqOpt;
      renderKnowledge(container);
    });
  });

  const btnSubKq = document.getElementById('btn-submit-kq');
  if (btnSubKq) {
    btnSubKq.addEventListener('click', () => {
      kanjiQuizState.submitted = true;
      let c = 0;
      kanjiQuizState.questions.forEach((q, i) => {
        const ok = kanjiQuizState.answers[i] === q.correct;
        if (ok) c++;
        recordSkill('kanji', ok);
      });
      state.quizScores.push(c * 10);
      addXP(20 + c * 8, `Hoàn thành Kanji Quiz (${c}/10)!`);
      renderKnowledge(container);
    });
  }

  const btnRetKq = document.getElementById('btn-retry-kq');
  if (btnRetKq) {
    btnRetKq.addEventListener('click', () => {
      kanjiQuizState = { mode: kanjiQuizMode, questions: buildKanjiQuiz(kanjiQuizMode), answers: {}, submitted: false };
      renderKnowledge(container);
    });
  }

  // Grammar events
  container.querySelectorAll('[data-gmod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedGrammarId = btn.dataset.gmod;
      renderKnowledge(container);
    });
  });

  container.querySelectorAll('[data-gex-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mod = GRAMMAR_MODULES.find((g) => g.id === selectedGrammarId);
      const idx = Number(btn.dataset.gexIdx);
      const opt = Number(btn.dataset.gexOpt);
      grammarExAnswers[`${mod.id}_${idx}`] = opt;
      const isOk = opt === mod.exercises[idx].answer;
      recordSkill('grammar', isOk);
      if (isOk) addXP(8, 'Đúng bài tập ngữ pháp!');

      const allDone = mod.exercises.every((_, i) => grammarExAnswers[`${mod.id}_${i}`] !== undefined);
      if (allDone) {
        const correctTotal = mod.exercises.filter((ex, i) => grammarExAnswers[`${mod.id}_${i}`] === ex.answer).length;
        if (correctTotal >= 4 && !state.completedGrammar.includes(mod.id)) {
          state.completedGrammar.push(mod.id);
          addXP(40, `Chinh phục hoàn toàn ${mod.lesson} (${correctTotal}/5)!`);
        } else if (correctTotal < 4) {
          showToast(`Bạn đạt ${correctTotal}/5 (<80%). Hãy xem kỹ giải thích và làm lại nhé!`);
        }
      }
      renderKnowledge(container);
    });
  });

  const btnResetGex = document.getElementById('btn-reset-gex');
  if (btnResetGex) {
    btnResetGex.addEventListener('click', () => {
      GRAMMAR_MODULES.find((g) => g.id === selectedGrammarId).exercises.forEach((_, i) => {
        delete grammarExAnswers[`${selectedGrammarId}_${i}`];
      });
      renderKnowledge(container);
    });
  }
}

// ============================================================================
// 5. GAME 1: VOCABULARY QUEST
// ============================================================================
let g1State = null;

function buildGame1Queue(stage = 1) {
  const pool = [...ALL_VOCAB].sort((a, b) => {
    const wa = (state.srs[a.id]?.wrongCount || 0) * 3 + (state.srs[a.id]?.status === 'review' ? 2 : 0) + Math.random();
    const wb = (state.srs[b.id]?.wrongCount || 0) * 3 + (state.srs[b.id]?.status === 'review' ? 2 : 0) + Math.random();
    return wb - wa;
  });
  const selected = pool.slice(0, 6);
  const modes = stage === 1
    ? ['meaning', 'reading', 'meaning', 'kanji', 'reading', 'fill']
    : ['reading', 'kanji', 'fill', 'type_reading', 'meaning', 'type_reading'];
  return selected.map((v, i) => createG1Question(v, modes[i % modes.length]));
}

function createG1Question(vocab, mode) {
  const distractors = ALL_VOCAB.filter((x) => x.id !== vocab.id).sort(() => Math.random() - 0.5).slice(0, 3);
  if (mode === 'reading') {
    return {
      vocab, mode, modeLabel: 'Đoán cách đọc Hiragana',
      prompt: `Từ Kanji 「${vocab.kanji}」 đọc là gì?`,
      options: [vocab.hiragana, ...distractors.map((d) => d.hiragana)].sort(() => Math.random() - 0.5),
      correctText: vocab.hiragana
    };
  }
  if (mode === 'kanji') {
    return {
      vocab, mode, modeLabel: 'Đoán chữ Kanji / Từ chuẩn',
      prompt: `Từ nào mang nghĩa: "${vocab.meaning}" (${vocab.hiragana})?`,
      options: [vocab.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5),
      correctText: vocab.kanji
    };
  }
  if (mode === 'fill') {
    const stem = vocab.kanji.replace('します', '');
    const blanked = vocab.example.replace(stem, '（　？　）');
    return {
      vocab, mode, modeLabel: 'Điền từ vào ngữ cảnh',
      prompt: `Chọn từ phù hợp cho câu: "${blanked !== vocab.example ? blanked : '（　？　）: ' + vocab.exampleMeaning}"\n(Nghĩa: ${vocab.exampleMeaning})`,
      options: [vocab.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5),
      correctText: vocab.kanji
    };
  }
  if (mode === 'type_reading') {
    return {
      vocab, mode, modeLabel: 'Tự gõ cách đọc (Hiragana/Romaji)',
      prompt: `Hãy gõ Hiragana hoặc Romaji của từ 「${vocab.kanji}」 (${vocab.meaning}):`,
      isTyping: true,
      accepted: [vocab.hiragana, vocab.romaji.toLowerCase()]
    };
  }
  return {
    vocab, mode: 'meaning', modeLabel: 'Đoán nghĩa tiếng Việt',
    prompt: `Từ tiếng Nhật 「${vocab.kanji}」 (${vocab.hiragana}) có nghĩa là gì?`,
    options: [vocab.meaning, ...distractors.map((d) => d.meaning)].sort(() => Math.random() - 0.5),
    correctText: vocab.meaning
  };
}

function renderGame1(container) {
  if (!g1State) {
    g1State = { stage: 1, queue: buildGame1Queue(1), idx: 0, answered: null, retryCount: 0 };
  }
  if (g1State.idx >= g1State.queue.length) {
    container.innerHTML = `
      <div class="card card-highlight" style="text-align:center; padding:32px;">
        <h2>🎉 Hoàn Thành Màn ${g1State.stage} — Vocabulary Quest!</h2>
        <p style="margin:10px 0;">Bạn đã xử lý xong toàn bộ câu hỏi (gồm <b>${g1State.retryCount} lượt lặp lại từ sai</b>)!</p>
        <div style="display:flex; justify-content:center; gap:12px; margin-top:18px;">
          <button id="btn-g1-next-stage" class="btn btn-accent">🔥 Sang Màn ${g1State.stage + 1}</button>
          <button id="btn-g1-replay" class="btn btn-outline">↺ Chơi lại Màn 1</button>
        </div>
      </div>`;
    document.getElementById('btn-g1-next-stage').addEventListener('click', () => {
      const n = g1State.stage + 1;
      g1State = { stage: n, queue: buildGame1Queue(n), idx: 0, answered: null, retryCount: 0 };
      renderGame1(container);
    });
    document.getElementById('btn-g1-replay').addEventListener('click', () => { g1State = null; renderGame1(container); });
    return;
  }

  const cur = g1State.queue[g1State.idx];
  const ans = g1State.answered;

  container.innerHTML = `
    <div class="section-header">
      <h2>⚔️ GAME 1: VOCABULARY QUEST — Màn ${g1State.stage}</h2>
      <p>Nguồn câu hỏi từ toàn bộ <b>${ALL_VOCAB.length} từ N5–N4</b>. Từ làm sai bắt buộc quay lại cuối màn!</p>
    </div>
    <div class="card card-highlight">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="tag tag-core">${cur.isRetry ? '🔁 VÒNG PHỤC THÙ • ' : ''}${cur.modeLabel}</span>
        <span style="font-size:0.86rem; color:var(--text-muted);">Thử thách ${g1State.idx + 1} / ${g1State.queue.length}</span>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <h3 style="white-space:pre-line; font-size:1.2rem;">${cur.prompt}</h3>
        <button class="btn-sm btn-ghost" onclick="speakJP('${escapeAttr(cur.vocab.hiragana)}')">🔊 Phát âm</button>
      </div>
      ${
        cur.isTyping
          ? `<div style="display:flex; gap:10px; margin-top:16px;">
              <input id="g1-type-input" class="input-field" placeholder="Nhập Hiragana hoặc Romaji..." ${ans ? 'disabled' : ''} />
              ${!ans ? `<button id="btn-g1-type-check" class="btn btn-primary">Kiểm tra</button>` : ''}
            </div>`
          : `<div class="option-list">
              ${cur.options
                .map((opt) => {
                  let cls = 'option-btn';
                  if (ans) {
                    if (opt === cur.correctText) cls += ' correct';
                    else if (opt === ans.picked) cls += ' wrong';
                  }
                  return `<button class="${cls}" ${ans ? 'disabled' : ''} data-g1-opt="${escapeAttr(opt)}">${opt}</button>`;
                })
                .join('')}
            </div>`
      }
      ${
        ans
          ? `<div class="explain-box">
              ${ans.isCorrect ? '✅ <b>Tuyệt vời! (+10 XP)</b>' : '❌ <b>Chưa đúng!</b> Từ này đã được đẩy lại cuối màn & gắn thẻ Cần ôn lại!'}
              <div style="margin-top:6px;">
                📖 <b>${cur.vocab.kanji}</b> (${cur.vocab.hiragana} / <i>${cur.vocab.romaji}</i>) = <b>${cur.vocab.meaning}</b><br/>
                🗣️ ${cur.vocab.example} (${cur.vocab.exampleMeaning})
              </div>
              <button id="btn-g1-next" class="btn btn-primary" style="margin-top:10px;">Câu tiếp theo ➔</button>
            </div>`
          : ''
      }
    </div>
  `;

  function handleG1Result(isCorrect, pickedText) {
    updateVocabSRS(cur.vocab.id, isCorrect);
    recordSkill(cur.mode === 'kanji' ? 'kanji' : 'vocab', isCorrect);
    if (isCorrect) addXP(10, `Đúng từ ${cur.vocab.kanji}!`);
    else {
      g1State.queue.push({ ...createG1Question(cur.vocab, cur.mode === 'meaning' ? 'kanji' : 'meaning'), isRetry: true });
      g1State.retryCount += 1;
    }
    g1State.answered = { isCorrect, picked: pickedText };
    renderGame1(container);
  }

  container.querySelectorAll('[data-g1-opt]').forEach((btn) => {
    btn.addEventListener('click', () => handleG1Result(btn.dataset.g1Opt === cur.correctText, btn.dataset.g1Opt));
  });
  const btnType = document.getElementById('btn-g1-type-check');
  if (btnType) {
    btnType.addEventListener('click', () => {
      const val = document.getElementById('g1-type-input').value.trim().toLowerCase();
      if (val) handleG1Result(cur.accepted.includes(val), val);
    });
  }
  const btnNext = document.getElementById('btn-g1-next');
  if (btnNext) {
    btnNext.addEventListener('click', () => { g1State.idx += 1; g1State.answered = null; renderGame1(container); });
  }
}

// ============================================================================
// 6. GAME 2: BOSS BATTLE
// ============================================================================
let bossBattle = null;

function startBoss(bossId) {
  const boss = BOSS_BATTLES.find((b) => b.id === bossId) || BOSS_BATTLES[0];
  bossBattle = { boss, bossHp: boss.hp, playerHp: 100, qIdx: 0, answered: null, hitEffect: false };
}

function renderGame2(container) {
  if (!bossBattle) {
    container.innerHTML = `
      <div class="section-header">
        <h2>👹 GAME 2: BOSS BATTLE — Đấu Trường Ngữ Pháp N4</h2>
        <p>Mỗi câu đúng gây sát thương trừ HP Boss. Trả lời sai sẽ bị phản đòn kèm giải thích ngữ pháp cặn kẽ!</p>
      </div>
      <div class="grid-2">
        ${BOSS_BATTLES.map((b) => {
          const defeated = state.defeatedBosses.includes(b.id);
          return `
            <div class="card ${b.id === 'boss_final' ? 'card-highlight' : ''}">
              <div style="font-size:2.5rem;">${b.icon}</div>
              <h3 style="margin:6px 0;">${b.name} ${defeated ? '✅' : ''}</h3>
              <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:10px;">${b.desc}</p>
              <div style="font-size:0.84rem; margin-bottom:12px;">❤️ HP Boss: <b>${b.hp}</b> • 🏆 Thưởng: <b>+${b.rewardXp} XP</b></div>
              <button class="btn ${b.id === 'boss_final' ? 'btn-accent' : 'btn-primary'}" data-start-boss="${b.id}">⚔️ Khiêu Chiến Boss</button>
            </div>`;
        }).join('')}
      </div>`;
    container.querySelectorAll('[data-start-boss]').forEach((btn) => {
      btn.addEventListener('click', () => { startBoss(btn.dataset.startBoss); renderGame2(container); });
    });
    return;
  }

  const { boss, bossHp, playerHp, qIdx, answered } = bossBattle;
  if (bossHp <= 0 || playerHp <= 0) {
    const won = bossHp <= 0;
    if (won && !state.defeatedBosses.includes(boss.id)) {
      state.defeatedBosses.push(boss.id);
      addXP(boss.rewardXp, `Hạ gục ${boss.name}!`);
    }
    container.innerHTML = `
      <div class="boss-arena" style="text-align:center;">
        <div class="boss-avatar">${won ? '🏆' : '💀'}</div>
        <h2>${won ? `CHIẾN THẮNG! Bạn đã hạ gục ${boss.name}!` : `THẤT BẠI trước ${boss.name}!`}</h2>
        <div style="display:flex; justify-content:center; gap:10px; margin-top:16px;">
          <button id="btn-boss-rematch" class="btn btn-accent">⚔️ Tái đấu</button>
          <button id="btn-boss-list" class="btn btn-ghost">📋 Danh sách Boss</button>
        </div>
      </div>`;
    document.getElementById('btn-boss-rematch').addEventListener('click', () => { startBoss(boss.id); renderGame2(container); });
    document.getElementById('btn-boss-list').addEventListener('click', () => { bossBattle = null; renderGame2(container); });
    return;
  }

  const curQ = boss.questions[qIdx % boss.questions.length];
  container.innerHTML = `
    <div class="boss-arena ${bossBattle.hitEffect ? 'shake' : ''}">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <button id="btn-boss-exit" class="btn-sm btn-ghost">← Rút lui</button>
        <span class="tag tag-core">Đòn đánh thứ ${qIdx + 1}</span>
      </div>
      <div class="boss-avatar">${boss.icon}</div>
      <h3 style="text-align:center; margin-bottom:14px;">${boss.name}</h3>
      <div class="hp-bars">
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.84rem;"><b>👹 HP BOSS</b><span>${bossHp} / ${boss.hp}</span></div>
          <div class="hp-track"><div class="hp-fill-boss" style="width:${Math.max(0, (bossHp / boss.hp) * 100)}%"></div></div>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.84rem;"><b>🛡️ HP BẠN</b><span>${playerHp} / 100</span></div>
          <div class="hp-track"><div class="hp-fill-player" style="width:${Math.max(0, playerHp)}%"></div></div>
        </div>
      </div>
      <div class="card" style="margin-bottom:0;">
        <div style="font-weight:700; font-size:1.08rem;">${curQ.q}</div>
        <div class="option-list">
          ${curQ.options
            .map((opt, oIdx) => {
              let cls = 'option-btn';
              if (answered) {
                if (oIdx === curQ.answer) cls += ' correct';
                else if (oIdx === answered.picked) cls += ' wrong';
              }
              return `<button class="${cls}" ${answered ? 'disabled' : ''} data-boss-opt="${oIdx}">${['A', 'B', 'C', 'D'][oIdx]}. ${opt}</button>`;
            })
            .join('')}
        </div>
        ${
          answered
            ? `<div class="explain-box">
                ${answered.isOk ? `💥 <b>ĐÒN CHÍ MẠNG (-${boss.damagePerHit} HP Boss)!</b>` : `🩸 <b>BỊ PHẢN ĐÒN (-25 HP)!</b> Đáp án đúng: <b>${['A', 'B', 'C', 'D'][curQ.answer]}</b>.`}<br/>
                💡 ${curQ.explain}
                <div><button id="btn-boss-next" class="btn btn-primary" style="margin-top:10px;">Tung chiêu tiếp theo ➔</button></div>
              </div>`
            : ''
        }
      </div>
    </div>`;
  bossBattle.hitEffect = false;

  document.getElementById('btn-boss-exit').addEventListener('click', () => { bossBattle = null; renderGame2(container); });
  container.querySelectorAll('[data-boss-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.bossOpt);
      const isOk = picked === curQ.answer;
      recordSkill('grammar', isOk);
      if (isOk) { bossBattle.bossHp = Math.max(0, bossBattle.bossHp - boss.damagePerHit); addXP(12, 'Đánh trúng Boss!'); }
      else bossBattle.playerHp = Math.max(0, bossBattle.playerHp - 25);
      bossBattle.hitEffect = true;
      bossBattle.answered = { picked, isOk };
      renderGame2(container);
    });
  });
  const btnNext = document.getElementById('btn-boss-next');
  if (btnNext) btnNext.addEventListener('click', () => { bossBattle.qIdx += 1; bossBattle.answered = null; renderGame2(container); });
}

// ============================================================================
// 7. GAME 3: SURVIVAL JAPANESE
// ============================================================================
let activeScenarioId = SURVIVAL_SCENARIOS[0].id;
let survivalChoiceResult = null;
let survivalFreeResult = null;

function renderGame3(container) {
  const sc = SURVIVAL_SCENARIOS.find((s) => s.id === activeScenarioId) || SURVIVAL_SCENARIOS[0];
  container.innerHTML = `
    <div class="section-header">
      <h2>🗾 GAME 3: SURVIVAL JAPANESE — Nhập Vai Thực Chiến Tại Nhật</h2>
      <p>6 bối cảnh sống còn: Nhà hàng • Tàu điện • Bệnh viện • Phỏng vấn • Bạn bè Nhật • Công ty Nhật</p>
    </div>
    <div class="subtabs">
      ${SURVIVAL_SCENARIOS.map((s) => `<button class="subtab-btn ${s.id === sc.id ? 'active' : ''}" data-surv-id="${s.id}">${state.completedSurvival.includes(s.id) ? '✅ ' : ''}${s.icon} ${s.title}</button>`).join('')}
    </div>
    <div class="card card-highlight">
      <div style="font-size:0.88rem; color:var(--gold); font-weight:700; margin-bottom:8px;">📍 Bối cảnh: ${sc.setting}</div>
      <div class="jp-example" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <div style="font-size:0.82rem; color:var(--primary); font-weight:700;">🗣️ ${sc.npcName}:</div>
          <div style="font-size:1.15rem; font-weight:800; margin:4px 0;">「${sc.npcLine}」</div>
          <details style="font-size:0.84rem; color:var(--text-muted); cursor:pointer;">
            <summary>👁️ Xem gợi ý nghĩa</summary>${sc.npcMeaningHint}
          </details>
        </div>
        <button class="btn-sm btn-outline" onclick="speakJP('${escapeAttr(sc.npcLine)}')">🔊 Nghe</button>
      </div>
      <h4 style="margin-top:16px;">Bước 1: Chọn câu đối đáp tự nhiên nhất:</h4>
      <div class="option-list">
        ${sc.choices
          .map((ch, idx) => {
            let cls = 'option-btn';
            if (survivalChoiceResult !== null) {
              if (ch.isBest) cls += ' correct';
              else if (survivalChoiceResult === idx) cls += ' wrong';
            }
            return `<button class="${cls}" data-surv-choice="${idx}">${['A', 'B', 'C'][idx]}. 「${ch.text}」</button>`;
          })
          .join('')}
      </div>
      ${survivalChoiceResult !== null ? `<div class="explain-box">${sc.choices[survivalChoiceResult].isBest ? '✅ <b>Phản xạ tuyệt vời!</b>' : '⚠️ <b>Cẩn thận lỗi giao tiếp!</b>'}<br/>${sc.choices[survivalChoiceResult].feedback}</div>` : ''}
    </div>
    <div class="card">
      <h4>✍️ Bước 2: Tự Viết Câu Trả Lời Bằng Tiếng Nhật</h4>
      <p style="font-size:0.92rem; margin:8px 0;">${sc.freePrompt}</p>
      <textarea id="surv-free-input" class="input-field" rows="3" style="width:100%; margin-bottom:10px;" placeholder="Gõ câu tiếng Nhật của bạn...">${escapeAttr(survivalFreeResult?.userText || '')}</textarea>
      <div style="display:flex; gap:10px;">
        <button id="btn-surv-check" class="btn btn-accent">🚀 Gửi Sensei Chấm</button>
        <button class="btn btn-ghost" onclick="speakJP(document.getElementById('surv-free-input').value)">🔊 Nghe thử</button>
      </div>
      ${
        survivalFreeResult
          ? `<div class="explain-box"><b>${survivalFreeResult.verdict}</b><br/>${survivalFreeResult.comment}<br/><br/>🌟 <b>Câu mẫu:</b> 「${sc.sampleAnswer}」 <button class="btn-sm btn-outline" onclick="speakJP('${escapeAttr(sc.sampleAnswer)}')">🔊</button></div>`
          : ''
      }
    </div>
  `;

  container.querySelectorAll('[data-surv-id]').forEach((btn) => {
    btn.addEventListener('click', () => { activeScenarioId = btn.dataset.survId; survivalChoiceResult = null; survivalFreeResult = null; renderGame3(container); });
  });
  container.querySelectorAll('[data-surv-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.survChoice);
      survivalChoiceResult = idx;
      if (sc.choices[idx].isBest) addXP(15, 'Phản xạ Survival chuẩn xác!');
      renderGame3(container);
    });
  });
  document.getElementById('btn-surv-check').addEventListener('click', () => {
    const val = document.getElementById('surv-free-input').value.trim();
    if (val.length < 4) return showToast('Hãy viết một câu tiếng Nhật đầy đủ nhé!');
    const matchedKw = sc.keywords.filter((k) => val.includes(k));
    const matchedPolite = sc.politeKeywords.filter((k) => val.includes(k));
    if (matchedKw.length >= 1 && matchedPolite.length >= 1) {
      if (!state.completedSurvival.includes(sc.id)) state.completedSurvival.push(sc.id);
      addXP(25, `Hoàn thành tình huống ${sc.title}!`);
      survivalFreeResult = { userText: val, verdict: '🎉 Tuyệt vời (+25 XP)!', comment: `Dùng chuẩn từ khóa (${matchedKw.join(', ')}) và đuôi câu (${matchedPolite.join(', ')}).` };
    } else if (matchedKw.length >= 1) {
      addXP(12, 'Luyện viết câu tiếng Nhật!');
      survivalFreeResult = { userText: val, verdict: '👍 Khá tốt (+12 XP)!', comment: `Đã có từ khóa (${matchedKw.join(', ')}), hãy thêm đuôi lịch sự ${sc.politeKeywords.slice(0, 2).join(' hoặc ')}.` };
    } else {
      survivalFreeResult = { userText: val, verdict: '💡 Gợi ý từ Sensei:', comment: `Hãy thử kết hợp từ khóa: ${sc.keywords.slice(0, 3).join(', ')}.` };
    }
    renderGame3(container);
  });
}

// ============================================================================
// 8. GAME 4: MEMORY CHALLENGE & SRS
// ============================================================================
let g4Mode = 'match';
let matchState = null;
let errAnswers = {};
let srsDrillRevealed = false;

function initMatchGame() {
  const picks = [...ALL_VOCAB].sort(() => Math.random() - 0.5).slice(0, 6);
  matchState = {
    left: picks.map((v) => ({ id: v.id, text: `${v.kanji} (${v.hiragana})` })).sort(() => Math.random() - 0.5),
    right: picks.map((v) => ({ id: v.id, text: v.meaning })).sort(() => Math.random() - 0.5),
    selLeft: null, selRight: null, matchedIds: []
  };
}

function renderGame4(container) {
  let contentHTML = '';
  if (g4Mode === 'match') {
    if (!matchState) initMatchGame();
    const done = matchState.matchedIds.length === matchState.left.length;
    contentHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3>🔗 Nối Từ Tiếng Nhật Với Nghĩa</h3>
          <button id="btn-new-match" class="btn-sm btn-outline">🔄 Đổi bộ từ mới</button>
        </div>
        ${
          done
            ? `<div class="explain-box" style="text-align:center; padding:18px;">🎉 <b>Xuất sắc! Đã nối đúng toàn bộ 6 cặp!</b></div>`
            : `<div class="match-grid">
                <div style="display:flex; flex-direction:column; gap:10px;">
                  ${matchState.left.map((item) => `<div class="match-card ${matchState.selLeft === item.id ? 'active' : ''} ${matchState.matchedIds.includes(item.id) ? 'matched' : ''}" data-mleft="${item.id}">${item.text}</div>`).join('')}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  ${matchState.right.map((item) => `<div class="match-card ${matchState.selRight === item.id ? 'active' : ''} ${matchState.matchedIds.includes(item.id) ? 'matched' : ''}" data-mright="${item.id}">${item.text}</div>`).join('')}
                </div>
              </div>`
        }
      </div>`;
  } else if (g4Mode === 'error_hunt') {
    contentHTML = `
      <div class="card">
        <h3 style="margin-bottom:10px;">🕵️ Tìm & Sửa Lỗi Sai Trong Câu N4</h3>
        ${ERROR_HUNT_QUESTIONS.map((eq, idx) => {
          const picked = errAnswers[eq.id];
          return `
            <div class="stat-box" style="margin-bottom:12px;">
              <div style="color:var(--danger-text); font-weight:700;">Câu sai ${idx + 1}: 「${eq.wrongSentence}」</div>
              <div style="font-size:0.86rem; color:var(--text-muted); margin-top:3px;">Chỗ sai: <u>${eq.errorPart}</u></div>
              <div class="option-list">
                ${eq.options.map((opt, oIdx) => {
                  let cls = 'option-btn';
                  if (picked !== undefined) {
                    if (oIdx === eq.answer) cls += ' correct';
                    else if (picked === oIdx) cls += ' wrong';
                  }
                  return `<button class="${cls}" ${picked !== undefined ? 'disabled' : ''} data-err-id="${eq.id}" data-err-opt="${oIdx}">${['A', 'B', 'C', 'D'][oIdx]}. ${opt}</button>`;
                }).join('')}
              </div>
              ${picked !== undefined ? `<div class="explain-box">${picked === eq.answer ? '✅ Chuẩn xác!' : '❌ Chưa đúng!'} 💡 ${eq.explain}</div>` : ''}
            </div>`;
        }).join('')}
      </div>`;
  } else {
    const dueList = getDueVocabList();
    const curVocab = dueList[0];
    contentHTML = `
      <div class="card card-highlight">
        <h3>🔁 Ôn Tập Theo Chu Kỳ Spaced Repetition (Ngày 1 → 2 → 4 → 7 → 14 → 30)</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">Ngày học thứ <b>${state.studyDay}</b> • Số từ đến hạn ôn: <b>${dueList.length} từ</b></p>
        ${
          !curVocab
            ? `<div class="explain-box" style="text-align:center; padding:22px;">🎉 <b>Đã hoàn tất toàn bộ từ đến hạn ôn của Ngày ${state.studyDay}!</b></div>`
            : `<div class="stat-box" style="text-align:center; padding:24px;">
                <span class="tag tag-lesson">${curVocab.lesson}</span>
                <div style="margin:12px 0; font-size:0.9rem; color:var(--gold); font-weight:700;">Nhìn nghĩa đoán từ & cách đọc tiếng Nhật:</div>
                <div style="font-size:1.5rem; font-weight:800; margin-bottom:16px;">"${curVocab.meaning}"</div>
                ${
                  !srsDrillRevealed
                    ? `<button id="btn-srs-reveal" class="btn btn-primary">👁️ Lật Đáp Án</button>`
                    : `<div class="jp-example" style="text-align:left; max-width:560px; margin:0 auto 16px auto;">
                        <div class="jp-big">${curVocab.kanji} <button class="btn-sm btn-outline" onclick="speakJP('${escapeAttr(curVocab.hiragana)}')">🔊</button></div>
                        <div style="color:var(--primary); font-weight:700;">${curVocab.hiragana} (${curVocab.romaji})</div>
                        <div style="margin-top:6px;">${curVocab.example}<br/><span style="color:var(--text-muted)">→ ${curVocab.exampleMeaning}</span></div>
                      </div>
                      <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                        <button class="btn btn-danger-ghost" data-srs-grade="forgot">🔴 Đã quên (Ôn lại ngay)</button>
                        <button class="btn btn-ghost" data-srs-grade="unsure">🟡 Nhớ mang máng (+1 ngày)</button>
                        <button class="btn btn-success" data-srs-grade="good">🟢 Nhớ chắc chắn</button>
                      </div>`
                }
              </div>`
        }
      </div>`;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>🧠 GAME 4: MEMORY CHALLENGE & SPACED REPETITION</h2>
      <p>Nối từ tốc độ • Săn lỗi sai ngữ pháp • Truy hồi chủ động từ nghĩa sang tiếng Nhật theo chu kỳ SRS</p>
    </div>
    <div class="subtabs">
      <button class="subtab-btn ${g4Mode === 'match' ? 'active' : ''}" data-g4m="match">🔗 1. Nối Từ Với Nghĩa</button>
      <button class="subtab-btn ${g4Mode === 'error_hunt' ? 'active' : ''}" data-g4m="error_hunt">🕵️ 2. Tìm Lỗi Sai</button>
      <button class="subtab-btn ${g4Mode === 'srs_drill' ? 'active' : ''}" data-g4m="srs_drill">🔁 3. Ôn Từ SRS (${getDueVocabList().length})</button>
    </div>
    ${contentHTML}
  `;

  container.querySelectorAll('[data-g4m]').forEach((btn) => btn.addEventListener('click', () => { g4Mode = btn.dataset.g4m; renderGame4(container); }));
  const btnNewMatch = document.getElementById('btn-new-match');
  if (btnNewMatch) btnNewMatch.addEventListener('click', () => { initMatchGame(); renderGame4(container); });

  function checkPair() {
    if (matchState.selLeft && matchState.selRight) {
      if (matchState.selLeft === matchState.selRight) {
        matchState.matchedIds.push(matchState.selLeft);
        updateVocabSRS(matchState.selLeft, true);
        addXP(6, 'Nối cặp từ chính xác!');
      } else {
        updateVocabSRS(matchState.selLeft, false);
        showToast('❌ Chưa khớp! Thử lại nhé.');
      }
      matchState.selLeft = null; matchState.selRight = null;
      renderGame4(container);
    }
  }
  container.querySelectorAll('[data-mleft]').forEach((el) => el.addEventListener('click', () => { matchState.selLeft = el.dataset.mleft; renderGame4(container); checkPair(); }));
  container.querySelectorAll('[data-mright]').forEach((el) => el.addEventListener('click', () => { matchState.selRight = el.dataset.mright; renderGame4(container); checkPair(); }));
  container.querySelectorAll('[data-err-id]').forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.errId; const opt = Number(btn.dataset.errOpt);
    errAnswers[id] = opt;
    const eq = ERROR_HUNT_QUESTIONS.find((x) => x.id === id);
    const ok = opt === eq.answer;
    recordSkill('grammar', ok);
    if (ok) addXP(12, 'Bắt lỗi ngữ pháp chuẩn xác!');
    renderGame4(container);
  }));
  const btnReveal = document.getElementById('btn-srs-reveal');
  if (btnReveal) btnReveal.addEventListener('click', () => { srsDrillRevealed = true; renderGame4(container); });
  container.querySelectorAll('[data-srs-grade]').forEach((btn) => btn.addEventListener('click', () => {
    const curVocab = getDueVocabList()[0]; if (!curVocab) return;
    const grade = btn.dataset.srsGrade;
    if (grade === 'good') { updateVocabSRS(curVocab.id, true); addXP(8, 'Ôn SRS thành công!'); }
    else if (grade === 'unsure') { state.srs[curVocab.id].status = 'unsure'; state.srs[curVocab.id].nextReviewDay = state.studyDay + 1; state.srs[curVocab.id].seen = true; saveState(); }
    else { updateVocabSRS(curVocab.id, false); showToast('Đã giữ từ ở trạng thái Đã quên để ôn lại!'); }
    srsDrillRevealed = false;
    renderGame4(container);
  }));
}

// ============================================================================
// 9. GAME 5: EXAM SIMULATOR
// ============================================================================
let examAnswers = {};
let examSubmitted = false;

function renderGame5(container) {
  let summaryHTML = '';
  if (examSubmitted) {
    let totalCorrect = 0; let totalQ = 0;
    const secBreakdown = EXAM_SIMULATOR_SET.sections.map((sec) => {
      let c = 0;
      sec.questions.forEach((q) => { totalQ++; if (examAnswers[q.q] === q.answer) { c++; totalCorrect++; } });
      return { name: sec.name, c, t: sec.questions.length, pct: Math.round((c / sec.questions.length) * 100) };
    });
    const overallPct = Math.round((totalCorrect / totalQ) * 100);
    const weakest = [...secBreakdown].sort((a, b) => a.pct - b.pct)[0];
    summaryHTML = `
      <div class="card card-highlight">
        <h3>${overallPct >= EXAM_SIMULATOR_SET.passingPercent ? '🏆 ĐẠT CHUẨN ĐẬU MÔ PHỎNG JLPT N4!' : '📊 KẾT QUẢ BÀI THI MÔ PHỎNG'}</h3>
        <div style="font-size:1.3rem; font-weight:800; margin:8px 0; color:${overallPct >= 70 ? 'var(--success)' : 'var(--gold)'}">Tổng điểm: ${totalCorrect}/${totalQ} (${overallPct}%)</div>
        <div class="grid-2">${secBreakdown.map((sb) => `<div class="stat-box"><div class="label">${sb.name}</div><div class="value" style="font-size:1.15rem;">${sb.c}/${sb.t} (${sb.pct}%)</div></div>`).join('')}</div>
        <div class="explain-box" style="margin-top:12px;">🔍 Phần yếu nhất: <b>${weakest.name} (${weakest.pct}%)</b>.</div>
      </div>`;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>🏆 GAME 5: EXAM SIMULATOR — ${EXAM_SIMULATOR_SET.title}</h2>
      <p>Từ vựng • Kanji • Ngữ pháp • Đọc hiểu • Nghe hiểu hội thoại (Phát âm thanh + mở script sau khi nộp)</p>
    </div>
    ${summaryHTML}
    ${EXAM_SIMULATOR_SET.sections.map((sec) => `
      <div class="card">
        <h3 style="margin-bottom:12px; color:var(--primary);">${sec.name}</h3>
        ${sec.passage ? `<div class="novel-paper" style="font-size:1.05rem; padding:18px; margin-bottom:14px;">${annotateJapaneseHtml(sec.passage, GLOBAL_LOOKUP, false).replace(/\n/g, '<br/>')}</div>` : ''}
        ${
          sec.audioScript
            ? `<div class="jp-example" style="margin-bottom:14px;">
                <p style="font-size:0.9rem; margin-bottom:10px;">🎧 ${sec.listeningPrompt}</p>
                <button class="btn btn-primary" onclick="speakJP('${escapeAttr(sec.audioScript)}')">🔊 Phát Băng Nghe Hội Thoại</button>
                ${examSubmitted ? `<div class="explain-box" style="margin-top:10px;">📜 <b>Script:</b><br/>${sec.audioScript}</div>` : ''}
              </div>`
            : ''
        }
        ${sec.questions.map((q) => {
          const picked = examAnswers[q.q];
          return `
            <div class="stat-box" style="margin-bottom:12px;">
              <div style="font-weight:700;">${q.q}</div>
              <div class="option-list">
                ${q.options.map((opt, oIdx) => {
                  let cls = 'option-btn';
                  if (!examSubmitted && picked === oIdx) cls += ' selected';
                  if (examSubmitted) {
                    if (oIdx === q.answer) cls += ' correct';
                    else if (picked === oIdx) cls += ' wrong';
                  }
                  return `<button class="${cls}" ${examSubmitted ? 'disabled' : ''} data-exam-q="${encodeURIComponent(q.q)}" data-exam-opt="${oIdx}">${['A', 'B', 'C', 'D'][oIdx]}. ${opt}</button>`;
                }).join('')}
              </div>
              ${examSubmitted ? `<div class="explain-box">${picked === q.answer ? '✅ Chính xác!' : `❌ Sai! Đáp án đúng: ${['A', 'B', 'C', 'D'][q.answer]}.`} 💡 ${q.explain}</div>` : ''}
            </div>`;
        }).join('')}
      </div>`).join('')}
    <div class="card">
      ${!examSubmitted ? `<button id="btn-submit-exam" class="btn btn-accent">📩 Nộp Bài & Phân Tích Điểm Yếu</button>` : `<button id="btn-retry-exam" class="btn btn-primary">🔄 Thi Lại</button>`}
    </div>
  `;

  container.querySelectorAll('[data-exam-q]').forEach((btn) => btn.addEventListener('click', () => {
    examAnswers[decodeURIComponent(btn.dataset.examQ)] = Number(btn.dataset.examOpt);
    renderGame5(container);
  }));
  const btnSub = document.getElementById('btn-submit-exam');
  if (btnSub) btnSub.addEventListener('click', () => {
    let c = 0; let t = 0;
    EXAM_SIMULATOR_SET.sections.forEach((sec) => {
      sec.questions.forEach((q) => { t++; const ok = examAnswers[q.q] === q.answer; if (ok) c++; recordSkill(sec.skill === 'vocab_kanji' ? 'vocab' : sec.skill, ok); });
    });
    const pct = Math.round((c / t) * 100);
    state.quizScores.push(pct);
    examSubmitted = true;
    addXP(100 + c * 8, `Hoàn thành Exam Simulator (${pct}%)!`);
    renderGame5(container);
  });
  const btnRet = document.getElementById('btn-retry-exam');
  if (btnRet) btnRet.addEventListener('click', () => { examAnswers = {}; examSubmitted = false; renderGame5(container); });
}

// ============================================================================
// 10. TIỂU THUYẾT DÀI KỲ: 『桜寮の不思議な鍵』 (HOVER TRA NGHĨA + CÁCH ĐỌC)
// ============================================================================
let activeChapterNum = 1;
let showFurigana = true;
let showSummary = false;
let novelQuizAnswers = {};

function renderNovel(container) {
  const ch = NOVEL_CHAPTERS.find((c) => c.number === activeChapterNum) || NOVEL_CHAPTERS[0];

  container.innerHTML = `
    <div class="section-header">
      <h2>📖 Tiểu Thuyết Dài Tập: 『桜寮の不思議な鍵』</h2>
      <p>Di chuột lên bất kỳ từ nào trong truyện để hiện ngay <b>nghĩa tiếng Việt & cách đọc Hiragana</b>. Bấm vào từ để nghe phát âm!</p>
    </div>

    <div class="subtabs">
      ${NOVEL_CHAPTERS.map((c) => {
        const locked = c.number > state.unlockedNovelChapter;
        return `<button class="subtab-btn ${c.number === ch.number ? 'active' : ''}" ${locked ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''} data-chnum="${c.number}">
          ${locked ? '🔒 ' : state.completedChapters.includes(c.number) ? '✅ ' : '🌸 '}Chương ${c.number}
        </button>`;
      }).join('')}
    </div>

    <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <div>
        <h3>${ch.titleJp}</h3>
        <div style="font-size:0.88rem; color:var(--gold); font-weight:700;">${ch.titleVi} • Nhân vật: ${ch.characters}</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="btn-toggle-furi" class="btn-sm btn-outline">${showFurigana ? '🙈 Ẩn Furigana (Luyện Kanji)' : '👁️ Hiện Furigana'}</button>
        <button class="btn-sm btn-primary" onclick="speakJP('${escapeAttr(ch.paragraphs.join(' '))}')">🔊 Nghe Đọc Cả Chương</button>
      </div>
    </div>

    <div class="explain-box" style="margin-bottom:14px;">
      💡 <b>Tính năng mới:</b> Tất cả từ có nét gạch chấm xanh bên dưới đều hỗ trợ <b>di chuột để xem nghĩa tiếng Việt + Hiragana + Romaji</b> và <b>bấm để nghe đọc 🔊</b>!
    </div>

    <div class="novel-paper">
      ${ch.paragraphs.map((p) => `<p>${annotateJapaneseHtml(p, GLOBAL_LOOKUP, showFurigana)}</p>`).join('')}
    </div>

    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <h4>1. Tóm Tắt Tiếng Việt (Chỉ mở sau khi bạn tự đọc & đoán nghĩa!)</h4>
        <button id="btn-toggle-sum" class="btn-sm btn-ghost">${showSummary ? 'Ẩn tóm tắt' : '👁️ Mở xem tóm tắt'}</button>
      </div>
      ${showSummary ? `<div class="explain-box" style="margin-top:10px;">${ch.summaryVi}</div>` : ''}
    </div>

    <div class="grid-2">
      <div class="card">
        <h4 style="margin-bottom:10px;">2. Từ Vựng Mục Tiêu Chương ${ch.number}</h4>
        <ul style="padding-left:18px; font-size:0.9rem;">
          ${ch.vocabList.map((v) => `<li style="margin-bottom:5px;"><b style="color:var(--primary)">${v.word}</b>: ${v.meaning}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <h4 style="margin-bottom:10px;">3. Cấu Trúc Ngữ Pháp N4 Chương ${ch.number}</h4>
        <ul style="padding-left:18px; font-size:0.9rem;">
          ${ch.grammarPoints.map((g) => `<li style="margin-bottom:6px;">${g}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:6px;">🎯 Thử Thách Sau Chương ${ch.number} (Đạt ≥ 8/10 để mở khóa chương tiếp)</h3>
      <h4 style="color:var(--gold); margin:12px 0 10px 0;">Phần A: 5 Câu Hỏi Đọc Hiểu</h4>
      ${ch.readingQuestions.map((rq, idx) => renderNovelQuestion(ch.number, 'R', idx, rq)).join('')}
      <h4 style="color:var(--primary); margin:18px 0 10px 0;">Phần B: 5 Câu Hỏi Từ Vựng & Ngữ Cảnh</h4>
      ${ch.vocabQuestions.map((vq, idx) => renderNovelQuestion(ch.number, 'V', idx, vq)).join('')}
    </div>
  `;

  container.querySelectorAll('[data-chnum]').forEach((btn) => {
    btn.addEventListener('click', () => { activeChapterNum = Number(btn.dataset.chnum); showSummary = false; renderNovel(container); });
  });
  document.getElementById('btn-toggle-furi').addEventListener('click', () => { showFurigana = !showFurigana; renderNovel(container); });
  document.getElementById('btn-toggle-sum').addEventListener('click', () => { showSummary = !showSummary; renderNovel(container); });
  container.querySelectorAll('[data-nq-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.nqKey; const opt = Number(btn.dataset.nqOpt); const ans = Number(btn.dataset.nqAns);
      novelQuizAnswers[key] = opt;
      const ok = opt === ans;
      recordSkill(key.includes('_R_') ? 'reading' : 'vocab', ok);
      if (ok) addXP(8, 'Đúng câu hỏi Tiểu thuyết!');

      const allKeys = [...ch.readingQuestions.map((_, i) => `ch${ch.number}_R_${i}`), ...ch.vocabQuestions.map((_, i) => `ch${ch.number}_V_${i}`)];
      if (allKeys.every((k) => novelQuizAnswers[k] !== undefined)) {
        let correctCount = 0;
        ch.readingQuestions.forEach((q, i) => { if (novelQuizAnswers[`ch${ch.number}_R_${i}`] === q.answer) correctCount++; });
        ch.vocabQuestions.forEach((q, i) => { if (novelQuizAnswers[`ch${ch.number}_V_${i}`] === q.answer) correctCount++; });
        if (correctCount >= 8) {
          if (!state.completedChapters.includes(ch.number)) { state.completedChapters.push(ch.number); addXP(60, `Hoàn thành Chương ${ch.number} (${correctCount}/10)!`); }
          if (state.unlockedNovelChapter <= ch.number && ch.number < NOVEL_CHAPTERS.length) {
            state.unlockedNovelChapter = ch.number + 1;
            saveState();
            showToast(`🔓 Đã mở khóa Chương ${ch.number + 1}!`);
          }
        }
      }
      renderNovel(container);
    });
  });
}

function renderNovelQuestion(chNum, type, idx, qObj) {
  const key = `ch${chNum}_${type}_${idx}`;
  const picked = novelQuizAnswers[key];
  return `
    <div class="stat-box" style="margin-bottom:12px;">
      <div style="font-weight:700;">${qObj.q}</div>
      <div class="option-list">
        ${qObj.options.map((opt, oIdx) => {
          let cls = 'option-btn';
          if (picked !== undefined) {
            if (oIdx === qObj.answer) cls += ' correct';
            else if (picked === oIdx) cls += ' wrong';
          }
          return `<button class="${cls}" ${picked !== undefined ? 'disabled' : ''} data-nq-key="${key}" data-nq-opt="${oIdx}" data-nq-ans="${qObj.answer}">${['A', 'B', 'C', 'D'][oIdx]}. ${opt}</button>`;
        }).join('')}
      </div>
      ${picked !== undefined ? `<div class="explain-box">${picked === qObj.answer ? '✅ Chính xác!' : `❌ Chưa đúng! Đáp án đúng: ${['A', 'B', 'C', 'D'][qObj.answer]}.`} 💡 ${qObj.explain}</div>` : ''}
    </div>`;
}

// === INIT APP ===
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(savedTheme);

  const btnTheme = document.getElementById('btn-theme-toggle');
  if (btnTheme) {
    btnTheme.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(next === 'light' ? '☀️ Đã chuyển sang Theme Trắng!' : '🌙 Đã chuyển sang Theme Tối!');
    });
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btn-advance-day').addEventListener('click', () => {
    state.studyDay += 1;
    saveState();
    showToast(`📅 Đã chuyển sang Ngày học thứ ${state.studyDay}!`);
    switchTab(currentTab);
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ XP, SRS & sổ tay mẫu câu để học lại từ đầu không?')) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('nihongo_n4_rpg_state_v1');
      state = getDefaultState();
      diagAnswers = {}; diagSubmitted = false; g1State = null; bossBattle = null;
      novelQuizAnswers = {}; dailyQuizState = null; kanjiQuizState = null;
      updateHUD();
      switchTab('dashboard');
      showToast('Đã đặt lại dữ liệu về Ngày 1!');
    }
  });

  initHoverTooltip();
  initTimer();
  updateHUD();
  switchTab('dashboard');
});

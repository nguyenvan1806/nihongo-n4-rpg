import { VOCAB_DATA, KANJI_DATA } from './data/vocab_kanji.js';
import { ROADMAP_STAGES, GRAMMAR_MODULES } from './data/grammar_map.js';
import { NOVEL_CHAPTERS } from './data/novel_chapters.js';
import {
  DIAGNOSTIC_TEST_20,
  BOSS_BATTLES,
  SURVIVAL_SCENARIOS,
  ERROR_HUNT_QUESTIONS,
  EXAM_SIMULATOR_SET
} from './data/games_exams.js';

const STORAGE_KEY = 'nihongo_n4_rpg_state_v1';

const LEVELS = [
  { level: 1, title: 'N4 Beginner', minXp: 0, nextXp: 200 },
  { level: 2, title: 'Vocabulary Explorer', minXp: 200, nextXp: 500 },
  { level: 3, title: 'Grammar Fighter', minXp: 500, nextXp: 900 },
  { level: 4, title: 'Reading Master', minXp: 900, nextXp: 1400 },
  { level: 5, title: 'Listening Master', minXp: 1400, nextXp: 2000 },
  { level: 6, title: 'N4 Challenger', minXp: 2000, nextXp: 2800 },
  { level: 7, title: 'NAT-TEST 4Q Ready', minXp: 2800, nextXp: 5000 }
];

const SRS_INTERVALS = [1, 2, 4, 7, 14, 30]; // Chu kỳ Ngày 1 -> 2 -> 4 -> 7 -> 14 -> 30

function getDefaultState() {
  const srs = {};
  VOCAB_DATA.forEach((v, idx) => {
    // Khởi tạo nhóm từ Bài 26-30 ở trạng thái cần kiểm tra lại sau 1 tháng nghỉ
    srs[v.id] = {
      stageIdx: 0,
      status: idx < 10 ? 'review' : 'unsure', // mastered | unsure | forgot | review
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
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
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

// === JAPANESE TTS AUDIO ===
window.speakJP = function (text) {
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt của bạn không hỗ trợ phát giọng đọc TTS.');
    return;
  }
  window.speechSynthesis.cancel();
  // Loại bỏ furigana trong ngoặc （...） để đọc mượt tự nhiên
  const cleanText = text.replace(/（[^）]+）/g, '').replace(/\([^)]+\)/g, '');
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
  const item = state.srs[vocabId];
  if (!item) return;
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
    item.nextReviewDay = state.studyDay; // Phải ôn lại ngay trong ngày / ngày kế!
    item.status = item.wrongCount >= 2 ? 'forgot' : 'review';
  }
  saveState();
}

function getDueVocabList() {
  return VOCAB_DATA.filter((v) => {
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

  switch (tabName) {
    case 'dashboard':
      renderDashboard(container);
      break;
    case 'diagnostic':
      renderDiagnostic(container);
      break;
    case 'knowledge':
      renderKnowledge(container);
      break;
    case 'game1':
      renderGame1(container);
      break;
    case 'game2':
      renderGame2(container);
      break;
    case 'game3':
      renderGame3(container);
      break;
    case 'game4':
      renderGame4(container);
      break;
    case 'game5':
      renderGame5(container);
      break;
    case 'novel':
      renderNovel(container);
      break;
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
    return { strongest: 'Chưa có dữ liệu (Hãy làm Test 20 câu)', weakest: 'Chưa có dữ liệu' };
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
  const unmasteredCount = VOCAB_DATA.length - masteredCount;
  const forgotCount = srsList.filter((s) => s.status === 'forgot').length;
  const avgQuiz = state.quizScores.length
    ? `${Math.round(state.quizScores.reduce((a, b) => a + b, 0) / state.quizScores.length)}%`
    : 'Chưa làm';
  const analysis = getSkillAnalysis();

  const customScheduleHTML = state.diagnosticResult
    ? `<div class="explain-box" style="margin-top:12px;">
        <strong>🎯 Lịch 120 Phút/Ngày Đã Cá Nhân Hóa (Dựa trên Điểm Test Đầu Vào: ${state.diagnosticResult.score}/20):</strong><br/>
        ${state.diagnosticResult.planText}
      </div>`
    : `<div class="explain-box" style="margin-top:12px;">
        💡 <strong>Bước đầu tiên cho Ngày 1:</strong> Bạn đã học tới Bài 30 và nghỉ 1 tháng. Hãy làm <b>Test Đầu Vào (20 câu)</b> để hệ thống đo chính xác tỷ lệ quên N5 vs Bài 26–30 và chốt lịch 120 phút/ngày cho bạn!
      </div>`;

  container.innerHTML = `
    <div class="section-header">
      <h2>⛩️ Trung Tâm Chiến Dịch Chinh Phục JLPT N4 & NAT-TEST 4Q</h2>
      <p>Hồ sơ người học: Minna no Nihongo (Đã qua N5 & Bài 26–30, khôi phục sau 1 tháng nghỉ • Quỹ thời gian: 120 phút/ngày)</p>
    </div>

    <div class="card card-highlight">
      <h3>🚀 Nhiệm Vụ Trọng Tâm Ngày ${state.studyDay}</h3>
      ${customScheduleHTML}
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:15px;">
        <button class="btn btn-accent" onclick="goTab('diagnostic')">🎯 1. Làm Test Chẩn Đoán (20 Câu)</button>
        <button class="btn btn-primary" onclick="goTab('game1')">⚔️ 2. Chơi Game 1: Vocabulary Quest</button>
        <button class="btn btn-success" onclick="goTab('novel')">📖 3. Đọc Tiểu Thuyết Chương ${state.unlockedNovelChapter}</button>
        <button class="btn btn-outline" onclick="goTab('knowledge')">📚 4. Mở Kho Từ Vựng & Ngữ Pháp</button>
      </div>
    </div>

    <!-- BÁO CÁO TIẾN ĐỘ BUỔI HỌC (MỤC VII) -->
    <div class="card">
      <h3 style="margin-bottom:12px;">📊 Báo Cáo Tiến Độ & Hệ Thống Ghi Nhớ SRS (Ngày ${state.studyDay})</h3>
      <div class="grid-4">
        <div class="stat-box">
          <div class="label">Tổng từ đã chạm trán</div>
          <div class="value" style="color:var(--primary)">${learnedCount} / ${VOCAB_DATA.length}</div>
        </div>
        <div class="stat-box">
          <div class="label">🟢 Đã nhớ vững (SRS)</div>
          <div class="value" style="color:var(--success)">${masteredCount}</div>
        </div>
        <div class="stat-box">
          <div class="label">🟡🔴 Chưa nhớ / Đã quên</div>
          <div class="value" style="color:var(--gold)">${unmasteredCount} <span style="font-size:0.85rem;color:#fca5a5;">(Quên: ${forgotCount})</span></div>
        </div>
        <div class="stat-box">
          <div class="label">Ngữ pháp hoàn thành</div>
          <div class="value" style="color:var(--purple)">${state.completedGrammar.length} / ${GRAMMAR_MODULES.length}</div>
        </div>
      </div>

      <div class="grid-3" style="margin-top:12px;">
        <div class="stat-box">
          <div class="label">Điểm Quiz trung bình</div>
          <div class="value" style="font-size:1.2rem;">${avgQuiz}</div>
        </div>
        <div class="stat-box">
          <div class="label">💪 Kỹ năng mạnh nhất</div>
          <div class="value" style="font-size:1.05rem; color:var(--success);">${analysis.strongest}</div>
        </div>
        <div class="stat-box">
          <div class="label">🛠️ Kỹ năng cần ưu tiên bù</div>
          <div class="value" style="font-size:1.05rem; color:#fda4af;">${analysis.weakest}</div>
        </div>
      </div>

      <div style="margin-top:14px; font-size:0.9rem; color:#cbd5e1;">
        📌 <strong>Nhiệm vụ cho ngày tiếp theo:</strong> Ôn tập <b>${getDueVocabList().length} từ vựng</b> đến hạn chu kỳ SRS (1-2-4-7-14-30 ngày), vượt qua ít nhất 1 Boss Ngữ pháp với độ chính xác ≥ 80%, và mở khóa chương tiếp theo của tiểu thuyết <i>『桜寮の不思議な鍵』</i>.
      </div>
    </div>

    <!-- LỊCH HỌC 120 PHÚT CHUẨN -->
    <div class="card">
      <h3 style="margin-bottom:10px;">⏱️ Phân Bổ Chuẩn 120 Phút Mỗi Ngày</h3>
      <div class="grid-3">
        <div class="stat-box"><b>Phút 00–25 (25p):</b> Từ vựng & Kanji (SRS + phân biệt chữ dễ nhầm)</div>
        <div class="stat-box"><b>Phút 25–50 (25p):</b> Ngữ pháp chuyên sâu + 5 câu bài tập kiểm chứng</div>
        <div class="stat-box"><b>Phút 50–75 (25p):</b> Game 1 / Boss Battle / Survival Japanese</div>
        <div class="stat-box"><b>Phút 75–100 (25p):</b> Đọc Tiểu thuyết tiếng Nhật & 10 câu hỏi ngữ cảnh</div>
        <div class="stat-box"><b>Phút 100–120 (20p):</b> Kiểm tra tổng hợp / Memory Challenge sửa lỗi sai</div>
        <div class="stat-box"><b>Nguyên tắc vàng:</b> Không nhồi quá nhiều từ mới/ngày — từ sai sẽ lặp lại liên tục!</div>
      </div>
    </div>

    <!-- BẢN ĐỒ KIẾN THỨC MINNA BÀI 26-50 -->
    <div class="card">
      <h3 style="margin-bottom:12px;">🗺️ Bản Đồ Kiến Thức N4 Toàn Diện (Minna no Nihongo Bài 26–50 + Ôn N5)</h3>
      <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">
        ※ Lưu ý: JLPT và NAT-TEST không công bố danh sách từ vựng chính thức cố định. Hệ thống phân tách rõ kiến thức <b>[Trọng tâm thi]</b> theo chuẩn Minna II & đề thi thực tế với từ <b>[Mở rộng giao tiếp]</b>.
      </p>
      <div class="grid-2">
        ${ROADMAP_STAGES.map(
          (st) => `
          <div class="stat-box" style="border-left: 4px solid ${st.status === 'unlocked' ? 'var(--primary)' : 'var(--purple)'}">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span class="tag tag-lesson">${st.stage} • ${st.lessons}</span>
              <span style="font-size:0.78rem; color:${st.status === 'unlocked' ? '#4ade80' : '#cbd5e1'}">
                ${st.status === 'unlocked' ? '🔓 Đang học' : '🔮 Lộ trình kế tiếp'}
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
// 2. BƯỚC 3 & 4: BÀI KIỂM TRA CHẨN ĐOÁN ĐẦU VÀO (20 CÂU)
// ============================================================================
let diagAnswers = {};
let diagSubmitted = false;

function renderDiagnostic(container) {
  container.innerHTML = `
    <div class="section-header">
      <h2>🎯 Bài Kiểm Tra Chẩn Đoán Trình Độ Hiện Tại (20 Câu)</h2>
      <p>Đo chính xác mức độ nhớ kiến thức N5 + Minna no Nihongo Bài 26–30 sau 1 tháng nghỉ. Đáp án chỉ mở sau khi bạn nộp bài!</p>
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
      const qid = Number(btn.dataset.qid);
      const oidx = Number(btn.dataset.oidx);
      diagAnswers[qid] = oidx;
      renderDiagnostic(container);
    });
  });

  const btnSubmit = document.getElementById('btn-submit-diag');
  if (btnSubmit) {
    btnSubmit.addEventListener('click', () => {
      if (Object.keys(diagAnswers).length < 20) {
        if (!confirm(`Bạn mới chọn ${Object.keys(diagAnswers).length}/20 câu. Những câu bỏ trống sẽ tính là 'Đã quên' để đưa vào SRS. Nộp bài ngay?`)) {
          return;
        }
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
        planText = '⚠️ Phát hiện lỗ hổng chia thể & trợ từ N5 sau 1 tháng nghỉ! Lịch 120p trong 3 ngày đầu: 25p Ôn từ vựng N5+Bài 26-28 | 25p Củng cố chia thể N5 & ～んです/Khả năng | 25p Game 1 & Game 4 sửa lỗi sai | 25p Tiểu thuyết Chương 1 | 20p Mini-Quiz.';
      } else if (g26_30Score <= 5) {
        planText = '🔧 Nền tảng N5 của bạn còn tốt, nhưng Ngữ pháp Bài 26–30 (đặc biệt Tự-Tha động từ & Khả năng) hơi rơi rụng. Lịch 120p trong 4 ngày tới: 25p SRS Từ vựng Bài 26–30 | 25p Ôn sâu Bài 27–30 | 25p Đánh Boss 1 & Boss 2 | 25p Tiểu thuyết Chương 1–2 | 20p Tổng kết, sau đó tiến thẳng sang Bài 31!';
      } else {
        planText = '🌟 Trí nhớ của bạn cực kỳ ấn tượng dù nghỉ 1 tháng! Lịch 120p: Chỉ cần 1 ngày quét nhanh SRS Bài 26–30, từ Ngày 2 tiến ngay vào Chặng 2 (Bài 31: Thể Ý chí よう & Bài 32: ～たほうがいい) + Tiểu thuyết Chương 2–3!';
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
// 3. KHO KIẾN THỨC N4 (TỪ VỰNG - KANJI - NGỮ PHÁP + 5 BÀI TẬP MỖI BÀI)
// ============================================================================
let knowledgeSubTab = 'vocab';
let vocabLessonFilter = 'ALL';
let vocabSearchQuery = '';
let selectedGrammarId = GRAMMAR_MODULES[0].id;
let grammarExAnswers = {};

function renderKnowledge(container) {
  const lessons = ['ALL', ...new Set(VOCAB_DATA.map((v) => v.lesson))];

  let bodyHTML = '';

  if (knowledgeSubTab === 'vocab') {
    const filtered = VOCAB_DATA.filter((v) => {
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
      unsure: '<span class="tag tag-srs-unsure">🟡 Nhớ chưa chắc</span>',
      forgot: '<span class="tag tag-srs-forgot">🔴 Đã quên</span>',
      review: '<span class="tag tag-srs-review">🔁 Cần ôn lại</span>'
    };

    bodyHTML = `
      <div class="filter-bar">
        <input id="vocab-search" class="input-field" placeholder="🔍 Tìm Kanji, Hiragana, Romaji hoặc nghĩa tiếng Việt..." value="${vocabSearchQuery}" />
        <select id="vocab-lesson-filter" class="select-field">
          ${lessons.map((l) => `<option value="${l}" ${vocabLessonFilter === l ? 'selected' : ''}>${l === 'ALL' ? 'Tất cả bài học' : l}</option>`).join('')}
        </select>
      </div>
      <div class="grid-2">
        ${filtered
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
                  <div style="color:var(--primary); font-weight:600; font-size:0.92rem;">${v.hiragana} • <i>${v.romaji}</i></div>
                </div>
                <button class="btn-sm btn-ghost" onclick="speakJP('${v.hiragana}')">🔊 Nghe</button>
              </div>

              <div style="margin:6px 0;">
                <b style="color:var(--gold); font-size:1.05rem;">Nghĩa: ${v.meaning}</b>
                <span style="font-size:0.8rem; color:var(--text-muted);"> (${v.pos})</span>
              </div>

              <div class="jp-example">
                <div style="display:flex; justify-content:space-between; gap:8px;">
                  <b>${v.example}</b>
                  <button class="btn-sm btn-outline" style="padding:2px 8px;" onclick="speakJP('${v.example}')">🔊</button>
                </div>
                <div style="font-size:0.86rem; color:#cbd5e1; margin-top:3px;">→ ${v.exampleMeaning}</div>
              </div>

              <div style="font-size:0.84rem; color:#e2e8f0; margin-bottom:4px;">💡 <b>Ngữ cảnh:</b> ${v.contextNote}</div>
              <div style="font-size:0.82rem; color:var(--text-muted);">🔗 <b>Liên hệ:</b> ${v.relatives}</div>

              <div style="display:flex; gap:6px; margin-top:10px;">
                <button class="btn-xs btn-ghost" data-srs-id="${v.id}" data-srs-val="mastered">🟢 Đã nhớ</button>
                <button class="btn-xs btn-ghost" data-srs-id="${v.id}" data-srs-val="review">🔁 Đánh dấu ôn lại</button>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;
  } else if (knowledgeSubTab === 'kanji') {
    bodyHTML = `
      <div class="grid-2">
        ${KANJI_DATA.map(
          (k) => `
          <div class="card" style="margin-bottom:0;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div style="display:flex; gap:14px; align-items:center;">
                <div class="kanji-huge">${k.kanji}</div>
                <div>
                  <span class="tag tag-lesson">${k.lesson}</span>
                  <div style="font-weight:800; font-size:1.1rem; margin-top:4px;">[${k.hanViet}] — ${k.meaning}</div>
                </div>
              </div>
              <button class="btn-sm btn-ghost" onclick="speakJP('${k.example}')">🔊 Ví dụ</button>
            </div>

            <div style="margin-top:10px; font-size:0.88rem;">
              <div>🔸 <b>Onyomi (Âm Hán):</b> <span style="color:var(--primary)">${k.onyomi}</span></div>
              <div>🔹 <b>Kunyomi (Âm Nhật):</b> <span style="color:#4ade80">${k.kunyomi}</span></div>
              <div style="margin-top:4px;">🧩 <b>Từ ghép thông dụng:</b> ${k.compounds.join(' • ')}</div>
            </div>

            <div class="jp-example">
              <div><b>${k.example}</b></div>
              <div style="font-size:0.85rem; color:#cbd5e1;">→ ${k.exampleMeaning}</div>
            </div>

            <div style="font-size:0.84rem; background:rgba(244,63,94,0.12); border:1px solid rgba(244,63,94,0.3); padding:8px 10px; border-radius:8px; color:#fecdd3;">
              ⚠️ <b>Kanji dễ nhầm lẫn:</b> ${k.confusing}
            </div>
          </div>
        `
        ).join('')}
      </div>
    `;
  } else {
    const mod = GRAMMAR_MODULES.find((g) => g.id === selectedGrammarId) || GRAMMAR_MODULES[0];
    const isCompleted = state.completedGrammar.includes(mod.id);

    bodyHTML = `
      <div class="subtabs">
        ${GRAMMAR_MODULES.map(
          (g) => `
          <button class="subtab-btn ${g.id === mod.id ? 'active' : ''}" data-gmod="${g.id}">
            ${state.completedGrammar.includes(g.id) ? '✅ ' : ''}${g.lesson}
          </button>
        `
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

        <h4 style="margin-top:14px;">🗣️ 3 Ví Dụ Thực Tế (Bấm 🔊 để luyện nghe phát âm):</h4>
        ${mod.examples
          .map(
            (ex) => `
          <div class="jp-example" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <div>
              <div style="font-weight:700;">${ex.jp}</div>
              <div style="font-size:0.86rem; color:#cbd5e1;">→ ${ex.vi}</div>
            </div>
            <button class="btn-sm btn-outline" onclick="speakJP('${ex.jp}')">🔊</button>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="card">
        <h3>✍️ 5 Câu Luyện Tập Kiểm Chứng ${mod.lesson} (Đạt ≥ 4/5 câu đúng để hoàn thành bài)</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:12px;">Quy tắc số 6: Không chuyển bài nếu chưa nắm vững tối thiểu 80% kiến thức cốt lõi!</p>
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
                  ? `<div class="explain-box">
                      ${picked === ex.answer ? '✅ Chính xác!' : `❌ Sai rồi! Đáp án đúng là ${['A', 'B', 'C', 'D'][ex.answer]}.`}<br/>
                      💡 ${ex.explain}
                    </div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
        <button id="btn-reset-gex" class="btn btn-ghost">↺ Làm lại 5 câu bài tập này</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>📚 Kho Kiến Thức N4 Có Hệ Thống</h2>
      <p>Từ vựng 9 chiều • Kanji & bộ chữ dễ nhầm • Ngữ pháp chuyên sâu Bài 26–50 kèm luyện tập tương tác</p>
    </div>

    <div class="subtabs">
      <button class="subtab-btn ${knowledgeSubTab === 'vocab' ? 'active' : ''}" data-ksub="vocab">🔤 1. Từ Vựng (${VOCAB_DATA.length})</button>
      <button class="subtab-btn ${knowledgeSubTab === 'kanji' ? 'active' : ''}" data-ksub="kanji">🈯 2. Kanji & Chữ Dễ Nhầm (${KANJI_DATA.length})</button>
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
      const newInput = document.getElementById('vocab-search');
      newInput.focus();
      newInput.setSelectionRange(vocabSearchQuery.length, vocabSearchQuery.length);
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
      showToast(`Đã cập nhật trạng thái SRS cho từ!`);
      renderKnowledge(container);
    });
  });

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
      if (isOk) addXP(8, 'Trả lời đúng bài tập ngữ pháp!');

      // Check mastery >= 4/5
      const allAnswered = mod.exercises.every((_, i) => grammarExAnswers[`${mod.id}_${i}`] !== undefined);
      if (allAnswered) {
        const correctTotal = mod.exercises.filter((ex, i) => grammarExAnswers[`${mod.id}_${i}`] === ex.answer).length;
        if (correctTotal >= 4 && !state.completedGrammar.includes(mod.id)) {
          state.completedGrammar.push(mod.id);
          addXP(40, `Chinh phục hoàn toàn ${mod.lesson} (${correctTotal}/5)!`);
        } else if (correctTotal < 4) {
          showToast(`Bạn đạt ${correctTotal}/5 (<80%). Hãy xem kỹ giải thích và bấm Làm lại để nắm chắc trước khi qua bài mới!`);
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
// 4. GAME 1: VOCABULARY QUEST (TĂNG ĐỘ KHÓ + TỪ SAI QUAY LẠI Ở VÒNG SAU)
// ============================================================================
let g1State = null;

function buildGame1Queue(stage = 1) {
  // Ưu tiên từ hay sai & đến hạn SRS
  const pool = [...VOCAB_DATA].sort((a, b) => {
    const wa = (state.srs[a.id]?.wrongCount || 0) * 3 + (state.srs[a.id]?.status === 'review' ? 2 : 0);
    const wb = (state.srs[b.id]?.wrongCount || 0) * 3 + (state.srs[b.id]?.status === 'review' ? 2 : 0);
    return wb - wa;
  });

  const selected = pool.slice(0, 6);
  const modes = stage === 1 ? ['meaning', 'reading', 'meaning', 'kanji', 'reading', 'fill'] : ['reading', 'kanji', 'fill', 'type_reading', 'meaning', 'type_reading'];

  return selected.map((v, i) => createG1Question(v, modes[i % modes.length]));
}

function createG1Question(vocab, mode) {
  const distractors = VOCAB_DATA.filter((x) => x.id !== vocab.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  if (mode === 'reading') {
    const opts = [vocab.hiragana, ...distractors.map((d) => d.hiragana)].sort(() => Math.random() - 0.5);
    return {
      vocab,
      mode,
      modeLabel: 'Đoán cách đọc Hiragana',
      prompt: `Từ Kanji 「${vocab.kanji}」 đọc là gì?`,
      options: opts,
      correctText: vocab.hiragana
    };
  }
  if (mode === 'kanji') {
    const opts = [vocab.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5);
    return {
      vocab,
      mode,
      modeLabel: 'Đoán chữ Kanji / Từ chuẩn',
      prompt: `Từ nào mang nghĩa: "${vocab.meaning}" (${vocab.hiragana})?`,
      options: opts,
      correctText: vocab.kanji
    };
  }
  if (mode === 'fill') {
    const blanked = vocab.example.replace(vocab.kanji.replace('します', ''), '（　？　）').replace(vocab.hiragana, '（　？　）');
    const opts = [vocab.kanji, ...distractors.map((d) => d.kanji)].sort(() => Math.random() - 0.5);
    return {
      vocab,
      mode,
      modeLabel: 'Điền từ vào ngữ cảnh',
      prompt: `Chọn từ phù hợp cho câu: "${blanked !== vocab.example ? blanked : '（　？　）: ' + vocab.exampleMeaning}"\n(Nghĩa câu: ${vocab.exampleMeaning})`,
      options: opts,
      correctText: vocab.kanji
    };
  }
  if (mode === 'type_reading') {
    return {
      vocab,
      mode,
      modeLabel: 'Tự gõ cách đọc (Hiragana hoặc Romaji)',
      prompt: `Hãy gõ Hiragana hoặc Romaji của từ 「${vocab.kanji}」 (${vocab.meaning}):`,
      isTyping: true,
      accepted: [vocab.hiragana, vocab.romaji.toLowerCase()]
    };
  }
  // default: meaning
  const opts = [vocab.meaning, ...distractors.map((d) => d.meaning)].sort(() => Math.random() - 0.5);
  return {
    vocab,
    mode: 'meaning',
    modeLabel: 'Đoán nghĩa tiếng Việt',
    prompt: `Từ tiếng Nhật 「${vocab.kanji}」 (${vocab.hiragana}) có nghĩa là gì?`,
    options: opts,
    correctText: vocab.meaning
  };
}

function renderGame1(container) {
  if (!g1State) {
    g1State = {
      stage: 1,
      queue: buildGame1Queue(1),
      idx: 0,
      answered: null,
      score: 0,
      retryCount: 0
    };
  }

  if (g1State.idx >= g1State.queue.length) {
    container.innerHTML = `
      <div class="card card-highlight" style="text-align:center; padding:32px;">
        <h2>🎉 Hoàn Thành Màn ${g1State.stage} — Vocabulary Quest!</h2>
        <p style="margin:10px 0; font-size:1.05rem;">
          Bạn đã vượt qua toàn bộ câu hỏi (bao gồm <b>${g1State.retryCount} lượt truy hồi từ trả lời sai</b>)!
        </p>
        <div style="display:flex; justify-content:center; gap:12px; margin-top:18px;">
          <button id="btn-g1-next-stage" class="btn btn-accent">🔥 Sang Màn ${g1State.stage + 1} (Tăng độ khó + Gõ từ)</button>
          <button id="btn-g1-replay" class="btn btn-outline">↺ Chơi lại Màn 1</button>
        </div>
      </div>
    `;
    document.getElementById('btn-g1-next-stage').addEventListener('click', () => {
      const nextSt = g1State.stage + 1;
      g1State = { stage: nextSt, queue: buildGame1Queue(nextSt), idx: 0, answered: null, score: 0, retryCount: 0 };
      renderGame1(container);
    });
    document.getElementById('btn-g1-replay').addEventListener('click', () => {
      g1State = null;
      renderGame1(container);
    });
    return;
  }

  const cur = g1State.queue[g1State.idx];
  const ans = g1State.answered;

  container.innerHTML = `
    <div class="section-header">
      <h2>⚔️ GAME 1: VOCABULARY QUEST — Màn ${g1State.stage}</h2>
      <p>Đoán nghĩa • Đoán Kanji • Đoán cách đọc • Điền từ. ⚠️ Từ làm sai sẽ bắt buộc xuất hiện lại ở cuối vòng!</p>
    </div>

    <div class="card card-highlight">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="tag tag-core">${cur.isRetry ? '🔁 VÒNG PHỤC THÙ TỪ SAI • ' : ''}${cur.modeLabel}</span>
        <span style="font-size:0.86rem; color:var(--text-muted);">Thử thách ${g1State.idx + 1} / ${g1State.queue.length}</span>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <h3 style="white-space:pre-line; font-size:1.2rem;">${cur.prompt}</h3>
        <button class="btn-sm btn-ghost" onclick="speakJP('${cur.vocab.hiragana}')">🔊 Phát âm</button>
      </div>

      ${
        cur.isTyping
          ? `<div style="display:flex; gap:10px; margin-top:16px;">
              <input id="g1-type-input" class="input-field" placeholder="Nhập Hiragana (vd: さがします) hoặc Romaji (vd: sagashimasu)..." ${ans ? 'disabled' : ''} />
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
                  return `<button class="${cls}" ${ans ? 'disabled' : ''} data-g1-opt="${opt}">${opt}</button>`;
                })
                .join('')}
            </div>`
      }

      ${
        ans
          ? `<div class="explain-box">
              ${
                ans.isCorrect
                  ? `✅ <b>Tuyệt vời! (+10 XP)</b>`
                  : `❌ <b>Chưa đúng!</b> Từ này đã bị đưa vào hàng đợi xuất hiện lại ở cuối màn & gắn thẻ <b>Cần ôn lại</b> trong SRS!`
              }
              <div style="margin-top:6px;">
                📖 <b>${cur.vocab.kanji}</b> (${cur.vocab.hiragana} / <i>${cur.vocab.romaji}</i>) = <b>${cur.vocab.meaning}</b><br/>
                🗣️ Ví dụ: ${cur.vocab.example} (${cur.vocab.exampleMeaning})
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
    if (isCorrect) {
      addXP(10, `Đúng từ ${cur.vocab.kanji}!`);
    } else {
      // Đẩy lại từ sai vào cuối vòng chơi đúng yêu cầu!
      const retryQ = { ...createG1Question(cur.vocab, cur.mode === 'meaning' ? 'kanji' : 'meaning'), isRetry: true };
      g1State.queue.push(retryQ);
      g1State.retryCount += 1;
    }
    g1State.answered = { isCorrect, picked: pickedText };
    renderGame1(container);
  }

  container.querySelectorAll('[data-g1-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = btn.dataset.g1Opt;
      handleG1Result(picked === cur.correctText, picked);
    });
  });

  const btnType = document.getElementById('btn-g1-type-check');
  if (btnType) {
    btnType.addEventListener('click', () => {
      const val = document.getElementById('g1-type-input').value.trim().toLowerCase();
      if (!val) return;
      const ok = cur.accepted.includes(val);
      handleG1Result(ok, val);
    });
  }

  const btnNext = document.getElementById('btn-g1-next');
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      g1State.idx += 1;
      g1State.answered = null;
      renderGame1(container);
    });
  }
}

// ============================================================================
// 5. GAME 2: BOSS BATTLE (HP BOSS, GÂY SÁT THƯƠNG, GIẢI THÍCH LỖI SAI, BOSS CUỐI)
// ============================================================================
let bossBattle = null;

function startBoss(bossId) {
  const boss = BOSS_BATTLES.find((b) => b.id === bossId) || BOSS_BATTLES[0];
  bossBattle = {
    boss,
    bossHp: boss.hp,
    playerHp: 100,
    qIdx: 0,
    answered: null,
    hitEffect: false
  };
}

function renderGame2(container) {
  if (!bossBattle) {
    container.innerHTML = `
      <div class="section-header">
        <h2>👹 GAME 2: BOSS BATTLE — Đấu Trường Ngữ Pháp N4</h2>
        <p>Mỗi câu trả lời đúng tung đòn chí mạng trừ HP Boss. Trả lời sai sẽ bị Boss phản đòn kèm giải thích ngữ pháp cặn kẽ!</p>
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
              <button class="btn ${b.id === 'boss_final' ? 'btn-accent' : 'btn-primary'}" data-start-boss="${b.id}">
                ⚔️ Khiêu Chiến Boss
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-start-boss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startBoss(btn.dataset.startBoss);
        renderGame2(container);
      });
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
        <h2>${won ? `CHIẾN THẮNG! Bạn đã đánh bại ${boss.name}!` : `THẤT BẠI! Bạn đã hết HP trước ${boss.name}`}</h2>
        <p style="margin:10px 0;">${won ? `Nhận thưởng chiến thắng và mở rộng bản lĩnh ngữ pháp N4!` : `Đừng nản chí! Hãy đọc kỹ các lời giải thích lỗi sai và tái đấu để phục thù!`}</p>
        <div style="display:flex; justify-content:center; gap:10px; margin-top:16px;">
          <button id="btn-boss-rematch" class="btn btn-accent">⚔️ Tái đấu Boss này</button>
          <button id="btn-boss-list" class="btn btn-ghost">📋 Quay lại Danh sách Boss</button>
        </div>
      </div>
    `;
    document.getElementById('btn-boss-rematch').addEventListener('click', () => {
      startBoss(boss.id);
      renderGame2(container);
    });
    document.getElementById('btn-boss-list').addEventListener('click', () => {
      bossBattle = null;
      renderGame2(container);
    });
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
          <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
            <b>👹 HP BOSS</b><span>${bossHp} / ${boss.hp}</span>
          </div>
          <div class="hp-track"><div class="hp-fill-boss" style="width:${Math.max(0, (bossHp / boss.hp) * 100)}%"></div></div>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
            <b>🛡️ HP BẠN</b><span>${playerHp} / 100</span>
          </div>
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
              return `<button class="${cls}" ${answered ? 'disabled' : ''} data-boss-opt="${oIdx}">
                ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
              </button>`;
            })
            .join('')}
        </div>

        ${
          answered
            ? `<div class="explain-box">
                ${
                  answered.isOk
                    ? `💥 <b>ĐÒN CHÍ MẠNG!</b> Bạn gây <b>-${boss.damagePerHit} HP</b> lên Boss!`
                    : `🩸 <b>BỊ PHẢN ĐÒN (-25 HP)!</b> Đáp án đúng là <b>${['A', 'B', 'C', 'D'][curQ.answer]}</b>.`
                }<br/>
                💡 <b>Giải thích ngữ pháp:</b> ${curQ.explain}
                <div><button id="btn-boss-next" class="btn btn-primary" style="margin-top:10px;">Tung chiêu tiếp theo ➔</button></div>
              </div>`
            : ''
        }
      </div>
    </div>
  `;
  bossBattle.hitEffect = false;

  document.getElementById('btn-boss-exit').addEventListener('click', () => {
    bossBattle = null;
    renderGame2(container);
  });

  container.querySelectorAll('[data-boss-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.bossOpt);
      const isOk = picked === curQ.answer;
      recordSkill('grammar', isOk);
      if (isOk) {
        bossBattle.bossHp = Math.max(0, bossBattle.bossHp - boss.damagePerHit);
        addXP(12, 'Đánh trúng Boss!');
      } else {
        bossBattle.playerHp = Math.max(0, bossBattle.playerHp - 25);
      }
      bossBattle.hitEffect = true;
      bossBattle.answered = { picked, isOk };
      renderGame2(container);
    });
  });

  const btnNext = document.getElementById('btn-boss-next');
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      bossBattle.qIdx += 1;
      bossBattle.answered = null;
      renderGame2(container);
    });
  }
}

// ============================================================================
// 6. GAME 3: SURVIVAL JAPANESE (6 TÌNH HUỐNG: CHỌN NHÁNH + TỰ VIẾT CÂU TIẾNG NHẬT)
// ============================================================================
let activeScenarioId = SURVIVAL_SCENARIOS[0].id;
let survivalChoiceResult = null;
let survivalFreeResult = null;

function renderGame3(container) {
  const sc = SURVIVAL_SCENARIOS.find((s) => s.id === activeScenarioId) || SURVIVAL_SCENARIOS[0];

  container.innerHTML = `
    <div class="section-header">
      <h2>🗾 GAME 3: SURVIVAL JAPANESE — Nhập Vai Thực Chiến Tại Nhật</h2>
      <p>6 bối cảnh sống còn: Nhà hàng • Tàu điện • Bệnh viện • Phỏng vấn • Bạn bè Nhật • Công ty Nhật. Kết hợp chọn phản xạ & tự viết câu!</p>
    </div>

    <div class="subtabs">
      ${SURVIVAL_SCENARIOS.map(
        (s) => `
        <button class="subtab-btn ${s.id === sc.id ? 'active' : ''}" data-surv-id="${s.id}">
          ${state.completedSurvival.includes(s.id) ? '✅ ' : ''}${s.icon} ${s.title}
        </button>
      `
      ).join('')}
    </div>

    <div class="card card-highlight">
      <div style="font-size:0.88rem; color:var(--gold); margin-bottom:8px;">📍 Bối cảnh: ${sc.setting}</div>
      <div class="jp-example" style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <div style="font-size:0.82rem; color:var(--primary); font-weight:700;">🗣️ ${sc.npcName}:</div>
          <div style="font-size:1.15rem; font-weight:800; margin:4px 0;">「${sc.npcLine}」</div>
          <details style="font-size:0.84rem; color:var(--text-muted); cursor:pointer;">
            <summary>👁️ Xem gợi ý nghĩa câu nói của người Nhật</summary>
            ${sc.npcMeaningHint}
          </details>
        </div>
        <button class="btn-sm btn-outline" onclick="speakJP('${sc.npcLine}')">🔊 Nghe</button>
      </div>

      <h4 style="margin-top:16px;">Bước 1: Chọn câu đối đáp tự nhiên & chuẩn ngữ pháp N4 nhất:</h4>
      <div class="option-list">
        ${sc.choices
          .map((ch, idx) => {
            let cls = 'option-btn';
            if (survivalChoiceResult !== null) {
              if (ch.isBest) cls += ' correct';
              else if (survivalChoiceResult === idx) cls += ' wrong';
            }
            return `<button class="${cls}" data-surv-choice="${idx}">
              ${['A', 'B', 'C'][idx]}. 「${ch.text}」
            </button>`;
          })
          .join('')}
      </div>

      ${
        survivalChoiceResult !== null
          ? `<div class="explain-box">
              ${sc.choices[survivalChoiceResult].isBest ? '✅ <b>Phản xạ tuyệt vời!</b>' : '⚠️ <b>Cẩn thận lỗi giao tiếp!</b>'}<br/>
              ${sc.choices[survivalChoiceResult].feedback}
            </div>`
          : ''
      }
    </div>

    <div class="card">
      <h4>✍️ Bước 2: Tự Viết Câu Trả Lời Bằng Tiếng Nhật Để Tiếp Tục Câu Chuyện</h4>
      <p style="font-size:0.92rem; margin:8px 0;">${sc.freePrompt}</p>
      <textarea id="surv-free-input" class="input-field" rows="3" style="width:100%; margin-bottom:10px;" placeholder="Gõ câu tiếng Nhật của bạn vào đây (có thể dùng Kanji hoặc Hiragana)...">${survivalFreeResult?.userText || ''}</textarea>
      <div style="display:flex; gap:10px;">
        <button id="btn-surv-check" class="btn btn-accent">🚀 Gửi Câu Trả Lời Cho Sensei Chấm</button>
        <button class="btn btn-ghost" onclick="speakJP(document.getElementById('surv-free-input').value)">🔊 Nghe thử câu bạn viết</button>
      </div>

      ${
        survivalFreeResult
          ? `<div class="explain-box">
              <b>${survivalFreeResult.verdict}</b><br/>
              ${survivalFreeResult.comment}<br/><br/>
              🌟 <b>Câu mẫu chuẩn người Nhật:</b> 「${sc.sampleAnswer}」
              <button class="btn-sm btn-outline" style="margin-left:8px;" onclick="speakJP('${sc.sampleAnswer}')">🔊 Nghe câu mẫu</button>
            </div>`
          : ''
      }
    </div>
  `;

  container.querySelectorAll('[data-surv-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScenarioId = btn.dataset.survId;
      survivalChoiceResult = null;
      survivalFreeResult = null;
      renderGame3(container);
    });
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
    if (val.length < 4) {
      showToast('Hãy viết một câu tiếng Nhật đầy đủ nhé!');
      return;
    }
    const matchedKw = sc.keywords.filter((k) => val.includes(k));
    const matchedPolite = sc.politeKeywords.filter((k) => val.includes(k));

    let verdict = '';
    let comment = '';
    if (matchedKw.length >= 1 && matchedPolite.length >= 1) {
      verdict = '🎉 Tuyệt vời! Người Nhật hoàn toàn hiểu rõ và đánh giá cao sự lịch sự của bạn (+25 XP)!';
      comment = `Bạn đã sử dụng tốt từ khóa ngữ cảnh (${matchedKw.join(', ')}) kết hợp mẫu đuôi câu phù hợp (${matchedPolite.join(', ')}).`;
      if (!state.completedSurvival.includes(sc.id)) state.completedSurvival.push(sc.id);
      addXP(25, `Hoàn thành tình huống ${sc.title}!`);
    } else if (matchedKw.length >= 1) {
      verdict = '👍 Khá tốt! Ý chính đã truyền đạt được (+12 XP), nhưng hãy trau chuốt thêm đuôi câu lịch sự!';
      comment = `Bạn đã có từ vựng (${matchedKw.join(', ')}), nhưng trong tình huống này hãy kết câu bằng ${sc.politeKeywords.slice(0, 2).join(' hoặc ')} để tự nhiên hơn nhé.`;
      addXP(12, 'Luyện viết câu tiếng Nhật!');
    } else {
      verdict = '💡 Gợi ý cải thiện từ Sensei:';
      comment = `Câu của bạn chưa khớp rõ từ khóa trọng tâm của tình huống (thử dùng: ${sc.keywords.slice(0, 3).join(', ')}). Hãy đối chiếu với câu mẫu bên dưới và đọc to theo nhé!`;
    }
    survivalFreeResult = { userText: val, verdict, comment };
    renderGame3(container);
  });
}

// ============================================================================
// 7. GAME 4: MEMORY CHALLENGE & ÔN TẬP CHU KỲ SRS
// (Nối từ với nghĩa • Tìm lỗi sai trong câu • Ôn thẻ SRS đến hạn)
// ============================================================================
let g4Mode = 'match'; // match | error_hunt | srs_drill
let matchState = null;
let errAnswers = {};
let srsDrillRevealed = false;

function initMatchGame() {
  const picks = [...VOCAB_DATA].sort(() => Math.random() - 0.5).slice(0, 6);
  const left = picks.map((v) => ({ id: v.id, text: `${v.kanji} (${v.hiragana})` })).sort(() => Math.random() - 0.5);
  const right = picks.map((v) => ({ id: v.id, text: v.meaning })).sort(() => Math.random() - 0.5);
  matchState = { left, right, selLeft: null, selRight: null, matchedIds: [] };
}

function renderGame4(container) {
  let contentHTML = '';

  if (g4Mode === 'match') {
    if (!matchState) initMatchGame();
    const done = matchState.matchedIds.length === matchState.left.length;

    contentHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h3>🔗 Nối Từ Tiếng Nhật Với Nghĩa Tương Ứng</h3>
          <button id="btn-new-match" class="btn-sm btn-outline">🔄 Đổi bộ từ mới</button>
        </div>
        ${
          done
            ? `<div class="explain-box" style="text-align:center; padding:18px;">
                🎉 <b>Xuất sắc! Bạn đã nối đúng toàn bộ 6 cặp từ!</b>
              </div>`
            : `<div class="match-grid">
                <div style="display:flex; flex-direction:column; gap:10px;">
                  ${matchState.left
                    .map(
                      (item) => `
                    <div class="match-card ${matchState.selLeft === item.id ? 'active' : ''} ${matchState.matchedIds.includes(item.id) ? 'matched' : ''}" data-mleft="${item.id}">
                      ${item.text}
                    </div>
                  `
                    )
                    .join('')}
                </div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  ${matchState.right
                    .map(
                      (item) => `
                    <div class="match-card ${matchState.selRight === item.id ? 'active' : ''} ${matchState.matchedIds.includes(item.id) ? 'matched' : ''}" data-mright="${item.id}">
                      ${item.text}
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>`
        }
      </div>
    `;
  } else if (g4Mode === 'error_hunt') {
    contentHTML = `
      <div class="card">
        <h3 style="margin-bottom:10px;">🕵️ Tìm & Sửa Lỗi Sai Kinh Điển Trong Câu N4</h3>
        ${ERROR_HUNT_QUESTIONS.map((eq, idx) => {
          const picked = errAnswers[eq.id];
          return `
            <div class="stat-box" style="margin-bottom:12px;">
              <div style="color:#fda4af; font-weight:700;">Câu sai ${idx + 1}: 「${eq.wrongSentence}」</div>
              <div style="font-size:0.86rem; color:var(--text-muted); margin-top:3px;">Chỗ sai cần sửa: <u>${eq.errorPart}</u> → Chọn cách sửa đúng:</div>
              <div class="option-list">
                ${eq.options
                  .map((opt, oIdx) => {
                    let cls = 'option-btn';
                    if (picked !== undefined) {
                      if (oIdx === eq.answer) cls += ' correct';
                      else if (picked === oIdx) cls += ' wrong';
                    }
                    return `<button class="${cls}" ${picked !== undefined ? 'disabled' : ''} data-err-id="${eq.id}" data-err-opt="${oIdx}">
                      ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
                    </button>`;
                  })
                  .join('')}
              </div>
              ${
                picked !== undefined
                  ? `<div class="explain-box">
                      ${picked === eq.answer ? '✅ Chuẩn xác!' : '❌ Chưa đúng!'} 💡 ${eq.explain}
                    </div>`
                  : ''
              }
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    const dueList = getDueVocabList();
    const curVocab = dueList[0];

    contentHTML = `
      <div class="card card-highlight">
        <h3>🔁 Ôn Tập Theo Chu Kỳ Spaced Repetition (Ngày 1 → 2 → 4 → 7 → 14 → 30)</h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">
          Đang ở <b>Ngày học thứ ${state.studyDay}</b> • Số từ đến hạn ôn hôm nay: <b>${dueList.length} từ</b>
        </p>

        ${
          !curVocab
            ? `<div class="explain-box" style="text-align:center; padding:22px;">
                🎉 <b>Tuyệt vời! Bạn đã xử lý sạch toàn bộ từ vựng đến hạn ôn của Ngày ${state.studyDay}!</b><br/>
                (Bạn có thể bấm nút <b>"📅 Sang Ngày Học Tiếp (+1 Ngày SRS)"</b> ở góc trên bên phải để kiểm tra các từ quay lại vào Ngày 2, 4, 7...)
              </div>`
            : `<div class="stat-box" style="text-align:center; padding:24px;">
                <span class="tag tag-lesson">${curVocab.lesson}</span>
                <div style="margin:12px 0; font-size:0.9rem; color:var(--gold);">Nhìn nghĩa đoán từ & cách đọc tiếng Nhật:</div>
                <div style="font-size:1.5rem; font-weight:800; margin-bottom:16px;">"${curVocab.meaning}"</div>

                ${
                  !srsDrillRevealed
                    ? `<button id="btn-srs-reveal" class="btn btn-primary">👁️ Lật Đáp Án Để Đối Chiếu</button>`
                    : `<div class="jp-example" style="text-align:left; max-width:560px; margin:0 auto 16px auto;">
                        <div class="jp-big">${curVocab.kanji} <button class="btn-sm btn-outline" onclick="speakJP('${curVocab.hiragana}')">🔊</button></div>
                        <div style="color:var(--primary); font-weight:700;">${curVocab.hiragana} (${curVocab.romaji})</div>
                        <div style="margin-top:6px;">${curVocab.example}<br/><span style="color:var(--text-muted)">→ ${curVocab.exampleMeaning}</span></div>
                      </div>
                      <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                        <button class="btn btn-danger-ghost" data-srs-grade="forgot">🔴 Đã quên (Ôn lại ngay)</button>
                        <button class="btn btn-ghost" data-srs-grade="unsure">🟡 Nhớ mang máng (+1 ngày)</button>
                        <button class="btn btn-success" data-srs-grade="good">🟢 Nhớ chắc chắn (Tăng bậc SRS)</button>
                      </div>`
                }
              </div>`
        }
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>🧠 GAME 4: MEMORY CHALLENGE & SPACED REPETITION</h2>
      <p>Nối từ tốc độ • Săn lỗi sai ngữ pháp • Truy hồi chủ động từ nghĩa sang tiếng Nhật theo chu kỳ SRS</p>
    </div>

    <div class="subtabs">
      <button class="subtab-btn ${g4Mode === 'match' ? 'active' : ''}" data-g4m="match">🔗 1. Nối Từ Với Nghĩa</button>
      <button class="subtab-btn ${g4Mode === 'error_hunt' ? 'active' : ''}" data-g4m="error_hunt">🕵️ 2. Tìm Lỗi Sai Trong Câu</button>
      <button class="subtab-btn ${g4Mode === 'srs_drill' ? 'active' : ''}" data-g4m="srs_drill">🔁 3. Ôn Từ Đến Hạn SRS (${getDueVocabList().length})</button>
    </div>

    ${contentHTML}
  `;

  container.querySelectorAll('[data-g4m]').forEach((btn) => {
    btn.addEventListener('click', () => {
      g4Mode = btn.dataset.g4m;
      renderGame4(container);
    });
  });

  const btnNewMatch = document.getElementById('btn-new-match');
  if (btnNewMatch) {
    btnNewMatch.addEventListener('click', () => {
      initMatchGame();
      renderGame4(container);
    });
  }

  function checkMatchPair() {
    if (matchState.selLeft && matchState.selRight) {
      if (matchState.selLeft === matchState.selRight) {
        matchState.matchedIds.push(matchState.selLeft);
        updateVocabSRS(matchState.selLeft, true);
        addXP(6, 'Nối cặp từ chính xác!');
      } else {
        updateVocabSRS(matchState.selLeft, false);
        showToast('❌ Chưa khớp! Hãy thử lại nhé.');
      }
      matchState.selLeft = null;
      matchState.selRight = null;
      renderGame4(container);
    }
  }

  container.querySelectorAll('[data-mleft]').forEach((el) => {
    el.addEventListener('click', () => {
      matchState.selLeft = el.dataset.mleft;
      renderGame4(container);
      checkMatchPair();
    });
  });

  container.querySelectorAll('[data-mright]').forEach((el) => {
    el.addEventListener('click', () => {
      matchState.selRight = el.dataset.mright;
      renderGame4(container);
      checkMatchPair();
    });
  });

  container.querySelectorAll('[data-err-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.errId;
      const opt = Number(btn.dataset.errOpt);
      errAnswers[id] = opt;
      const eq = ERROR_HUNT_QUESTIONS.find((x) => x.id === id);
      const ok = opt === eq.answer;
      recordSkill('grammar', ok);
      if (ok) addXP(12, 'Bắt lỗi ngữ pháp chuẩn xác!');
      renderGame4(container);
    });
  });

  const btnReveal = document.getElementById('btn-srs-reveal');
  if (btnReveal) {
    btnReveal.addEventListener('click', () => {
      srsDrillRevealed = true;
      renderGame4(container);
    });
  }

  container.querySelectorAll('[data-srs-grade]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dueList = getDueVocabList();
      const curVocab = dueList[0];
      if (!curVocab) return;
      const grade = btn.dataset.srsGrade;
      if (grade === 'good') {
        updateVocabSRS(curVocab.id, true);
        addXP(8, 'Ôn tập SRS thành công!');
      } else if (grade === 'unsure') {
        state.srs[curVocab.id].status = 'unsure';
        state.srs[curVocab.id].nextReviewDay = state.studyDay + 1;
        state.srs[curVocab.id].seen = true;
        saveState();
      } else {
        updateVocabSRS(curVocab.id, false);
        showToast('Đã giữ từ ở trạng thái Đã quên để ôn lại!');
      }
      srsDrillRevealed = false;
      renderGame4(container);
    });
  });
}

// ============================================================================
// 8. GAME 5: EXAM SIMULATOR (JLPT N4 / NAT-TEST 4Q + NGHE HIỂU TTS & SCRIPT)
// ============================================================================
let examAnswers = {};
let examSubmitted = false;

function renderGame5(container) {
  let qGlobalIdx = 0;

  let summaryHTML = '';
  if (examSubmitted) {
    let totalCorrect = 0;
    let totalQ = 0;
    const secBreakdown = EXAM_SIMULATOR_SET.sections.map((sec) => {
      let c = 0;
      sec.questions.forEach((q) => {
        totalQ++;
        if (examAnswers[q.q] === q.answer) {
          c++;
          totalCorrect++;
        }
      });
      return { name: sec.name, c, t: sec.questions.length, pct: Math.round((c / sec.questions.length) * 100) };
    });

    const overallPct = Math.round((totalCorrect / totalQ) * 100);
    const passed = overallPct >= EXAM_SIMULATOR_SET.passingPercent;
    const weakestSec = [...secBreakdown].sort((a, b) => a.pct - b.pct)[0];

    summaryHTML = `
      <div class="card card-highlight">
        <h3>${passed ? '🏆 ĐẠT CHUẨN ĐẬU MÔ PHỎNG JLPT N4 / NAT-TEST 4Q!' : '📊 KẾT QUẢ BÀI THI MÔ PHỎNG — CẦN BÙ LỖ HỔNG'}</h3>
        <div style="font-size:1.3rem; font-weight:800; margin:8px 0; color:${passed ? 'var(--success)' : 'var(--gold)'}">
          Tổng điểm: ${totalCorrect} / ${totalQ} câu đúng (${overallPct}%) — Chuẩn đỗ: ${EXAM_SIMULATOR_SET.passingPercent}%
        </div>
        <div class="grid-2" style="margin-top:10px;">
          ${secBreakdown
            .map(
              (sb) => `
            <div class="stat-box">
              <div style="font-size:0.84rem; color:var(--text-muted);">${sb.name}</div>
              <div style="font-weight:800; font-size:1.15rem;">${sb.c}/${sb.t} (${sb.pct}%)</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="explain-box" style="margin-top:12px;">
          🔍 <b>Phân tích điểm yếu từ Sensei:</b> Phần có tỷ lệ thấp nhất của bạn là <b>${weakestSec.name} (${weakestSec.pct}%)</b>. Hãy xem kỹ lời giải từng câu bên dưới và luyện thêm ở Kho Kiến Thức & Boss Battle!
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="section-header">
      <h2>🏆 GAME 5: EXAM SIMULATOR — ${EXAM_SIMULATOR_SET.title}</h2>
      <p>Bao gồm đầy đủ: Từ vựng • Kanji • Ngữ pháp • Đọc hiểu thông báo • Nghe hiểu hội thoại (Phát âm thanh + Mở script sau khi nộp)</p>
    </div>

    ${summaryHTML}

    ${EXAM_SIMULATOR_SET.sections
      .map(
        (sec) => `
      <div class="card">
        <h3 style="margin-bottom:12px; color:var(--primary);">${sec.name}</h3>

        ${
          sec.passage
            ? `<div class="novel-paper" style="font-size:1rem; padding:18px; margin-bottom:14px; white-space:pre-line;">${sec.passage}</div>`
            : ''
        }

        ${
          sec.audioScript
            ? `<div class="jp-example" style="margin-bottom:14px;">
                <p style="font-size:0.9rem; margin-bottom:10px;">🎧 ${sec.listeningPrompt}</p>
                <button class="btn btn-primary" onclick="speakJP('${sec.audioScript}')">🔊 Phát Băng Nghe Hội Thoại Tiếng Nhật</button>
                ${
                  examSubmitted
                    ? `<div class="explain-box" style="margin-top:10px;">
                        📜 <b>Script bài nghe (Mở khóa sau khi nộp bài):</b><br/>${sec.audioScript}
                      </div>`
                    : ''
                }
              </div>`
            : ''
        }

        ${sec.questions
          .map((q) => {
            qGlobalIdx++;
            const picked = examAnswers[q.q];
            return `
            <div class="stat-box" style="margin-bottom:12px;">
              <div style="font-weight:700;">${q.q}</div>
              <div class="option-list">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = 'option-btn';
                    if (!examSubmitted && picked === oIdx) cls += ' selected';
                    if (examSubmitted) {
                      if (oIdx === q.answer) cls += ' correct';
                      else if (picked === oIdx) cls += ' wrong';
                    }
                    return `<button class="${cls}" ${examSubmitted ? 'disabled' : ''} data-exam-q="${encodeURIComponent(q.q)}" data-exam-opt="${oIdx}">
                      ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
                    </button>`;
                  })
                  .join('')}
              </div>
              ${
                examSubmitted
                  ? `<div class="explain-box">
                      ${picked === q.answer ? '✅ Chính xác!' : `❌ Sai! Đáp án đúng là ${['A', 'B', 'C', 'D'][q.answer]}.`} 💡 ${q.explain}
                    </div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>
    `
      )
      .join('')}

    <div class="card">
      ${
        !examSubmitted
          ? `<button id="btn-submit-exam" class="btn btn-accent">📩 Nộp Bài Thi Mô Phỏng & Xem Phân Tích Điểm Yếu</button>`
          : `<button id="btn-retry-exam" class="btn btn-primary">🔄 Thi Lại Đề Này</button>`
      }
    </div>
  `;

  container.querySelectorAll('[data-exam-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qKey = decodeURIComponent(btn.dataset.examQ);
      examAnswers[qKey] = Number(btn.dataset.examOpt);
      renderGame5(container);
    });
  });

  const btnSub = document.getElementById('btn-submit-exam');
  if (btnSub) {
    btnSub.addEventListener('click', () => {
      let c = 0;
      let t = 0;
      EXAM_SIMULATOR_SET.sections.forEach((sec) => {
        sec.questions.forEach((q) => {
          t++;
          const ok = examAnswers[q.q] === q.answer;
          if (ok) c++;
          const sk = sec.skill === 'vocab_kanji' ? 'vocab' : sec.skill;
          recordSkill(sk, ok);
        });
      });
      const pct = Math.round((c / t) * 100);
      state.quizScores.push(pct);
      examSubmitted = true;
      addXP(100 + c * 8, `Hoàn thành Exam Simulator (${pct}%)!`);
      renderGame5(container);
    });
  }

  const btnRet = document.getElementById('btn-retry-exam');
  if (btnRet) {
    btnRet.addEventListener('click', () => {
      examAnswers = {};
      examSubmitted = false;
      renderGame5(container);
    });
  }
}

// ============================================================================
// 9. TIỂU THUYẾT TIẾNG NHẬT DÀI KỲ: 『桜寮の不思議な鍵』
// ============================================================================
let activeChapterNum = 1;
let showFurigana = true;
let showSummary = false;
let novelQuizAnswers = {};

function formatParagraphText(text) {
  if (showFurigana) return text;
  // Ẩn Furigana trong ngoặc （...） để người học tự thử thách đọc Kanji trần!
  return text.replace(/（[^）]+）/g, '');
}

function renderNovel(container) {
  const ch = NOVEL_CHAPTERS.find((c) => c.number === activeChapterNum) || NOVEL_CHAPTERS[0];

  container.innerHTML = `
    <div class="section-header">
      <h2>📖 Tiểu Thuyết Dài Tập: 『桜寮の不思議な鍵』</h2>
      <p>Học đường • Đời sống sinh viên Nhật • Tình bạn • Bí ẩn nhẹ. Đọc và tự đoán nghĩa qua ngữ cảnh trước khi mở tóm tắt!</p>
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
        <div style="font-size:0.88rem; color:var(--gold);">${ch.titleVi} • Nhân vật: ${ch.characters}</div>
      </div>
      <div style="display:flex; gap:8px;">
        <button id="btn-toggle-furi" class="btn-sm btn-outline">${showFurigana ? '🙈 Ẩn Furigana (Luyện Kanji)' : '👁️ Hiện Furigana'}</button>
        <button class="btn-sm btn-primary" onclick="speakJP(\`${ch.paragraphs.join(' ')}\`)">🔊 Nghe Đọc Cả Chương</button>
      </div>
    </div>

    <!-- NỘI DUNG TRUYỆN (KHÔNG DỊCH SẴN TỪNG CÂU ĐỂ TỰ ĐOÁN NGHĨA) -->
    <div class="novel-paper">
      ${ch.paragraphs.map((p) => `<p>${formatParagraphText(p)}</p>`).join('')}
    </div>

    <!-- HỒ SƠ SAU CHƯƠNG: TÓM TẮT (ẨN MẶC ĐỊNH), TỪ VỰNG MỚI, NGỮ PHÁP -->
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h4>1. Tóm Tắt Tiếng Việt (Chỉ bấm mở sau khi bạn đã tự đọc & đoán nghĩa!)</h4>
        <button id="btn-toggle-sum" class="btn-sm btn-ghost">${showSummary ? 'Ẩn tóm tắt' : '👁️ Mở xem tóm tắt tiếng Việt'}</button>
      </div>
      ${showSummary ? `<div class="explain-box" style="margin-top:10px;">${ch.summaryVi}</div>` : ''}
    </div>

    <div class="grid-2">
      <div class="card">
        <h4 style="margin-bottom:10px;">2. Từ Vựng Mục Tiêu Xuất Hiện Trong Chương ${ch.number}</h4>
        <ul style="padding-left:18px; font-size:0.9rem;">
          ${ch.vocabList.map((v) => `<li style="margin-bottom:5px;"><b style="color:var(--primary)">${v.word}</b>: ${v.meaning}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <h4 style="margin-bottom:10px;">3. Cấu Trúc Ngữ Pháp N4 Trong Chương ${ch.number}</h4>
        <ul style="padding-left:18px; font-size:0.9rem;">
          ${ch.grammarPoints.map((g) => `<li style="margin-bottom:6px;">${g}</li>`).join('')}
        </ul>
      </div>
    </div>

    <!-- 5 CÂU ĐỌC HIỂU + 5 CÂU TỪ VỰNG -->
    <div class="card">
      <h3 style="margin-bottom:6px;">🎯 Thử Thách Sau Chương ${ch.number} (5 Câu Đọc Hiểu + 5 Câu Từ Vựng)</h3>
      <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">Đạt ≥ 8/10 câu đúng để mở khóa Chương tiếp theo!</p>

      <h4 style="color:var(--gold); margin-bottom:10px;">Phần A: 5 Câu Hỏi Đọc Hiểu</h4>
      ${ch.readingQuestions
        .map((rq, idx) => renderNovelQuestion(ch.number, 'R', idx, rq))
        .join('')}

      <h4 style="color:var(--primary); margin:18px 0 10px 0;">Phần B: 5 Câu Hỏi Kiểm Tra Từ Vựng & Ngữ Cảnh</h4>
      ${ch.vocabQuestions
        .map((vq, idx) => renderNovelQuestion(ch.number, 'V', idx, vq))
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-chnum]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeChapterNum = Number(btn.dataset.chnum);
      showSummary = false;
      renderNovel(container);
    });
  });

  document.getElementById('btn-toggle-furi').addEventListener('click', () => {
    showFurigana = !showFurigana;
    renderNovel(container);
  });

  document.getElementById('btn-toggle-sum').addEventListener('click', () => {
    showSummary = !showSummary;
    renderNovel(container);
  });

  container.querySelectorAll('[data-nq-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.nqKey;
      const opt = Number(btn.dataset.nqOpt);
      const ans = Number(btn.dataset.nqAns);
      novelQuizAnswers[key] = opt;
      const ok = opt === ans;
      recordSkill(key.includes('_R_') ? 'reading' : 'vocab', ok);
      if (ok) addXP(8, 'Trả lời đúng câu hỏi Tiểu thuyết!');

      // Kiểm tra hoàn thành cả 10 câu của chương
      const allKeys = [
        ...ch.readingQuestions.map((_, i) => `ch${ch.number}_R_${i}`),
        ...ch.vocabQuestions.map((_, i) => `ch${ch.number}_V_${i}`)
      ];
      if (allKeys.every((k) => novelQuizAnswers[k] !== undefined)) {
        let correctCount = 0;
        ch.readingQuestions.forEach((q, i) => {
          if (novelQuizAnswers[`ch${ch.number}_R_${i}`] === q.answer) correctCount++;
        });
        ch.vocabQuestions.forEach((q, i) => {
          if (novelQuizAnswers[`ch${ch.number}_V_${i}`] === q.answer) correctCount++;
        });

        if (correctCount >= 8) {
          if (!state.completedChapters.includes(ch.number)) {
            state.completedChapters.push(ch.number);
            addXP(60, `Hoàn thành xuất sắc Chương ${ch.number} (${correctCount}/10)!`);
          }
          if (state.unlockedNovelChapter <= ch.number && ch.number < NOVEL_CHAPTERS.length) {
            state.unlockedNovelChapter = ch.number + 1;
            saveState();
            showToast(`🔓 Đã mở khóa Chương ${ch.number + 1} của bộ tiểu thuyết!`);
          }
        } else {
          showToast(`Bạn đạt ${correctCount}/10 câu. Cần đạt ≥ 8/10 để mở khóa chương kế tiếp!`);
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
        ${qObj.options
          .map((opt, oIdx) => {
            let cls = 'option-btn';
            if (picked !== undefined) {
              if (oIdx === qObj.answer) cls += ' correct';
              else if (picked === oIdx) cls += ' wrong';
            }
            return `<button class="${cls}" ${picked !== undefined ? 'disabled' : ''} data-nq-key="${key}" data-nq-opt="${oIdx}" data-nq-ans="${qObj.answer}">
              ${['A', 'B', 'C', 'D'][oIdx]}. ${opt}
            </button>`;
          })
          .join('')}
      </div>
      ${
        picked !== undefined
          ? `<div class="explain-box">
              ${picked === qObj.answer ? '✅ Chính xác!' : `❌ Chưa đúng! Đáp án đúng là ${['A', 'B', 'C', 'D'][qObj.answer]}.`} 💡 ${qObj.explain}
            </div>`
          : ''
      }
    </div>
  `;
}

// === INIT APP ===
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btn-advance-day').addEventListener('click', () => {
    state.studyDay += 1;
    saveState();
    showToast(`📅 Đã chuyển sang Ngày học thứ ${state.studyDay}! Hệ thống SRS đã cập nhật các từ đến hạn ôn tập.`);
    switchTab(currentTab);
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ XP & SRS để học lại từ Ngày 1 không?')) {
      localStorage.removeItem(STORAGE_KEY);
      state = getDefaultState();
      diagAnswers = {};
      diagSubmitted = false;
      g1State = null;
      bossBattle = null;
      novelQuizAnswers = {};
      updateHUD();
      switchTab('dashboard');
      showToast('Đã đặt lại dữ liệu về Ngày 1!');
    }
  });

  initTimer();
  updateHUD();
  switchTab('dashboard');
});

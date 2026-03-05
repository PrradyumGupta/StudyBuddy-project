// ============================================
//  StudyBuddy AI — UI Functions
//  js/ui.js
//
//  Handles: mode switching, error display,
//  rendering quiz, flashcards, text output
// ============================================

/* ── Mode Switching ── */
function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

  const m = MODES[mode];
  document.getElementById('modeIcon').textContent    = m.icon;
  document.getElementById('modeTitle').textContent   = m.title;
  document.getElementById('btnIcon').textContent     = m.btnIcon;
  document.getElementById('btnText').textContent     = m.btnText;
  document.getElementById('userInput').placeholder   = m.placeholder;
  document.getElementById('inputLabel').textContent  = m.inputLabel;
  document.getElementById('outputCard').style.display = 'none';
  hideError();
}

/* ── Clear ── */
function clearAll() {
  document.getElementById('userInput').value = '';
  document.getElementById('charCount').textContent = '0 chars';
  document.getElementById('outputCard').style.display = 'none';
  hideError();
}

/* ── Error ── */
function showError(msg) {
  const box = document.getElementById('errorBox');
  box.textContent = '⚠ ' + msg;
  box.style.display = 'block';
}

function hideError() {
  document.getElementById('errorBox').style.display = 'none';
}

/* ── Render Output ── */
function renderOutput(mode, raw, container) {
  if (mode === 'explain' || mode === 'summarize') {
    const clean = raw.replace(/^\s*\[INST\].*?\[\/INST\]/gs, '').trim();
    container.innerHTML = `
      <div class="output-box fade-in" style="position:relative;">
        <button class="copy-btn" onclick="copyText(this)">copy</button>
        ${escHtml(clean)}
      </div>`;
  } else if (mode === 'quiz') {
    renderQuiz(raw, container);
  } else if (mode === 'flashcard') {
    renderFlashcards(raw, container);
  }
}

/* ── Render Quiz ── */
function renderQuiz(raw, container) {
  let items = [];
  try {
    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    if (jsonMatch) items = JSON.parse(jsonMatch[0]);
  } catch(e) {
    const lines = raw.split('\n').filter(l => l.trim());
    for (let i = 0; i < lines.length - 1; i += 2) {
      items.push({ q: lines[i].replace(/^\d+[\.\)]\s*/, ''), a: lines[i+1] });
    }
  }

  if (!items.length) {
    container.innerHTML = `<div class="output-box fade-in">${escHtml(raw)}</div>`;
    return;
  }

  let html = '<div class="quiz-container fade-in">';
  items.forEach((item, i) => {
    html += `
      <div class="quiz-item" onclick="toggleQuiz(this)">
        <div class="quiz-question">
          <span>Q${i+1}: ${escHtml(item.q || item.question || '')}</span>
          <span class="quiz-arrow">▶</span>
        </div>
        <div class="quiz-answer">${escHtml(item.a || item.answer || '')}</div>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

/* ── Render Flashcards ── */
function renderFlashcards(raw, container) {
  let cards = [];
  try {
    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    if (jsonMatch) cards = JSON.parse(jsonMatch[0]);
  } catch(e) {}

  if (!cards.length) {
    container.innerHTML = `<div class="output-box fade-in">${escHtml(raw)}</div>`;
    return;
  }

  let html = '<div class="flashcard-grid fade-in">';
  cards.forEach(card => {
    html += `
      <div class="flashcard" onclick="this.classList.toggle('flipped')">
        <div class="flashcard-inner">
          <div class="fc-front">
            <div><div class="fc-term">${escHtml(card.term || card.front || '')}</div></div>
          </div>
          <div class="fc-back">${escHtml(card.definition || card.back || '')}</div>
        </div>
        <span class="fc-hint">tap to flip</span>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;
}

/* ── Helpers ── */
function toggleQuiz(el) {
  el.classList.toggle('open');
}

function copyText(btn) {
  const box = btn.parentElement;
  const text = box.innerText.replace('copy', '').trim();
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ copied';
    setTimeout(() => btn.textContent = 'copy', 2000);
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>');
}

/* ── Char counter ── */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('userInput').addEventListener('input', function () {
    document.getElementById('charCount').textContent = this.value.length + ' chars';
  });
});

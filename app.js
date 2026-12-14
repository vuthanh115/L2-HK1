(() => {
  const STORAGE_KEY = "l2_hk1_vocab_progress_v1";

  const state = {
    showAnswers: true,
    activeTab: "quiz",
    vocabFilter: "all",
    vocabSearch: "",
    vocabView: "table", // 'table' | 'cards'
    cardIndex: 0,
    filteredVocab: [...APP_DATA.vocabulary],
    progress: loadProgress() // { [id]: 'known' | 'review' }
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors
    }
  }

  function speakWord(text, isChinese) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ đọc phát âm tự động.");
      return;
    }
    window.speechSynthesis.cancel();
    const hasHanzi = /[\u4e00-\u9fff]/.test(text);
    const useZh = isChinese || hasHanzi;
    const cleanText = useZh
      ? text.replace(/\([^)]*\)/g, "").trim()
      : text.replace(/\s*\/\s*/g, ", ");
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = useZh ? "zh-CN" : "en-US";
    utter.rate = useZh ? 0.8 : 0.88;
    window.speechSynthesis.speak(utter);
  }

  function subjectLabel(subj) {
    const map = {
      math: "Math",
      science: "Science",
      social: "Social",
      listening: "Listening",
      speaking: "Speaking",
      grammar: "Grammar",
      english: "English",
      chinese: "Chinese"
    };
    return map[subj] || subj;
  }

  // --- PDF Bar ---
  function renderPdfBar() {
    const bar = document.getElementById("pdfBar");
    const origLinks = APP_DATA.pdfs
      .map(
        (pdf) =>
          `<a class="pdf-link" href="${encodeURI(pdf.file)}" target="_blank" rel="noopener">📎 ${pdf.title}</a>`
      )
      .join("");

    const mockLinks = (APP_DATA.mockPdfs || [])
      .map(
        (pdf) =>
          `<a class="pdf-link pdf-link-mock" href="${encodeURI(pdf.file)}" target="_blank" rel="noopener">📝 ${pdf.title}</a>`
      )
      .join("");

    const origWebButtons = `
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="mathA">🔢 Đề gốc Math (15 bài)</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="scienceA">🔬 Đề gốc Science (7 phần)</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="socialA">🏙️ Đề gốc Social (6 phần)</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="listeningA">🎧 Đề gốc Listening (Audio gốc)</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="grammarA">✏️ Đề gốc Grammar (8 phần)</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="englishA">📖 Đề gốc English (10 phần)</button>
    `;

    const ipadQuickButtons = `
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="mathB">🔢 Làm Math B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="scienceB">🔬 Làm Science B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="socialB">🏙️ Làm Social B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="listeningB">🎧 Làm Listening B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="grammarB">✏️ Làm Grammar B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="englishB">📖 Làm English B trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="speakingB">🗣️ Luyện Speaking English trên iPad</button>
      <button type="button" class="pdf-link pdf-link-ipad" data-open-sheet="chineseB">🐼 Làm Chinese (Speak &amp; Write)</button>
    `;

    bar.innerHTML =
      `<div class="pdf-row"><span class="pdf-label">📄 Đề gốc PDF:</span>${origLinks}</div>` +
      `<div class="pdf-row"><span class="pdf-label">✍️ Làm Đề gốc trên Web/iPad:</span>${origWebButtons}</div>` +
      (mockLinks
        ? `<div class="pdf-row"><span class="pdf-label">✨ Đề thi thử mới (In ra giấy):</span>${mockLinks}</div>`
        : "") +
      `<div class="pdf-row"><span class="pdf-label">📱 Làm Đề thi thử mới trên iPad:</span>${ipadQuickButtons}</div>`;

    bar.querySelectorAll("[data-open-sheet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof window.openIpadPracticeSheet === "function") {
          window.openIpadPracticeSheet(btn.dataset.openSheet);
        }
      });
    });
  }

  // --- Tabs ---
  function initTabs() {
    const tabs = document.querySelectorAll("#mainTabs .tab");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        state.activeTab = target;
        tabs.forEach((t) => {
          const isActive = t.dataset.tab === target;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `panel-${target}`);
        });
      });
    });
  }

  // --- Global Answer Toggle ---
  function initAnswerToggle() {
    const btn = document.getElementById("toggleAnswersBtn");
    const icon = document.getElementById("toggleAnswersIcon");
    const text = document.getElementById("toggleAnswersText");

    function updateButton() {
      btn.setAttribute("aria-pressed", String(state.showAnswers));
      if (state.showAnswers) {
        icon.textContent = "👁️";
        text.textContent = "Đang hiện đáp án (Phụ huynh)";
      } else {
        icon.textContent = "🙈";
        text.textContent = "Đang ẩn đáp án (Bé tự ôn)";
      }
      renderAllAnswerTabs();
    }

    btn.addEventListener("click", () => {
      state.showAnswers = !state.showAnswers;
      updateButton();
    });

    document.getElementById("printBtn").addEventListener("click", () => {
      window.print();
    });
  }

  // --- Render Answer Sections ---
  function renderAnswerSections(containerId, sections) {
    const container = document.getElementById(containerId);
    container.innerHTML = sections
      .map((sec, sIdx) => {
        const itemsHtml = sec.items
          .map((item, iIdx) => {
            const trapBadge = item.trap ? `<span class="trap-tag">⚠️ Câu bẫy</span>` : "";
            const speakQBtn = item.speakQ
              ? `<button type="button" class="speak-mini" data-qa-speak="${escapeHtml(item.speakQ)}" title="Nghe câu hỏi">🔊</button> `
              : "";
            const speakABtn = item.speakA
              ? `<button type="button" class="speak-mini speak-mini-ans" data-qa-speak="${escapeHtml(item.speakA)}" title="Nghe câu trả lời mẫu">🔊 Nghe mẫu</button>`
              : "";
            const maskedClass = state.showAnswers ? "" : "masked";
            const answerDisplay = state.showAnswers ? `✅ ${item.a}` : "👀 Bấm để xem đáp án";
            const explainHtml =
              item.explain && state.showAnswers
                ? `<div class="qa-explain">💡 ${item.explain}</div>`
                : item.explain
                ? `<div class="qa-explain hidden" data-explain>💡 ${item.explain}</div>`
                : "";

            return `
              <div class="qa-item ${item.trap ? "is-trap" : ""}">
                <div class="qa-q">${speakQBtn}${item.q}${trapBadge}</div>
                <div class="qa-ans-row">
                  <button
                    type="button"
                    class="qa-answer-btn ${maskedClass}"
                    data-answer="${escapeHtml(item.a)}"
                    data-revealed="${state.showAnswers ? "1" : "0"}"
                    aria-label="Hiện hoặc ẩn đáp án câu ${sIdx + 1}.${iIdx + 1}"
                  >${answerDisplay}</button>
                  ${speakABtn}
                </div>
                ${explainHtml}
              </div>
            `;
          })
          .join("");

        return `
          <article class="section-card">
            <div class="section-head">
              <h3>${sec.title}</h3>
            </div>
            ${sec.tip ? `<div class="tip-box"><strong>Mẹo cho bé:</strong> ${sec.tip}</div>` : ""}
            <div class="qa-grid">${itemsHtml}</div>
          </article>
        `;
      })
      .join("");

    // Bind individual reveal clicks
    container.querySelectorAll(".qa-answer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isRevealed = btn.dataset.revealed === "1";
        const answer = btn.dataset.answer;
        const explainEl = btn.closest(".qa-item").querySelector("[data-explain]");
        if (isRevealed) {
          btn.dataset.revealed = "0";
          btn.classList.add("masked");
          btn.textContent = "👀 Bấm để xem đáp án";
          if (explainEl) explainEl.classList.add("hidden");
        } else {
          btn.dataset.revealed = "1";
          btn.classList.remove("masked");
          btn.textContent = `✅ ${answer}`;
          if (explainEl) explainEl.classList.remove("hidden");
        }
      });
    });

    // Bind Speaking audio buttons in Q&A sections
    container.querySelectorAll("[data-qa-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakWord(btn.dataset.qaSpeak, false));
    });
  }

  function renderAllAnswerTabs() {
    renderAnswerSections("mathContent", APP_DATA.math);
    renderAnswerSections("scienceContent", APP_DATA.science);
    renderAnswerSections("socialContent", APP_DATA.social);
    renderAnswerSections("listeningContent", APP_DATA.listening);
    renderAnswerSections("grammarContent", APP_DATA.grammar);
    renderAnswerSections("englishContent", APP_DATA.english);
    renderAnswerSections("speakingContent", APP_DATA.speaking);
    renderAnswerSections("chineseContent", APP_DATA.chinese);
  }

  // --- Vocabulary & Flashcards ---
  function getFilteredVocab() {
    const q = state.vocabSearch.trim().toLowerCase();
    return APP_DATA.vocabulary.filter((item) => {
      if (state.vocabFilter === "review") {
        if (state.progress[item.id] !== "review") return false;
      } else if (state.vocabFilter !== "all") {
        if (item.subject !== state.vocabFilter) return false;
      }
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.vi.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }

  function updateProgressUI() {
    const total = APP_DATA.vocabulary.length;
    const knownCount = APP_DATA.vocabulary.filter((v) => state.progress[v.id] === "known").length;
    const reviewCount = APP_DATA.vocabulary.filter((v) => state.progress[v.id] === "review").length;

    document.getElementById("vocabTotalCount").textContent = String(total);
    document.getElementById("reviewCount").textContent = String(reviewCount);
    document.getElementById("masteredText").textContent = `${knownCount} / ${total} từ`;
    const pct = total ? Math.round((knownCount / total) * 100) : 0;
    document.getElementById("masteredBar").style.width = `${pct}%`;
  }

  function setWordStatus(id, status) {
    if (state.progress[id] === status) {
      delete state.progress[id];
    } else {
      state.progress[id] = status;
    }
    saveProgress();
    updateProgressUI();
    refreshVocabViews();
  }

  function renderVocabTable() {
    const tbody = document.getElementById("vocabTableBody");
    const list = state.filteredVocab;

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Không tìm thấy từ vựng phù hợp.</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map((item) => {
        const st = state.progress[item.id];
        return `
          <tr>
            <td><span class="subj-badge subj-${item.subject}">${subjectLabel(item.subject)}</span></td>
            <td>
              <div class="en-cell">
                <button class="speak-mini" type="button" data-speak="${escapeHtml(item.en)}" title="Nghe phát âm">🔊</button>
                <span>${item.en}</span>
              </div>
            </td>
            <td class="vi-cell">${item.vi}</td>
            <td class="note-cell">${item.note}</td>
            <td class="col-actions">
              <div class="status-btns">
                <button type="button" class="icon-toggle ${st === "known" ? "is-known" : ""}" data-status="known" data-id="${item.id}" title="Đánh dấu bé đã thuộc">✅</button>
                <button type="button" class="icon-toggle ${st === "review" ? "is-review" : ""}" data-status="review" data-id="${item.id}" title="Đánh dấu cần ôn thêm">⭐</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakWord(btn.dataset.speak));
    });

    tbody.querySelectorAll("[data-status]").forEach((btn) => {
      btn.addEventListener("click", () => setWordStatus(btn.dataset.id, btn.dataset.status));
    });
  }

  function renderFlashcard() {
    const list = state.filteredVocab;
    const cardEl = document.getElementById("flashcard");
    const counter = document.getElementById("cardCounter");

    cardEl.classList.remove("flipped");

    if (!list.length) {
      counter.textContent = "0 / 0";
      document.getElementById("cardWord").textContent = "Chưa có thẻ nào";
      document.getElementById("cardMeaning").textContent = "Thử chọn bộ lọc khác";
      document.getElementById("cardNote").textContent = "";
      return;
    }

    if (state.cardIndex >= list.length) state.cardIndex = 0;
    if (state.cardIndex < 0) state.cardIndex = list.length - 1;

    const item = list[state.cardIndex];
    counter.textContent = `Thẻ ${state.cardIndex + 1} / ${list.length}`;

    const subjText = subjectLabel(item.subject).toUpperCase();
    const tagFront = document.getElementById("cardSubjectTag");
    const tagBack = document.getElementById("cardSubjectTagBack");
    tagFront.textContent = subjText;
    tagBack.textContent = subjText;
    tagFront.className = `card-subject-tag subj-${item.subject}`;
    tagBack.className = `card-subject-tag subj-${item.subject}`;

    document.getElementById("cardWord").textContent = item.en;
    document.getElementById("cardMeaning").textContent = item.vi;
    document.getElementById("cardNote").textContent = item.note;
  }

  function refreshVocabViews() {
    state.filteredVocab = getFilteredVocab();
    renderVocabTable();
    renderFlashcard();
  }

  function initVocabControls() {
    // Subject filters
    document.querySelectorAll("#vocabSubjectFilters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.vocabFilter = pill.dataset.subject;
        state.cardIndex = 0;
        document.querySelectorAll("#vocabSubjectFilters .pill").forEach((p) =>
          p.classList.toggle("active", p === pill)
        );
        refreshVocabViews();
      });
    });

    // Search
    document.getElementById("vocabSearch").addEventListener("input", (e) => {
      state.vocabSearch = e.target.value;
      state.cardIndex = 0;
      refreshVocabViews();
    });

    // Switch Table / Cards
    const tableBtn = document.getElementById("viewTableBtn");
    const cardBtn = document.getElementById("viewCardBtn");
    const tableView = document.getElementById("vocabTableView");
    const cardView = document.getElementById("vocabCardView");

    tableBtn.addEventListener("click", () => {
      state.vocabView = "table";
      tableBtn.classList.add("active");
      cardBtn.classList.remove("active");
      tableView.classList.remove("hidden");
      cardView.classList.add("hidden");
    });

    cardBtn.addEventListener("click", () => {
      state.vocabView = "cards";
      cardBtn.classList.add("active");
      tableBtn.classList.remove("active");
      cardView.classList.remove("hidden");
      tableView.classList.add("hidden");
      renderFlashcard();
    });

    // Flashcard interactions
    const cardEl = document.getElementById("flashcard");
    cardEl.addEventListener("click", () => cardEl.classList.toggle("flipped"));
    cardEl.addEventListener("keydown", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        cardEl.classList.toggle("flipped");
      }
    });

    document.getElementById("prevCardBtn").addEventListener("click", () => {
      state.cardIndex--;
      renderFlashcard();
    });

    document.getElementById("nextCardBtn").addEventListener("click", () => {
      state.cardIndex++;
      renderFlashcard();
    });

    document.getElementById("speakCardBtn").addEventListener("click", () => {
      const item = state.filteredVocab[state.cardIndex];
      if (item) speakWord(item.speak || item.en, item.subject === "chinese");
    });

    document.getElementById("shuffleCardsBtn").addEventListener("click", () => {
      for (let i = state.filteredVocab.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [state.filteredVocab[i], state.filteredVocab[j]] = [
          state.filteredVocab[j],
          state.filteredVocab[i]
        ];
      }
      state.cardIndex = 0;
      renderFlashcard();
    });

    document.getElementById("markKnownBtn").addEventListener("click", () => {
      const item = state.filteredVocab[state.cardIndex];
      if (!item) return;
      state.progress[item.id] = "known";
      saveProgress();
      updateProgressUI();
      state.cardIndex++;
      refreshVocabViews();
    });

    document.getElementById("markReviewBtn").addEventListener("click", () => {
      const item = state.filteredVocab[state.cardIndex];
      if (!item) return;
      state.progress[item.id] = "review";
      saveProgress();
      updateProgressUI();
      state.cardIndex++;
      refreshVocabViews();
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Đặt lại toàn bộ tiến độ học từ vựng của bé?")) {
        state.progress = {};
        saveProgress();
        updateProgressUI();
        refreshVocabViews();
      }
    });
  }

  // --- Audio Speed Controls ---
  function initAudioControls() {
    const audio = document.getElementById("listeningAudio");
    const buttons = document.querySelectorAll(".speed-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const rate = parseFloat(btn.dataset.rate);
        audio.playbackRate = rate;
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Boot
  renderPdfBar();
  initTabs();
  initAnswerToggle();
  initVocabControls();
  initAudioControls();
  updateProgressUI();
  refreshVocabViews();
  renderAllAnswerTabs();
})();

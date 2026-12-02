// Đề luyện tập đổi số mới (tối ưu thao tác cảm ứng trên iPad)

(() => {
  const practiceState = {
    activeSheet: "math", // 'math' | 'science' | 'social'
    mathData: null,
    scienceData: null,
    socialData: null,
    selections: {}, // { questionKey: selectedValue }
    graded: false
  };

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickUnique(arr, count) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  // ==================== 1. MATH GENERATOR (ĐỔI SỐ MỚI) ====================
  function generateMathSheet() {
    // Part 1: Tách số để trừ (ab - c, b > c)
    const p1 = [];
    const usedTens1 = new Set();
    while (p1.length < 3) {
      const tens = randInt(2, 8) * 10;
      if (usedTens1.has(tens)) continue;
      usedTens1.add(tens);
      const ones = randInt(5, 9);
      const sub = randInt(1, ones - 1);
      const total = tens + ones;
      p1.push({
        id: `m1_${p1.length}`,
        total,
        tens,
        ones,
        sub,
        ans: total - sub
      });
    }

    // Part 2: Trừ có nhớ trong phạm vi 20 (11..18 - 5..9, kết quả < 10)
    const p2Pairs = [];
    const seenP2 = new Set();
    while (p2Pairs.length < 6) {
      const a = randInt(11, 18);
      const minB = a - 9;
      const maxB = Math.min(9, a - 2);
      if (minB > maxB) continue;
      const b = randInt(minB, maxB);
      const key = `${a}-${b}`;
      if (seenP2.has(key)) continue;
      seenP2.add(key);
      p2Pairs.push({ id: `m2_${p2Pairs.length}`, a, b, ans: a - b });
    }

    // Part 3: Trừ số tròn chục (a - b & a0 - b0)
    const p3 = [];
    const seenP3 = new Set();
    while (p3.length < 4) {
      const a = randInt(5, 9);
      const b = randInt(1, a - 1);
      const key = `${a}-${b}`;
      if (seenP3.has(key)) continue;
      seenP3.add(key);
      p3.push({ id: `m3_${p3.length}`, a, b, ans1: a - b, ans2: (a - b) * 10 });
    }

    // Part 4: Cover the rods (trừ số tròn chục bằng thanh chục chạm được trên iPad)
    const p4 = [];
    const seenP4 = new Set();
    while (p4.length < 4) {
      const tens = randInt(4, 9);
      const ones = randInt(1, 8);
      const subTens = randInt(1, tens - 1);
      const num = tens * 10 + ones;
      const sub = subTens * 10;
      const key = `${num}-${sub}`;
      if (seenP4.has(key)) continue;
      seenP4.add(key);
      p4.push({
        id: `m4_${p4.length}`,
        num,
        tens,
        ones,
        sub,
        subTens,
        ans: num - sub
      });
    }

    // Part 5: Đếm nhóm & Phép nhân (groups of)
    const icons = ["🍎", "⭐", "🍓", "⚽", "🌼", "🎈"];
    const p5 = [];
    const seenP5 = new Set();
    while (p5.length < 4) {
      const groups = randInt(2, 5);
      const perGroup = randInt(2, 5);
      const key = `${groups}x${perGroup}`;
      if (seenP5.has(key)) continue;
      seenP5.add(key);
      p5.push({
        id: `m5_${p5.length}`,
        icon: icons[p5.length % icons.length],
        groups,
        perGroup,
        total: groups * perGroup
      });
    }

    // Part 6: Nhân với 0 và 1
    const n6 = pickUnique([2, 3, 4, 5, 6, 7, 8, 9], 6);
    const p6 = [
      { id: "m6_0", text: `${n6[0]} × 1 =`, ans: n6[0] },
      { id: "m6_1", text: `${n6[1]} × 0 =`, ans: 0 },
      { id: "m6_2", text: `[ ? ] × 1 = ${n6[2]}`, ans: n6[2] },
      { id: "m6_3", text: `${n6[3]} × [ ? ] = 0`, ans: 0 },
      { id: "m6_4", text: `0 × ${n6[4]} =`, ans: 0 },
      { id: "m6_5", text: `${n6[5]} × [ ? ] = ${n6[5]}`, ans: 1 }
    ];

    // Part 7: Liên hệ nhân 2 và nhân 4
    const factors7 = pickUnique([2, 3, 4, 5, 6, 7, 8, 9], 4);
    const p7 = factors7.map((f, idx) => ({
      id: `m7_${idx}`,
      f,
      ans2: 2 * f,
      ans4: 4 * f
    }));

    // Part 8: Tìm 2 số tiếp theo trong dãy số (+2, +4, +5)
    const steps = [2, 4, 4, 2];
    const p8 = steps.map((step, idx) => {
      const start = step === 2 ? randInt(3, 25) * 2 : randInt(2, 12) * 4;
      return {
        id: `m8_${idx}`,
        step,
        seq: [start, start + step, start + step * 2],
        ans1: start + step * 3,
        ans2: start + step * 4
      };
    });

    return { p1, p2: p2Pairs, p3, p4, p5, p6, p7, p8 };
  }

  // ==================== 2. SCIENCE NEW SHEET ====================
  const SCIENCE_NEW_POOL = {
    tf: [
      { q: "Washing your hands with soap helps keep germs away.", ans: "True", explain: "Rửa tay bằng xà phòng giúp loại bỏ vi trùng." },
      { q: "Eating only candy and chips is a healthy habit.", ans: "False", explain: "⚠️ Câu bẫy! Chỉ ăn kẹo và khoai tây chiên KHÔNG tốt cho sức khỏe." },
      { q: "Sleeping well at night helps your body stay strong.", ans: "True", explain: "Ngủ đủ giấc là thói quen lành mạnh (healthy habit)." },
      { q: "A rock is a liquid.", ans: "False", explain: "Đá là chất rắn (solid), không phải chất lỏng (liquid)." },
      { q: "Water changes into ice when it freezes.", ans: "True", explain: "Nước đóng băng (freeze) sẽ biến từ lỏng sang rắn (đá)." },
      { q: "Oxygen in the air is a solid.", ans: "False", explain: "⚠️ Câu bẫy! Ô-xy trong không khí là chất khí (gas)." },
      { q: "Your skin can heal a small cut by itself.", ans: "True", explain: "Da của chúng ta có thể tự làm lành vết cắt nhỏ." },
      { q: "Wearing a helmet protects your head when riding a bike.", ans: "True", explain: "Mũ bảo hiểm bảo vệ đầu khi đi xe đạp." },
      { q: "Germs are big animals you can easily see with your eyes.", ans: "False", explain: "Vi trùng siêu nhỏ, mắt thường không nhìn thấy được." },
      { q: "Exercise is good for your heart.", ans: "True", explain: "Tập thể dục rất tốt cho tim." }
    ],
    states: [
      { item: "🪑 Wooden chair (Ghế gỗ)", ans: "solid" },
      { item: "🧃 Orange juice (Nước cam)", ans: "liquid" },
      { item: "🎈 Air inside a balloon (Không khí trong bóng bay)", ans: "gas" },
      { item: "🥛 Milk in a cup (Sữa trong ly)", ans: "liquid" },
      { item: "🧱 Brick (Viên gạch)", ans: "solid" },
      { item: "🍲 Hot steam from soup (Hơi nước từ bát canh nóng)", ans: "gas" },
      { item: "📚 Notebook (Quyển vở)", ans: "solid" },
      { item: "💧 Raindrops (Giọt nước mưa)", ans: "liquid" }
    ],
    mcq: [
      {
        q: "A plastic duck stays on top of the water. It can ___.",
        options: ["float", "sink", "burn"],
        ans: "float",
        explain: "Nổi trên mặt nước = float."
      },
      {
        q: "A heavy stone goes to the bottom of the water. It will ___.",
        options: ["float", "sink", "freeze"],
        ans: "sink",
        explain: "Chìm xuống đáy nước = sink."
      },
      {
        q: "When ice gets warm, it changes from solid to liquid. It will ___.",
        options: ["freeze", "melt", "bend"],
        ans: "melt",
        explain: "Tan chảy từ rắn sang lỏng = melt."
      },
      {
        q: "You can ___ a soft wire. It changes its shape.",
        options: ["bend", "burn", "freeze"],
        ans: "bend",
        explain: "Uốn cong (bend) làm đổi hình dạng (shape)."
      },
      {
        q: "Put a ___ on a cut to keep germs out.",
        options: ["helmet", "bandage", "life jacket"],
        ans: "bandage",
        explain: "Băng cá nhân (bandage) giúp giữ vết cắt sạch."
      },
      {
        q: "Brushing your teeth every day is a good ___.",
        options: ["matter", "rust", "habit"],
        ans: "habit",
        explain: "Việc làm lặp đi lặp lại mỗi ngày gọi là thói quen (habit)."
      }
    ]
  };

  function generateScienceSheet() {
    return {
      tf: pickUnique(SCIENCE_NEW_POOL.tf, 6).map((x, i) => ({ ...x, id: `sc_tf_${i}` })),
      states: pickUnique(SCIENCE_NEW_POOL.states, 6).map((x, i) => ({ ...x, id: `sc_st_${i}` })),
      mcq: pickUnique(SCIENCE_NEW_POOL.mcq, 6).map((x, i) => ({ ...x, id: `sc_mq_${i}` }))
    };
  }

  // ==================== 3. SOCIAL STUDIES NEW SHEET ====================
  const SOCIAL_NEW_POOL = {
    cityCountry: [
      { q: "Many people live in tall apartment buildings close together.", ans: "The City" },
      { q: "Farmers drive tractors and work outdoors.", ans: "The Country" },
      { q: "People take the subway train underground to work.", ans: "The City" },
      { q: "Houses are far apart with big fields and farms.", ans: "The Country" },
      { q: "Office workers work indoors using computers.", ans: "The City" },
      { q: "People raise animals like cows and chickens on farms.", ans: "The Country" }
    ],
    mcq: [
      {
        q: "On a farm, farmers ___ cows and sheep.",
        options: ["raise", "grow", "drive"],
        ans: "raise",
        explain: "Nuôi động vật dùng động từ RAISE."
      },
      {
        q: "Farmers ___ fresh vegetables in their gardens.",
        options: ["raise", "grow", "ride"],
        ans: "grow",
        explain: "Trồng rau/cây dùng động từ GROW."
      },
      {
        q: "People who live right next to your house are your ___.",
        options: ["neighbors", "rules", "tractors"],
        ans: "neighbors",
        explain: "Hàng xóm sống cạnh nhà = neighbors."
      },
      {
        q: "'No running' and 'No littering' at the pool are ___.",
        options: ["inhabitants", "rules", "machines"],
        ans: "rules",
        explain: "Nội quy / quy định = rules."
      },
      {
        q: "Where is cotton transformed into cotton thread?",
        options: ["in a factory", "on a subway", "on a tractor"],
        ans: "in a factory",
        explain: "Bông được biến đổi thành sợi bông trong nhà máy (factory)."
      },
      {
        q: "Which action shows a GOOD neighbor?",
        options: ["bother each other", "shout at each other", "look after public spaces"],
        ans: "look after public spaces",
        explain: "Giữ gìn nơi công cộng là hành vi của hàng xóm tốt."
      }
    ],
    materials: [
      { item: "🪵 Wood logs (Khúc gỗ từ rừng)", ans: "Raw materials" },
      { item: "🧀 Cheese pack (Phô mai đóng hộp)", ans: "Manufactured products" },
      { item: "🍎 Fresh apple (Quả táo hái trên cây)", ans: "Raw materials" },
      { item: "📓 Paper notebook (Quyển vở giấy)", ans: "Manufactured products" },
      { item: "🐑 Sheep wool (Lông cừu tự nhiên)", ans: "Raw materials" },
      { item: "🥫 Canned soup (Súp đóng hộp)", ans: "Manufactured products" }
    ]
  };

  function generateSocialSheet() {
    return {
      cityCountry: pickUnique(SOCIAL_NEW_POOL.cityCountry, 6).map((x, i) => ({ ...x, id: `ss_cc_${i}` })),
      mcq: pickUnique(SOCIAL_NEW_POOL.mcq, 6).map((x, i) => ({ ...x, id: `ss_mq_${i}` })),
      materials: pickUnique(SOCIAL_NEW_POOL.materials, 6).map((x, i) => ({ ...x, id: `ss_mt_${i}` }))
    };
  }

  // ==================== RENDERERS ====================
  function renderPractice() {
    const container = document.getElementById("practiceSheetContainer");
    const resultBanner = document.getElementById("practiceResultBanner");
    if (!practiceState.graded) {
      resultBanner.classList.add("hidden");
    }

    if (practiceState.activeSheet === "math") {
      if (!practiceState.mathData) practiceState.mathData = generateMathSheet();
      renderMathWorksheet(container, practiceState.mathData);
    } else if (practiceState.activeSheet === "science") {
      if (!practiceState.scienceData) practiceState.scienceData = generateScienceSheet();
      renderScienceWorksheet(container, practiceState.scienceData);
    } else {
      if (!practiceState.socialData) practiceState.socialData = generateSocialSheet();
      renderSocialWorksheet(container, practiceState.socialData);
    }
  }

  function numInput(key, expected) {
    return `<input class="ipad-num-input" type="number" inputmode="numeric" pattern="[0-9]*" data-key="${key}" data-expected="${expected}" autocomplete="off" aria-label="Điền số" />`;
  }

  function renderMathWorksheet(container, d) {
    container.innerHTML = `
      <div class="ws-section">
        <h3>1. Tách số để trừ (Complete these)</h3>
        <div class="ws-grid">
          ${d.p1
            .map(
              (item, idx) => `
            <div class="ws-card">
              <div class="ws-eq-main">${String.fromCharCode(97 + idx)}) ${item.total} − ${item.sub} = ${numInput(`${item.id}_a`, item.ans)}</div>
              <div class="ws-eq-sub">${item.tens} + ${numInput(`${item.id}_b`, item.ones)} − ${item.sub} = ${numInput(`${item.id}_c`, item.ans)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>2. Trừ có nhớ trong phạm vi 20 (Answer these)</h3>
        <div class="ws-grid ws-grid-compact">
          ${d.p2
            .map(
              (item, idx) => `
            <div class="ws-card ws-inline">
              <span>${String.fromCharCode(97 + idx)}) ${item.a} − ${item.b} =</span>
              ${numInput(item.id, item.ans)}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>3. Trừ số tròn chục (Write the answers)</h3>
        <div class="ws-grid">
          ${d.p3
            .map(
              (item, idx) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${String.fromCharCode(97 + idx)}) ${item.a} − ${item.b} =</span> ${numInput(`${item.id}_1`, item.ans1)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp;&nbsp; ${item.a * 10} − ${item.b * 10} =</span> ${numInput(`${item.id}_2`, item.ans2)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>4. Chạm vào thanh chục để trừ (Cover the rods) 👆</h3>
        <p class="ws-hint">Mẹo cho bé trên iPad: Chạm ngón tay vào các <strong>thanh xanh</strong> để che bớt số chục bị trừ, rồi đếm phần còn lại!</p>
        <div class="ws-grid">
          ${d.p4
            .map((item, idx) => {
              const rodsHtml = Array.from({ length: item.tens })
                .map((_, r) => `<button type="button" class="rod-bar" title="Chạm để che thanh chục" aria-label="Thanh chục ${r + 1}"></button>`)
                .join("");
              const cubesHtml = Array.from({ length: item.ones })
                .map(() => `<span class="unit-cube"></span>`)
                .join("");
              return `
                <div class="ws-card">
                  <div class="ws-inline" style="margin-bottom:10px;">
                    <strong>${String.fromCharCode(97 + idx)}) ${item.num} − ${item.sub} =</strong>
                    ${numInput(item.id, item.ans)}
                  </div>
                  <div class="rods-visual">
                    <div class="rods-group">${rodsHtml}</div>
                    <div class="cubes-group">${cubesHtml}</div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>5. Đếm nhóm &amp; Viết phép nhân (Groups of &amp; Multiply)</h3>
        <div class="ws-grid">
          ${d.p5
            .map((item, idx) => {
              const groupBoxes = Array.from({ length: item.groups })
                .map(() => `<span class="emoji-group">${item.icon.repeat(item.perGroup)}</span>`)
                .join("");
              return `
                <div class="ws-card">
                  <div class="emoji-groups-wrap">${groupBoxes}</div>
                  <div class="ws-inline" style="margin-top:10px; flex-wrap:wrap;">
                    <span>${String.fromCharCode(97 + idx)})</span>
                    ${numInput(`${item.id}_g`, item.groups)}
                    <span>groups of</span>
                    ${numInput(`${item.id}_p`, item.perGroup)}
                    <span>=</span>
                    ${numInput(`${item.id}_t`, item.total)}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>6. Quy tắc nhân với 0 và 1</h3>
        <div class="ws-grid ws-grid-compact">
          ${d.p6
            .map(
              (item, idx) => `
            <div class="ws-card ws-inline">
              <span>${String.fromCharCode(97 + idx)}) ${item.text}</span>
              ${numInput(item.id, item.ans)}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>7. Liên hệ bảng nhân 2 và nhân 4 (Gấp đôi)</h3>
        <div class="ws-grid">
          ${d.p7
            .map(
              (item, idx) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${String.fromCharCode(97 + idx)}) 2 × ${item.f} =</span> ${numInput(`${item.id}_2`, item.ans2)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp;&nbsp; 4 × ${item.f} =</span> ${numInput(`${item.id}_4`, item.ans4)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>8. Viết 2 số tiếp theo trong dãy (Sequence)</h3>
        <div class="ws-grid">
          ${d.p8
            .map(
              (item, idx) => `
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <strong>${String.fromCharCode(97 + idx)}) ${item.seq.join(" , ")} ,</strong>
              ${numInput(`${item.id}_1`, item.ans1)}
              <span>,</span>
              ${numInput(`${item.id}_2`, item.ans2)}
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    // Bind tappable ten-rods for iPad finger-covering!
    container.querySelectorAll(".rod-bar").forEach((rod) => {
      rod.addEventListener("click", () => rod.classList.toggle("covered"));
    });
  }

  function choicePillsHtml(key, options, expected) {
    const selected = practiceState.selections[key] || "";
    return `
      <div class="touch-choices" data-choice-key="${key}" data-expected="${expected}">
        ${options
          .map(
            (opt) => `
          <button type="button" class="touch-pill ${selected === opt ? "selected" : ""}" data-val="${opt}">
            ${opt}
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderScienceWorksheet(container, d) {
    container.innerHTML = `
      <div class="ws-section">
        <h3>1. Chạm chọn True (Đúng) hoặc False (Sai)</h3>
        <div class="ws-list">
          ${d.tf
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, ["True", "False"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>2. Chạm phân loại trạng thái vật chất: solid / liquid / gas</h3>
        <div class="ws-list">
          ${d.states
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.item}</div>
              ${choicePillsHtml(item.id, ["solid", "liquid", "gas"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>3. Chạm chọn từ đúng điền vào chỗ trống</h3>
        <div class="ws-list">
          ${d.mcq
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, item.options, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
    bindChoicePills(container);
  }

  function renderSocialWorksheet(container, d) {
    container.innerHTML = `
      <div class="ws-section">
        <h3>1. Chạm chọn: The City (Thành phố) hay The Country (Nông thôn)?</h3>
        <div class="ws-list">
          ${d.cityCountry
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, ["The City", "The Country"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>2. Chạm chọn đáp án đúng (Từ vựng &amp; Hàng xóm tốt)</h3>
        <div class="ws-list">
          ${d.mcq
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, item.options, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>3. Chạm phân loại: Raw materials hay Manufactured products?</h3>
        <div class="ws-list">
          ${d.materials
            .map(
              (item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.item}</div>
              ${choicePillsHtml(item.id, ["Raw materials", "Manufactured products"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
    bindChoicePills(container);
  }

  function bindChoicePills(container) {
    container.querySelectorAll(".touch-choices").forEach((group) => {
      const key = group.dataset.choiceKey;
      group.querySelectorAll(".touch-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          practiceState.selections[key] = btn.dataset.val;
          group.querySelectorAll(".touch-pill").forEach((b) => {
            b.classList.toggle("selected", b === btn);
            b.classList.remove("grade-correct", "grade-wrong");
          });
        });
      });
    });
  }

  // ==================== GRADING ====================
  function gradeCurrentSheet() {
    const container = document.getElementById("practiceSheetContainer");
    let total = 0;
    let correct = 0;

    // 1. Grade numeric inputs (Math)
    container.querySelectorAll(".ipad-num-input").forEach((input) => {
      total++;
      const expected = String(input.dataset.expected).trim();
      const val = String(input.value).trim();

      // Remove any prior inline hint
      const nextEl = input.nextElementSibling;
      if (nextEl && nextEl.classList.contains("inline-correction")) {
        nextEl.remove();
      }

      input.classList.remove("input-correct", "input-wrong");
      if (val === expected) {
        correct++;
        input.classList.add("input-correct");
      } else {
        input.classList.add("input-wrong");
        const corr = document.createElement("span");
        corr.className = "inline-correction";
        corr.textContent = `→ ${expected}`;
        input.insertAdjacentElement("afterend", corr);
      }
    });

    // 2. Grade touch choices (Science / Social)
    container.querySelectorAll(".touch-choices").forEach((group) => {
      total++;
      const key = group.dataset.choiceKey;
      const expected = group.dataset.expected;
      const chosen = practiceState.selections[key] || "";
      const card = group.closest(".ws-row-choice");
      const fb = card ? card.querySelector(".ws-feedback-line") : null;
      const explain = card && card.dataset.explain ? ` — ${card.dataset.explain}` : "";

      group.querySelectorAll(".touch-pill").forEach((b) => {
        b.classList.remove("grade-correct", "grade-wrong");
        if (b.dataset.val === expected) {
          b.classList.add("grade-correct");
        } else if (b.dataset.val === chosen && chosen !== expected) {
          b.classList.add("grade-wrong");
        }
      });

      if (chosen === expected) {
        correct++;
        if (fb) {
          fb.className = "ws-feedback-line fb-ok";
          fb.textContent = `✅ Đúng rồi!${explain}`;
        }
      } else {
        if (fb) {
          fb.className = "ws-feedback-line fb-no";
          fb.textContent = `❌ Đáp án đúng: ${expected}${explain}`;
        }
      }
    });

    practiceState.graded = true;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const stars = pct >= 90 ? "⭐⭐⭐" : pct >= 70 ? "⭐⭐" : "⭐";
    const msg =
      pct >= 90
        ? "Xuất sắc quá bé ơi! Làm đề mới điểm siêu cao luôn!"
        : pct >= 70
        ? "Bé làm rất tốt! Xem lại vài ô màu đỏ rồi thử bấm 'Đổi đề mới' nhé!"
        : "Cố lên nha bé! Bấm 'Xóa làm lại' để sửa mấy ô màu đỏ nhé!";

    const banner = document.getElementById("practiceResultBanner");
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div class="pr-stars">${stars}</div>
      <div class="pr-info">
        <strong>Kết quả: ${correct} / ${total} ô đúng (${pct}%)</strong>
        <p>${msg}</p>
      </div>
    `;
    banner.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearCurrentSheet() {
    practiceState.graded = false;
    const container = document.getElementById("practiceSheetContainer");
    container.querySelectorAll(".ipad-num-input").forEach((input) => {
      input.value = "";
      input.classList.remove("input-correct", "input-wrong");
      const nextEl = input.nextElementSibling;
      if (nextEl && nextEl.classList.contains("inline-correction")) nextEl.remove();
    });
    container.querySelectorAll(".rod-bar").forEach((r) => r.classList.remove("covered"));
    container.querySelectorAll(".touch-choices").forEach((group) => {
      delete practiceState.selections[group.dataset.choiceKey];
      group.querySelectorAll(".touch-pill").forEach((b) =>
        b.classList.remove("selected", "grade-correct", "grade-wrong")
      );
    });
    container.querySelectorAll(".ws-feedback-line").forEach((fb) => fb.classList.add("hidden"));
    document.getElementById("practiceResultBanner").classList.add("hidden");
  }

  function regenerateCurrentSheet() {
    practiceState.graded = false;
    practiceState.selections = {};
    if (practiceState.activeSheet === "math") {
      practiceState.mathData = generateMathSheet();
    } else if (practiceState.activeSheet === "science") {
      practiceState.scienceData = generateScienceSheet();
    } else {
      practiceState.socialData = generateSocialSheet();
    }
    renderPractice();
  }

  function initPractice() {
    document.querySelectorAll("#practiceSheetTabs .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceState.activeSheet = btn.dataset.sheet;
        practiceState.graded = false;
        document
          .querySelectorAll("#practiceSheetTabs .pill")
          .forEach((p) => p.classList.toggle("active", p === btn));
        renderPractice();
      });
    });

    document.getElementById("newSheetBtn").addEventListener("click", regenerateCurrentSheet);
    document.getElementById("clearSheetBtn").addEventListener("click", clearCurrentSheet);
    document.getElementById("gradeSheetBtn").addEventListener("click", gradeCurrentSheet);

    renderPractice();
  }

  document.addEventListener("DOMContentLoaded", initPractice);
})();

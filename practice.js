// Đề luyện tập đổi số mới + Bộ Đề thi thử B (bản tương tác trên iPad giống hệt PDF)

(() => {
  const practiceState = {
    activeSheet: "mathA", // 'mathA' | 'scienceA' | 'socialA' | 'listeningA' | 'mathB' | 'scienceB' | 'socialB' | 'listeningB' | 'speakingB' | 'chineseB' | 'math' | 'science' | 'social'
    mathData: null,
    scienceData: null,
    socialData: null,
    selections: {}, // { questionKey: selectedValue }
    ticks: {}, // { tickKey: boolean }
    listenRate: 0.85,
    showVi: false,
    graded: false
  };

  function speakListening(text) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ đọc giọng tiếng Anh tự động.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = practiceState.listenRate;
    window.speechSynthesis.speak(utter);
  }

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

  // ==================== RANDOMIZED MATH GENERATOR ====================
  function generateMathSheet() {
    const p1 = [];
    const usedTens1 = new Set();
    while (p1.length < 3) {
      const tens = randInt(2, 8) * 10;
      if (usedTens1.has(tens)) continue;
      usedTens1.add(tens);
      const ones = randInt(5, 9);
      const sub = randInt(1, ones - 1);
      const total = tens + ones;
      p1.push({ id: `m1_${p1.length}`, total, tens, ones, sub, ans: total - sub });
    }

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
      p4.push({ id: `m4_${p4.length}`, num, tens, ones, sub, subTens, ans: num - sub });
    }

    const icons = ["🍎", "⭐", "🍓", "⚽", "🌼", "🎈"];
    const p5 = [];
    const seenP5 = new Set();
    while (p5.length < 4) {
      const groups = randInt(2, 5);
      const perGroup = randInt(2, 5);
      const key = `${groups}x${perGroup}`;
      if (seenP5.has(key)) continue;
      seenP5.add(key);
      p5.push({ id: `m5_${p5.length}`, icon: icons[p5.length % icons.length], groups, perGroup, total: groups * perGroup });
    }

    const n6 = pickUnique([2, 3, 4, 5, 6, 7, 8, 9], 6);
    const p6 = [
      { id: "m6_0", text: `${n6[0]} × 1 =`, ans: n6[0] },
      { id: "m6_1", text: `${n6[1]} × 0 =`, ans: 0 },
      { id: "m6_2", text: `[ ? ] × 1 = ${n6[2]}`, ans: n6[2] },
      { id: "m6_3", text: `${n6[3]} × [ ? ] = 0`, ans: 0 },
      { id: "m6_4", text: `0 × ${n6[4]} =`, ans: 0 },
      { id: "m6_5", text: `${n6[5]} × [ ? ] = ${n6[5]}`, ans: 1 }
    ];

    const factors7 = pickUnique([2, 3, 4, 5, 6, 7, 8, 9], 4);
    const p7 = factors7.map((f, idx) => ({ id: `m7_${idx}`, f, ans2: 2 * f, ans4: 4 * f }));

    const steps = [2, 4, 4, 2];
    const p8 = steps.map((step, idx) => {
      const start = step === 2 ? randInt(3, 25) * 2 : randInt(2, 12) * 4;
      return { id: `m8_${idx}`, step, seq: [start, start + step, start + step * 2], ans1: start + step * 3, ans2: start + step * 4 };
    });

    return { p1, p2: p2Pairs, p3, p4, p5, p6, p7, p8 };
  }

  // ==================== RANDOMIZED SCIENCE / SOCIAL ====================
  const SCIENCE_NEW_POOL = {
    tf: [
      { q: "Washing your hands with soap helps keep germs away.", ans: "True", explain: "Rửa tay bằng xà phòng giúp loại bỏ vi trùng." },
      { q: "Eating only candy and chips is a healthy habit.", ans: "False", explain: "⚠️ Câu bẫy! Chỉ ăn kẹo và khoai tây chiên KHÔNG tốt cho sức khỏe." },
      { q: "Sleeping well at night helps your body stay strong.", ans: "True", explain: "Ngủ đủ giấc là thói quen lành mạnh (healthy habit)." },
      { q: "A rock is a liquid.", ans: "False", explain: "Đá là chất rắn (solid), không phải chất lỏng (liquid)." },
      { q: "Water changes into ice when it freezes.", ans: "True", explain: "Nước đóng băng (freeze) sẽ biến từ lỏng sang rắn (đá)." },
      { q: "Oxygen in the air is a solid.", ans: "False", explain: "⚠️ Câu bẫy! Ô-xy trong không khí là chất khí (gas)." },
      { q: "Your skin can heal a small cut by itself.", ans: "True", explain: "Da của chúng ta có thể tự làm lành vết cắt nhỏ." },
      { q: "Wearing a helmet protects your head when riding a bike.", ans: "True", explain: "Mũ bảo hiểm bảo vệ đầu khi đi xe đạp." }
    ],
    states: [
      { item: "🪑 Wooden chair (Ghế gỗ)", ans: "solid" },
      { item: "🧃 Orange juice (Nước cam)", ans: "liquid" },
      { item: "🎈 Air inside a balloon (Không khí trong bóng bay)", ans: "gas" },
      { item: "🥛 Milk in a cup (Sữa trong ly)", ans: "liquid" },
      { item: "🧱 Brick (Viên gạch)", ans: "solid" },
      { item: "🍲 Hot steam from soup (Hơi nước từ bát canh nóng)", ans: "gas" }
    ],
    mcq: [
      { q: "A plastic duck stays on top of the water. It can ___.", options: ["float", "sink", "burn"], ans: "float", explain: "Nổi trên mặt nước = float." },
      { q: "A heavy stone goes to the bottom of the water. It will ___.", options: ["float", "sink", "freeze"], ans: "sink", explain: "Chìm xuống đáy nước = sink." },
      { q: "When ice gets warm, it changes from solid to liquid. It will ___.", options: ["freeze", "melt", "bend"], ans: "melt", explain: "Tan chảy từ rắn sang lỏng = melt." },
      { q: "You can ___ a soft wire. It changes its shape.", options: ["bend", "burn", "freeze"], ans: "bend", explain: "Uốn cong (bend) làm đổi hình dạng (shape)." },
      { q: "Put a ___ on a cut to keep germs out.", options: ["helmet", "bandage", "life jacket"], ans: "bandage", explain: "Băng cá nhân (bandage) giúp giữ vết cắt sạch." },
      { q: "Brushing your teeth every day is a good ___.", options: ["matter", "rust", "habit"], ans: "habit", explain: "Việc làm lặp đi lặp lại mỗi ngày gọi là thói quen (habit)." }
    ]
  };

  function generateScienceSheet() {
    return {
      tf: pickUnique(SCIENCE_NEW_POOL.tf, 6).map((x, i) => ({ ...x, id: `sc_tf_${i}` })),
      states: pickUnique(SCIENCE_NEW_POOL.states, 6).map((x, i) => ({ ...x, id: `sc_st_${i}` })),
      mcq: pickUnique(SCIENCE_NEW_POOL.mcq, 6).map((x, i) => ({ ...x, id: `sc_mq_${i}` }))
    };
  }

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
      { q: "On a farm, farmers ___ cows and sheep.", options: ["raise", "grow", "drive"], ans: "raise", explain: "Nuôi động vật dùng động từ RAISE." },
      { q: "Farmers ___ fresh vegetables in their gardens.", options: ["raise", "grow", "ride"], ans: "grow", explain: "Trồng rau/cây dùng động từ GROW." },
      { q: "People who live right next to your house are your ___.", options: ["neighbors", "rules", "tractors"], ans: "neighbors", explain: "Hàng xóm sống cạnh nhà = neighbors." },
      { q: "'No running' and 'No littering' at the pool are ___.", options: ["inhabitants", "rules", "machines"], ans: "rules", explain: "Nội quy / quy định = rules." },
      { q: "Where is cotton transformed into cotton thread?", options: ["in a factory", "on a subway", "on a tractor"], ans: "in a factory", explain: "Bông được biến đổi thành sợi bông trong nhà máy (factory)." },
      { q: "Which action shows a GOOD neighbor?", options: ["bother each other", "shout at each other", "look after public spaces"], ans: "look after public spaces", explain: "Giữ gìn nơi công cộng là hành vi của hàng xóm tốt." }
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

  // ==================== SHARED HELPERS ====================
  function numInput(key, expected) {
    return `<input class="ipad-num-input" type="number" inputmode="numeric" pattern="[0-9]*" data-key="${key}" data-expected="${expected}" autocomplete="off" aria-label="Điền số" />`;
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

  function tickCardHtml(key, icon, label, shouldTick) {
    const checked = Boolean(practiceState.ticks[key]);
    return `
      <button type="button" class="tick-card ${checked ? "is-ticked" : ""}" data-tick-key="${key}" data-should-tick="${shouldTick ? "1" : "0"}">
        <span class="tick-box">${checked ? "✓" : ""}</span>
        <span class="tick-icon">${icon}</span>
        <span class="tick-label">${label}</span>
      </button>
    `;
  }

  function renderRodsBlock(tens, ones) {
    const rodsHtml = Array.from({ length: tens })
      .map((_, r) => `<button type="button" class="rod-bar" title="Chạm để che thanh chục" aria-label="Thanh chục ${r + 1}"></button>`)
      .join("");
    const cubesHtml = Array.from({ length: ones })
      .map(() => `<span class="unit-cube"></span>`)
      .join("");
    return `<div class="rods-visual"><div class="rods-group">${rodsHtml}</div><div class="cubes-group">${cubesHtml}</div></div>`;
  }

  function renderDotGroups(groups, perGroup, icon) {
    return `<div class="emoji-groups-wrap">${Array.from({ length: groups })
      .map(() => `<span class="emoji-group">${icon.repeat(perGroup)}</span>`)
      .join("")}</div>`;
  }

  // ==================== ORIGINAL PAPER A: MATH (15 BÀI GIỐNG HỆT ĐỀ GỐC PDF) ====================
  function renderMathPaperA(container) {
    const p1 = [
      { l: "a", total: 49, tens: 40, ones: 9, sub: 3, ans: 46 },
      { l: "b", total: 27, tens: 20, ones: 7, sub: 5, ans: 22 },
      { l: "c", total: 66, tens: 60, ones: 6, sub: 2, ans: 64 }
    ];
    const p2 = [
      ["a", 17, 9, 8], ["b", 14, 7, 7], ["c", 13, 6, 7],
      ["d", 15, 8, 7], ["e", 16, 8, 8], ["f", 13, 7, 6]
    ];
    const p3 = [
      ["a", 6, 3, 3], ["b", 9, 4, 5], ["c", 8, 2, 6],
      ["d", 5, 1, 4], ["e", 7, 3, 4], ["f", 6, 4, 2]
    ];
    const p4 = [
      ["a", 47, 5, 42], ["b", 56, 2, 54], ["c", 39, 6, 33],
      ["d", 48, 5, 43], ["e", 26, 1, 25], ["f", 88, 3, 85]
    ];
    const p5 = [
      ["a", 6, 7, 40, 27], ["b", 4, 2, 10, 32],
      ["c", 4, 5, 20, 25], ["d", 8, 6, 50, 36]
    ];
    const p6 = [
      ["a", 57, 30, 27], ["b", 95, 60, 35], ["c", 68, 40, 28],
      ["d", 75, 43, 32], ["e", 67, 34, 33], ["f", 88, 44, 44]
    ];
    const p7 = [
      ["a", 3, 5, 15, "🔵"], ["b", 4, 4, 16, "🟢"],
      ["c", 4, 3, 12, "🔴"], ["d", 2, 10, 20, "🟡"]
    ];
    const p8 = [
      ["a", 3, 5, 15, "🎳"], ["b", 3, 4, 12, "🍃"],
      ["c", 4, 2, 8, "🚩"], ["d", 2, 3, 6, "🍀"]
    ];
    const p9 = [
      ["a", "5 + 5 + 5", "5 multiplied by 3", 15, 3, 5, "🟠"],
      ["b", "3 + 3 + 3 + 3 + 3 + 3 + 3", "3 multiplied by 7", 21, 7, 3, "🟢"],
      ["c", "4 + 4 + 4 + 4", "4 multiplied by 4", 16, 4, 4, "🔴"],
      ["d", "10 + 10 + 10", "10 multiplied by 3", 30, 3, 10, "🔵"]
    ];
    const p10 = [
      ["a", "6 + 6 + 6 + 6 + 6", "6 × 5", 30],
      ["b", "4 + 4 + 4 + 4 + 4 + 4 + 4", "4 × 7", 28],
      ["c", "7 + 7 + 7", "7 × 3", 21],
      ["d", "2 + 2 + 2 + 2 + 2", "2 × 5", 10],
      ["e", "5 + 5 + 5 + 5 + 5 + 5", "5 × 6", 30],
      ["f", "4 + 4", "4 × 2", 8]
    ];
    const p11 = [
      ["a", 5, 2, 10, "🧅"], ["b", 4, 5, 20, "🌽"],
      ["c", 3, 3, 9, "🥬"], ["d", 6, 4, 24, "🍓"]
    ];
    const p12 = [
      ["a", "4 × 1 =", 4], ["b", "5 × 0 =", 0], ["c", "[ ? ] × 1 = 8", 8], ["d", "7 × [ ? ] = 0", 0],
      ["e", "6 × 0 =", 0], ["f", "3 × [ ? ] = 3", 1], ["g", "0 × 9 =", 0], ["h", "[ ? ] × 1 = 5", 5]
    ];
    const p13 = [
      ["a", 16, 9, 7], ["b", 13, 8, 5], ["c", 11, 6, 5], ["d", 12, 4, 8]
    ];
    const p14 = [
      ["a", 5, 10, 20], ["b", 7, 14, 28], ["c", 4, 8, 16], ["d", 1, 2, 4]
    ];
    const p15 = [
      ["a", "4 , 6 , 8", 10, 12], ["b", "12 , 16 , 20", 24, 28],
      ["c", "22 , 26 , 30", 34, 38], ["d", "32 , 34 , 36", 38, 40]
    ];

    container.innerHTML = `
      <div class="paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="mathPaperSheet">
        <div class="paper-exam-header">
          <div class="paper-header-top">
            <div class="paper-exam-title">Maths 2 – Review for Final Test 1</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Toán 2 (15 bài giống hệt đề gốc)</div>
          <div class="paper-exam-meta">
            <span><strong>Name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">1- Complete these.<span class="vi-sub">Bài 1: Tách số hàng chục + đơn vị để trừ.</span></h3>
          <div class="ws-grid">
            ${p1.map((x) => `
              <div class="ws-card">
                <div class="ws-eq-main">${x.l}-) ${x.total} − ${x.sub} = ${numInput(`ma1_${x.l}1`, x.ans)}</div>
                <div class="ws-eq-sub">${x.tens} + ${numInput(`ma1_${x.l}2`, x.ones)} − ${x.sub} = ${numInput(`ma1_${x.l}3`, x.ans)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">2- Answer these.<span class="vi-sub">Bài 2: Tính nhẩm phép trừ có nhớ trong phạm vi 20.</span></h3>
          <div class="ws-grid ws-grid-compact">
            ${p2.map(([l, a, b, ans]) => `
              <div class="ws-card ws-inline"><span>${l}-) ${a} − ${b} =</span>${numInput(`ma2_${l}`, ans)}</div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">3- Write the answers.<span class="vi-sub">Bài 3: Trừ các số tròn chục (thêm số 0 sau kết quả dòng trên).</span></h3>
          <div class="ws-grid">
            ${p3.map(([l, a, b, ans]) => `
              <div class="ws-card">
                <div class="ws-inline"><span>${l}-) ${a} − ${b} =</span>${numInput(`ma3_${l}1`, ans)}</div>
                <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; ${a * 10} − ${b * 10} =</span>${numInput(`ma3_${l}2`, ans * 10)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">4- Complete these.<span class="vi-sub">Bài 4: Trừ số có 2 chữ số cho số có 1 chữ số (giữ nguyên hàng chục).</span></h3>
          <div class="ws-grid ws-grid-compact">
            ${p4.map(([l, a, b, ans]) => `
              <div class="ws-card ws-inline"><span>${l}-) ${a} − ${b} =</span>${numInput(`ma4_${l}`, ans)}</div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">5- Cover the rods to help answer these.<span class="vi-sub">Bài 5: Chạm vào các thanh chục màu xanh để che bớt khi trừ!</span></h3>
          <div class="ws-grid">
            ${p5.map(([l, tens, ones, sub, ans]) => `
              <div class="ws-card rods-card">
                ${renderRodsBlock(tens, ones)}
                <div class="ws-inline" style="margin-top:10px;">
                  <strong>${l}-) ${tens * 10 + ones} − ${sub} =</strong>${numInput(`ma5_${l}`, ans)}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">6- Answer these.<span class="vi-sub">Bài 6: Đặt tính cột dọc rồi tính (trừ hàng đơn vị trước, hàng chục sau).</span></h3>
          <div class="ws-grid ws-grid-compact">
            ${p6.map(([l, a, b, ans]) => `
              <div class="ws-card col-sub-card">
                <div class="col-sub-lbl">${l}-)</div>
                <div class="col-sub">
                  <div>&nbsp;&nbsp;${a}</div>
                  <div class="col-sub-line">− ${b}</div>
                  <div style="margin-top:6px;">${numInput(`ma6_${l}`, ans)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">7- Count these groups. Complete each sentence.<span class="vi-sub">Bài 7: Đếm số nhóm và điền vào câu ("___ nhóm gồm ___ bằng ___").</span></h3>
          <div class="ws-grid">
            ${p7.map(([l, g, per, ans, icon]) => `
              <div class="ws-card">
                ${renderDotGroups(g, per, icon)}
                <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                  <strong>${l}-)</strong>${numInput(`ma7_${l}1`, g)}<span>groups of ${per} makes</span>${numInput(`ma7_${l}2`, ans)}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">8- Count these objects in groups. Complete each sentence.<span class="vi-sub">Bài 8: Đếm số nhóm đồ vật và số vật trong mỗi nhóm.</span></h3>
          <div class="ws-grid">
            ${p8.map(([l, g, per, ans, icon]) => `
              <div class="ws-card">
                ${renderDotGroups(g, per, icon)}
                <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                  <strong>${l}-)</strong>${numInput(`ma8_${l}1`, g)}<span>groups of</span>${numInput(`ma8_${l}2`, per)}<span>=</span>${numInput(`ma8_${l}3`, ans)}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">9- Multiply these. Count the groups to help.<span class="vi-sub">Bài 9: Tính phép cộng lặp và phép nhân tương ứng ("multiplied by" = nhân với).</span></h3>
          <div class="ws-grid">
            ${p9.map(([l, addStr, multStr, ans, g, per, icon]) => `
              <div class="ws-card">
                ${renderDotGroups(g, per, icon)}
                <div class="ws-inline" style="margin-top:10px;"><span>${l}-) ${addStr} =</span>${numInput(`ma9_${l}1`, ans)}</div>
                <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; ${multStr} =</span>${numInput(`ma9_${l}2`, ans)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">10- Answer these.<span class="vi-sub">Bài 10: Tính tổng và tích (hai dòng cùng kết quả).</span></h3>
          <div class="ws-grid">
            ${p10.map(([l, addStr, multStr, ans]) => `
              <div class="ws-card">
                <div class="ws-inline"><span>${l}-) ${addStr} =</span>${numInput(`ma10_${l}1`, ans)}</div>
                <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; ${multStr} =</span>${numInput(`ma10_${l}2`, ans)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">11- Write multiplications to match each of these.<span class="vi-sub">Bài 11: Viết phép nhân tương ứng với tranh (Số nhóm × Số vật mỗi nhóm).</span></h3>
          <div class="ws-grid">
            ${p11.map(([l, g, per, ans, icon]) => `
              <div class="ws-card">
                ${renderDotGroups(g, per, icon)}
                <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                  <strong>${l}-)</strong>${numInput(`ma11_${l}1`, g)}<span>×</span>${numInput(`ma11_${l}2`, per)}<span>=</span>${numInput(`ma11_${l}3`, ans)}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">12- Answer these.<span class="vi-sub">Bài 12: Nhân với 0 luôn bằng 0; nhân với 1 luôn bằng chính số đó!</span></h3>
          <div class="ws-grid ws-grid-compact">
            ${p12.map(([l, eq, ans]) => `
              <div class="ws-card ws-inline"><span>${l}-) ${eq}</span>${numInput(`ma12_${l}`, ans)}</div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">13- Write the answers.<span class="vi-sub">Bài 13: Gia đình số (dùng đúng 3 số màu để viết 2 phép cộng và 2 phép trừ).</span></h3>
          <div class="ws-grid">
            ${p13.map(([l, sum, a, b]) => `
              <div class="ws-card ff-card">
                <div class="ff-nums"><span>${l}-)</span><strong style="color:#dc2626;">${sum}</strong><strong style="color:#2563eb;">${a}</strong><strong style="color:#16a34a;">${b}</strong></div>
                <div class="ws-inline"><span>${a} + ${b} =</span>${numInput(`ma13_${l}1`, sum)}</div>
                <div class="ws-inline"><span>${b} + ${a} =</span>${numInput(`ma13_${l}2`, sum)}</div>
                <div class="ws-inline"><span>${sum} − ${a} =</span>${numInput(`ma13_${l}3`, b)}</div>
                <div class="ws-inline"><span>${sum} − ${b} =</span>${numInput(`ma13_${l}4`, a)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">14- Complete these.<span class="vi-sub">Bài 14: Liên hệ bảng nhân 2 và bảng nhân 4 (dòng dưới gấp đôi dòng trên).</span></h3>
          <div class="ws-grid">
            ${p14.map(([l, mult, a2, a4]) => `
              <div class="ws-card">
                <div class="ws-inline"><span>${l}-) 2 × ${mult} =</span>${numInput(`ma14_${l}1`, a2)}</div>
                <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; 4 × ${mult} =</span>${numInput(`ma14_${l}2`, a4)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="paper-part">
          <h3 class="paper-part-title">15- Write the next two numbers in each sequence.<span class="vi-sub">Bài 15: Viết 2 số tiếp theo trong mỗi dãy số (quy luật +2 hoặc +4).</span></h3>
          <div class="ws-grid">
            ${p15.map(([l, seq, a1, a2]) => `
              <div class="ws-card ws-inline" style="flex-wrap:wrap;">
                <strong>${l}-) ${seq} ,</strong>${numInput(`ma15_${l}1`, a1)}<span>,</span>${numInput(`ma15_${l}2`, a2)}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll(".rod-bar").forEach((rod) => {
      rod.addEventListener("click", () => rod.classList.toggle("covered"));
    });
    bindPaperViToggle(container, "mathPaperSheet");
  }

  // ==================== ORIGINAL PAPER A: SCIENCE (BỐ CỤC GIỐNG ĐỀ GỐC + HÌNH VẼ SVG) ====================
  const SCI_SVG = {
    // Part 2: 5 Matter illustrations
    table: `<svg viewBox="0 0 110 95" class="sci-svg" aria-label="Round table">
      <ellipse cx="55" cy="26" rx="38" ry="13" fill="#fff" stroke="#1e293b" stroke-width="2.4"/>
      <path d="M17 26 v7 c0 7 17 13 38 13 s38-6 38-13 v-7" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
      <path d="M28 42 L22 79 L27 79 L34 44" fill="#fff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M82 42 L88 79 L83 79 L76 44" fill="#fff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M52 46 L52 84 L58 84 L58 46" fill="#fff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>`,
    faucet: `<svg viewBox="0 0 110 95" class="sci-svg" aria-label="Running water from faucet">
      <rect x="44" y="10" width="20" height="5" rx="2" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <rect x="51" y="15" width="6" height="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <path d="M68 23 H46 c-9 0-14 5-14 14 v6 h11 v-5 c0-3 2-5 5-5 h20 z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 43 c-2 10 2 22-3 34 M38 43 c1 11-2 23 1 35 M42 43 c2 10-1 22 3 34" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 80 q6-5 12 0 t12 0 t12 0" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M86 58 H58 M65 51 L56 58 L65 65" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    kettle: `<svg viewBox="0 0 110 95" class="sci-svg" aria-label="Boiling kettle with steam">
      <path d="M22 46 c0-12 10-20 22-20 s22 8 22 20 v22 c0 5-10 9-22 9 s-22-4-22-9 z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.3"/>
      <ellipse cx="44" cy="40" rx="13" ry="4.5" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <circle cx="44" cy="34" r="3" fill="#1e293b"/>
      <path d="M22 44 c-9-16 8-28 22-28 s31 12 22 28" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <path d="M64 56 L79 44 L76 39 L63 48" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M81 38 c-4-6 3-13 9-10 c3-7 13-5 13 2 c5 2 4 11-3 12 c-4 4-13 3-16-1 z" fill="#f8fafc" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/>
      <path d="M85 78 V52 M78 59 L85 50 L92 59" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    glass: `<svg viewBox="0 0 110 95" class="sci-svg" aria-label="Glass of juice with straw">
      <circle cx="48" cy="24" r="11" fill="#fef08a" stroke="#1e293b" stroke-width="2"/>
      <path d="M48 13 v22 M37 24 h22 M40 16 l16 16 M56 16 l-16 16" stroke="#ca8a04" stroke-width="1.2"/>
      <path d="M44 26 h34 l-4 54 c-1 4-6 6-13 6 s-12-2-13-6 z" fill="#fff" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M46 44 h30 l-3 35 c-1 3-5 4-12 4 s-11-1-12-4 z" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M60 79 L74 14 L92 19" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10 56 H38 M31 49 L40 56 L31 63" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    teddy: `<svg viewBox="0 0 110 95" class="sci-svg" aria-label="Teddy bear">
      <circle cx="38" cy="22" r="8" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="72" cy="22" r="8" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="55" cy="33" r="17" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <ellipse cx="55" cy="38" rx="7" ry="5.5" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="49" cy="29" r="2" fill="#1e293b"/>
      <circle cx="61" cy="29" r="2" fill="#1e293b"/>
      <circle cx="55" cy="36" r="2.2" fill="#1e293b"/>
      <path d="M52 40 q3 3 6 0" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="55" cy="64" rx="18" ry="19" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <ellipse cx="55" cy="65" rx="10" ry="11" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <ellipse cx="32" cy="56" rx="9" ry="6" transform="rotate(-20 32 56)" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="78" cy="56" rx="9" ry="6" transform="rotate(20 78 56)" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="38" cy="79" rx="9" ry="7" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <ellipse cx="72" cy="79" rx="9" ry="7" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <path d="M48 50 L55 53 L62 50 L55 56 Z" fill="#f43f5e" stroke="#1e293b" stroke-width="1.3"/>
    </svg>`,

    // Part 3: 4 Getting Sick illustrations
    touchFace: `<svg viewBox="0 0 130 110" class="sci-svg-box" aria-label="Child touching mouth, nose, and eyes">
      <rect x="2" y="2" width="126" height="106" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- Mini icons of touching eyes/nose/mouth -->
      <circle cx="65" cy="40" r="20" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M45 36 c2-16 38-16 40 0" fill="#334155"/>
      <circle cx="58" cy="38" r="2" fill="#1e293b"/>
      <circle cx="72" cy="38" r="2" fill="#1e293b"/>
      <path d="M59 49 q6-4 12 0" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      <path d="M45 64 c0-7 40-7 40 0 v34 h-40 z" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
      <!-- Two hands touching face/mouth/eye -->
      <path d="M35 80 Q40 54 55 44" fill="none" stroke="#fde68a" stroke-width="9" stroke-linecap="round"/>
      <path d="M35 80 Q40 54 55 44" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      <path d="M95 80 Q90 54 74 47" fill="none" stroke="#fde68a" stroke-width="9" stroke-linecap="round"/>
      <path d="M95 80 Q90 54 74 47" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="54" cy="43" r="3" fill="#ef4444"/>
      <circle cx="75" cy="47" r="3" fill="#ef4444"/>
      <text x="65" y="101" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">Eyes • Nose • Mouth</text>
    </svg>`,
    handGerms: `<svg viewBox="0 0 130 110" class="sci-svg-box" aria-label="Germs on hand under magnifying glass">
      <rect x="2" y="2" width="126" height="106" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- Open hand -->
      <path d="M42 98 V66 L30 50 c-2-3 2-7 5-4 l9 11 V32 c0-4 6-4 6 0 v22 V24 c0-4 6-4 6 0 v30 V26 c0-4 6-4 6 0 v28 V36 c0-4 6-4 6 0 v36 c0 12-6 18-10 26 z" fill="#fde68a" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <!-- Magnifying glass -->
      <circle cx="66" cy="56" r="22" fill="rgba(224,242,254,0.82)" stroke="#0f172a" stroke-width="3"/>
      <line x1="82" y1="72" x2="102" y2="92" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
      <!-- Germs inside lens -->
      <circle cx="60" cy="50" r="5" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
      <circle cx="73" cy="57" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
      <circle cx="62" cy="64" r="4" fill="#a855f7" stroke="#581c87" stroke-width="1.5"/>
      <circle cx="52" cy="58" r="2.5" fill="#16a34a"/>
      <circle cx="71" cy="46" r="2.5" fill="#dc2626"/>
    </svg>`,
    sneeze: `<svg viewBox="0 0 130 110" class="sci-svg-box" aria-label="Sick person sneezing">
      <rect x="2" y="2" width="126" height="106" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- Kid head -->
      <circle cx="74" cy="44" r="21" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M53 40 c3-19 39-22 44 1 c-6-5-14-8-22-7 c-8 1-16 4-22 6 z" fill="#1e293b"/>
      <!-- Closed sneezing eyes -->
      <path d="M62 42 l6 3 l-6 3 M78 42 l-6 3 l6 3" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      <!-- Body -->
      <path d="M56 66 c0-5 36-5 36 0 v34 h-36 z" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
      <!-- Tissue & sneeze spray -->
      <path d="M52 54 L66 50 L62 66 L46 62 Z" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M44 55 L20 46 M43 59 L17 59 M44 63 L22 72" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
      <circle cx="24" cy="52" r="2.8" fill="#ef4444"/>
      <circle cx="30" cy="66" r="2.5" fill="#22c55e"/>
      <circle cx="16" cy="61" r="2.2" fill="#ef4444"/>
    </svg>`,
    surfaces: `<svg viewBox="0 0 130 110" class="sci-svg-box" aria-label="Germs landing on surfaces">
      <rect x="2" y="2" width="126" height="106" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- Phone -->
      <rect x="20" y="14" width="24" height="36" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <rect x="24" y="19" width="16" height="24" fill="#475569"/>
      <circle cx="38" cy="24" r="3.5" fill="#ef4444"/>
      <!-- Light switch -->
      <rect x="82" y="14" width="28" height="36" rx="3" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <rect x="92" y="24" width="8" height="15" rx="1" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="98" cy="35" r="3.5" fill="#22c55e"/>
      <!-- Doorknob -->
      <rect x="20" y="64" width="32" height="28" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <circle cx="32" cy="78" r="6" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="34" y="75" width="14" height="6" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="44" cy="76" r="3.2" fill="#ef4444"/>
      <!-- Tap / handle -->
      <rect x="78" y="64" width="32" height="28" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <path d="M84 82 v-8 h18 v5" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="96" cy="73" r="3.2" fill="#a855f7"/>
    </svg>`,

    // Part 5: 2 Matter Change illustrations
    strawCup: `<svg viewBox="0 0 95 105" class="sci-svg-sm" aria-label="Cup with bent plastic straw">
      <path d="M46 30 L50 11 L74 6" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 30 L50 11 L74 6" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="46" cy="31" rx="26" ry="7" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
      <path d="M22 33 L29 92 c1 4 8 6 17 6 s16-2 17-6 L70 33" fill="#fff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M25 56 Q46 62 67 56" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
    </svg>`,
    fireWood: `<svg viewBox="0 0 105 105" class="sci-svg-sm" aria-label="Burning wood logs">
      <path d="M52 14 c-12 16-24 28-18 46 c4 10 12 14 20 14 c12 0 22-8 22-22 c0-12-8-22-12-28 c-2 8-6 10-8 10 c4-8 2-16-4-20 z" fill="#fed7aa" stroke="#ea580c" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M52 34 c-6 9-10 16-7 26 c2 6 6 8 10 8 c6 0 10-5 10-12 c0-7-5-13-13-22 z" fill="#fef08a" stroke="#f59e0b" stroke-width="1.8"/>
      <rect x="14" y="72" width="44" height="11" rx="4" transform="rotate(14 36 77)" fill="#d6b48c" stroke="#1e293b" stroke-width="2"/>
      <rect x="46" y="72" width="44" height="11" rx="4" transform="rotate(-14 68 77)" fill="#c29b6e" stroke="#1e293b" stroke-width="2"/>
      <rect x="28" y="80" width="48" height="10" rx="4" fill="#b48a5a" stroke="#1e293b" stroke-width="2"/>
    </svg>`,

    // Part 6: 6 Healthy Habits illustrations
    washHands: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Washing hands">
      <rect x="12" y="48" width="116" height="46" rx="8" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/>
      <path d="M98 48 V22 c0-8-14-8-14 0 v8" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <path d="M84 32 c-2 10 2 18 0 28 M80 34 c-1 8 1 16 0 24" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="62" cy="64" rx="22" ry="10" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="74" cy="70" rx="20" ry="9" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <circle cx="64" cy="54" r="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <circle cx="75" cy="52" r="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
      <circle cx="56" cy="59" r="3.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    </svg>`,
    fastFood: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Eating too much fast food">
      <circle cx="70" cy="30" r="16" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M54 28 c2-14 30-14 32 0" fill="#475569"/>
      <circle cx="64" cy="29" r="2" fill="#1e293b"/>
      <circle cx="76" cy="29" r="2" fill="#1e293b"/>
      <path d="M65 36 q5 5 10 0" fill="none" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Giant burger & fries pile -->
      <ellipse cx="70" cy="88" rx="48" ry="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <path d="M46 66 c0-12 48-12 48 0 z" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/>
      <rect x="44" y="66" width="52" height="7" rx="3" fill="#7c2d12" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="46" y="73" width="48" height="8" rx="3" fill="#fbbf24" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Fries & soda -->
      <rect x="20" y="60" width="18" height="22" rx="2" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M23 60 v-10 M27 60 v-12 M31 60 v-11 M35 60 v-9" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="102" y="54" width="16" height="28" rx="2" fill="#38bdf8" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="110" y1="54" x2="115" y2="42" stroke="#1e293b" stroke-width="2"/>
    </svg>`,
    sleepBed: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Getting enough sleep">
      <rect x="14" y="34" width="10" height="58" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <rect x="116" y="48" width="10" height="44" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <rect x="24" y="64" width="92" height="18" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <ellipse cx="42" cy="58" rx="14" ry="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <circle cx="44" cy="52" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M39 52 q3 2 5 0 M47 52 q3 2 5 0" fill="none" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M52 54 Q85 44 116 62 V82 H52 Z" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
      <text x="86" y="30" font-size="14" font-weight="900" fill="#475569">Z z z</text>
    </svg>`,
    mudPuddle: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Playing in dirty puddle">
      <ellipse cx="70" cy="88" rx="46" ry="10" fill="#a16207" stroke="#1e293b" stroke-width="2"/>
      <circle cx="70" cy="30" r="14" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <circle cx="65" cy="28" r="1.8" fill="#1e293b"/>
      <circle cx="75" cy="28" r="1.8" fill="#1e293b"/>
      <circle cx="72" cy="35" r="2.2" fill="#78350f"/>
      <rect x="57" y="44" width="26" height="24" rx="5" fill="#fca5a5" stroke="#1e293b" stroke-width="2"/>
      <line x1="64" y1="68" x2="60" y2="86" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="68" x2="80" y2="86" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="57" y1="50" x2="40" y2="42" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="83" y1="50" x2="100" y2="42" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Mud splashes -->
      <circle cx="34" cy="70" r="3" fill="#78350f"/>
      <circle cx="106" cy="72" r="3.5" fill="#78350f"/>
      <circle cx="44" cy="56" r="2.5" fill="#78350f"/>
      <circle cx="96" cy="58" r="2.5" fill="#78350f"/>
    </svg>`,
    exercise: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Doing exercise">
      <!-- Kid 1 lifting weights -->
      <circle cx="44" cy="28" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="35" y="39" width="18" height="26" rx="4" fill="#34d399" stroke="#1e293b" stroke-width="2"/>
      <path d="M35 45 L24 38 L24 26 M53 45 L64 38 L64 26" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="18" y="22" width="12" height="5" rx="2" fill="#475569"/>
      <rect x="58" y="22" width="12" height="5" rx="2" fill="#475569"/>
      <line x1="40" y1="65" x2="36" y2="92" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="48" y1="65" x2="52" y2="92" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Kid 2 stretching -->
      <circle cx="96" cy="30" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="87" y="41" width="18" height="24" rx="4" fill="#60a5fa" stroke="#1e293b" stroke-width="2"/>
      <path d="M87 47 L76 22 M105 47 L118 62" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <line x1="92" y1="65" x2="86" y2="92" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="100" y1="65" x2="106" y2="92" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
    doctor: `<svg viewBox="0 0 140 105" class="sci-svg-habit" aria-label="Doctor check-up">
      <!-- Doctor -->
      <circle cx="46" cy="28" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M32 42 c0-4 28-4 28 0 v46 h-28 z" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <path d="M40 42 v14 c0 6 12 6 12 0 v-14" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <path d="M52 54 Q66 56 76 58" fill="none" stroke="#0284c7" stroke-width="2.2"/>
      <circle cx="78" cy="58" r="3.5" fill="#0284c7"/>
      <!-- Child patient -->
      <circle cx="94" cy="36" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="84" y="47" width="20" height="22" rx="4" fill="#f9a8d4" stroke="#1e293b" stroke-width="2"/>
      <line x1="88" y1="69" x2="88" y2="88" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <line x1="100" y1="69" x2="100" y2="88" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <line x1="80" y1="70" x2="108" y2="70" stroke="#64748b" stroke-width="3"/>
    </svg>`,

    // Part 7: 4 Object illustrations
    donut: `<svg viewBox="0 0 90 85" class="sci-svg-p7" aria-label="Donut">
      <circle cx="45" cy="42" r="30" fill="#fde68a" stroke="#1e293b" stroke-width="2.3"/>
      <path d="M18 36 c4-16 50-16 54 0 c-4 5-8-2-13 3 c-5 5-9-3-14 2 c-5 5-9-3-14 2 c-5 4-9-2-13-7 z" fill="#fbcfe8" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="45" cy="42" r="10" fill="#fff" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="30" y="24" width="6" height="2.5" rx="1" transform="rotate(20 30 24)" fill="#ef4444"/>
      <rect x="52" y="22" width="6" height="2.5" rx="1" transform="rotate(-25 52 22)" fill="#3b82f6"/>
      <rect x="60" y="34" width="6" height="2.5" rx="1" transform="rotate(40 60 34)" fill="#22c55e"/>
      <rect x="24" y="48" width="6" height="2.5" rx="1" transform="rotate(-15 24 48)" fill="#f59e0b"/>
      <rect x="54" y="56" width="6" height="2.5" rx="1" transform="rotate(15 54 56)" fill="#a855f7"/>
    </svg>`,
    rectTable: `<svg viewBox="0 0 110 85" class="sci-svg-p7" aria-label="Wooden table">
      <polygon points="12,30 68,18 98,28 42,42" fill="#fde68a" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="12,30 42,42 42,48 12,36" fill="#fcd34d" stroke="#1e293b" stroke-width="2"/>
      <polygon points="42,42 98,28 98,34 42,48" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/>
      <line x1="18" y1="38" x2="18" y2="70" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="42" y1="48" x2="42" y2="78" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="92" y1="36" x2="92" y2="66" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="66" y1="42" x2="66" y2="62" stroke="#1e293b" stroke-width="2.6"/>
    </svg>`,
    pencil: `<svg viewBox="0 0 90 85" class="sci-svg-p7" aria-label="Pencil">
      <g transform="rotate(42 45 42)">
        <rect x="14" y="36" width="52" height="12" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
        <rect x="8" y="36" width="8" height="12" rx="2" fill="#f472b6" stroke="#1e293b" stroke-width="2"/>
        <rect x="15" y="36" width="5" height="12" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
        <polygon points="66,36 82,42 66,48" fill="#fde68a" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="76,40 82,42 76,44" fill="#1e293b"/>
      </g>
    </svg>`,
    lemonadeJar: `<svg viewBox="0 0 95 85" class="sci-svg-p7" aria-label="Lemonade jar">
      <line x1="32" y1="12" x2="54" y2="70" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <circle cx="64" cy="24" r="10" fill="#fef08a" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="28" y="28" width="38" height="48" rx="8" fill="#fef9c3" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="32" y="21" width="30" height="7" rx="2" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <path d="M66 38 c12 0 12 24 0 24" fill="none" stroke="#1e293b" stroke-width="2.8"/>
      <circle cx="42" cy="54" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="1.4"/>
      <rect x="49" y="42" width="9" height="9" rx="2" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/>
    </svg>`
  };

  function renderSciencePaperA(container) {
    const p1 = [
      ["1. It is good to wash a cut with soap and water.", "True", "Rửa vết cắt bằng xà phòng và nước là việc tốt.", "1. Rửa vết cắt bằng xà phòng và nước là điều tốt."],
      ["2. Exercise is bad for your heart.", "False", "⚠️ Câu bẫy từ 'bad' — tập thể dục TỐT cho tim!", "2. Tập thể dục có hại cho trái tim của bạn."],
      ["3. Eating well means eating different types of food.", "True", "Ăn uống tốt là ăn đa dạng nhiều loại thực phẩm.", "3. Ăn uống lành mạnh nghĩa là ăn nhiều loại thực phẩm khác nhau."],
      ["4. Germs can get inside your body and make you sick.", "True", "Vi trùng vào cơ thể có thể làm bé bị ốm.", "4. Vi trùng có thể vào trong cơ thể và làm bạn bị ốm."],
      ["5. Iron can turn into rust.", "True", "Sắt có thể bị biến thành gỉ sắt (rust).", "5. Sắt có thể biến thành gỉ sắt."],
      ["6. Air is a gas.", "True", "Không khí ở thể khí (gas).", "6. Không khí là một chất khí."],
      ["7. Freeze means to heat a liquid until it becomes a gas.", "False", "⚠️ Câu bẫy! Freeze là làm lạnh từ lỏng sang rắn.", "7. Đông đặc nghĩa là đun nóng chất lỏng cho đến khi thành chất khí."],
      ["8. Your skin cannot heal itself.", "False", "⚠️ Câu bẫy từ 'cannot' — da có thể tự lành lại.", "8. Làn da của bạn không thể tự lành lại."]
    ];
    const p2 = [
      { svg: SCI_SVG.table, ans: "solid", vi: "cái bàn" },
      { svg: SCI_SVG.faucet, ans: "liquid", vi: "nước chảy" },
      { svg: SCI_SVG.kettle, ans: "gas", vi: "hơi nước" },
      { svg: SCI_SVG.glass, ans: "liquid", vi: "nước chanh" },
      { svg: SCI_SVG.teddy, ans: "solid", vi: "gấu bông" }
    ];
    const p3 = [
      { svg: SCI_SVG.touchFace, ans: "4", vi: "Chạm tay lên mắt/mũi/miệng" },
      { svg: SCI_SVG.handGerms, ans: "3", vi: "Vi trùng bám vào tay" },
      { svg: SCI_SVG.sneeze, ans: "1", vi: "Người bị ốm hắt hơi" },
      { svg: SCI_SVG.surfaces, ans: "2", vi: "Vi trùng bám lên đồ vật" }
    ];
    const p4 = [
      ["1. Wear a _______________ when you ride your bike. It will protect your head if you fall.", ["a. helmet", "b. life jacket"], "a. helmet", "1. Đội ___ khi đi xe đạp để bảo vệ đầu nếu bị ngã. (a. mũ bảo hiểm | b. áo phao)"],
      ["2. _______________ means to stay on top of a liquid.", ["a. Sink", "b. Float"], "b. Float", "2. ___ nghĩa là ở trên mặt chất lỏng. (a. Chìm | b. Nổi)"],
      ["3. A _______________ is something that you do again and again.", ["a. habit", "b. healthy"], "a. habit", "3. ___ là việc bạn làm lặp đi lặp lại. (a. thói quen | b. khỏe mạnh)"],
      ["4. Oxygen is a _______________ in the air.", ["a. gas", "b. solid"], "a. gas", "4. Ô-xy là một ___ trong không khí. (a. chất khí | b. chất rắn)"],
      ["5. _______________ is anything that takes up space and has mass.", ["a. Weight", "b. Matter"], "b. Matter", "5. ___ là bất cứ thứ gì chiếm không gian và có khối lượng. (a. Cân nặng | b. Vật chất)"],
      ["6. _______________ means to change from a liquid to a solid.", ["a. Melt", "b. Freeze"], "b. Freeze", "6. ___ nghĩa là chuyển từ chất lỏng sang chất rắn. (a. Tan chảy | b. Đông đặc)"],
      ["7. Using a _______________ on a cut helps it stay clean.", ["a. bandage", "b. sunscreen"], "a. bandage", "7. Dán ___ lên vết cắt giúp vết cắt sạch sẽ. (a. băng cá nhân | b. kem chống nắng)"]
    ];
    const p6 = [
      { svg: SCI_SVG.washHands, lbl: "Wash hands", vi: "Rửa tay sạch sẽ", ok: true },
      { svg: SCI_SVG.fastFood, lbl: "Too much fast food", vi: "Ăn quá nhiều đồ ăn nhanh", ok: false },
      { svg: SCI_SVG.sleepBed, lbl: "Sleep well", vi: "Ngủ đủ giấc", ok: true },
      { svg: SCI_SVG.mudPuddle, lbl: "Play in mud", vi: "Nghịch vũng nước bẩn", ok: false },
      { svg: SCI_SVG.exercise, lbl: "Exercise", vi: "Tập thể dục", ok: true },
      { svg: SCI_SVG.doctor, lbl: "Doctor check-up", vi: "Khám bác sĩ", ok: true }
    ];
    const p7 = [
      ["1. It is light, long, and thin.", "pencil", "1. Nó nhẹ, dài và mỏng."],
      ["2. It is big, heavy, and hard.", "table", "2. Nó to, nặng và cứng."],
      ["3. It is round and soft.", "donut", "3. Nó tròn và mềm."],
      ["4. It is liquid and cold.", "lemonade", "4. Nó ở thể lỏng và lạnh."]
    ];

    container.innerHTML = `
      <div class="paper-sheet sci-paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="sciPaperSheet">
        <div class="paper-exam-header">
          <div class="paper-header-top">
            <div class="paper-exam-title">Review for Final Test 1 – Science 2</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Khoa học 2</div>
          <div class="paper-exam-meta">
            <span><strong>Name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <!-- PART 1: EXACT 2-COLUMN TRUE / FALSE -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 1. Circle True or False.<span class="vi-sub">Phần 1. Khoanh Đúng (True) hoặc Sai (False).</span></h3>
          <div class="paper-tf-list">
            ${p1.map(([q, ans, exp, vi], i) => {
              const key = `sca1_${i}`;
              const sel = practiceState.selections[key] || "";
              return `
                <div class="paper-tf-row ws-row-choice" data-explain="${exp}">
                  <div class="paper-tf-q">${q}<span class="vi-sub">${vi}</span></div>
                  <div class="paper-tf-right">
                    <div class="touch-choices paper-circle-choices" data-choice-key="${key}" data-expected="${ans}">
                      <button type="button" class="touch-pill paper-circle-opt ${sel === "True" ? "selected" : ""}" data-val="True">True</button>
                      <span class="paper-slash">/</span>
                      <button type="button" class="touch-pill paper-circle-opt ${sel === "False" ? "selected" : ""}" data-val="False">False</button>
                    </div>
                  </div>
                  <div class="ws-feedback-line hidden paper-fb-full"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART 2: 5-COLUMN ROW OF DRAWINGS + UNDERLINE CHOICES -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 2. Write solid, liquid, or gas.<span class="vi-sub">Phần 2. Chọn chất rắn (solid), chất lỏng (liquid) hay chất khí (gas).</span></h3>
          <div class="paper-p2-grid">
            ${p2.map((item, i) => `
              <div class="paper-p2-col ws-row-choice">
                <div class="paper-p2-art">${item.svg}</div>
                <span class="vi-sub" style="text-align:center;">${item.vi}</span>
                <div class="paper-underline-bar"></div>
                ${choicePillsHtml(`sca2_${i}`, ["solid", "liquid", "gas"], item.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 3: 4 NUMBERED SENTENCES + 4-COLUMN PICTURE BOXES WITH TOP-LEFT NUMBER BOX -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 3. Read and number the pictures (1–4) to show how you can get sick.<span class="vi-sub">Phần 3. Đọc và đánh số (1–4) vào tranh theo thứ tự quá trình bị ốm.</span></h3>
          <ol class="paper-p3-steps">
            <li>A sick person sneezes.<span class="vi-sub">Người bị ốm hắt hơi.</span></li>
            <li>Germs land on something you touch.<span class="vi-sub">Vi trùng bám lên đồ vật bạn chạm vào.</span></li>
            <li>You get germs on your hands.<span class="vi-sub">Vi trùng dính vào tay bạn.</span></li>
            <li>You touch your mouth, nose, or eyes with your hands.<span class="vi-sub">Bạn dùng tay chạm lên miệng, mũi hoặc mắt.</span></li>
          </ol>
          <div class="paper-p3-grid">
            ${p3.map((item, i) => `
              <div class="paper-p3-card ws-row-choice">
                <div class="paper-p3-art-wrap">
                  <div class="paper-num-badge" data-p3-badge="sca3_${i}">${practiceState.selections[`sca3_${i}`] || ""}</div>
                  ${item.svg}
                </div>
                <span class="vi-sub" style="text-align:center;">${item.vi}</span>
                ${choicePillsHtml(`sca3_${i}`, ["1", "2", "3", "4"], item.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 4: CIRCLE THE LETTER (a / b SIDE BY SIDE LIKE PDF) -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 4. Circle the letter of the correct answer.<span class="vi-sub">Phần 4. Khoanh chữ cái trước đáp án đúng.</span></h3>
          <div class="paper-p4-list">
            ${p4.map(([q, opts, ans, vi], i) => {
              const key = `sca4_${i}`;
              const sel = practiceState.selections[key] || "";
              return `
                <div class="paper-p4-item ws-row-choice">
                  <div class="paper-p4-q">${q}<span class="vi-sub">${vi}</span></div>
                  <div class="touch-choices paper-ab-row" data-choice-key="${key}" data-expected="${ans}">
                    ${opts.map((o) => `
                      <button type="button" class="touch-pill paper-ab-opt ${sel === o ? "selected" : ""}" data-val="${o}">${o}</button>
                    `).join("")}
                  </div>
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART 5: CENTERED WORD BANK + 2 SIDE-BY-SIDE ILLUSTRATION & SENTENCE BOXES -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 5. Look at the pictures and complete the sentences.<span class="vi-sub">Phần 5. Nhìn tranh và điền từ thích hợp vào câu.</span></h3>
          <div class="paper-wordbank">
            <span>shape<em class="vi-sub">hình dạng</em></span>
            <span>color<em class="vi-sub">màu sắc</em></span>
            <span>bend<em class="vi-sub">bẻ cong</em></span>
            <span>burn<em class="vi-sub">cháy</em></span>
          </div>
          <div class="paper-p5-grid">
            <div class="paper-p5-pair">
              <div class="paper-p5-art">${SCI_SVG.strawCup}</div>
              <div class="paper-p5-box">
                <div class="ws-row-choice paper-p5-q">
                  <div>You can <strong>1)</strong> __________ a plastic straw.<span class="vi-sub">Bạn có thể (1) ___ một chiếc ống hút nhựa.</span></div>
                  ${choicePillsHtml("sca5_0", ["shape", "color", "bend", "burn"], "bend")}
                  <div class="ws-feedback-line hidden"></div>
                </div>
                <div class="ws-row-choice paper-p5-q" style="margin-top:10px;">
                  <div>It changes <strong>2)</strong> __________.<span class="vi-sub">Nó thay đổi (2) ___.</span></div>
                  ${choicePillsHtml("sca5_1", ["shape", "color", "bend", "burn"], "shape")}
                  <div class="ws-feedback-line hidden"></div>
                </div>
              </div>
            </div>

            <div class="paper-p5-pair">
              <div class="paper-p5-art">${SCI_SVG.fireWood}</div>
              <div class="paper-p5-box">
                <div class="ws-row-choice paper-p5-q">
                  <div>Wood can <strong>3)</strong> __________.<span class="vi-sub">Gỗ có thể (3) ___.</span></div>
                  ${choicePillsHtml("sca5_2", ["shape", "color", "bend", "burn"], "burn")}
                  <div class="ws-feedback-line hidden"></div>
                </div>
                <div class="ws-row-choice paper-p5-q" style="margin-top:10px;">
                  <div>It changes <strong>4)</strong> __________.<span class="vi-sub">Nó thay đổi (4) ___.</span></div>
                  ${choicePillsHtml("sca5_3", ["shape", "color", "bend", "burn"], "color")}
                  <div class="ws-feedback-line hidden"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- PART 6: 3x2 GRID OF FRAMED DRAWINGS WITH TOP-LEFT SQUARE TICK BOX -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 6. Tick (✓) the boxes of pictures that show healthy habits.<span class="vi-sub">Phần 6. Đánh dấu (✓) vào ô các bức tranh thể hiện thói quen tốt cho sức khỏe.</span></h3>
          <div class="paper-p6-grid">
            ${p6.map((item, i) => {
              const key = `sca6_${i}`;
              const ticked = Boolean(practiceState.ticks[key]);
              return `
                <button type="button" class="tick-card paper-p6-card ${ticked ? "is-ticked" : ""}" data-tick-key="${key}" data-should-tick="${item.ok ? "1" : "0"}" aria-label="${item.lbl}">
                  <span class="tick-box paper-p6-box">${ticked ? "✓" : ""}</span>
                  <div class="paper-p6-frame">
                    ${item.svg}
                    <span class="vi-sub" style="text-align:center;margin-top:4px;">${item.vi}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART 7: 4-COLUMN OBJECT STRIP + 4 DESCRIPTION LINES -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 7. Write the object described below.<span class="vi-sub">Phần 7. Chọn đồ vật đúng với mô tả bên dưới.</span></h3>
          <div class="paper-p7-strip">
            <div class="paper-p7-obj"><div><strong>donut</strong><span class="vi-sub">bánh donut</span></div>${SCI_SVG.donut}</div>
            <div class="paper-p7-obj">${SCI_SVG.rectTable}<div><strong>table</strong><span class="vi-sub">cái bàn</span></div></div>
            <div class="paper-p7-obj"><div><strong>pencil</strong><span class="vi-sub">bút chì</span></div>${SCI_SVG.pencil}</div>
            <div class="paper-p7-obj">${SCI_SVG.lemonadeJar}<div><strong>lemonade</strong><span class="vi-sub">nước chanh</span></div></div>
          </div>
          <div class="paper-p7-list">
            ${p7.map(([q, ans, vi], i) => `
              <div class="paper-p7-row ws-row-choice">
                <div class="paper-p7-q">${q}<span class="vi-sub">${vi}</span></div>
                <div class="paper-p7-ans">
                  ${choicePillsHtml(`sca7_${i}`, ["donut", "table", "pencil", "lemonade"], ans)}
                </div>
                <div class="ws-feedback-line hidden paper-fb-full"></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    bindChoicePills(container);
    bindTickCards(container);

    // Bind EN/VN translation toggle button (instant CSS toggle, preserves all answers)
    const viBtn = container.querySelector("#togglePaperViBtn");
    const sheetEl = container.querySelector("#sciPaperSheet");
    if (viBtn && sheetEl) {
      viBtn.addEventListener("click", () => {
        practiceState.showVi = !practiceState.showVi;
        sheetEl.classList.toggle("show-vi", practiceState.showVi);
        viBtn.classList.toggle("is-on", practiceState.showVi);
        viBtn.textContent = practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN";
      });
    }

    // Sync Part 3 top-left number badge when user taps 1/2/3/4
    container.querySelectorAll('.paper-p3-card .touch-pill').forEach((pill) => {
      pill.addEventListener("click", () => {
        const group = pill.closest(".touch-choices");
        const key = group ? group.dataset.choiceKey : "";
        const badge = container.querySelector(`[data-p3-badge="${key}"]`);
        if (badge) badge.textContent = pill.dataset.val;
      });
    });
  }

  function bindPaperViToggle(container, sheetId) {
    const viBtn = container.querySelector("#togglePaperViBtn");
    const sheetEl = container.querySelector(`#${sheetId}`);
    if (viBtn && sheetEl) {
      viBtn.addEventListener("click", () => {
        practiceState.showVi = !practiceState.showVi;
        sheetEl.classList.toggle("show-vi", practiceState.showVi);
        viBtn.classList.toggle("is-on", practiceState.showVi);
        viBtn.textContent = practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN";
      });
    }
  }

  // ==================== ORIGINAL PAPER A: SOCIAL STUDIES (BỐ CỤC GIỐNG ĐỀ GỐC + SVG + EN/VN) ====================
  const SOC_SVG = {
    // Part I (6 pictures)
    city: `<svg viewBox="0 0 130 95" class="soc-svg" aria-label="The city">
      <rect x="2" y="2" width="126" height="91" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="12" y="18" width="26" height="68" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <rect x="44" y="10" width="32" height="76" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <rect x="82" y="24" width="34" height="62" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <g fill="#fff" stroke="#1e293b" stroke-width="1.2">
        <rect x="17" y="24" width="6" height="8"/><rect x="27" y="24" width="6" height="8"/>
        <rect x="17" y="38" width="6" height="8"/><rect x="27" y="38" width="6" height="8"/>
        <rect x="50" y="16" width="7" height="8"/><rect x="63" y="16" width="7" height="8"/>
        <rect x="50" y="30" width="7" height="8"/><rect x="63" y="30" width="7" height="8"/>
        <rect x="50" y="44" width="7" height="8"/><rect x="63" y="44" width="7" height="8"/>
        <rect x="88" y="30" width="8" height="8"/><rect x="102" y="30" width="8" height="8"/>
        <rect x="88" y="44" width="8" height="8"/><rect x="102" y="44" width="8" height="8"/>
      </g>
      <path d="M12 86 H118" stroke="#1e293b" stroke-width="2.5"/>
    </svg>`,
    country: `<svg viewBox="0 0 130 95" class="soc-svg" aria-label="The country">
      <rect x="2" y="2" width="126" height="91" rx="4" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/>
      <circle cx="96" cy="22" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
      <path d="M2 64 Q36 44 74 60 T128 56 V93 H2 Z" fill="#bbf7d0" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Barn -->
      <rect x="16" y="42" width="26" height="22" fill="#fca5a5" stroke="#1e293b" stroke-width="2"/>
      <polygon points="12,42 29,28 46,42" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
      <rect x="25" y="52" width="8" height="12" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Windmill -->
      <path d="M98 62 L102 36 L108 62 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M92 26 L112 46 M112 26 L92 46" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Fence & fields -->
      <path d="M48 72 L120 72 M56 68 v10 M74 68 v10 M92 68 v10 M110 68 v10" stroke="#78350f" stroke-width="2"/>
    </svg>`,
    indoors: `<svg viewBox="0 0 140 95" class="soc-svg" aria-label="Indoors arrow">
      <path d="M4 46 H26 M19 39 L28 46 L19 53" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Left half: living room -->
      <rect x="32" y="6" width="52" height="83" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="40" y="54" width="26" height="18" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="46" y="20" width="16" height="14" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
      <text x="58" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">ROOM</text>
      <!-- Right half: outdoor yard -->
      <rect x="84" y="6" width="50" height="83" fill="#dcfce7" stroke="#1e293b" stroke-width="2"/>
      <circle cx="110" cy="34" r="14" fill="#4ade80" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="107" y="48" width="6" height="24" fill="#92400e"/>
    </svg>`,
    subway: `<svg viewBox="0 0 130 95" class="soc-svg" aria-label="Subway train">
      <rect x="2" y="2" width="126" height="91" rx="4" fill="#f1f5f9" stroke="#1e293b" stroke-width="2"/>
      <path d="M12 84 L58 46 M48 84 L96 46" stroke="#64748b" stroke-width="2.2"/>
      <path d="M28 56 L78 24 H114 V48 L62 72 H28 Z" fill="#fff" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="33" y="46" width="16" height="14" rx="2" fill="#38bdf8" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="58" y="38" width="12" height="12" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="76" y="32" width="12" height="11" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.5"/>
      <circle cx="38" cy="65" r="2.5" fill="#facc15"/>
      <circle cx="48" cy="65" r="2.5" fill="#facc15"/>
    </svg>`,
    outdoors: `<svg viewBox="0 0 140 95" class="soc-svg" aria-label="Outdoors arrow">
      <!-- Left half: living room -->
      <rect x="6" y="6" width="50" height="83" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
      <rect x="14" y="54" width="26" height="18" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="20" y="20" width="16" height="14" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
      <!-- Right half: outdoor yard -->
      <rect x="56" y="6" width="52" height="83" fill="#dcfce7" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="82" cy="34" r="14" fill="#4ade80" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="79" y="48" width="6" height="24" fill="#92400e"/>
      <text x="82" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">YARD</text>
      <path d="M136 62 H114 M121 55 L112 62 L121 69" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    tractor: `<svg viewBox="0 0 130 95" class="soc-svg" aria-label="Farm tractor">
      <rect x="2" y="2" width="126" height="91" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="34" y="22" width="28" height="28" rx="3" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/>
      <rect x="24" y="46" width="66" height="22" rx="4" fill="#22c55e" stroke="#1e293b" stroke-width="2.2"/>
      <rect x="76" y="26" width="6" height="20" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="42" cy="68" r="18" fill="#334155" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="42" cy="68" r="8" fill="#facc15" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="86" cy="74" r="12" fill="#334155" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="86" cy="74" r="5" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/>
    </svg>`,

    // Part II (4 pictures)
    neighborhood: `<svg viewBox="0 0 130 90" class="soc-svg" aria-label="Neighborhood">
      <rect x="2" y="2" width="126" height="86" rx="4" fill="#f0f9ff" stroke="#1e293b" stroke-width="2"/>
      <g stroke="#1e293b" stroke-width="1.8">
        <rect x="12" y="42" width="24" height="24" fill="#fde68a"/><polygon points="9,42 24,28 39,42" fill="#f87171"/>
        <rect x="44" y="34" width="26" height="32" fill="#bbf7d0"/><polygon points="41,34 57,20 73,34" fill="#60a5fa"/>
        <rect x="78" y="44" width="24" height="22" fill="#fbcfe8"/><polygon points="75,44 90,30 105,44" fill="#fb923c"/>
        <rect x="26" y="64" width="24" height="20" fill="#e0e7ff"/><polygon points="23,64 38,52 53,64" fill="#a78bfa"/>
        <rect x="64" y="64" width="24" height="20" fill="#fef08a"/><polygon points="61,64 76,52 91,64" fill="#34d399"/>
      </g>
    </svg>`,
    rules: `<svg viewBox="0 0 130 90" class="soc-svg" aria-label="Rules sign">
      <rect x="2" y="2" width="126" height="86" rx="4" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <rect x="22" y="10" width="86" height="70" rx="4" fill="#fefce8" stroke="#1e293b" stroke-width="2"/>
      <text x="65" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">RULES</text>
      <text x="30" y="40" font-size="8.5" font-weight="700" fill="#334155">• No running</text>
      <text x="30" y="51" font-size="8.5" font-weight="700" fill="#334155">• No food</text>
      <text x="30" y="62" font-size="8.5" font-weight="700" fill="#334155">• No drinks</text>
      <text x="30" y="73" font-size="8.5" font-weight="700" fill="#334155">• No pets</text>
    </svg>`,
    inhabitants: `<svg viewBox="0 0 130 90" class="soc-svg" aria-label="Inhabitants on street">
      <rect x="2" y="2" width="126" height="86" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="10" y="10" width="110" height="30" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- 4 people walking -->
      <g stroke="#1e293b" stroke-width="1.8">
        <circle cx="28" cy="46" r="7" fill="#fde68a"/><rect x="22" y="54" width="12" height="18" rx="3" fill="#60a5fa"/>
        <circle cx="54" cy="48" r="6" fill="#fde68a"/><rect x="49" y="55" width="10" height="16" rx="3" fill="#f472b6"/>
        <circle cx="80" cy="44" r="7" fill="#fde68a"/><rect x="74" y="52" width="12" height="20" rx="3" fill="#34d399"/>
        <circle cx="104" cy="48" r="6" fill="#fde68a"/><rect x="99" y="55" width="10" height="16" rx="3" fill="#fbbf24"/>
      </g>
      <line x1="8" y1="78" x2="122" y2="78" stroke="#64748b" stroke-width="2"/>
    </svg>`,
    neighbors: `<svg viewBox="0 0 130 90" class="soc-svg" aria-label="Neighbors waving">
      <rect x="2" y="2" width="126" height="86" rx="4" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <polygon points="8,36 30,14 52,36" fill="#1e293b"/>
      <rect x="12" y="36" width="36" height="44" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
      <polygon points="78,36 100,14 122,36" fill="#1e293b"/>
      <rect x="82" y="36" width="36" height="44" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
      <!-- Two people waving in middle -->
      <circle cx="56" cy="48" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="51" y="55" width="10" height="22" rx="3" fill="#f43f5e" stroke="#1e293b" stroke-width="1.6"/>
      <circle cx="74" cy="48" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="69" y="55" width="10" height="22" rx="3" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/>
    </svg>`,

    // Part III (5 pictures)
    machines: `<svg viewBox="0 0 110 90" class="soc-svg" aria-label="Industrial machines">
      <rect x="2" y="2" width="106" height="86" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="12" y="18" width="38" height="28" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
      <circle cx="31" cy="32" r="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <rect x="60" y="14" width="36" height="32" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <rect x="68" y="22" width="20" height="10" fill="#38bdf8" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="16" y="56" width="78" height="18" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <circle cx="28" cy="65" r="5" fill="#475569"/><circle cx="55" cy="65" r="5" fill="#475569"/><circle cx="82" cy="65" r="5" fill="#475569"/>
    </svg>`,
    rawMaterials: `<svg viewBox="0 0 110 90" class="soc-svg" aria-label="Raw materials">
      <rect x="2" y="2" width="106" height="86" rx="4" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/>
      <!-- Wood log -->
      <rect x="12" y="14" width="32" height="14" rx="5" fill="#b45309" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Sheep / wool -->
      <circle cx="76" cy="24" r="11" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="86" cy="22" r="5" fill="#1e293b"/>
      <!-- Cotton -->
      <circle cx="28" cy="60" r="10" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="38" cy="56" r="8" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Apple / fruit -->
      <circle cx="78" cy="62" r="12" fill="#ef4444" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M78 50 q4-8 10-4" fill="none" stroke="#15803d" stroke-width="2.4"/>
    </svg>`,
    factory: `<svg viewBox="0 0 110 90" class="soc-svg" aria-label="Factory">
      <rect x="2" y="2" width="106" height="86" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <path d="M14 78 V44 L36 54 V44 L58 54 V44 L80 54 V78 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <rect x="82" y="24" width="12" height="54" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <path d="M84 20 c-6-8 6-14 14-8 c6-4 12 4 4 10" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/>
      <rect x="22" y="60" width="10" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="42" y="60" width="10" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="62" y="60" width="10" height="10" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
    </svg>`,
    factoryWorkers: `<svg viewBox="0 0 110 90" class="soc-svg" aria-label="Factory workers">
      <rect x="2" y="2" width="106" height="86" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <rect x="10" y="62" width="90" height="14" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <!-- 2 workers with hardhats -->
      <circle cx="34" cy="34" r="9" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M24 31 c2-10 18-10 20 0 z" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="24" y="44" width="20" height="18" rx="4" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="76" cy="34" r="9" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/>
      <path d="M66 31 c2-10 18-10 20 0 z" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/>
      <rect x="66" y="44" width="20" height="18" rx="4" fill="#3b82f6" stroke="#1e293b" stroke-width="1.8"/>
    </svg>`,
    manufactured: `<svg viewBox="0 0 110 90" class="soc-svg" aria-label="Manufactured products">
      <rect x="2" y="2" width="106" height="86" rx="4" fill="#fffbeb" stroke="#1e293b" stroke-width="2"/>
      <!-- Milk carton -->
      <rect x="14" y="24" width="24" height="44" fill="#fff" stroke="#1e293b" stroke-width="2"/>
      <polygon points="14,24 26,12 38,24" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/>
      <text x="26" y="48" text-anchor="middle" font-size="7" font-weight="900" fill="#0f172a">MILK</text>
      <!-- Cheese wedge -->
      <polygon points="48,68 94,68 78,42" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
      <circle cx="72" cy="58" r="3" fill="#ca8a04"/><circle cx="82" cy="62" r="2.5" fill="#ca8a04"/>
      <!-- Can -->
      <rect x="54" y="14" width="32" height="20" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
    </svg>`,

    // Part V (6 good/bad neighbors)
    helpEachOther: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Help each other">
      <circle cx="46" cy="28" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="36" y="40" width="20" height="28" rx="4" fill="#60a5fa" stroke="#1e293b" stroke-width="2"/>
      <line x1="30" y1="78" x2="54" y2="42" stroke="#78350f" stroke-width="3"/>
      <circle cx="96" cy="28" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="86" y="40" width="20" height="28" rx="4" fill="#34d399" stroke="#1e293b" stroke-width="2"/>
      <circle cx="72" cy="64" r="14" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
    </svg>`,
    shareThings: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Share things">
      <circle cx="38" cy="30" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="28" y="42" width="20" height="32" rx="4" fill="#a78bfa" stroke="#1e293b" stroke-width="2"/>
      <circle cx="102" cy="30" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="92" y="42" width="20" height="32" rx="4" fill="#fbbf24" stroke="#1e293b" stroke-width="2"/>
      <rect x="56" y="48" width="28" height="20" rx="4" fill="#f43f5e" stroke="#1e293b" stroke-width="2"/>
      <line x1="70" y1="48" x2="70" y2="68" stroke="#fde047" stroke-width="3"/>
    </svg>`,
    shoutAtEachOther: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Shout at each other">
      <circle cx="42" cy="38" r="14" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <circle cx="48" cy="42" r="5" fill="#ef4444" stroke="#1e293b" stroke-width="1.5"/>
      <path d="M58 34 L76 26 M58 40 L78 40 M58 46 L76 54" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="102" cy="40" r="13" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <path d="M96 46 q6-4 12 0" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="30" y="54" width="24" height="30" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <rect x="90" y="55" width="24" height="29" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
    </svg>`,
    celebrateParties: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Celebrate parties together">
      <rect x="18" y="8" width="104" height="16" rx="4" fill="#fef08a" stroke="#1e293b" stroke-width="1.6"/>
      <text x="70" y="19" text-anchor="middle" font-size="8.5" font-weight="900" fill="#be185d">HAPPY BIRTHDAY</text>
      <circle cx="38" cy="44" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/>
      <circle cx="102" cy="44" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/>
      <rect x="50" y="54" width="40" height="24" rx="4" fill="#fbcfe8" stroke="#1e293b" stroke-width="2"/>
      <line x1="60" y1="44" x2="60" y2="54" stroke="#ef4444" stroke-width="2.5"/>
      <line x1="70" y1="42" x2="70" y2="54" stroke="#3b82f6" stroke-width="2.5"/>
      <line x1="80" y1="44" x2="80" y2="54" stroke="#22c55e" stroke-width="2.5"/>
    </svg>`,
    botherEachOther: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Bother each other">
      <circle cx="42" cy="34" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="32" y="46" width="20" height="28" rx="4" fill="#fca5a5" stroke="#1e293b" stroke-width="2"/>
      <circle cx="96" cy="34" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="86" y="46" width="20" height="28" rx="4" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <path d="M56 36 L82 48 M82 36 L56 48" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    lookAfterPublic: `<svg viewBox="0 0 140 95" class="sci-svg-habit" aria-label="Look after public spaces">
      <polygon points="28,44 64,44 58,86 34,86" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <circle cx="94" cy="30" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="84" y="42" width="20" height="26" rx="4" fill="#34d399" stroke="#1e293b" stroke-width="2"/>
      <line x1="84" y1="48" x2="52" y2="42" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="48" cy="40" r="5" fill="#94a3b8" stroke="#1e293b" stroke-width="1.5"/>
    </svg>`,

    // Part VI (6 items)
    cotton: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Cotton"><circle cx="32" cy="28" r="12" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="52" cy="26" r="12" fill="#fff" stroke="#1e293b" stroke-width="2"/><circle cx="42" cy="38" r="11" fill="#fff" stroke="#1e293b" stroke-width="2"/><line x1="42" y1="48" x2="42" y2="70" stroke="#15803d" stroke-width="3"/></svg>`,
    cannedFish: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Canned fish"><ellipse cx="42" cy="24" rx="28" ry="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/><path d="M14 24 v28 c0 6 12 10 28 10 s28-4 28-10 v-28" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><ellipse cx="40" cy="42" rx="11" ry="6" fill="#38bdf8" stroke="#1e293b" stroke-width="1.6"/><polygon points="51,42 58,37 58,47" fill="#38bdf8" stroke="#1e293b" stroke-width="1.5"/></svg>`,
    scarf: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Wool scarf"><path d="M22 22 c0-8 40-8 40 0 c0 8-40 8-40 0 z" fill="#f9a8d4" stroke="#1e293b" stroke-width="2"/><rect x="24" y="26" width="14" height="36" rx="4" fill="#f472b6" stroke="#1e293b" stroke-width="2"/><rect x="46" y="26" width="14" height="32" rx="4" fill="#f472b6" stroke="#1e293b" stroke-width="2"/></svg>`,
    milkCarton: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Milk carton"><rect x="24" y="22" width="36" height="46" fill="#fff" stroke="#1e293b" stroke-width="2"/><polygon points="24,22 42,8 60,22" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/><text x="42" y="42" text-anchor="middle" font-size="10" font-weight="900" fill="#0f172a">MILK</text></svg>`,
    orange: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Orange"><circle cx="42" cy="42" r="24" fill="#fb923c" stroke="#1e293b" stroke-width="2"/><path d="M42 18 q8-10 16-4 q-6 8-16 4 z" fill="#22c55e" stroke="#1e293b" stroke-width="1.6"/></svg>`,
    woodLogs: `<svg viewBox="0 0 85 75" class="soc-svg-sm" aria-label="Wood logs"><rect x="14" y="34" width="54" height="16" rx="6" fill="#b45309" stroke="#1e293b" stroke-width="2"/><rect x="20" y="20" width="46" height="16" rx="6" fill="#d97706" stroke="#1e293b" stroke-width="2"/><circle cx="20" cy="42" r="6" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/></svg>`
  };

  function renderSocialPaperA(container) {
    const bank1 = ["the city", "tractor", "outdoors", "subway", "indoors", "the country"];
    const p1 = [
      { num: 1, svg: SOC_SVG.city, ans: "the city", vi: "thành phố" },
      { num: 2, svg: SOC_SVG.country, ans: "the country", vi: "nông thôn" },
      { num: 3, svg: SOC_SVG.indoors, ans: "indoors", vi: "trong nhà" },
      { num: 4, svg: SOC_SVG.subway, ans: "subway", vi: "tàu điện ngầm" },
      { num: 5, svg: SOC_SVG.outdoors, ans: "outdoors", vi: "ngoài trời" },
      { num: 6, svg: SOC_SVG.tractor, ans: "tractor", vi: "máy kéo" }
    ];
    const p2 = [
      { num: 1, svg: SOC_SVG.neighborhood, opts: ["neighborhood", "inhabitants"], ans: "neighborhood", vi: "khu phố" },
      { num: 2, svg: SOC_SVG.rules, opts: ["neighbors", "rules"], ans: "rules", vi: "nội quy" },
      { num: 3, svg: SOC_SVG.inhabitants, opts: ["neighborhood", "inhabitants"], ans: "inhabitants", vi: "cư dân" },
      { num: 4, svg: SOC_SVG.neighbors, opts: ["neighbors", "rules"], ans: "neighbors", vi: "hàng xóm" }
    ];
    const bank3 = ["raw materials", "factory", "machines", "manufactured products", "factory workers"];
    const p3 = [
      { svg: SOC_SVG.machines, ans: "machines", vi: "máy móc" },
      { svg: SOC_SVG.rawMaterials, ans: "raw materials", vi: "nguyên liệu thô" },
      { svg: SOC_SVG.factory, ans: "factory", vi: "nhà máy" },
      { svg: SOC_SVG.factoryWorkers, ans: "factory workers", vi: "công nhân nhà máy" },
      { svg: SOC_SVG.manufactured, ans: "manufactured products", vi: "sản phẩm chế biến" }
    ];
    const p4 = [
      ["1. People in the country drive cars, trucks and _______________.", ["a. tractors", "b. taxis", "c. subway"], "a. tractors", "1. Người ở nông thôn lái ô tô, xe tải và ___."],
      ["2. People in the country work _______________.", ["a. in offices", "b. outdoors", "c. indoors"], "b. outdoors", "2. Người ở nông thôn làm việc ___."],
      ["3. People in _______________ live far apart from each other.", ["a. the country", "b. the city", "c. apartment buildings"], "a. the country", "3. Người ở ___ sống cách xa nhau."],
      ["4. People _______________ live close together.", ["a. in the city", "b. in the country", "c. on farms"], "a. in the city", "4. Người ___ sống gần sát nhau."],
      ["5. People in the city work _______________.", ["a. indoors", "b. on farms", "c. outdoors"], "a. indoors", "5. Người ở thành phố làm việc ___."],
      ["6. People in the city take _______________ and the subway.", ["a. taxis", "b. trucks", "c. tractors"], "a. taxis", "6. Người ở thành phố đi ___ và tàu điện ngầm."],
      ["7. Office workers use _______________.", ["a. taxis", "b. computers", "c. tractors"], "b. computers", "7. Nhân viên văn phòng sử dụng ___."],
      ["8. On a farm, people raise _______________.", ["a. subway", "b. vegetables", "c. animals"], "c. animals", "8. Ở nông trại, mọi người nuôi ___ (raise = nuôi)."],
      ["9. The _______________ train travels underground.", ["a. subway", "b. car", "c. tractors"], "a. subway", "9. Tàu ___ chạy dưới lòng đất."],
      ["10. On a farm, people grow their own _______________.", ["a. animals", "b. computers", "c. vegetables"], "c. vegetables", "10. Ở nông trại, mọi người tự trồng ___ (grow = trồng)."],
      ["11. _______________ are materials found in nature.", ["a. Raw materials", "b. Machines", "c. Factory"], "a. Raw materials", "11. ___ là nguyên liệu tìm thấy trong tự nhiên."],
      ["12. _______________ are made from raw materials such as wood, fruits and metal.", ["a. Manufactured products", "b. Cotton", "c. Machines"], "a. Manufactured products", "12. ___ được làm ra từ nguyên liệu thô như gỗ, trái cây và kim loại."],
      ["13. _______________ is transformed in factories into cotton thread.", ["a. Cotton", "b. Factory workers", "c. Factory"], "a. Cotton", "13. ___ được biến đổi trong nhà máy thành sợi bông."]
    ];
    const p5 = [
      { svg: SOC_SVG.helpEachOther, lbl: "help each other", vi: "giúp đỡ lẫn nhau", ok: true },
      { svg: SOC_SVG.shareThings, lbl: "share things", vi: "chia sẻ đồ đạc", ok: true },
      { svg: SOC_SVG.shoutAtEachOther, lbl: "shout at each other", vi: "quát mắng nhau", ok: false },
      { svg: SOC_SVG.celebrateParties, lbl: "celebrate parties together", vi: "cùng tổ chức tiệc", ok: true },
      { svg: SOC_SVG.botherEachOther, lbl: "bother each other", vi: "làm phiền nhau", ok: false },
      { svg: SOC_SVG.lookAfterPublic, lbl: "look after public spaces", vi: "giữ gìn nơi công cộng", ok: true }
    ];
    const p6 = [
      { svg: SOC_SVG.cotton, lbl: "Cotton", vi: "Bông tự nhiên", ans: "raw materials" },
      { svg: SOC_SVG.milkCarton, lbl: "Milk carton", vi: "Hộp sữa", ans: "manufactured products" },
      { svg: SOC_SVG.cannedFish, lbl: "Canned fish", vi: "Cá đóng hộp", ans: "manufactured products" },
      { svg: SOC_SVG.orange, lbl: "Orange", vi: "Quả cam", ans: "raw materials" },
      { svg: SOC_SVG.scarf, lbl: "Wool scarf", vi: "Khăn len", ans: "manufactured products" },
      { svg: SOC_SVG.woodLogs, lbl: "Wood", vi: "Khúc gỗ", ans: "raw materials" }
    ];

    container.innerHTML = `
      <div class="paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="socPaperSheet">
        <div class="paper-exam-header">
          <div style="font-size:0.86rem;font-weight:700;color:#475569;margin-bottom:4px;">The Asian International School • Social Studies – Starters 2</div>
          <div class="paper-header-top">
            <div class="paper-exam-title">SOCIAL STUDIES 2 – REVIEW FOR FINAL TERM 1</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Khoa học Xã hội 2</div>
          <div class="paper-exam-meta">
            <span><strong>Name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <!-- PART I: WORD BANK + 3x2 GRID OF PICTURES -->
        <div class="paper-part">
          <h3 class="paper-part-title">I – Describe what each picture shows. Choose your answer from the box.<span class="vi-sub">Phần I – Chọn từ trong khung mô tả đúng mỗi bức tranh.</span></h3>
          <div class="paper-wordbank paper-wordbank-wide">
            <span>the city<em class="vi-sub">thành phố</em></span>
            <span>tractor<em class="vi-sub">máy kéo</em></span>
            <span>outdoors<em class="vi-sub">ngoài trời</em></span>
            <span>subway<em class="vi-sub">tàu điện ngầm</em></span>
            <span>indoors<em class="vi-sub">trong nhà</em></span>
            <span>the country<em class="vi-sub">nông thôn</em></span>
          </div>
          <div class="paper-p6-grid">
            ${p1.map((item, i) => `
              <div class="paper-p2-col ws-row-choice">
                <div style="align-self:flex-start;font-weight:900;">${item.num}.</div>
                ${item.svg}
                <span class="vi-sub">${item.vi}</span>
                ${choicePillsHtml(`ssa1_${i}`, bank1, item.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART II: 4-COLUMN HORIZONTAL ROW + VERTICAL CIRCLE OPTIONS -->
        <div class="paper-part">
          <h3 class="paper-part-title">II – Circle the word that the picture shows.<span class="vi-sub">Phần II – Khoanh từ đúng với bức tranh.</span></h3>
          <div class="paper-p3-grid">
            ${p2.map((item, i) => {
              const key = `ssa2_${i}`;
              const sel = practiceState.selections[key] || "";
              return `
                <div class="paper-p2-col ws-row-choice">
                  <div style="align-self:flex-start;font-weight:900;">${item.num}.</div>
                  ${item.svg}
                  <span class="vi-sub">${item.vi}</span>
                  <div class="touch-choices" style="flex-direction:column;width:100%;" data-choice-key="${key}" data-expected="${item.ans}">
                    ${item.opts.map((o) => `
                      <button type="button" class="touch-pill paper-ab-opt ${sel === o ? "selected" : ""}" data-val="${o}">${o}</button>
                    `).join("")}
                  </div>
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART III: 5 WORD BOXES + 5-COLUMN PICTURE ROW -->
        <div class="paper-part">
          <h3 class="paper-part-title">III – Match the words to the pictures.<span class="vi-sub">Phần III – Nối từ đúng với 5 bức tranh bên dưới.</span></h3>
          <div class="paper-wordbank paper-wordbank-wide">
            <span>raw materials<em class="vi-sub">nguyên liệu thô</em></span>
            <span>factory<em class="vi-sub">nhà máy</em></span>
            <span>machines<em class="vi-sub">máy móc</em></span>
            <span>manufactured products<em class="vi-sub">sản phẩm chế biến</em></span>
            <span>factory workers<em class="vi-sub">công nhân</em></span>
          </div>
          <div class="paper-p2-grid">
            ${p3.map((item, i) => `
              <div class="paper-p2-col ws-row-choice">
                ${item.svg}
                <span class="vi-sub">${item.vi}</span>
                ${choicePillsHtml(`ssa3_${i}`, bank3, item.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART IV: 13 MCQs -->
        <div class="paper-part">
          <h3 class="paper-part-title">IV – Read and analyze. Circle the letter of the correct answer.<span class="vi-sub">Phần IV – Đọc và khoanh chữ cái trước đáp án đúng (13 câu).</span></h3>
          <div class="paper-p4-list">
            ${p4.map(([q, opts, ans, vi], i) => {
              const key = `ssa4_${i}`;
              const sel = practiceState.selections[key] || "";
              return `
                <div class="paper-p4-item ws-row-choice">
                  <div class="paper-p4-q">${q}<span class="vi-sub">${vi}</span></div>
                  <div class="touch-choices paper-ab-row" data-choice-key="${key}" data-expected="${ans}">
                    ${opts.map((o) => `
                      <button type="button" class="touch-pill paper-ab-opt ${sel === o ? "selected" : ""}" data-val="${o}">${o}</button>
                    `).join("")}
                  </div>
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART V: 3x2 GOOD NEIGHBORS TICK CARDS -->
        <div class="paper-part">
          <h3 class="paper-part-title">V – Tick (✓) the pictures that show good neighbors.<span class="vi-sub">Phần V – Đánh dấu (✓) vào các bức tranh thể hiện hàng xóm tốt.</span></h3>
          <div class="paper-p6-grid">
            ${p5.map((item, i) => {
              const key = `ssa5_${i}`;
              const ticked = Boolean(practiceState.ticks[key]);
              return `
                <button type="button" class="tick-card paper-p6-card ${ticked ? "is-ticked" : ""}" data-tick-key="${key}" data-should-tick="${item.ok ? "1" : "0"}" aria-label="${item.lbl}">
                  <span class="tick-box paper-p6-box">${ticked ? "✓" : ""}</span>
                  <div class="paper-p6-frame">
                    ${item.svg}
                    <div style="text-align:center;font-size:0.82rem;font-weight:800;margin-top:4px;color:#0f172a;">${item.lbl}</div>
                    <span class="vi-sub" style="text-align:center;">${item.vi}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART VI: 2-COLUMN CLASSIFY RAW MATERIALS VS MANUFACTURED PRODUCTS -->
        <div class="paper-part">
          <h3 class="paper-part-title">VI – Match the pictures to the correct box: raw materials or manufactured products.<span class="vi-sub">Phần VI – Phân loại nguyên liệu thô (raw materials) hay sản phẩm chế biến (manufactured products).</span></h3>
          <div class="paper-p5-grid">
            ${p6.map((item, i) => `
              <div class="paper-p2-col ws-row-choice" style="flex-direction:row;justify-content:space-between;padding:10px 12px;">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${item.svg}
                  <div><strong>${item.lbl}</strong><span class="vi-sub">${item.vi}</span></div>
                </div>
                ${choicePillsHtml(`ssa6_${i}`, ["raw materials", "manufactured products"], item.ans)}
                <div class="ws-feedback-line hidden paper-fb-full"></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    bindChoicePills(container);
    bindTickCards(container);
    bindPaperViToggle(container, "socPaperSheet");
  }

  // ==================== ORIGINAL PAPER A: LISTENING (BỐ CỤC GIỐNG ĐỀ GỐC + SVG + TÔ MÀU TRỰC TIẾP + EN/VN) ====================
  const LIS_SVG = {
    // Part 1: 18 crisp SVG pictures
    drum: `<svg viewBox="0 0 110 75" class="lis-svg"><ellipse cx="55" cy="24" rx="30" ry="9" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/><path d="M25 24 v28 c0 5 13 9 30 9 s30-4 30-9 v-28" fill="#fca5a5" stroke="#1e293b" stroke-width="2"/><path d="M25 28 L40 56 L55 32 L70 56 L85 28" fill="none" stroke="#1e293b" stroke-width="1.6"/><line x1="28" y1="10" x2="66" y2="24" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/><line x1="82" y1="10" x2="44" y2="24" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    bus: `<svg viewBox="0 0 110 75" class="lis-svg"><rect x="14" y="16" width="76" height="38" rx="6" fill="#fde047" stroke="#1e293b" stroke-width="2"/><rect x="20" y="22" width="14" height="12" rx="2" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.5"/><rect x="38" y="22" width="14" height="12" rx="2" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.5"/><rect x="56" y="22" width="14" height="12" rx="2" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.5"/><rect x="74" y="22" width="12" height="14" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.5"/><circle cx="32" cy="56" r="9" fill="#334155" stroke="#1e293b" stroke-width="2"/><circle cx="74" cy="56" r="9" fill="#334155" stroke="#1e293b" stroke-width="2"/></svg>`,
    tub: `<svg viewBox="0 0 110 75" class="lis-svg"><path d="M18 26 h74 l-6 30 c-2 6-10 8-31 8 s-29-2-31-8 z" fill="#fff" stroke="#1e293b" stroke-width="2.2"/><ellipse cx="55" cy="26" rx="37" ry="6" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/><line x1="32" y1="62" x2="28" y2="69" stroke="#1e293b" stroke-width="3"/><line x1="78" y1="62" x2="82" y2="69" stroke="#1e293b" stroke-width="3"/></svg>`,
    bones: `<svg viewBox="0 0 110 75" class="lis-svg"><g fill="#fff" stroke="#1e293b" stroke-width="2"><path d="M22 22 c-5-5-12 2-6 7 c-6 5 1 12 6 7 h24 c5 5 12-2 6-7 c6-5-1-12-6-7 z"/><path d="M56 42 c-5-5-12 2-6 7 c-6 5 1 12 6 7 h24 c5 5 12-2 6-7 c6-5-1-12-6-7 z"/></g></svg>`,
    kite: `<svg viewBox="0 0 110 75" class="lis-svg"><polygon points="48,8 70,28 48,54 26,28" fill="#fef08a" stroke="#1e293b" stroke-width="2"/><line x1="48" y1="8" x2="48" y2="54" stroke="#1e293b" stroke-width="1.6"/><line x1="26" y1="28" x2="70" y2="28" stroke="#1e293b" stroke-width="1.6"/><path d="M48 54 Q66 64 88 50" fill="none" stroke="#1e293b" stroke-width="1.8"/><polygon points="68,54 74,58 68,62" fill="#f43f5e"/><polygon points="80,50 86,54 80,58" fill="#3b82f6"/></svg>`,
    notes: `<svg viewBox="0 0 110 75" class="lis-svg"><g stroke="#64748b" stroke-width="1.3"><line x1="12" y1="20" x2="98" y2="20"/><line x1="12" y1="30" x2="98" y2="30"/><line x1="12" y1="40" x2="98" y2="40"/><line x1="12" y1="50" x2="98" y2="50"/></g><circle cx="34" cy="48" r="6" fill="#0f172a"/><line x1="40" y1="48" x2="40" y2="18" stroke="#0f172a" stroke-width="2.5"/><circle cx="72" cy="42" r="6" fill="#0f172a"/><line x1="78" y1="42" x2="78" y2="14" stroke="#0f172a" stroke-width="2.5"/><line x1="40" y1="18" x2="78" y2="14" stroke="#0f172a" stroke-width="4"/></svg>`,
    nose: `<svg viewBox="0 0 110 75" class="lis-svg"><path d="M56 10 Q56 26 42 40 Q56 44 54 54 Q52 62 66 66" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/><circle cx="62" cy="24" r="3" fill="#1e293b"/><path d="M18 38 H36 M30 33 L37 38 L30 43" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    cupcake: `<svg viewBox="0 0 110 75" class="lis-svg"><polygon points="34,42 76,42 68,68 42,68" fill="#fde68a" stroke="#1e293b" stroke-width="2"/><path d="M30 42 c0-14 14-18 25-26 c11 8 25 12 25 26 z" fill="#fbcfe8" stroke="#1e293b" stroke-width="2"/><circle cx="55" cy="14" r="4.5" fill="#ef4444" stroke="#1e293b" stroke-width="1.4"/></svg>`,
    plate: `<svg viewBox="0 0 110 75" class="lis-svg"><ellipse cx="55" cy="38" rx="42" ry="22" fill="#fff" stroke="#1e293b" stroke-width="2.2"/><ellipse cx="55" cy="38" rx="28" ry="13" fill="#f8fafc" stroke="#64748b" stroke-width="1.6"/></svg>`,
    pool: `<svg viewBox="0 0 110 75" class="lis-svg"><path d="M18 42 c0-16 20-26 44-24 c24 2 34 14 30 28 c-4 14-24 20-48 18 c-18-2-26-10-26-22 z" fill="#bae6fd" stroke="#1e293b" stroke-width="2"/><polygon points="62,24 84,12 92,16 70,28" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/></svg>`,
    whale: `<svg viewBox="0 0 110 75" class="lis-svg"><path d="M22 46 c0-16 14-24 30-24 c16 0 24 8 30 16 c6-8 14-12 18-6 c-2 8-8 12-12 14 c4 6 0 12-6 10 c-8 6-20 8-34 8 c-16 0-26-6-26-18 z" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/><circle cx="38" cy="40" r="2.5" fill="#1e293b"/><path d="M46 22 v-10 M46 12 q-6-4-10 2 M46 12 q6-4 10 2" fill="none" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/></svg>`,
    hole: `<svg viewBox="0 0 110 75" class="lis-svg"><ellipse cx="56" cy="56" rx="30" ry="10" fill="#78350f" stroke="#1e293b" stroke-width="2"/><path d="M26 52 Q56 36 86 52" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/><line x1="32" y1="12" x2="54" y2="48" stroke="#92400e" stroke-width="3.2"/><polygon points="50,44 60,42 58,56 48,54" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/></svg>`,
    rose: `<svg viewBox="0 0 110 75" class="lis-svg"><circle cx="55" cy="30" r="18" fill="#fda4af" stroke="#be123c" stroke-width="2"/><path d="M47 26 c4-6 14-6 16 2 c2 6-6 10-12 8 c-4-2-6-6-4-10 z" fill="#fb7185" stroke="#be123c" stroke-width="1.6"/><line x1="55" y1="48" x2="55" y2="70" stroke="#15803d" stroke-width="3"/><ellipse cx="44" cy="58" rx="9" ry="4" transform="rotate(-25 44 58)" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/></svg>`,
    slide: `<svg viewBox="0 0 110 75" class="lis-svg"><line x1="76" y1="14" x2="76" y2="66" stroke="#1e293b" stroke-width="3"/><line x1="88" y1="18" x2="88" y2="66" stroke="#1e293b" stroke-width="3"/><line x1="76" y1="28" x2="88" y2="28" stroke="#1e293b" stroke-width="2"/><line x1="76" y1="42" x2="88" y2="42" stroke="#1e293b" stroke-width="2"/><line x1="76" y1="56" x2="88" y2="56" stroke="#1e293b" stroke-width="2"/><path d="M76 16 L24 62 L32 66 L80 22 Z" fill="#facc15" stroke="#1e293b" stroke-width="2"/></svg>`,
    wakeUp: `<svg viewBox="0 0 110 75" class="lis-svg"><rect x="18" y="38" width="74" height="28" rx="4" fill="#e0f2fe" stroke="#1e293b" stroke-width="2"/><circle cx="55" cy="26" r="11" fill="#fde68a" stroke="#1e293b" stroke-width="2"/><path d="M44 36 L30 16 M66 36 L80 16" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="25" r="1.8" fill="#1e293b"/><circle cx="59" cy="25" r="1.8" fill="#1e293b"/></svg>`,
    rope: `<svg viewBox="0 0 110 75" class="lis-svg"><path d="M22 60 Q40 44 55 38 T88 16" fill="none" stroke="#b45309" stroke-width="8" stroke-linecap="round"/><path d="M22 60 Q40 44 55 38 T88 16" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/></svg>`,
    baseball: `<svg viewBox="0 0 110 75" class="lis-svg"><line x1="22" y1="58" x2="78" y2="16" stroke="#b45309" stroke-width="7" stroke-linecap="round"/><circle cx="76" cy="52" r="12" fill="#fff" stroke="#1e293b" stroke-width="2"/><path d="M68 46 q8 6 0 12 M84 46 q-8 6 0 12" fill="none" stroke="#ef4444" stroke-width="1.6"/></svg>`,
    pot: `<svg viewBox="0 0 110 75" class="lis-svg"><rect x="28" y="26" width="54" height="36" rx="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/><ellipse cx="55" cy="26" rx="27" ry="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/><circle cx="55" cy="18" r="4" fill="#1e293b"/><path d="M28 34 h-8 v8 h8 M82 34 h8 v8 h-8" fill="none" stroke="#1e293b" stroke-width="2.4"/></svg>`,

    // Part 2: 8 scenes
    bowling: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><g fill="#fff" stroke="#1e293b" stroke-width="1.8"><ellipse cx="38" cy="40" rx="7" ry="18"/><ellipse cx="56" cy="34" rx="7" ry="18"/><ellipse cx="76" cy="32" rx="7" ry="18"/><ellipse cx="96" cy="34" rx="7" ry="18"/><ellipse cx="114" cy="40" rx="7" ry="18"/></g><circle cx="76" cy="64" r="18" fill="#1e293b"/><circle cx="71" cy="58" r="2.2" fill="#fff"/><circle cx="78" cy="56" r="2.2" fill="#fff"/><circle cx="75" cy="63" r="2.2" fill="#fff"/></svg>`,
    feedBird: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/><ellipse cx="82" cy="70" rx="44" ry="16" fill="#d97706" stroke="#1e293b" stroke-width="2"/><circle cx="48" cy="32" r="14" fill="#60a5fa" stroke="#1e293b" stroke-width="2"/><polygon points="62,32 76,36 62,40" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/><circle cx="82" cy="56" r="9" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/><circle cx="102" cy="58" r="9" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/></svg>`,
    hoop: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><rect x="30" y="10" width="90" height="52" rx="6" fill="#fff" stroke="#1e293b" stroke-width="2.2"/><rect x="58" y="34" width="34" height="22" fill="none" stroke="#ef4444" stroke-width="2"/><ellipse cx="75" cy="56" rx="18" ry="5" fill="none" stroke="#ea580c" stroke-width="3"/><path d="M58 58 L64 86 H86 L92 58 M64 58 L84 84 M86 58 L66 84" fill="none" stroke="#64748b" stroke-width="1.6"/></svg>`,
    climbTree: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f0fdf4" stroke="#1e293b" stroke-width="2"/><circle cx="75" cy="32" r="28" fill="#86efac" stroke="#15803d" stroke-width="2"/><rect x="68" y="48" width="14" height="42" fill="#92400e" stroke="#1e293b" stroke-width="1.8"/><circle cx="52" cy="34" r="8" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/><circle cx="96" cy="52" r="8" fill="#fde68a" stroke="#1e293b" stroke-width="1.8"/></svg>`,
    stayHome: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><polygon points="24,42 75,10 126,42" fill="#fca5a5" stroke="#1e293b" stroke-width="2.2"/><rect x="34" y="42" width="82" height="44" fill="#fef3c7" stroke="#1e293b" stroke-width="2.2"/><circle cx="54" cy="58" r="8" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/><circle cx="75" cy="62" r="7" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/><circle cx="96" cy="58" r="8" fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/></svg>`,
    heat: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#fffbeb" stroke="#1e293b" stroke-width="2"/><circle cx="114" cy="24" r="14" fill="#facc15" stroke="#ea580c" stroke-width="2"/><circle cx="62" cy="48" r="18" fill="#fde68a" stroke="#1e293b" stroke-width="2"/><circle cx="56" cy="44" r="2.2" fill="#1e293b"/><circle cx="68" cy="44" r="2.2" fill="#1e293b"/><path d="M55 56 q7-5 14 0" fill="none" stroke="#1e293b" stroke-width="2"/><circle cx="38" cy="46" r="3" fill="#38bdf8"/><circle cx="86" cy="52" r="3" fill="#38bdf8"/><circle cx="42" cy="62" r="3" fill="#38bdf8"/></svg>`,
    beehive: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#fefce8" stroke="#1e293b" stroke-width="2"/><ellipse cx="64" cy="34" rx="22" ry="10" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/><ellipse cx="64" cy="48" rx="26" ry="11" fill="#facc15" stroke="#1e293b" stroke-width="1.8"/><ellipse cx="64" cy="62" rx="22" ry="10" fill="#eab308" stroke="#1e293b" stroke-width="1.8"/><circle cx="64" cy="54" r="6" fill="#451a03"/><ellipse cx="106" cy="34" rx="9" ry="6" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/><ellipse cx="112" cy="60" rx="9" ry="6" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/></svg>`,
    roostBird: `<svg viewBox="0 0 150 95" class="lis-svg-p2"><rect x="2" y="2" width="146" height="91" rx="4" fill="#f0f9ff" stroke="#1e293b" stroke-width="2"/><line x1="18" y1="74" x2="132" y2="74" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><ellipse cx="75" cy="48" rx="20" ry="22" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/><circle cx="75" cy="26" r="13" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/><circle cx="70" cy="24" r="2.2" fill="#1e293b"/><polygon points="75,28 84,31 75,34" fill="#f97316" stroke="#1e293b" stroke-width="1.4"/></svg>`,

    // Part 3: Joe & Rosa talking
    kidsTalking: `<svg viewBox="0 0 160 110" class="lis-svg-kids" aria-label="Boy and girl talking">
      <rect x="2" y="2" width="156" height="106" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- Boy -->
      <circle cx="52" cy="32" r="14" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <rect x="40" y="48" width="24" height="30" rx="5" fill="#60a5fa" stroke="#1e293b" stroke-width="2"/>
      <line x1="46" y1="78" x2="46" y2="98" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="58" y1="78" x2="58" y2="98" stroke="#1e293b" stroke-width="3.5"/>
      <!-- Girl (Rosa) -->
      <circle cx="110" cy="32" r="14" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
      <polygon points="110,48 92,82 128,82" fill="#f9a8d4" stroke="#1e293b" stroke-width="2"/>
      <line x1="104" y1="82" x2="104" y2="98" stroke="#1e293b" stroke-width="3.5"/>
      <line x1="116" y1="82" x2="116" y2="98" stroke="#1e293b" stroke-width="3.5"/>
    </svg>`
  };

  function renderListeningPaperA(container) {
    const p1 = [
      { id: "la1_0", num: 1, opts: [{ val: "drum", svg: LIS_SVG.drum, vi: "cái trống" }, { val: "bus", svg: LIS_SVG.bus, vi: "xe buýt" }, { val: "tub", svg: LIS_SVG.tub, vi: "bồn tắm" }], ans: "drum" },
      { id: "la1_1", num: 2, opts: [{ val: "bones", svg: LIS_SVG.bones, vi: "xương" }, { val: "kite", svg: LIS_SVG.kite, vi: "cái diều" }, { val: "notes", svg: LIS_SVG.notes, vi: "nốt nhạc" }], ans: "kite" },
      { id: "la1_2", num: 3, opts: [{ val: "nose", svg: LIS_SVG.nose, vi: "cái mũi" }, { val: "cupcake", svg: LIS_SVG.cupcake, vi: "bánh cupcake" }, { val: "plate", svg: LIS_SVG.plate, vi: "cái đĩa" }], ans: "plate" },
      { id: "la1_3", num: 4, opts: [{ val: "pool", svg: LIS_SVG.pool, vi: "hồ bơi" }, { val: "whale", svg: LIS_SVG.whale, vi: "cá voi" }, { val: "hole", svg: LIS_SVG.hole, vi: "cái hố" }], ans: "hole" },
      { id: "la1_4", num: 5, opts: [{ val: "rose", svg: LIS_SVG.rose, vi: "hoa hồng" }, { val: "slide", svg: LIS_SVG.slide, vi: "cầu trượt" }, { val: "wake up", svg: LIS_SVG.wakeUp, vi: "thức dậy" }], ans: "slide" },
      { id: "la1_5", num: 6, opts: [{ val: "rope", svg: LIS_SVG.rope, vi: "dây thừng" }, { val: "baseball", svg: LIS_SVG.baseball, vi: "bóng chày" }, { val: "pot", svg: LIS_SVG.pot, vi: "cái nồi" }], ans: "rope" }
    ];

    const p2Pics = [
      { id: "la2_0", svg: LIS_SVG.bowling, vi: "Bóng bowling làm đổ chai", ans: "8" },
      { id: "la2_1", svg: LIS_SVG.feedBird, vi: "Chim mẹ mớm mồi chim con", ans: "1" },
      { id: "la2_2", svg: LIS_SVG.hoop, vi: "Vòng rổ bóng rổ", ans: "2" },
      { id: "la2_3", svg: LIS_SVG.climbTree, vi: "Các bạn nhỏ trèo cây", ans: "7" },
      { id: "la2_4", svg: LIS_SVG.stayHome, vi: "Gia đình ở trong nhà", ans: "6" },
      { id: "la2_5", svg: LIS_SVG.heat, vi: "Trời nắng nóng đổ mồ hôi", ans: "3" },
      { id: "la2_6", svg: LIS_SVG.beehive, vi: "Đàn ong và tổ ong", ans: "4" },
      { id: "la2_7", svg: LIS_SVG.roostBird, vi: "Chú chim đậu nghỉ trên cành", ans: "5" }
    ];

    const p3 = [
      { id: "la3_0", q: "1. Who has some flowers for Rosa?", prefix: "Uncle", ans: "jake", vi: "1. Ai có hoa tặng Rosa? (Nghe đánh vần J-A-K-E)" },
      { id: "la3_1", q: "2. How many flowers are there?", prefix: "", ans: "5|five", vi: "2. Có bao nhiêu bông hoa?" },
      { id: "la3_2", q: "3. What flower does she like best?", prefix: "a", ans: "rose", vi: "3. Cô ấy thích loài hoa nào nhất?" },
      { id: "la3_3", q: "4. What color is her favorite flower?", prefix: "", ans: "white", vi: "4. Loài hoa cô ấy thích có màu gì?" },
      { id: "la3_4", q: "5. What will keep the flowers fresh?", prefix: "cold", ans: "water", vi: "5. Thứ gì sẽ giữ cho hoa luôn tươi?" }
    ];

    const colors = [
      { name: "brown", hex: "#92400e" },
      { name: "red", hex: "#ef4444" },
      { name: "green", hex: "#22c55e" },
      { name: "yellow", hex: "#eab308" },
      { name: "blue", hex: "#3b82f6" },
      { name: "orange", hex: "#f97316" }
    ];

    const p4 = [
      { id: "la4_0", target: "horse", item: "1. The horse", vi: "Con ngựa", ans: "brown" },
      { id: "la4_1", target: "chick", item: "2. The chick next to the tree", vi: "Con gà con cạnh cái cây", ans: "red" },
      { id: "la4_2", target: "snake", item: "3. The snake", vi: "Con rắn trên tảng đá", ans: "green" },
      { id: "la4_3", target: "bug", item: "4. The bug on the rock", vi: "Con bọ trên tảng đá", ans: "yellow" },
      { id: "la4_4", target: "swan", item: "5. The swan in the lake", vi: "Con thiên nga dưới hồ", ans: "blue" }
    ];

    container.innerHTML = `
      <div class="paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="lisPaperSheet">
        <div class="paper-exam-header">
          <div class="paper-header-top">
            <div class="paper-exam-title">Review for Final Test 1 – Listening – Starters 2</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Nghe (Listening 2)</div>
          <div class="paper-exam-meta">
            <span><strong>Student's name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <div class="audio-player-card" style="margin-bottom:22px;">
          <div class="audio-header">
            <strong>🎵 Băng nghe chính thức: Listening 2 - Review for Final Test 1</strong>
            <div class="speed-controls" id="laSpeedBtns" aria-label="Tốc độ phát audio đề gốc">
              <span>Tốc độ:</span>
              <button class="speed-btn" data-rate="0.85" type="button">0.85x (Chậm)</button>
              <button class="speed-btn active" data-rate="1" type="button">1.0x (Chuẩn)</button>
              <button class="speed-btn" data-rate="1.15" type="button">1.15x</button>
            </div>
          </div>
          <audio id="listeningPaperAAudio" controls preload="metadata" style="width:100%;">
            <source src="Listening%202%20-%20Audio%20-%20Review%20for%20Final%20Test%201%20-%202026.mp3" type="audio/mpeg" />
            Trình duyệt của bạn không hỗ trợ phát audio.
          </audio>
        </div>

        <!-- PART 1: 6 ROWS x 3 FRAMED SVG PICTURES WITH SQUARE TICK BOX UNDERNEATH -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 1: Listen and write a tick “✓” on the correct picture.<span class="vi-sub">Phần 1: Nghe và đánh dấu (✓) vào bức tranh đúng.</span></h3>
          <div class="lis-p1-rows">
            ${p1.map((item) => {
              const sel = practiceState.selections[item.id] || "";
              return `
                <div class="lis-p1-row ws-row-choice">
                  <div class="lis-p1-num">${item.num}.</div>
                  <div class="touch-choices lis-p1-grid" data-choice-key="${item.id}" data-expected="${item.ans}">
                    ${item.opts.map((o) => `
                      <button type="button" class="touch-pill lis-pic-btn ${sel === o.val ? "selected" : ""}" data-val="${o.val}" aria-label="${o.val}">
                        <div class="lis-pic-frame">${o.svg}</div>
                        <span class="vi-sub" style="text-align:center;">${o.val} (${o.vi})</span>
                        <div class="lis-tick-sq">${sel === o.val ? "✓" : ""}</div>
                      </button>
                    `).join("")}
                  </div>
                  <div class="ws-feedback-line hidden paper-fb-full"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART 2: 2x4 GRID OF 8 FRAMED SVG SCENES WITH SQUARE NUMBER BOX -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 2: Look, listen and write the correct number for each picture.<span class="vi-sub">Phần 2: Nhìn tranh, nghe và chọn số thứ tự đúng (1–8) cho mỗi tranh.</span></h3>
          <div class="paper-p5-grid">
            ${p2Pics.map((p) => `
              <div class="paper-p2-col ws-row-choice">
                ${p.svg}
                <div class="lis-num-sq" data-p2-badge="${p.id}">${practiceState.selections[p.id] || ""}</div>
                <span class="vi-sub" style="text-align:center;">${p.vi}</span>
                ${choicePillsHtml(p.id, ["1", "2", "3", "4", "5", "6", "7", "8"], p.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 3: JOE & ROSA ILLUSTRATION + 5 DOTTED-LINE QUESTIONS -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 3: Read the questions. Listen and write a word or a number on the line.<span class="vi-sub">Phần 3: Đọc câu hỏi, nghe và viết một từ hoặc một số vào chỗ trống.</span></h3>
          <div style="text-align:center;margin-bottom:14px;">${LIS_SVG.kidsTalking}</div>
          <div class="paper-p7-list">
            ${p3.map((item) => `
              <div class="paper-p7-row">
                <div class="paper-p7-q">${item.q}<span class="vi-sub">${item.vi}</span></div>
                <div class="ws-inline" style="gap:8px;">
                  ${item.prefix ? `<strong>${item.prefix}</strong>` : ""}
                  <input class="ipad-text-input" type="text" data-expected-text="${item.ans}" placeholder="Nhập từ/số..." autocomplete="off" autocapitalize="off" />
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 4: INTERACTIVE COLORING SCENE SVG + COLOR PICKERS -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 4: Listen, color and draw.<span class="vi-sub">Phần 4: Nghe, chọn màu tô trực tiếp lên tranh và vẽ thêm ông mặt trời trên bầu trời.</span></h3>
          <div class="lis-p4-scene-wrap">
            <svg viewBox="0 0 460 280" class="lis-p4-scene" id="lisP4Scene" aria-label="Interactive coloring scene">
              <!-- Sky & grass -->
              <rect x="2" y="2" width="456" height="276" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>
              <!-- Sun (hidden until 'the sun' is chosen) -->
              <g id="sceneSun" style="opacity:0;transition:opacity 0.25s;">
                <circle cx="380" cy="46" r="24" fill="#fde047" stroke="#ea580c" stroke-width="2.5"/>
                <g stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round">
                  <line x1="380" y1="12" x2="380" y2="4"/><line x1="380" y1="80" x2="380" y2="88"/>
                  <line x1="346" y1="46" x2="338" y2="46"/><line x1="414" y1="46" x2="422" y2="46"/>
                  <line x1="356" y1="22" x2="350" y2="16"/><line x1="404" y1="70" x2="410" y2="76"/>
                  <line x1="404" y1="22" x2="410" y2="16"/><line x1="356" y1="70" x2="350" y2="76"/>
                </g>
              </g>
              <!-- Tree on left -->
              <rect x="76" y="40" width="22" height="110" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
              <path d="M22 60 c0-34 30-54 74-54 c46 0 74 20 74 50 c0 22-24 34-68 34 c-48 0-80-10-80-30 z" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
              <!-- Pond / Lake -->
              <ellipse cx="268" cy="148" rx="116" ry="38" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
              <path d="M200 144 h60 M230 156 h70" stroke="#94a3b8" stroke-width="1.5"/>
              <!-- Chick next to the tree -->
              <g id="scene_chick" fill="#ffffff" stroke="#1e293b" stroke-width="2">
                <circle cx="136" cy="142" r="14"/>
                <circle cx="136" cy="124" r="11"/>
                <circle cx="132" cy="122" r="2" fill="#1e293b"/>
                <polygon points="124,126 116,129 124,132" fill="#f97316"/>
              </g>
              <!-- Swan in the lake -->
              <g id="scene_swan" fill="#ffffff" stroke="#1e293b" stroke-width="2">
                <ellipse cx="326" cy="150" rx="22" ry="12"/>
                <path d="M308 148 c-4-16 0-30 10-30 c6 0 8 5 4 9" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="318" cy="120" r="6"/>
              </g>
              <!-- Rock at bottom left -->
              <path d="M18 268 Q60 198 140 222 Q185 236 196 268 Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2"/>
              <!-- Snake on rock -->
              <path id="scene_snake" d="M26 226 Q56 186 86 206 Q104 218 118 202" fill="none" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
              <path id="scene_snake_inner" d="M26 226 Q56 186 86 206 Q104 218 118 202" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
              <!-- Bug on rock -->
              <g id="scene_bug" fill="#ffffff" stroke="#1e293b" stroke-width="2">
                <ellipse cx="104" cy="242" rx="14" ry="12"/>
                <circle cx="116" cy="236" r="5" fill="#1e293b"/>
                <line x1="92" y1="246" x2="112" y2="238" stroke="#1e293b" stroke-width="1.6"/>
              </g>
              <!-- Horse on bottom right -->
              <g id="scene_horse" fill="#ffffff" stroke="#1e293b" stroke-width="2">
                <ellipse cx="352" cy="218" rx="36" ry="19"/>
                <path d="M320 212 L294 236 L304 246 L326 224 Z"/>
                <line x1="326" y1="234" x2="320" y2="268" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
                <line x1="342" y1="236" x2="342" y2="268" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
                <line x1="370" y1="234" x2="370" y2="268" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
                <line x1="382" y1="232" x2="388" y2="268" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
                <path d="M388 214 Q404 226 402 252" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
              </g>
            </svg>
          </div>
          <div class="ws-list" style="margin-top:14px;">
            ${p4.map((item) => {
              const sel = practiceState.selections[item.id] || "";
              return `
                <div class="ws-card ws-row-choice">
                  <div class="ws-q-text">${item.item}<span class="vi-sub">${item.vi}</span></div>
                  <div class="touch-choices" data-choice-key="${item.id}" data-expected="${item.ans}" data-color-target="${item.target}">
                    ${colors.map((c) => `
                      <button type="button" class="touch-pill color-pill ${sel === c.name ? "selected" : ""}" data-val="${c.name}" data-hex="${c.hex}">
                        <span class="color-dot" style="background:${c.hex};"></span>${c.name}
                      </button>
                    `).join("")}
                  </div>
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `;
            }).join("")}
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">6. Draw on the sky<span class="vi-sub">Vẽ thêm gì trên bầu trời?</span></div>
              ${choicePillsHtml("la4_draw", ["☀️ the sun", "☁️ a cloud", "🌈 a rainbow", "⭐ a star"], "☀️ the sun")}
              <div class="ws-feedback-line hidden"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const audioEl = container.querySelector("#listeningPaperAAudio");
    container.querySelectorAll("#laSpeedBtns .speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (audioEl) audioEl.playbackRate = parseFloat(btn.dataset.rate);
        container.querySelectorAll("#laSpeedBtns .speed-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
      });
    });

    bindChoicePills(container);
    bindPaperViToggle(container, "lisPaperSheet");

    // Sync Part 1 tick square checkmark
    container.querySelectorAll(".lis-pic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest(".touch-choices");
        group.querySelectorAll(".lis-tick-sq").forEach((sq) => (sq.textContent = ""));
        const sq = btn.querySelector(".lis-tick-sq");
        if (sq) sq.textContent = "✓";
      });
    });

    // Sync Part 2 square number box
    container.querySelectorAll("[data-p2-badge]").forEach((badge) => {
      const key = badge.dataset.p2Badge;
      const group = container.querySelector(`.touch-choices[data-choice-key="${key}"]`);
      if (group) {
        group.querySelectorAll(".touch-pill").forEach((pill) => {
          pill.addEventListener("click", () => {
            badge.textContent = pill.dataset.val;
          });
        });
      }
    });

    // Live-color the SVG scene in Part 4 when child picks a color or draws the sun!
    container.querySelectorAll("[data-color-target]").forEach((group) => {
      const target = group.dataset.colorTarget;
      group.querySelectorAll(".color-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const hex = pill.dataset.hex;
          if (target === "snake") {
            const sn = container.querySelector("#scene_snake_inner");
            if (sn) sn.setAttribute("stroke", hex);
          } else {
            const el = container.querySelector(`#scene_${target}`);
            if (el) el.setAttribute("fill", hex);
          }
        });
      });
    });

    const drawGroup = container.querySelector('.touch-choices[data-choice-key="la4_draw"]');
    if (drawGroup) {
      drawGroup.querySelectorAll(".touch-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const sun = container.querySelector("#sceneSun");
          if (sun) sun.style.opacity = pill.dataset.val.includes("sun") ? "1" : "0";
        });
      });
    }
  }

  // ==================== PAPER A: ĐỀ GỐC GRAMMAR (8 PHẦN I–VIII — ĐÚNG CẤU TRÚC PDF + DỊCH EN/VN) ====================
  function renderGrammarPaperA(container) {
    const p1 = [
      { pre: "1. My parents", post: "the car every week. (wash)", ans: "wash", vi: "1. Bố mẹ tôi rửa xe mỗi tuần." },
      { pre: "2. My brother and I", post: "the news on TV. (watch)", ans: "watch", vi: "2. Anh trai tôi và tôi xem tin tức trên TV." },
      { pre: "3. Mom and I", post: "cookies. (not make)", ans: "don't make|do not make", vi: "3. Mẹ và tôi không làm bánh quy." },
      { pre: "4. Miguel and Pablo", post: "lunch together. (not eat)", ans: "don't eat|do not eat", vi: "4. Miguel và Pablo không ăn trưa cùng nhau." },
      { pre: "5. They", post: "dance lessons on Tuesdays. (not take)", ans: "don't take|do not take", vi: "5. Họ không học nhảy vào các ngày thứ Ba." },
      { pre: "6. We", post: "football on Saturdays. (play)", ans: "play", vi: "6. Chúng tôi chơi bóng đá vào các ngày thứ Bảy." }
    ];

    const p2 = [
      { id: "ga2_0", q: "1. <u><em>Maria, Gina, and I</em></u> like candy.", opts: ["She", "We"], ans: "We", vi: "1. Maria, Gina và tôi thích kẹo. (Chủ ngữ có 'and I' → We)" },
      { id: "ga2_1", q: "2. The pizza is for <u><em>me and my sister</em></u>.", opts: ["us", "you"], ans: "us", vi: "2. Chiếc bánh pizza dành cho tôi và em gái tôi. (Sau 'for' → us)" },
      { id: "ga2_2", q: "3. <u><em>Carlos</em></u> doesn't like vegetables.", opts: ["He", "They"], ans: "He", vi: "3. Carlos không thích rau củ. (Carlos là con trai → He)" },
      { id: "ga2_3", q: "4. Carlos' grandparents visit <u><em>Carlos</em></u>.", opts: ["him", "them"], ans: "him", vi: "4. Ông bà của Carlos đến thăm Carlos. (Sau động từ → him)" },
      { id: "ga2_4", q: "5. The cat likes <u><em>the food</em></u>.", opts: ["it", "her"], ans: "it", vi: "5. Con mèo thích thức ăn. (Đồ vật → it)" },
      { id: "ga2_5", q: "6. I don't see <u><em>the children</em></u>.", opts: ["us", "them"], ans: "them", vi: "6. Tôi không thấy bọn trẻ. (Số nhiều sau động từ → them)" },
      { id: "ga2_6", q: "7. <u><em>Lorena</em></u> visits her grandparents on weekends.", opts: ["She", "I"], ans: "She", vi: "7. Lorena thăm ông bà vào cuối tuần. (Con gái → She)" },
      { id: "ga2_7", q: "8. <u><em>Jim and Maria</em></u> draw pictures.", opts: ["They", "We"], ans: "They", vi: "8. Jim và Maria vẽ tranh. (2 người → They)" }
    ];

    const p3 = [
      { pre: "1. (V) Sandra", post: "TV. (watch)", ans: "will watch", vi: "1. (Khẳng định) Sandra sẽ xem TV." },
      { pre: "2. (X) I", post: "you at the party. (see)", ans: "won't see|will not see", vi: "2. (Phủ định) Tôi sẽ không gặp bạn ở bữa tiệc." },
      { pre: "3. (V) The cat", post: "the house. (leave)", ans: "will leave", vi: "3. (Khẳng định) Con mèo sẽ rời khỏi nhà." },
      { pre: "4. (X) My family", post: "at the festival. (be)", ans: "won't be|will not be", vi: "4. (Phủ định) Gia đình tôi sẽ không có mặt ở lễ hội." }
    ];

    const p4 = [
      { q: "1. They will study tonight.", ans: "they won't study tonight|they won't study tonight.|they will not study tonight|they will not study tonight.", vi: "1. Đổi 'will' thành 'won't' (hoặc 'will not'): Họ sẽ không học bài tối nay." },
      { q: "2. I will pass the test.", ans: "i won't pass the test|i won't pass the test.|i will not pass the test|i will not pass the test.", vi: "2. Đổi 'will' thành 'won't' (hoặc 'will not'): Tôi sẽ không đỗ bài kiểm tra." },
      { q: "3. You will see me later today.", ans: "you won't see me later today|you won't see me later today.|you will not see me later today|you will not see me later today.", vi: "3. Đổi 'will' thành 'won't' (hoặc 'will not'): Bạn sẽ không gặp tôi cuối ngày hôm nay." }
    ];

    const p5 = [
      { pre: "1. The old woman has six", post: ". (cat)", ans: "cats", vi: "1. Bà lão có 6 con mèo. (thêm -s)" },
      { pre: "2. There are two", post: "in my town. (beach)", ans: "beaches", vi: "2. Có 2 bãi biển ở thị trấn tôi. (tận cùng -ch thêm -es)" },
      { pre: "3. Our three", post: "are good friends. (family)", ans: "families", vi: "3. 3 gia đình chúng tôi là bạn tốt. (đổi y → ies)" },
      { pre: "4. She loves red", post: ". (balloon)", ans: "balloons", vi: "4. Cô ấy thích những quả bóng bay màu đỏ. (thêm -s)" },
      { pre: "5. I have", post: "for everyone! (apple)", ans: "apples", vi: "5. Tôi có táo cho mọi người! (thêm -s)" },
      { pre: "6. Where are the two", post: "? (box)", ans: "boxes", vi: "6. 2 cái hộp ở đâu? (tận cùng -x thêm -es)" },
      { pre: "7. We like to climb", post: ". (tree)", ans: "trees", vi: "7. Chúng tôi thích trèo cây. (thêm -s)" },
      { pre: "8. There are beautiful rose", post: "in the garden. (bush)", ans: "bushes", vi: "8. Có những bụi hoa hồng đẹp trong vườn. (tận cùng -sh thêm -es)" }
    ];

    const p6 = [
      { id: "ga6_0", q: "1. We ate ___ birthday cake.", opts: ["a. an", "b. a", "c. many"], ans: "b. a", vi: "1. Chúng tôi đã ăn một chiếc bánh sinh nhật. ('birthday' bắt đầu phụ âm → a)" },
      { id: "ga6_1", q: "2. Many ___ are at the park.", opts: ["a. dogs", "b. dog", "c. doges"], ans: "a. dogs", vi: "2. Nhiều chú chó đang ở công viên. (Sau 'Many' dùng số nhiều)" },
      { id: "ga6_2", q: "3. Do you want ___ apple?", opts: ["a. a", "b. some", "c. an"], ans: "c. an", vi: "3. Bạn có muốn một quả táo không? ('apple' bắt đầu nguyên âm a → an)" },
      { id: "ga6_3", q: "4. I am going to a ___.", opts: ["a. party", "b. parties", "c. partys"], ans: "a. party", vi: "4. Tôi sắp đi dự một bữa tiệc. (Sau 'a' dùng danh từ số ít)" },
      { id: "ga6_4", q: "5. Is there ___ park near here?", opts: ["a. a", "b. two", "c. an"], ans: "a. a", vi: "5. Có công viên nào gần đây không? ('Is there' số ít + 'park' phụ âm → a)" },
      { id: "ga6_5", q: "6. He has ___ egg.", opts: ["a. some", "b. a", "c. an"], ans: "c. an", vi: "6. Cậu ấy có một quả trứng. ('egg' bắt đầu nguyên âm e → an)" },
      { id: "ga6_6", q: "7. The ___ are beautiful.", opts: ["a. beaches", "b. beach", "c. beachs"], ans: "a. beaches", vi: "7. Những bãi biển thật đẹp. ('are' số nhiều → beaches)" },
      { id: "ga6_7", q: "8. Two ___ live here.", opts: ["a. familyies", "b. families", "c. familys"], ans: "b. families", vi: "8. Hai gia đình sống ở đây. (family → families)" }
    ];

    const p7 = [
      { id: "ga7_0", q: "1. Joel and Katia ___ talking.", ans: "are", vi: "1. Joel và Katia đang nói chuyện. (2 người → are)" },
      { id: "ga7_1", q: "2. I ___ listening to my teacher.", ans: "am", vi: "2. Tôi đang nghe cô giáo giảng bài. (I → am)" },
      { id: "ga7_2", q: "3. They ___ standing.", ans: "are", vi: "3. Họ đang đứng. (They → are)" },
      { id: "ga7_3", q: "4. Lan ___ getting the books.", ans: "is", vi: "4. Lan đang lấy những quyển sách. (1 người → is)" }
    ];

    const p8 = [
      { pre: "1. We", post: "English. (study)", ans: "are studying|'re studying", vi: "1. Chúng tôi đang học tiếng Anh. (We → are studying)" },
      { pre: "2. I", post: "a picture. (not take)", ans: "am not taking|'m not taking", vi: "2. Tôi đang không chụp ảnh. (take bỏ e → taking)" },
      { pre: "3. My mother", post: "apples. (chop)", ans: "is chopping|'s chopping", vi: "3. Mẹ tôi đang thái táo. (chop gấp đôi p → chopping)" },
      { pre: "4. The students", post: ". (not listen)", ans: "are not listening|aren't listening", vi: "4. Các bạn học sinh đang không lắng nghe." }
    ];

    container.innerHTML = `
      <div class="paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="gramPaperSheet">
        <div class="paper-exam-header">
          <div class="paper-header-top">
            <div class="paper-exam-title">GRAMMAR 2 – REVIEW FOR FINAL TERM TEST 1</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Ngữ pháp 2 (Đúng 100% cấu trúc 8 phần I–VIII đề gốc)</div>
          <div class="paper-exam-meta">
            <span><strong>Name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <!-- PART I -->
        <div class="paper-part">
          <h3 class="paper-part-title">I. Write the correct form of the verb in Simple Present.<span class="vi-sub">Phần I. Chia động từ đúng ở thì Hiện tại đơn (Chủ ngữ số nhiều giữ nguyên V; phủ định dùng don't + V).</span></h3>
          <div class="ws-hint"><strong>Examples:</strong> 1. You <u><em>live</em></u> in an apartment. (live) &nbsp;|&nbsp; 2. We <u><em>don't study</em></u> on Friday nights. (not study)</div>
          <div class="ws-list">
            ${p1.map((x) => `
              <div class="ws-card">
                <div class="ws-inline" style="flex-wrap:wrap;">
                  <span>${x.pre}</span>
                  <input class="ipad-text-input" type="text" data-expected-text="${x.ans}" placeholder="Nhập động từ..." autocomplete="off" autocapitalize="off" />
                  <span>${x.post}</span>
                </div>
                <span class="vi-sub">${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART II -->
        <div class="paper-part">
          <h3 class="paper-part-title">II. Circle the correct words to replace the underlined words.<span class="vi-sub">Phần II. Chọn đại từ đúng thay cho cụm từ gạch chân.</span></h3>
          <div class="ws-hint"><strong>Examples:</strong> <u><em>The horses</em></u> are beautiful. (<strong>They</strong> / It) &nbsp;|&nbsp; My pet birds like <u><em>nuts</em></u>. (<strong>them</strong> / it)</div>
          <div class="ws-grid">
            ${p2.map((x) => {
              const sel = practiceState.selections[x.id] || "";
              return `
                <div class="ws-card ws-row-choice">
                  <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                  <div class="touch-choices paper-circle-choices" data-choice-key="${x.id}" data-expected="${x.ans}">
                    ${x.opts.map((o, idx) => `${idx > 0 ? '<span class="paper-slash">/</span>' : ""}<button type="button" class="touch-pill paper-circle-opt ${sel === o ? "selected" : ""}" data-val="${o}">${o}</button>`).join("")}
                  </div>
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- PART III -->
        <div class="paper-part">
          <h3 class="paper-part-title">III. Complete the sentences with the correct form of the verb in (). Use Simple Future.<span class="vi-sub">Phần III. Chia động từ thì Tương lai đơn: (V) will + V • (X) won't / will not + V.</span></h3>
          <div class="ws-hint"><strong>Examples:</strong> 1. (V) He <u><em>will go</em></u> to school tomorrow. (go) &nbsp;|&nbsp; 2. (X) They <u><em>won't stay</em></u> home this weekend. (stay)</div>
          <div class="ws-list">
            ${p3.map((x) => `
              <div class="ws-card">
                <div class="ws-inline" style="flex-wrap:wrap;">
                  <span>${x.pre}</span>
                  <input class="ipad-text-input" type="text" data-expected-text="${x.ans}" placeholder="will / won't..." autocomplete="off" autocapitalize="off" />
                  <span>${x.post}</span>
                </div>
                <span class="vi-sub">${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART IV -->
        <div class="paper-part">
          <h3 class="paper-part-title">IV. Make negative statements with the sentences.<span class="vi-sub">Phần IV. Viết lại câu ở dạng phủ định (đổi will → won't hoặc will not).</span></h3>
          <div class="ws-hint"><strong>Example:</strong> We will eat sandwiches at the beach. → <u><em>We will not / won't eat sandwiches at the beach.</em></u></div>
          <div class="ws-list">
            ${p4.map((x) => `
              <div class="ws-card">
                <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                <input class="ipad-text-input" style="width:100%;max-width:480px;" type="text" data-expected-text="${x.ans}" placeholder="Viết lại câu phủ định..." autocomplete="off" autocapitalize="off" />
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART V -->
        <div class="paper-part">
          <h3 class="paper-part-title">V. Complete the sentences with the plural of the noun in parentheses.<span class="vi-sub">Phần V. Viết dạng số nhiều của danh từ trong ngoặc (thêm -s, -es hoặc đổi y → -ies).</span></h3>
          <div class="ws-hint"><strong>Example:</strong> We went to three birthday <u><em>parties</em></u>! (party)</div>
          <div class="ws-grid">
            ${p5.map((x) => `
              <div class="ws-card">
                <div class="ws-inline" style="flex-wrap:wrap;">
                  <span>${x.pre}</span>
                  <input class="ipad-text-input" style="width:130px;" type="text" data-expected-text="${x.ans}" placeholder="Số nhiều..." autocomplete="off" autocapitalize="off" />
                  <span>${x.post}</span>
                </div>
                <span class="vi-sub">${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART VI -->
        <div class="paper-part">
          <h3 class="paper-part-title">VI. Circle the correct answers.<span class="vi-sub">Phần VI. Chọn đáp án đúng (a / an / danh từ số ít, số nhiều).</span></h3>
          <div class="ws-hint"><strong>Example:</strong> I have five ___. → <strong>a. presents</strong> &nbsp; b. present &nbsp; c. presentes</div>
          <div class="ws-grid">
            ${p6.map((x) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                ${choicePillsHtml(x.id, x.opts, x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART VII -->
        <div class="paper-part">
          <h3 class="paper-part-title">VII. Complete the sentences with <em>am</em>, <em>is</em> or <em>are</em>.<span class="vi-sub">Phần VII. Điền am, is hoặc are vào chỗ trống.</span></h3>
          <div class="ws-hint"><strong>Example:</strong> Omar <u><em>is</em></u> writing.</div>
          <div class="ws-grid">
            ${p7.map((x) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                ${choicePillsHtml(x.id, ["am", "is", "are"], x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART VIII -->
        <div class="paper-part">
          <h3 class="paper-part-title">VIII. Complete the sentences with the present progressive form of the verbs in parentheses ().<span class="vi-sub">Phần VIII. Chia động từ thì Hiện tại tiếp diễn (am / is / are (+ not) + V-ing).</span></h3>
          <div class="ws-hint"><strong>Examples:</strong> 1. The teacher <u><em>is talking</em></u>. (talk) &nbsp;|&nbsp; 2. My sister <u><em>is not sleeping / isn't sleeping</em></u>. (not sleep)</div>
          <div class="ws-list">
            ${p8.map((x) => `
              <div class="ws-card">
                <div class="ws-inline" style="flex-wrap:wrap;">
                  <span>${x.pre}</span>
                  <input class="ipad-text-input" style="width:190px;" type="text" data-expected-text="${x.ans}" placeholder="am/is/are + V-ing..." autocomplete="off" autocapitalize="off" />
                  <span>${x.post}</span>
                </div>
                <span class="vi-sub">${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    const viBtn = container.querySelector("#togglePaperViBtn");
    const sheetEl = container.querySelector("#gramPaperSheet");
    if (viBtn && sheetEl) {
      viBtn.addEventListener("click", () => {
        practiceState.showVi = !practiceState.showVi;
        sheetEl.classList.toggle("show-vi", practiceState.showVi);
        viBtn.classList.toggle("is-on", practiceState.showVi);
        viBtn.textContent = practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN";
      });
    }

    bindChoicePills(container);
  }

  // ==================== PAPER B: ĐỀ THI THỬ GRAMMAR B (8 PHẦN I–VIII ĐỔI CÂU MỚI) ====================
  function renderGrammarPaperB(container) {
    const p1 = [
      { pre: "1. My grandparents", post: "the dishes every evening. (wash)", ans: "wash" },
      { pre: "2. My sister and I", post: "cartoons on TV. (watch)", ans: "watch" },
      { pre: "3. Dad and I", post: "cupcakes. (not make)", ans: "don't make|do not make" },
      { pre: "4. Tom and Ben", post: "breakfast together. (not eat)", ans: "don't eat|do not eat" },
      { pre: "5. They", post: "piano lessons on Thursdays. (not take)", ans: "don't take|do not take" },
      { pre: "6. We", post: "basketball on Sundays. (play)", ans: "play" }
    ];
    const p2 = [
      { id: "gb2_0", q: "1. <u><em>Anna, Leo, and I</em></u> love ice cream.", opts: ["She", "We"], ans: "We" },
      { id: "gb2_1", q: "2. The gift is for <u><em>me and my brother</em></u>.", opts: ["us", "you"], ans: "us" },
      { id: "gb2_2", q: "3. <u><em>David</em></u> doesn't like carrots.", opts: ["He", "They"], ans: "He" },
      { id: "gb2_3", q: "4. David's parents help <u><em>David</em></u>.", opts: ["him", "them"], ans: "him" },
      { id: "gb2_4", q: "5. The dog eats <u><em>the bone</em></u>.", opts: ["it", "her"], ans: "it" },
      { id: "gb2_5", q: "6. I can't find <u><em>the keys</em></u>.", opts: ["us", "them"], ans: "them" },
      { id: "gb2_6", q: "7. <u><em>Sofia</em></u> calls her aunt on Sundays.", opts: ["She", "I"], ans: "She" },
      { id: "gb2_7", q: "8. <u><em>Mia and Lucas</em></u> read books.", opts: ["They", "We"], ans: "They" }
    ];
    const p3 = [
      { pre: "1. (V) Emma", post: "a movie tonight. (watch)", ans: "will watch" },
      { pre: "2. (X) I", post: "you at the park tomorrow. (see)", ans: "won't see|will not see" },
      { pre: "3. (V) The bus", post: "the station soon. (leave)", ans: "will leave" },
      { pre: "4. (X) My friends", post: "at the zoo this weekend. (be)", ans: "won't be|will not be" }
    ];
    const p4 = [
      { q: "1. They will play soccer tomorrow.", ans: "they won't play soccer tomorrow|they won't play soccer tomorrow.|they will not play soccer tomorrow|they will not play soccer tomorrow." },
      { q: "2. I will finish my homework.", ans: "i won't finish my homework|i won't finish my homework.|i will not finish my homework|i will not finish my homework." },
      { q: "3. You will meet me after school.", ans: "you won't meet me after school|you won't meet me after school.|you will not meet me after school|you will not meet me after school." }
    ];
    const p5 = [
      { pre: "1. My aunt has five", post: ". (dog)", ans: "dogs" },
      { pre: "2. There are three", post: "on the desk. (watch)", ans: "watches" },
      { pre: "3. Two", post: "are crying loudly. (baby)", ans: "babies" },
      { pre: "4. He buys blue", post: ". (ribbon)", ans: "ribbons" },
      { pre: "5. She has", post: "in her bag. (orange)", ans: "oranges" },
      { pre: "6. Put the toys in those", post: ". (box)", ans: "boxes" },
      { pre: "7. We planted four", post: ". (flower)", ans: "flowers" },
      { pre: "8. Mom washes the", post: ". (dish)", ans: "dishes" }
    ];
    const p6 = [
      { id: "gb6_0", q: "1. She bought ___ new notebook.", opts: ["a. an", "b. a", "c. many"], ans: "b. a" },
      { id: "gb6_1", q: "2. Many ___ are swimming in the pond.", opts: ["a. ducks", "b. duck", "c. duckes"], ans: "a. ducks" },
      { id: "gb6_2", q: "3. Would you like ___ orange?", opts: ["a. a", "b. some", "c. an"], ans: "c. an" },
      { id: "gb6_3", q: "4. We are going to a ___.", opts: ["a. beach", "b. beaches", "c. beachs"], ans: "a. beach" },
      { id: "gb6_4", q: "5. Is there ___ library near your school?", opts: ["a. a", "b. two", "c. an"], ans: "a. a" },
      { id: "gb6_5", q: "6. She saw ___ elephant.", opts: ["a. some", "b. a", "c. an"], ans: "c. an" },
      { id: "gb6_6", q: "7. The ___ are very heavy.", opts: ["a. boxes", "b. box", "c. boxs"], ans: "a. boxes" },
      { id: "gb6_7", q: "8. Three ___ live on this street.", opts: ["a. babyies", "b. babies", "c. babys"], ans: "b. babies" }
    ];
    const p7 = [
      { id: "gb7_0", q: "1. Sam and Lily ___ reading.", ans: "are" },
      { id: "gb7_1", q: "2. I ___ writing a story.", ans: "am" },
      { id: "gb7_2", q: "3. They ___ running fast.", ans: "are" },
      { id: "gb7_3", q: "4. Minh ___ drawing a dinosaur.", ans: "is" }
    ];
    const p8 = [
      { pre: "1. We", post: "math right now. (study)", ans: "are studying|'re studying" },
      { pre: "2. I", post: "a cake today. (not make)", ans: "am not making|'m not making" },
      { pre: "3. My dad", post: "the vegetables. (chop)", ans: "is chopping|'s chopping" },
      { pre: "4. The children", post: ". (not sleep)", ans: "are not sleeping|aren't sleeping" }
    ];

    container.innerHTML = `
      <div class="paper-b-note" style="background:#f0fdfa;border-color:#5eead4;color:#115e59;">
        ✏️ <strong>Đề thi thử Grammar B (8 phần I–VIII — 45 câu mới)</strong> — Giữ đúng 100% cấu trúc đề gốc và khớp file <em>Mock-Test-1-Grammar-2.pdf</em>!
      </div>
      <div class="ws-section"><h3>I. Write the correct form of the verb in Simple Present.</h3>
        <div class="ws-list">${p1.map((x) => `<div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>${x.pre}</span><input class="ipad-text-input" type="text" data-expected-text="${x.ans}" placeholder="Nhập động từ..." autocomplete="off" autocapitalize="off" /><span>${x.post}</span></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>II. Circle the correct words to replace the underlined words.</h3>
        <div class="ws-grid">${p2.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, x.opts, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>III. Complete with Simple Future — (V) will / (X) won't.</h3>
        <div class="ws-list">${p3.map((x) => `<div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>${x.pre}</span><input class="ipad-text-input" type="text" data-expected-text="${x.ans}" placeholder="will / won't..." autocomplete="off" autocapitalize="off" /><span>${x.post}</span></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>IV. Make negative statements with the sentences.</h3>
        <div class="ws-list">${p4.map((x) => `<div class="ws-card"><div class="ws-q-text">${x.q}</div><input class="ipad-text-input" style="width:100%;max-width:460px;" type="text" data-expected-text="${x.ans}" placeholder="Viết lại câu phủ định..." autocomplete="off" autocapitalize="off" /></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>V. Complete with the plural of the noun in parentheses.</h3>
        <div class="ws-grid">${p5.map((x) => `<div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>${x.pre}</span><input class="ipad-text-input" style="width:130px;" type="text" data-expected-text="${x.ans}" placeholder="Số nhiều..." autocomplete="off" autocapitalize="off" /><span>${x.post}</span></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>VI. Circle the correct answers.</h3>
        <div class="ws-grid">${p6.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, x.opts, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>VII. Complete the sentences with am, is, or are.</h3>
        <div class="ws-grid">${p7.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, ["am", "is", "are"], x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>VIII. Complete with Present Progressive (am/is/are + V-ing).</h3>
        <div class="ws-list">${p8.map((x) => `<div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>${x.pre}</span><input class="ipad-text-input" style="width:190px;" type="text" data-expected-text="${x.ans}" placeholder="am/is/are + V-ing..." autocomplete="off" autocapitalize="off" /><span>${x.post}</span></div>`).join("")}</div>
      </div>
    `;
    bindChoicePills(container);
  }

  // ==================== PAPER A: ĐỀ GỐC ENGLISH 2 (10 PHẦN — ĐÚNG CẤU TRÚC PDF + DỊCH EN/VN) ====================
  function renderEnglishPaperA(container) {
    const p1Bank = ["swan", "cry", "idea", "pool", "horse", "people"];
    const p1 = [
      { id: "ea1_0", icon: "😭", hint: "Bé gái đang khóc", ans: "cry" },
      { id: "ea1_1", icon: "🐴", hint: "Con ngựa", ans: "horse" },
      { id: "ea1_2", icon: "💡", hint: "Ý tưởng (bóng đèn sáng)", ans: "idea" },
      { id: "ea1_3", icon: "🏊", hint: "Hồ bơi", ans: "pool" },
      { id: "ea1_4", icon: "👨‍👩‍👧‍👦", hint: "Mọi người / nhóm người", ans: "people" },
      { id: "ea1_5", icon: "🦢", hint: "Thiên nga", ans: "swan" }
    ];

    const p2 = [
      { letters: "1. p l c a e", ans: "place", vi: "địa điểm / nơi chốn" },
      { letters: "2. s m o e", ans: "some", vi: "một vài / một ít" },
      { letters: "3. h v i e b e e", ans: "beehive", vi: "tổ ong" },
      { letters: "4. e h r", ans: "her", vi: "của cô ấy" },
      { letters: "5. c l o d", ans: "cold", vi: "lạnh" },
      { letters: "6. y t s a", ans: "stay", vi: "ở lại" }
    ];

    const p3Bank = ["keep", "away", "heat", "left", "who", "cool", "things", "roost"];
    const p3 = [
      { id: "ea3_0", q: "1. My dog ran ___. I am sad.", ans: "away", vi: "1. Chú chó của tôi đã chạy mất. Tôi rất buồn." },
      { id: "ea3_1", q: "2. We have one class ___ today.", ans: "left", vi: "2. Hôm nay chúng tôi còn lại một tiết học." },
      { id: "ea3_2", q: "3. This ___ makes me hot and tired.", ans: "heat", vi: "3. Cái nóng này làm tôi thấy nóng và mệt." },
      { id: "ea3_3", q: "4. It is ___ at the park under the trees.", ans: "cool", vi: "4. Dưới tán cây ở công viên trời rất mát mẻ." },
      { id: "ea3_4", q: "5. I will give my sister the red balloon. I will ___ the blue balloon.", ans: "keep", vi: "5. Tôi sẽ đưa em gái quả bóng đỏ. Tôi sẽ giữ quả bóng xanh." },
      { id: "ea3_5", q: "6. ___ wants to see a honey bee?", ans: "who", vi: "6. Ai muốn xem ong mật nào?" },
      { id: "ea3_6", q: "7. We can do a lot of ___ at home.", ans: "things", vi: "7. Chúng ta có thể làm rất nhiều việc ở nhà." },
      { id: "ea3_7", q: "8. A bird must ___.", ans: "roost", vi: "8. Một chú chim phải đậu nghỉ." }
    ];

    const p4 = [
      { id: "ea4_0", icon: "🧶", q: "1. Tấm thảm", opts: ["rug", "rog"], ans: "rug" },
      { id: "ea4_1", icon: "🍱", q: "2. Khay bữa trưa", opts: ["lanch", "lunch"], ans: "lunch" },
      { id: "ea4_2", icon: "🚚", q: "3. Xe tải", opts: ["truck", "track"], ans: "truck" },
      { id: "ea4_3", icon: "🪑", q: "4. Cái ghế", opts: ["chair", "chore"], ans: "chair" }
    ];

    const p5 = [
      { icon: "🎂", hint: "c _ k _", ans: "cake", vi: "bánh sinh nhật (điền nguyên từ: cake)" },
      { icon: "🍽️", hint: "p l _ t _", ans: "plate", vi: "cái đĩa (điền nguyên từ: plate)" },
      { icon: "🎵", hint: "n _ t _", ans: "note", vi: "nốt nhạc (điền nguyên từ: note)" },
      { icon: "🌹", hint: "r _ s _", ans: "rose", vi: "hoa hồng (điền nguyên từ: rose)" }
    ];

    const p7Prob = [
      {
        id: "ea7_p1",
        prob: "Problem 1: It is too hot to go outside.",
        vi: "Vấn đề 1: Trời quá nóng để đi ra ngoài.",
        opts: [
          "a. Stay indoors and find things to do at home.",
          "b. Go outdoors and find things to do outside."
        ],
        ans: "a. Stay indoors and find things to do at home."
      },
      {
        id: "ea7_p2",
        prob: "Problem 2: Rosa and Joe do not want to stay home.",
        vi: "Vấn đề 2: Rosa và Joe không muốn ở nhà.",
        opts: [
          "a. They stay at home.",
          "b. They go to Uncle Jake's place and swim in the pool."
        ],
        ans: "b. They go to Uncle Jake's place and swim in the pool."
      }
    ];

    const p8Opts = [
      "a. She likes to drink milk.",
      "b. She likes to ride Rose.",
      "c. He likes to gather eggs from his hens.",
      "d. She likes to eat honey."
    ];
    const p8 = [
      { id: "ea8_0", q: "1. Joe likes to get up in the morning.", ans: "c. He likes to gather eggs from his hens.", vi: "1. Joe thích dậy sớm buổi sáng." },
      { id: "ea8_1", q: "2. Kate likes to check on her beehives.", ans: "d. She likes to eat honey.", vi: "2. Kate thích kiểm tra các tổ ong của cô ấy." },
      { id: "ea8_2", q: "3. Jane likes to milk her cow, Bell.", ans: "a. She likes to drink milk.", vi: "3. Jane thích vắt sữa chú bò Bell." },
      { id: "ea8_3", q: "4. Jan likes her horse, Rose.", ans: "b. She likes to ride Rose.", vi: "4. Jan thích chú ngựa Rose của cô ấy." }
    ];

    const p10 = [
      { id: "ea10_0", q: "1. There are two boys in the picture.", ans: "Yes", vi: "1. Có hai bạn trai trong bức tranh." },
      { id: "ea10_1", q: "2. They are happy.", ans: "Yes", vi: "2. Các bạn ấy đang vui vẻ." },
      { id: "ea10_2", q: "3. The children are drinking milk.", ans: "No", vi: "3. Các bạn nhỏ đang uống sữa. (Thực tế: nước cam màu vàng/cam)" },
      { id: "ea10_3", q: "4. They are in the country.", ans: "No", vi: "4. Họ đang ở nông thôn. (Thực tế: ngoài cửa sổ là nhà cao tầng thành phố)" },
      { id: "ea10_4", q: "5. They are eating eggs.", ans: "Yes", vi: "5. Họ đang ăn trứng." },
      { id: "ea10_5", q: "6. It is a rainy day.", ans: "No", vi: "6. Hôm nay trời mưa. (Thực tế: ngoài cửa sổ có ông mặt trời)" }
    ];

    const breakfastSvg = `
      <svg viewBox="0 0 260 210" width="240" height="194" style="border:3px solid #93c5fd;border-radius:12px;background:#fef9c3;" xmlns="http://www.w3.org/2000/svg">
        <!-- Window with city skyline & bright sun -->
        <rect x="20" y="10" width="220" height="58" fill="#60a5fa" stroke="#1e40af" stroke-width="2"/>
        <circle cx="205" cy="30" r="14" fill="#facc15" stroke="#f59e0b" stroke-width="2"/>
        <rect x="28" y="28" width="22" height="40" fill="#1e3a8a"/>
        <rect x="56" y="20" width="26" height="48" fill="#1d4ed8"/>
        <rect x="90" y="34" width="20" height="34" fill="#1e3a8a"/>
        <rect x="118" y="24" width="28" height="44" fill="#1d4ed8"/>
        <rect x="154" y="32" width="24" height="36" fill="#1e3a8a"/>
        <!-- Boy 1 (left, happy) -->
        <circle cx="72" cy="88" r="22" fill="#b45309"/>
        <circle cx="65" cy="84" r="2.5" fill="#111"/><circle cx="79" cy="84" r="2.5" fill="#111"/>
        <path d="M63 94 Q72 103 81 94" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M48 128 Q72 108 96 128 Z" fill="#ef4444"/>
        <!-- Boy 2 (right, happy) -->
        <circle cx="186" cy="88" r="22" fill="#fed7aa"/>
        <path d="M164 82 Q186 58 208 82" fill="#1e293b"/>
        <circle cx="179" cy="85" r="2.5" fill="#111"/><circle cx="193" cy="85" r="2.5" fill="#111"/>
        <path d="M177 95 Q186 103 195 95" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M162 128 Q186 108 210 128 Z" fill="#f59e0b"/>
        <!-- Table -->
        <rect x="10" y="122" width="240" height="82" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
        <!-- Plate 1 with fried egg & toast -->
        <ellipse cx="75" cy="146" rx="34" ry="15" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/>
        <ellipse cx="68" cy="144" rx="14" ry="8" fill="#fff"/><circle cx="68" cy="144" r="5" fill="#facc15"/>
        <rect x="82" y="138" width="18" height="14" rx="3" fill="#fde68a" stroke="#b45309"/>
        <!-- Plate 2 with fried egg & toast -->
        <ellipse cx="185" cy="146" rx="34" ry="15" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/>
        <ellipse cx="180" cy="144" rx="14" ry="8" fill="#fff"/><circle cx="180" cy="144" r="5" fill="#facc15"/>
        <rect x="194" y="138" width="18" height="14" rx="3" fill="#fde68a" stroke="#b45309"/>
        <!-- Orange juice glasses -->
        <rect x="34" y="152" width="12" height="18" rx="2" fill="#fb923c" stroke="#c2410c"/>
        <rect x="136" y="152" width="12" height="18" rx="2" fill="#fb923c" stroke="#c2410c"/>
        <!-- Red egg carton -->
        <rect x="78" y="172" width="84" height="24" rx="5" fill="#f87171" stroke="#b91c1c" stroke-width="1.5"/>
        <circle cx="94" cy="184" r="6" fill="#fff"/><circle cx="110" cy="184" r="6" fill="#fff"/>
        <circle cx="126" cy="184" r="6" fill="#fff"/><circle cx="142" cy="184" r="6" fill="#fff"/>
      </svg>
    `;

    container.innerHTML = `
      <div class="paper-sheet ${practiceState.showVi ? "show-vi" : ""}" id="engPaperSheet">
        <div class="paper-exam-header">
          <div class="paper-header-top">
            <div class="paper-exam-title">Review for Final Test 1 – English 2</div>
            <button type="button" id="togglePaperViBtn" class="btn btn-sm paper-vi-toggle ${practiceState.showVi ? "is-on" : ""}">
              ${practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN"}
            </button>
          </div>
          <div class="vi-sub" style="text-align:center;margin-bottom:8px;">Ôn tập Kiểm tra Cuối Học kỳ 1 – Môn Tiếng Anh 2 (Đúng 100% cấu trúc 10 phần đề gốc)</div>
          <div class="paper-exam-meta">
            <span><strong>Name:</strong> <input type="text" class="paper-meta-input" placeholder="Tên của bé..." /></span>
            <span><strong>Class:</strong> <input type="text" class="paper-meta-input paper-meta-sm" placeholder="Starters 2" /></span>
          </div>
        </div>

        <!-- PART 1 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 1. Look and label the pictures.<span class="vi-sub">Phần 1. Nhìn tranh và chọn từ đúng (Word bank: swan, cry, idea, pool, horse, people).</span></h3>
          <div class="ws-grid">
            ${p1.map((x, i) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text" style="font-size:1.8rem;">${i + 1}. ${x.icon} <span class="vi-sub">(${x.hint})</span></div>
                ${choicePillsHtml(x.id, p1Bank, x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 2 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 2. Write the letters in the right order to make a word.<span class="vi-sub">Phần 2. Sắp xếp lại các chữ cái cho đúng chính tả.</span></h3>
          <div class="ws-grid">
            ${p2.map((x) => `
              <div class="ws-card">
                <div class="ws-inline" style="justify-content:space-between;flex-wrap:wrap;">
                  <strong style="letter-spacing:2px;">${x.letters}</strong>
                  <input class="ipad-text-input" style="width:140px;" type="text" data-expected-text="${x.ans}" placeholder="Nhập từ đúng..." autocomplete="off" autocapitalize="off" />
                </div>
                <span class="vi-sub">Gợi ý: ${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 3 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 3. Write the word that completes each sentence.<span class="vi-sub">Phần 3. Chọn từ thích hợp hoàn thành mỗi câu (keep, away, heat, left, who, cool, things, roost).</span></h3>
          <div class="ws-list">
            ${p3.map((x) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                ${choicePillsHtml(x.id, p3Bank, x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 4 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 4. Look at the picture. Circle the correct word.<span class="vi-sub">Phần 4. Nhìn tranh và chọn từ viết đúng chính tả.</span></h3>
          <div class="ws-grid">
            ${p4.map((x) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text" style="font-size:1.5rem;">${x.icon} <span style="font-size:0.95rem;">${x.q}</span></div>
                ${choicePillsHtml(x.id, x.opts, x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 5 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 5. Look at the picture. Complete the word.<span class="vi-sub">Phần 5. Nhìn tranh và gõ đầy đủ từ (chú ý chữ 'e' câm cuối từ: cake, plate, note, rose).</span></h3>
          <div class="ws-grid">
            ${p5.map((x, i) => `
              <div class="ws-card">
                <div class="ws-inline" style="justify-content:space-between;flex-wrap:wrap;">
                  <span style="font-size:1.5rem;">${i + 1}. ${x.icon} <strong style="font-size:1.1rem;letter-spacing:2px;">${x.hint}</strong></span>
                  <input class="ipad-text-input" style="width:120px;" type="text" data-expected-text="${x.ans}" placeholder="Nhập từ..." autocomplete="off" autocapitalize="off" />
                </div>
                <span class="vi-sub">${x.vi}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 6 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 6. Read the story. Then answer the questions.<span class="vi-sub">Phần 6. Đọc đoạn truyện (Chú vịt con xấu xí) và trả lời câu hỏi.</span></h3>
          <div class="ws-hint" style="background:#fffbeb;border-left-color:#f59e0b;color:#1e293b;">
            "He is not a duckling. He is a swan! Other swans are his friends. People watch him swim and children throw bread to him. He hears them say, 'The new swan is the most beautiful of all.' At last he belongs."
            <span class="vi-sub">Chú không phải vịt con. Chú là một chú thiên nga! Các chú thiên nga khác là bạn của chú. Mọi người ngắm chú bơi và trẻ em ném bánh mì cho chú. Chú nghe họ nói: "Chú thiên nga mới là đẹp nhất trong tất cả." Cuối cùng chú cũng tìm thấy nơi thuộc về mình.</span>
          </div>
          <div class="ws-list">
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">1. What is the duckling now?<span class="vi-sub">1. Chú vịt con bây giờ là con gì?</span></div>
              ${choicePillsHtml("ea6_0", ["a. a duck", "b. a man", "c. a swan", "d. a child"], "c. a swan")}
              <div class="ws-feedback-line hidden"></div>
            </div>
            <div class="ws-card">
              <div class="ws-inline" style="flex-wrap:wrap;">
                <span>2. "The new swan is the</span>
                <input class="ipad-text-input" style="width:180px;" type="text" data-expected-text="most beautiful" placeholder="Điền 2 từ..." autocomplete="off" autocapitalize="off" />
                <span>of all."</span>
              </div>
              <span class="vi-sub">2. Mọi người nói gì về chú thiên nga mới?</span>
            </div>
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">3. How does he feel at the end of the story?<span class="vi-sub">3. Cuối truyện chú cảm thấy thế nào?</span></div>
              ${choicePillsHtml("ea6_2", ["a. sad", "b. ugly", "c. thin", "d. glad"], "d. glad")}
              <div class="ws-feedback-line hidden"></div>
            </div>
          </div>
        </div>

        <!-- PART 7 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 7. Read and circle the letter of the correct answer.<span class="vi-sub">Phần 7. Đọc đoạn hội thoại (Fun on a Hot Day) và chọn đáp án đúng.</span></h3>
          <div class="ws-hint" style="background:#f0f9ff;border-left-color:#0ea5e9;color:#1e293b;">
            <strong>Mom:</strong> It will be too hot to go outside today. We will have to stay indoors. We will find things to do at home.<br/>
            <strong>Rosa:</strong> I do not want to stay home another day! I want to get out of the house.<br/>
            <strong>Joe:</strong> Uncle Jake invited us. We can swim in his pool!
            <span class="vi-sub">Mẹ: Hôm nay trời quá nóng để ra ngoài, ta phải ở trong nhà tìm việc làm. Rosa: Con không muốn ở nhà thêm một ngày nào nữa, con muốn ra khỏi nhà! Joe: Chú Jake mời chúng ta, ta có thể bơi trong hồ nhà chú!</span>
          </div>
          <div class="ws-list">
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">1. What will it be like outside?<span class="vi-sub">1. Thời tiết bên ngoài sẽ thế nào?</span></div>
              ${choicePillsHtml("ea7_0", ["a. It will be very cold.", "b. It will be very hot."], "b. It will be very hot.")}
              <div class="ws-feedback-line hidden"></div>
            </div>
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">2. Where does Mom want to stay?<span class="vi-sub">2. Mẹ muốn ở đâu?</span></div>
              ${choicePillsHtml("ea7_1", ["a. Mom wants to stay outdoors.", "b. Mom wants to stay indoors."], "b. Mom wants to stay indoors.")}
              <div class="ws-feedback-line hidden"></div>
            </div>
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">3. What does Rosa want to do?<span class="vi-sub">3. Rosa muốn làm gì?</span></div>
              ${choicePillsHtml("ea7_2", ["a. Rosa wants to stay in the house.", "b. Rosa wants to get out of the house."], "b. Rosa wants to get out of the house.")}
              <div class="ws-feedback-line hidden"></div>
            </div>
            ${p7Prob.map((pr) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text"><strong>${pr.prob}</strong><span class="vi-sub">${pr.vi}</span></div>
                ${choicePillsHtml(pr.id, pr.opts, pr.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 8 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 8. Read the sentences then match (What They Like ↔ Why They Like It).<span class="vi-sub">Phần 8. Đọc và nối việc các bạn thích với lý do.</span></h3>
          <div class="ws-list">
            ${p8.map((x) => `
              <div class="ws-card ws-row-choice">
                <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                ${choicePillsHtml(x.id, p8Opts, x.ans)}
                <div class="ws-feedback-line hidden"></div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- PART 9 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 9. Read these stories. Then answer the questions.<span class="vi-sub">Phần 9. Đọc hai đoạn truyện ngắn và điền từ trả lời câu hỏi.</span></h3>
          <div class="ws-hint" style="background:#fefce8;border-left-color:#eab308;color:#1e293b;">
            <strong>Story 1:</strong> Who woke up? Kate woke up. Kate is checking the bees in the beehive. Bees live close to flowers. Kate is getting honey from the beehive, and then she will take it home to eat.
          </div>
          <div class="ws-list" style="margin-bottom:14px;">
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <span>1.</span>
              <input class="ipad-text-input" style="width:120px;" type="text" data-expected-text="kate" placeholder="Tên..." autocomplete="off" autocapitalize="off" />
              <span>woke up.</span>
            </div>
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <span>2. She checked the</span>
              <input class="ipad-text-input" style="width:120px;" type="text" data-expected-text="bees" placeholder="Từ..." autocomplete="off" autocapitalize="off" />
              <span>in the beehive.</span>
            </div>
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <span>3. She will take it</span>
              <input class="ipad-text-input" style="width:110px;" type="text" data-expected-text="home" placeholder="Từ 1..." autocomplete="off" autocapitalize="off" />
              <span>to</span>
              <input class="ipad-text-input" style="width:110px;" type="text" data-expected-text="eat" placeholder="Từ 2..." autocomplete="off" autocapitalize="off" />
              <span>.</span>
            </div>
          </div>
          <div class="ws-hint" style="background:#fefce8;border-left-color:#eab308;color:#1e293b;">
            <strong>Story 2:</strong> He is not a duckling. He is a swan! Other swans are his friends. People watch him swim and children throw bread to him. He hears them say, "The new swan is the most beautiful of all." At last, he belongs.
          </div>
          <div class="ws-list">
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <span>1. He is not a duckling. What is he now? He is a</span>
              <input class="ipad-text-input" style="width:130px;" type="text" data-expected-text="swan" placeholder="Từ..." autocomplete="off" autocapitalize="off" />
              <span>.</span>
            </div>
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <span>2. What do people say about him? He is the</span>
              <input class="ipad-text-input" style="width:210px;" type="text" data-expected-text="most beautiful of all|most beautiful" placeholder="Điền cụm từ..." autocomplete="off" autocapitalize="off" />
              <span>.</span>
            </div>
          </div>
        </div>

        <!-- PART 10 -->
        <div class="paper-part">
          <h3 class="paper-part-title">Part 10. Look at the picture. Write Yes or No.<span class="vi-sub">Phần 10. Nhìn kỹ tranh hai bạn nhỏ ăn sáng và chọn Yes hoặc No.</span></h3>
          <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;">
            <div style="flex:0 0 auto;margin:0 auto;">${breakfastSvg}</div>
            <div style="flex:1;min-width:260px;" class="ws-list">
              ${p10.map((x) => `
                <div class="ws-card ws-row-choice">
                  <div class="ws-q-text">${x.q}<span class="vi-sub">${x.vi}</span></div>
                  ${choicePillsHtml(x.id, ["Yes", "No"], x.ans)}
                  <div class="ws-feedback-line hidden"></div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    const viBtn = container.querySelector("#togglePaperViBtn");
    const sheetEl = container.querySelector("#engPaperSheet");
    if (viBtn && sheetEl) {
      viBtn.addEventListener("click", () => {
        practiceState.showVi = !practiceState.showVi;
        sheetEl.classList.toggle("show-vi", practiceState.showVi);
        viBtn.classList.toggle("is-on", practiceState.showVi);
        viBtn.textContent = practiceState.showVi ? "🇻🇳 Đang hiện dịch EN / VN" : "🌐 Dịch EN / VN";
      });
    }

    bindChoicePills(container);
  }

  // ==================== PAPER B: ĐỀ THI THỬ ENGLISH B (10 PHẦN ĐỔI CÂU MỚI) ====================
  function renderEnglishPaperB(container) {
    const p1Bank = ["duck", "smile", "pond", "hen", "bee", "bread"];
    const p1 = [
      { id: "eb1_0", icon: "🦆", ans: "duck" },
      { id: "eb1_1", icon: "😊", ans: "smile" },
      { id: "eb1_2", icon: "🐝", ans: "bee" },
      { id: "eb1_3", icon: "🍞", ans: "bread" },
      { id: "eb1_4", icon: "🐔", ans: "hen" },
      { id: "eb1_5", icon: "🌊", ans: "pond" }
    ];
    const p2 = [
      { letters: "1. s w n a", ans: "swan" },
      { letters: "2. p o l o", ans: "pool" },
      { letters: "3. h n o e y", ans: "honey" },
      { letters: "4. w r a m", ans: "warm" },
      { letters: "5. n s e t", ans: "nest" },
      { letters: "6. g d a l", ans: "glad" }
    ];
    const p3Bank = ["swim", "inside", "bread", "cold", "eggs", "milk", "ride", "kind"];
    const p3 = [
      { id: "eb3_0", q: "1. Children throw ___ to the swan.", ans: "bread" },
      { id: "eb3_1", q: "2. It is hot outside, so we stay ___.", ans: "inside" },
      { id: "eb3_2", q: "3. Joe gathers ___ from his hens.", ans: "eggs" },
      { id: "eb3_3", q: "4. Jane likes to drink fresh ___.", ans: "milk" },
      { id: "eb3_4", q: "5. Jan likes to ___ her horse.", ans: "ride" },
      { id: "eb3_5", q: "6. We can ___ in Uncle Jake's pool.", ans: "swim" },
      { id: "eb3_6", q: "7. Winter is very ___.", ans: "cold" },
      { id: "eb3_7", q: "8. Good friends are ___ to each other.", ans: "kind" }
    ];
    const p4 = [
      { id: "eb4_0", icon: "🐛", q: "1. Con bọ", opts: ["bug", "bog"], ans: "bug" },
      { id: "eb4_1", icon: "🥁", q: "2. Cái trống", opts: ["dram", "drum"], ans: "drum" },
      { id: "eb4_2", icon: "☀️", q: "3. Mặt trời", opts: ["sun", "son"], ans: "sun" },
      { id: "eb4_3", icon: "🦆", q: "4. Con vịt", opts: ["duck", "dock"], ans: "duck" }
    ];
    const p5 = [
      { icon: "🪁", hint: "k _ t _", ans: "kite" },
      { icon: "🦴", hint: "b _ n _", ans: "bone" },
      { icon: "🪢", hint: "r _ p _", ans: "rope" },
      { icon: "👃", hint: "n _ s _", ans: "nose" }
    ];
    const p8Opts = [
      "a. She likes to swim in the cool pool.",
      "b. He likes to read books indoors.",
      "c. She likes to make honey toast.",
      "d. He likes to feed the white swans."
    ];
    const p8 = [
      { id: "eb8_0", q: "1. Rosa visits Uncle Jake on a hot day.", ans: "a. She likes to swim in the cool pool." },
      { id: "eb8_1", q: "2. Tom stays home on a rainy afternoon.", ans: "b. He likes to read books indoors." },
      { id: "eb8_2", q: "3. Lily buys a jar of sweet honey.", ans: "c. She likes to make honey toast." },
      { id: "eb8_3", q: "4. Ben brings bread to the lake.", ans: "d. He likes to feed the white swans." }
    ];
    const p10 = [
      { id: "eb10_0", q: "1. Two children are playing in the sunny park.", ans: "Yes" },
      { id: "eb10_1", q: "2. There is a white swan swimming in the pond.", ans: "Yes" },
      { id: "eb10_2", q: "3. It is snowing outside.", ans: "No" },
      { id: "eb10_3", q: "4. A girl is riding a green bicycle.", ans: "Yes" },
      { id: "eb10_4", q: "5. The children look sad.", ans: "No" },
      { id: "eb10_5", q: "6. There are trees and grass in the park.", ans: "Yes" }
    ];

    container.innerHTML = `
      <div class="paper-b-note" style="background:#eef2ff;border-color:#a5b4fc;color:#312e81;">
        📖 <strong>Đề thi thử English B (10 phần mới)</strong> — Giữ đúng 100% cấu trúc 10 phần của đề gốc và khớp file <em>Mock-Test-1-English-2.pdf</em>!
      </div>
      <div class="ws-section"><h3>Part 1. Look and label the pictures.</h3>
        <div class="ws-grid">${p1.map((x, i) => `<div class="ws-card ws-row-choice"><div class="ws-q-text" style="font-size:1.8rem;">${i + 1}. ${x.icon}</div>${choicePillsHtml(x.id, p1Bank, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 2. Write the letters in the right order to make a word.</h3>
        <div class="ws-grid">${p2.map((x) => `<div class="ws-card ws-inline" style="justify-content:space-between;flex-wrap:wrap;"><strong style="letter-spacing:2px;">${x.letters}</strong><input class="ipad-text-input" style="width:140px;" type="text" data-expected-text="${x.ans}" placeholder="Nhập từ đúng..." autocomplete="off" autocapitalize="off" /></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 3. Choose the word that completes each sentence.</h3>
        <div class="ws-list">${p3.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, p3Bank, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 4. Look at the picture. Circle the correct word.</h3>
        <div class="ws-grid">${p4.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text" style="font-size:1.5rem;">${x.icon} <span style="font-size:0.95rem;">${x.q}</span></div>${choicePillsHtml(x.id, x.opts, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 5. Complete the word (magic-e: kite, bone, rope, nose).</h3>
        <div class="ws-grid">${p5.map((x, i) => `<div class="ws-card ws-inline" style="justify-content:space-between;flex-wrap:wrap;"><span style="font-size:1.5rem;">${i + 1}. ${x.icon} <strong style="font-size:1.1rem;letter-spacing:2px;">${x.hint}</strong></span><input class="ipad-text-input" style="width:120px;" type="text" data-expected-text="${x.ans}" placeholder="Nhập từ..." autocomplete="off" autocapitalize="off" /></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 6. Read the story and answer.</h3>
        <div class="ws-hint">"Spring comes! The ugly duckling sees three white swans on the lake. He looks in the water and sees a beautiful swan. He is not ugly anymore. Now he has many friends and feels very happy."</div>
        <div class="ws-list">
          <div class="ws-card ws-row-choice"><div class="ws-q-text">1. When does the duckling see the white swans?</div>${choicePillsHtml("eb6_0", ["a. In winter", "b. In spring", "c. At night"], "b. In spring")}<div class="ws-feedback-line hidden"></div></div>
          <div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>2. He looks in the water and sees a</span><input class="ipad-text-input" style="width:160px;" type="text" data-expected-text="beautiful swan" placeholder="2 từ..." autocomplete="off" autocapitalize="off" /><span>.</span></div>
          <div class="ws-card ws-row-choice"><div class="ws-q-text">3. How does he feel now?</div>${choicePillsHtml("eb6_2", ["a. angry", "b. tired", "c. happy"], "c. happy")}<div class="ws-feedback-line hidden"></div></div>
        </div>
      </div>
      <div class="ws-section"><h3>Part 7. Read and choose the Problem &amp; Solution.</h3>
        <div class="ws-hint"><strong>Dad:</strong> It is raining hard outside. We cannot play soccer in the yard.<br/><strong>Ben:</strong> Oh no! I am bored at home.<br/><strong>Mom:</strong> Let's bake warm cookies and play board games together!</div>
        <div class="ws-list">
          <div class="ws-card ws-row-choice"><div class="ws-q-text">1. What is the weather like outside?</div>${choicePillsHtml("eb7_0", ["a. It is sunny.", "b. It is raining hard."], "b. It is raining hard.")}<div class="ws-feedback-line hidden"></div></div>
          <div class="ws-card ws-row-choice"><div class="ws-q-text">2. Problem: They cannot play soccer outside. What is Mom's solution?</div>${choicePillsHtml("eb7_1", ["a. Bake cookies and play board games indoors.", "b. Run outside in the rain."], "a. Bake cookies and play board games indoors.")}<div class="ws-feedback-line hidden"></div></div>
        </div>
      </div>
      <div class="ws-section"><h3>Part 8. Match What They Do ↔ Why They Like It.</h3>
        <div class="ws-list">${p8.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, p8Opts, x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
      <div class="ws-section"><h3>Part 9. Read the short story and fill in the blanks.</h3>
        <div class="ws-hint">"Every morning, Joe wakes up early on the farm. He goes to the barn and feeds his hens. He puts the warm eggs in a basket and brings them to Mom."</div>
        <div class="ws-list">
          <div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>1. Who wakes up early?</span><input class="ipad-text-input" style="width:110px;" type="text" data-expected-text="joe" placeholder="Tên..." autocomplete="off" autocapitalize="off" /><span>wakes up early.</span></div>
          <div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>2. What does he put in a basket? He puts the warm</span><input class="ipad-text-input" style="width:110px;" type="text" data-expected-text="eggs" placeholder="Từ..." autocomplete="off" autocapitalize="off" /><span>in a basket.</span></div>
          <div class="ws-card ws-inline" style="flex-wrap:wrap;"><span>3. Who does he bring them to? He brings them to</span><input class="ipad-text-input" style="width:110px;" type="text" data-expected-text="mom" placeholder="Từ..." autocomplete="off" autocapitalize="off" /><span>.</span></div>
        </div>
      </div>
      <div class="ws-section"><h3>Part 10. Look at the park scene (☀️ 🌳 🚲👧 🦢🌊 😊) and choose Yes or No.</h3>
        <div class="ws-list">${p10.map((x) => `<div class="ws-card ws-row-choice"><div class="ws-q-text">${x.q}</div>${choicePillsHtml(x.id, ["Yes", "No"], x.ans)}<div class="ws-feedback-line hidden"></div></div>`).join("")}</div>
      </div>
    `;
    bindChoicePills(container);
  }

  // ==================== PAPER B: MATH (15 BÀI GIỐNG HỆT PDF) ====================
  function renderMathPaperB(container) {
    const p1 = [
      { l: "a", total: 58, tens: 50, ones: 8, sub: 4, ans: 54 },
      { l: "b", total: 39, tens: 30, ones: 9, sub: 6, ans: 33 },
      { l: "c", total: 77, tens: 70, ones: 7, sub: 5, ans: 72 }
    ];
    const p2 = [
      ["a", 16, 9, 7], ["b", 15, 7, 8], ["c", 12, 5, 7],
      ["d", 14, 8, 6], ["e", 18, 9, 9], ["f", 13, 8, 5]
    ];
    const p3 = [
      ["a", 7, 4, 3], ["b", 8, 5, 3], ["c", 9, 3, 6],
      ["d", 6, 2, 4], ["e", 8, 1, 7], ["f", 9, 6, 3]
    ];
    const p4 = [
      ["a", 58, 3, 55], ["b", 69, 4, 65], ["c", 47, 6, 41],
      ["d", 35, 2, 33], ["e", 76, 5, 71], ["f", 94, 3, 91]
    ];
    const p5 = [
      ["a", 7, 4, 30, 44], ["b", 5, 3, 20, 33],
      ["c", 6, 5, 40, 25], ["d", 9, 2, 50, 42]
    ];
    const p6 = [
      ["a", 64, 20, 44], ["b", 87, 50, 37], ["c", 79, 30, 49],
      ["d", 86, 52, 34], ["e", 78, 45, 33], ["f", 96, 33, 63]
    ];
    const p7 = [
      ["a", 4, 5, 20, "🔵"], ["b", 3, 4, 12, "🟢"],
      ["c", 5, 3, 15, "🔴"], ["d", 3, 10, 30, "🟡"]
    ];
    const p8 = [
      ["a", 4, 3, 12, "⭐"], ["b", 2, 6, 12, "🟣"],
      ["c", 5, 2, 10, "🟠"], ["d", 3, 5, 15, "🍓"]
    ];
    const p9 = [
      ["a", "5 + 5 + 5 + 5", "5 multiplied by 4", 20, 4, 5, "🟠"],
      ["b", "3 + 3 + 3 + 3 + 3 + 3", "3 multiplied by 6", 18, 6, 3, "🟢"],
      ["c", "4 + 4 + 4", "4 multiplied by 3", 12, 3, 4, "🔴"],
      ["d", "10 + 10 + 10 + 10", "10 multiplied by 4", 40, 4, 10, "🔵"]
    ];
    const p10 = [
      ["a", "6 + 6 + 6 + 6", "6 × 4", 24],
      ["b", "4 + 4 + 4 + 4 + 4 + 4", "4 × 6", 24],
      ["c", "8 + 8 + 8", "8 × 3", 24],
      ["d", "2 + 2 + 2 + 2 + 2 + 2", "2 × 6", 12],
      ["e", "5 + 5 + 5 + 5 + 5", "5 × 5", 25],
      ["f", "7 + 7", "7 × 2", 14]
    ];
    const p11 = [
      ["a", 4, 2, 8, "🍊"], ["b", 3, 5, 15, "🌽"],
      ["c", 4, 4, 16, "🍏"], ["d", 5, 4, 20, "🍓"]
    ];
    const p12 = [
      ["a", "7 × 1 =", 7], ["b", "8 × 0 =", 0], ["c", "[ ? ] × 1 = 9", 9], ["d", "5 × [ ? ] = 0", 0],
      ["e", "4 × 0 =", 0], ["f", "6 × [ ? ] = 6", 1], ["g", "0 × 3 =", 0], ["h", "[ ? ] × 1 = 2", 2]
    ];
    const p13 = [
      ["a", 15, 8, 7], ["b", 14, 9, 5], ["c", 13, 7, 6], ["d", 12, 3, 9]
    ];
    const p14 = [
      ["a", 6, 12, 24], ["b", 8, 16, 32], ["c", 3, 6, 12], ["d", 9, 18, 36]
    ];
    const p15 = [
      ["a", "6 , 8 , 10", 12, 14], ["b", "8 , 12 , 16", 20, 24],
      ["c", "24 , 28 , 32", 36, 40], ["d", "42 , 44 , 46", 48, 50]
    ];

    container.innerHTML = `
      <div class="paper-b-note">📝 <strong>Đề thi thử Math B (15 bài)</strong> — Khớp 100% với file <em>Mock-Test-1-Math-Starters-2.pdf</em> để bé làm trực tiếp trên iPad!</div>

      <div class="ws-section">
        <h3>1- Complete these. (Tách số để trừ)</h3>
        <div class="ws-grid">
          ${p1.map((x) => `
            <div class="ws-card">
              <div class="ws-eq-main">${x.l}) ${x.total} − ${x.sub} = ${numInput(`mb1_${x.l}1`, x.ans)}</div>
              <div class="ws-eq-sub">${x.tens} + ${numInput(`mb1_${x.l}2`, x.ones)} − ${x.sub} = ${numInput(`mb1_${x.l}3`, x.ans)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>2- Answer these. (Trừ có nhớ trong phạm vi 20)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p2.map(([l, a, b, ans]) => `
            <div class="ws-card ws-inline"><span>${l}) ${a} − ${b} =</span>${numInput(`mb2_${l}`, ans)}</div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>3- Write the answers. (Trừ số tròn chục)</h3>
        <div class="ws-grid">
          ${p3.map(([l, a, b, ans]) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${l}) ${a} − ${b} =</span>${numInput(`mb3_${l}1`, ans)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; ${a * 10} − ${b * 10} =</span>${numInput(`mb3_${l}2`, ans * 10)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>4- Complete these. (Trừ 2 chữ số cho 1 chữ số)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p4.map(([l, a, b, ans]) => `
            <div class="ws-card ws-inline"><span>${l}) ${a} − ${b} =</span>${numInput(`mb4_${l}`, ans)}</div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>5- Cover the rods to help answer these. 👆 (Chạm thanh xanh để che!)</h3>
        <div class="ws-grid">
          ${p5.map(([l, t, o, sub, ans]) => `
            <div class="ws-card">
              <div class="ws-inline" style="margin-bottom:10px;"><strong>${l}) ${t * 10 + o} − ${sub} =</strong>${numInput(`mb5_${l}`, ans)}</div>
              ${renderRodsBlock(t, o)}
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>6- Answer these. (Đặt tính trừ)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p6.map(([l, a, b, ans]) => `
            <div class="ws-card ws-vert-card">
              <span class="ws-vert-lbl">${l})</span>
              <div class="ws-vert-stack">
                <div>${a}</div>
                <div class="ws-vert-line">− ${b}</div>
                <div>${numInput(`mb6_${l}`, ans)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>7- Count these groups. Complete each sentence.</h3>
        <div class="ws-grid">
          ${p7.map(([l, g, per, tot, icon]) => `
            <div class="ws-card">
              ${renderDotGroups(g, per, icon)}
              <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                <span>${l})</span>${numInput(`mb7_${l}1`, g)}<span>groups of ${per} makes</span>${numInput(`mb7_${l}2`, tot)}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>8- Count these objects in groups. Complete each sentence.</h3>
        <div class="ws-grid">
          ${p8.map(([l, g, per, tot, icon]) => `
            <div class="ws-card">
              ${renderDotGroups(g, per, icon)}
              <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                <span>${l})</span>${numInput(`mb8_${l}1`, g)}<span>groups of</span>${numInput(`mb8_${l}2`, per)}<span>=</span>${numInput(`mb8_${l}3`, tot)}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>9- Multiply these. Count the groups to help.</h3>
        <div class="ws-grid">
          ${p9.map(([l, addStr, mulStr, ans, g, per, icon]) => `
            <div class="ws-card">
              ${renderDotGroups(g, per, icon)}
              <div class="ws-inline" style="margin-top:8px;flex-wrap:wrap;"><span>${l}) ${addStr} =</span>${numInput(`mb9_${l}1`, ans)}</div>
              <div class="ws-inline" style="margin-top:6px;flex-wrap:wrap;"><span>${mulStr} =</span>${numInput(`mb9_${l}2`, ans)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>10- Answer these.</h3>
        <div class="ws-grid">
          ${p10.map(([l, addStr, mulStr, ans]) => `
            <div class="ws-card">
              <div class="ws-inline" style="flex-wrap:wrap;"><span>${l}) ${addStr} =</span>${numInput(`mb10_${l}1`, ans)}</div>
              <div class="ws-inline" style="margin-top:6px;"><span>&nbsp;&nbsp; ${mulStr} =</span>${numInput(`mb10_${l}2`, ans)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>11- Write multiplications to match each of these.</h3>
        <div class="ws-grid">
          ${p11.map(([l, g, per, tot, icon]) => `
            <div class="ws-card">
              ${renderDotGroups(g, per, icon)}
              <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                <span>${l})</span>${numInput(`mb11_${l}1`, g)}<span>×</span>${numInput(`mb11_${l}2`, per)}<span>=</span>${numInput(`mb11_${l}3`, tot)}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>12- Answer these. (Nhân với 0 và 1)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p12.map(([l, txt, ans]) => `
            <div class="ws-card ws-inline"><span>${l}) ${txt}</span>${numInput(`mb12_${l}`, ans)}</div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>13- Write the answers. (Gia đình số — Fact Families)</h3>
        <div class="ws-grid">
          ${p13.map(([l, sum, x, y]) => `
            <div class="ws-card">
              <div style="font-size:1.15rem;font-weight:900;color:#1d4ed8;margin-bottom:8px;">${l}) Bộ số: ${sum} &nbsp;•&nbsp; ${x} &nbsp;•&nbsp; ${y}</div>
              <div class="ws-grid-2-tight">
                <div class="ws-inline"><span>${x} + ${y} =</span>${numInput(`mb13_${l}1`, sum)}</div>
                <div class="ws-inline"><span>${sum} − ${x} =</span>${numInput(`mb13_${l}2`, y)}</div>
                <div class="ws-inline"><span>${y} + ${x} =</span>${numInput(`mb13_${l}3`, sum)}</div>
                <div class="ws-inline"><span>${sum} − ${y} =</span>${numInput(`mb13_${l}4`, x)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>14- Complete these. (Nhân 2 và nhân 4)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p14.map(([l, f, a2, a4]) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${l}) 2 × ${f} =</span>${numInput(`mb14_${l}1`, a2)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp; 4 × ${f} =</span>${numInput(`mb14_${l}2`, a4)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>15- Write the next two numbers in each sequence.</h3>
        <div class="ws-grid">
          ${p15.map(([l, seq, a1, a2]) => `
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <strong>${l}) ${seq} ,</strong>${numInput(`mb15_${l}1`, a1)}<span>,</span>${numInput(`mb15_${l}2`, a2)}
            </div>
          `).join("")}
        </div>
      </div>
    `;

    container.querySelectorAll(".rod-bar").forEach((rod) => {
      rod.addEventListener("click", () => rod.classList.toggle("covered"));
    });
  }

  // ==================== PAPER B: SCIENCE (7 PHẦN GIỐNG HỆT PDF) ====================
  function renderSciencePaperB(container) {
    const p1 = [
      ["1. Washing your hands with soap helps keep germs away.", "True", "Rửa tay bằng xà phòng giúp tránh vi trùng."],
      ["2. Eating only candy and chips is a healthy habit.", "False", "⚠️ Câu bẫy! Chỉ ăn kẹo & bim bim không lành mạnh."],
      ["3. Sleeping well at night helps your body stay strong.", "True", "Ngủ đủ giấc giúp cơ thể khỏe mạnh."],
      ["4. Germs are so tiny that you cannot see them easily.", "True", "Vi trùng siêu nhỏ khó nhìn thấy bằng mắt thường."],
      ["5. A rock is a liquid.", "False", "Đá là chất rắn (solid)."],
      ["6. Water changes into ice when it freezes.", "True", "Nước đóng băng (freeze) thành đá."],
      ["7. Oxygen in the air is a solid.", "False", "⚠️ Câu bẫy! Ô-xy là chất khí (gas)."],
      ["8. Your skin can heal a small cut by itself.", "True", "Da có thể tự lành vết cắt nhỏ."]
    ];
    const p2 = [
      ["🪑 chair", "solid"], ["🥛 milk", "liquid"], ["🎈 air inside", "gas"],
      ["🧃 orange juice", "liquid"], ["📚 book", "solid"]
    ];
    const p3 = [
      ["🩹 Put on a bandage", "4"],
      ["🧼💧 Wash with soap", "2"],
      ["🤕 Get a small cut", "1"],
      ["🧻 Dry with towel", "3"]
    ];
    const p4 = [
      ["1. Wear a ___ when you go on a boat. It helps you stay safe in water.", ["a. helmet", "b. life jacket"], "b. life jacket"],
      ["2. A heavy stone goes to the bottom of the water. It will ___.", ["a. sink", "b. float"], "a. sink"],
      ["3. Brushing your teeth every morning and night is a good ___.", ["a. habit", "b. rust"], "a. habit"],
      ["4. Steam coming out of a hot kettle is a ___.", ["a. gas", "b. solid"], "a. gas"],
      ["5. Everything around us that takes up space and has mass is ___.", ["a. Weight", "b. Matter"], "b. Matter"],
      ["6. ___ means to change from a solid to a liquid when it gets warm.", ["a. Melt", "b. Freeze"], "a. Melt"],
      ["7. Put a ___ on a cut to keep it clean and safe from germs.", ["a. bandage", "b. sunscreen"], "a. bandage"]
    ];
    const p5 = [
      ["📎 1) You can ___ a paper clip.", "bend"],
      ["📎 2) It changes ___.", "shape"],
      ["🧊 3) Ice can ___ in the sun.", "melt"],
      ["🧊 4) It turns into a ___.", "liquid"]
    ];
    const p6 = [
      ["🪥", "Brush your teeth", true],
      ["🍭🍟", "Eat lots of candy", false],
      ["🥗🍎", "Eat fruits & veggies", true],
      ["📱🌙", "Stay up very late", false],
      ["🏃‍♂️", "Do exercise", true],
      ["🧼✋", "Wash your hands", true]
    ];
    const p7 = [
      ["1. It is long, flat, and thin.", "ruler"],
      ["2. It is heavy, rectangular, and hard.", "brick"],
      ["3. It is big, light, and soft.", "pillow"],
      ["4. It is sweet, cold, and liquid.", "apple juice"]
    ];

    container.innerHTML = `
      <div class="paper-b-note">📝 <strong>Đề thi thử Science B (7 phần)</strong> — Khớp 100% với file <em>Mock-Test-1-Science-2.pdf</em> để bé chạm chọn ngay trên iPad!</div>

      <div class="ws-section">
        <h3>Part 1. Circle True or False.</h3>
        <div class="ws-list">
          ${p1.map(([q, ans, exp], i) => `
            <div class="ws-card ws-row-choice" data-explain="${exp}">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`scb1_${i}`, ["True", "False"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 2. Choose solid, liquid, or gas.</h3>
        <div class="ws-list">
          ${p2.map(([item, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${i + 1}. ${item}</div>
              ${choicePillsHtml(`scb2_${i}`, ["solid", "liquid", "gas"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 3. Number the steps (1–4) to take care of a small cut.</h3>
        <p class="ws-hint">1. Get a small cut → 2. Wash with soap → 3. Dry with towel → 4. Put on a bandage</p>
        <div class="ws-grid">
          ${p3.map(([label, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${label}</div>
              ${choicePillsHtml(`scb3_${i}`, ["1", "2", "3", "4"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 4. Circle the letter of the correct answer.</h3>
        <div class="ws-list">
          ${p4.map(([q, opts, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`scb4_${i}`, opts, ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 5. Complete the sentences. (Word bank: melt, bend, shape, liquid)</h3>
        <div class="ws-list">
          ${p5.map(([q, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`scb5_${i}`, ["melt", "bend", "shape", "liquid"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 6. Tick (✓) the pictures that show healthy habits. (Chạm để đánh dấu ✓)</h3>
        <div class="tick-grid">
          ${p6.map(([icon, lbl, ok], i) => tickCardHtml(`scb6_${i}`, icon, lbl, ok)).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 7. Choose the object described below. (🧱 brick, 📏 ruler, 🛏️ pillow, 🧃 apple juice)</h3>
        <div class="ws-list">
          ${p7.map(([q, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`scb7_${i}`, ["brick", "ruler", "pillow", "apple juice"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    bindChoicePills(container);
    bindTickCards(container);
  }

  // ==================== PAPER B: SOCIAL STUDIES (6 PHẦN GIỐNG HỆT PDF) ====================
  function renderSocialPaperB(container) {
    const bank1 = ["the city", "tractor", "outdoors", "subway", "indoors", "the country"];
    const p1 = [
      ["1. 🚜", "tractor"],
      ["2. 🚇", "subway"],
      ["3. 🏙️", "the city"],
      ["4. 🌾🏡", "the country"],
      ["5. 🛋️🏠 (inside the house)", "indoors"],
      ["6. 🌳☀️ (outside in the yard)", "outdoors"]
    ];
    const p2 = [
      ["1. 📋🚫 (No running, No food...)", ["neighbors", "rules"], "rules"],
      ["2. 🏘️ (nhiều ngôi nhà trong khu phố)", ["neighborhood", "inhabitants"], "neighborhood"],
      ["3. 🤝🏠🏠 (hàng xóm 2 nhà cạnh nhau)", ["neighbors", "rules"], "neighbors"],
      ["4. 🚶‍♀️🚶‍♂️👨‍👩‍👧 (người dân sống trên phố)", ["neighborhood", "inhabitants"], "inhabitants"]
    ];
    const bank3 = ["factory", "machines", "raw materials", "factory workers", "manufactured products"];
    const p3 = [
      ["1. 🪵🍊🐑 (wood, fruit, wool)", "raw materials"],
      ["2. 👷‍♀️👷‍♂️ (workers on line)", "factory workers"],
      ["3. 🧀🥛🥫 (milk, cheese, cans)", "manufactured products"],
      ["4. 🏭 (factory building)", "factory"],
      ["5. ⚙️🤖 (factory machines)", "machines"]
    ];
    const p4 = [
      ["1. Many people in the city work ___ in tall office buildings.", ["a. indoors", "b. on farms", "c. outdoors"], "a. indoors"],
      ["2. Farmers in the country work ___ in the fields.", ["a. in offices", "b. outdoors", "c. indoors"], "b. outdoors"],
      ["3. On a farm, farmers ___ cows, sheep, and chickens.", ["a. grow", "b. raise", "c. drive"], "b. raise"],
      ["4. On a farm, people ___ fresh vegetables.", ["a. raise", "b. build", "c. grow"], "c. grow"],
      ["5. People in ___ live close together.", ["a. the city", "b. the country", "c. farms"], "a. the city"],
      ["6. People in ___ live far apart from each other.", ["a. the city", "b. apartment buildings", "c. the country"], "c. the country"],
      ["7. The ___ train travels underground in big cities.", ["a. tractor", "b. subway", "c. truck"], "b. subway"],
      ["8. People in the country drive cars, trucks, and ___.", ["a. tractors", "b. taxis", "c. subways"], "a. tractors"],
      ["9. Office workers use ___ every day.", ["a. tractors", "b. computers", "c. taxis"], "b. computers"],
      ["10. People in the city often take ___ and the subway.", ["a. tractors", "b. taxis", "c. trucks"], "b. taxis"],
      ["11. ___ are materials found in nature, such as wood and cotton.", ["a. Raw materials", "b. Machines", "c. Factories"], "a. Raw materials"],
      ["12. ___ are made in factories from raw materials.", ["a. Cotton", "b. Manufactured products", "c. Rules"], "b. Manufactured products"],
      ["13. In factories, ___ is transformed into cotton thread.", ["a. wood", "b. cotton", "c. metal"], "b. cotton"]
    ];
    const p5 = [
      ["🧹🤝", "help each other", true],
      ["😡🗣️", "shout at each other", false],
      ["🎁😊", "share things", true],
      ["🗑️🌳", "look after public spaces", true],
      ["🎂🎉", "celebrate parties together", true],
      ["😠💥", "bother each other", false]
    ];
    const p6 = [
      ["🪵 wood logs", "raw materials"],
      ["🥫 canned soup", "manufactured products"],
      ["📓 paper notebook", "manufactured products"],
      ["🧀 cheese pack", "manufactured products"],
      ["🍎 fresh apple", "raw materials"],
      ["🐑 sheep wool", "raw materials"]
    ];

    container.innerHTML = `
      <div class="paper-b-note">📝 <strong>Đề thi thử Social Studies B (6 phần)</strong> — Khớp 100% với file <em>Mock-Test-1-Social-Studies-2.pdf</em> để bé chạm chọn ngay trên iPad!</div>

      <div class="ws-section">
        <h3>I – Describe what each picture shows.</h3>
        <div class="ws-list">
          ${p1.map(([q, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text" style="font-size:1.25rem;">${q}</div>
              ${choicePillsHtml(`ssb1_${i}`, bank1, ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>II – Circle the word that the picture shows.</h3>
        <div class="ws-grid">
          ${p2.map(([q, opts, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`ssb2_${i}`, opts, ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>III – Match the words to the pictures.</h3>
        <div class="ws-list">
          ${p3.map(([q, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`ssb3_${i}`, bank3, ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>IV – Read and analyze. Circle the letter of the correct answer.</h3>
        <div class="ws-list">
          ${p4.map(([q, opts, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${q}</div>
              ${choicePillsHtml(`ssb4_${i}`, opts, ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>V – Tick (✓) the pictures that show good neighbors. (Chạm để đánh dấu ✓)</h3>
        <div class="tick-grid">
          ${p5.map(([icon, lbl, ok], i) => tickCardHtml(`ssb5_${i}`, icon, lbl, ok)).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>VI – Match each item to raw materials or manufactured products.</h3>
        <div class="ws-list">
          ${p6.map(([item, ans], i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${i + 1}. ${item}</div>
              ${choicePillsHtml(`ssb6_${i}`, ["raw materials", "manufactured products"], ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    bindChoicePills(container);
    bindTickCards(container);
  }

  // ==================== PAPER B: LISTENING (4 PHẦN + GIỌNG ĐỌC TIẾNG ANH) ====================
  function renderListeningPaperB(container) {
    const p1 = [
      { id: "lb1_0", num: 1, speak: "Number one. Cake. Cake.", opts: [{ val: "cake", icon: "🎂" }, { val: "lake", icon: "🏞️" }, { val: "bike", icon: "🚲" }], ans: "cake" },
      { id: "lb1_1", num: 2, speak: "Number two. Bus. Bus.", opts: [{ val: "bus", icon: "🚌" }, { val: "cup", icon: "☕" }, { val: "sun", icon: "☀️" }], ans: "bus" },
      { id: "lb1_2", num: 3, speak: "Number three. Bone. Bone.", opts: [{ val: "stone", icon: "🪨" }, { val: "bone", icon: "🦴" }, { val: "cone", icon: "🍦" }], ans: "bone" },
      { id: "lb1_3", num: 4, speak: "Number four. Whale. Whale.", opts: [{ val: "snail", icon: "🐌" }, { val: "train", icon: "🚂" }, { val: "whale", icon: "🐋" }], ans: "whale" },
      { id: "lb1_4", num: 5, speak: "Number five. Rose. Rose.", opts: [{ val: "rose", icon: "🌹" }, { val: "nose", icon: "👃" }, { val: "hose", icon: "🚿" }], ans: "rose" },
      { id: "lb1_5", num: 6, speak: "Number six. Pot. Pot.", opts: [{ val: "hat", icon: "👒" }, { val: "bat", icon: "🏏" }, { val: "pot", icon: "🍲" }], ans: "pot" }
    ];

    const p2Audio = [
      { num: 1, text: "Number one. The boy rides his red bike in the park." },
      { num: 2, text: "Number two. A little bee flies to a yellow flower." },
      { num: 3, text: "Number three. The happy duck swims in the blue pond." },
      { num: 4, text: "Number four. My family eats dinner together at home." },
      { num: 5, text: "Number five. The cat sleeps on a soft pillow." },
      { num: 6, text: "Number six. Two friends play soccer on the green grass." }
    ];

    const p2Pics = [
      { id: "lb2_0", icon: "🦆🌊", cap: "Duck swimming in pond", ans: "3" },
      { id: "lb2_1", icon: "🚴🌳", cap: "Boy riding a bike", ans: "1" },
      { id: "lb2_2", icon: "🐱🛏️", cap: "Cat sleeping on pillow", ans: "5" },
      { id: "lb2_3", icon: "🐝🌼", cap: "Bee flying to flower", ans: "2" },
      { id: "lb2_4", icon: "⚽👧👦", cap: "Friends playing soccer", ans: "6" },
      { id: "lb2_5", icon: "👨‍👩‍👧🍽️", cap: "Family eating dinner", ans: "4" }
    ];

    const p3 = [
      { id: "lb3_0", q: "1. Who gave Ben a new pet? Aunt", suffix: "", speak: "Question one. Hi Ben! Who gave you this cute pet? My Aunt Maya. M, A, Y, A. Maya.", ans: "maya" },
      { id: "lb3_1", q: "2. What kind of pet is it? a", suffix: "", speak: "Question two. What kind of pet is it? It is a little puppy! A puppy.", ans: "puppy|dog" },
      { id: "lb3_2", q: "3. How old is the pet?", suffix: "years old", speak: "Question three. How old is your puppy? He is two years old. Two.", ans: "2|two" },
      { id: "lb3_3", q: "4. What color is the pet?", suffix: "", speak: "Question four. What color is he? He is brown. Brown.", ans: "brown" },
      { id: "lb3_4", q: "5. What does it like to eat?", suffix: "", speak: "Question five. What does your puppy like to eat? He loves to eat fish! Fish.", ans: "fish" }
    ];

    const colors = [
      { name: "blue", hex: "#3b82f6" },
      { name: "red", hex: "#ef4444" },
      { name: "orange", hex: "#f97316" },
      { name: "yellow", hex: "#eab308" },
      { name: "brown", hex: "#92400e" },
      { name: "green", hex: "#22c55e" }
    ];

    const p4 = [
      { id: "lb4_0", item: "1. 🐦🌳 The bird in the tree", speak: "Number one. Look at the bird in the tree. Color the bird blue. Blue.", ans: "blue" },
      { id: "lb4_1", item: "2. ⚽🌿 The ball on the grass", speak: "Number two. Can you see the ball on the grass? Color the ball red. Red.", ans: "red" },
      { id: "lb4_2", item: "3. 🐟🌊 The fish in the pond", speak: "Number three. Look at the fish swimming in the pond. Color the fish orange. Orange.", ans: "orange" },
      { id: "lb4_3", item: "4. 🌼🪑 The flower next to the bench", speak: "Number four. Find the flower next to the bench. Color the flower yellow. Yellow.", ans: "yellow" },
      { id: "lb4_4", item: "5. 🐕🚪 The dog near the gate", speak: "Number five. Now look at the dog near the gate. Color the dog brown. Brown.", ans: "brown" }
    ];

    container.innerHTML = `
      <div class="paper-b-note">🎧 <strong>Đề thi thử Listening B (4 phần)</strong> — Khớp 100% với file <em>Mock-Test-1-Listening-2.pdf</em>! Bấm từng nút <strong>🔊 Nghe</strong> để máy đọc tiếng Anh chuẩn cho bé làm ngay trên iPad.</div>

      <div class="listen-speed-bar">
        <strong>🎚️ Tốc độ giọng đọc tiếng Anh:</strong>
        <div class="filter-pills" id="listenRatePills">
          <button type="button" class="pill ${practiceState.listenRate === 0.72 ? "active" : ""}" data-lrate="0.72">🐢 Chậm (0.72x)</button>
          <button type="button" class="pill ${practiceState.listenRate === 0.85 ? "active" : ""}" data-lrate="0.85">⭐ Vừa (0.85x)</button>
          <button type="button" class="pill ${practiceState.listenRate === 1 ? "active" : ""}" data-lrate="1">🚀 Chuẩn (1.0x)</button>
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 1: Listen and tap the correct picture. (Nghe và chạm chọn đúng hình)</h3>
        <div class="ws-grid">
          ${p1.map((item) => {
            const sel = practiceState.selections[item.id] || "";
            return `
              <div class="ws-card ws-row-choice">
                <div class="listen-q-head">
                  <strong>Câu ${item.num}</strong>
                  <button type="button" class="listen-play-btn" data-speak-text="${item.speak}">🔊 Nghe câu ${item.num}</button>
                </div>
                <div class="touch-choices listen-pic-choices" data-choice-key="${item.id}" data-expected="${item.ans}">
                  ${item.opts.map((o) => `
                    <button type="button" class="touch-pill ${sel === o.val ? "selected" : ""}" data-val="${o.val}" aria-label="${o.val}">
                      <span>${o.icon}</span>
                    </button>
                  `).join("")}
                </div>
                <div class="ws-feedback-line hidden"></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 2: Listen and choose the number (1–6) for each picture.</h3>
        <div class="ws-card" style="margin-bottom:14px;">
          <div style="font-weight:800;margin-bottom:8px;">🎧 Bấm nghe từng câu mô tả (1 → 6):</div>
          <div class="filter-pills">
            ${p2Audio.map((a) => `
              <button type="button" class="listen-play-btn" data-speak-text="${a.text}">🔊 Câu ${a.num}</button>
            `).join("")}
            <button type="button" class="listen-play-btn" data-speak-text="${p2Audio.map((a) => a.text).join(" ... ")}">▶️ Nghe cả 6 câu</button>
          </div>
        </div>
        <div class="ws-grid">
          ${p2Pics.map((pic) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text" style="font-size:1.35rem;">${pic.icon} <span style="font-size:0.95rem;color:#475569;">(${pic.cap})</span></div>
              ${choicePillsHtml(pic.id, ["1", "2", "3", "4", "5", "6"], pic.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 3: Listen and write a word or a number. (Nghe hội thoại về Ben &amp; thú cưng)</h3>
        <div class="ws-list">
          ${p3.map((item) => `
            <div class="ws-card">
              <div class="listen-q-head">
                <span class="ws-q-text" style="margin:0;">${item.q}</span>
                <button type="button" class="listen-play-btn" data-speak-text="${item.speak}">🔊 Nghe câu này</button>
              </div>
              <div class="ws-inline" style="flex-wrap:wrap;">
                <input class="ipad-text-input" type="text" data-expected-text="${item.ans}" placeholder="Nhập từ/số..." autocomplete="off" autocapitalize="off" />
                ${item.suffix ? `<span>${item.suffix}</span>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="ws-section">
        <h3>Part 4: Listen and tap the right color! (Nghe và chạm chọn màu tô cho từng vật)</h3>
        <div class="ws-list">
          ${p4.map((item) => {
            const sel = practiceState.selections[item.id] || "";
            return `
              <div class="ws-card ws-row-choice">
                <div class="listen-q-head">
                  <span class="ws-q-text" style="margin:0;">${item.item}</span>
                  <button type="button" class="listen-play-btn" data-speak-text="${item.speak}">🔊 Nghe tô màu</button>
                </div>
                <div class="touch-choices color-swatch-row" data-choice-key="${item.id}" data-expected="${item.ans}">
                  ${colors.map((c) => `
                    <button type="button" class="touch-pill ${sel === c.name ? "selected" : ""}" data-val="${c.name}">
                      <span class="color-dot" style="background:${c.hex};"></span>${c.name}
                    </button>
                  `).join("")}
                </div>
                <div class="ws-feedback-line hidden"></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    container.querySelectorAll("[data-speak-text]").forEach((btn) => {
      btn.addEventListener("click", () => speakListening(btn.dataset.speakText));
    });

    container.querySelectorAll("#listenRatePills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        practiceState.listenRate = parseFloat(pill.dataset.lrate);
        container.querySelectorAll("#listenRatePills .pill").forEach((p) =>
          p.classList.toggle("active", p === pill)
        );
      });
    });

    bindChoicePills(container);
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ==================== ROBUST SPEECH RECOGNITION + LOCAL VOICE RECORDER ====================
  let activeRecognition = null;
  let activeRecBtn = null;
  let activeRecBtnLabel = "";

  function stopActiveRecognition() {
    if (activeRecognition) {
      try {
        activeRecognition.onend = null;
        activeRecognition.onerror = null;
        activeRecognition.onresult = null;
        activeRecognition.abort();
      } catch {
        // Ignore abort errors
      }
      activeRecognition = null;
    }
    if (activeRecBtn) {
      activeRecBtn.classList.remove("is-recording");
      activeRecBtn.textContent = activeRecBtnLabel || "🎤 Bé nói thử";
      activeRecBtn = null;
    }
  }

  function startSpeechPractice({ btn, outEl, lang, keywords, defaultLabel, onResultText }) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      outEl.classList.remove("hidden");
      outEl.textContent = "⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói. Bé hãy dùng nút '🎙️ Ghi âm' bên cạnh để nghe lại giọng mình nhé!";
      return;
    }

    // If tapping the currently listening button, stop it cleanly to finalize transcript
    if (activeRecBtn === btn && activeRecognition) {
      try {
        activeRecognition.stop();
      } catch {
        stopActiveRecognition();
      }
      return;
    }

    // Stop any previous recognition & cancel TTS so audio session doesn't conflict (critical on iPad)
    stopActiveRecognition();
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }

    outEl.classList.remove("hidden");
    outEl.textContent = "🔴 Đang mở micro... Bé hãy nói to và rõ nhé!";

    let latestTranscript = "";
    let allAlternatives = [];
    let hadError = false;
    let finalized = false;

    const finishEvaluation = () => {
      if (finalized) return;
      finalized = true;
      if (activeRecBtn === btn) {
        btn.classList.remove("is-recording");
        btn.textContent = defaultLabel;
        activeRecBtn = null;
        activeRecognition = null;
      }
      if (hadError) return;
      const clean = latestTranscript.trim();
      if (!clean) {
        outEl.textContent =
          "⚠️ Micro không nhận được tiếng nào (kiểm tra xem micro máy có bị tắt tiếng không, hoặc thử nút '🎙️ Ghi âm' bên cạnh nhé!).";
        return;
      }
      if (onResultText) {
        outEl.textContent = onResultText(clean, allAlternatives);
      } else if (keywords && keywords.length) {
        const haystack = [clean, ...allAlternatives].join(" ").toLowerCase();
        const hit = keywords.some((k) => haystack.includes(k.toLowerCase()));
        outEl.textContent = hit
          ? `🗣️ Máy nghe được: "${clean}" — Chuẩn từ khóa rồi, giỏi lắm bé ơi! ⭐⭐⭐`
          : `🗣️ Máy nghe được: "${clean}" — Bé nói rất tự tin! Thử đọc rõ thêm từ khóa gợi ý nhé! ⭐`;
      } else {
        outEl.textContent = `🗣️ Máy nghe được: "${clean}" — Giỏi lắm bé ơi! ⭐`;
      }
    };

    try {
      const rec = new SpeechRec();
      rec.lang = lang || "en-US";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 3;

      activeRecognition = rec;
      activeRecBtn = btn;
      activeRecBtnLabel = defaultLabel;
      btn.classList.add("is-recording");
      btn.textContent = "⏹️ Đang nghe... (Bấm dừng)";

      rec.onstart = () => {
        outEl.textContent = "🎙️ Micro đã sẵn sàng! Bé nói ngay bây giờ nhé...";
      };

      rec.onaudiostart = () => {
        outEl.textContent = "🎙️ Đang thu âm giọng bé... (nói xong đợi 1 giây hoặc bấm 'Đang nghe' để dừng)";
      };

      rec.onresult = (ev) => {
        let combined = "";
        const alts = [];
        for (let i = 0; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res[0] && res[0].transcript) {
            combined += (combined ? " " : "") + res[0].transcript;
          }
          for (let j = 0; j < res.length; j++) {
            if (res[j] && res[j].transcript) alts.push(res[j].transcript);
          }
        }
        latestTranscript = combined.trim();
        allAlternatives = alts;
        if (latestTranscript) {
          outEl.textContent = `🎙️ Đang nghe thấy: "${latestTranscript}"...`;
        }
      };

      rec.onerror = (ev) => {
        hadError = true;
        const code = ev && ev.error ? ev.error : "unknown";
        if (code === "aborted") {
          hadError = false;
          return;
        }
        const msgMap = {
          "not-allowed":
            "⚠️ Trình duyệt đang CHẶN quyền Micro (not-allowed). Hãy bấm biểu tượng ổ khóa/cài đặt trên thanh địa chỉ → Cho phép Micro rồi tải lại trang!",
          "service-not-allowed":
            "⚠️ Dịch vụ nhận diện giọng nói bị tắt (service-not-allowed). Trên iPad: vào Cài đặt → Cài đặt chung → Bàn phím → bật 'Đọc chính tả' (Enable Dictation), hoặc dùng nút '🎙️ Ghi âm'!",
          network:
            "⚠️ Lỗi kết nối dịch vụ giọng nói (network — thường gặp trên trình duyệt Brave/mạng chặn Google Speech). Hãy mở bằng Chrome/Safari hoặc dùng nút '🎙️ Ghi âm' bên cạnh (chạy offline 100%)!",
          "audio-capture":
            "⚠️ Không tìm thấy Micro (audio-capture). Kiểm tra lại tai nghe/micro trên máy hoặc ứng dụng khác đang dùng micro!",
          "no-speech":
            "⚠️ Micro đã mở nhưng chưa nhận được giọng nói (no-speech). Hãy nói to và gần micro hơn, hoặc kiểm tra micro có đang bị Mute không!"
        };
        outEl.textContent =
          msgMap[code] ||
          `⚠️ Chưa nhận được tín hiệu micro (mã lỗi: ${code}). Bé có thể bấm nút '🎙️ Ghi âm' bên cạnh để thu âm nghe lại nhé!`;
        if (activeRecBtn === btn) {
          btn.classList.remove("is-recording");
          btn.textContent = defaultLabel;
          activeRecBtn = null;
          activeRecognition = null;
        }
      };

      rec.onend = () => {
        finishEvaluation();
      };

      rec.start();
    } catch (err) {
      hadError = true;
      stopActiveRecognition();
      outEl.textContent = `⚠️ Không mở được micro (${err && err.message ? err.message : "lỗi trình duyệt"}). Bé hãy dùng nút '🎙️ Ghi âm' bên cạnh nhé!`;
    }
  }

  let activeRecorder = null;
  let activeRecStream = null;
  let activeRecorderBtn = null;
  let activeRecorderTimer = null;

  function pickRecorderMimeType() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
      return "";
    }
    const candidates = [
      "audio/mp4",
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/ogg;codecs=opus"
    ];
    return candidates.find((t) => MediaRecorder.isTypeSupported(t)) || "";
  }

  async function toggleLocalRecorder(btn, outEl, defaultLabel) {
    const idleLabel = defaultLabel || btn.dataset.idleLabel || "🎤 Bé nói thử";
    btn.dataset.idleLabel = idleLabel;

    // Stop if already recording on this button
    if (activeRecorder && activeRecorderBtn === btn) {
      try {
        activeRecorder.stop();
      } catch {
        // Ignore
      }
      return;
    }

    // Stop any previous recorder or speech recognition
    stopActiveRecognition();
    if (activeRecorder) {
      try {
        activeRecorder.stop();
      } catch {
        // Ignore
      }
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      outEl.classList.remove("hidden");
      outEl.textContent = "⚠️ Trình duyệt không hỗ trợ ghi âm trực tiếp — bé hãy đọc to cho ba mẹ nghe nhé!";
      return;
    }

    outEl.classList.remove("hidden");
    outEl.textContent = "🎙️ Đang mở Micro để ghi âm...";

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const mimeType = pickRecorderMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      activeRecorder = recorder;
      activeRecStream = stream;
      activeRecorderBtn = btn;

      let seconds = 0;
      const updateTimerText = () => {
        const mm = Math.floor(seconds / 60);
        const ss = String(seconds % 60).padStart(2, "0");
        outEl.textContent = `🔴 Đang ghi âm giọng bé (${mm}:${ss})... Nói xong bấm '⏹️ Dừng ghi' để nghe lại!`;
      };

      btn.classList.add("is-recording");
      btn.textContent = "⏹️ Dừng ghi";
      updateTimerText();

      if (activeRecorderTimer) clearInterval(activeRecorderTimer);
      activeRecorderTimer = setInterval(() => {
        seconds++;
        updateTimerText();
      }, 1000);

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        if (activeRecorderTimer) {
          clearInterval(activeRecorderTimer);
          activeRecorderTimer = null;
        }
        if (activeRecStream) {
          activeRecStream.getTracks().forEach((t) => t.stop());
          activeRecStream = null;
        }
        btn.classList.remove("is-recording");
        btn.textContent = idleLabel;
        activeRecorder = null;
        activeRecorderBtn = null;

        if (!chunks.length) {
          outEl.textContent = "⚠️ Chưa thu được âm thanh nào — bé thử bấm ghi âm lại nhé!";
          return;
        }
        if (outEl.dataset.blobUrl) {
          try {
            URL.revokeObjectURL(outEl.dataset.blobUrl);
          } catch {
            // Ignore
          }
        }
        const blobType = recorder.mimeType || mimeType || "audio/mp4";
        const blob = new Blob(chunks, { type: blobType });
        const url = URL.createObjectURL(blob);
        outEl.dataset.blobUrl = url;
        outEl.innerHTML = `
          <div style="margin-bottom:6px;">🎧 <strong>Nghe lại giọng bé vừa nói</strong> (so sánh với nút 🔊 Nghe mẫu):</div>
          <audio controls playsinline src="${url}" style="width:100%;max-width:340px;height:40px;"></audio>
        `;
      };

      recorder.start();
    } catch (err) {
      if (activeRecorderTimer) {
        clearInterval(activeRecorderTimer);
        activeRecorderTimer = null;
      }
      btn.classList.remove("is-recording");
      btn.textContent = idleLabel;
      outEl.textContent =
        err && err.name === "NotAllowedError"
          ? "⚠️ Bạn chưa cấp quyền Micro cho trang web này. Hãy bấm biểu tượng aA / ổ khóa trên thanh địa chỉ → Cho phép Micro!"
          : `⚠️ Không mở được micro để ghi âm (${err && err.name ? err.name : "lỗi thiết bị"}).`;
    }
  }

  // ==================== PAPER B: SPEAKING ENGLISH (NEW CORNERSTONE 2 — IPAD) ====================
  function renderSpeakingPaperB(container) {
    const examinerQAs = [
      {
        id: "sp_q1",
        tag: "Unit 2 • The Ugly Duckling",
        q: "Why is the duckling sad?",
        a: "He is sad because the other animals are not kind to him. They call him ugly.",
        vi: "Chú vịt con buồn vì các con vật khác không tốt với chú và gọi chú là xấu xí.",
        keywords: ["sad", "ugly", "kind", "animals", "duckling"]
      },
      {
        id: "sp_q2",
        tag: "Unit 2 • The Ugly Duckling",
        q: "What happened to the duckling at the end of the story?",
        a: "He grows up into a beautiful swan! Other swans are his friends.",
        vi: "Chú lớn lên thành một chú thiên nga xinh đẹp và kết bạn với các chú thiên nga khác.",
        keywords: ["swan", "beautiful", "friends"]
      },
      {
        id: "sp_q3",
        tag: "Unit 2 • Fun on a Hot Day",
        q: "What is Rosa's idea on the hot day?",
        a: "Rosa's idea is to swim in Uncle Jake's cool pool.",
        vi: "Ý tưởng của Rosa là sang bơi ở hồ bơi mát lạnh nhà chú Jake.",
        keywords: ["pool", "cool", "swim", "jake", "uncle"]
      },
      {
        id: "sp_q4",
        tag: "Unit 2 • Personal Question",
        q: "What do you want to be when you grow up?",
        a: "When I grow up, I want to be a doctor. I will help people stay healthy!",
        vi: "Khi lớn lên, con muốn làm bác sĩ (hoặc nghề bé thích + I will...).",
        keywords: ["grow", "want", "will", "doctor", "teacher", "pilot", "artist", "soccer"]
      },
      {
        id: "sp_q5",
        tag: "Unit 3 • Who Woke Up?",
        q: "What does Joe get from the hen's nest?",
        a: "Joe is getting lots of eggs from the hen's nest.",
        vi: "Joe đang lấy rất nhiều trứng từ ổ gà mái.",
        keywords: ["eggs", "egg", "hen", "nest", "getting"]
      },
      {
        id: "sp_q6",
        tag: "Unit 3 • Who Woke Up?",
        q: "What happens in the park?",
        a: "Jan is riding a big brown horse in the park. Her friends are petting its soft nose.",
        vi: "Jan đang cưỡi chú ngựa nâu to tên Rose trong công viên.",
        keywords: ["horse", "riding", "park", "rose", "brown", "petting"]
      },
      {
        id: "sp_q7",
        tag: "Unit 3 • Personal Question",
        q: "What do you do when you wake up?",
        a: "When I wake up, I brush my teeth, eat breakfast, and go to school.",
        vi: "Khi thức dậy, con đánh răng, ăn sáng và đi học.",
        keywords: ["wake", "brush", "teeth", "breakfast", "school", "eat"]
      },
      {
        id: "sp_q8",
        tag: "Unit 3 • Playing Ball",
        q: "What ball game or sport do you like?",
        a: "I like soccer! You kick a round ball and run fast.",
        vi: "Con thích bóng đá! (Hoặc basketball, bowling, baseball.)",
        keywords: ["like", "soccer", "basketball", "baseball", "bowling", "ball", "kick"]
      }
    ];

    const descGameItems = [
      {
        id: "sp_dg0",
        clue: "It's long, thin, and yellow. We use it to write. Can you guess what it is?",
        opts: ["✏️ Pencil", "⚽ Soccer ball", "🐴 Horse", "⛑️ Helmet"],
        ans: "✏️ Pencil",
        explain: "Unit 3 p. 170: long, thin, yellow, write → Pencil!"
      },
      {
        id: "sp_dg1",
        clue: "It's round, black and white. You kick it in a game. Can you guess what it is?",
        opts: ["⚽ Soccer ball", "✏️ Pencil", "🦢 Swan", "🍊 Orange"],
        ans: "⚽ Soccer ball",
        explain: "Quả bóng tròn đen trắng dùng chân đá → Soccer ball!"
      },
      {
        id: "sp_dg2",
        clue: "It's big and brown. It has a soft nose, and you can ride it in the park. Can you guess what it is?",
        opts: ["🐴 Horse", "🦢 Swan", "✏️ Pencil", "⚽ Soccer ball"],
        ans: "🐴 Horse",
        explain: "Chú ngựa Rose to màu nâu có cái mũi mềm → Horse!"
      },
      {
        id: "sp_dg3",
        clue: "It's white and beautiful. It swims in the water. Can you guess what it is?",
        opts: ["🦢 Swan", "🐴 Horse", "🍊 Orange", "⛑️ Helmet"],
        ans: "🦢 Swan",
        explain: "Màu trắng, xinh đẹp, bơi dưới nước → Swan!"
      },
      {
        id: "sp_dg4",
        clue: "It's hard and round. You wear it on your head when you ride a bike. Can you guess what it is?",
        opts: ["⛑️ Helmet", "⚽ Soccer ball", "✏️ Pencil", "🍊 Orange"],
        ans: "⛑️ Helmet",
        explain: "Cứng, tròn, đội trên đầu khi đi xe đạp → Helmet!"
      }
    ];

    const grammarSpeakItems = [
      {
        id: "sp_gr0",
        q: "1. [Simple Present] My friends and I ___ in the park after school.",
        speak: "My friends and I play in the park after school.",
        opts: ["play", "plays", "playing"],
        ans: "play",
        explain: "I / You / We / They + động từ nguyên mẫu (play)."
      },
      {
        id: "sp_gr1",
        q: "2. [Object Pronoun] The swan is beautiful. People watch ___ swim.",
        speak: "The swan is beautiful. People watch him swim.",
        opts: ["him", "he", "they"],
        ans: "him",
        explain: "Sau động từ 'watch' dùng Object Pronoun: him."
      },
      {
        id: "sp_gr2",
        q: "3. [Will + Verb] Tomorrow is hot. I ___ Uncle Jake!",
        speak: "Tomorrow is hot. I will call Uncle Jake!",
        opts: ["will call", "will calling", "am call"],
        ans: "will call",
        explain: "Will + động từ nguyên mẫu (will call)."
      },
      {
        id: "sp_gr3",
        q: "4. [Plural Nouns] We went to two ___ this summer. (beach)",
        speak: "We went to two beaches this summer.",
        opts: ["beaches", "beachs", "beach"],
        ans: "beaches",
        explain: "Danh từ tận cùng -ch thêm -es: beach → beaches."
      },
      {
        id: "sp_gr4",
        q: "5. [Present Progressive] Look! Kate ___ honey from the beehive.",
        speak: "Look! Kate is getting honey from the beehive.",
        opts: ["is getting", "are getting", "get"],
        ans: "is getting",
        explain: "Kate (She) đi với 'is + V-ing' → is getting."
      },
      {
        id: "sp_gr5",
        q: "6. [Present Progressive] Mike and Jim ___ eggs and toast.",
        speak: "Mike and Jim are eating eggs and toast.",
        opts: ["are eating", "is eating", "am eating"],
        ans: "are eating",
        explain: "Mike and Jim (They) đi với 'are + V-ing' → are eating."
      },
      {
        id: "sp_gr6",
        q: "7. [Phonics Long a — p. 97] Từ nào có âm Long a giống 'cake'?",
        speak: "snake, lock, chick",
        opts: ["snake", "lock", "chick"],
        ans: "snake",
        explain: "Long a (a_e): cake, bake, snake, plate, lake, whale."
      },
      {
        id: "sp_gr7",
        q: "8. [Phonics Long o — p. 139] Từ nào có âm Long o giống 'rose'?",
        speak: "bone, bun, hill",
        opts: ["bone", "bun", "hill"],
        ans: "bone",
        explain: "Long o (o_e): rose, hole, nose, note, rope, pole, bone."
      }
    ];

    const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    const hasRecorder = Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined");

    container.innerHTML = `
      <div class="paper-b-note" style="background:#f0fdfa;border-color:#5eead4;color:#115e59;">
        🗣️ <strong>Speaking English — Luyện nói tương tác trên iPad</strong> (New Cornerstone 2 • Units 2 &amp; 3). Bé bấm <strong>🔊 Nghe giám khảo hỏi</strong>, tự trả lời to rõ ràng, rồi bấm <strong>🎤 Bé nói thử</strong> hoặc lật xem gợi ý nhé!
      </div>

      <!-- SECTION 1: EXAMINER Q&A -->
      <div class="ws-section">
        <div class="listen-q-head">
          <h3 style="margin:0;">🎤 1. Phỏng vấn Giám khảo (8 câu trọng tâm Unit 2 &amp; Unit 3)</h3>
          <div class="filter-pills" id="spRatePills">
            <button type="button" class="pill ${practiceState.listenRate <= 0.78 ? "active" : ""}" data-srate="0.75">🐢 Chậm (0.75x)</button>
            <button type="button" class="pill ${practiceState.listenRate > 0.78 ? "active" : ""}" data-srate="0.9">⭐ Chuẩn (0.9x)</button>
          </div>
        </div>
        <div class="ws-grid">
          ${examinerQAs.map((item, idx) => `
            <div class="ws-card sp-qa-card" data-keywords="${item.keywords.join(",")}">
              <div class="sp-card-tag">${item.tag}</div>
              <div class="sp-q-line">${idx + 1}. ${item.q}</div>
              <div class="sp-hint-box hidden">
                <div class="sp-model-en">💬 <strong>Mẫu:</strong> ${item.a}</div>
                <div class="sp-model-vi">🇻🇳 ${item.vi}</div>
              </div>
              <div class="zh-speak-actions">
                <button type="button" class="listen-play-btn" data-sp-speak="${escapeAttr(item.q)}">🔊 Nghe câu hỏi</button>
                <button type="button" class="btn btn-sm btn-ghost sp-toggle-hint">👀 Gợi ý</button>
                <button type="button" class="btn btn-sm btn-accent" data-sp-speak="${escapeAttr(item.a)}">🔊 Nghe mẫu</button>
                ${hasRecorder ? `<button type="button" class="btn btn-sm btn-primary" data-sp-rec="${item.id}">🎤 Bé nói thử</button>` : ""}
                <button type="button" class="icon-toggle sp-done-btn" data-sp-done="${item.id}">✅ Đã nói tốt</button>
              </div>
              <div class="zh-mic-result hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- SECTION 2: DESCRIPTION GAME (UNIT 3 p. 170-171) -->
      <div class="ws-section">
        <h3>🔮 2. Trò chơi Đoán đồ vật — Description Game (Unit 3, p. 170–171)</h3>
        <p class="ws-hint">Bấm <strong>🔊 Nghe mô tả</strong>, chọn đồ vật đúng, rồi tập đọc to lại câu mô tả: <em>"It's ___ and ___. Can you guess what it is?"</em> (Sẽ được chấm điểm khi bấm <strong>✅ Chấm bài ngay!</strong>)</p>
        <div class="ws-list">
          ${descGameItems.map((item, i) => `
            <div class="ws-card ws-row-choice" data-explain="${escapeAttr(item.explain)}">
              <div class="ws-q-text">
                <button type="button" class="listen-play-btn" style="padding:5px 12px;font-size:0.86rem;margin-right:6px;" data-sp-speak="${escapeAttr(item.clue)}">🔊 Nghe mô tả ${i + 1}</button>
                <span>"${item.clue}"</span>
              </div>
              ${choicePillsHtml(item.id, item.opts, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- SECTION 3: INTERACTIVE "WHEN I GROW UP" SPEECH BUILDER -->
      <div class="ws-section">
        <h3>🌟 3. Ghép bài thuyết trình "When I Grow Up" (Unit 2, p. 110–111)</h3>
        <p class="ws-hint">Bé bấm chọn thông tin của mình để ghép thành bài nói hoàn chỉnh 4 câu, nghe máy đọc mẫu rồi thuyết trình trước ba mẹ nhé!</p>
        <div class="sp-builder-card">
          <div class="sp-builder-row">
            <span class="sp-builder-lbl">🎂 Tuổi của bé:</span>
            <div class="filter-pills" id="spBuildAge">
              <button type="button" class="pill" data-val="seven">7 years old</button>
              <button type="button" class="pill active" data-val="eight">8 years old</button>
              <button type="button" class="pill" data-val="nine">9 years old</button>
            </div>
          </div>
          <div class="sp-builder-row">
            <span class="sp-builder-lbl">🚲 Bé biết làm gì:</span>
            <div class="filter-pills" id="spBuildCan">
              <button type="button" class="pill active" data-val="ride a bicycle and read books">ride a bicycle &amp; read books</button>
              <button type="button" class="pill" data-val="swim and play soccer">swim &amp; play soccer</button>
              <button type="button" class="pill" data-val="draw pictures and sing songs">draw pictures &amp; sing songs</button>
            </div>
          </div>
          <div class="sp-builder-row">
            <span class="sp-builder-lbl">🚀 Ước mơ lớn lên:</span>
            <div class="filter-pills" id="spBuildJob">
              <button type="button" class="pill active" data-val="a doctor|help people stay healthy">🩺 Doctor</button>
              <button type="button" class="pill" data-val="a teacher|help children learn">👩‍🏫 Teacher</button>
              <button type="button" class="pill" data-val="a pilot|fly big airplanes">✈️ Pilot</button>
              <button type="button" class="pill" data-val="an artist|paint beautiful pictures">🎨 Artist</button>
              <button type="button" class="pill" data-val="a soccer player|score many goals">⚽ Soccer player</button>
            </div>
          </div>
          <div class="sp-speech-output" id="spSpeechOutput"></div>
          <div class="zh-speak-actions" style="margin-top:10px;">
            <button type="button" id="spPlaySpeechBtn" class="listen-play-btn">🔊 Nghe toàn bộ bài nói của bé</button>
            ${hasRecorder ? `<button type="button" id="spRecSpeechBtn" class="btn btn-sm btn-primary">🎤 Bé thuyết trình thử</button>` : ""}
          </div>
          <div id="spSpeechMicOut" class="zh-mic-result hidden"></div>
        </div>
      </div>

      <!-- SECTION 4: SPEAKING GRAMMAR & PHONICS CHECK -->
      <div class="ws-section">
        <h3>🔤 4. Kiểm tra Ngữ pháp &amp; Phonics khi nói (8 câu — Tự chấm điểm)</h3>
        <p class="ws-hint">Chọn đáp án đúng để nói chuẩn 5 điểm ngữ pháp trọng tâm và phát âm chuẩn Long a / Long o!</p>
        <div class="ws-list">
          ${grammarSpeakItems.map((item) => `
            <div class="ws-card ws-row-choice" data-explain="${escapeAttr(item.explain)}">
              <div class="ws-q-text">
                <button type="button" class="speak-mini" data-sp-speak="${escapeAttr(item.speak)}" title="Nghe đọc câu">🔊</button>
                ${item.q}
              </div>
              ${choicePillsHtml(item.id, item.opts, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Bind audio speed selector
    container.querySelectorAll("#spRatePills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        practiceState.listenRate = parseFloat(pill.dataset.srate);
        container.querySelectorAll("#spRatePills .pill").forEach((p) =>
          p.classList.toggle("active", p === pill)
        );
      });
    });

    // Bind speak buttons
    container.querySelectorAll("[data-sp-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakListening(btn.dataset.spSpeak));
    });

    // Bind hint toggles
    container.querySelectorAll(".sp-toggle-hint").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".sp-qa-card").querySelector(".sp-hint-box");
        const isHidden = box.classList.toggle("hidden");
        btn.textContent = isHidden ? "👀 Gợi ý" : "🙈 Ẩn gợi ý";
      });
    });

    // Bind self-check done buttons
    container.querySelectorAll(".sp-done-btn").forEach((btn) => {
      btn.addEventListener("click", () => btn.classList.toggle("is-known"));
    });

    // Speech Builder logic
    let buildAge = "eight";
    let buildCan = "ride a bicycle and read books";
    let buildJob = "a doctor|help people stay healthy";

    function updateSpeechBuilder() {
      const [jobName, jobAction] = buildJob.split("|");
      const speech =
        `Hello! I am ${buildAge} years old. ` +
        `When I was a baby, I was very small and light. ` +
        `Now I can ${buildCan}. ` +
        `When I grow up, I want to be ${jobName}. I will ${jobAction}!`;
      const outEl = container.querySelector("#spSpeechOutput");
      if (outEl) {
        outEl.innerHTML = `<div class="sp-speech-text">"${speech}"</div>`;
        outEl.dataset.speech = speech;
      }
    }

    function bindBuilderGroup(groupId, onSelect) {
      const group = container.querySelector(`#${groupId}`);
      if (!group) return;
      group.querySelectorAll(".pill").forEach((p) => {
        p.addEventListener("click", () => {
          group.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b === p));
          onSelect(p.dataset.val);
          updateSpeechBuilder();
        });
      });
    }

    bindBuilderGroup("spBuildAge", (v) => (buildAge = v));
    bindBuilderGroup("spBuildCan", (v) => (buildCan = v));
    bindBuilderGroup("spBuildJob", (v) => (buildJob = v));
    updateSpeechBuilder();

    const playSpeechBtn = container.querySelector("#spPlaySpeechBtn");
    if (playSpeechBtn) {
      playSpeechBtn.addEventListener("click", () => {
        const speech = container.querySelector("#spSpeechOutput").dataset.speech;
        if (speech) speakListening(speech);
      });
    }

    // Local Voice Recorder for '🎤 Bé nói thử' & '🎤 Bé thuyết trình thử' (works reliably on iPad Safari & all browsers)
    if (hasRecorder) {
      container.querySelectorAll("[data-sp-rec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest(".sp-qa-card");
          const out = card.querySelector(".zh-mic-result");
          toggleLocalRecorder(btn, out, "🎤 Bé nói thử");
        });
      });

      const recSpeechBtn = container.querySelector("#spRecSpeechBtn");
      if (recSpeechBtn) {
        recSpeechBtn.addEventListener("click", () => {
          const out = container.querySelector("#spSpeechMicOut");
          toggleLocalRecorder(recSpeechBtn, out, "🎤 Bé thuyết trình thử");
        });
      }
    }

    bindChoicePills(container);
  }

  function speakChinese(text, rate) {
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ đọc giọng tiếng Trung tự động.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = rate || practiceState.listenRate || 0.8;
    window.speechSynthesis.speak(utter);
  }

  // ==================== PAPER B: CHINESE (SPEAK & WRITE TRÊN IPAD) ====================
  function renderChinesePaperB(container) {
    const speakSentences = [
      { id: "zh_s1", hanzi: "十一, 十二, 十三, 十四, 十五, 十六, 十七, 十八, 十九, 二十", pinyin: "shíyī → èrshí", meaning: "Đếm số từ 11 đến 20" },
      { id: "zh_s2", hanzi: "我有书包。", pinyin: "Wǒ yǒu shūbāo.", meaning: "I have a schoolbag. (Tôi có cặp sách.)" },
      { id: "zh_s3", hanzi: "老师，再见！", pinyin: "Lǎoshī, zàijiàn!", meaning: "Goodbye, teacher! (Em chào cô/thầy ạ!)" },
      { id: "zh_s4", hanzi: "她是我的好朋友。", pinyin: "Tā shì wǒ de hǎo péngyou.", meaning: "She is my good friend. (Cô ấy là bạn thân của tôi.)" },
      { id: "zh_s5", hanzi: "我爱妈妈。", pinyin: "Wǒ ài māma.", meaning: "I love Mom. (Con yêu mẹ.)" },
      { id: "zh_s6", hanzi: "下课了！", pinyin: "Xiàkè le!", meaning: "Class is over! (Tan học rồi!)" }
    ];

    const writeChars = [
      { ch: "书", py: "shū", vi: "sách (book)" },
      { ch: "有", py: "yǒu", vi: "có (have)" },
      { ch: "她", py: "tā", vi: "cô ấy (she)" },
      { ch: "下", py: "xià", vi: "dưới / xuống (down)" },
      { ch: "了", py: "le", vi: "rồi (particle)" },
      { ch: "中", py: "zhōng", vi: "trung (trong 中国)" },
      { ch: "国", py: "guó", vi: "quốc (trong 中国)" },
      { ch: "妈", py: "mā", vi: "mẹ (trong 妈妈)" },
      { ch: "包", py: "bāo", vi: "cặp (trong 书包)" },
      { ch: "再", py: "zài", vi: "tạm biệt (再见)" },
      { ch: "见", py: "jiàn", vi: "gặp lại (再见)" },
      { ch: "十", py: "shí", vi: "10 (mười)" },
      { ch: "一", py: "yī", vi: "1 (một)" },
      { ch: "二", py: "èr", vi: "2 (hai)" },
      { ch: "三", py: "sān", vi: "3 (ba)" },
      { ch: "四", py: "sì", vi: "4 (bốn)" },
      { ch: "五", py: "wǔ", vi: "5 (năm)" },
      { ch: "六", py: "liù", vi: "6 (sáu)" },
      { ch: "七", py: "qī", vi: "7 (bảy)" },
      { ch: "八", py: "bā", vi: "8 (tám)" },
      { ch: "九", py: "jiǔ", vi: "9 (chín)" }
    ];

    const p1Nums = [
      ["十一", "shíyī", 11], ["十六", "shíliù", 16],
      ["十二", "shíèr", 12], ["十七", "shíqī", 17],
      ["十三", "shísān", 13], ["十八", "shíbā", 18],
      ["十四", "shísì", 14], ["十九", "shíjiǔ", 19],
      ["十五", "shíwǔ", 15], ["二十", "èrshí", 20]
    ];

    const p2Words = [
      { id: "zhb2_0", hanzi: "有", py: "yǒu", opts: ["have (có)", "book (sách)", "mom (mẹ)"], ans: "have (có)" },
      { id: "zhb2_1", hanzi: "书", py: "shū", opts: ["book (quyển sách)", "schoolbag (cặp)", "China (Trung Quốc)"], ans: "book (quyển sách)" },
      { id: "zhb2_2", hanzi: "书包", py: "shūbāo", opts: ["schoolbag (cặp sách)", "book (sách)", "goodbye (tạm biệt)"], ans: "schoolbag (cặp sách)" },
      { id: "zhb2_3", hanzi: "再见", py: "zàijiàn", opts: ["goodbye (tạm biệt)", "she (cô ấy)", "have (có)"], ans: "goodbye (tạm biệt)" },
      { id: "zhb2_4", hanzi: "她", py: "tā", opts: ["she (cô ấy)", "mom (mẹ)", "down (dưới)"], ans: "she (cô ấy)" },
      { id: "zhb2_5", hanzi: "中国", py: "Zhōngguó", opts: ["China (Trung Quốc)", "schoolbag (cặp)", "rồi (particle)"], ans: "China (Trung Quốc)" },
      { id: "zhb2_6", hanzi: "妈妈", py: "māma", opts: ["mom (mẹ)", "she (cô ấy)", "goodbye (tạm biệt)"], ans: "mom (mẹ)" },
      { id: "zhb2_7", hanzi: "下", py: "xià", opts: ["down / finish (dưới / xuống)", "rồi (particle)", "have (có)"], ans: "down / finish (dưới / xuống)" },
      { id: "zhb2_8", hanzi: "了", py: "le", opts: ["rồi (completed particle)", "down (xuống)", "book (sách)"], ans: "rồi (completed particle)" }
    ];

    const p3Bank = ["书包", "再见", "她", "妈妈", "十五", "了"];
    const p3Sentences = [
      { id: "zhb3_0", q: "1. 我有 ___。(I have a schoolbag.)", ans: "书包" },
      { id: "zhb3_1", q: "2. 老师，___！(Goodbye, teacher!)", ans: "再见" },
      { id: "zhb3_2", q: "3. ___ 是我的好朋友。(She is my good friend.)", ans: "她" },
      { id: "zhb3_3", q: "4. 我爱 ___。(I love Mom.)", ans: "妈妈" },
      { id: "zhb3_4", q: "5. 10 + 5 = ___ (shíwǔ).", ans: "十五" },
      { id: "zhb3_5", q: "6. 下课 ___！(Class is over!)", ans: "了" }
    ];

    const hasSpeechRec = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    const hasRecorder = Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined");

    container.innerHTML = `
      <div class="paper-b-note" style="background:#fff1f2;border-color:#fda4af;color:#9f1239;">
        🐼 <strong>Chinese (中文) — Luyện thi SPEAK &amp; WRITE trên iPad</strong> (Pages 29–38 • 19 từ vựng). Bé vừa bấm nghe luyện <strong>NÓI</strong>, vừa dùng ngón tay / Apple Pencil tập <strong>VIẾT</strong> chữ Hán trong ô 田字格!
      </div>

      <!-- SPEAKING SECTION -->
      <div class="ws-section">
        <div class="listen-q-head">
          <h3 style="margin:0;">🗣️ 1. Luyện NÓI (Speaking Practice — Nghe mẫu &amp; Đọc to)</h3>
          <div class="filter-pills" id="zhRatePills">
            <button type="button" class="pill ${practiceState.listenRate === 0.7 ? "active" : ""}" data-zrate="0.7">🐢 Chậm (0.7x)</button>
            <button type="button" class="pill ${practiceState.listenRate !== 0.7 ? "active" : ""}" data-zrate="0.85">⭐ Chuẩn (0.85x)</button>
          </div>
        </div>
        <div class="ws-grid">
          ${speakSentences.map((s) => `
            <div class="ws-card zh-speak-card">
              <div class="zh-hanzi-line">${s.hanzi}</div>
              <div class="zh-pinyin-line">${s.pinyin}</div>
              <div class="zh-meaning-line">${s.meaning}</div>
              <div class="zh-speak-actions">
                <button type="button" class="listen-play-btn" data-zh-speak="${s.hanzi}">🔊 Nghe mẫu</button>
                ${hasRecorder ? `<button type="button" class="btn btn-sm btn-accent" data-zh-mic="${s.hanzi}">🎤 Bé đọc thử</button>` : ""}
                <button type="button" class="icon-toggle zh-done-btn" data-zh-done="${s.id}">✅ Đã đọc rõ</button>
              </div>
              <div class="zh-mic-result hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- WRITING CANVAS SECTION -->
      <div class="ws-section">
        <h3>✍️ 2. Bảng Tập VIẾT chữ Hán trên iPad (ô 田字格 — Dùng ngón tay / Apple Pencil)</h3>
        <p class="ws-hint">Chọn một chữ bên dưới rồi đồ nét theo chữ mờ trong khung đỏ. Khi quen tay, bấm <strong>🙈 Ẩn chữ mẫu</strong> để bé tự viết nhớ mặt chữ!</p>

        <div class="zh-char-picker" id="zhCharPicker">
          ${writeChars.map((c, idx) => `
            <button type="button" class="zh-char-btn ${idx === 0 ? "active" : ""}" data-char="${c.ch}" data-py="${c.py}" data-vi="${c.vi}">
              <span class="zh-c-big">${c.ch}</span>
              <span class="zh-c-py">${c.py}</span>
            </button>
          `).join("")}
        </div>

        <div class="zh-canvas-stage">
          <div class="zh-canvas-wrap">
            <canvas id="zhWriteCanvas" width="280" height="280" aria-label="Bảng tập viết chữ Hán"></canvas>
          </div>
          <div class="zh-canvas-side">
            <div class="zh-active-info">
              <div id="zhActiveChar" class="zh-active-hanzi">书</div>
              <div>
                <div id="zhActivePy" style="font-size:1.25rem;font-weight:900;color:#b91c1c;">shū</div>
                <div id="zhActiveVi" style="font-size:0.95rem;color:#475569;font-weight:700;">sách (book)</div>
              </div>
            </div>
            <div class="zh-canvas-btns">
              <button type="button" id="zhSpeakCharBtn" class="btn btn-accent">🔊 Nghe đọc chữ này</button>
              <button type="button" id="zhToggleGuideBtn" class="btn btn-ghost">👁️ Đang hiện chữ mờ</button>
              <button type="button" id="zhClearCanvasBtn" class="btn btn-warn">🧹 Xóa bảng viết lại</button>
            </div>
            <div class="zh-ink-row">
              <span>Màu bút:</span>
              <button type="button" class="ink-dot active" data-ink="#0f172a" style="background:#0f172a;" aria-label="Mực đen"></button>
              <button type="button" class="ink-dot" data-ink="#1d4ed8" style="background:#1d4ed8;" aria-label="Mực xanh"></button>
              <button type="button" class="ink-dot" data-ink="#dc2626" style="background:#dc2626;" aria-label="Mực đỏ"></button>
            </div>
          </div>
        </div>
      </div>

      <!-- PART 1: NUMBERS 11-20 -->
      <div class="ws-section">
        <h3>3. Kiểm tra Số 11–20 — Điền số tương ứng (Part 1)</h3>
        <div class="ws-grid ws-grid-compact">
          ${p1Nums.map(([hz, py, num], i) => `
            <div class="ws-card ws-inline" style="justify-content:space-between;">
              <span>
                <button type="button" class="speak-mini" data-zh-speak="${hz}" title="Nghe đọc">🔊</button>
                <strong style="font-size:1.3rem;color:#b91c1c;">${hz}</strong> <span style="font-size:0.88rem;color:#64748b;">(${py})</span> =
              </span>
              ${numInput(`zhb1_${i}`, num)}
            </div>
          `).join("")}
        </div>
      </div>

      <!-- PART 2: EVERYDAY WORDS -->
      <div class="ws-section">
        <h3>4. Nối chữ Hán với nghĩa đúng — 9 từ vựng (Part 2)</h3>
        <div class="ws-list">
          ${p2Words.map((w, i) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">
                <button type="button" class="speak-mini" data-zh-speak="${w.hanzi}" title="Nghe đọc">🔊</button>
                ${i + 1}. <strong style="font-size:1.35rem;color:#b91c1c;">${w.hanzi}</strong> (${w.py})
              </div>
              ${choicePillsHtml(w.id, w.opts, w.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- PART 3: CHOOSE CORRECT WORD -->
      <div class="ws-section">
        <h3>5. Chọn từ đúng điền vào câu (Part 3)</h3>
        <div class="ws-list">
          ${p3Sentences.map((s) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${s.q}</div>
              ${choicePillsHtml(s.id, p3Bank, s.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Bind speaking buttons
    container.querySelectorAll("[data-zh-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakChinese(btn.dataset.zhSpeak));
    });

    container.querySelectorAll("#zhRatePills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        practiceState.listenRate = parseFloat(pill.dataset.zrate);
        container.querySelectorAll("#zhRatePills .pill").forEach((p) =>
          p.classList.toggle("active", p === pill)
        );
      });
    });

    container.querySelectorAll(".zh-done-btn").forEach((btn) => {
      btn.addEventListener("click", () => btn.classList.toggle("is-known"));
    });

    // Local Voice Recorder for Chinese Speaking practice (works reliably on iPad Safari)
    if (hasRecorder) {
      container.querySelectorAll("[data-zh-mic]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const card = btn.closest(".zh-speak-card");
          const out = card.querySelector(".zh-mic-result");
          toggleLocalRecorder(btn, out, "🎤 Bé đọc thử");
        });
      });
    }

    // Bind Interactive Tianzige Handwriting Canvas
    initChineseCanvas(container);
    bindChoicePills(container);
  }

  function initChineseCanvas(container) {
    const canvas = container.querySelector("#zhWriteCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    let currentChar = "书";
    let showGuide = true;
    let inkColor = "#0f172a";
    let drawing = false;
    let strokes = [];
    let currentStroke = [];

    function redraw() {
      ctx.clearRect(0, 0, size, size);
      // Background
      ctx.fillStyle = "#fffdf9";
      ctx.fillRect(0, 0, size, size);

      // Tianzige dashed cross & diagonals
      ctx.save();
      ctx.strokeStyle = "rgba(220, 38, 38, 0.32)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
      ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
      ctx.moveTo(0, 0); ctx.lineTo(size, size);
      ctx.moveTo(size, 0); ctx.lineTo(0, size);
      ctx.stroke();
      ctx.restore();

      // Faint trace character guide
      if (showGuide) {
        ctx.save();
        ctx.fillStyle = "rgba(220, 38, 38, 0.16)";
        ctx.font = '700 205px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(currentChar, size / 2, size / 2 + 12);
        ctx.restore();
      }

      // Draw user strokes
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      strokes.forEach((st) => {
        if (st.points.length < 2) return;
        ctx.strokeStyle = st.color;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(st.points[0].x, st.points[0].y);
        for (let i = 1; i < st.points.length; i++) {
          ctx.lineTo(st.points[i].x, st.points[i].y);
        }
        ctx.stroke();
      });
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * size,
        y: ((e.clientY - rect.top) / rect.height) * size
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      currentStroke = { color: inkColor, points: [getPos(e)] };
      strokes.push(currentStroke);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      e.preventDefault();
      currentStroke.points.push(getPos(e));
      redraw();
    });

    const stopDraw = () => {
      drawing = false;
    };
    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    // Character selector
    container.querySelectorAll("#zhCharPicker .zh-char-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentChar = btn.dataset.char;
        strokes = [];
        container.querySelectorAll("#zhCharPicker .zh-char-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        container.querySelector("#zhActiveChar").textContent = currentChar;
        container.querySelector("#zhActivePy").textContent = btn.dataset.py;
        container.querySelector("#zhActiveVi").textContent = btn.dataset.vi;
        redraw();
        speakChinese(currentChar);
      });
    });

    container.querySelector("#zhSpeakCharBtn").addEventListener("click", () => speakChinese(currentChar));

    const guideBtn = container.querySelector("#zhToggleGuideBtn");
    guideBtn.addEventListener("click", () => {
      showGuide = !showGuide;
      guideBtn.textContent = showGuide ? "👁️ Đang hiện chữ mờ" : "🙈 Đang ẩn chữ mẫu (Tự viết)";
      redraw();
    });

    container.querySelector("#zhClearCanvasBtn").addEventListener("click", () => {
      strokes = [];
      redraw();
    });

    container.querySelectorAll(".ink-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        inkColor = dot.dataset.ink;
        container.querySelectorAll(".ink-dot").forEach((d) => d.classList.toggle("active", d === dot));
      });
    });

    redraw();
  }

  // ==================== RANDOMIZED RENDERERS ====================
  function renderMathWorksheet(container, d) {
    container.innerHTML = `
      <div class="ws-section">
        <h3>1. Tách số để trừ (Complete these)</h3>
        <div class="ws-grid">
          ${d.p1.map((item, idx) => `
            <div class="ws-card">
              <div class="ws-eq-main">${String.fromCharCode(97 + idx)}) ${item.total} − ${item.sub} = ${numInput(`${item.id}_a`, item.ans)}</div>
              <div class="ws-eq-sub">${item.tens} + ${numInput(`${item.id}_b`, item.ones)} − ${item.sub} = ${numInput(`${item.id}_c`, item.ans)}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>2. Trừ có nhớ trong phạm vi 20 (Answer these)</h3>
        <div class="ws-grid ws-grid-compact">
          ${d.p2.map((item, idx) => `
            <div class="ws-card ws-inline"><span>${String.fromCharCode(97 + idx)}) ${item.a} − ${item.b} =</span>${numInput(item.id, item.ans)}</div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>3. Trừ số tròn chục (Write the answers)</h3>
        <div class="ws-grid">
          ${d.p3.map((item, idx) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${String.fromCharCode(97 + idx)}) ${item.a} − ${item.b} =</span>${numInput(`${item.id}_1`, item.ans1)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp;&nbsp; ${item.a * 10} − ${item.b * 10} =</span>${numInput(`${item.id}_2`, item.ans2)}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>4. Chạm vào thanh chục để trừ (Cover the rods) 👆</h3>
        <p class="ws-hint">Chạm ngón tay vào các <strong>thanh xanh</strong> để che bớt số chục bị trừ, rồi đếm phần còn lại!</p>
        <div class="ws-grid">
          ${d.p4.map((item, idx) => `
            <div class="ws-card">
              <div class="ws-inline" style="margin-bottom:10px;"><strong>${String.fromCharCode(97 + idx)}) ${item.num} − ${item.sub} =</strong>${numInput(item.id, item.ans)}</div>
              ${renderRodsBlock(item.tens, item.ones)}
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>5. Đếm nhóm &amp; Viết phép nhân (Groups of &amp; Multiply)</h3>
        <div class="ws-grid">
          ${d.p5.map((item, idx) => `
            <div class="ws-card">
              ${renderDotGroups(item.groups, item.perGroup, item.icon)}
              <div class="ws-inline" style="margin-top:10px;flex-wrap:wrap;">
                <span>${String.fromCharCode(97 + idx)})</span>${numInput(`${item.id}_g`, item.groups)}<span>groups of</span>${numInput(`${item.id}_p`, item.perGroup)}<span>=</span>${numInput(`${item.id}_t`, item.total)}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>6. Quy tắc nhân với 0 và 1</h3>
        <div class="ws-grid ws-grid-compact">
          ${d.p6.map((item, idx) => `
            <div class="ws-card ws-inline"><span>${String.fromCharCode(97 + idx)}) ${item.text}</span>${numInput(item.id, item.ans)}</div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>7. Liên hệ bảng nhân 2 và nhân 4 (Gấp đôi)</h3>
        <div class="ws-grid">
          ${d.p7.map((item, idx) => `
            <div class="ws-card">
              <div class="ws-inline"><span>${String.fromCharCode(97 + idx)}) 2 × ${item.f} =</span>${numInput(`${item.id}_2`, item.ans2)}</div>
              <div class="ws-inline" style="margin-top:8px;"><span>&nbsp;&nbsp;&nbsp; 4 × ${item.f} =</span>${numInput(`${item.id}_4`, item.ans4)}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>8. Viết 2 số tiếp theo trong dãy (Sequence)</h3>
        <div class="ws-grid">
          ${d.p8.map((item, idx) => `
            <div class="ws-card ws-inline" style="flex-wrap:wrap;">
              <strong>${String.fromCharCode(97 + idx)}) ${item.seq.join(" , ")} ,</strong>${numInput(`${item.id}_1`, item.ans1)}<span>,</span>${numInput(`${item.id}_2`, item.ans2)}
            </div>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelectorAll(".rod-bar").forEach((rod) => {
      rod.addEventListener("click", () => rod.classList.toggle("covered"));
    });
  }

  function renderScienceWorksheet(container, d) {
    container.innerHTML = `
      <div class="ws-section">
        <h3>1. Chạm chọn True (Đúng) hoặc False (Sai)</h3>
        <div class="ws-list">
          ${d.tf.map((item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, ["True", "False"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>2. Chạm phân loại trạng thái vật chất: solid / liquid / gas</h3>
        <div class="ws-list">
          ${d.states.map((item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.item}</div>
              ${choicePillsHtml(item.id, ["solid", "liquid", "gas"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>3. Chạm chọn từ đúng điền vào chỗ trống</h3>
        <div class="ws-list">
          ${d.mcq.map((item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, item.options, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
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
          ${d.cityCountry.map((item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, ["The City", "The Country"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>2. Chạm chọn đáp án đúng (Từ vựng &amp; Hàng xóm tốt)</h3>
        <div class="ws-list">
          ${d.mcq.map((item, idx) => `
            <div class="ws-card ws-row-choice" data-explain="${item.explain}">
              <div class="ws-q-text">${idx + 1}. ${item.q}</div>
              ${choicePillsHtml(item.id, item.options, item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="ws-section">
        <h3>3. Chạm phân loại: Raw materials hay Manufactured products?</h3>
        <div class="ws-list">
          ${d.materials.map((item, idx) => `
            <div class="ws-card ws-row-choice">
              <div class="ws-q-text">${idx + 1}. ${item.item}</div>
              ${choicePillsHtml(item.id, ["Raw materials", "Manufactured products"], item.ans)}
              <div class="ws-feedback-line hidden"></div>
            </div>
          `).join("")}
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

  function bindTickCards(container) {
    container.querySelectorAll(".tick-card").forEach((card) => {
      const key = card.dataset.tickKey;
      card.addEventListener("click", () => {
        const next = !practiceState.ticks[key];
        practiceState.ticks[key] = next;
        card.classList.toggle("is-ticked", next);
        card.classList.remove("grade-correct", "grade-wrong");
        card.querySelector(".tick-box").textContent = next ? "✓" : "";
      });
    });
  }

  function renderPractice() {
    const container = document.getElementById("practiceSheetContainer");
    const resultBanner = document.getElementById("practiceResultBanner");
    const newBtn = document.getElementById("newSheetBtn");
    if (!practiceState.graded) resultBanner.classList.add("hidden");

    const isRandomSheet = ["math", "science", "social"].includes(practiceState.activeSheet);
    newBtn.classList.toggle("hidden", !isRandomSheet);

    document.querySelectorAll("#practiceSheetTabs .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.sheet === practiceState.activeSheet);
    });

    if (practiceState.activeSheet === "mathA") {
      renderMathPaperA(container);
    } else if (practiceState.activeSheet === "scienceA") {
      renderSciencePaperA(container);
    } else if (practiceState.activeSheet === "socialA") {
      renderSocialPaperA(container);
    } else if (practiceState.activeSheet === "listeningA") {
      renderListeningPaperA(container);
    } else if (practiceState.activeSheet === "grammarA") {
      renderGrammarPaperA(container);
    } else if (practiceState.activeSheet === "englishA") {
      renderEnglishPaperA(container);
    } else if (practiceState.activeSheet === "mathB") {
      renderMathPaperB(container);
    } else if (practiceState.activeSheet === "scienceB") {
      renderSciencePaperB(container);
    } else if (practiceState.activeSheet === "socialB") {
      renderSocialPaperB(container);
    } else if (practiceState.activeSheet === "listeningB") {
      renderListeningPaperB(container);
    } else if (practiceState.activeSheet === "grammarB") {
      renderGrammarPaperB(container);
    } else if (practiceState.activeSheet === "englishB") {
      renderEnglishPaperB(container);
    } else if (practiceState.activeSheet === "speakingB") {
      renderSpeakingPaperB(container);
    } else if (practiceState.activeSheet === "chineseB") {
      renderChinesePaperB(container);
    } else if (practiceState.activeSheet === "math") {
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

  // ==================== GRADING ====================
  function gradeCurrentSheet() {
    const container = document.getElementById("practiceSheetContainer");
    let total = 0;
    let correct = 0;

    // 1. Numeric inputs
    container.querySelectorAll(".ipad-num-input").forEach((input) => {
      total++;
      const expected = String(input.dataset.expected).trim();
      const val = String(input.value).trim();
      const nextEl = input.nextElementSibling;
      if (nextEl && nextEl.classList.contains("inline-correction")) nextEl.remove();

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

    // 1b. Text inputs (Listening, Grammar, English) — normalize iPad smart apostrophes & extra spaces
    const normalizeAnswer = (str) =>
      String(str)
        .replace(/[\u2018\u2019\u02BC`]/g, "'")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

    container.querySelectorAll(".ipad-text-input").forEach((input) => {
      total++;
      const rawAccepted = String(input.dataset.expectedText).split("|").map((s) => s.trim());
      const accepted = rawAccepted.map(normalizeAnswer);
      const val = normalizeAnswer(input.value);
      const nextEl = input.nextElementSibling;
      if (nextEl && nextEl.classList.contains("inline-correction")) nextEl.remove();

      input.classList.remove("input-correct", "input-wrong");
      if (val && accepted.includes(val)) {
        correct++;
        input.classList.add("input-correct");
      } else {
        input.classList.add("input-wrong");
        const corr = document.createElement("span");
        corr.className = "inline-correction";
        corr.textContent = `→ ${rawAccepted[0]}`;
        input.insertAdjacentElement("afterend", corr);
      }
    });

    // 2. Touch choices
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
        if (b.dataset.val === expected) b.classList.add("grade-correct");
        else if (b.dataset.val === chosen && chosen !== expected) b.classList.add("grade-wrong");
      });

      if (chosen === expected) {
        correct++;
        if (fb) {
          fb.className = "ws-feedback-line fb-ok";
          fb.textContent = `✅ Đúng rồi!${explain}`;
        }
      } else if (fb) {
        fb.className = "ws-feedback-line fb-no";
        fb.textContent = `❌ Đáp án đúng: ${expected}${explain}`;
      }
    });

    // 3. Tick cards (Part 6 Science B, Part V Social B)
    container.querySelectorAll(".tick-card").forEach((card) => {
      total++;
      const key = card.dataset.tickKey;
      const shouldTick = card.dataset.shouldTick === "1";
      const ticked = Boolean(practiceState.ticks[key]);
      card.classList.remove("grade-correct", "grade-wrong");
      if (ticked === shouldTick) {
        correct++;
        card.classList.add("grade-correct");
      } else {
        card.classList.add("grade-wrong");
      }
    });

    practiceState.graded = true;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const stars = pct >= 90 ? "⭐⭐⭐" : pct >= 70 ? "⭐⭐" : "⭐";
    const msg =
      pct >= 90
        ? "Xuất sắc quá bé ơi! Làm đề thi thử điểm siêu cao luôn!"
        : pct >= 70
        ? "Bé làm rất tốt! Xem lại vài ô màu đỏ để đạt 3 sao vàng nhé!"
        : "Cố lên nha bé! Bấm 'Xóa làm lại' để sửa mấy ô màu đỏ nhé!";

    const banner = document.getElementById("practiceResultBanner");
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div class="pr-stars">${stars}</div>
      <div class="pr-info">
        <strong>Kết quả: ${correct} / ${total} câu đúng (${pct}%)</strong>
        <p>${msg}</p>
      </div>
    `;
    banner.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function clearCurrentSheet() {
    practiceState.graded = false;
    const container = document.getElementById("practiceSheetContainer");
    container.querySelectorAll(".ipad-num-input, .ipad-text-input").forEach((input) => {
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
    container.querySelectorAll(".tick-card").forEach((card) => {
      delete practiceState.ticks[card.dataset.tickKey];
      card.classList.remove("is-ticked", "grade-correct", "grade-wrong");
      card.querySelector(".tick-box").textContent = "";
    });
    container.querySelectorAll(".ws-feedback-line").forEach((fb) => fb.classList.add("hidden"));
    container.querySelectorAll("[data-p3-badge], [data-p2-badge], .lis-tick-sq").forEach((b) => (b.textContent = ""));
    const sunEl = container.querySelector("#sceneSun");
    if (sunEl) sunEl.style.opacity = "0";
    ["chick", "swan", "bug", "horse"].forEach((t) => {
      const el = container.querySelector(`#scene_${t}`);
      if (el) el.setAttribute("fill", "#ffffff");
    });
    const snakeInner = container.querySelector("#scene_snake_inner");
    if (snakeInner) snakeInner.setAttribute("stroke", "#ffffff");
    document.getElementById("practiceResultBanner").classList.add("hidden");
  }

  function regenerateCurrentSheet() {
    practiceState.graded = false;
    practiceState.selections = {};
    if (practiceState.activeSheet === "math") practiceState.mathData = generateMathSheet();
    else if (practiceState.activeSheet === "science") practiceState.scienceData = generateScienceSheet();
    else if (practiceState.activeSheet === "social") practiceState.socialData = generateSocialSheet();
    renderPractice();
  }

  // Expose quick-open helper for header buttons
  window.openIpadPracticeSheet = function (sheetId) {
    practiceState.activeSheet = sheetId;
    practiceState.graded = false;
    const practiceTabBtn = document.querySelector('#mainTabs .tab[data-tab="practice"]');
    if (practiceTabBtn) practiceTabBtn.click();
    renderPractice();
    const panel = document.getElementById("panel-practice");
    if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  function initPractice() {
    document.querySelectorAll("#practiceSheetTabs .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceState.activeSheet = btn.dataset.sheet;
        practiceState.graded = false;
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

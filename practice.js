// Đề luyện tập đổi số mới + Bộ Đề thi thử B (bản tương tác trên iPad giống hệt PDF)

(() => {
  const practiceState = {
    activeSheet: "mathB", // 'mathB' | 'scienceB' | 'socialB' | 'math' | 'science' | 'social'
    mathData: null,
    scienceData: null,
    socialData: null,
    selections: {}, // { questionKey: selectedValue }
    ticks: {}, // { tickKey: boolean }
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

    if (practiceState.activeSheet === "mathB") {
      renderMathPaperB(container);
    } else if (practiceState.activeSheet === "scienceB") {
      renderSciencePaperB(container);
    } else if (practiceState.activeSheet === "socialB") {
      renderSocialPaperB(container);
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
    container.querySelectorAll(".tick-card").forEach((card) => {
      delete practiceState.ticks[card.dataset.tickKey];
      card.classList.remove("is-ticked", "grade-correct", "grade-wrong");
      card.querySelector(".tick-box").textContent = "";
    });
    container.querySelectorAll(".ws-feedback-line").forEach((fb) => fb.classList.add("hidden"));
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

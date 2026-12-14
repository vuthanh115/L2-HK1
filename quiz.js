// Chế độ Luyện thi Trắc nghiệm, Chấm điểm & Khen thưởng (Starters 2 - HK1)

const QUIZ_BANK = {
  math: [
    {
      q: "49 - 3 = ?",
      options: ["45", "46", "47", "43"],
      answer: "46",
      explain: "49 = 40 + 9; lấy 9 - 3 = 6 → 40 + 6 = 46."
    },
    {
      q: "27 - 5 = ?",
      options: ["21", "22", "23", "32"],
      answer: "22",
      explain: "7 - 5 = 2, giữ nguyên 20 → 22."
    },
    {
      q: "17 - 9 = ?",
      options: ["7", "8", "9", "6"],
      answer: "8",
      explain: "Tách qua 10: 17 - 7 = 10, trừ tiếp 2 = 8."
    },
    {
      q: "15 - 8 = ?",
      options: ["6", "7", "8", "9"],
      answer: "7",
      explain: "8 + 7 = 15 nên 15 - 8 = 7."
    },
    {
      q: "13 - 6 = ?",
      options: ["6", "7", "8", "5"],
      answer: "7",
      explain: "6 + 7 = 13 nên 13 - 6 = 7."
    },
    {
      q: "16 - 8 = ?",
      options: ["7", "8", "9", "6"],
      answer: "8",
      explain: "8 + 8 = 16 nên 16 - 8 = 8."
    },
    {
      q: "60 - 30 = ?",
      options: ["20", "30", "40", "90"],
      answer: "30",
      explain: "6 - 3 = 3 → 60 - 30 = 30."
    },
    {
      q: "90 - 40 = ?",
      options: ["40", "50", "60", "30"],
      answer: "50",
      explain: "9 - 4 = 5 → 90 - 40 = 50."
    },
    {
      q: "67 - 40 = ?",
      options: ["27", "37", "17", "23"],
      answer: "27",
      explain: "Trừ 4 thanh chục: 6 chục - 4 chục = 2 chục, giữ 7 đơn vị → 27."
    },
    {
      q: "86 - 50 = ?",
      options: ["30", "36", "46", "26"],
      answer: "36",
      explain: "8 chục - 5 chục = 3 chục, giữ 6 đơn vị → 36."
    },
    {
      q: "75 - 43 = ?",
      options: ["31", "32", "33", "22"],
      answer: "32",
      explain: "Hàng đơn vị: 5 - 3 = 2; Hàng chục: 7 - 4 = 3 → 32."
    },
    {
      q: "88 - 44 = ?",
      options: ["40", "42", "44", "48"],
      answer: "44",
      explain: "8 - 4 = 4 ở cả hai cột → 44."
    },
    {
      q: "3 groups of 5 makes ___",
      options: ["8", "12", "15", "20"],
      answer: "15",
      explain: "3 nhóm mỗi nhóm 5: 5 + 5 + 5 = 15 (3 × 5 = 15)."
    },
    {
      q: "4 groups of 4 makes ___",
      options: ["8", "12", "16", "20"],
      answer: "16",
      explain: "4 + 4 + 4 + 4 = 16 (4 × 4 = 16)."
    },
    {
      q: "3 multiplied by 7 = ?",
      options: ["10", "18", "21", "24"],
      answer: "21",
      explain: "3 × 7 = 21."
    },
    {
      q: "4 × 7 = ?",
      options: ["24", "28", "32", "11"],
      answer: "28",
      explain: "2 × 7 = 14 → 4 × 7 gấp đôi lên là 28!"
    },
    {
      q: "5 × 0 = ?",
      options: ["0", "1", "5", "50"],
      answer: "0",
      explain: "Quy tắc vàng: Bất kỳ số nào nhân với 0 đều bằng 0!"
    },
    {
      q: "[ ? ] × 1 = 8. Số cần điền là:",
      options: ["0", "1", "8", "9"],
      answer: "8",
      explain: "Số nào nhân với 1 cũng bằng chính nó: 8 × 1 = 8."
    },
    {
      q: "7 × [ ? ] = 0. Số cần điền là:",
      options: ["0", "1", "7", "10"],
      answer: "0",
      explain: "7 × 0 = 0."
    },
    {
      q: "Tìm 2 số tiếp theo trong dãy: 12, 16, 20, ___, ___",
      options: ["22, 24", "24, 28", "25, 30", "24, 26"],
      answer: "24, 28",
      explain: "Quy luật cộng thêm 4 (+4): 20 + 4 = 24, 24 + 4 = 28."
    },
    {
      q: "Tìm 2 số tiếp theo trong dãy: 32, 34, 36, ___, ___",
      options: ["37, 38", "38, 40", "40, 44", "38, 42"],
      answer: "38, 40",
      explain: "Quy luật cộng thêm 2 (+2): 36 + 2 = 38, 38 + 2 = 40."
    }
  ],

  science: [
    {
      q: "True or False: It is good to wash a cut with soap and water.",
      speak: "It is good to wash a cut with soap and water.",
      options: ["True (Đúng)", "False (Sai)"],
      answer: "True (Đúng)",
      explain: "Rửa vết cắt bằng xà phòng và nước giúp làm sạch vi trùng."
    },
    {
      q: "True or False: Exercise is bad for your heart.",
      speak: "Exercise is bad for your heart.",
      options: ["True (Đúng)", "False (Sai)"],
      answer: "False (Sai)",
      explain: "⚠️ Câu bẫy từ 'bad'! Tập thể dục rất TỐT (good) cho tim."
    },
    {
      q: "True or False: Iron can turn into rust.",
      speak: "Iron can turn into rust.",
      options: ["True (Đúng)", "False (Sai)"],
      answer: "True (Đúng)",
      explain: "Sắt (iron) có thể biến thành gỉ sắt (rust)."
    },
    {
      q: "True or False: Freeze means to heat a liquid until it becomes a gas.",
      speak: "Freeze means to heat a liquid until it becomes a gas.",
      options: ["True (Đúng)", "False (Sai)"],
      answer: "False (Sai)",
      explain: "⚠️ Câu bẫy! Freeze là làm lạnh từ chất lỏng sang chất rắn (đông đặc)."
    },
    {
      q: "True or False: Your skin cannot heal itself.",
      speak: "Your skin cannot heal itself.",
      options: ["True (Đúng)", "False (Sai)"],
      answer: "False (Sai)",
      explain: "⚠️ Câu bẫy từ 'cannot'! Da của chúng ta CÓ THỂ tự lành lại."
    },
    {
      q: "Cái bàn (table) và gấu bông (teddy bear) thuộc trạng thái nào?",
      options: ["solid (chất rắn)", "liquid (chất lỏng)", "gas (chất khí)"],
      answer: "solid (chất rắn)",
      explain: "Bàn và gấu bông có hình dạng cố định → solid."
    },
    {
      q: "Hơi nước bốc ra từ ấm đun (steam) thuộc trạng thái nào?",
      options: ["solid (chất rắn)", "liquid (chất lỏng)", "gas (chất khí)"],
      answer: "gas (chất khí)",
      explain: "Hơi nước và không khí là chất khí (gas)."
    },
    {
      q: "Wear a ___ when you ride your bike. It will protect your head if you fall.",
      speak: "Wear a blank when you ride your bike. It will protect your head if you fall.",
      options: ["helmet", "life jacket", "bandage", "sunscreen"],
      answer: "helmet",
      explain: "Helmet = mũ bảo hiểm, dùng để bảo vệ đầu khi đi xe đạp."
    },
    {
      q: "___ means to stay on top of a liquid.",
      speak: "Blank means to stay on top of a liquid.",
      options: ["Sink", "Float", "Melt", "Freeze"],
      answer: "Float",
      explain: "Float = nổi trên mặt chất lỏng (ngược với Sink = chìm)."
    },
    {
      q: "A ___ is something that you do again and again.",
      speak: "A blank is something that you do again and again.",
      options: ["habit", "healthy", "matter", "germ"],
      answer: "habit",
      explain: "Habit = thói quen (việc lặp đi lặp lại)."
    },
    {
      q: "Oxygen is a ___ in the air.",
      speak: "Oxygen is a blank in the air.",
      options: ["gas", "solid", "liquid", "rust"],
      answer: "gas",
      explain: "Ô-xy (Oxygen) là chất khí (gas) có trong không khí."
    },
    {
      q: "___ is anything that takes up space and has mass.",
      speak: "Blank is anything that takes up space and has mass.",
      options: ["Weight", "Matter", "Habit", "Shape"],
      answer: "Matter",
      explain: "Matter (vật chất) là mọi thứ chiếm không gian và có khối lượng."
    },
    {
      q: "___ means to change from a liquid to a solid.",
      speak: "Blank means to change from a liquid to a solid.",
      options: ["Melt", "Freeze", "Burn", "Bend"],
      answer: "Freeze",
      explain: "Freeze = đông đặc (từ lỏng sang rắn, như nước đông thành đá)."
    },
    {
      q: "Using a ___ on a cut helps it stay clean.",
      speak: "Using a blank on a cut helps it stay clean.",
      options: ["bandage", "sunscreen", "helmet", "soap"],
      answer: "bandage",
      explain: "Bandage = băng cá nhân, dán lên vết cắt để giữ sạch."
    },
    {
      q: "You can ___ a plastic straw. It changes ___.",
      speak: "You can bend a plastic straw. It changes shape.",
      options: ["bend / shape", "burn / color", "bend / color", "burn / shape"],
      answer: "bend / shape",
      explain: "Bẻ cong (bend) ống hút nhựa sẽ làm thay đổi hình dạng (shape)."
    },
    {
      q: "Wood can ___. It changes ___.",
      speak: "Wood can burn. It changes color.",
      options: ["bend / shape", "burn / color", "freeze / shape", "melt / color"],
      answer: "burn / color",
      explain: "Gỗ có thể cháy (burn) và đổi sang màu đen/tro (changes color)."
    },
    {
      q: "Đoán đồ vật: 'It is light, long, and thin.'",
      speak: "It is light, long, and thin.",
      options: ["pencil", "table", "donut", "lemonade"],
      answer: "pencil",
      explain: "Nhẹ (light), dài (long), mảnh (thin) → bút chì (pencil)."
    },
    {
      q: "Đoán đồ vật: 'It is round and soft.'",
      speak: "It is round and soft.",
      options: ["pencil", "table", "donut", "lemonade"],
      answer: "donut",
      explain: "Tròn (round) và mềm (soft) → bánh donut."
    }
  ],

  social: [
    {
      q: "People in the country drive cars, trucks and ___.",
      speak: "People in the country drive cars, trucks and...",
      options: ["tractors", "taxis", "subway"],
      answer: "tractors",
      explain: "Ở nông thôn người dân lái ô tô, xe tải và máy kéo (tractors)."
    },
    {
      q: "People in the country work ___.",
      speak: "People in the country work...",
      options: ["in offices", "outdoors", "indoors"],
      answer: "outdoors",
      explain: "Ở nông thôn làm việc ngoài trời (outdoors)."
    },
    {
      q: "People in ___ live far apart from each other.",
      speak: "People in... live far apart from each other.",
      options: ["the country", "the city", "apartment buildings"],
      answer: "the country",
      explain: "Ở nông thôn (the country) nhà ở cách xa nhau (far apart)."
    },
    {
      q: "People ___ live close together.",
      speak: "People... live close together.",
      options: ["in the city", "in the country", "on farms"],
      answer: "in the city",
      explain: "Ở thành phố (in the city) mọi người sống gần nhau (close together)."
    },
    {
      q: "People in the city work ___.",
      speak: "People in the city work...",
      options: ["indoors", "on farms", "outdoors"],
      answer: "indoors",
      explain: "Ở thành phố chủ yếu làm việc trong nhà/văn phòng (indoors)."
    },
    {
      q: "People in the city take ___ and the subway.",
      speak: "People in the city take... and the subway.",
      options: ["taxis", "trucks", "tractors"],
      answer: "taxis",
      explain: "Phương tiện quen thuộc ở thành phố là taxis và subway."
    },
    {
      q: "Office workers use ___.",
      speak: "Office workers use...",
      options: ["taxis", "computers", "tractors"],
      answer: "computers",
      explain: "Nhân viên văn phòng sử dụng máy tính (computers)."
    },
    {
      q: "On a farm, people raise ___.",
      speak: "On a farm, people raise...",
      options: ["subway", "vegetables", "animals"],
      answer: "animals",
      explain: "⚠️ Chú ý: RAISE = nuôi → đi với animals (động vật)."
    },
    {
      q: "The ___ train travels underground.",
      speak: "The... train travels underground.",
      options: ["subway", "car", "tractors"],
      answer: "subway",
      explain: "Subway là tàu điện ngầm chạy dưới lòng đất (underground)."
    },
    {
      q: "On a farm, people grow their own ___.",
      speak: "On a farm, people grow their own...",
      options: ["animals", "computers", "vegetables"],
      answer: "vegetables",
      explain: "⚠️ Chú ý: GROW = trồng → đi với vegetables (rau củ)."
    },
    {
      q: "___ are materials found in nature.",
      speak: "Blank are materials found in nature.",
      options: ["Raw materials", "Machines", "Factory"],
      answer: "Raw materials",
      explain: "Raw materials (nguyên liệu thô) là vật liệu có sẵn trong tự nhiên."
    },
    {
      q: "___ are made from raw materials such as wood, fruits and metal.",
      speak: "Blank are made from raw materials such as wood, fruits and metal.",
      options: ["Manufactured products", "Cotton", "Machines"],
      answer: "Manufactured products",
      explain: "Sản phẩm chế biến (Manufactured products) được làm ra từ nguyên liệu thô."
    },
    {
      q: "___ is transformed in factories into cotton thread.",
      speak: "Blank is transformed in factories into cotton thread.",
      options: ["Cotton", "Factory workers", "Factory"],
      answer: "Cotton",
      explain: "Bông (Cotton) được đưa vào nhà máy để dệt thành sợi bông (cotton thread)."
    },
    {
      q: "Hành vi nào sau đây KHÔNG phải của hàng xóm tốt (Good neighbors)?",
      options: ["help each other", "share things", "shout at each other", "look after public spaces"],
      answer: "shout at each other",
      explain: "Quát mắng nhau (shout at each other) không phải hành vi của hàng xóm tốt."
    },
    {
      q: "Quả cam (orange) và khúc gỗ (wood) thuộc nhóm nào?",
      options: ["raw materials (nguyên liệu thô)", "manufactured products (sản phẩm chế biến)"],
      answer: "raw materials (nguyên liệu thô)",
      explain: "Quả cam và gỗ lấy trực tiếp từ thiên nhiên → raw materials."
    },
    {
      q: "Hộp sữa (MILK) và cá đóng hộp thuộc nhóm nào?",
      options: ["raw materials (nguyên liệu thô)", "manufactured products (sản phẩm chế biến)"],
      answer: "manufactured products (sản phẩm chế biến)",
      explain: "Đã qua chế biến và đóng gói ở nhà máy → manufactured products."
    }
  ],

  chinese: [
    { q: "Số nào ứng với chữ 十一 (shíyī)?", speak: "十一", lang: "zh-CN", options: ["11", "12", "20", "10"], answer: "11", explain: "十一 = 十 (10) + 一 (1) = 11." },
    { q: "Số nào ứng với chữ 十二 (shíèr)?", speak: "十二", lang: "zh-CN", options: ["12", "20", "14", "22"], answer: "12", explain: "⚠️ Cẩn thận nhầm! 十二 (十 đứng trước) = 12; còn 二十 = 20." },
    { q: "Số nào ứng với chữ 二十 (èrshí)?", speak: "二十", lang: "zh-CN", options: ["12", "20", "18", "19"], answer: "20", explain: "二十 = 2 chục = 20 (èrshí)." },
    { q: "10 + 5 = ___ (shíwǔ). Chọn chữ Hán đúng:", speak: "十五", lang: "zh-CN", options: ["十四", "十五", "十六", "十七"], answer: "十五", explain: "15 là 十五 (shíwǔ)." },
    { q: "Số 18 trong tiếng Trung viết là gì?", speak: "十八", lang: "zh-CN", options: ["十六", "十七", "十八", "十九"], answer: "十八", explain: "18 là 十八 (shíbā)." },
    { q: "Từ 有 (yǒu) nghĩa là gì?", speak: "有", lang: "zh-CN", options: ["have (có)", "book (sách)", "mom (mẹ)", "goodbye (tạm biệt)"], answer: "have (có)", explain: "有 (yǒu) = có. VD: 我有书包 (Tôi có cặp sách)." },
    { q: "Từ 书 (shū) nghĩa là gì?", speak: "书", lang: "zh-CN", options: ["schoolbag (cặp sách)", "book (quyển sách)", "she (cô ấy)", "China (Trung Quốc)"], answer: "book (quyển sách)", explain: "书 (shū) = quyển sách." },
    { q: "Từ 书包 (shūbāo) nghĩa là gì?", speak: "书包", lang: "zh-CN", options: ["book (sách)", "schoolbag (cặp sách)", "mom (mẹ)", "down (dưới)"], answer: "schoolbag (cặp sách)", explain: "书包 (shūbāo) = cặp sách." },
    { q: "Từ 再见 (zàijiàn) nghĩa là gì?", speak: "再见", lang: "zh-CN", options: ["goodbye (tạm biệt)", "mom (mẹ)", "China (Trung Quốc)", "have (có)"], answer: "goodbye (tạm biệt)", explain: "老师，再见！(Chào tạm biệt thầy/cô!)." },
    { q: "Từ 她 (tā) nghĩa là gì?", speak: "她", lang: "zh-CN", options: ["she (cô ấy)", "mom (mẹ)", "rồi", "down (xuống)"], answer: "she (cô ấy)", explain: "她 (tā) = cô ấy (có bộ nữ 女 bên trái)." },
    { q: "Từ 中国 (Zhōngguó) nghĩa là gì?", speak: "中国", lang: "zh-CN", options: ["China (Trung Quốc)", "schoolbag (cặp sách)", "book (sách)", "goodbye (tạm biệt)"], answer: "China (Trung Quốc)", explain: "中国 (Zhōngguó) = Trung Quốc." },
    { q: "Điền vào câu: 我有 ___。(I have a schoolbag.)", speak: "我有书包", lang: "zh-CN", options: ["书包", "再见", "妈妈", "下"], answer: "书包", explain: "我有书包。(Wǒ yǒu shūbāo.) = Tôi có cặp sách." },
    { q: "Điền vào câu: 老师，___！(Goodbye, teacher!)", speak: "老师，再见", lang: "zh-CN", options: ["她", "再见", "中国", "了"], answer: "再见", explain: "老师，再见！(Lǎoshī, zàijiàn!)" },
    { q: "Điền vào câu: 我爱 ___。(I love Mom.)", speak: "我爱妈妈", lang: "zh-CN", options: ["妈妈", "书包", "十五", "下"], answer: "妈妈", explain: "我爱妈妈。(Wǒ ài māma.) = Con yêu mẹ." },
    { q: "Điền vào câu: 下课 ___！(Class is over!)", speak: "下课了", lang: "zh-CN", options: ["有", "她", "了", "书"], answer: "了", explain: "下课了！(Xiàkè le!) = Tan học rồi!" }
  ],

  grammar: [
    { q: "Simple Present: Mom and I ___ cookies. (not make)", options: ["don't make", "doesn't make", "not make", "making"], answer: "don't make", explain: "Chủ ngữ số nhiều (Mom and I) → phủ định dùng don't + V." },
    { q: "Simple Present: My parents ___ the car every week. (wash)", options: ["wash", "washes", "washing", "don't washes"], answer: "wash", explain: "My parents là số nhiều → giữ nguyên động từ 'wash'." },
    { q: "Pronouns: 'Maria, Gina, and I' like candy. Thay bằng:", options: ["She", "We", "They", "Us"], answer: "We", explain: "Có 'and I' ở vị trí chủ ngữ → We." },
    { q: "Pronouns: The pizza is for 'me and my sister'. Thay bằng:", options: ["we", "us", "you", "them"], answer: "us", explain: "Đứng sau giới từ 'for' và có 'me' → us." },
    { q: "Pronouns: I don't see 'the children'. Thay bằng:", options: ["us", "them", "they", "him"], answer: "them", explain: "The children là số nhiều ở vị trí tân ngữ → them." },
    { q: "Simple Future (X): I ___ you at the party. (see)", options: ["will see", "won't see", "don't see", "not see"], answer: "won't see", explain: "Dấu (X) thì tương lai đơn → won't (will not) + V." },
    { q: "Plural Noun: There are two ___ in my town. (beach)", options: ["beachs", "beaches", "beach", "beachies"], answer: "beaches", explain: "Tận cùng bằng -ch → thêm -es (beaches)." },
    { q: "Plural Noun: Our three ___ are good friends. (family)", options: ["familys", "familyies", "families", "family"], answer: "families", explain: "Phụ âm + y → đổi y thành -ies (families)." },
    { q: "Plural Noun: Where are the two ___? (box)", options: ["boxs", "boxes", "boxies", "box"], answer: "boxes", explain: "Tận cùng bằng -x → thêm -es (boxes)." },
    { q: "Plural Noun: There are beautiful rose ___ in the garden. (bush)", options: ["bushs", "bushes", "bush", "bushies"], answer: "bushes", explain: "Tận cùng bằng -sh → thêm -es (bushes)." },
    { q: "Chọn đáp án đúng: Do you want ___ apple?", options: ["a", "some", "an", "two"], answer: "an", explain: "'apple' bắt đầu bằng nguyên âm 'a' → dùng 'an'." },
    { q: "Chọn đáp án đúng: He has ___ egg.", options: ["a", "an", "some", "many"], answer: "an", explain: "'egg' bắt đầu bằng nguyên âm 'e' → dùng 'an'." },
    { q: "am / is / are: Joel and Katia ___ talking.", options: ["am", "is", "are"], answer: "are", explain: "2 người (số nhiều) → are." },
    { q: "Present Progressive: My mother ___ apples. (chop)", options: ["is choping", "is chopping", "are chopping", "chopping"], answer: "is chopping", explain: "⚠️ Quy tắc chính tả: chop → chopping (gấp đôi chữ p)!" },
    { q: "Present Progressive: I ___ a picture. (not take)", options: ["am not takeing", "am not taking", "is not taking", "not taking"], answer: "am not taking", explain: "⚠️ Quy tắc chính tả: take → taking (bỏ e rồi thêm -ing)!" }
  ],

  english: [
    { q: "Unscramble 'p l c a e':", options: ["place", "plate", "plane", "palce"], answer: "place", explain: "p-l-a-c-e = place (địa điểm)." },
    { q: "Unscramble 'h v i e b e e':", options: ["beehive", "believe", "beehives", "heebive"], answer: "beehive", explain: "b-e-e-h-i-v-e = beehive (tổ ong)." },
    { q: "Unscramble 'y t s a':", options: ["stay", "star", "says", "tray"], answer: "stay", explain: "s-t-a-y = stay (ở lại)." },
    { q: "My dog ran ___. I am sad.", options: ["away", "left", "cool", "roost"], answer: "away", explain: "ran away = chạy mất." },
    { q: "This ___ makes me hot and tired.", options: ["cool", "heat", "roost", "keep"], answer: "heat", explain: "heat = cái nóng." },
    { q: "It is ___ at the park under the trees.", options: ["heat", "cool", "away", "left"], answer: "cool", explain: "Dưới tán cây ở công viên trời mát mẻ (cool)." },
    { q: "A bird must ___.", options: ["roost", "keep", "things", "heat"], answer: "roost", explain: "roost = đậu nghỉ (chim đậu trên cành cây)." },
    { q: "Chọn chính tả đúng cho 'bữa trưa':", options: ["lanch", "lunch", "lonch", "linch"], answer: "lunch", explain: "lunch (l-u-n-c-h) = bữa trưa." },
    { q: "Chọn chính tả đúng cho 'xe tải':", options: ["track", "truck", "trock", "trick"], answer: "truck", explain: "truck (t-r-u-c-k) = xe tải." },
    { q: "Điền nguyên âm magic-e cho 'bánh sinh nhật' (c _ k _):", options: ["cake", "coke", "cute", "cike"], answer: "cake", explain: "c-a-k-e = cake." },
    { q: "In 'The Ugly Duckling', how does the swan feel at the end?", options: ["sad", "ugly", "thin", "glad"], answer: "glad", explain: "At last he belongs → glad (vui mừng)." },
    { q: "In 'Fun on a Hot Day', what is Rosa and Joe's solution?", options: ["Stay at home", "Go to Uncle Jake's pool", "Go to school", "Sleep indoors"], answer: "Go to Uncle Jake's pool", explain: "Họ đến nhà chú Jake để bơi trong hồ bơi mát." },
    { q: "Why does Kate like to check on her beehives?", options: ["She likes to eat honey", "She likes to drink milk", "She likes to ride Rose", "He likes to gather eggs"], answer: "She likes to eat honey", explain: "Kate lấy mật ong từ tổ ong để mang về ăn." }
  ],

  speaking: [
    {
      q: "In 'The Ugly Duckling', what does the duckling become at the end of the story?",
      speak: "In The Ugly Duckling, what does the duckling become at the end of the story?",
      options: ["A beautiful swan", "A big goose", "A brown horse", "A little chick"],
      answer: "A beautiful swan",
      explain: "Cuối truyện (p. 90), chú vịt con lớn lên thành một chú thiên nga xinh đẹp (a beautiful swan)!"
    },
    {
      q: "Why is the duckling sad in 'The Ugly Duckling'?",
      speak: "Why is the duckling sad in The Ugly Duckling?",
      options: [
        "The animals are not kind and call him ugly",
        "He lost his schoolbag",
        "The pool is too cold",
        "He cannot ride a bicycle"
      ],
      answer: "The animals are not kind and call him ugly",
      explain: "Đàn ngỗng và anh chị em không tốt với chú, gọi chú là xấu xí (ugly) nên chú buồn và bỏ đi."
    },
    {
      q: "In 'Fun on a Hot Day', what is Rosa's idea to stay cool?",
      speak: "In Fun on a Hot Day, what is Rosa's idea to stay cool?",
      options: [
        "Swim in Uncle Jake's cool pool",
        "Go to the beach to play baseball",
        "Ride a horse in the park",
        "Eat eggs and toast"
      ],
      answer: "Swim in Uncle Jake's cool pool",
      explain: "Rosa nghĩ ra ý tưởng sang bơi ở hồ bơi mát lạnh nhà chú Jake (Uncle Jake's cool pool)."
    },
    {
      q: "In 'Fun on a Hot Day', who calls Uncle Jake on the phone?",
      speak: "In Fun on a Hot Day, who calls Uncle Jake on the phone?",
      options: ["Joe", "Rosa", "Kate", "Jan"],
      answer: "Joe",
      explain: "Joe nói: 'I will call Uncle Jake to ask him if we can swim in his pool.'"
    },
    {
      q: "In 'Who Woke Up?', what does Joe get from the hen's nest?",
      speak: "In Who Woke Up, what does Joe get from the hen's nest?",
      options: ["Lots of eggs", "Cold milk", "Sweet honey", "A soccer ball"],
      answer: "Lots of eggs",
      explain: "Trang 142: Joe is getting lots of eggs from the hen's nest."
    },
    {
      q: "In 'Who Woke Up?', what is Kate getting from the beehive?",
      speak: "In Who Woke Up, what is Kate getting from the beehive?",
      options: ["Honey", "Milk", "Eggs", "Toast"],
      answer: "Honey",
      explain: "Trang 144: Kate is checking the bees in the beehive and getting honey."
    },
    {
      q: "In 'Who Woke Up?', what is Jan doing in the park?",
      speak: "In Who Woke Up, what is Jan doing in the park?",
      options: [
        "She is riding a big brown horse named Rose",
        "She is swimming in a cool pool",
        "She is playing bowling",
        "She is feeding a swan"
      ],
      answer: "She is riding a big brown horse named Rose",
      explain: "Trang 146: Jan is riding Rose, a big brown horse, in the park."
    },
    {
      q: "Description Game (p. 170): 'It's long, thin, and yellow. We use it to write. Can you guess what it is?'",
      speak: "It's long, thin, and yellow. We use it to write. Can you guess what it is?",
      options: ["A pencil", "A soccer ball", "A horse", "A helmet"],
      answer: "A pencil",
      explain: "Ví dụ trang 170: long, thin, yellow, write → A pencil!"
    },
    {
      q: "Description Game: 'It's round, black and white. You kick it in a game. Can you guess what it is?'",
      speak: "It's round, black and white. You kick it in a game. Can you guess what it is?",
      options: ["A soccer ball", "A pencil", "A beehive", "A swan"],
      answer: "A soccer ball",
      explain: "Quả bóng tròn đen trắng và dùng chân đá (kick) → A soccer ball!"
    },
    {
      q: "Playing Ball (p. 165): How many players are on a baseball team?",
      speak: "How many players are on a baseball team?",
      options: ["9 players", "2 players", "5 players", "11 players"],
      answer: "9 players",
      explain: "Trang 165: 'There are nine players on a baseball team.'"
    },
    {
      q: "Grammar (Will + Verb): 'When I grow up, I ___ a doctor.'",
      speak: "When I grow up, I will be a doctor.",
      options: ["will be", "will being", "am will", "will to be"],
      answer: "will be",
      explain: "Sau 'will' luôn dùng động từ nguyên mẫu (will + be)."
    },
    {
      q: "Grammar (Object Pronoun): 'The duckling is a swan now. People watch ___ swim.'",
      speak: "The duckling is a swan now. People watch him swim.",
      options: ["him", "he", "she", "they"],
      answer: "him",
      explain: "Sau động từ 'watch' dùng đại từ tân ngữ (Object Pronoun): him."
    },
    {
      q: "Grammar (Present Progressive): 'Dan and Nan ___ drinking cold milk.'",
      speak: "Dan and Nan are drinking cold milk.",
      options: ["are", "is", "am", "will"],
      answer: "are",
      explain: "Dan and Nan (2 người = They) đi với 'are' + V-ing."
    },
    {
      q: "Grammar (Plural Nouns): 'Today we visited two ___.' (beach)",
      speak: "Today we visited two beaches.",
      options: ["beaches", "beachs", "beach", "beachies"],
      answer: "beaches",
      explain: "Danh từ tận cùng bằng -ch thêm -es: beach → beaches."
    },
    {
      q: "Grammar (Simple Present): 'My friends and I ___ in the park after school.'",
      speak: "My friends and I play in the park after school.",
      options: ["play", "plays", "playing", "is play"],
      answer: "play",
      explain: "'My friends and I' = We → Simple Present giữ nguyên động từ 'play'."
    }
  ]
};

(() => {
  const REWARD_STORAGE_KEY = "l2_hk1_quiz_rewards_v1";

  const PRAISE_MESSAGES = [
    "Giỏi quá bé ơi! 🌟",
    "Xuất sắc luôn! 🎉",
    "Chuẩn không cần chỉnh! 🚀",
    "Tuyệt vời quá đi! 🏆",
    "Thông minh quá ta! 💡",
    "Đúng rồi, cố lên nha! ✨"
  ];

  const quizState = {
    subject: "mixed",
    length: 10,
    soundOn: true,
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    wrongItems: [],
    answeredCurrent: false,
    rewards: loadRewards()
  };

  function loadRewards() {
    try {
      const raw = localStorage.getItem(REWARD_STORAGE_KEY);
      return raw ? JSON.parse(raw) : { totalStars: 0, completedQuizzes: 0, perfectCount: 0 };
    } catch {
      return { totalStars: 0, completedQuizzes: 0, perfectCount: 0 };
    }
  }

  function saveRewards() {
    try {
      localStorage.setItem(REWARD_STORAGE_KEY, JSON.stringify(quizState.rewards));
    } catch {
      // Ignore storage errors
    }
  }

  // --- Web Audio API Sound Effects (No external mp3 needed) ---
  let audioCtx = null;
  function playTone(type) {
    if (!quizState.soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      if (type === "correct") {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          gain.gain.setValueAtTime(0.14, now + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.23);
        });
      } else if (type === "wrong") {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.linearRampToValueAtTime(210, now + 0.22);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.1);
          gain.gain.setValueAtTime(0.16, now + i * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.35);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 0.36);
        });
      }
    } catch {
      // Ignore audio errors
    }
  }

  function speakText(text, lang) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const hasHanzi = /[\u4e00-\u9fff]/.test(text);
    const useZh = lang === "zh-CN" || hasHanzi;
    const clean = useZh
      ? text.replace(/\([^)]*\)/g, "").trim()
      : text.replace(/\s*\/\s*/g, ", ");
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = useZh ? "zh-CN" : "en-US";
    utter.rate = useZh ? 0.8 : 0.88;
    window.speechSynthesis.speak(utter);
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildVocabQuestions(count) {
    const pool = shuffle(APP_DATA.vocabulary);
    const selected = pool.slice(0, Math.min(count, pool.length));
    return selected.map((item) => {
      const distractors = shuffle(
        APP_DATA.vocabulary.filter((v) => v.id !== item.id && v.vi !== item.vi)
      )
        .slice(0, 3)
        .map((v) => v.vi);

      return {
        subject: "vocab",
        q: `Từ "${item.en}" nghĩa là gì?`,
        speak: item.en,
        options: shuffle([item.vi, ...distractors]),
        answer: item.vi,
        explain: `${item.en} = ${item.vi}. (${item.note})`
      };
    });
  }

  function buildQuestions(subject, limit) {
    let pool = [];
    if (subject === "vocab") {
      return buildVocabQuestions(limit === "all" ? 20 : limit);
    }
    if (subject === "mixed") {
      const m = shuffle(QUIZ_BANK.math).slice(0, 4).map((q) => ({ ...q, subject: "math" }));
      const sc = shuffle(QUIZ_BANK.science).slice(0, 3).map((q) => ({ ...q, subject: "science" }));
      const ss = shuffle(QUIZ_BANK.social).slice(0, 2).map((q) => ({ ...q, subject: "social" }));
      const sp = shuffle(QUIZ_BANK.speaking).slice(0, 3).map((q) => ({ ...q, subject: "speaking" }));
      const zh = shuffle(QUIZ_BANK.chinese).slice(0, 2).map((q) => ({ ...q, subject: "chinese" }));
      const v = buildVocabQuestions(2);
      pool = shuffle([...m, ...sc, ...ss, ...sp, ...zh, ...v]);
      return limit === "all" ? pool : pool.slice(0, limit);
    }

    pool = shuffle(QUIZ_BANK[subject] || []).map((q) => ({
      ...q,
      subject,
      options: q.options.length > 2 ? shuffle(q.options) : q.options
    }));
    return limit === "all" ? pool : pool.slice(0, Math.min(limit, pool.length));
  }

  function renderTrophyShelf() {
    const r = quizState.rewards;
    const starsEl = document.getElementById("totalStarsEarned");
    const countEl = document.getElementById("completedQuizzesCount");
    const badgesEl = document.getElementById("unlockedBadges");
    if (!starsEl) return;

    starsEl.textContent = String(r.totalStars);
    countEl.textContent = String(r.completedQuizzes);

    const badges = [];
    if (r.completedQuizzes >= 1) badges.push("🎯 Người Khởi Hành");
    if (r.totalStars >= 5) badges.push("⭐ Săn Sao Nhí");
    if (r.totalStars >= 15) badges.push("🚀 Siêu Nhân Lớp 2");
    if (r.perfectCount >= 1) badges.push("👑 Điểm 10 Tuyệt Đối");

    badgesEl.innerHTML = badges.length
      ? badges.map((b) => `<span class="trophy-badge">${b}</span>`).join("")
      : `<span class="trophy-empty">Hoàn thành bài đầu tiên để mở khóa huy hiệu!</span>`;
  }

  function showScreen(screenId) {
    ["quizSetupScreen", "quizPlayScreen", "quizResultScreen"].forEach((id) => {
      document.getElementById(id).classList.toggle("hidden", id !== screenId);
    });
  }

  function startQuiz(customQuestions) {
    quizState.questions = customQuestions || buildQuestions(quizState.subject, quizState.length);
    quizState.currentIndex = 0;
    quizState.score = 0;
    quizState.streak = 0;
    quizState.bestStreak = 0;
    quizState.wrongItems = [];
    quizState.answeredCurrent = false;

    showScreen("quizPlayScreen");
    renderCurrentQuestion();
  }

  function subjectTagInfo(subj) {
    const map = {
      math: { label: "MATH", cls: "subj-math" },
      science: { label: "SCIENCE", cls: "subj-science" },
      social: { label: "SOCIAL STUDIES", cls: "subj-social" },
      speaking: { label: "SPEAKING ENGLISH", cls: "subj-speaking" },
      chinese: { label: "CHINESE 中文", cls: "subj-chinese" },
      grammar: { label: "GRAMMAR", cls: "subj-grammar" },
      english: { label: "ENGLISH", cls: "subj-english" },
      vocab: { label: "VOCABULARY", cls: "subj-listening" }
    };
    return map[subj] || { label: "REVIEW", cls: "subj-math" };
  }

  function renderCurrentQuestion() {
    const total = quizState.questions.length;
    const item = quizState.questions[quizState.currentIndex];
    quizState.answeredCurrent = false;

    document.getElementById("quizProgressLabel").textContent = `Câu ${quizState.currentIndex + 1} / ${total}`;
    document.getElementById("quizScoreLive").textContent = `Điểm: ${quizState.score}`;
    document.getElementById("quizStreakLive").textContent = `🔥 Chuỗi đúng: ${quizState.streak}`;
    const pct = Math.round((quizState.currentIndex / total) * 100);
    document.getElementById("quizProgressBar").style.width = `${pct}%`;

    const tagInfo = subjectTagInfo(item.subject);
    const tagEl = document.getElementById("quizQuestionTag");
    tagEl.textContent = tagInfo.label;
    tagEl.className = `subj-badge ${tagInfo.cls}`;

    document.getElementById("quizQuestionText").textContent = item.q;

    const speakBtn = document.getElementById("quizSpeakBtn");
    if (item.speak) {
      speakBtn.classList.remove("hidden");
      speakBtn.onclick = () => speakText(item.speak, item.lang);
    } else {
      speakBtn.classList.add("hidden");
    }

    const feedbackBox = document.getElementById("quizFeedback");
    feedbackBox.classList.add("hidden");
    feedbackBox.className = "quiz-feedback hidden";

    const nextBtn = document.getElementById("quizNextBtn");
    nextBtn.classList.add("hidden");
    nextBtn.textContent =
      quizState.currentIndex === total - 1 ? "🏁 Xem kết quả & Nhận sao" : "Câu tiếp theo ➡️";

    const letters = ["A", "B", "C", "D"];
    const optionsEl = document.getElementById("quizOptions");
    optionsEl.innerHTML = item.options
      .map(
        (opt, idx) => `
          <button type="button" class="quiz-option-btn" data-opt-index="${idx}">
            <span class="opt-letter">${letters[idx] || idx + 1}</span>
            <span class="opt-text">${opt}</span>
          </button>
        `
      )
      .join("");

    optionsEl.querySelectorAll(".quiz-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleAnswer(btn, item));
    });
  }

  function handleAnswer(clickedBtn, item) {
    if (quizState.answeredCurrent) return;
    quizState.answeredCurrent = true;

    const chosen = item.options[Number(clickedBtn.dataset.optIndex)];
    const isCorrect = chosen === item.answer;

    const allBtns = document.querySelectorAll("#quizOptions .quiz-option-btn");
    allBtns.forEach((btn) => {
      btn.disabled = true;
      const optVal = item.options[Number(btn.dataset.optIndex)];
      if (optVal === item.answer) {
        btn.classList.add("is-correct");
      } else if (btn === clickedBtn && !isCorrect) {
        btn.classList.add("is-wrong");
      }
    });

    const feedbackBox = document.getElementById("quizFeedback");
    if (isCorrect) {
      quizState.score++;
      quizState.streak++;
      if (quizState.streak > quizState.bestStreak) quizState.bestStreak = quizState.streak;
      playTone("correct");
      const praise = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      feedbackBox.className = "quiz-feedback feedback-correct";
      feedbackBox.innerHTML = `<strong>${praise}</strong><p>💡 ${item.explain}</p>`;
    } else {
      quizState.streak = 0;
      quizState.wrongItems.push({ ...item, chosen });
      playTone("wrong");
      feedbackBox.className = "quiz-feedback feedback-wrong";
      feedbackBox.innerHTML = `<strong>Chưa đúng rồi, bé nhớ đáp án đúng là "${item.answer}" nha!</strong><p>💡 ${item.explain}</p>`;
    }

    document.getElementById("quizScoreLive").textContent = `Điểm: ${quizState.score}`;
    document.getElementById("quizStreakLive").textContent = `🔥 Chuỗi đúng: ${quizState.streak}`;
    document.getElementById("quizNextBtn").classList.remove("hidden");
  }

  function launchConfetti() {
    const container = document.getElementById("confettiLayer");
    container.innerHTML = "";
    const colors = ["#f59e0b", "#10b981", "#3b82f6", "#ec4899", "#8b5cf6", "#ef4444"];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.6}s`;
      piece.style.animationDuration = `${1.8 + Math.random() * 1.4}s`;
      container.appendChild(piece);
    }
  }

  function finishQuiz() {
    const total = quizState.questions.length;
    const pct = total ? Math.round((quizState.score / total) * 100) : 0;

    let starsEarned = 1;
    let rankTitle = "🌱 Cố Gắng Rất Tốt!";
    let rankSub = "Bé đã hoàn thành bài ôn rồi! Cùng xem lại mấy câu nhầm để lần sau đạt 3 sao nha!";

    if (pct >= 90) {
      starsEarned = 3;
      rankTitle = "🏆 Siêu Sao Nhí Xuất Sắc!";
      rankSub = "Tuyệt đỉnh luôn! Bé nắm bài cực kỳ chắc, sẵn sàng thi HK1 điểm cao rồi!";
    } else if (pct >= 70) {
      starsEarned = 2;
      rankTitle = "🥈 Học Trò Chăm Chỉ!";
      rankSub = "Bé làm rất tốt! Chỉ cần ôn thêm một xíu nữa là lên 3 sao vàng ngay!";
    }

    quizState.rewards.totalStars += starsEarned;
    quizState.rewards.completedQuizzes += 1;
    if (pct === 100) quizState.rewards.perfectCount += 1;
    saveRewards();
    renderTrophyShelf();

    document.getElementById("resultStars").textContent = "⭐".repeat(starsEarned);
    document.getElementById("resultRankTitle").textContent = rankTitle;
    document.getElementById("resultRankSub").textContent = rankSub;
    document.getElementById("resultScoreBig").textContent = `${quizState.score} / ${total}`;
    document.getElementById("resultPercent").textContent = `${pct}%`;
    document.getElementById("resultBestStreak").textContent = `${quizState.bestStreak}`;
    document.getElementById("resultStarsGain").textContent = `+${starsEarned} ⭐`;

    const wrongWrap = document.getElementById("wrongReviewWrap");
    const wrongList = document.getElementById("wrongReviewList");
    const retryBtn = document.getElementById("retryWrongBtn");

    if (quizState.wrongItems.length > 0) {
      wrongWrap.classList.remove("hidden");
      retryBtn.classList.remove("hidden");
      wrongList.innerHTML = quizState.wrongItems
        .map(
          (w) => `
            <div class="wrong-item">
              <div class="wrong-q">${w.q}</div>
              <div class="wrong-meta">
                <span class="bad-ans">Bé chọn: ${w.chosen}</span>
                <span class="good-ans">Đáp án đúng: ${w.answer}</span>
              </div>
              <div class="wrong-explain">💡 ${w.explain}</div>
            </div>
          `
        )
        .join("");
    } else {
      wrongWrap.classList.add("hidden");
      retryBtn.classList.add("hidden");
    }

    showScreen("quizResultScreen");
    if (pct >= 70) {
      playTone("win");
      launchConfetti();
    } else {
      document.getElementById("confettiLayer").innerHTML = "";
    }
  }

  function initQuiz() {
    renderTrophyShelf();

    // Subject cards
    document.querySelectorAll("#quizSubjectGrid .quiz-subj-card").forEach((card) => {
      card.addEventListener("click", () => {
        quizState.subject = card.dataset.quizSubject;
        document
          .querySelectorAll("#quizSubjectGrid .quiz-subj-card")
          .forEach((c) => c.classList.toggle("active", c === card));
      });
    });

    // Length pills
    document.querySelectorAll("#quizLengthGroup .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.len;
        quizState.length = val === "all" ? "all" : Number(val);
        document
          .querySelectorAll("#quizLengthGroup .pill")
          .forEach((p) => p.classList.toggle("active", p === btn));
      });
    });

    // Sound toggle
    const soundBtn = document.getElementById("quizSoundBtn");
    soundBtn.addEventListener("click", () => {
      quizState.soundOn = !quizState.soundOn;
      soundBtn.textContent = quizState.soundOn ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";
    });

    // Start button
    document.getElementById("startQuizBtn").addEventListener("click", () => startQuiz());

    // Next button
    document.getElementById("quizNextBtn").addEventListener("click", () => {
      if (quizState.currentIndex < quizState.questions.length - 1) {
        quizState.currentIndex++;
        renderCurrentQuestion();
      } else {
        finishQuiz();
      }
    });

    // Quit button
    document.getElementById("quizQuitBtn").addEventListener("click", () => {
      showScreen("quizSetupScreen");
    });

    // Result actions
    document.getElementById("playAgainBtn").addEventListener("click", () => startQuiz());
    document.getElementById("backToSetupBtn").addEventListener("click", () => {
      showScreen("quizSetupScreen");
    });
    document.getElementById("retryWrongBtn").addEventListener("click", () => {
      const retryQs = quizState.wrongItems.map(({ chosen, ...rest }) => rest);
      startQuiz(shuffle(retryQs));
    });
  }

  document.addEventListener("DOMContentLoaded", initQuiz);
})();

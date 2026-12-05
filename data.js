// Dữ liệu Bộ đáp án chi tiết & Từ vựng song ngữ Anh - Việt (Starters 2 - HK1)

const APP_DATA = {
  pdfs: [
    {
      id: "math",
      title: "Đề Math",
      file: "Handout for Final Test 1 - Math - Starters 2 (1).pdf",
      color: "math"
    },
    {
      id: "science",
      title: "Đề Science",
      file: "Review for Final Test 1 - Science 2 - 2026.pdf",
      color: "science"
    },
    {
      id: "social",
      title: "Đề Social Studies",
      file: "Review for Final Test 1-Social Studies 2 - STARTERS 2.pdf",
      color: "social"
    },
    {
      id: "listening",
      title: "Đề Listening",
      file: "Listening 2 - Review for Final Test 1 - 2026.pdf",
      color: "listening"
    }
  ],

  mockPdfs: [
    { title: "Đề thi thử Math (Mới)", file: "mock-tests/Mock-Test-1-Math-Starters-2.pdf" },
    { title: "Đề thi thử Science (Mới)", file: "mock-tests/Mock-Test-1-Science-2.pdf" },
    { title: "Đề thi thử Social (Mới)", file: "mock-tests/Mock-Test-1-Social-Studies-2.pdf" },
    { title: "Đề thi thử Listening (Mới)", file: "mock-tests/Mock-Test-1-Listening-2.pdf" },
    { title: "Đề thi thử Chinese (Mới)", file: "mock-tests/Mock-Test-1-Chinese-2.pdf" },
    { title: "Vở Tập Đọc & Viết Chinese (4 trang)", file: "mock-tests/Chinese-Speak-and-Write-Workbook.pdf" },
    { title: "Đáp án Đề thi thử (Phụ huynh)", file: "mock-tests/Mock-Test-1-Answer-Key.pdf" }
  ],

  audioFile: "Listening 2 - Audio - Review for Final Test 1 - 2026.mp3",

  vocabulary: [
    // --- MATH ---
    { id: "m1", subject: "math", en: "groups of", vi: "nhóm gồm ...", note: "VD: 3 groups of 5 makes 15 (3 nhóm mỗi nhóm 5 = 15)" },
    { id: "m2", subject: "math", en: "multiplied by", vi: "nhân với", note: "VD: 5 multiplied by 3 = 15 (5 × 3 = 15)" },
    { id: "m3", subject: "math", en: "multiplication", vi: "phép nhân", note: "Write multiplications to match (Viết phép nhân tương ứng)" },
    { id: "m4", subject: "math", en: "rods", vi: "thanh chục", note: "Cover the rods: Che các thanh chục để làm phép trừ" },
    { id: "m5", subject: "math", en: "sequence", vi: "dãy số", note: "Write the next two numbers in each sequence (Viết 2 số tiếp theo)" },
    { id: "m6", subject: "math", en: "complete", vi: "hoàn thành / điền vào", note: "Complete these (Hoàn thành các bài sau)" },
    { id: "m7", subject: "math", en: "count", vi: "đếm", note: "Count these groups (Đếm các nhóm này)" },
    { id: "m8", subject: "math", en: "match", vi: "nối / ghép tương ứng", note: "Match each of these (Ghép tương ứng mỗi hình)" },
    { id: "m9", subject: "math", en: "makes", vi: "bằng / tạo thành", note: "4 groups of 4 makes 16" },

    // --- SCIENCE: HEALTH & SAFETY ---
    { id: "sc1", subject: "science", en: "cut", vi: "vết cắt / vết xước", note: "Wash a cut with soap and water (Rửa vết cắt bằng xà phòng và nước)" },
    { id: "sc2", subject: "science", en: "soap", vi: "xà phòng", note: "Dùng để rửa tay và rửa vết cắt" },
    { id: "sc3", subject: "science", en: "exercise", vi: "tập thể dục", note: "Tốt cho tim (good for your heart) — đề có câu bẫy ghi 'bad'!" },
    { id: "sc4", subject: "science", en: "heart", vi: "trái tim", note: "Exercise is good for your heart" },
    { id: "sc5", subject: "science", en: "germs", vi: "vi trùng / vi khuẩn", note: "Germs can get inside your body and make you sick" },
    { id: "sc6", subject: "science", en: "sneeze", vi: "hắt hơi", note: "A sick person sneezes (Người bị ốm hắt hơi)" },
    { id: "sc7", subject: "science", en: "skin", vi: "da", note: "Your skin can heal itself (Da có thể tự lành)" },
    { id: "sc8", subject: "science", en: "heal itself", vi: "tự lành lại", note: "Câu bẫy trong đề ghi 'cannot heal itself' → False!" },
    { id: "sc9", subject: "science", en: "helmet", vi: "mũ bảo hiểm", note: "Đội khi đi xe đạp để bảo vệ đầu (protect your head)" },
    { id: "sc10", subject: "science", en: "life jacket", vi: "áo phao", note: "Mặc khi đi thuyền/bơi (đáp án nhiễu câu mũ bảo hiểm)" },
    { id: "sc11", subject: "science", en: "habit", vi: "thói quen", note: "Something that you do again and again (việc làm lặp đi lặp lại)" },
    { id: "sc12", subject: "science", en: "healthy", vi: "khỏe mạnh / lành mạnh", note: "Healthy habits: thói quen tốt cho sức khỏe" },
    { id: "sc13", subject: "science", en: "bandage", vi: "băng cá nhân", note: "Dán lên vết cắt để giữ sạch (stay clean)" },
    { id: "sc14", subject: "science", en: "sunscreen", vi: "kem chống nắng", note: "Đáp án nhiễu của câu bandage" },

    // --- SCIENCE: MATTER & PROPERTIES ---
    { id: "sc15", subject: "science", en: "matter", vi: "vật chất", note: "Anything that takes up space and has mass (chiếm không gian & có khối lượng)" },
    { id: "sc16", subject: "science", en: "solid", vi: "chất rắn", note: "VD: table (bàn), teddy bear (gấu bông), pencil (bút chì)" },
    { id: "sc17", subject: "science", en: "liquid", vi: "chất lỏng", note: "VD: water (nước), lemonade (nước chanh)" },
    { id: "sc18", subject: "science", en: "gas", vi: "chất khí", note: "VD: air (không khí), oxygen (ô-xy), steam (hơi nước)" },
    { id: "sc19", subject: "science", en: "iron", vi: "sắt", note: "Iron can turn into rust (Sắt có thể bị biến thành gỉ sắt)" },
    { id: "sc20", subject: "science", en: "rust", vi: "gỉ sắt", note: "Iron can turn into rust → True" },
    { id: "sc21", subject: "science", en: "freeze", vi: "đông đặc / đóng băng", note: "Change from a liquid to a solid (từ lỏng sang rắn)" },
    { id: "sc22", subject: "science", en: "melt", vi: "tan chảy", note: "Từ rắn sang lỏng (ngược lại với freeze)" },
    { id: "sc23", subject: "science", en: "float", vi: "nổi", note: "Stay on top of a liquid (ở trên mặt chất lỏng)" },
    { id: "sc24", subject: "science", en: "sink", vi: "chìm", note: "Chìm xuống đáy nước (ngược lại với float)" },
    { id: "sc25", subject: "science", en: "bend", vi: "bẻ cong / uốn cong", note: "Bend a plastic straw → changes shape (đổi hình dạng)" },
    { id: "sc26", subject: "science", en: "burn", vi: "đốt cháy / cháy", note: "Wood can burn → changes color (đổi màu sắc)" },
    { id: "sc27", subject: "science", en: "shape", vi: "hình dạng", note: "Bẻ cong ống hút làm đổi shape" },
    { id: "sc28", subject: "science", en: "light / heavy", vi: "nhẹ / nặng", note: "Pencil is light; Table is heavy" },
    { id: "sc29", subject: "science", en: "thin / hard / soft", vi: "mỏng / cứng / mềm", note: "Pencil: thin; Table: hard; Donut: round & soft" },

    // --- SOCIAL STUDIES ---
    { id: "ss1", subject: "social", en: "the city", vi: "thành phố", note: "Live close together, work indoors, taxis & subway" },
    { id: "ss2", subject: "social", en: "the country", vi: "nông thôn / miền quê", note: "Live far apart, work outdoors, tractors & farms" },
    { id: "ss3", subject: "social", en: "indoors", vi: "trong nhà", note: "People in the city work indoors (trong văn phòng/nhà)" },
    { id: "ss4", subject: "social", en: "outdoors", vi: "ngoài trời", note: "People in the country work outdoors (ngoài đồng ruộng)" },
    { id: "ss5", subject: "social", en: "subway", vi: "tàu điện ngầm", note: "The subway train travels underground (chạy dưới lòng đất)" },
    { id: "ss6", subject: "social", en: "tractor", vi: "máy kéo", note: "Người ở nông thôn lái cars, trucks and tractors" },
    { id: "ss7", subject: "social", en: "neighborhood", vi: "khu phố / khu dân cư", note: "Hình nhiều ngôi nhà liền kề nhau trong một khu" },
    { id: "ss8", subject: "social", en: "neighbors", vi: "hàng xóm", note: "Những người sống cạnh nhà nhau" },
    { id: "ss9", subject: "social", en: "inhabitants", vi: "cư dân / người dân", note: "Những người sinh sống trong khu phố/thành phố" },
    { id: "ss10", subject: "social", en: "rules", vi: "nội quy / quy định", note: "VD: No running, No food, No drinks..." },
    { id: "ss11", subject: "social", en: "raise animals", vi: "nuôi động vật", note: "Cẩn thận nhầm: raise = nuôi (animals), grow = trồng (vegetables)" },
    { id: "ss12", subject: "social", en: "grow vegetables", vi: "trồng rau", note: "On a farm, people grow their own vegetables" },
    { id: "ss13", subject: "social", en: "raw materials", vi: "nguyên liệu thô", note: "Tìm thấy trong tự nhiên (found in nature): bông, cam, gỗ" },
    { id: "ss14", subject: "social", en: "manufactured products", vi: "sản phẩm chế biến", note: "Làm ra từ nguyên liệu thô: hộp sữa, cá hộp, khăn len" },
    { id: "ss15", subject: "social", en: "factory", vi: "nhà máy", note: "Nơi biến nguyên liệu thô thành sản phẩm" },
    { id: "ss16", subject: "social", en: "machines", vi: "máy móc", note: "Thiết bị trong nhà máy" },
    { id: "ss17", subject: "social", en: "factory workers", vi: "công nhân nhà máy", note: "Người làm việc trong nhà máy" },
    { id: "ss18", subject: "social", en: "cotton / cotton thread", vi: "bông / sợi bông", note: "Cotton is transformed in factories into cotton thread" },
    { id: "ss19", subject: "social", en: "help each other", vi: "giúp đỡ lẫn nhau", note: "Hành vi hàng xóm tốt (Good neighbors ✓)" },
    { id: "ss20", subject: "social", en: "share things", vi: "chia sẻ đồ đạc", note: "Hành vi hàng xóm tốt (Good neighbors ✓)" },
    { id: "ss21", subject: "social", en: "look after public spaces", vi: "giữ gìn nơi công cộng", note: "Bỏ rác đúng nơi quy định (Good neighbors ✓)" },
    { id: "ss22", subject: "social", en: "shout at / bother each other", vi: "quát mắng / làm phiền nhau", note: "Hành vi KHÔNG tốt (Không tick)" },

    // --- LISTENING ---
    { id: "l1", subject: "listening", en: "drum", vi: "cái trống", note: "Part 1 - Câu 1 (đáp án đúng)" },
    { id: "l2", subject: "listening", en: "kite", vi: "cái diều", note: "Part 1 - Câu 2 (đáp án đúng)" },
    { id: "l3", subject: "listening", en: "plate", vi: "cái đĩa", note: "Part 1 - Câu 3 (đáp án đúng)" },
    { id: "l4", subject: "listening", en: "hole", vi: "cái hố", note: "Part 1 - Câu 4 (hình xẻng đào hố — dễ nhầm với pool)" },
    { id: "l5", subject: "listening", en: "slide", vi: "cầu trượt", note: "Part 1 - Câu 5 (đáp án đúng)" },
    { id: "l6", subject: "listening", en: "rope", vi: "dây thừng", note: "Part 1 - Câu 6 (đáp án đúng)" },
    { id: "l7", subject: "listening", en: "feed", vi: "cho ăn / mớm mồi", note: "Part 2 - Câu 1: The mother bird feeds her babies" },
    { id: "l8", subject: "listening", en: "hoop", vi: "vòng rổ (bóng rổ)", note: "Part 2 - Câu 2: the ball must go through a hoop" },
    { id: "l9", subject: "listening", en: "heat", vi: "cái nóng / sức nóng", note: "Part 2 - Câu 3: I do not like the heat" },
    { id: "l10", subject: "listening", en: "beehive", vi: "tổ ong", note: "Part 2 - Câu 4: Bees live in a beehive" },
    { id: "l11", subject: "listening", en: "roost / rest", vi: "đậu nghỉ / nghỉ ngơi", note: "Part 2 - Câu 5: A bird must roost, or rest, often" },
    { id: "l12", subject: "listening", en: "climb a tree", vi: "trèo cây", note: "Part 2 - Câu 7: My friends and I climbed a tree" },
    { id: "l13", subject: "listening", en: "knock down pins", vi: "làm đổ các chai bowling", note: "Part 2 - Câu 8: The bowling ball knocks down pins" },
    { id: "l14", subject: "listening", en: "rose", vi: "hoa hồng", note: "Part 3 - Câu 3: Loài hoa Rosa thích nhất (màu white)" },
    { id: "l15", subject: "listening", en: "fresh", vi: "tươi", note: "Part 3 - Câu 5: Cold water keeps flowers fresh" },
    { id: "l16", subject: "listening", en: "chick", vi: "gà con", note: "Part 4 - Câu 2: Tô màu đỏ (red) con gà con cạnh cái cây" },
    { id: "l17", subject: "listening", en: "swan", vi: "thiên nga", note: "Part 4 - Câu 5: Tô màu xanh dương (blue) con thiên nga dưới hồ" },
    { id: "l18", subject: "listening", en: "bug", vi: "con bọ", note: "Part 4 - Câu 4: Tô màu vàng (yellow) con bọ trên tảng đá" },

    // --- CHINESE (19 VOCABULARY WORDS — PAGES 29-38) ---
    { id: "zh1", subject: "chinese", en: "十一 (shíyī)", speak: "十一", vi: "11 — eleven (mười một)", note: "Numbers 11–20 • 十 (10) + 一 (1)" },
    { id: "zh2", subject: "chinese", en: "十二 (shíèr)", speak: "十二", vi: "12 — twelve (mười hai)", note: "Numbers 11–20 • 十 (10) + 二 (2)" },
    { id: "zh3", subject: "chinese", en: "十三 (shísān)", speak: "十三", vi: "13 — thirteen (mười ba)", note: "Numbers 11–20 • 十 (10) + 三 (3)" },
    { id: "zh4", subject: "chinese", en: "十四 (shísì)", speak: "十四", vi: "14 — fourteen (mười bốn)", note: "Numbers 11–20 • 十 (10) + 四 (4)" },
    { id: "zh5", subject: "chinese", en: "十五 (shíwǔ)", speak: "十五", vi: "15 — fifteen (mười lăm)", note: "Numbers 11–20 • 10 + 5 = 十五" },
    { id: "zh6", subject: "chinese", en: "十六 (shíliù)", speak: "十六", vi: "16 — sixteen (mười sáu)", note: "Numbers 11–20 • 十 (10) + 六 (6)" },
    { id: "zh7", subject: "chinese", en: "十七 (shíqī)", speak: "十七", vi: "17 — seventeen (mười bảy)", note: "Numbers 11–20 • 十 (10) + 七 (7)" },
    { id: "zh8", subject: "chinese", en: "十八 (shíbā)", speak: "十八", vi: "18 — eighteen (mười tám)", note: "Numbers 11–20 • 十 (10) + 八 (8)" },
    { id: "zh9", subject: "chinese", en: "十九 (shíjiǔ)", speak: "十九", vi: "19 — nineteen (mười chín)", note: "Numbers 11–20 • 十 (10) + 九 (9)" },
    { id: "zh10", subject: "chinese", en: "二十 (èrshí)", speak: "二十", vi: "20 — twenty (hai mươi)", note: "Numbers 11–20 • 二 (2) + 十 (10) — cẩn thận nhầm với 十二 (12)!" },
    { id: "zh11", subject: "chinese", en: "有 (yǒu)", speak: "有", vi: "have (có)", note: "Câu mẫu: 我有书包。(Tôi có cặp sách.)" },
    { id: "zh12", subject: "chinese", en: "书 (shū)", speak: "书", vi: "book (quyển sách)", note: "Chữ tập viết trong ô 田字格" },
    { id: "zh13", subject: "chinese", en: "书包 (shūbāo)", speak: "书包", vi: "schoolbag (cặp sách)", note: "Câu mẫu: 我有书包。(I have a schoolbag.)" },
    { id: "zh14", subject: "chinese", en: "再见 (zàijiàn)", speak: "再见", vi: "goodbye (tạm biệt)", note: "Câu mẫu: 老师，再见！(Goodbye, teacher!)" },
    { id: "zh15", subject: "chinese", en: "她 (tā)", speak: "她", vi: "she (cô ấy)", note: "Câu mẫu: 她是我的好朋友。(She is my good friend.)" },
    { id: "zh16", subject: "chinese", en: "中国 (Zhōngguó)", speak: "中国", vi: "China (Trung Quốc)", note: "Chữ tập viết: 中 + 国" },
    { id: "zh17", subject: "chinese", en: "妈妈 (māma)", speak: "妈妈", vi: "mom (mẹ)", note: "Câu mẫu: 我爱妈妈。(I love Mom.)" },
    { id: "zh18", subject: "chinese", en: "下 (xià)", speak: "下", vi: "down / under / finish (dưới / xuống)", note: "Câu mẫu: 下课了！(Class is over!)" },
    { id: "zh19", subject: "chinese", en: "了 (le)", speak: "了", vi: "rồi (trợ từ hoàn thành)", note: "Câu mẫu: 下课了！(Tan học rồi!)" }
  ],

  math: [
    {
      title: "Bài 1: Tách số để trừ (Complete these)",
      tip: "Tách hàng chục và hàng đơn vị (VD: 49 = 40 + 9), lấy hàng đơn vị trừ trước rồi cộng lại với hàng chục.",
      items: [
        { q: "a) 49 - 3 = ?", a: "46  (40 + 9 - 3 = 46)" },
        { q: "b) 27 - 5 = ?", a: "22  (20 + 7 - 5 = 22)" },
        { q: "c) 66 - 2 = ?", a: "64  (60 + 6 - 2 = 64)" }
      ]
    },
    {
      title: "Bài 2: Trừ có nhớ trong phạm vi 20 (Answer these)",
      tip: "⚠️ Phần bé hay nhầm nhất! Nhắc bé đếm ngược hoặc tách qua 10 (VD: 17 - 9 → 17 - 7 - 2 = 8).",
      items: [
        { q: "a) 17 - 9 =", a: "8" },
        { q: "b) 14 - 7 =", a: "7" },
        { q: "c) 13 - 6 =", a: "7" },
        { q: "d) 15 - 8 =", a: "7" },
        { q: "e) 16 - 8 =", a: "8" },
        { q: "f) 13 - 7 =", a: "6" }
      ]
    },
    {
      title: "Bài 3: Trừ số tròn chục (Write the answers)",
      tip: "Lấy phép trừ ở trên rồi thêm số 0 vào sau (6 - 3 = 3 → 60 - 30 = 30).",
      items: [
        { q: "a) 6 - 3  |  60 - 30", a: "3  |  30" },
        { q: "b) 9 - 4  |  90 - 40", a: "5  |  50" },
        { q: "c) 8 - 2  |  80 - 20", a: "6  |  60" },
        { q: "d) 5 - 1  |  50 - 10", a: "4  |  40" },
        { q: "e) 7 - 3  |  70 - 30", a: "4  |  40" },
        { q: "f) 6 - 4  |  60 - 40", a: "2  |  20" }
      ]
    },
    {
      title: "Bài 4: Trừ 2 chữ số cho 1 chữ số (Complete these)",
      tip: "Giữ nguyên hàng chục, chỉ trừ hàng đơn vị.",
      items: [
        { q: "a) 47 - 5 =", a: "42" },
        { q: "b) 56 - 2 =", a: "54" },
        { q: "c) 39 - 6 =", a: "33" },
        { q: "d) 48 - 5 =", a: "43" },
        { q: "e) 26 - 1 =", a: "25" },
        { q: "f) 88 - 3 =", a: "85" }
      ]
    },
    {
      title: "Bài 5: Che thanh chục để trừ (Cover the rods)",
      tip: "Mỗi thanh xanh là 1 chục (10). Trừ 40 thì dùng tay che đi 4 thanh xanh, giữ nguyên các ô vuông đơn vị.",
      items: [
        { q: "a) 67 - 40 =", a: "27" },
        { q: "b) 42 - 10 =", a: "32" },
        { q: "c) 45 - 20 =", a: "25" },
        { q: "d) 86 - 50 =", a: "36" }
      ]
    },
    {
      title: "Bài 6: Đặt tính rồi tính (Answer these)",
      tip: "Trừ thẳng cột từ phải sang trái (hàng đơn vị trước, hàng chục sau).",
      items: [
        { q: "a) 57 - 30 =", a: "27" },
        { q: "b) 95 - 60 =", a: "35" },
        { q: "c) 68 - 40 =", a: "28" },
        { q: "d) 75 - 43 =", a: "32" },
        { q: "e) 67 - 34 =", a: "33" },
        { q: "f) 88 - 44 =", a: "44" }
      ]
    },
    {
      title: "Bài 7: Đếm theo nhóm (Count these groups)",
      tip: "Ô trống đầu tiên = SỐ NHÓM, ô trống thứ hai = TỔNG SỐ VẬT.",
      items: [
        { q: "a) [ ] groups of 5 makes [ ]", a: "3 groups of 5 makes 15" },
        { q: "b) [ ] groups of 4 makes [ ]", a: "4 groups of 4 makes 16" },
        { q: "c) [ ] groups of 3 makes [ ]", a: "4 groups of 3 makes 12" },
        { q: "d) [ ] groups of 10 makes [ ]", a: "2 groups of 10 makes 20" }
      ]
    },
    {
      title: "Bài 8: Đếm đồ vật trong nhóm (Count these objects in groups)",
      tip: "Đếm số nhóm trước, rồi đếm số vật trong 1 nhóm.",
      items: [
        { q: "a) Chai bowling (xanh dương, xanh lá, đỏ)", a: "3 groups of 5 = 15" },
        { q: "b) Chùm lá (xanh dương, xanh lá, cam)", a: "3 groups of 4 = 12" },
        { q: "c) Cờ vuông (tím, vàng, đỏ, cam)", a: "4 groups of 2 = 8" },
        { q: "d) Chùm 3 lá (xanh dương, xanh lá)", a: "2 groups of 3 = 6" }
      ]
    },
    {
      title: "Bài 9: Phép cộng lặp → Phép nhân (Multiply these)",
      tip: "Phép cộng các số giống nhau chính là phép nhân.",
      items: [
        { q: "a) 5 + 5 + 5  |  5 multiplied by 3", a: "15  |  15" },
        { q: "b) 3 + 3 + 3 + 3 + 3 + 3 + 3  |  3 multiplied by 7", a: "21  |  21" },
        { q: "c) 4 + 4 + 4 + 4  |  4 multiplied by 4", a: "16  |  16" },
        { q: "d) 10 + 10 + 10  |  10 multiplied by 3", a: "30  |  30" }
      ]
    },
    {
      title: "Bài 10: Tính tổng và tích (Answer these)",
      tip: "Hai dòng trong mỗi câu có kết quả bằng nhau.",
      items: [
        { q: "a) 6 + 6 + 6 + 6 + 6  |  6 × 5", a: "30  |  30" },
        { q: "b) 4 + 4 + 4 + 4 + 4 + 4 + 4  |  4 × 7", a: "28  |  28" },
        { q: "c) 7 + 7 + 7  |  7 × 3", a: "21  |  21" },
        { q: "d) 2 + 2 + 2 + 2 + 2  |  2 × 5", a: "10  |  10" },
        { q: "e) 5 + 5 + 5 + 5 + 5 + 5  |  5 × 6", a: "30  |  30" },
        { q: "f) 4 + 4  |  4 × 2", a: "8  |  8" }
      ]
    },
    {
      title: "Bài 11: Viết phép nhân theo tranh (Write multiplications)",
      tip: "Số đĩa × Số quả trên mỗi đĩa (viết ngược thứ tự thừa số vẫn đúng giá trị).",
      items: [
        { q: "a) 5 đĩa, mỗi đĩa 2 củ hành", a: "5 × 2 = 10  (hoặc 2 × 5 = 10)" },
        { q: "b) 4 đĩa, mỗi đĩa 5 bắp ngô", a: "4 × 5 = 20  (hoặc 5 × 4 = 20)" },
        { q: "c) 3 đĩa, mỗi đĩa 3 bắp cải", a: "3 × 3 = 9" },
        { q: "d) 6 đĩa, mỗi đĩa 4 quả dâu", a: "6 × 4 = 24  (hoặc 4 × 6 = 24)" }
      ]
    },
    {
      title: "Bài 12: Nhân với 0 và 1 (Answer these)",
      tip: "⚠️ Quy tắc vàng: Bất kỳ số nào nhân với 0 đều bằng 0; nhân với 1 đều bằng chính nó!",
      items: [
        { q: "a) 4 × 1 = [ ]", a: "4" },
        { q: "b) 5 × 0 = [ ]", a: "0" },
        { q: "c) [ ] × 1 = 8", a: "8" },
        { q: "d) 7 × [ ] = 0", a: "0" },
        { q: "e) 6 × 0 = [ ]", a: "0" },
        { q: "f) 3 × [ ] = 3", a: "1" },
        { q: "g) 0 × 9 = [ ]", a: "0" },
        { q: "h) [ ] × 1 = 5", a: "5" }
      ]
    },
    {
      title: "Bài 13: Gia đình số — Fact Families (Write the answers)",
      tip: "Chỉ dùng đúng 3 con số đề cho để điền vào 4 phép tính cộng/trừ.",
      items: [
        { q: "a) Bộ số 16, 9, 7", a: "9+7=16 | 7+9=16 | 16-9=7 | 16-7=9" },
        { q: "b) Bộ số 13, 8, 5", a: "8+5=13 | 5+8=13 | 13-8=5 | 13-5=8" },
        { q: "c) Bộ số 6, 5, 11", a: "6+5=11 | 5+6=11 | 11-6=5 | 11-5=6" },
        { q: "d) Bộ số 4, 8, 12", a: "4+8=12 | 8+4=12 | 12-4=8 | 12-8=4" }
      ]
    },
    {
      title: "Bài 14: Liên hệ bảng nhân 2 và nhân 4 (Complete these)",
      tip: "Mẹo nhanh: Kết quả dòng dưới (nhân 4) luôn GẤP ĐÔI kết quả dòng trên (nhân 2).",
      items: [
        { q: "a) 2 × 5  |  4 × 5", a: "10  |  20" },
        { q: "b) 2 × 7  |  4 × 7", a: "14  |  28" },
        { q: "c) 2 × 4  |  4 × 4", a: "8  |  16" },
        { q: "d) 2 × 1  |  4 × 1", a: "2  |  4" }
      ]
    },
    {
      title: "Bài 15: Viết 2 số tiếp theo trong dãy (Sequence)",
      tip: "Tìm khoảng cách giữa 2 số cạnh nhau xem đang cộng thêm 2 hay cộng thêm 4.",
      items: [
        { q: "a) 4, 6, 8, [ ], [ ]", a: "10, 12  (quy luật +2)" },
        { q: "b) 12, 16, 20, [ ], [ ]", a: "24, 28  (quy luật +4)" },
        { q: "c) 22, 26, 30, [ ], [ ]", a: "34, 38  (quy luật +4)" },
        { q: "d) 32, 34, 36, [ ], [ ]", a: "38, 40  (quy luật +2)" }
      ]
    }
  ],

  science: [
    {
      title: "Part 1: Circle True or False (Đúng hay Sai)",
      tip: "Nhắc bé gạch chân các từ bẫy như 'bad', 'cannot', 'heat' trước khi chọn True/False!",
      items: [
        { q: "1. It is good to wash a cut with soap and water.", a: "True", explain: "Rửa vết cắt bằng xà phòng và nước là việc tốt." },
        { q: "2. Exercise is bad for your heart.", a: "False", trap: true, explain: "Câu bẫy từ 'bad' — tập thể dục TỐT cho tim." },
        { q: "3. Eating well means eating different types of food.", a: "True", explain: "Ăn uống tốt là ăn đa dạng nhiều loại thực phẩm." },
        { q: "4. Germs can get inside your body and make you sick.", a: "True", explain: "Vi trùng vào cơ thể có thể làm bé bị ốm." },
        { q: "5. Iron can turn into rust.", a: "True", explain: "Sắt có thể bị gỉ thành gỉ sắt (rust)." },
        { q: "6. Air is a gas.", a: "True", explain: "Không khí ở thể khí (gas)." },
        { q: "7. Freeze means to heat a liquid until it becomes a gas.", a: "False", trap: true, explain: "Câu bẫy! Freeze là làm lạnh lỏng → rắn, không phải đun nóng thành khí." },
        { q: "8. Your skin cannot heal itself.", a: "False", trap: true, explain: "Câu bẫy từ 'cannot' — da có thể tự lành lại." }
      ]
    },
    {
      title: "Part 2: Write solid, liquid, or gas (5 hình từ trái sang phải)",
      tip: "Cầm nắm giữ nguyên hình dạng → solid; chảy được → liquid; bay hơi/không nhìn thấy → gas.",
      items: [
        { q: "Hình 1: Cái bàn (table)", a: "solid" },
        { q: "Hình 2: Nước chảy từ vòi (water)", a: "liquid" },
        { q: "Hình 3: Hơi nước bốc ra từ ấm (steam)", a: "gas" },
        { q: "Hình 4: Nước trong ly (juice/lemonade)", a: "liquid" },
        { q: "Hình 5: Gấu bông (teddy bear)", a: "solid" }
      ]
    },
    {
      title: "Part 3: Đánh số thứ tự 1–4 quá trình bị bệnh (từ trái sang phải)",
      tip: "Trình tự: (1) Hắt hơi → (2) Bám lên đồ vật → (3) Dính vào tay → (4) Tay chạm lên mặt.",
      items: [
        { q: "Hình 1 (Bé đưa tay chạm miệng/mũi/mắt)", a: "4", explain: "You touch your mouth, nose, or eyes with your hands." },
        { q: "Hình 2 (Kính lúp soi vi trùng trên tay)", a: "3", explain: "You get germs on your hands." },
        { q: "Hình 3 (Bạn nhỏ đang hắt hơi)", a: "1", explain: "A sick person sneezes." },
        { q: "Hình 4 (Vi trùng bám trên công tắc, điện thoại...)", a: "2", explain: "Germs land on something you touch." }
      ]
    },
    {
      title: "Part 4: Trắc nghiệm (Circle the letter)",
      tip: "Học kỹ các cặp từ khóa: helmet/life jacket, float/sink, habit/healthy, melt/freeze.",
      items: [
        { q: "1. Wear a ___ when you ride your bike. It will protect your head if you fall.", a: "a. helmet", explain: "Mũ bảo hiểm bảo vệ đầu khi đi xe đạp." },
        { q: "2. ___ means to stay on top of a liquid.", a: "b. Float", explain: "Float = nổi trên mặt chất lỏng." },
        { q: "3. A ___ is something that you do again and again.", a: "a. habit", explain: "Habit = thói quen làm lặp đi lặp lại." },
        { q: "4. Oxygen is a ___ in the air.", a: "a. gas", explain: "Ô-xy là một chất khí trong không khí." },
        { q: "5. ___ is anything that takes up space and has mass.", a: "b. Matter", explain: "Matter = vật chất (chiếm chỗ và có khối lượng)." },
        { q: "6. ___ means to change from a liquid to a solid.", a: "b. Freeze", explain: "Freeze = đông đặc từ lỏng sang rắn." },
        { q: "7. Using a ___ on a cut helps it stay clean.", a: "a. bandage", explain: "Băng cá nhân giúp vết cắt sạch sẽ." }
      ]
    },
    {
      title: "Part 5: Điền từ vào chỗ trống (shape, color, bend, burn)",
      tip: "Ống hút → bẻ cong (bend) đổi hình dạng (shape). Gỗ → cháy (burn) đổi màu (color).",
      items: [
        { q: "1) You can ___ a plastic straw.", a: "bend" },
        { q: "2) It changes ___.", a: "shape" },
        { q: "3) Wood can ___.", a: "burn" },
        { q: "4) It changes ___.", a: "color" }
      ]
    },
    {
      title: "Part 6: Tick (✓) thói quen tốt cho sức khỏe (6 hình)",
      tip: "Có 4 hình cần đánh dấu ✓, bỏ qua 2 hình ăn quá nhiều đồ ăn nhanh và chơi nước bẩn.",
      items: [
        { q: "Hàng 1 - Trái: Rửa tay bằng nước sạch", a: "✓ (Tick)" },
        { q: "Hàng 1 - Giữa: Ăn quá nhiều đồ ăn nhanh", a: "Không tick" },
        { q: "Hàng 1 - Phải: Ngủ đủ giấc", a: "✓ (Tick)" },
        { q: "Hàng 2 - Trái: Nghịch vũng nước bẩn", a: "Không tick" },
        { q: "Hàng 2 - Giữa: Tập thể dục", a: "✓ (Tick)" },
        { q: "Hàng 2 - Phải: Khám bác sĩ", a: "✓ (Tick)" }
      ]
    },
    {
      title: "Part 7: Đoán đồ vật qua mô tả (donut, table, pencil, lemonade)",
      tip: "Nhìn tính từ đặc trưng: long/thin → pencil; heavy/hard → table; round/soft → donut; liquid/cold → lemonade.",
      items: [
        { q: "1. It is light, long, and thin.", a: "pencil" },
        { q: "2. It is big, heavy, and hard.", a: "table" },
        { q: "3. It is round and soft.", a: "donut" },
        { q: "4. It is liquid and cold.", a: "lemonade" }
      ]
    }
  ],

  social: [
    {
      title: "Part I: Chọn từ mô tả tranh (the city, tractor, outdoors, subway, indoors, the country)",
      tip: "Chú ý mũi tên ở câu 3 (chỉ VÀO trong nhà → indoors) và câu 5 (chỉ RA ngoài sân → outdoors).",
      items: [
        { q: "1. Nhà cao tầng, đường phố (làm mẫu)", a: "the city" },
        { q: "2. Đồng ruộng, cối xay gió, nông trại", a: "the country" },
        { q: "3. Mũi tên chỉ vào phòng khách trong nhà", a: "indoors" },
        { q: "4. Tàu điện ngầm", a: "subway" },
        { q: "5. Mũi tên chỉ ra sân vườn bên ngoài", a: "outdoors" },
        { q: "6. Xe máy kéo", a: "tractor" }
      ]
    },
    {
      title: "Part II: Khoanh đúng từ theo tranh",
      tip: "Phân biệt: neighborhood (cả khu phố), neighbors (hàng xóm 2 nhà cạnh nhau), inhabitants (cư dân), rules (bảng nội quy).",
      items: [
        { q: "1. Khu phố nhiều ngôi nhà (làm mẫu)", a: "neighborhood" },
        { q: "2. Bảng ghi RULES (No running, No food...)", a: "rules" },
        { q: "3. Người dân đi lại sinh hoạt trên phố", a: "inhabitants" },
        { q: "4. Hai nhà cạnh nhau chào hỏi nhau", a: "neighbors" }
      ]
    },
    {
      title: "Part III: Nối từ với tranh (5 tranh từ trái sang phải)",
      tip: "Nhớ quy trình: raw materials → vào factory (có machines & factory workers) → tạo ra manufactured products.",
      items: [
        { q: "Tranh 1: Các loại máy móc công nghiệp", a: "machines" },
        { q: "Tranh 2: Gỗ, cừu, bông, khoáng sản (làm mẫu)", a: "raw materials" },
        { q: "Tranh 3: Tòa nhà máy có ống khói", a: "factory" },
        { q: "Tranh 4: Công nhân ngồi dây chuyền sản xuất", a: "factory workers" },
        { q: "Tranh 5: Sữa hộp, phô mai, đồ hộp đóng gói", a: "manufactured products" }
      ]
    },
    {
      title: "Part IV: Trắc nghiệm đọc hiểu (13 câu)",
      tip: "⚠️ Hay nhầm câu 8 & 10: RAISE animals (nuôi động vật) ≠ GROW vegetables (trồng rau)!",
      items: [
        { q: "1. People in the country drive cars, trucks and ___.", a: "a. tractors", explain: "Đã khoanh mẫu trong đề." },
        { q: "2. People in the country work ___.", a: "b. outdoors", explain: "Ở nông thôn làm việc ngoài trời." },
        { q: "3. People in ___ live far apart from each other.", a: "a. the country", explain: "Ở nông thôn nhà ở cách xa nhau (far apart)." },
        { q: "4. People ___ live close together.", a: "a. in the city", explain: "Ở thành phố sống gần nhau (close together)." },
        { q: "5. People in the city work ___.", a: "a. indoors", explain: "Ở thành phố làm việc trong nhà/văn phòng." },
        { q: "6. People in the city take ___ and the subway.", a: "a. taxis", explain: "Phương tiện thành phố: taxi và tàu điện ngầm." },
        { q: "7. Office workers use ___.", a: "b. computers", explain: "Nhân viên văn phòng dùng máy tính." },
        { q: "8. On a farm, people raise ___.", a: "c. animals", trap: true, explain: "Raise = nuôi → đi với animals." },
        { q: "9. The ___ train travels underground.", a: "a. subway", explain: "Tàu chạy dưới lòng đất là subway." },
        { q: "10. On a farm, people grow their own ___.", a: "c. vegetables", trap: true, explain: "Grow = trồng → đi với vegetables." },
        { q: "11. ___ are materials found in nature.", a: "a. Raw materials", explain: "Nguyên liệu thô có sẵn trong tự nhiên." },
        { q: "12. ___ are made from raw materials such as wood, fruits and metal.", a: "a. Manufactured products", explain: "Sản phẩm chế biến được làm từ nguyên liệu thô." },
        { q: "13. ___ is transformed in factories into cotton thread.", a: "a. Cotton", explain: "Bông (cotton) được biến đổi thành sợi bông." }
      ]
    },
    {
      title: "Part V: Tick (✓) hình thể hiện hàng xóm tốt (Good neighbors)",
      tip: "Có 4 hình tốt cần tick; 2 hình xấu là 'shout at each other' (quát mắng) và 'bother each other' (quấy rầy).",
      items: [
        { q: "help each other (giúp đỡ nhau — làm mẫu)", a: "✓ (Tick)" },
        { q: "share things (chia sẻ đồ)", a: "✓ (Tick)" },
        { q: "shout at each other (quát mắng nhau)", a: "Không tick" },
        { q: "celebrate parties together (cùng tổ chức tiệc)", a: "✓ (Tick)" },
        { q: "bother each other (làm phiền nhau)", a: "Không tick" },
        { q: "look after public spaces (giữ vệ sinh nơi công cộng)", a: "✓ (Tick)" }
      ]
    },
    {
      title: "Part VI: Phân loại Raw materials vs Manufactured products",
      tip: "Còn nguyên vẹn từ thiên nhiên (bông, cam, gỗ) → raw materials. Đã đóng hộp/chế biến/dệt → manufactured products.",
      items: [
        { q: "Cột trái 1: Bông cotton (làm mẫu)", a: "raw materials" },
        { q: "Cột trái 2: Cá đóng hộp", a: "manufactured products" },
        { q: "Cột trái 3: Khăn quàng len", a: "manufactured products" },
        { q: "Cột phải 1: Hộp sữa MILK (làm mẫu)", a: "manufactured products" },
        { q: "Cột phải 2: Quả cam", a: "raw materials" },
        { q: "Cột phải 3: Khúc gỗ", a: "raw materials" }
      ]
    }
  ],

  listening: [
    {
      title: "Part 1: Listen and tick (✓) the correct picture",
      tip: "Cho bé đọc to tên cả 3 hình mỗi dòng trước khi bấm nghe để tai quen từ.",
      items: [
        { q: "Câu 1 (drum / bus / tub)", a: "Hình 1: drum (cái trống)" },
        { q: "Câu 2 (bones / kite / notes)", a: "Hình 2: kite (cái diều)" },
        { q: "Câu 3 (nose / cupcake / plate)", a: "Hình 3: plate (cái đĩa)" },
        { q: "Câu 4 (pool / whale / hole)", a: "Hình 3: hole (cái hố đào cát)", trap: true, explain: "Rất dễ nghe nhầm thành 'pool' nếu không nhìn kỹ cái xẻng đào hố!" },
        { q: "Câu 5 (rose / slide / wake up)", a: "Hình 2: slide (cầu trượt)" },
        { q: "Câu 6 (rope / baseball / pot)", a: "Hình 1: rope (sợi dây thừng)" }
      ]
    },
    {
      title: "Part 2: Listen and write the correct number (1–8)",
      tip: "Đáp án bên dưới ghi theo đúng vị trí tranh trong tờ đề (từ trên xuống dưới, trái qua phải).",
      items: [
        { q: "Hàng 1 - Trái (Bóng & chai bowling)", a: "Số 8", explain: "Audio: 'The bowling ball knocks down pins at the end of the lane.'" },
        { q: "Hàng 1 - Phải (Chim mẹ mớm mồi chim con)", a: "Số 1", explain: "Audio: 'The mother bird feeds her babies.'" },
        { q: "Hàng 2 - Trái (Vòng rổ bóng rổ)", a: "Số 2", explain: "Audio: 'In basketball, the ball must go through a hoop.'" },
        { q: "Hàng 2 - Phải (Các bạn nhỏ trèo cây)", a: "Số 7", explain: "Audio: 'My friends and I climbed a tree.'" },
        { q: "Hàng 3 - Trái (Gia đình ở trong nhà)", a: "Số 6", explain: "Audio: 'We will have to stay home and find things to do.'" },
        { q: "Hàng 3 - Phải (Trời nắng nóng đổ mồ hôi)", a: "Số 3", explain: "Audio: 'I do not like the heat.'" },
        { q: "Hàng 4 - Trái (Đàn ong & tổ ong)", a: "Số 4", explain: "Audio: 'Bees live in a beehive.'" },
        { q: "Hàng 4 - Phải (Chú chim đậu trên cành cây)", a: "Số 5", explain: "Audio: 'A bird must roost, or rest, often.'" }
      ]
    },
    {
      title: "Part 3: Listen and write a word or a number",
      tip: "Nhắc bé nghe kỹ phần đánh vần J-A-K-E ở câu 1 và kiểm tra chính tả các từ quen thuộc.",
      items: [
        { q: "1. Who has some flowers for Rosa? Uncle ___", a: "Jake", explain: "Audio đánh vần: J - A - K - E" },
        { q: "2. How many flowers are there?", a: "5 (hoặc five)", explain: "Audio: 'There are five.'" },
        { q: "3. What flower does she like best? a ___", a: "rose", explain: "Audio: 'I like rose best.'" },
        { q: "4. What color is her favorite flower?", a: "white", explain: "Audio: 'It's white.'" },
        { q: "5. What will keep the flowers fresh? cold ___", a: "water", explain: "Audio: 'Yes, cold water will keep them fresh.'" }
      ]
    },
    {
      title: "Part 4: Listen, color and draw",
      tip: "Mẹo thi nghe: Khi băng đọc, bé chỉ cần gạch 1 nét màu làm dấu vào con vật, nghe xong mới tô kín để không bị lỡ câu sau!",
      items: [
        { q: "1. Con ngựa (the horse)", a: "Tô màu NÂU (brown)" },
        { q: "2. Gà con cạnh cái cây (the chick next to the tree)", a: "Tô màu ĐỎ (red)" },
        { q: "3. Con rắn (the snake)", a: "Tô màu XANH LÁ (green)" },
        { q: "4. Con bọ trên tảng đá (the bug on the rock)", a: "Tô màu VÀNG (yellow)" },
        { q: "5. Thiên nga dưới hồ (the swan in the lake)", a: "Tô màu XANH DƯƠNG (blue)" },
        { q: "6. Vẽ thêm trên bầu trời (draw)", a: "Vẽ ÔNG MẶT TRỜI (the sun in the sky)" }
      ]
    }
  ],

  chinese: [
    {
      title: "Part 1: Số đếm 11–20 (Numbers 11–20)",
      tip: "⚠️ Hay nhầm 十二 (12 = 10 + 2) với 二十 (20 = 2 × 10)! Nhắc bé nhìn vị trí chữ 十 (10).",
      items: [
        { q: "十一 (shíyī)", a: "11" },
        { q: "十二 (shíèr)", a: "12", trap: true, explain: "十 đứng trước = 10 + 2 = 12." },
        { q: "十三 (shísān)", a: "13" },
        { q: "十四 (shísì)", a: "14" },
        { q: "十五 (shíwǔ)", a: "15" },
        { q: "十六 (shíliù)", a: "16" },
        { q: "十七 (shíqī)", a: "17" },
        { q: "十八 (shíbā)", a: "18" },
        { q: "十九 (shíjiǔ)", a: "19" },
        { q: "二十 (èrshí)", a: "20", trap: true, explain: "二 đứng trước = 2 chục = 20." }
      ]
    },
    {
      title: "Part 2: Nối 9 từ vựng giao tiếp (Everyday Words)",
      tip: "Cho bé nhìn chữ Hán + nghe đọc tiếng Trung rồi nói nghĩa tiếng Việt/tiếng Anh.",
      items: [
        { q: "1. 有 (yǒu)", a: "d) have (có)" },
        { q: "2. 书 (shū)", a: "e) book (quyển sách)" },
        { q: "3. 书包 (shūbāo)", a: "f) schoolbag (cặp sách)" },
        { q: "4. 再见 (zàijiàn)", a: "a) goodbye (tạm biệt)" },
        { q: "5. 她 (tā)", a: "g) she (cô ấy)" },
        { q: "6. 中国 (Zhōngguó)", a: "c) China (Trung Quốc)" },
        { q: "7. 妈妈 (māma)", a: "b) mom (mẹ)" },
        { q: "8. 下 (xià)", a: "i) down / under / finish (dưới / xuống)" },
        { q: "9. 了 (le)", a: "h) completed action particle (rồi)" }
      ]
    },
    {
      title: "Part 3: Điền từ vào câu (Choose the Correct Word)",
      tip: "Đây cũng là 6 câu cực hay ra khi thi NÓI (Speaking)! Nhắc bé đọc to cả câu.",
      items: [
        { q: "1. 我有 ___。(I have a schoolbag.)", a: "书包 (shūbāo)" },
        { q: "2. 老师，___！(Goodbye, teacher!)", a: "再见 (zàijiàn)" },
        { q: "3. ___ 是我的好朋友。(She is my good friend.)", a: "她 (tā)" },
        { q: "4. 我爱 ___。(I love Mom.)", a: "妈妈 (māma)" },
        { q: "5. 10 + 5 = ___ (shíwǔ).", a: "十五 (shíwǔ)" },
        { q: "6. 下课 ___！(Class is over!)", a: "了 (le)" }
      ]
    },
    {
      title: "Part 4: Các chữ trọng tâm thi VIẾT (Hanzi Writing)",
      tip: "Bé có thể vào tab '✍️ Đề mới (iPad) → 🐼 Đề Chinese (Speak & Write)' để đồ nét trực tiếp bằng ngón tay hoặc Apple Pencil trên bảng 田字格!",
      items: [
        { q: "Nhóm chữ đơn 1 chữ", a: "书 (shū), 有 (yǒu), 她 (tā), 下 (xià), 了 (le)" },
        { q: "Nhóm chữ ghép", a: "中国 (Zhōngguó), 妈妈 (māma), 再见 (zàijiàn), 书包 (shūbāo)" },
        { q: "Nhóm số đếm", a: "十一 → 二十 (nhớ kỹ chữ 十 và 二)" }
      ]
    }
  ]
};

// Kho Từ vựng & Kanji N4 (kèm ôn tập N5 hay quên)
// Đã mở rộng lên 40 Kanji N5–N4 cốt lõi có giải thích chiết tự/nghĩa chi tiết và 4 từ ghép thường dùng mỗi chữ!

export const VOCAB_DATA = [
  // === ÔN TẬP N5 HAY QUÊN ===
  {
    id: "v_n5_01",
    lesson: "N5-Ôn",
    kanji: "持ってきます",
    hiragana: "もってきます",
    romaji: "motte kimasu",
    meaning: "Mang đến, đem tới",
    pos: "Động từ Nhóm III",
    examFocus: "core",
    example: "あしたのパーティーに飲み物を持ってきます。",
    exampleMeaning: "Tôi sẽ mang đồ uống đến buổi tiệc ngày mai.",
    contextNote: "Chia thể ない là 持ってこない (nhiều bạn nghỉ lâu hay chia nhầm thành 持ってきない!). Đối lập hướng với 持っていきます (mang đi).",
    relatives: "Trái nghĩa: 持っていきます (mang đi)"
  },
  {
    id: "v_n5_02",
    lesson: "N5-Ôn",
    kanji: "借ります",
    hiragana: "かります",
    romaji: "karimasu",
    meaning: "Vay, mượn, thuê",
    pos: "Động từ Nhóm II",
    examFocus: "core",
    example: "図書館で日本の小説を借りました。",
    exampleMeaning: "Tôi đã mượn tiểu thuyết tiếng Nhật ở thư viện.",
    contextNote: "Người cho mình mượn đi với に/から. Lưu ý thuộc Nhóm II (借りて, 借りない) dù kết thúc bằng ります.",
    relatives: "Trái nghĩa: 貸します (cho mượn) / 返します (trả lại)"
  },
  {
    id: "v_n5_03",
    lesson: "N5-Ôn",
    kanji: "あまり",
    hiragana: "あまり",
    romaji: "amari",
    meaning: "Không ... lắm (đi với phủ định)",
    pos: "Phó từ",
    examFocus: "core",
    example: "きのうの試験はあまり難しくなかったです。",
    exampleMeaning: "Bài thi hôm qua không khó lắm.",
    contextNote: "Ở N5 đi kèm đuôi phủ định (～ない). Lên N4 (Bài 44/45) còn dùng dạng あまり＋Khẳng định mang nghĩa 'quá mức đến nỗi...'.",
    relatives: "Tương tự: そんなに (+ phủ định: không đến mức đó)"
  },
  // === BÀI 26 ===
  {
    id: "v_26_01",
    lesson: "Bài 26",
    kanji: "探します",
    hiragana: "さがします",
    romaji: "sagashimasu",
    meaning: "Tìm, tìm kiếm",
    pos: "Tha động từ Nhóm I",
    examFocus: "core",
    example: "駅の近くで新しいアパートを探しています。",
    exampleMeaning: "Tôi đang tìm một căn hộ mới gần nhà ga.",
    contextNote: "探す dùng khi tìm thứ mình mong muốn (nhà, việc làm); 捜す dùng khi tìm đồ thất lạc/người mất tích.",
    relatives: "Kết quả: 見つけます (tìm thấy [tha]) / 見つかります (được tìm thấy [tự])"
  },
  {
    id: "v_26_02",
    lesson: "Bài 26",
    kanji: "間に合います",
    hiragana: "まにあいます",
    romaji: "maniaimasu",
    meaning: "Kịp giờ, kịp lúc",
    pos: "Tự động từ Nhóm I",
    examFocus: "core",
    example: "走れば、八時の電車に間に合いますよ。",
    exampleMeaning: "Nếu chạy thì sẽ kịp chuyến tàu 8 giờ đấy!",
    contextNote: "Luôn đi với trợ từ に (N に 間に合います: kịp chuyến tàu, kịp giờ họp, kịp hạn nộp).",
    relatives: "Trái nghĩa: 遅れます (okuremasu - bị trễ, cũng đi với に)"
  },
  {
    id: "v_26_03",
    lesson: "Bài 26",
    kanji: "連絡します",
    hiragana: "れんらくします",
    romaji: "renraku shimasu",
    meaning: "Liên lạc",
    pos: "Động từ Nhóm III / Danh từ",
    examFocus: "core",
    example: "空港に着いたら、すぐ先生に連絡してください。",
    exampleMeaning: "Khi đến sân bay, hãy liên lạc ngay cho thầy nhé.",
    contextNote: "Người nhận liên lạc đi với trợ từ に. Danh từ 連絡 (れんらく) rất hay gặp trong câu 連絡が取れる (liên lạc được).",
    relatives: "Gần nghĩa: 知らせます (thông báo)"
  },
  {
    id: "v_26_04",
    lesson: "Bài 26",
    kanji: "都合",
    hiragana: "つごう",
    romaji: "tsugou",
    meaning: "Sự thuận tiện (thời gian, lịch trình)",
    pos: "Danh từ",
    examFocus: "core",
    example: "金曜日はちょっと都合が悪いんですが、土曜日はどうですか。",
    exampleMeaning: "Thứ Sáu tôi hơi bận/không tiện, thứ Bảy thì sao ạ?",
    contextNote: "都合がいい (rảnh/tiện) vs 都合が悪い (bận/không tiện lịch). KHÔNG dùng cho sức khỏe cơ thể!",
    relatives: "Phân biệt: 気分が悪い (khó chịu trong người) / 調子が悪い (máy móc trục trặc, xuống phong độ)"
  },
  {
    id: "v_26_05",
    lesson: "Bài 26",
    kanji: "拾います",
    hiragana: "ひろいます",
    romaji: "hiroimasu",
    meaning: "Nhặt, lượm (và bắt taxi)",
    pos: "Tha động từ Nhóm I",
    examFocus: "core",
    example: "寮の前で古い鍵を拾いました。",
    exampleMeaning: "Tôi đã nhặt được chiếc chìa khóa cũ trước ký túc xá.",
    contextNote: "Ngoài nghĩa nhặt đồ rơi, người Nhật còn nói タクシーを拾う (bắt xe taxi trên đường).",
    relatives: "Trái nghĩa: 捨てます (vứt bỏ) / 落とします (đánh rơi)"
  },
  // === BÀI 27 ===
  {
    id: "v_27_01",
    lesson: "Bài 27",
    kanji: "見えます",
    hiragana: "みえます",
    romaji: "miemasu",
    meaning: "Nhìn thấy được (lọt vào tầm mắt)",
    pos: "Tự động từ Nhóm II",
    examFocus: "core",
    example: "天気がいい日は、この窓から富士山が見えます。",
    exampleMeaning: "Vào ngày đẹp trời, từ cửa sổ này có thể nhìn thấy núi Phú Sĩ.",
    contextNote: "Cảnh vật tự nhiên lọt vào mắt, đi với trợ từ が. Khác với 見られます (có điều kiện/vé/mạng để chủ động xem).",
    relatives: "Cặp đôi giác quan: 聞こえます (nghe thấy tự nhiên)"
  },
  {
    id: "v_27_02",
    lesson: "Bài 27",
    kanji: "聞こえます",
    hiragana: "きこえます",
    romaji: "kikoemasu",
    meaning: "Nghe thấy được (vọng vào tai)",
    pos: "Tự động từ Nhóm II",
    examFocus: "core",
    example: "上の部屋から大きい音が聞こえました。",
    exampleMeaning: "Một tiếng động lớn vọng tới từ căn phòng phía trên.",
    contextNote: "Âm thanh tự vang tới tai (が聞こえます). Khác với 聞けます (có thể bật nghe nhạc/podcast).",
    relatives: "Đối chiếu: 聞けます (thể khả năng của 聞きます)"
  },
  {
    id: "v_27_03",
    lesson: "Bài 27",
    kanji: "心配",
    hiragana: "しんぱい",
    romaji: "shinpai",
    meaning: "Lo lắng, sự lo âu",
    pos: "Tính từ な / Danh từ / Động từ III",
    examFocus: "core",
    example: "試験の結果がとても心配です。",
    exampleMeaning: "Tôi rất lo lắng về kết quả kỳ thi.",
    contextNote: "Dùng linh hoạt: N が 心配です (lo về N) hoặc N を 心配しています. Câu cửa miệng: 心配しないでください (Đừng lo nhé).",
    relatives: "Trái nghĩa: 安心します (anshin shimasu - yên tâm)"
  },
  // === BÀI 28–36 ===
  {
    id: "v_28_01",
    lesson: "Bài 28",
    kanji: "経験",
    hiragana: "けいけん",
    romaji: "keiken",
    meaning: "Kinh nghiệm",
    pos: "Danh từ / Động từ Nhóm III",
    examFocus: "core",
    example: "日本でアルバイトをした経験がありますか。",
    exampleMeaning: "Bạn có kinh nghiệm làm thêm ở Nhật không?",
    contextNote: "Từ khóa tần suất cực cao trong bài Đọc hiểu & tình huống phỏng vấn xin việc.",
    relatives: "Mở rộng: 体験 (taiken - trải nghiệm dùng thử 1 lần)"
  },
  {
    id: "v_28_02",
    lesson: "Bài 28",
    kanji: "丁寧",
    hiragana: "ていねい",
    romaji: "teinei",
    meaning: "Lịch sự, cẩn thận, tỉ mỉ",
    pos: "Tính từ な",
    examFocus: "core",
    example: "春香さんは話し方がとても丁寧です。",
    exampleMeaning: "Haruka có cách nói chuyện rất lịch sự.",
    contextNote: "Vừa chỉ lễ nghĩa giao tiếp (丁寧語 - thể lịch sự), vừa chỉ hành động làm kỹ lưỡng (丁寧に書く - viết nắn nót).",
    relatives: "Trái nghĩa: 失礼な (shitsurei na - thất lễ)"
  },
  {
    id: "v_28_03",
    lesson: "Bài 28",
    kanji: "しばらく",
    hiragana: "しばらく",
    romaji: "shibaraku",
    meaning: "Một lát, một khoảng thời gian, tạm thời",
    pos: "Phó từ",
    examFocus: "core",
    example: "すみません、ここでしばらく待っていてください。",
    exampleMeaning: "Xin lỗi, vui lòng đợi ở đây một lát nhé.",
    contextNote: "Xuất hiện liên tục trong bài Nghe hiểu N4 (nhà ga, bệnh viện, cửa hàng: しばらくお待ちください).",
    relatives: "Gần nghĩa: 少しの間 (trong chốc lát)"
  },
  {
    id: "v_29_02",
    lesson: "Bài 29",
    kanji: "割れます",
    hiragana: "われます",
    romaji: "waremasu",
    meaning: "Bị vỡ, bể (cốc, kính, đĩa, trứng)",
    pos: "Tự động từ Nhóm II",
    examFocus: "core",
    example: "コップが落ちて割れてしまいました。",
    exampleMeaning: "Cái cốc rơi xuống bị vỡ mất rồi.",
    contextNote: "Dùng cho vật cứng, giòn vỡ thành mảnh. Khác với 折れます (gãy cây/xương/bút) và 破れます (rách giấy/áo).",
    relatives: "Tha động từ: 割ります (warimasu - làm vỡ)"
  },
  {
    id: "v_36_01",
    lesson: "Bài 36",
    kanji: "慣れます",
    hiragana: "なれます",
    romaji: "naremasu",
    meaning: "Quen với",
    pos: "Tự động từ Nhóm II",
    examFocus: "core",
    example: "日本の寮の生活にもう慣れましたか。",
    exampleMeaning: "Bạn đã quen với cuộc sống ký túc xá ở Nhật chưa?",
    contextNote: "Đi với trợ từ に (N に 慣れます).",
    relatives: "Liên quan: 習慣 (thói quen)"
  },
  {
    id: "v_ext_01",
    lesson: "Mở rộng",
    kanji: "助かります",
    hiragana: "たすかります",
    romaji: "tasukarimasu",
    meaning: "Được cứu giúp / May quá, đỡ quá",
    pos: "Tự động từ Nhóm I",
    examFocus: "extended",
    example: "手伝っていただけると、本当に助かります！",
    exampleMeaning: "Nếu được anh/chị giúp một tay thì thật sự đỡ cho em quá!",
    contextNote: "Câu giao tiếp tự nhiên bậc nhất tại công ty và đời sống Nhật thay cho lời cảm ơn khô khan.",
    relatives: "Tha động từ: 助けます (cứu giúp ai đó)"
  }
];

export const KANJI_DATA = [
  {
    id: "k_01", kanji: "拾", hanViet: "THẬP", meaning: "Nhặt, lượm", onyomi: "シュウ、ジュウ", kunyomi: "ひろ(う)", lesson: "Bài 26",
    meaningDetail: "Gồm bộ Thủ (扌 - bàn tay) + 合 (hợp lại, gom lại). Hình ảnh bàn tay gom nhặt đồ vật rơi trên mặt đất lên.",
    commonWords: [
      { jp: "拾う", reading: "ひろう", meaning: "nhặt lên, bắt (taxi)" },
      { jp: "拾得物", reading: "しゅうとくぶつ", meaning: "đồ nhặt được (tại ga/cảnh sát)" },
      { jp: "ごみ拾い", reading: "ごみひろい", meaning: "hoạt động nhặt rác" },
      { jp: "拾い読み", reading: "ひろいよみ", meaning: "đọc lướt, chọn đoạn đọc" }
    ],
    example: "道で小さい鍵を拾いました。", exampleMeaning: "Tôi đã nhặt được chiếc chìa khóa nhỏ trên đường.",
    confusing: "捨 (すてる - XẢ: vứt), 持 (もつ - TRÌ: cầm/mang), 指 (ゆび - CHỈ: ngón tay) — cùng bộ Thủ 扌 bên trái!"
  },
  {
    id: "k_02", kanji: "捨", hanViet: "XẢ", meaning: "Vứt, bỏ đi", onyomi: "シャ", kunyomi: "す(てる)", lesson: "Bài 26",
    meaningDetail: "Gồm bộ Thủ (扌 - tay) + 舎 (xá - căn chòi). Đưa tay đẩy đồ cũ ra khỏi nhà vứt đi → Xả bỏ.",
    commonWords: [
      { jp: "捨てる", reading: "すてる", meaning: "vứt bỏ" },
      { jp: "ごみ捨て場", reading: "ごみすてば", meaning: "nơi đổ rác" },
      { jp: "使い捨て", reading: "つかいすて", meaning: "dùng một lần rồi bỏ" },
      { jp: "見捨てる", reading: "みすてる", meaning: "bỏ rơi, làm ngơ" }
    ],
    example: "ここにゴミを捨てないでください。", exampleMeaning: "Xin đừng vứt rác ở đây.",
    confusing: "拾 (ひろう - nhặt: bên phải là 合), 捨 (すてる - vứt: bên phải là 舎)."
  },
  {
    id: "k_03", kanji: "遅", hanViet: "TRÌ", meaning: "Muộn, trễ, chậm", onyomi: "チ", kunyomi: "おく(れる)、おそ(い)", lesson: "Bài 26",
    meaningDetail: "Bộ Sước (辶 - bước đi) + 犀 (con tê giác nặng nề). Bước đi chậm chạp như tê giác nên bị trễ giờ.",
    commonWords: [
      { jp: "遅れる", reading: "おくれる", meaning: "bị trễ (tàu, hẹn)" },
      { jp: "遅い", reading: "おそい", meaning: "chậm, khuya, muộn" },
      { jp: "遅刻", reading: "ちこく", meaning: "đi học/làm muộn" },
      { jp: "遅延", reading: "ちえん", meaning: "chậm chuyến (bảng thông báo ga)" }
    ],
    example: "電車が遅れたので、授業に遅刻しました。", exampleMeaning: "Vì tàu trễ nên tôi đã đi học muộn.",
    confusing: "違 (ちがう - VI: khác/sai), 遠 (とおい - VIỄN: xa), 選 (えらぶ - TUYỂN: chọn) — cùng bộ Sước 辶."
  },
  {
    id: "k_04", kanji: "違", hanViet: "VI", meaning: "Khác, sai, nhầm", onyomi: "イ", kunyomi: "ちが(う)、ちが(える)", lesson: "Bài 29",
    meaningDetail: "Bộ Sước (辶 - đi) + 韋 (vòng quanh lệch hướng). Đi lệch hướng so với dự kiến → Sai khác, nhầm lẫn.",
    commonWords: [
      { jp: "違う", reading: "ちがう", meaning: "khác, không phải" },
      { jp: "間違える", reading: "まちがえる", meaning: "làm nhầm, sai" },
      { jp: "間違い", reading: "まちがい", meaning: "lỗi sai, sự nhầm lẫn" },
      { jp: "違い", reading: "ちがい", meaning: "sự khác biệt" }
    ],
    example: "すみません、電話番号を間違えました。", exampleMeaning: "Xin lỗi, tôi đã gọi nhầm số điện thoại.",
    confusing: "遅 (おくれる - trễ), 偉 (えらい - VĨ: giỏi/vĩ đại)."
  },
  {
    id: "k_05", kanji: "開", hanViet: "KHAI", meaning: "Mở, khai mạc", onyomi: "カイ", kunyomi: "あ(く)、あ(ける)、ひら(く)", lesson: "Bài 29–30",
    meaningDetail: "Bộ Môn (門 - hai cánh cổng) + 开 (hai bàn tay gỡ chốt mở cửa). Nghĩa gốc là mở cổng, mở đầu.",
    commonWords: [
      { jp: "開く", reading: "あく", meaning: "mở (tự động từ)" },
      { jp: "開ける", reading: "あける", meaning: "mở (tha động từ)" },
      { jp: "開始", reading: "かいし", meaning: "bắt đầu, khai mạc" },
      { jp: "開店", reading: "かいてん", meaning: "mở cửa hàng" }
    ],
    example: "会議室の窓が開いています。", exampleMeaning: "Cửa sổ phòng họp đang mở.",
    confusing: "閉 (đóng), 間 (khoảng giữa), 聞 (nghe), 問 (hỏi) — họ hàng bộ Môn 門!"
  },
  {
    id: "k_06", kanji: "閉", hanViet: "BẾ", meaning: "Đóng, khép", onyomi: "ヘイ", kunyomi: "し(まる)、し(める)、と(じる)", lesson: "Bài 29–30",
    meaningDetail: "Bộ Môn (門 - cánh cổng) + 才 (thanh chốt ngang). Cài thanh chốt vào giữa hai cánh cổng → Đóng kín.",
    commonWords: [
      { jp: "閉まる", reading: "しまる", meaning: "đóng lại (tự động từ)" },
      { jp: "閉める", reading: "しめる", meaning: "đóng lại (tha động từ)" },
      { jp: "閉店", reading: "へいてん", meaning: "đóng cửa tiệm" },
      { jp: "閉じる", reading: "とじる", meaning: "khép lại (mắt, sách)" }
    ],
    example: "ドアをちゃんと閉めておいてください。", exampleMeaning: "Hãy đóng cửa cẩn thận sẵn nhé.",
    confusing: "開 (mở — bên trong là 开), 閉 (đóng — bên trong là 才)."
  },
  {
    id: "k_07", kanji: "慣", hanViet: "QUÁN", meaning: "Quen, tập quán", onyomi: "カン", kunyomi: "な(れる)、な(らす)", lesson: "Bài 28 / 36",
    meaningDetail: "Bộ Tâm đứng (忄 - trái tim) + 貫 (xuyên suốt). Điều gì thấm vào tâm qua thời gian dài sẽ thành thói quen.",
    commonWords: [
      { jp: "慣れる", reading: "なれる", meaning: "trở nên quen với (に)" },
      { jp: "習慣", reading: "しゅうかん", meaning: "thói quen, tập quán" },
      { jp: "不慣れ", reading: "ふなれ", meaning: "chưa quen, bỡ ngỡ" },
      { jp: "慣用句", reading: "かんようく", meaning: "thành ngữ" }
    ],
    example: "日本の生活にもう慣れましたか。", exampleMeaning: "Bạn đã quen với cuộc sống ở Nhật chưa?",
    confusing: "買 (かう - mua), 貫 (xuyên suốt — thiếu bộ Tâm đứng 忄)."
  },
  {
    id: "k_08", kanji: "経", hanViet: "KINH", meaning: "Trải qua, kinh nghiệm, kinh tế", onyomi: "ケイ、キョウ", kunyomi: "へ(る)、た(つ)", lesson: "Bài 28",
    meaningDetail: "Bộ Mịch (糸 - sợi chỉ dọc trên khung dệt). Sợi chỉ chạy xuyên qua thời gian → Kinh nghiệm đã trải qua.",
    commonWords: [
      { jp: "経験", reading: "けいけん", meaning: "kinh nghiệm" },
      { jp: "経済", reading: "けいざい", meaning: "kinh tế" },
      { jp: "経営", reading: "けいえい", meaning: "kinh doanh, quản trị" },
      { jp: "経つ", reading: "たつ", meaning: "trôi qua (thời gian)" }
    ],
    example: "いい経験になりました。", exampleMeaning: "Đó đã trở thành một kinh nghiệm quý báu.",
    confusing: "軽 (かるい - KHINH: nhẹ — bên trái là bộ Xa 車)."
  },
  {
    id: "k_09", kanji: "準", hanViet: "CHUẨN", meaning: "Chuẩn bị, tiêu chuẩn", onyomi: "ジュン", kunyomi: "—", lesson: "Bài 30",
    meaningDetail: "Có bộ Thủy (氵) + 隼 (chim ưng) + 十 (thước đo). Xưa dùng mặt nước làm thước cân bằng tiêu chuẩn → Chuẩn bị đúng mức.",
    commonWords: [
      { jp: "準備", reading: "じゅんび", meaning: "chuẩn bị" },
      { jp: "準備中", reading: "じゅんびちゅう", meaning: "đang chuẩn bị (biển cửa hàng)" },
      { jp: "基準", reading: "きじゅん", meaning: "tiêu chuẩn" },
      { jp: "水準", reading: "すいじゅん", meaning: "mực nước, trình độ" }
    ],
    example: "旅行の準備はもう終わりましたか。", exampleMeaning: "Việc chuẩn bị cho chuyến du lịch đã xong chưa?",
    confusing: "集 (あつまる - TẬP: tập hợp — phần dưới là 木)."
  },
  {
    id: "k_10", kanji: "合", hanViet: "HỢP", meaning: "Phù hợp, gặp gỡ, gộp lại", onyomi: "ゴウ、ガッ", kunyomi: "あ(う)、あ(わせる)", lesson: "Bài 26 / 31",
    meaningDetail: "Hình cái nắp (亽) đậy khớp lên chiếc hộp (口). Hai phần khớp nhau hoàn hảo → Phù hợp, kịp lúc, thi đỗ.",
    commonWords: [
      { jp: "間に合う", reading: "まにあう", meaning: "kịp giờ" },
      { jp: "都合", reading: "つごう", meaning: "sự thuận tiện lịch trình" },
      { jp: "合格", reading: "ごうかく", meaning: "thi đỗ" },
      { jp: "場合", reading: "ばあい", meaning: "trường hợp" }
    ],
    example: "N4の試験に絶対合格します。", exampleMeaning: "Tôi nhất định sẽ thi đỗ kỳ thi N4.",
    confusing: "会 (あう - gặp người), 答 (こたえ - câu trả lời, có bộ Trúc 竹)."
  },
  {
    id: "k_11", kanji: "探", hanViet: "THÁM", meaning: "Tìm kiếm, dò hỏi", onyomi: "タン", kunyomi: "さが(す)、さぐ(る)", lesson: "Bài 26",
    meaningDetail: "Bộ Thủ (扌 - bàn tay) + 深 (sâu bên trong). Đưa tay tìm sâu vào mọi ngóc ngách để tìm thứ mình cần.",
    commonWords: [
      { jp: "探す", reading: "さがす", meaning: "tìm kiếm" },
      { jp: "探る", reading: "さぐる", meaning: "thăm dò, tìm hiểu" },
      { jp: "探偵", reading: "たんてい", meaning: "thám tử" },
      { jp: "仕事探し", reading: "しごとさがし", meaning: "tìm việc làm" }
    ],
    example: "駅の近くで部屋を探しています。", exampleMeaning: "Tôi đang tìm phòng gần nhà ga.",
    confusing: "深 (ふかい - THÂM: sâu, có bộ Thủy 氵 thay vì bộ Thủ 扌)."
  },
  {
    id: "k_12", kanji: "連", hanViet: "LIÊN", meaning: "Liên kết, dẫn theo, liên tiếp", onyomi: "レン", kunyomi: "つ(れる)、つら(なる)", lesson: "Bài 26",
    meaningDetail: "Bộ Sước (辶 - đi) + 車 (cỗ xe). Nhiều xe nối đuôi nhau đi liền một hàng → Liên tục, liên lạc.",
    commonWords: [
      { jp: "連絡", reading: "れんらく", meaning: "liên lạc" },
      { jp: "連れる", reading: "つれる", meaning: "dẫn theo (người/thú)" },
      { jp: "連続", reading: "れんぞく", meaning: "liên tiếp" },
      { jp: "連休", reading: "れんきゅう", meaning: "kỳ nghỉ lễ liên tiếp" }
    ],
    example: "着いたら連絡してください。", exampleMeaning: "Khi tới nơi hãy liên lạc nhé.",
    confusing: "運 (はこぶ - VẬN: vận chuyển/may mắn, bên trong là 軍)."
  },
  {
    id: "k_13", kanji: "絡", hanViet: "LẠC", meaning: "Quấn vào, nối liền", onyomi: "ラク", kunyomi: "から(む)、から(まる)", lesson: "Bài 26",
    meaningDetail: "Bộ Mịch (糸 - sợi tơ) + 各 (từng cái). Những sợi chỉ nối từng người với nhau → Liên lạc (連絡).",
    commonWords: [
      { jp: "連絡", reading: "れんらく", meaning: "liên lạc" },
      { jp: "連絡先", reading: "れんらくさき", meaning: "thông tin liên hệ" },
      { jp: "絡む", reading: "からむ", meaning: "quấn, vướng vào" },
      { jp: "連絡網", reading: "れんらくもう", meaning: "mạng lưới liên lạc" }
    ],
    example: "緊急の連絡先を書いてください。", exampleMeaning: "Hãy ghi thông tin liên lạc khẩn cấp.",
    confusing: "落 (おちる - LẠC: rơi — có bộ Thảo 艹 trên đầu!)."
  },
  {
    id: "k_14", kanji: "都", hanViet: "ĐÔ", meaning: "Đô thị, thủ đô, thuận tiện", onyomi: "ト、ツ", kunyomi: "みやこ", lesson: "Bài 26",
    meaningDetail: "Chữ 者 (người) + bộ Ấp (阝 - vùng đất đông dân). Nơi tập trung đông người sinh sống gọi là Đô thành.",
    commonWords: [
      { jp: "都合", reading: "つごう", meaning: "sự thuận tiện lịch trình" },
      { jp: "東京都", reading: "とうきょうと", meaning: "Thủ đô Tokyo" },
      { jp: "京都", reading: "きょうと", meaning: "Cố đô Kyoto" },
      { jp: "都市", reading: "とし", meaning: "đô thị, thành phố lớn" }
    ],
    example: "金曜日はちょっと都合が悪いです。", exampleMeaning: "Thứ Sáu tôi hơi không tiện lịch.",
    confusing: "Chú ý âm đọc đặc biệt trong 都合 (つごう) khác với 東京都 (と)."
  },
  {
    id: "k_15", kanji: "心", hanViet: "TÂM", meaning: "Trái tim, tấm lòng, tinh thần", onyomi: "シン", kunyomi: "こころ", lesson: "Bài 27–28",
    meaningDetail: "Chữ tượng hình vẽ trái tim con người. Có mặt trong hầu hết chữ chỉ cảm xúc: 心配, 安心, 熱心.",
    commonWords: [
      { jp: "心配", reading: "しんぱい", meaning: "lo lắng" },
      { jp: "安心", reading: "あんしん", meaning: "yên tâm" },
      { jp: "熱心", reading: "ねっしん", meaning: "nhiệt tình, chăm chỉ" },
      { jp: "心", reading: "こころ", meaning: "trái tim, tấm lòng" }
    ],
    example: "テストの結果が心配です。", exampleMeaning: "Tôi lo lắng về kết quả bài kiểm tra.",
    confusing: "必 (かならず - TẤT: nhất định — có thêm nét phẩy xiên qua giữa chữ 心)."
  },
  {
    id: "k_16", kanji: "配", hanViet: "PHỐI", meaning: "Phân phát, lo liệu", onyomi: "ハイ", kunyomi: "くば(る)", lesson: "Bài 27",
    meaningDetail: "Bộ Dậu (酉 - bình rượu) + 己 (mình). Chủ nhà chia rượu cho từng khách ngồi quanh bàn → Phân phát, chu đáo.",
    commonWords: [
      { jp: "心配", reading: "しんぱい", meaning: "lo lắng" },
      { jp: "配る", reading: "くばる", meaning: "phát (tài liệu, báo)" },
      { jp: "配達", reading: "はいたつ", meaning: "giao hàng tận nơi" },
      { jp: "宅配便", reading: "たくはいびん", meaning: "dịch vụ chuyển phát nhanh" }
    ],
    example: "資料をみんなに配りました。", exampleMeaning: "Tôi đã phát tài liệu cho mọi người.",
    confusing: "酒 (さけ - rượu, có bộ Thủy 氵 bên trái)."
  },
  {
    id: "k_17", kanji: "安", hanViet: "AN", meaning: "Yên ổn, an toàn, rẻ", onyomi: "アン", kunyomi: "やす(い)", lesson: "Bài 27 / 33",
    meaningDetail: "Bộ Miên (宀 - mái nhà) + 女 (người phụ nữ). Gia đình êm ấm dưới mái nhà → Bình an, yên tâm, dễ chịu.",
    commonWords: [
      { jp: "安い", reading: "やすい", meaning: "rẻ tiền" },
      { jp: "安心", reading: "あんしん", meaning: "yên tâm" },
      { jp: "安全", reading: "あんぜん", meaning: "an toàn" },
      { jp: "不安", reading: "ふあん", meaning: "bất an, lo âu" }
    ],
    example: "安全に気をつけて帰ってください。", exampleMeaning: "Hãy chú ý an toàn trên đường về nhé.",
    confusing: "案 (あん - ÁN: kế hoạch/hướng dẫn 案内 — có thêm 木 bên dưới)."
  },
  {
    id: "k_18", kanji: "習", hanViet: "TẬP", meaning: "Học tập, luyện tập, thói quen", onyomi: "シュウ", kunyomi: "なら(う)", lesson: "Bài 28 / 30",
    meaningDetail: "Bộ Vũ (羽 - đôi cánh) + 白 (chim non). Chim non vỗ cánh tập bay mỗi ngày → Học theo và rèn luyện thành thói quen.",
    commonWords: [
      { jp: "習う", reading: "ならう", meaning: "học (từ thầy/cô)" },
      { jp: "習慣", reading: "しゅうかん", meaning: "thói quen" },
      { jp: "練習", reading: "れんしゅう", meaning: "luyện tập" },
      { jp: "予習・復習", reading: "よしゅう・ふくしゅう", meaning: "chuẩn bị bài / ôn bài" }
    ],
    example: "毎日漢字を復習しています。", exampleMeaning: "Mỗi ngày tôi đều ôn lại chữ Hán.",
    confusing: "羽 (はね - lông vũ) đứng độc lập."
  },
  {
    id: "k_19", kanji: "壊", hanViet: "HOẠI", meaning: "Phá hủy, hư hỏng", onyomi: "カイ", kunyomi: "こわ(れる)、こわ(す)", lesson: "Bài 29",
    meaningDetail: "Bộ Thổ (土 - đất). Bức tường đất bị sụp đổ tan tành → Máy móc, đồ đạc bị hỏng hóc (壊れる).",
    commonWords: [
      { jp: "壊れる", reading: "こわれる", meaning: "bị hỏng (tự động từ)" },
      { jp: "壊す", reading: "こわす", meaning: "làm hỏng (tha động từ)" },
      { jp: "破壊", reading: "はかい", meaning: "phá hủy" },
      { jp: "故障", reading: "こしょう", meaning: "sự cố/hỏng máy" }
    ],
    example: "パソコンが壊れてしまいました。", exampleMeaning: "Máy tính bị hỏng mất rồi.",
    confusing: "Nhớ nghĩa gắn với máy móc/ghế (khác 割れる vỡ kính, 破れる rách giấy)."
  },
  {
    id: "k_20", kanji: "割", hanViet: "CÁT", meaning: "Chia cắt, làm vỡ, phần trăm", onyomi: "カツ", kunyomi: "わ(れる)、わ(る)、わり", lesson: "Bài 29",
    meaningDetail: "Bên phải là bộ Đao (刂 - con dao). Dùng dao tách đôi vật giòn cứng → Vỡ bể, chia phần (一割 = 10%).",
    commonWords: [
      { jp: "割れる", reading: "われる", meaning: "bị vỡ (cốc, kính)" },
      { jp: "割る", reading: "わる", meaning: "đập vỡ, chia (toán)" },
      { jp: "割引", reading: "わりびき", meaning: "giảm giá (bảng siêu thị!)" },
      { jp: "役割", reading: "やくわり", meaning: "vai trò" }
    ],
    example: "ガラスのコップが割れました。", exampleMeaning: "Chiếc cốc thủy tinh bị vỡ.",
    confusing: "折 (おれる - gãy cây/xương), 破 (やぶれる - rách giấy)."
  },
  {
    id: "k_21", kanji: "破", hanViet: "PHÁ", meaning: "Xé rách, phá vỡ", onyomi: "ハ", kunyomi: "やぶ(れる)、やぶ(る)", lesson: "Bài 29",
    meaningDetail: "Bộ Thạch (石 - đá) + 皮 (da/vỏ). Tảng đá làm rách tấm da → Giấy, áo, túi bị rách hoặc phá vỡ lời hứa.",
    commonWords: [
      { jp: "破れる", reading: "やぶれる", meaning: "bị rách (tự động từ)" },
      { jp: "破る", reading: "やぶる", meaning: "xé rách, phá luật" },
      { jp: "破産", reading: "はさん", meaning: "phá sản" },
      { jp: "突破", reading: "とっぱ", meaning: "đột phá, vượt qua" }
    ],
    example: "袋が破れてしまいました。", exampleMeaning: "Cái túi bị rách mất rồi.",
    confusing: "被 (こうむる - bộ Y 衤 bên trái), 波 (なみ - sóng nước, bộ Thủy 氵)."
  },
  {
    id: "k_22", kanji: "落", hanViet: "LẠC", meaning: "Rơi, rụng, đánh rơi, thi trượt", onyomi: "ラク", kunyomi: "お(ちる)、お(とす)", lesson: "Bài 29",
    meaningDetail: "Bộ Thảo (艹 - cỏ cây) + 洛 (dòng nước). Lá cây theo nước rơi xuống → Rơi rụng, làm rơi đồ, trượt kỳ thi.",
    commonWords: [
      { jp: "落ちる", reading: "おちる", meaning: "rơi xuống / trượt thi" },
      { jp: "落とす", reading: "おとす", meaning: "đánh rơi" },
      { jp: "落ち着く", reading: "おちつく", meaning: "bình tĩnh lại" },
      { jp: "忘れ物・落とし物", reading: "おとしもの", meaning: "đồ đánh rơi" }
    ],
    example: "財布を落としてしまいました。", exampleMeaning: "Tôi đã lỡ đánh rơi ví.",
    confusing: "絡 (れんらく - bộ Mịch 糸 bên trái, nghĩa liên lạc)."
  },
  {
    id: "k_23", kanji: "予", hanViet: "DỰ", meaning: "Trước, dự định trước", onyomi: "ヨ", kunyomi: "あらかじ(め)", lesson: "Bài 30",
    meaningDetail: "Mang ý nghĩa 'làm trước, lên kế hoạch trước' → ghép thành 予約 (đặt trước), 予定 (lịch trình), 予習 (xem trước bài).",
    commonWords: [
      { jp: "予約", reading: "よやく", meaning: "đặt chỗ trước" },
      { jp: "予定", reading: "よてい", meaning: "lịch trình, kế hoạch" },
      { jp: "予習", reading: "よしゅう", meaning: "chuẩn bị bài trước" },
      { jp: "天気予報", reading: "てんきよほう", meaning: "dự báo thời tiết" }
    ],
    example: "レストランを予約しておきます。", exampleMeaning: "Tôi đặt bàn nhà hàng sẵn trước.",
    confusing: "序 (じょ - THỨ: mở đầu, có bộ Nghiễm 广 bên ngoài)."
  },
  {
    id: "k_24", kanji: "約", hanViet: "ƯỚC", meaning: "Hẹn ước, ước chừng", onyomi: "ヤク", kunyomi: "—", lesson: "Bài 30",
    meaningDetail: "Bộ Mịch (糸 - sợi dây buộc) + 勺 (cái gáo). Buộc chặt lời cam kết với nhau → Cuộc hẹn (約束), đặt trước (予約).",
    commonWords: [
      { jp: "約束", reading: "やくそく", meaning: "lời hứa, cuộc hẹn" },
      { jp: "予約", reading: "よやく", meaning: "đặt trước" },
      { jp: "約", reading: "やく", meaning: "khoảng chừng (約10分)" },
      { jp: "節約", reading: "せつやく", meaning: "tiết kiệm" }
    ],
    example: "友達と約束があります。", exampleMeaning: "Tôi có hẹn với bạn.",
    confusing: "的 (てき - ĐÍCH: mục tiêu/hậu tố tính từ)."
  },
  {
    id: "k_25", kanji: "片", hanViet: "PHIẾN", meaning: "Một nửa, mảnh, dọn dẹp", onyomi: "ヘン", kunyomi: "かた", lesson: "Bài 30",
    meaningDetail: "Chữ tượng hình nửa thân cây bổ đôi. Dùng trong 片づける (gom dọn từng mảnh gọn lại) và 片道 (vé một chiều).",
    commonWords: [
      { jp: "片づける", reading: "かたづける", meaning: "dọn dẹp gọn gàng" },
      { jp: "片道", reading: "かたみち", meaning: "một chiều (vé tàu)" },
      { jp: "片手", reading: "かたて", meaning: "một tay" },
      { jp: "片方", reading: "かたほう", meaning: "một bên/chiếc" }
    ],
    example: "部屋をきれいに片づけました。", exampleMeaning: "Tôi đã dọn dẹp phòng gọn gàng.",
    confusing: "Dễ nhầm thứ tự nét với chữ 斤 (cân)."
  },
  {
    id: "k_26", kanji: "続", hanViet: "TỤC", meaning: "Tiếp tục, nối tiếp", onyomi: "ゾク", kunyomi: "つづ(く)、つづ(ける)", lesson: "Bài 31",
    meaningDetail: "Bộ Mịch (糸 - sợi chỉ) + 売 (bán). Nối dài những sợi chỉ không đứt quãng → Tiếp tục kiên trì.",
    commonWords: [
      { jp: "続ける", reading: "つづける", meaning: "tiếp tục (tha động từ)" },
      { jp: "続く", reading: "つづく", meaning: "kéo dài, nối tiếp (tự động từ)" },
      { jp: "連続", reading: "れんぞく", meaning: "liên tục" },
      { jp: "手続き", reading: "てつづき", meaning: "thủ tục hành chính" }
    ],
    example: "日本語の勉強を続けます。", exampleMeaning: "Tôi sẽ tiếp tục học tiếng Nhật.",
    confusing: "読 (よむ - ĐỘC: đọc — bộ Ngôn 言 bên trái thay vì bộ Mịch 糸!)."
  },
  {
    id: "k_27", kanji: "格", hanViet: "CÁCH", meaning: "Tiêu chuẩn, phẩm cách, thi đỗ", onyomi: "カク", kunyomi: "—", lesson: "Bài 31",
    meaningDetail: "Bộ Mộc (木 - khung gỗ) + 各 (từng cái). Khuôn khổ tiêu chuẩn để đánh giá → Đạt chuẩn là 合格 (thi đỗ).",
    commonWords: [
      { jp: "合格", reading: "ごうかく", meaning: "thi đỗ" },
      { jp: "性格", reading: "せいかく", meaning: "tính cách" },
      { jp: "資格", reading: "しかく", meaning: "bằng cấp, chứng chỉ" },
      { jp: "価格", reading: "かかく", meaning: "giá cả (văn viết)" }
    ],
    example: "N4に合格するつもりです。", exampleMeaning: "Tôi quyết tâm thi đậu N4.",
    confusing: "校 (こう - trường học — bên phải là 交)."
  },
  {
    id: "k_28", kanji: "無", hanViet: "VÔ", meaning: "Không có, miễn, vô", onyomi: "ム、ブ", kunyomi: "な(い)", lesson: "Bài 32",
    meaningDetail: "Phủ định hoàn toàn sự tồn tại → 無料 (miễn phí), 無理 (vô lý/quá sức), 無事 (bình an vô sự).",
    commonWords: [
      { jp: "無理", reading: "むり", meaning: "quá sức, vô lý" },
      { jp: "無料", reading: "むりょう", meaning: "miễn phí" },
      { jp: "無事", reading: "ぶじ", meaning: "bình an vô sự" },
      { jp: "無い", reading: "ない", meaning: "không có" }
    ],
    example: "あまり無理をしないでください。", exampleMeaning: "Đừng cố quá sức nhé.",
    confusing: "Lưu ý 無 có 4 dấu chấm hỏa (灬) bên dưới, đừng viết nhầm thành 舞 (múa)."
  },
  {
    id: "k_29", kanji: "理", hanViet: "LÝ", meaning: "Lý lẽ, sắp xếp, xử lý", onyomi: "リ", kunyomi: "—", lesson: "Bài 32",
    meaningDetail: "Bộ Ngọc (王) + 里 (làng). Mài ngọc theo đúng thớ vân của đá → Hợp lý, hiểu thấu, nấu nướng (料理).",
    commonWords: [
      { jp: "理由", reading: "りゆう", meaning: "lý do" },
      { jp: "料理", reading: "りょうり", meaning: "món ăn, nấu ăn" },
      { jp: "無理", reading: "むり", meaning: "quá sức, bất khả thi" },
      { jp: "修理", reading: "しゅうり", meaning: "sửa chữa" }
    ],
    example: "遅れた理由を説明してください。", exampleMeaning: "Hãy giải thích lý do đến muộn.",
    confusing: "里 (さと - làng), 重 (おもい - nặng)."
  },
  {
    id: "k_30", kanji: "熱", hanViet: "NHIỆT", meaning: "Nóng, sốt, nhiệt tình", onyomi: "ネツ", kunyomi: "あつ(い)", lesson: "Bài 32",
    meaningDetail: "Phần dưới là 4 chấm hỏa (灬 - ngọn lửa). Ngọn lửa tỏa hơi nóng hừng hực → Cơn sốt (熱), lòng nhiệt huyết (熱心).",
    commonWords: [
      { jp: "熱", reading: "ねつ", meaning: "cơn sốt, nhiệt" },
      { jp: "熱心", reading: "ねっしん", meaning: "nhiệt tình, say mê" },
      { jp: "熱い", reading: "あつい", meaning: "nóng (nước, vật sờ vào)" },
      { jp: "情熱", reading: "じょうねつ", meaning: "niềm đam mê" }
    ],
    example: "頭が痛くて、熱もあります。", exampleMeaning: "Tôi đau đầu và bị sốt nữa.",
    confusing: "暑 (あつい - nóng thời tiết), 熟 (chín/thuần thục)."
  },
  {
    id: "k_31", kanji: "病", hanViet: "BỆNH", meaning: "Ốm, bệnh tật", onyomi: "ビョウ", kunyomi: "や(む)、やまい", lesson: "Bài 32",
    meaningDetail: "Bộ Nạch (疒 - giường bệnh) + 丙. Người nằm nghỉ trên giường bệnh → Bệnh tật, bệnh viện.",
    commonWords: [
      { jp: "病院", reading: "びょういん", meaning: "bệnh viện" },
      { jp: "病気", reading: "びょうき", meaning: "căn bệnh, ốm đau" },
      { jp: "病人", reading: "びょうにん", meaning: "người bệnh" },
      { jp: "病室", reading: "びょうしつ", meaning: "phòng bệnh" }
    ],
    example: "明日、病院へ行きます。", exampleMeaning: "Ngày mai tôi đi bệnh viện.",
    confusing: "痛 (いたい - ĐAU: đau nhức — cùng bộ Nạch 疒)."
  },
  {
    id: "k_32", kanji: "院", hanViet: "VIỆN", meaning: "Viện, trường học, nơi công cộng", onyomi: "イン", kunyomi: "—", lesson: "Bài 32",
    meaningDetail: "Bộ Phụ (阝 - bức tường thành) + 完 (trọn vẹn). Tòa nhà khang trang có tường bao quanh → Bệnh viện, viện nghiên cứu.",
    commonWords: [
      { jp: "病院", reading: "びょういん", meaning: "bệnh viện" },
      { jp: "美容院", reading: "びよういん", meaning: "tiệm làm tóc, thẩm mỹ" },
      { jp: "大学院", reading: "だいがくいん", meaning: "cao học (sau đại học)" },
      { jp: "入院・退院", reading: "にゅういん・たいいん", meaning: "nhập viện / xuất viện" }
    ],
    example: "兄は大学院で勉強しています。", exampleMeaning: "Anh trai tôi đang học cao học.",
    confusing: "Nhớ phân biệt phát âm: 病院 (びょういん) vs 美容院 (びよういん)!"
  },
  {
    id: "k_33", kanji: "治", hanViet: "TRỊ", meaning: "Chữa trị, khỏi bệnh, cai trị", onyomi: "ジ、チ", kunyomi: "なお(る)、なお(す)", lesson: "Bài 32",
    meaningDetail: "Bộ Thủy (氵 - dòng nước) + 台. Điều tiết dòng nước êm ả → Chữa lành cơ thể (治る), khác 直 (sửa máy móc).",
    commonWords: [
      { jp: "治る", reading: "なおる", meaning: "khỏi bệnh, lành vết thương" },
      { jp: "治す", reading: "なおす", meaning: "chữa bệnh" },
      { jp: "政治", reading: "せいじ", meaning: "chính trị" },
      { jp: "治療", reading: "ちりょう", meaning: "sự điều trị" }
    ],
    example: "薬を飲んでかぜが治りました。", exampleMeaning: "Uống thuốc xong cơn cảm đã khỏi.",
    confusing: "直 (なおる/なおす - sửa đồ hỏng, làm thẳng lại)."
  },
  {
    id: "k_34", kanji: "運", hanViet: "VẬN", meaning: "Vận động, vận chuyển, may mắn", onyomi: "ウン", kunyomi: "はこ(ぶ)", lesson: "Bài 32",
    meaningDetail: "Bộ Sước (辶 - bước đi) + 軍 (quân đội). Quân đội hành quân di chuyển liên tục → Vận động, lái xe (運転).",
    commonWords: [
      { jp: "運動", reading: "うんどう", meaning: "tập thể dục, vận động" },
      { jp: "運転", reading: "うんてん", meaning: "lái xe" },
      { jp: "運ぶ", reading: "はこぶ", meaning: "khuân vác, vận chuyển" },
      { jp: "運がいい", reading: "うんがいい", meaning: "may mắn" }
    ],
    example: "毎日三十分運動しています。", exampleMeaning: "Mỗi ngày tôi tập thể dục 30 phút.",
    confusing: "連 (れんらく - liên lạc, bên trong là 車 thay vì 軍)."
  },
  {
    id: "k_35", kanji: "動", hanViet: "ĐỘNG", meaning: "Chuyển động, di động, làm việc", onyomi: "ドウ", kunyomi: "うご(く)、うご(かす)", lesson: "Bài 32",
    meaningDetail: "Chữ 重 (nặng) + 力 (sức lực). Dùng sức lực để di chuyển vật nặng → Chuyển động, động vật.",
    commonWords: [
      { jp: "動く", reading: "うごく", meaning: "chuyển động, hoạt động" },
      { jp: "動物", reading: "どうぶつ", meaning: "động vật" },
      { jp: "自動車", reading: "じどうしゃ", meaning: "ô tô" },
      { jp: "運動", reading: "うんどう", meaning: "vận động" }
    ],
    example: "急にエレベーターが動かなくなりました。", exampleMeaning: "Thang máy đột nhiên ngừng hoạt động.",
    confusing: "働 (はたらく - lao động, có thêm bộ Nhân đứng 亻 bên trái!)."
  },
  {
    id: "k_36", kanji: "注", hanViet: "CHÚ", meaning: "Chú ý, rót vào, đặt hàng", onyomi: "チュウ", kunyomi: "そそ(ぐ)", lesson: "Bài 33",
    meaningDetail: "Bộ Thủy (氵 - nước) + 主 (chủ đạo). Tập trung dòng nước đổ vào một điểm → Chú ý (注意), gọi món (注文).",
    commonWords: [
      { jp: "注意", reading: "ちゅうい", meaning: "chú ý, cẩn thận" },
      { jp: "注文", reading: "ちゅうもん", meaning: "gọi món, đặt hàng" },
      { jp: "注ぐ", reading: "そそぐ", meaning: "rót (trà, nước)" },
      { jp: "注目", reading: "ちゅうもく", meaning: "để mắt chú ý" }
    ],
    example: "車に注意して歩いてください。", exampleMeaning: "Hãy chú ý xe cộ khi đi bộ.",
    confusing: "住 (すむ - ở, bộ Nhân 亻), 柱 (はしら - cái cột, bộ Mộc 木)."
  },
  {
    id: "k_37", kanji: "意", hanViet: "Ý", meaning: "Ý nghĩa, ý kiến, tâm ý", onyomi: "イ", kunyomi: "—", lesson: "Bài 33–34",
    meaningDetail: "Chữ 音 (âm thanh) + 心 (trái tim). Âm thanh phát ra từ tấm lòng → Ý nghĩ, ý kiến, ý nghĩa.",
    commonWords: [
      { jp: "意味", reading: "いみ", meaning: "ý nghĩa" },
      { jp: "意見", reading: "いけん", meaning: "ý kiến" },
      { jp: "注意", reading: "ちゅうい", meaning: "chú ý" },
      { jp: "用意", reading: "ようい", meaning: "chuẩn bị, sửa soạn" }
    ],
    example: "この言葉の意味がわかりません。", exampleMeaning: "Tôi không hiểu ý nghĩa từ này.",
    confusing: "音 (おと - âm thanh), 暗 (くらい - tối tăm)."
  },
  {
    id: "k_38", kanji: "守", hanViet: "THỦ", meaning: "Giữ gìn, bảo vệ, tuân thủ", onyomi: "シュ、ス", kunyomi: "まも(る)、もり", lesson: "Bài 33",
    meaningDetail: "Bộ Miên (宀 - mái nhà) + 寸 (bàn tay/phép tắc). Bàn tay giữ trật tự trong nhà → Bảo vệ, tuân thủ luật lệ.",
    commonWords: [
      { jp: "守る", reading: "まもる", meaning: "giữ lời, tuân thủ" },
      { jp: "留守", reading: "るす", meaning: "vắng nhà" },
      { jp: "お守り", reading: "おまもり", meaning: "bùa hộ mệnh Nhật Bản" },
      { jp: "見守る", reading: "みまもる", meaning: "dõi theo che chở" }
    ],
    example: "交通の規則を守りましょう。", exampleMeaning: "Hãy tuân thủ luật lệ giao thông.",
    confusing: "宇 (vũ trụ), 字 (chữ viết)."
  },
  {
    id: "k_39", kanji: "会", hanViet: "HỘI", meaning: "Gặp gỡ, hội họp, công ty", onyomi: "カイ、エ", kunyomi: "あ(う)", lesson: "N5–N4",
    meaningDetail: "Mái che quy tụ mọi người bên dưới (云). Nơi nhiều người gặp nhau làm việc → 会社, 会議, 会話.",
    commonWords: [
      { jp: "会社", reading: "かいしゃ", meaning: "công ty" },
      { jp: "会議", reading: "かいぎ", meaning: "cuộc họp" },
      { jp: "会話", reading: "かいわ", meaning: "hội thoại" },
      { jp: "会う", reading: "あう", meaning: "gặp gỡ (đi với に)" }
    ],
    example: "午後二時から会議があります。", exampleMeaning: "2 giờ chiều có cuộc họp.",
    confusing: "合 (あう - phù hợp, kịp giờ)."
  },
  {
    id: "k_40", kanji: "議", hanViet: "NGHỊ", meaning: "Bàn bạc, thảo luận, nghị luận", onyomi: "ギ", kunyomi: "—", lesson: "Bài 33",
    meaningDetail: "Bộ Ngôn (言 - lời nói) + 義 (nghĩa/chính nghĩa). Mọi người cùng trao đổi lời lẽ để đi tới thống nhất → 会議.",
    commonWords: [
      { jp: "会議", reading: "かいぎ", meaning: "cuộc họp" },
      { jp: "会議室", reading: "かいぎしつ", meaning: "phòng họp" },
      { jp: "不思議", reading: "ふしぎ", meaning: "kỳ lạ, bí ẩn" },
      { jp: "議論", reading: "ぎろん", meaning: "cuộc tranh luận" }
    ],
    example: "不思議ですね！３０４号室はないんです。", exampleMeaning: "Kỳ lạ thật đấy! Phòng 304 không hề tồn tại.",
    confusing: "Chữ 義 xuất hiện trong 義務 (nghĩa vụ), 講義 (bài giảng)."
  }
];

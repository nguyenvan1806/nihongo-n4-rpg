// Bản đồ lộ trình Minna no Nihongo Bài 26–50 + Ôn N5 và các Chuyên đề Ngữ pháp thực chiến
// Mỗi chuyên đề gồm đủ: Công thức, Ý nghĩa, Cách chia, Trường hợp sử dụng, Phân biệt tương tự, 3 ví dụ, 5 câu luyện tập!

export const ROADMAP_STAGES = [
  {
    stage: "Trạm 0",
    title: "Ôn tập cốt lõi N5 (Bệ phóng bắt buộc)",
    lessons: "N5 Core",
    focus: "Chia động từ (て/ない/た/辞書形/普通形), Trợ từ に vs で, Tính từ い/な quá khứ phủ định, Cho-nhận (あげる/もらう/くれる).",
    status: "unlocked"
  },
  {
    stage: "Chặng 1",
    title: "Khôi phục ký ức sau 1 tháng nghỉ",
    lessons: "Bài 26 – 30",
    focus: "～んです, Thể Khả năng (可能形), 見えます/聞こえます, ～ながら, ～し, Tự động từ＋ています vs Tha động từ＋てあります, ～てしまいます, ～ておきます.",
    status: "unlocked"
  },
  {
    stage: "Chặng 2",
    title: "Ý chí, Lời khuyên & Câu điều kiện",
    lessons: "Bài 31 – 35",
    focus: "Thể Ý chí (よう), ～つもり/予定, ～たほうがいい, ～でしょう/かもしれません, Mệnh lệnh & Cấm chỉ, ～とおりに/～あとで, Thể Điều kiện (～ば / ～なら).",
    status: "unlocked"
  },
  {
    stage: "Chặng 3",
    title: "Mục đích, Bị động & Danh từ hóa",
    lessons: "Bài 36 – 40",
    focus: "～ように/～ようになります, Thể Bị động (受身形), Danh từ hóa với の, Nguyên nhân cảm xúc (～て/～ので), Câu hỏi lồng (～か/～かどうか), ～てみます.",
    status: "locked_preview"
  },
  {
    stage: "Chặng 4",
    title: "Cho nhận nâng cao, Phỏng đoán & Mức độ",
    lessons: "Bài 41 – 45",
    focus: "いただきます/くださいます/やります, ～ために (so sánh ように), ～そうです (nhìn có vẻ), ～すぎます/～やすい/～にくい, ～場合は, ～のに (trái kỳ vọng).",
    status: "locked_preview"
  },
  {
    stage: "Chặng 5",
    title: "Đỉnh cao N4: Thời điểm, Sai khiến & Kính ngữ",
    lessons: "Bài 46 – 50",
    focus: "～ところ/～ばかり, ～はずです, ～そうです (nghe nói) / ～ようです, Thể Sai khiến (使役形), Tôn kính ngữ (尊敬語) & Khiêm nhường ngữ (謙譲語).",
    status: "locked_preview"
  }
];

export const GRAMMAR_MODULES = [
  {
    id: "g_26",
    lesson: "Bài 26",
    title: "～んです / ～のです & Nhờ vả lịch sự (Vていただけませんか)",
    tag: "Trọng tâm thi",
    formula: "Thể thông thường (普通形) + んです (Văn viết: ～のです)\n※ Lưu ý đặc biệt: Danh từ & Tính từ な đổi 「だ」 → 「な」 + んです！",
    meaning: "“Chuyện là... / Là vì... đấy ạ.” Dùng để giải thích lý do, hỏi xác nhận khi thấy dấu hiệu trước mắt, hoặc mở lời dẫn dắt trước khi nhờ vả/xin lời khuyên.",
    conjugation: [
      "Động từ: 行く → 行くんです | 行った → 行ったんです | 行かない → 行かないんです",
      "Tính từ い: 忙しい → 忙しいんです | 忙しかった → 忙しかったんです (GIỮ NGUYÊN い, tuyệt đối không thêm な/だ!)",
      "Tính từ な: 暇(だ) → 暇なんです | 丁寧(だ) → 丁寧なんです",
      "Danh từ: 休み(だ) → 休みなんです | 雨(だ) → 雨なんです"
    ],
    usageCases: [
      "1. Thấy biểu hiện/dấu hiệu lạ trước mắt và hỏi nguyên nhân (Thấy bạn ướt áo → 雨が降っているんですか).",
      "2. Giải thích lý do ngầm cho tình huống hiện tại (どうして遅れたんですか → バスが来なかったんです).",
      "3. Mở lời mềm mại trước khi nhờ vả (～んですが、Vていただけませんか) hoặc xin lời khuyên (～んですが、どうしたらいいですか)."
    ],
    comparison: "Phân biệt 「～んです」 vs 「～から」:\n• ～から chỉ nêu trực tiếp nhân quả ('Vì A nên B'), đôi khi nghe như biện minh thẳng thừng.\n• ～んです tinh tế hơn: người nghe đã thấy kết quả (bạn đến trễ), bạn chỉ nhẹ nhàng trình bày hoàn cảnh phía sau.",
    examples: [
      {
        jp: "気分が悪いんですか。— ええ、ちょっと頭が痛いんです。",
        vi: "Bạn thấy khó chịu trong người hả? — Ừ, chuyện là mình hơi đau đầu một chút."
      },
      {
        jp: "日本語でメールを書いたんですが、ちょっと見ていただけませんか。",
        vi: "Chuyện là em có viết email bằng tiếng Nhật, anh/chị xem qua giúp em một chút được không ạ?"
      },
      {
        jp: "市役所へ行きたいんですが、どのバスに乗ったらいいですか。",
        vi: "Tôi muốn tới tòa thị chính, tôi nên lên chuyến xe buýt nào thì được ạ?"
      }
    ],
    exercises: [
      {
        q: "きのうパーティーへ行かなかったそうですね。— ええ、ちょっと都合が（　　）んです。",
        options: ["悪いな", "悪かった", "悪いの", "悪いだ"],
        answer: 1,
        explain: "Tính từ い (悪い) chia quá khứ thông thường là 悪かった + んです. Không bao giờ thêm な hay だ sau tính từ い!"
      },
      {
        q: "あしたも（　　）んですが、アルバイトを休んでもいいですか。（Từ cần điền: 試験 - kỳ thi）",
        options: ["試験", "試験だ", "試験な", "試験の"],
        answer: 2,
        explain: "Trước んです, Danh từ (試験) ở hiện tại khẳng định bắt buộc đổi だ thành な → 試験なんです。"
      },
      {
        q: "漢字の読み方がわからないんですが、教えて（　　）か。",
        options: ["いただけません", "くれませんです", "もらいません", "あげません"],
        answer: 0,
        explain: "Vていただけませんか là mẫu câu nhờ vả lịch sự chuẩn mực nhất trong Bài 26."
      },
      {
        q: "財布を落としてしまったんですが、どう（　　）いいですか。",
        options: ["して", "したら", "すると", "しろ"],
        answer: 1,
        explain: "Mẫu xin lời khuyên: Từ để hỏi + Vたらいいですか (Tôi nên làm thế nào thì được?)."
      },
      {
        q: "Khi thấy bạn mình đang xách một chiếc vali rất to ngoài cửa, câu hỏi nào tự nhiên nhất?",
        options: ["どこへ行くんですか。", "どこへ行きますか。", "どこへ行くからですか。", "どこへ行ったんですか。"],
        answer: 0,
        explain: "Khi nhìn thấy dấu hiệu trực quan trước mắt (xách vali) và muốn hỏi lý do/chuyện gì đang xảy ra, người Nhật luôn dùng ～んですか."
      }
    ]
  },
  {
    id: "g_27",
    lesson: "Bài 27",
    title: "Thể Khả năng (可能形) & Phân biệt 見えます / 見られます",
    tag: "Trọng tâm thi",
    formula: "• Nhóm I: Đổi cột [i] trước ます sang cột [e] + ます (書きます → 書けます)\n• Nhóm II: Bỏ ます + られます (食べます → 食べられます)\n• Nhóm III: します → できます | 来(き)ます → 来(こ)られます\n※ Trợ từ を của ngoại động từ chuyển thành が！",
    meaning: "Diễn tả (1) Năng lực kỹ năng của bản thân (biết bơi, đọc được Kanji) hoặc (2) Điều kiện hoàn cảnh cho phép làm gì ở đâu (ngân hàng này đổi được tiền đô).",
    conjugation: [
      "Nhóm I: 読みます → 読めます | 話します → 話せます | 買います → 買えます | 泳ぎます → 泳げます",
      "Nhóm II: 見ます → 見られます | 起きます → 起きられます (Văn nói người Nhật hay lược ら thành 見れます nhưng ĐI THI JLPT PHẢI CHỌN 見られます!)",
      "Nhóm III: 運転します → 運転できます | 来(き)ます → 来(こ)られます (Chú ý âm đọc こ!)"
    ],
    usageCases: [
      "1. Nói về sở trường/kỹ năng: わたしは漢字が200字ぐらい読めます。",
      "2. Nói về điều kiện tại địa điểm/thời gian: このロビーでWi-Fiが使えます。",
      "3. Đi kèm 「しか＋Phủ định」 để nhấn mạnh 'chỉ có thể...': ローマ字しか書けません。"
    ],
    comparison: "BẪY ĐỀ THI SỐ 1 — 見えます/聞こえます vs 見られます/聞けます:\n• 見えます / 聞こえます: Hình ảnh/âm thanh TỰ LỌT VÀO MẮT/TAI một cách tự nhiên (Từ phòng thấy núi Phú Sĩ; nghe tiếng mưa ngoài cửa).\n• 見られます / 聞けます: Nhờ có vé, thiết bị, ứng dụng, thời gian mở cửa mà người nói CHỦ ĐỘNG xem/nghe được (Trên app này xem được phim Nhật).",
    examples: [
      {
        jp: "わたしは日本語の小説が少し読めます。",
        vi: "Tôi có thể đọc được một chút tiểu thuyết tiếng Nhật."
      },
      {
        jp: "夜になると、この丘からきれいな星が見えます。",
        vi: "Khi đêm xuống, từ ngọn đồi này có thể nhìn thấy những ngôi sao rất đẹp."
      },
      {
        jp: "新宿の映画館でその新しい映画が見られますよ。",
        vi: "Ở rạp chiếu phim Shinjuku có thể xem bộ phim mới đó đấy (có suất chiếu)."
      }
    ],
    exercises: [
      {
        q: "あしたは用事がありますから、パーティーに（　　）。",
        options: ["来（き）られません", "来（こ）られません", "来（き）えません", "来（こ）えません"],
        answer: 1,
        explain: "来（き）ます thuộc Nhóm III bất quy tắc: chia sang thể khả năng bắt buộc đọc là 来（こ）られます / 来（こ）られません."
      },
      {
        q: "わたしは日本語（　　）少し話せます。",
        options: ["を", "が", "に", "で"],
        answer: 1,
        explain: "Với động từ khả năng (話せます), tân ngữ chuẩn mực đi với trợ từ が."
      },
      {
        q: "隣の部屋からギターの音が（　　）ね。",
        options: ["聞けます", "聞こえます", "見えます", "聞きられます"],
        answer: 1,
        explain: "Tiếng đàn từ phòng bên cạnh tự vọng sang tai mình nên dùng 聞こえます."
      },
      {
        q: "このアプリを使えば、日本のラジオがいつでも（　　）。",
        options: ["聞こえます", "聞けます", "聞かれます", "聞くできます"],
        answer: 1,
        explain: "Nhờ công cụ/ứng dụng (このアプリを使えば) để chủ động mở nghe radio → dùng thể khả năng 聞けます."
      },
      {
        q: "時間がありませんでしたから、パン（　　）食べられませんでした。",
        options: ["だけ", "しか", "ばかり", "でも"],
        answer: 1,
        explain: "Đuôi câu ở dạng phủ định (食べられませんでした) nên bắt buộc đi với しか ('chỉ ăn được mỗi bánh mì'). だけ thường đi với khẳng định."
      }
    ]
  },
  {
    id: "g_28",
    lesson: "Bài 28",
    title: "V1ながらV2 (Vừa... vừa...) & Liệt kê lý do ～し、～し",
    tag: "Trọng tâm thi",
    formula: "1. V1 (bỏ ます) + ながら、V2\n2. Thể thông thường (普通形) + し、普通形 + し、～",
    meaning: "• ながら: Cùng một chủ ngữ thực hiện song song 2 hành động, trong đó V2 LÀ HÀNH ĐỘNG CHÍNH.\n• ～し、～し: Liệt kê từ 2 đặc điểm hoặc lý do trở lên ('Vừa A, lại vừa B, hơn nữa...').",
    conjugation: [
      "音楽を聞きます → 音楽を聞きながら (Bỏ ます rồi cộng trực tiếp ながら!)",
      "アルバイトをします → アルバイトをしながら",
      "～し: 値段も安いし、味もいいし、よくこの店へ来ます。(Danh từ/Tính từ な giữ nguyên だ trước し: 静かだし、便利だし)"
    ],
    usageCases: [
      "1. Hai động tác tức thời cùng lúc: お茶を飲みながら話しましょう。",
      "2. Hai hoạt động kéo dài song song trong một giai đoạn sống: 働きながら大学で勉強しています。",
      "3. Nêu nhiều lý do thuyết phục nhẹ nhàng bằng ～し、～し (đôi khi chỉ nêu 1 vế ～し... rồi để lửng!)."
    ],
    comparison: "BẪY ĐỀ THI 「V1ながらV2」:\n• Hành động quan trọng hơn PHẢI ĐẶT Ở V2 (cuối câu)!\n• Ví dụ: 'Vừa đi làm thêm vừa học đại học' (mục tiêu chính của du học sinh là học đại học) → アルバイトをしながら、大学で勉強しています (ĐÚNG). Nếu viết ngược lại thì việc làm thêm thành nghề chính!\n• Ngoài ra không dùng ながら khi 2 chủ ngữ khác nhau (Mẹ nấu ăn trong khi bố đọc báo → dùng ～間).",
    examples: [
      {
        jp: "スマホを見ながら歩くと危ないですよ。",
        vi: "Vừa nhìn điện thoại vừa đi bộ là nguy hiểm lắm đấy."
      },
      {
        jp: "コンビニでアルバイトをしながら、日本語学校に通っています。",
        vi: "Tôi vừa làm thêm ở cửa hàng tiện lợi vừa theo học trường tiếng Nhật."
      },
      {
        jp: "春香さんは優しいし、話し方も丁寧だし、みんなに人気があります。",
        vi: "Haruka vừa dịu dàng, cách nói chuyện lại lịch sự nên được mọi người quý mến."
      }
    ],
    exercises: [
      {
        q: "ガムを（　　）、先生の話を聞いてはいけません。",
        options: ["かみながら", "かんでながら", "かむながら", "かみますながら"],
        answer: 0,
        explain: "Trước ながら là V bỏ ます: かみます → かみながら (vừa nhai kẹo cao su vừa...)."
      },
      {
        q: "Muốn nói: 'Tôi vừa nghe nhạc vừa dọn phòng' (Dọn phòng là việc chính đang làm):",
        options: [
          "部屋を掃除しながら、音楽を聞いています。",
          "音楽を聞きながら、部屋を掃除しています。",
          "音楽を聞いてながら、部屋を掃除しています。",
          "部屋を掃除して、音楽を聞きながらいます。"
        ],
        answer: 1,
        explain: "Việc chính là dọn phòng (部屋を掃除しています) phải đặt ở vế sau V2; việc phụ đi kèm là nghe nhạc đặt trước ながら."
      },
      {
        q: "このアパートは駅から（　　）し、家賃も高いから、借りません。",
        options: ["遠いだ", "遠い", "遠くて", "遠いな"],
        answer: 1,
        explain: "Tính từ い đi trực tiếp với し ở thể thông thường (遠いし), không bao giờ thêm だ!"
      },
      {
        q: "きょうは天気も（　　）し、散歩に行きませんか。",
        options: ["いいだ", "いい", "よく", "いいな"],
        answer: 1,
        explain: "いい là tính từ い nên giữ nguyên いい + し."
      },
      {
        q: "あの店は料理もおいしいし、店員も（　　）し、大好きです。（Từ: 親切 - thân thiện, tính từ な）",
        options: ["親切", "親切な", "親切だ", "親切で"],
        answer: 2,
        explain: "Với tính từ な và danh từ ở thể thông thường hiện tại khẳng định, phải có だ trước し → 親切だし."
      }
    ]
  },
  {
    id: "g_29_30",
    lesson: "Bài 29 & 30",
    title: "Cặp đôi Tử thần: 自動詞＋ています vs 他動詞＋てあります & ～てしまいます / ～ておきます",
    tag: "Trọng tâm thi",
    formula: "1. [Vật] が + Tự động từ (自動詞)て + います (Trạng thái hiện tại)\n2. [Vật] が + Tha động từ (他動詞)て + あります (Kết quả có chủ đích của ai đó)\n3. Vて + しまいます (Hoàn tất / Lỡ làm gì đáng tiếc)\n4. Vて + おきます (Chuẩn bị sẵn trước / Cứ để nguyên)",
    meaning: "Phân biệt góc nhìn khách quan (vật đang ở trạng thái mở/vỡ/tắt) với góc nhìn có bàn tay con người sắp đặt sẵn vì mục đích nào đó.",
    conjugation: [
      "Cặp mở: ドアが開(あ)いています (Cửa đang mở) vs ドアが開(あ)けてあります (Ai đó đã mở sẵn cửa cho thoáng)",
      "Cặp viết/treo: カレンダーに予定が書いてあります (Lịch trình đã được ghi sẵn lên lịch - Write là tha động từ nên PHẢI đi với てあります!)",
      "Khẩu ngữ ～てしまいます → ～ちゃいます (しちゃった), ～でしまいます → ～じゃいます (飲んじゃった) — cực hay ra trong phần Nghe hiểu!"
    ],
    usageCases: [
      "1. Mô tả sự cố/hư hỏng (Bài 29): エアコンが壊れています / 袋が破れています。",
      "2. Than thở lỡ làm sai (Bài 29): パスポートをなくしてしまいました！",
      "3. Mô tả sự bài trí/chuẩn bị sẵn (Bài 30): テーブルの上にお皿が並べてあります。",
      "4. Làm sẵn trước một mốc sự kiện (Bài 30): 旅行の前に切符を買っておきます。"
    ],
    comparison: "MẸO GIẢI ĐỀ TRONG 3 GIÂY (ています vs てあります):\n• Nhìn động từ trong đáp án!\n  - Nếu là TỰ ĐỘNG TỪ (開く, 閉まる, つく, 消える, 壊れる, 割れる, 汚れる) → Bắt buộc đi với 「ています」 (Không bao giờ có ~~開いてあります~~!).\n  - Nếu là THA ĐỘNG TỪ (書く, 置く, 貼る, 並べる, 用意する) mà chủ ngữ là ĐỒ VẬT đi với が → Bắt buộc đi với 「てあります」 (Vì tờ giấy không thể tự cầm bút viết `書いています` được!).",
    examples: [
      {
        jp: "あ、かばんが開いていますよ。",
        vi: "Ơ kìa, cặp của bạn đang bị mở (tuột khóa) kìa."
      },
      {
        jp: "鍵には小さく『３０４』と書いてありました。",
        vi: "Trên chiếc chìa khóa có khắc/ghi sẵn chữ nhỏ '304'."
      },
      {
        jp: "会議が始まる前に、資料をコピーしておいてください。",
        vi: "Trước khi cuộc họp bắt đầu, hãy photo sẵn tài liệu trước nhé."
      }
    ],
    exercises: [
      {
        q: "壁（かべ）に日本の地図が貼（は）って（　　）。（貼ります: dán - Tha động từ）",
        options: ["います", "あります", "しまいます", "おきます"],
        answer: 1,
        explain: "地図が (tấm bản đồ) + Tha động từ 貼って → Phải dùng あります (Tấm bản đồ được ai đó dán sẵn trên tường)."
      },
      {
        q: "あ、電気が（　　）いますね。だれもいないようです。",
        options: ["消して", "消えて", "消えてあって", "消し"],
        answer: 1,
        explain: "Đằng sau là います và chủ ngữ 電気が → Phải chọn Tự động từ 消えて (đèn đang tắt)."
      },
      {
        q: "宿題を家に（　　）しまいました。先生に怒られます！",
        options: ["忘れて", "忘れる", "忘れ", "忘れた"],
        answer: 0,
        explain: "Lỡ bỏ quên bài tập ở nhà (hối tiếc) → Vてしまいました (忘れてしまいました)."
      },
      {
        q: "友達が来る前に、部屋を掃除して（　　）。",
        options: ["あります", "おきます", "しまいます", "います"],
        answer: 1,
        explain: "Hành động dọn phòng làm sẵn để chuẩn bị trước khi bạn tới → Vておきます."
      },
      {
        q: "Trong bài nghe, bạn Nhật kêu lên: 「あ、スマホの電池が切れちゃった！」. Cụm 「切れちゃった」 viết đầy đủ là gì?",
        options: ["切れておいた", "切れてあった", "切れてしまった", "切れながらいた"],
        answer: 2,
        explain: "～てしまった trong hội thoại thân mật biến âm thành ～ちゃった (切れてしまった → 切れちゃった: hết sạch pin mất tiêu rồi!)."
      }
    ]
  },
  {
    id: "g_31_32",
    lesson: "Bài 31 & 32",
    title: "Mở khóa Chặng 2: Thể Ý chí (意向形 - よう) & Lời khuyên (～たほうがいい)",
    tag: "Trọng tâm thi",
    formula: "• Thể Ý chí (Vよう):\n  - Nhóm I: Cột [i] → Cột [o] + う (行きます → 行こう | 話します → 話そう)\n  - Nhóm II: Bỏ ます + よう (食べます → 食べよう)\n  - Nhóm III: します → しよう | 来(き)ます → 来(こ)よう\n• Lời khuyên: Vた / Vない + ほうがいいです",
    meaning: "• Vようと思っています: Tôi đang định sẽ làm V.\n• Vたほうがいいです: Bạn nên làm V thì hơn (Khẳng định dùng Vた, Phủ định dùng Vない!).",
    conjugation: [
      "書きます → 書こう | 待ちます → 待とう | 休みます → 休もう",
      "見ます → 見よう | 続けます → 続けよう",
      "勉強します → 勉強しよう | 来(き)ます → 来(こ)よう"
    ],
    usageCases: [
      "1. Rủ rê thân mật (bằng ～ましょう): 少し休もう！(Nghỉ chút đi!).",
      "2. Nói về dự định cá nhân đã ấp ủ: 来年、日本で働こうと思っています。",
      "3. Khuyên nhủ người khác dựa trên tình hình thực tế: 熱があるなら、病院へ行ったほうがいいですよ。"
    ],
    comparison: "BẪY ĐỀ THI 「～ほうがいいです」:\n• Dù khuyên cho việc TƯƠNG LAI (ngày mai nên đi sớm), động từ khẳng định trong chuẩn N4 VẪN CHIA Vた (早く行ったほうがいいです), còn khuyên ĐỪNG làm thì chia Vない (無理をしないほうがいいです)!",
    examples: [
      {
        jp: "夏休みに国へ帰ろうと思っています。",
        vi: "Kỳ nghỉ hè này tôi đang tính sẽ về nước."
      },
      {
        jp: "毎日少しずつ漢字を練習したほうがいいですよ。",
        vi: "Mỗi ngày bạn nên luyện Kanji từng chút một thì tốt hơn đấy."
      },
      {
        jp: "夜は危ないですから、一人で歩かないほうがいいです。",
        vi: "Buổi tối nguy hiểm nên bạn đừng đi bộ một mình thì hơn."
      }
    ],
    exercises: [
      {
        q: "Chia thể Ý chí (意向形) đúng của cặp động từ 「読みます」 và 「来（き）ます」:",
        options: ["読もう / 来（こ）よう", "読みよう / 来（き）よう", "読もう / 来（き）おう", "読よう / 来（こ）おう"],
        answer: 0,
        explain: "読みます (Nhóm I) → 読もう; 来ます (Nhóm III) → 来（こ）よう."
      },
      {
        q: "かぜをひいた時は、お風呂に（　　）ほうがいいですよ。",
        options: ["入らない", "入らなかった", "入らないの", "入らなくて"],
        answer: 0,
        explain: "Lời khuyên phủ định ('không nên tắm bồn khi bị cảm') dùng Vない + ほうがいいです → 入らないほうがいいです."
      },
      {
        q: "あしたの電車は混みますから、早くホテルを（　　）ほうがいいですよ。",
        options: ["出る", "出た", "出て", "出よう"],
        answer: 1,
        explain: "Lời khuyên khẳng định dùng Vた + ほうがいいです (出たほうがいいです) ngay cả cho hành động ngày mai!"
      },
      {
        q: "将来、自分の店を（　　）と思っています。（開きます - ひらきます: mở tiệm）",
        options: ["開こう", "開きよう", "開いた", "開いて"],
        answer: 0,
        explain: "開きます (Nhóm I) → 開こう + と思っています (đang dự định mở cửa tiệm của riêng mình)."
      },
      {
        q: "空が暗くなりましたね。もうすぐ雨が降る（　　）。（Có lẽ ~50%）",
        options: ["つもりです", "かもしれません", "ほうがいいです", "ておきます"],
        answer: 1,
        explain: "～かもしれません (Bài 32) diễn tả suy đoán khả năng xảy ra khoảng 50% ('có lẽ sắp mưa')."
      }
    ]
  }
];

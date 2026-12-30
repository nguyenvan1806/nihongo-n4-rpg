// Dữ liệu Bài kiểm tra đầu vào 20 câu, Boss Battle, Survival Japanese (6 tình huống),
// Tìm lỗi sai (Game 4), Kho Đọc-Nghe thực tế & Đề thi mô phỏng JLPT N4 / NAT-TEST 4Q (Game 5)

export const DIAGNOSTIC_TEST_20 = [
  {
    id: 1,
    skill: "kanji",
    q: "道で小さい鍵を【拾いました】。Cách đọc đúng của từ trong ngoặc là:",
    options: ["すてました", "ひろいました", "さがしました", "おとしました"],
    answer: 1,
    vocabRef: "v_26_05",
    explain: "拾います (ひろいます - THẬP) nghĩa là 'nhặt lên'. 捨てます (すてます) là vứt; 探します (さがします) là tìm; 落とします (おとします) là đánh rơi."
  },
  {
    id: 2,
    skill: "kanji",
    q: "日本の生活にもう【慣れましたか】。Cách đọc đúng là:",
    options: ["なれましたか", "おくれましたか", "つかれましたか", "わすれましたか"],
    answer: 0,
    vocabRef: "v_36_01",
    explain: "慣れます (なれます - QUÁN) nghĩa là 'quen với' (đi với trợ từ に)."
  },
  {
    id: 3,
    skill: "kanji",
    q: "バスが【おくれた】ので、約束の時間に間に合いませんでした。Chọn Kanji đúng:",
    options: ["違った", "遠れた", "遅れた", "選ばれた"],
    answer: 2,
    explain: "遅れます (おくれます - TRÌ) là bị trễ. Dễ nhầm bộ Sước với 違う (ちがう - khác/sai), 遠い (とおい - xa), 選ぶ (えらぶ - chọn)."
  },
  {
    id: 4,
    skill: "vocab",
    q: "金曜日の夜はちょっと（　　）が悪いんですが、土曜日はどうですか。",
    options: ["気分（きぶん）", "都合（つごう）", "調子（ちょうし）", "心配（しんぱい）"],
    answer: 1,
    vocabRef: "v_26_04",
    explain: "Khi thương lượng lịch hẹn ('Thứ Sáu không tiện, thứ Bảy được không'), phải dùng 都合が悪い. 気分が悪い là buồn nôn/khó chịu trong người; 調子が悪い là máy hỏng hoặc cơ thể xuống phong độ."
  },
  {
    id: 5,
    skill: "vocab",
    q: "ガラスのコップがテーブルから落ちて、（　　）しまいました。",
    options: ["破（やぶ）れて", "割（わ）れて", "折（お）れて", "汚（よご）して"],
    answer: 1,
    vocabRef: "v_29_02",
    explain: "Cốc thủy tinh (ガラスのコップ) là vật cứng giòn nên khi rơi vỡ dùng 割れます. 破れます dùng cho giấy/túi/áo bị rách; 折れます dùng cho cây/xương/ghế bị gãy."
  },
  {
    id: 6,
    skill: "vocab",
    q: "すみません、ここで（　　）待っていてください。すぐ戻りますから。",
    options: ["そろそろ", "しばらく", "だんだん", "たぶん"],
    answer: 1,
    vocabRef: "v_28_03",
    explain: "しばらく = một lát, một khoảng thời gian ngắn. そろそろ = sắp đến lúc phải...; だんだん = dần dần; たぶん = có lẽ."
  },
  {
    id: 7,
    skill: "n5_core",
    q: "[Ôn N5] Chia thể ない đúng của động từ 「持ってきます」 (mang đến):",
    options: ["持ってきない", "持ってこない", "持っていけない", "持たないくる"],
    answer: 1,
    vocabRef: "v_n5_01",
    explain: "来（き）ます là bất quy tắc Nhóm III: chia sang thể ない đọc là 来（こ）ない → 持ってこない!"
  },
  {
    id: 8,
    skill: "n5_core",
    q: "[Ôn N5] Chọn câu chia quá khứ phủ định của tính từ い ĐÚNG ngữ pháp:",
    options: [
      "きのうはあまり暑くなかったです。",
      "きのうはあまり暑いじゃありませんでした。",
      "きのうはあまり暑かったですない。",
      "きのうはあまり暑くないでした。"
    ],
    answer: 0,
    explain: "Tính từ い chia quá khứ phủ định: bỏ い → くなかったです (暑くなかったです)."
  },
  {
    id: 9,
    skill: "n5_core",
    q: "[Ôn N5] 駅の前に新しいパン屋（　　）ありますよ。",
    options: ["を", "で", "が", "へ"],
    answer: 2,
    explain: "Động từ tồn tại あります / います luôn đi với chủ thể mang trợ từ が ([Địa điểm] に [Vật] が あります)."
  },
  {
    id: 10,
    skill: "n5_core",
    q: "[Ôn N5 Bài 24] 誕生日に、母はわたしにこの時計を（　　）。",
    options: ["あげました", "もらいました", "くれました", "かしました"],
    answer: 2,
    explain: "Khi người khác là chủ ngữ (母は) tặng quà CHO TÔI (わたしに), bắt buộc dùng くれました! Nếu dùng あげました cho 'tặng tôi' là sai ngữ pháp nghiêm trọng."
  },
  {
    id: 11,
    skill: "grammar",
    q: "[Bài 27] Chia Thể khả năng (可能形) đúng của 3 từ: 読みます / 食べます / 来（き）ます:",
    options: [
      "読めます / 食べられます / 来（こ）られます",
      "読まれます / 食べれます / 来（き）られます",
      "読めます / 食べえます / 来（こ）れます",
      "読みられます / 食べられます / 来（き）えます"
    ],
    answer: 0,
    explain: "Nhóm I đổi sang cột [e] (読めます); Nhóm II thêm られます (食べられます - không lược ら trong bài thi); Nhóm III 来ます → 来（こ）られます."
  },
  {
    id: 12,
    skill: "grammar",
    q: "[Bài 26] きょうはちょっと（　　）んですが、あしたでもいいですか。（無理：むり - Tính từ な）",
    options: ["無理だ", "無理な", "無理の", "無理"],
    answer: 1,
    explain: "Trước ～んです, Danh từ và Tính từ な ở khẳng định hiện tại đổi だ thành な → 無理なんです."
  },
  {
    id: 13,
    skill: "grammar",
    q: "[Bài 26] パスポートをなくしたんですが、どう（　　）いいですか。",
    options: ["したら", "して", "すると", "した"],
    answer: 0,
    explain: "Mẫu câu xin lời khuyên/chỉ dẫn Bài 26: [Từ để hỏi] + Vたらいいですか (どうしたらいいですか = Tôi nên làm thế nào?)."
  },
  {
    id: 14,
    skill: "grammar",
    q: "[Bài 27] となりの部屋からピアノの音が（　　）。だれか練習していますね。",
    options: ["聞けます", "聞こえます", "見えます", "見られます"],
    answer: 1,
    vocabRef: "v_27_02",
    explain: "Tiếng đàn piano tự nhiên vọng từ phòng bên cạnh vào tai người nói → dùng tự động từ giác quan 聞こえます."
  },
  {
    id: 15,
    skill: "grammar",
    q: "[Bài 27] ひらがなは書けますが、漢字は少し（　　）書けません。",
    options: ["だけ", "しか", "も", "でも"],
    answer: 1,
    explain: "Động từ ở dạng phủ định (書けません) nên đi với しか ('chỉ viết được một chút Kanji')."
  },
  {
    id: 16,
    skill: "grammar",
    q: "[Bài 28] Chọn câu diễn tả đúng: 'Vừa làm thêm ở combini, tôi vừa học tiếng Nhật ở trường đại học' (việc học đại học là chính):",
    options: [
      "大学で日本語を勉強しながら、コンビニでアルバイトをしています。",
      "コンビニでアルバイトをしながら、大学で日本語を勉強しています。",
      "コンビニでアルバイトをしてながら、大学で日本語を勉強しています。",
      "大学で日本語を勉強ますながら、コンビニでアルバイトをしています。"
    ],
    answer: 1,
    explain: "Trong V1ながらV2, hành động chính bắt buộc đặt ở V2 (cuối câu) → 大学で日本語を勉強しています đặt sau!"
  },
  {
    id: 17,
    skill: "grammar",
    q: "[Bài 29] 電車にかさを（　　）。どうしよう！",
    options: ["忘れておきました", "忘れてありました", "忘れてしまいました", "忘れながらいました"],
    answer: 2,
    explain: "Lỡ để quên ô trên tàu điện (bày tỏ sự tiếc nuối, bối rối 'どうしよう') → Vてしまいました."
  },
  {
    id: 18,
    skill: "grammar",
    q: "[Bài 30] カレンダーに今月の予定が（　　）。見てください。",
    options: ["書いています", "書いてあります", "書きながらいます", "書けています"],
    answer: 1,
    explain: "[Vật] が + Tha động từ (書く) + てあります diễn tả kết quả hành động có chủ đích đã được làm sẵn ('Lịch trình tháng này đã được ghi sẵn trên tờ lịch')."
  },
  {
    id: 19,
    skill: "reading",
    q: "[Đọc hiểu] 【メモ】山田さんへ：14時の会議の資料は、もうコピーして会議室の机の上に置いておきました。ただ、エアコンが壊れていますから、窓を開けておいてくださいね。わたしは銀行へ行きますが、14時までに戻ります。（佐藤）\nHỏi: 佐藤さんはもう何をしましたか。",
    options: [
      "会議室の窓を開けました。",
      "エアコンを直しました。",
      "資料をコピーして会議室に置きました。",
      "銀行から戻りました。"
    ],
    answer: 2,
    explain: "Câu đầu của tin nhắn: 「資料は、もうコピーして会議室の机の上に置いておきました」 (Sato đã photo và đặt sẵn tài liệu lên bàn phòng họp)."
  },
  {
    id: 20,
    skill: "reading",
    q: "[Đọc hiểu - Cùng đoạn tin nhắn câu 19] 山田さんはこのメモを読んだあと、何をしなければなりませんか。",
    options: [
      "資料をコピーします。",
      "会議室の窓を開けます。",
      "佐藤さんに電話します。",
      "銀行へ行きます。"
    ],
    answer: 1,
    explain: "Sato nhắn Yamada: 「エアコンが壊れていますから、窓を開けておいてくださいね」 (Vì điều hòa đang hỏng nên hãy mở sẵn cửa sổ giúp nhé)."
  }
];

export const BOSS_BATTLES = [
  {
    id: "boss_1",
    name: "Hộ Vệ Cổng Khả Năng (Bài 26–27)",
    icon: "👹",
    hp: 100,
    damagePerHit: 20,
    rewardXp: 80,
    desc: "Chuyên tung đòn bẫy 「～んです」 và cặp song sát 「見えます vs 見られます」!",
    questions: [
      {
        q: "どうして遅れたんですか。— 事故で電車が（　　）んです。",
        options: ["来なかった", "来なかったな", "来ません", "来ないだ"],
        answer: 0,
        explain: "Trước んです phải dùng Thể thông thường: 来ませんでした → 来なかったんです."
      },
      {
        q: "明日も（　　）んですが、来週会いませんか。（仕事：しごと - Danh từ）",
        options: ["仕事", "仕事だ", "仕事な", "仕事の"],
        answer: 2,
        explain: "Danh từ ở khẳng định hiện tại trước んです đổi だ thành な → 仕事なんです."
      },
      {
        q: "このホテルの屋上から海（　　）見えますよ。",
        options: ["を", "が", "で", "に"],
        answer: 1,
        explain: "見えます là tự động từ giác quan nên cảnh vật nhìn thấy luôn đi với trợ từ が."
      },
      {
        q: "駅前に新しいスーパーが（　　）ね。買い物に便利になりました！",
        options: ["できました", "見られました", "聞こえました", "しまりました"],
        answer: 0,
        explain: "できます (Bài 27) ngoài nghĩa 'có thể làm', còn mang nghĩa 'được xây xong / hoàn thành / mở mới'!"
      },
      {
        q: "わたしはまだ日本語の新聞は読めませんが、ひらがな（　　）読めます。（So sánh tương phản Bài 27）",
        options: ["を", "は", "しか", "も"],
        answer: 1,
        explain: "Khi so sánh tương phản 2 đối tượng (新聞は読めませんが、ひらがなは読めます), trợ từ が được thay bằng は! Nếu chọn しか thì đuôi câu phải là 読めません."
      }
    ]
  },
  {
    id: "boss_2",
    name: "Song Quỷ Tự – Tha Động Từ (Bài 28–30)",
    icon: "🐉",
    hp: 100,
    damagePerHit: 20,
    rewardXp: 100,
    desc: "Nỗi ám ảnh lớn nhất của thí sinh JLPT N4: 「～ています」 vs 「～てあります」!",
    questions: [
      {
        q: "あ、ポケットからハンカチが（　　）いますよ。",
        options: ["出して", "出て", "出してあって", "出ながら"],
        answer: 1,
        explain: "Khăn tay đang thò/lòi ra khỏi túi (trạng thái tự nhiên) → Tự động từ 出ています."
      },
      {
        q: "テーブルの上にナイフとフォークがきれいに（　　）あります。（並べます: xếp bày - Tha động từ）",
        options: ["並んで", "並べて", "並び", "並べ"],
        answer: 1,
        explain: "Đằng sau là あります → Phải đi với Tha động từ 並べてあります (được ai đó bày sẵn ngay ngắn)."
      },
      {
        q: "働き（　　）、N4の試験のために勉強しています。",
        options: ["ながら", "てながら", "ますながら", "るながら"],
        answer: 0,
        explain: "働きます bỏ ます + ながら → 働きながら."
      },
      {
        q: "このレストランは料理もおいしい（　　）、値段も安い（　　）、いつも人が多いです。",
        options: ["し / し", "で / で", "ながら / ながら", "から / から"],
        answer: 0,
        explain: "Liệt kê song song nhiều ưu điểm/lý do dùng ～し、～し."
      },
      {
        q: "お客さんが来る前に、飲み物を冷蔵庫に入れて（　　）ましょう。",
        options: ["あり", "おき", "しまい", "い"],
        answer: 1,
        explain: "Chuẩn bị sẵn đồ uống cho lạnh trước khi khách đến → Vておきましょう (入れておきましょう)."
      }
    ]
  },
  {
    id: "boss_3",
    name: "Pháp Sư Ý Chí & Điều Kiện (Bài 31–35)",
    icon: "🧙‍♂️",
    hp: 100,
    damagePerHit: 20,
    rewardXp: 120,
    desc: "Kiểm tra khả năng tiến lên vùng kiến thức mới sau Bài 30!",
    questions: [
      {
        q: "疲れたから、ちょっと喫茶店で（　　）！（休みます → Thể ý chí）",
        options: ["休もう", "休みよう", "休むよう", "休まおう"],
        answer: 0,
        explain: "休みます (Nhóm I: み → も + う) → 休もう！"
      },
      {
        q: "健康のために、毎日野菜をたくさん（　　）ほうがいいですよ。",
        options: ["食べる", "食べた", "食べて", "食べよう"],
        answer: 1,
        explain: "Khuyên NÊN làm gì trong chuẩn N4 luôn dùng Vた + ほうがいいです (食べたほうがいいです)."
      },
      {
        q: "あそこに『駐車禁止』と書いてあります。ここは車を止める（　　）という意味です。（Thể cấm chỉ Bài 33）",
        options: ["な", "ろ", "よ", "ね"],
        answer: 0,
        explain: "Thể Cấm chỉ (禁止形): Động từ thể từ điển (止める) + な = Cấm đỗ xe!"
      },
      {
        q: "わたしが言った（　　）に、書いてください。（Làm đúng y như lời tôi nói - Bài 34）",
        options: ["あと", "とおり", "ため", "まえ"],
        answer: 1,
        explain: "Vた + とおりに = làm đúng theo y hệt như..."
      },
      {
        q: "春に（　　）、桜が咲きます。（Thể điều kiện ば - Bài 35: なります）",
        options: ["なれば", "なったらば", "なるば", "なりれば"],
        answer: 0,
        explain: "なります (Nhóm I: り → れ + ば) → 春になれば (Hễ sang xuân thì hoa anh đào nở)."
      }
    ]
  },
  {
    id: "boss_final",
    name: "MA VƯƠNG TỔNG HỢP JLPT N4 / NAT-TEST 4Q",
    icon: "👑",
    hp: 150,
    damagePerHit: 25,
    rewardXp: 250,
    desc: "Boss Cuối tổng hợp Từ vựng, Kanji, Tự-Tha động từ, Ý chí, Bị động và Kính ngữ N4!",
    questions: [
      {
        q: "きのうの夜、電車の中で足を（　　）しまいました。（Thể Bị động Bài 37: 踏みます - giẫm lên）",
        options: ["踏んで", "踏まれて", "踏ませて", "踏めて"],
        answer: 1,
        explain: "Bị người khác giẫm lên chân mình trên tàu (bị động gián tiếp gây phiền toái): 踏みます → 踏まれます → 踏まれてしまいました."
      },
      {
        q: "忘れない（　　）、手帳にメモをしておきます。（Bài 36 vs 42）",
        options: ["ために", "ように", "のに", "そうに"],
        answer: 1,
        explain: "Trước mệnh đề phủ định phi ý chí (忘れない - không bị quên), bắt buộc dùng ように (không dùng ために)!"
      },
      {
        q: "今にも雨が（　　）ですね。傘を持っていきましょう。（Bài 43 vs 47: 降ります）",
        options: ["降るそう", "降りそう", "降ったそう", "降るよう"],
        answer: 1,
        explain: "Nhìn bầu trời thấy 'sắp sửa mưa tới nơi' (今にも) → V(bỏ ます) + そうです → 降りそうですね! (降るそうです là 'nghe dự báo nói sẽ mưa')."
      },
      {
        q: "一生懸命勉強した（　　）、テストの点があまりよくなかった。（Bài 45: Mặc dù... vậy mà）",
        options: ["から", "ので", "のに", "ために"],
        answer: 2,
        explain: "～のに diễn tả kết quả trái ngược kỳ vọng kèm cảm giác tiếc nuối ('Đã học chăm chỉ biết bao, vậy mà điểm không cao')."
      },
      {
        q: "[Kính ngữ Bài 49] 社長はもう（　　）か。— いいえ、まだ会議室にいらっしゃいます。",
        options: ["お帰りになりました", "お帰りしました", "参りました", "申しました"],
        answer: 0,
        explain: "Hỏi về hành động của Giám đốc (社長) phải dùng Tôn kính ngữ: お＋V(bỏ ます)＋になりました (お帰りになりました). お～します / 参ります / 申します là Khiêm nhường ngữ!"
      },
      {
        q: "[Khiêm nhường ngữ Bài 50] 先生、お荷物が重そうですね。わたしが（　　）。",
        options: ["お持ちになります", "お持ちします", "ご覧になります", "くださいます"],
        answer: 1,
        explain: "Hành động của CHÍNH MÌNH (わたしが) làm giúp thầy giáo phải dùng Khiêm nhường ngữ: お＋V(bỏ ます)＋します → お持ちします (Để em xách giúp thầy ạ)."
      }
    ]
  }
];

export const SURVIVAL_SCENARIOS = [
  {
    id: "surv_restaurant",
    title: "1. Đi nhà hàng Nhật (レストラン)",
    icon: "🍜",
    setting: "Bạn bước vào một quán ăn gia đình ở Tokyo vào giờ tối đông khách.",
    npcName: "店員 (Nhân viên quán)",
    npcLine: "いらっしゃいませ！何名様（なんめいさま）ですか。ご予約（よやく）はございますか。",
    npcMeaningHint: "Xin chào quý khách! Quý khách đi mấy người ạ? Quý khách có đặt bàn trước không ạ?",
    choices: [
      {
        text: "二人です。予約はしていないんですが、入れますか。",
        isBest: true,
        feedback: "Xuất sắc! Bạn dùng chuẩn 「～んですが」 (Bài 26) để mở lời + Thể khả năng 「入れますか」 (Bài 27: 'có vào được không ạ?'). Nhân viên mỉm cười dẫn bạn vào bàn ngay!"
      },
      {
        text: "二つです。予約しませんから、入ります。",
        isBest: false,
        feedback: "Chưa tự nhiên! Đếm người (2 người) phải dùng 「二人（ふたり）」 chứ không dùng 「二つ」 (đếm đồ vật), và nói 「入ります」 nghe hơi áp đặt."
      },
      {
        text: "二人なんです。予約してありましたか。",
        isBest: false,
        feedback: "Sai ngữ cảnh! 「予約してありましたか」 lại thành bạn hỏi ngược nhân viên 'bàn đã được ai đặt sẵn chưa'."
      }
    ],
    freePrompt: "Thử tự viết câu tiếng Nhật gọi món: 'Cho tôi món Ramen này, và anh/chị mang giúp tôi một cốc nước được không ạ?' (Gợi ý từ: ラーメン, 水 / お水, お願いします / いただけませんか / ください)",
    keywords: ["ラーメン", "水"],
    politeKeywords: ["お願いします", "ください", "いただけませんか", "にします"],
    sampleAnswer: "すみません、このラーメンにします。あと、お水を一ついただけませんか。（Hoặc: ラーメンと水をお願いします。）"
  },
  {
    id: "surv_train",
    title: "2. Đi tàu điện & Thất lạc đồ (電車・駅)",
    icon: "🚆",
    setting: "Bạn vừa bước xuống ga Shinjuku thì phát hiện mình lỡ để quên chiếc cặp trên tàu!",
    npcName: "駅員 (Nhân viên nhà ga)",
    npcLine: "はい、どうなさいましたか。",
    npcMeaningHint: "Vâng, anh/chị gặp chuyện gì vậy ạ?",
    choices: [
      {
        text: "すみません、電車の中にかばんを忘れてしまったんですが、どうしたらいいですか。",
        isBest: true,
        feedback: "Điểm 10 tuyệt đối! Kết hợp hoàn hảo combo Bài 29 「忘れてしまった」 (lỡ bỏ quên) + Bài 26 「～んですが、どうしたらいいですか」 (xin hướng dẫn)."
      },
      {
        text: "電車にかばんを忘れておきました！探してください。",
        isBest: false,
        feedback: "Nguy hiểm ngữ pháp! 「忘れておきました」 nghĩa là bạn... CỐ TÌNH để quên sẵn chiếc cặp trên tàu để chuẩn bị cho việc gì đó!"
      },
      {
        text: "電車にかばんが忘れてあります。",
        isBest: false,
        feedback: "Chưa đúng sắc thái! Khi báo cáo sự cố đáng tiếc mình lỡ gây ra, người Nhật luôn dùng 「忘れてしまいました」."
      }
    ],
    freePrompt: "Nhân viên hỏi màu sắc/đặc điểm cặp của bạn. Hãy viết câu tiếng Nhật mô tả (ví dụ: 'Đó là chiếc cặp màu đen. Bên trong có hộ chiếu / sách...'):",
    keywords: ["かばん", "黒", "青", "白", "赤", "パスポート", "本", "財布", "入っ"],
    politeKeywords: ["です", "あります", "入っています"],
    sampleAnswer: "黒いかばんです。中にパスポートと日本語の本が入っています。"
  },
  {
    id: "surv_hospital",
    title: "3. Đi bệnh viện khám bệnh (病院)",
    icon: "🏥",
    setting: "Bạn bị sốt và đau họng từ tối qua nên đến phòng khám gần trường.",
    npcName: "医者 (Bác sĩ)",
    npcLine: "今日はどうしましたか。いつから具合（ぐあい）が悪いんですか。",
    npcMeaningHint: "Hôm nay bạn bị sao vậy? Bạn thấy không khỏe từ bao giờ?",
    choices: [
      {
        text: "きのうの夜から熱があるし、のども痛いんです。",
        isBest: true,
        feedback: "Rất tự nhiên! Bạn dùng 「～し、～も...」 (Bài 28) để liệt kê triệu chứng và kết câu bằng 「～んです」 (Bài 26) khi trình bày với bác sĩ."
      },
      {
        text: "きのうから都合が悪いんです。",
        isBest: false,
        feedback: "Lỗi từ vựng kinh điển! 「都合が悪い」 chỉ dùng cho lịch trình bận rộn, KHÔNG BAO GIỜ dùng để khai bệnh với bác sĩ (phải dùng 気分が悪い / 具合が悪い)!"
      },
      {
        text: "熱がありながら、のどが痛いです。",
        isBest: false,
        feedback: "Sai cấu trúc! 「～ながら」 chỉ đi với 2 động từ chỉ hành động, không nối 2 trạng thái bệnh lý."
      }
    ],
    freePrompt: "Bạn muốn hỏi bác sĩ: 'Tối nay tôi tắm bồn có được không ạ? / Tôi có cần chú ý điều gì không?'. Hãy viết câu tiếng Nhật:",
    keywords: ["風呂", "シャワー", "薬", "仕事", "学校", "飲ん", "入っ", "いいですか"],
    politeKeywords: ["いいですか", "ほうがいいですか", "ますか"],
    sampleAnswer: "今晩、お風呂に入ってもいいですか。（Hoặc: 薬はいつ飲んだらいいですか。）"
  },
  {
    id: "surv_interview",
    title: "4. Phỏng vấn xin việc làm thêm (アルバイトの面接)",
    icon: "💼",
    setting: "Bạn đi phỏng vấn làm thêm tại một quán cà phê Nhật Bản.",
    npcName: "店長 (Quản lý cửa hàng)",
    npcLine: "カフェで働いた経験（けいけん）はありますか。どの曜日に働けますか。",
    npcMeaningHint: "Bạn có kinh nghiệm làm ở quán cà phê chưa? Bạn có thể làm được vào những thứ nào?",
    choices: [
      {
        text: "いいえ、経験はありませんが、丁寧（ていねい）に頑張ります。土曜日と日曜日に働けます。",
        isBest: true,
        feedback: "Ghi điểm tuyệt đối với Quản lý! Dùng chuẩn từ vựng Bài 28 (経験, 丁寧に) và thể khả năng Bài 27 (働けます)."
      },
      {
        text: "経験がないから、土曜日しか働きます。",
        isBest: false,
        feedback: "Sai 2 chỗ: (1) Dùng 「～から」 trong phỏng vấn nghe thiếu lịch sự (nên dùng ませんが / ので), (2) 「しか」 bắt buộc đi với phủ định (働けません)!"
      },
      {
        text: "はい、カフェが見えます。毎日働きながらいます。",
        isBest: false,
        feedback: "Sai nghĩa hoàn toàn! 「カフェが見えます」 là 'nhìn thấy quán cà phê', còn 「働きながらいます」 không tồn tại."
      }
    ],
    freePrompt: "Quản lý hỏi: 'Nhà bạn có gần đây không? Bạn đi đến quán bằng gì và mất bao lâu?'. Hãy tự gõ câu trả lời bằng tiếng Nhật:",
    keywords: ["自転車", "歩い", "電車", "バス", "分", "近く", "駅"],
    politeKeywords: ["です", "ます", "かかります"],
    sampleAnswer: "はい、近くに住んでいます。自転車で十分ぐらいかかります。"
  },
  {
    id: "surv_friends",
    title: "5. Nói chuyện với bạn bè Nhật (友達との会話)",
    icon: "🌸",
    setting: "Kenji và Haruka rủ bạn thứ Sáu tuần này đi ngắm hoa anh đào, nhưng thứ Sáu bạn vướng lịch kiểm tra.",
    npcName: "健二 (Kenji)",
    npcLine: "ねえ、今週の金曜日、みんなでお花見（はなみ）に行こうと思っているんだけど、一緒に行かない？",
    npcMeaningHint: "Này, thứ Sáu tuần này bọn mình đang tính đi ngắm hoa anh đào, cậu đi cùng không?",
    choices: [
      {
        text: "行きたいんだけど、金曜日はテストがあるからちょっと都合が悪いんだ。日曜日はどう？",
        isBest: true,
        feedback: "Chuẩn giọng sinh viên Nhật! Biết khen ý tưởng trước (行きたいんだけど...), từ chối khéo bằng 「都合が悪いんだ」 và đề xuất ngày thay thế."
      },
      {
        text: "いいえ、行きません。金曜日は無理です。",
        isBest: false,
        feedback: "Ngữ pháp không sai nhưng từ chối thẳng mặt 「いいえ、行きません」 trong văn hóa Nhật sẽ làm bạn bè hơi hụt hẫng!"
      },
      {
        text: "金曜日はテストが書いていますから、行かれません。",
        isBest: false,
        feedback: "Sai ngữ pháp! 行く chia thể khả năng là 行けません (không phải 行かれません)."
      }
    ],
    freePrompt: "Nhóm thống nhất chuyển sang Chủ nhật! Hãy viết 1 câu hứa sẽ chuẩn bị sẵn đồ ăn hoặc đồ uống mang tới (dùng ～ておきます hoặc 持っていきます):",
    keywords: ["飲み物", "お菓子", "料理", "弁当", "準備", "買っ", "持っ", "作っ"],
    politeKeywords: ["おく", "おきます", "いきます", "いくよ", "ね"],
    sampleAnswer: "よかった！じゃあ、ベトナムの料理を作って持っていくね！（Hoặc: 飲み物を買っておきます！）"
  },
  {
    id: "surv_company",
    title: "6. Làm việc tại công ty Nhật (日本の会社)",
    icon: "🏢",
    setting: "Máy photocopy ở văn phòng bị hỏng đúng lúc Trưởng phòng nhờ bạn in tài liệu cho cuộc họp 15:00.",
    npcName: "部長 (Trưởng phòng)",
    npcLine: "15時の会議の資料、もうコピーしておいてくれた？",
    npcMeaningHint: "Tài liệu cuộc họp 15 giờ, em đã photo sẵn giúp anh chưa?",
    choices: [
      {
        text: "すみません、このコピー機が壊れているんです。2階の機械でコピーしてきますが、15時までに間に合います！",
        isBest: true,
        feedback: "Tác phong công sở Nhật 10/10! Báo cáo rõ tình trạng (壊れているんです - Bài 29/26), nêu ngay phương án xử lý và cam kết kịp giờ (間に合います - Bài 26)."
      },
      {
        text: "コピー機を壊してありましたから、まだコピーできません。",
        isBest: false,
        feedback: "Tai họa! 「壊してありました」 nghe như ai đó cố tình đập hỏng máy photocopy sẵn có chủ đích vậy!"
      },
      {
        text: "コピー機が割れていますから、無理です。",
        isBest: false,
        feedback: "Máy móc bị hỏng phải dùng 「壊れています」, không dùng 「割れています」 (vỡ cốc chén), và nói cộc lốc 「無理です」 với sếp là tối kỵ."
      }
    ],
    freePrompt: "Sau khi photo xong, bạn đặt tài liệu lên bàn phòng họp và báo cáo lại với Trưởng phòng (Gợi ý dùng: 会議室, 机の上, 置いておきました):",
    keywords: ["資料", "コピー", "会議室", "机", "置い", "準備"],
    politeKeywords: ["おきました", "あります", "ました"],
    sampleAnswer: "部長、資料のコピーが終わりました。会議室の机の上に置いておきました。"
  }
];

export const ERROR_HUNT_QUESTIONS = [
  {
    id: "err_1",
    wrongSentence: "昨日、わたしは暇だんですから、映画を見ました。",
    errorPart: "暇だんです",
    options: ["暇なんです / 暇だったんです", "暇いんです", "暇のんです", "暇でんです"],
    answer: 0,
    explain: "Tính từ な (暇) không bao giờ giữ 「だ」 trước 「んです」! Hiện tại dùng 暇なんです, quá khứ ('hôm qua') dùng 暇だったんです."
  },
  {
    id: "err_2",
    wrongSentence: "この部屋からきれいな海を見えます。",
    errorPart: "海を見えます",
    options: ["海が見えます", "海にみえます", "海で見えます", "海へ見えます"],
    answer: 0,
    explain: "見えます là tự động từ nên đối tượng nhìn thấy bắt buộc đi với trợ từ 「が」 (海が見えます), không dùng 「を」!"
  },
  {
    id: "err_3",
    wrongSentence: "壁（かべ）にカレンダーが掛けています。",
    errorPart: "掛けています",
    options: ["掛けてあります", "掛かりてあります", "掛けながらいます", "掛かれます"],
    answer: 0,
    explain: "掛けます (treo lên) là Tha động từ. Khi chủ ngữ là đồ vật (カレンダーが), phải dùng 「掛けてあります」 (hoặc tự động từ 掛かっています)."
  },
  {
    id: "err_4",
    wrongSentence: "漢字は少しだけ書けません。",
    errorPart: "だけ書けません",
    options: ["しか書けません", "だけ書けます (hoặc しか書けません)", "ばかり書けません", "でも書けません"],
    answer: 1,
    explain: "Muốn nói 'chỉ viết được một chút Kanji' với đuôi phủ định 書けません thì phải dùng 「少ししか書けません」 (hoặc đổi đuôi thành khẳng định: 少しだけ書けます)."
  },
  {
    id: "err_5",
    wrongSentence: "熱があるなら、今日は学校へ行くないほうがいいですよ。",
    errorPart: "行くないほうがいい",
    options: ["行かないほうがいい", "行ったないほうがいい", "行けないほうがいい", "行くほうがいいない"],
    answer: 0,
    explain: "Khuyên không nên làm gì dùng Vない + ほうがいいです. Thể ない của 行きます là 「行かない」 (không phải 行くない!)."
  }
];

export const EXAM_SIMULATOR_SET = {
  title: "Đề Thi Mô Phỏng Chuẩn JLPT N4 / NAT-TEST 4Q — Đề Số 1",
  durationMinutes: 25,
  passingPercent: 70,
  sections: [
    {
      name: "Phần 1: Từ vựng & Kanji (文字・語彙)",
      skill: "vocab_kanji",
      questions: [
        {
          q: "1. 会議の時間に【間に合いました】。Cách đọc đúng là:",
          options: ["まにあいました", "あいだにあいました", "きにあいました", "てにあいました"],
          answer: 0,
          explain: "間に合います đọc là まにあいます (kịp giờ)."
        },
        {
          q: "2. 大切な書類を【すてないで】ください。Chọn Kanji đúng:",
          options: ["拾わないで", "捨てないで", "探さないで", "持たないで"],
          answer: 1,
          explain: "捨てます (すてます - XẢ) là vứt bỏ. 拾います là nhặt."
        },
        {
          q: "3. あの先生の説明はとても（　　）で、わかりやすいです。",
          options: ["丁寧（ていねい）", "心配（しんぱい）", "無理（むり）", "不便（ふべん）"],
          answer: 0,
          explain: "丁寧（ていねい）= cẩn thận, tỉ mỉ, lịch sự → lời giải thích tỉ mỉ dễ hiểu."
        },
        {
          q: "4. 強い風で、庭の木の枝（えだ：cành cây）が（　　）しまいました。",
          options: ["破れて", "割れて", "折れて", "壊して"],
          answer: 2,
          explain: "Cành cây, xương, bút chì, ô (vật dài thanh mảnh) bị gãy dùng tự động từ 折（お）れます!"
        }
      ]
    },
    {
      name: "Phần 2: Ngữ pháp trọng tâm (文法)",
      skill: "grammar",
      questions: [
        {
          q: "5. 駅前に新しい図書館が（　　）から、本を借りに行きましょう。",
          options: ["できた", "見えた", "聞こえた", "しまった"],
          answer: 0,
          explain: "できました (Bài 27) = được xây xong, hoàn thành."
        },
        {
          q: "6. テレビを（　　）まま、寝てしまいました。（Bật nguyên TV mà ngủ quên）",
          options: ["つけた", "ついた", "つける", "つけよう"],
          answer: 0,
          explain: "つけます (bật điện/TV) → つけたまま (để nguyên trạng thái đã bật TV mà ngủ quên mất)."
        },
        {
          q: "7. 来年、日本の大学を卒業したら、日本で（　　）と思っています。",
          options: ["働こう", "働きよう", "働いた", "働いて"],
          answer: 0,
          explain: "Thể Ý chí (Bài 31): 働きます → 働こうと思っています (đang dự định sẽ làm việc tại Nhật)."
        },
        {
          q: "8. この袋には名前が（　　）から、だれのかわかりません。",
          options: ["書いていません", "書いてありません", "書きません", "書けません"],
          answer: 1,
          explain: "[Đồ vật] に 名前が 書いてありません = Trên chiếc túi này không có ghi sẵn tên (Bài 30)."
        }
      ]
    },
    {
      name: "Phần 3: Đọc hiểu thực tế — Email công việc & Thông báo (読解)",
      skill: "reading",
      passage: `【桜寮（さくらりょう）の学生のみなさんへ — お知らせ】
来週の月曜日（4月20日）の午前9時から12時まで、寮の電気の工事（こうじ：thi công/sửa chữa）をします。
工事の間は、エアコンも冷蔵庫（れいぞうこ）も使えませんし、インターネットもつながりません。
大切なレポートなどがある人は、日曜日の夜までにパソコンの電池を十分に充電（じゅうでん：sạc pin）しておいてください。
また、質問がある場合は、金曜日の夕方5時までに管理人室へ連絡してください。`,
      questions: [
        {
          q: "9. 来週の月曜日の午前中、寮でできることはどれですか。",
          options: [
            "エアコンをつけること",
            "寮のWi-Fiでインターネットを使うこと",
            "充電しておいたパソコンを使うこと",
            "管理人室へ質問の締め切り前に連絡すること"
          ],
          answer: 2,
          explain: "Trong lúc sửa điện (9h-12h sáng thứ Hai), điều hòa, tủ lạnh và Internet đều không dùng được, nhưng nếu đã sạc sẵn pin laptop từ tối Chủ nhật thì vẫn mở laptop làm bài được."
        },
        {
          q: "10. 工事について質問がある人は、いつまでに連絡しなければなりませんか。",
          options: [
            "月曜日の午前9時までに",
            "日曜日の夜までに",
            "金曜日の夕方5時までに",
            "月曜日の12時までに"
          ],
          answer: 2,
          explain: "Câu cuối thông báo nêu rõ: 「質問がある場合は、金曜日の夕方5時までに管理人室へ連絡してください。」"
        }
      ]
    },
    {
      name: "Phần 4: Nghe hiểu mô phỏng (聴解 — Bấm nút Phát Âm Thanh Hội Thoại)",
      skill: "listening",
      audioScript: "女：田中さん、あしたのハイキングの準備はもうできましたか。男：はい、さっきスーパーで飲み物とお菓子を買っておきましたよ。女：ありがとうございます！お弁当も買いましたか。男：あ、お弁当はあしたの朝、駅のコンビニで買おうと思っています。今買っておくと、悪くなるかもしれませんから。女：そうですね。じゃあ、わたしはカメラと地図を持っていきますね！",
      listeningPrompt: "Tình huống: Một bạn nữ và anh Tanaka đang nói chuyện về việc chuẩn bị cho buổi leo núi (ハイキング) ngày mai. Hãy bấm nút 🔊 Nghe Hội Thoại (có thể nghe 1–2 lần như thi thật, script sẽ mở khóa sau khi bạn nộp bài!).",
      questions: [
        {
          q: "11. 男の人（田中さん）は【もう】何を準備しておきましたか。",
          options: [
            "飲み物とお菓子を買っておきました。",
            "お弁当と飲み物を買っておきました。",
            "カメラと地図を準備しておきました。",
            "まだ何も準備していません。"
          ],
          answer: 0,
          explain: "Trong đoạn hội thoại, Tanaka nói: 「さっきスーパーで飲み物とお菓子を買っておきましたよ。」 Còn cơm hộp (お弁当) thì sáng mai mới định mua ở combini nhà ga."
        },
        {
          q: "12. 男の人はどうして今日お弁当を買いませんでしたか。",
          options: [
            "お金が足りなかったから。",
            "スーパーにお弁当がなかったから。",
            "今日買っておくと、悪くなるかもしれないから。",
            "女の人がお弁当を作ってくれるから。"
          ],
          answer: 2,
          explain: "Tanaka giải thích: 「今買っておくと、悪くなるかもしれませんから」 (Vì nếu mua sẵn từ bây giờ thì có lẽ cơm sẽ bị ôi/hỏng)."
        }
      ]
    }
  ]
};

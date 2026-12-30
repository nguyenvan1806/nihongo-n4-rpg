// Tiểu thuyết tiếng Nhật dài kỳ: 『桜寮の不思議な鍵』 (Chiếc chìa khóa bí ẩn ở Ký túc xá Sakura)
// Thể loại: Học đường, đời sống sinh viên Nhật Bản, tình bạn, tình yêu nhẹ nhàng, hài hước & bí ẩn!
// Các chương sau tái sử dụng từ vựng chương trước theo chuẩn Spaced Contextual Reading.

export const NOVEL_CHAPTERS = [
  {
    id: "ch_01",
    number: 1,
    titleJp: "第1話：雨の日の引っ越しと古い鍵",
    titleVi: "Chương 1: Ngày chuyển nhà dưới mưa và chiếc chìa khóa cũ",
    characters: "Minh (ミン - Du học sinh VN năm nhất), Haruka (春香 - Sinh viên Nhật năm 2, quản lý hỗ trợ KTX)",
    paragraphs: [
      "四月（しがつ）の東京（とうきょう）は、朝から冷（つめ）たい雨が降（ふ）っていた。",
      "わたし、ミンは重（おも）い荷物（にもつ）を持（も）ちながら、「桜寮（さくらりょう）」の前で困（こま）っていた。寮のドアが閉（しま）っているし、管理人室（かんりにんしつ）の電気（でんき）も消（き）えているのだ。",
      "「すみません！だれかいませんか。今日からここに住（す）むミンなんですが……」",
      "しばらく待（ま）っていたが、中からは何の音（おと）も聞（き）こえない。時計（とけい）を見ると、約束（やくそく）の十時（じゅうじ）に間（ま）に合（あ）ったのに、変（へん）だなあと思（おも）った。管理人さんに連絡（れんらく）したかったが、なんと、スマホの電池（でんち）が切（き）れてしまった！",
      "「どうしよう……本当に心配（しんぱい）だなあ。」",
      "その時、うしろからきれいな声（こえ）が聞こえた。\n「あのう、もしかして、新しい留学生（りゅうがくせい）のミンさんですか。」",
      "振（ふ）り返（かえ）ると、白（しろ）いかさを持った女の子が立（た）っていた。彼女は丁寧（ていねい）におじぎをした。\n「わたしは二年生（にねんせい）の春香（はるか）です。管理人さんは今日、急に都合（つごう）が悪（わる）くなったんです。それで、わたしが部屋の鍵（かぎ）を準備（じゅんび）しておきました。遅（おく）れてすみません！」",
      "「いいえ、よかった！本当に助（たす）かりました。」",
      "春香さんがポケットから鍵を出（だ）した時、『チャリン！』という音がした。彼女のポケットから、もう一つ、古（ふる）くて黒（くろ）い鍵が落（お）ちたのだ。わたしはすぐその鍵を拾（ひろ）った。鍵には、小さく『３０４』と書いてあった。",
      "「春香さん、これを落（お）としましたよ。『３０４』の鍵ですか。」",
      "しかし、それを見た瞬間（しゅんかん）、春香さんの顔色（かおいろ）が変わった。\n「えっ……どうしてその鍵がわたしのポケットに……！？ミンさん、この寮は二階（にかい）までしかありません。３０４号室（ごうしつ）なんて、どこにもないんです！」",
      "その時、寮の上のほうから、『ドン！』と何かが壊（こわ）れるような大きい音が聞こえた——。"
    ],
    summaryVi: "Vào một sáng tháng Tư mưa lạnh ở Tokyo, Minh chuyển đến ký túc xá Sakura đúng hẹn 10 giờ nhưng cửa đóng im ỉm, điện phòng quản lý tắt và điện thoại lại hết sạch pin. Giữa lúc Minh đang lo lắng thì Haruka (sinh viên năm 2) xuất hiện, lịch sự giải thích rằng bác quản lý đột xuất bận việc nên cô đã chuẩn bị sẵn chìa khóa phòng cho Minh. Khi lấy chìa khóa, một chiếc chìa khóa đen cũ kỹ ghi số '304' rơi khỏi túi áo Haruka. Minh nhặt lên trả lại, nhưng Haruka tái mặt: ký túc xá này chỉ có 2 tầng, hoàn toàn không tồn tại phòng 304! Đúng lúc ấy, một tiếng động lớn như có vật gì bị vỡ vang lên từ phía trên...",
    vocabList: [
      { word: "閉まっている (しまっている)", meaning: "Đang đóng (Tự động từ Bài 29)" },
      { word: "消えている (きえている)", meaning: "Đang tắt (đèn/điện - Bài 29)" },
      { word: "しばらく", meaning: "Một lát, một hồi (Bài 28)" },
      { word: "聞こえる (きこえる)", meaning: "Nghe thấy, vọng vào tai (Bài 27)" },
      { word: "間に合う (まにあう)", meaning: "Kịp giờ hẹn (đi với に - Bài 26)" },
      { word: "連絡する (れんらくする)", meaning: "Liên lạc (đi với に - Bài 26)" },
      { word: "電池が切れる (でんちがきれる)", meaning: "Hết pin [Mở rộng thực tế]" },
      { word: "心配 (しんぱい)", meaning: "Lo lắng (Bài 27)" },
      { word: "丁寧に (ていねいに)", meaning: "Một cách lịch sự, lễ phép (Bài 28)" },
      { word: "都合が悪い (つごうがわるい)", meaning: "Bận, không thuận tiện thời gian (Bài 26)" },
      { word: "準備しておく (じゅんびしておく)", meaning: "Chuẩn bị sẵn từ trước (Bài 30)" },
      { word: "助かりました (たすかりました)", meaning: "May quá, đỡ cho tôi quá! [Giao tiếp thực tế]" },
      { word: "落ちる / 落とす", meaning: "Rơi xuống [tự] / Đánh rơi [tha] (Bài 29)" },
      { word: "拾う (ひろう)", meaning: "Nhặt lên (Bài 26)" },
      { word: "書いてある (かいてある)", meaning: "Được viết/khắc sẵn (Bài 30)" },
      { word: "壊れる (こわれる)", meaning: "Bị hỏng/vỡ (Bài 29)" }
    ],
    grammarPoints: [
      "V(bỏ ます)＋ながら (Bài 28): 重い荷物を持ちながら (Vừa xách hành lý nặng vừa...)",
      "～し、～も (Bài 28): ドアが閉まっているし、電気も消えている (Cửa thì đóng, mà điện cũng tắt)",
      "～んです / ～のだ (Bài 26): 都合が悪くなったんです (Giải thích lý do)",
      "Vてしまった (Bài 29): 電池が切れてしまった (Lỡ hết sạch pin mất rồi)",
      "Vておきました (Bài 30): 鍵を準備しておきました (Đã chuẩn bị sẵn chìa khóa)",
      "～しか＋Phủ định (Bài 27): 二階までしかありません (Chỉ có tới tầng 2 mà thôi)"
    ],
    readingQuestions: [
      {
        q: "1. ミンさんが「桜寮」の前で困っていた理由は何ですか。",
        options: [
          "寮の場所がわからなくて、道に迷ったから。",
          "寮のドアが閉まっていて、管理人室の電気も消えていたから。",
          "荷物を電車の中に忘れてしまったから。",
          "十時の約束に遅れてしまったから。"
        ],
        answer: 1,
        explain: "Trong đoạn 2 có viết rõ: 「寮のドアが閉まっているし、管理人室の電気も消えているのだ。」"
      },
      {
        q: "2. ミンさんは十時の約束に遅れましたか。",
        options: [
          "はい、バスが遅れたので遅れました。",
          "いいえ、約束の十時に間に合いました。",
          "はい、十時半に着きました。",
          "いいえ、九時に着いて一時間待ちました。"
        ],
        answer: 1,
        explain: "Đoạn 4 ghi: 「時計を見ると、約束の十時に間に合ったのに...」 (Nhìn đồng hồ thì thấy mình đã kịp giờ hẹn 10 giờ)."
      },
      {
        q: "3. どうしてミンさんは管理人さんに連絡できませんでしたか。",
        options: [
          "管理人さんの電話番号を知らなかったから。",
          "スマホを落として壊れたから。",
          "スマホの電池が切れてしまったから。",
          "日本語が全然話せなかったから。"
        ],
        answer: 2,
        explain: "Đoạn 4 ghi: 「管理人さんに連絡したかったが、なんと、スマホの電池が切れてしまった！」"
      },
      {
        q: "4. どうして管理人さんではなく、春香さんが鍵を持ってきましたか。",
        options: [
          "管理人さんが急に都合が悪くなったから。",
          "管理人さんが旅行へ行ったから。",
          "春香さんが新しい管理人になったから。",
          "管理人さんが鍵をなくしてしまったから。"
        ],
        answer: 0,
        explain: "Haruka giải thích: 「管理人さんは今日、急に都合が悪くなったんです。それで、わたしが部屋の鍵を準備しておきました。」"
      },
      {
        q: "5. 春香さんは『３０４』の鍵を見て、どうして驚（おどろ）きましたか。",
        options: [
          "それは管理人室の大切な鍵だったから。",
          "桜寮は二階までしかなくて、３０４号室はないから。",
          "昨日ゴミ箱に捨てた鍵だったから。",
          "ミンさんの部屋の鍵と間違えたから。"
        ],
        answer: 1,
        explain: "Haruka nói: 「この寮は二階までしかありません。３０４号室なんて、どこにもないんです！」"
      }
    ],
    vocabQuestions: [
      {
        q: "1. Trong câu 「しばらく待っていたが...」, từ 「しばらく」 mang nghĩa là gì?",
        options: ["Ngay lập tức", "Một lát / một khoảng thời gian", "Thỉnh thoảng", "Chắc chắn"],
        answer: 1,
        explain: "しばらく = một lát, một hồi (Bài 28)."
      },
      {
        q: "2. Chọn trợ từ đúng theo bài đọc: 「約束の十時（　）間に合った」",
        options: ["を", "で", "に", "が"],
        answer: 2,
        explain: "間に合います luôn đi với trợ từ に (kịp mốc thời gian/chuyến tàu/cuộc hẹn)."
      },
      {
        q: "3. Minh nói 「春香さん、これを落としましたよ。」 vì chiếc chìa khóa rơi từ túi Haruka. Động từ 「落としました」 thuộc loại nào?",
        options: [
          "Tự động từ (tự rơi)",
          "Tha động từ (đánh rơi, đi với を)",
          "Động từ khả năng",
          "Động từ bị động"
        ],
        answer: 1,
        explain: "落とします là Tha động từ (ai đó đánh rơi vật gì: を落とす), còn 落ちます mới là Tự động từ (vật tự rơi xuống: が落ちる)."
      },
      {
        q: "4. Khi Haruka mang chìa khóa tới cứu nguy, Minh nói 「本当に助かりました！」. Câu này dùng khi nào?",
        options: [
          "Khi xin lỗi vì đến trễ",
          "Khi bày tỏ sự nhẹ nhõm & biết ơn vì được giúp đỡ đúng lúc khó khăn",
          "Khi chào tạm biệt trước khi về",
          "Khi từ chối lời mời lịch sự"
        ],
        answer: 1,
        explain: "助かりました！ là câu cảm ơn giàu cảm xúc rất tự nhiên khi sự giúp đỡ của đối phương cứu mình khỏi rắc rối."
      },
      {
        q: "5. Tại sao trong câu 「鍵には小さく『３０４』と書いてあった」 lại dùng 「書いてあった」 mà không dùng 「書いていた」?",
        options: [
          "Vì 書く là tha động từ mô tả kết quả chữ '304' đã được ai đó khắc/ghi sẵn trên chìa khóa",
          "Vì chiếc chìa khóa đang tự viết chữ",
          "Vì 書いてあった là thì tương lai",
          "Vì đây là kính ngữ"
        ],
        answer: 0,
        explain: "Mẫu [Vật] に/が + Tha động từ てあります (Bài 30) diễn tả kết quả hành động có chủ đích còn lưu lại (chữ đã được khắc sẵn)."
      }
    ]
  },
  {
    id: "ch_02",
    number: 2,
    titleJp: "第2話：割れたコップとラーメンの先輩",
    titleVi: "Chương 2: Chiếc cốc vỡ và tiền bối mê Ramen",
    characters: "Minh, Haruka, Kenji (健二 - Sinh viên năm 2 ồn ào, tốt bụng phòng 201)",
    paragraphs: [
      "『ドン！』という大きい音（おと）が聞（き）こえたので、わたしと春香（はるか）さんは急（いそ）いで寮（りょう）のドアを開（あ）けて、二階（にかい）へ走（はし）った。",
      "古い『３０４』の鍵（かぎ）は、春香さんがポケットにしまっておいた。「心配（しんぱい）しないでください。たぶん風（かぜ）で窓（まど）が閉（しま）まった音ですよ」と春香さんは言ったが、声（こえ）が少し震（ふる）えていた。",
      "二階のキッチンに着（つ）くと、背（せ）が高（たか）い男（おとこ）の学生（がくせい）が床（ゆか）に座（すわ）っていた。彼の前に、ガラスのコップが割（わ）れていたし、ラーメンの袋（ふくろ）も破（やぶ）れていた！",
      "「あ、春香ちゃん！ごめん、棚（たな）のコップを落（お）としてしまったんだ。片（かた）づけようと思っていたんだけど……」",
      "春香さんはため息（いき）をついた。\n「もう、健二（けんじ）さん！またキッチンを散（ち）らかしたんですか。怪我（けが）はありませんか。」",
      "健二さんは笑（わら）いながら立（た）ち上（あ）がった。\n「大丈夫（だいじょうぶ）、怪我はないよ！あれ？そちらは新しい留学生（りゅうがくせい）？」",
      "「はい、ベトナムから来（き）たミンです。日本の生活（せいかつ）にまだ慣（な）れていませんから、いろいろ教（おし）えていただけませんか。」とわたしは丁寧（ていねい）に挨拶（あいさつ）した。",
      "「おお、丁寧だね！おれは二〇一号室（にまるいちごうしつ）の健二だ。今夜（こんや）、歓迎会（かんげいかい）をしよう！おいしいラーメンを準備（じゅんび）しておくよ！」",
      "しかし、割れたコップを拾（ひろ）いながら、わたしは気（き）がついた。キッチンの奥（おく）に、上へ続（つづ）く古（ふる）い階段（かいだん）が見（み）える。でも、その階段の前には『立入禁止（たちいりきんし）』と書いた紙（かみ）が貼（は）ってあったのだ。\n二階までしかないはずの寮に、どうして上へ行く階段があるんだろう……？"
    ],
    summaryVi: "Nghe tiếng động lớn, Minh và Haruka vội mở cửa chạy lên tầng 2 (Haruka cất tạm chìa khóa 304 vào túi). Trong bếp tầng 2, anh chàng Kenji cao lớn đang ngồi trước chiếc cốc thủy tinh bị vỡ và gói mì Ramen bị rách vì lỡ làm rơi đồ. Sau màn chào hỏi làm quen hài hước — Kenji hào hứng rủ tối nay mở tiệc chào mừng bằng mì Ramen — Minh vừa phụ nhặt mảnh cốc vỡ vừa phát hiện phía cuối bếp có một cầu thang cũ dẫn lên trên, phía trước dán tờ giấy ghi 'Cấm vào'. Tại sao ký túc xá được bảo chỉ có 2 tầng lại có cầu thang dẫn lên tầng trên?",
    vocabList: [
      { word: "しまっておく", meaning: "Cất đi sẵn (しまう = cất vào + ておく - Bài 30)" },
      { word: "割れている (われている)", meaning: "Đang bị vỡ (cốc thủy tinh - Bài 29, tái xuất hiện!)" },
      { word: "破れている (やぶれている)", meaning: "Đang bị rách (túi mì - Bài 29, tái xuất hiện!)" },
      { word: "片づけようと思っていた", meaning: "Đang định sẽ dọn dẹp (Bài 30 + Bài 31 Thể ý chí!)" },
      { word: "慣れる (なれる)", meaning: "Quen với (đi với に - Bài 28/36)" },
      { word: "歓迎会をしよう (かんげいかいをしよう)", meaning: "Hãy mở tiệc chào mừng nào! (Thể ý chí Bài 31)" },
      { word: "気がつく (きがつく)", meaning: "Nhận ra, để ý thấy (Bài 36/37)" },
      { word: "続く (つづく)", meaning: "Kéo dài, nối tiếp dẫn tới (Bài 31)" },
      { word: "貼ってあった (はってあった)", meaning: "Đã được dán sẵn (Bài 30)" },
      { word: "立入禁止 (たちいりきんし)", meaning: "Cấm vào (Kanji biển báo Bài 33)" }
    ],
    grammarPoints: [
      "Tái sử dụng từ Chương 1: 聞こえた, 心配しないで, 閉まった, 落としてしまった, 丁寧, 準備しておく, 拾いながら.",
      "Mở rộng sang Bài 31 (Thể Ý chí): 片づけようと思っていた (đang tính dọn), 歓迎会をしよう (cùng mở tiệc nào!).",
      "Bài 26 Nhờ vả: 教えていただけませんか (Anh chỉ bảo giúp em được không ạ?).",
      "Bài 30 Kết quả sắp đặt: 『立入禁止』と書いた紙が貼ってあった (Tờ giấy ghi 'Cấm vào' đã được dán sẵn)."
    ],
    readingQuestions: [
      {
        q: "1. 第1話の最後の『ドン！』という大きい音の原因（げんいん：nguyên nhân）は何でしたか。",
        options: [
          "風で窓が閉まった音でした。",
          "健二さんがキッチンの棚のコップを落として割った音でした。",
          "春香さんが階段から落ちた音でした。",
          "キッチンの冷蔵庫が壊れた音でした。"
        ],
        answer: 1,
        explain: "Kenji thú nhận ở bếp tầng 2: 「ごめん、棚のコップを落としてしまったんだ。」"
      },
      {
        q: "2. 二階のキッチンの床（ゆか）はどうなっていましたか。",
        options: [
          "きれいに片づけてありました。",
          "水がたくさん落ちていました。",
          "ガラスのコップが割れていて、ラーメンの袋も破れていました。",
          "古い鍵がたくさん落ちていました。"
        ],
        answer: 2,
        explain: "Đoạn 3 mô tả: 「ガラスのコップが割れていたし、ラーメンの袋も破れていた！」"
      },
      {
        q: "3. 健二さんは今夜、何をしようと言いましたか。",
        options: [
          "三階の部屋を探そうと言いました。",
          "ミンさんの歓迎会をして、ラーメンを作ろうと言いました。",
          "管理人さんに連絡しようと言いました。",
          "コップを買いに行こうと言いました。"
        ],
        answer: 1,
        explain: "Kenji nói: 「今夜、歓迎会をしよう！おいしいラーメンを準備しておくよ！」"
      },
      {
        q: "4. ミンさんは割れたコップを拾いながら、何を見つけましたか。",
        options: [
          "もう一つの黒い鍵を見つけました。",
          "キッチンの奥に、上へ続く古い階段を見つけました。",
          "管理人さんの手紙を見つけました。",
          "新しいスマホを見つけました。"
        ],
        answer: 1,
        explain: "Đoạn cuối: 「キッチンの奥に、上へ続く古い階段が見える。」"
      },
      {
        q: "5. その古い階段の前には、どんな紙が貼ってありましたか。",
        options: [
          "『３０４号室』と書いた紙",
          "『準備中』と書いた紙",
          "『立入禁止』（Cấm vào）と書いた紙",
          "『故障中』（Đang hỏng）と書いた紙"
        ],
        answer: 2,
        explain: "Câu gần cuối: 「その階段の前には『立入禁止』と書いた紙が貼ってあったのだ。」"
      }
    ],
    vocabQuestions: [
      {
        q: "1. Trong Chương 2, hai động từ hư hỏng nào của Bài 29 xuất hiện cùng nhau trên sàn bếp?",
        options: [
          "壊れる (hỏng máy) & 折れる (gãy)",
          "割れる (vỡ cốc) & 破れる (rách túi)",
          "汚れる (bẩn) & 消える (tắt)",
          "外れる (tuột) & かかる (khóa)"
        ],
        answer: 1,
        explain: "ガラスのコップが割れていた (cốc vỡ) và ラーメンの袋も破れていた (túi mì bị rách)."
      },
      {
        q: "2. Chọn trợ từ đúng đi với động từ 「慣れます」 (quen với): 「日本の生活（　）まだ慣れていません」",
        options: ["を", "が", "に", "で"],
        answer: 2,
        explain: "慣れます luôn đi với trợ từ に (quen với môi trường/cuộc sống/công việc nào đó)."
      },
      {
        q: "3. Kenji nói: 「片づけようと思っていたんだけど...」. Cấu trúc 「Vようと思っていた」 (Bài 31) có nghĩa là gì?",
        options: [
          "Tôi đã dọn dẹp xong rồi",
          "Tôi bị bắt phải dọn dẹp",
          "Tôi đang định bụng sẽ dọn dẹp",
          "Tôi không thể dọn dẹp được"
        ],
        answer: 2,
        explain: "Thể ý chí (片づけよう) + と思っています/いた diễn tả dự định đang ấp ủ trong đầu của người nói."
      },
      {
        q: "4. Từ 「拾いながら」 trong Chương 2 ôn lại từ vựng nào của Chương 1?",
        options: ["捨てる (vứt)", "拾う (nhặt)", "探す (tìm)", "落とす (làm rơi)"],
        answer: 1,
        explain: "拾います (nhặt) kết hợp với ～ながら (vừa nhặt mảnh cốc vỡ vừa nhận ra...)."
      },
      {
        q: "5. Biển báo 「立入禁止（たちいりきんし）」 cực hay gặp ở Nhật có nghĩa là gì?",
        options: ["Cấm hút thuốc", "Cấm chụp ảnh", "Cấm phận sự miễn vào (Cấm vào)", "Lối thoát hiểm"],
        answer: 2,
        explain: "立入 (bước vào) + 禁止 (nghiêm cấm) = Khu vực cấm vào."
      }
    ]
  },
  {
    id: "ch_03",
    number: 3,
    titleJp: "第3話：真夜中のピアノと秘密の三階",
    titleVi: "Chương 3: Tiếng đàn Piano lúc nửa đêm và tầng ba bí mật",
    characters: "Minh, Haruka, Kenji",
    paragraphs: [
      "その夜、健二（けんじ）さんが作（つく）ってくれたラーメンはとてもおいしかった。楽しく話（はな）しながら食（た）べたので、少し寮（りょう）の生活（せいかつ）に慣（な）れた気（き）がした。",
      "しかし、夜中（よなか）の十二時（じゅうにじ）ごろ、ふと目（め）が覚（さ）めた。雨はもうやんでいたが、どこからか静（しず）かなピアノの音（おと）が聞（き）こえるのだ。",
      "「えっ、こんな遅（おそ）い時間（じかん）に、だれがピアノを弾（ひ）いているんだろう……？」",
      "部屋（へや）を出（で）て耳（みみ）を澄（す）ますと、音は二階のキッチンの奥（おく）——あの『立入禁止（たちいりきんし）』の階段（かいだん）の上から聞こえていた！しかも、階段の前のドアが少し開（あ）いている。",
      "「一人で行（い）かないほうがいいかもしれない。でも、確（たし）かめてみよう……」",
      "わたしはスマホのライトをつけながら、ゆっくり階段を上（のぼ）った。そこは狭（せま）い屋根裏（やねうら：gác mái）の廊下（ろうか）だった。そして、一番奥の古いドアには、本当（ほんとう）に『３０４』と書いてあったのだ！",
      "ドアの隙間（すきま）から中を見ると、なんと春香（はるか）さんが一人で古いピアノの前に座（すわ）っていた。彼女は一枚（いちまい）の古い写真（しゃしん）を見ながら、泣（な）きそうな顔（かお）をしていた。",
      "「春香さん……どうしてここにいるんですか。」",
      "わたしが声をかけると、春香さんはびっくりして振り返（かえ）った。\n「ミンさん！？誰にも見（み）つからないように、鍵（かぎ）を閉（し）めておいたはずなのに……！ごめんなさい、実はこの部屋には、誰にも言えない秘密（ひみつ）があるんです——」"
    ],
    summaryVi: "Tối hôm đó nhờ bữa mì Ramen vui vẻ của Kenji, Minh cảm thấy quen dần với cuộc sống ký túc xá. Thế nhưng khoảng 12 giờ đêm, Minh chợt tỉnh giấc vì nghe thấy tiếng đàn piano êm dịu vang lên. Lần theo âm thanh đến cầu thang 'Cấm vào' cuối bếp tầng 2, Minh thấy cánh cửa chặn cầu thang đang hé mở. Bật đèn điện thoại bước lên hành lang gác mái hẹp, Minh sững sờ thấy căn phòng cuối cùng thật sự mang số '304'! Qua khe cửa, Haruka đang ngồi một mình trước cây đàn piano cũ, nhìn một tấm ảnh xưa với gương mặt sắp khóc. Khi Minh lên tiếng hỏi, Haruka giật mình thú nhận: căn phòng này ẩn chứa một bí mật không thể nói với ai...",
    vocabList: [
      { word: "目が覚める (めがさめる)", meaning: "Tỉnh giấc (Tự động từ Bài 36/37)" },
      { word: "やむ (雨がやむ)", meaning: "Tạnh (mưa tạnh - Bài 29/32)" },
      { word: "遅い時間 (おそいじかん)", meaning: "Giờ khuya/muộn (Ôn Kanji 遅 Bài 26)" },
      { word: "行かないほうがいいかもしれない", meaning: "Có lẽ không nên đi thì hơn (Bài 32 Kết hợp!)" },
      { word: "確かめてみよう (たしかめてみよう)", meaning: "Hãy thử kiểm tra xem sao (Bài 40 てみます + Bài 31 Ý chí)" },
      { word: "泣きそうな顔 (なきそうなかお)", meaning: "Gương mặt trông như sắp khóc (Bài 43 ～そうです)" },
      { word: "見つからないように", meaning: "Để không bị ai phát hiện (Bài 27/29 見つかる + Bài 36 ように)" },
      { word: "閉めておいたはず", meaning: "Đáng lẽ tôi đã khóa sẵn rồi chứ (Bài 30 + Bài 46 はず)" }
    ],
    grammarPoints: [
      "Tái sử dụng từ Chương 1 & 2: 話しながら, 慣れた, 聞こえる, 立入禁止, 開いている, 書いてあった, どうして～んですか, 閉めておいた.",
      "Bài 32 Lời khuyên + Phỏng đoán: 一人で行かないほうがいいかもしれない (Có lẽ không nên đi một mình thì hơn).",
      "Bài 36 Mục đích phi ý chí: 誰にも見つからないように (Để không bị ai nhìn thấy)."
    ],
    readingQuestions: [
      {
        q: "1. 夜中の十二時ごろ、ミンさんはどうして目が覚めましたか。",
        options: [
          "雨の音がとても大きかったから。",
          "健二さんがキッチンで騒いでいたから。",
          "どこからか静かなピアノの音が聞こえたから。",
          "おなかが痛くなったから。"
        ],
        answer: 2,
        explain: "Đoạn 2: 「雨はもうやんでいたが、どこからか静かなピアノの音が聞こえるのだ。」"
      },
      {
        q: "2. 『立入禁止』の階段の上には何がありましたか。",
        options: [
          "管理人さんの寝室がありました。",
          "狭い屋根裏の廊下と、『３０４』と書いてある古いドアがありました。",
          "広い屋上（おくじょう）がありました。",
          "壊れたエアコンだけがありました。"
        ],
        answer: 1,
        explain: "Đoạn 6: 「そこは狭い屋根裏の廊下だった。そして、一番奥の古いドアには、本当に『３０４』と書いてあったのだ！」"
      },
      {
        q: "3. ３０４号室の中で、春香さんは何をしていましたか。",
        options: [
          "一人でラーメンを食べていました。",
          "古い本を探していました。",
          "古いピアノの前に座って、一枚の古い写真を見ていました。",
          "電話で管理人さんと話していました。"
        ],
        answer: 2,
        explain: "Đoạn 7: 「春香さんが一人で古いピアノの前に座っていた。彼女は一枚の古い写真を見ながら、泣きそうな顔をしていた。」"
      },
      {
        q: "4. ミンさんはどうして３０４号室まで入ることができましたか。",
        options: [
          "第1話の鍵をまだ持っていたから。",
          "階段の前のドアが少し開いていたから。",
          "健二さんにドアを開けてもらったから。",
          "窓から入ったから。"
        ],
        answer: 1,
        explain: "Đoạn 4: 「しかも、階段の前のドアが少し開いている。」 (Haruka tưởng đã khóa nhưng cửa vẫn hé mở)."
      },
      {
        q: "5. 春香さんは最後、ミンさんに何と言いましたか。",
        options: [
          "すぐ部屋へ帰れと怒りました。",
          "実はこの部屋には、誰にも言えない秘密があると言いました。",
          "ピアノを一緒に練習しようと言いました。",
          "明日この寮を出ると言いました。"
        ],
        answer: 1,
        explain: "Câu cuối: 「ごめんなさい、実はこの部屋には、誰にも言えない秘密があるんです——」"
      }
    ],
    vocabQuestions: [
      {
        q: "1. Trong câu 「雨はもうやんでいた」, động từ 「やむ」 có nghĩa là gì?",
        options: ["Mưa to hơn", "Mưa tạnh / ngừng rơi", "Bắt đầu mưa", "Có sấm chớp"],
        answer: 1,
        explain: "雨がやむ = mưa tạnh (từ vựng cực hay ra trong đề JLPT N4)."
      },
      {
        q: "2. Minh tự nhủ: 「一人で行かないほうがいいかもしれない」. Nghĩa chính xác của câu này là gì?",
        options: [
          "Nhất định tôi sẽ đi một mình",
          "Có lẽ không nên đi một mình thì hơn",
          "Tôi không thể đi một mình",
          "Tôi đã lỡ đi một mình mất rồi"
        ],
        answer: 1,
        explain: "Kết hợp ～ないほうがいい (không nên làm) + ～かもしれない (có lẽ) của Bài 32."
      },
      {
        q: "3. Cụm từ 「スマホのライトをつけながら」 dùng động từ 「つける」 (Tha động từ: bật điện/đèn). Tự động từ tương ứng ('đèn đang sáng') là gì?",
        options: ["消える", "つく", "開く", "閉まる"],
        answer: 1,
        explain: "電気がつく (đèn bật sáng - tự động từ) vs 電気をつける (bật đèn - tha động từ)."
      },
      {
        q: "4. Cụm 「泣きそうな顔」 (Bài 43) có nghĩa là gì?",
        options: [
          "Gương mặt nghe nói đã khóc",
          "Gương mặt trông có vẻ sắp bật khóc",
          "Gương mặt khóc quá nhiều",
          "Gương mặt không thể khóc"
        ],
        answer: 1,
        explain: "V(bỏ ます) + そうです = trông có vẻ sắp sửa xảy ra (泣きます → 泣きそう: trông sắp khóc)."
      },
      {
        q: "5. Haruka nói 「誰にも見つからないように」. Động từ 「見つかる」 khác 「見つける」 thế nào?",
        options: [
          "見つかる là Tự động từ (bị phát hiện / được tìm thấy); 見つける là Tha động từ (tìm thấy)",
          "見つかる là Tha động từ; 見つける là Tự động từ",
          "Hai từ giống hệt nhau hoàn toàn",
          "見つかる nghĩa là làm mất"
        ],
        answer: 0,
        explain: "見つからない = không bị phát hiện (Tự động từ, đi với ように của Bài 36)."
      }
    ]
  }
];

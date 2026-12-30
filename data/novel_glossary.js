// Từ điển tra nhanh khi di chuột (hover tooltip) cho Tiểu thuyết 『桜寮の不思議な鍵』 & Câu chuyện 20 từ/ngày
// Hàm annotateJapaneseHtml() tách các từ dài nhất trước, bọc <ruby> furigana và gắn data-* để hiển thị tooltip tiếng Việt + cách đọc.

export const NOVEL_GLOSSARY = [
  // === CỤM TỪ & ĐỘNG TỪ CHƯƠNG 1 ===
  { surface: "四月", reading: "しがつ", romaji: "shigatsu", meaning: "Tháng Tư", note: "Thời gian" },
  { surface: "東京", reading: "とうきょう", romaji: "toukyou", meaning: "Tokyo (thủ đô Nhật Bản)", note: "Địa danh" },
  { surface: "朝から", reading: "あさから", romaji: "asa kara", meaning: "Từ buổi sáng", note: "Trạng ngữ" },
  { surface: "冷たい", reading: "つめたい", romaji: "tsumetai", meaning: "Lạnh (sờ vào/thời tiết ẩm)", note: "Tính từ い" },
  { surface: "降っていた", reading: "ふっていた", romaji: "futte ita", meaning: "Đang rơi (mưa/tuyết)", note: "Thể quá khứ tiếp diễn của 降ります" },
  { surface: "雨", reading: "あめ", romaji: "ame", meaning: "Cơn mưa", note: "Danh từ" },
  { surface: "わたし", reading: "わたし", romaji: "watashi", meaning: "Tôi", note: "Đại từ" },
  { surface: "重い", reading: "おもい", romaji: "omoi", meaning: "Nặng", note: "Tính từ い" },
  { surface: "荷物", reading: "にもつ", romaji: "nimotsu", meaning: "Hành lý, đồ đạc", note: "Danh từ" },
  { surface: "持ちながら", reading: "もちながら", romaji: "mochinagara", meaning: "Vừa xách/mang vừa...", note: "Bài 28: V(bỏ ます)＋ながら" },
  { surface: "桜寮", reading: "さくらりょう", romaji: "sakuraryou", meaning: "Ký túc xá Sakura", note: "Địa danh trong truyện" },
  { surface: "の前で", reading: "のまえで", romaji: "no mae de", meaning: "Ở phía trước...", note: "Cụm giới từ" },
  { surface: "困っていた", reading: "こまっていた", romaji: "komatte ita", meaning: "Đang gặp rắc rối/bối rối", note: "Quá khứ tiếp diễn của 困ります" },
  { surface: "ドア", reading: "ドア", romaji: "doa", meaning: "Cánh cửa", note: "Từ vay mượn" },
  { surface: "閉まっている", reading: "しまっている", romaji: "shimatte iru", meaning: "Đang đóng", note: "Bài 29: Tự động từ＋ている" },
  { surface: "管理人室", reading: "かんりにんしつ", romaji: "kanrininshitsu", meaning: "Phòng người quản lý", note: "Danh từ ghép" },
  { surface: "管理人", reading: "かんりにん", romaji: "kanrinin", meaning: "Người quản lý (KTX/tòa nhà)", note: "Danh từ" },
  { surface: "電気", reading: "でんき", romaji: "denki", meaning: "Đèn, điện", note: "Danh từ" },
  { surface: "消えている", reading: "きえている", romaji: "kiete iru", meaning: "Đang tắt", note: "Bài 29: Tự động từ＋ている" },
  { surface: "のだ", reading: "のだ", romaji: "noda", meaning: "Là vì... (nhấn mạnh văn viết)", note: "Bài 26: dạng văn viết của んです" },
  { surface: "すみません", reading: "すみません", romaji: "sumimasen", meaning: "Xin lỗi / Làm ơn cho hỏi", note: "Giao tiếp" },
  { surface: "だれか", reading: "だれか", romaji: "dareka", meaning: "Có ai đó", note: "Đại từ bất định" },
  { surface: "いませんか", reading: "いませんか", romaji: "imasen ka", meaning: "Có ai ở đây không?", note: "Câu hỏi lịch sự" },
  { surface: "今日から", reading: "きょうから", romaji: "kyou kara", meaning: "Từ hôm nay", note: "Trạng ngữ" },
  { surface: "今日", reading: "きょう", romaji: "kyou", meaning: "Hôm nay", note: "Danh từ" },
  { surface: "住む", reading: "すむ", romaji: "sumu", meaning: "Sống, cư trú", note: "Động từ Nhóm I" },
  { surface: "しばらく", reading: "しばらく", romaji: "shibaraku", meaning: "Một lát, một hồi", note: "Phó từ (Bài 28)" },
  { surface: "待っていた", reading: "まっていた", romaji: "matte ita", meaning: "Đã đứng đợi", note: "Quá khứ tiếp diễn của 待ちます" },
  { surface: "中から", reading: "なかから", romaji: "naka kara", meaning: "Từ bên trong", note: "Cụm giới từ" },
  { surface: "聞こえない", reading: "きこえない", romaji: "kikoenai", meaning: "Không nghe thấy vọng ra", note: "Bài 27: tự động từ giác quan" },
  { surface: "聞こえた", reading: "きこえた", romaji: "kikoeta", meaning: "Đã nghe thấy (vọng vào tai)", note: "Bài 27: quá khứ thông thường" },
  { surface: "聞こえていた", reading: "きこえていた", romaji: "kikoete ita", meaning: "Đang vọng tới tai", note: "Bài 27" },
  { surface: "聞こえる", reading: "きこえる", romaji: "kikoeru", meaning: "Nghe thấy (tự nhiên vọng vào tai)", note: "Bài 27" },
  { surface: "時計", reading: "とけい", romaji: "tokei", meaning: "Đồng hồ", note: "Danh từ" },
  { surface: "見ると", reading: "みると", romaji: "miru to", meaning: "Khi nhìn vào...", note: "Cấu trúc と" },
  { surface: "約束", reading: "やくそく", romaji: "yakusoku", meaning: "Lời hứa, cuộc hẹn", note: "Danh từ" },
  { surface: "十時", reading: "じゅうじ", romaji: "juuji", meaning: "10 giờ", note: "Thời gian" },
  { surface: "間に合った", reading: "まにあった", romaji: "maniatta", meaning: "Đã kịp giờ (đi với に)", note: "Bài 26: quá khứ của 間に合います" },
  { surface: "変", reading: "へん", romaji: "hen", meaning: "Lạ lùng, kỳ quặc", note: "Tính từ な" },
  { surface: "思った", reading: "おもった", romaji: "omotta", meaning: "Đã nghĩ", note: "Quá khứ của 思います" },
  { surface: "連絡したかった", reading: "れんらくしたかった", romaji: "renraku shitakatta", meaning: "Đã muốn liên lạc", note: "Bài 26 + ～たい" },
  { surface: "なんと", reading: "なんと", romaji: "nanto", meaning: "Thật bất ngờ / Thế mà", note: "Phó từ cảm thán" },
  { surface: "スマホ", reading: "すまほ", romaji: "sumaho", meaning: "Điện thoại thông minh", note: "Từ vay mượn" },
  { surface: "電池", reading: "でんち", romaji: "denchi", meaning: "Pin (điện thoại, đồng hồ)", note: "Danh từ" },
  { surface: "切れてしまった", reading: "きれてしまった", romaji: "kirete shimatta", meaning: "Lỡ bị hết sạch mất rồi!", note: "Bài 29: ～てしまう" },
  { surface: "どうしよう", reading: "どうしよう", romaji: "doushiyou", meaning: "Làm sao bây giờ!", note: "Khẩu ngữ (thể ý chí)" },
  { surface: "本当に", reading: "ほんとうに", romaji: "hontou ni", meaning: "Thật sự, quả thật", note: "Phó từ" },
  { surface: "心配", reading: "しんぱい", romaji: "shinpai", meaning: "Lo lắng", note: "Tính từ な (Bài 27)" },
  { surface: "その時", reading: "そのとき", romaji: "sono toki", meaning: "Ngay lúc đó", note: "Liên kết thời gian" },
  { surface: "うしろから", reading: "うしろから", romaji: "ushiro kara", meaning: "Từ phía sau", note: "Phương hướng" },
  { surface: "きれいな", reading: "きれいな", romaji: "kirei na", meaning: "Đẹp, trong trẻo", note: "Tính từ な ngoại lệ!" },
  { surface: "もしかして", reading: "もしかして", romaji: "moshikashite", meaning: "Có lẽ nào / Chẳng nhẽ", note: "Phó từ phỏng đoán" },
  { surface: "新しい", reading: "あたらしい", romaji: "atarashii", meaning: "Mới", note: "Tính từ い" },
  { surface: "留学生", reading: "りゅうがくせい", romaji: "ryuugakusei", meaning: "Du học sinh", note: "Danh từ" },
  { surface: "振り返ると", reading: "ふりかえると", romaji: "furikaeru to", meaning: "Khi ngoảnh lại nhìn", note: "Động từ ghép" },
  { surface: "振り返った", reading: "ふりかえった", romaji: "furikaetta", meaning: "Đã ngoảnh đầu lại", note: "Động từ ghép" },
  { surface: "白い", reading: "しろい", romaji: "shiroi", meaning: "Màu trắng", note: "Tính từ い" },
  { surface: "かさ", reading: "かさ", romaji: "kasa", meaning: "Chiếc ô (dù)", note: "Kanji: 傘" },
  { surface: "持った", reading: "もった", romaji: "motta", meaning: "Đang cầm", note: "Từ 持ちます" },
  { surface: "女の子", reading: "おんなのこ", romaji: "onna no ko", meaning: "Cô gái, bé gái", note: "Danh từ" },
  { surface: "立っていた", reading: "たっていた", romaji: "tatte ita", meaning: "Đang đứng", note: "Từ 立ちます" },
  { surface: "彼女", reading: "かのじょ", romaji: "kanojo", meaning: "Cô ấy (hoặc bạn gái)", note: "Đại từ" },
  { surface: "丁寧に", reading: "ていねいに", romaji: "teinei ni", meaning: "Một cách lịch sự, lễ phép", note: "Bài 28" },
  { surface: "おじぎをした", reading: "おじぎをした", romaji: "ojigi o shita", meaning: "Đã cúi đầu chào", note: "Văn hóa Nhật" },
  { surface: "二年生", reading: "にねんせい", romaji: "ninensei", meaning: "Sinh viên năm hai", note: "Danh từ" },
  { surface: "春香", reading: "はるか", romaji: "haruka", meaning: "Haruka (tên nhân vật)", note: "Tên riêng" },
  { surface: "急に", reading: "きゅうに", romaji: "kyuu ni", meaning: "Đột nhiên, bất ngờ", note: "Phó từ" },
  { surface: "都合が悪くなったんです", reading: "つごうがわるくなったんです", romaji: "tsugou ga waruku natta n desu", meaning: "Chuyện là đột xuất bị bận mất ạ", note: "Bài 26: 都合 + んです" },
  { surface: "部屋", reading: "へや", romaji: "heya", meaning: "Căn phòng", note: "Danh từ" },
  { surface: "準備しておきました", reading: "じゅんびしておきました", romaji: "junbi shite okimashita", meaning: "Đã chuẩn bị sẵn trước rồi", note: "Bài 30: ～ておきます" },
  { surface: "遅れて", reading: "おくれて", romaji: "okurete", meaning: "Đến trễ/muộn", note: "Bài 26: Kanji 遅" },
  { surface: "よかった", reading: "よかった", romaji: "yokatta", meaning: "May quá! Tốt quá rồi!", note: "Từ いい" },
  { surface: "助かりました", reading: "たすかりました", romaji: "tasukarimashita", meaning: "Đỡ cho tôi quá / Cảm ơn đã cứu giúp!", note: "Giao tiếp thực tế" },
  { surface: "ポケット", reading: "ぽけっと", romaji: "poketto", meaning: "Túi áo/túi quần", note: "Từ vay mượn" },
  { surface: "出した", reading: "だした", romaji: "dashita", meaning: "Lấy ra, rút ra", note: "Tha động từ 出します" },
  { surface: "もう一つ", reading: "もうひとつ", romaji: "mou hitotsu", meaning: "Thêm một cái nữa", note: "Số đếm" },
  { surface: "古くて", reading: "ふるくて", romaji: "furukute", meaning: "Cũ và...", note: "Nối tính từ い" },
  { surface: "古い", reading: "ふるい", romaji: "furui", meaning: "Cũ, cổ", note: "Tính từ い" },
  { surface: "黒い", reading: "くろい", romaji: "kuroi", meaning: "Màu đen", note: "Tính từ い" },
  { surface: "鍵", reading: "かぎ", romaji: "kagi", meaning: "Chìa khóa", note: "Danh từ" },
  { surface: "落ちた", reading: "おちた", romaji: "ochita", meaning: "Đã rơi xuống", note: "Bài 29: Tự động từ 落ちます" },
  { surface: "すぐ", reading: "すぐ", romaji: "sugu", meaning: "Ngay lập tức", note: "Phó từ" },
  { surface: "拾った", reading: "ひろった", romaji: "hirotta", meaning: "Đã nhặt lên", note: "Bài 26: Kanji 拾" },
  { surface: "小さく", reading: "ちいさく", romaji: "chiisaku", meaning: "Nhỏ (bổ nghĩa cho động từ)", note: "Từ 小さい" },
  { surface: "書いてあった", reading: "かいてあった", romaji: "kaite atta", meaning: "Có ghi/khắc sẵn", note: "Bài 30: Tha động từ＋てある" },
  { surface: "落としました", reading: "おとしました", romaji: "otoshimashita", meaning: "Đã đánh rơi", note: "Bài 29: Tha động từ 落とします" },
  { surface: "しかし", reading: "しかし", romaji: "shikashi", meaning: "Tuy nhiên, nhưng mà", note: "Liên từ" },
  { surface: "瞬間", reading: "しゅんかん", romaji: "shunkan", meaning: "Khoảnh khắc, giây phút", note: "Danh từ" },
  { surface: "顔色", reading: "かおいろ", romaji: "kaoiro", meaning: "Sắc mặt", note: "Danh từ" },
  { surface: "変わった", reading: "かわった", romaji: "kawatta", meaning: "Đã thay đổi (tự động từ)", note: "Tự động từ 変わります" },
  { surface: "二階", reading: "にかい", romaji: "nikai", meaning: "Tầng 2", note: "Tầng lầu" },
  { surface: "までしかありません", reading: "までしかありません", romaji: "made shika arimasen", meaning: "Chỉ có đến ... mà thôi", note: "Bài 27: ～しか＋phủ định" },
  { surface: "号室", reading: "ごうしつ", romaji: "goushitsu", meaning: "Phòng số...", note: "Đếm số phòng" },
  { surface: "どこにもないんです", reading: "どこにもないんです", romaji: "doko ni mo nai n desu", meaning: "Chẳng tồn tại ở đâu cả đâu!", note: "Bài 26 + phủ định hoàn toàn" },
  { surface: "上のほうから", reading: "うえのほうから", romaji: "ue no hou kara", meaning: "Từ phía trên", note: "Phương hướng" },
  { surface: "何か", reading: "なにか", romaji: "nanika", meaning: "Cái gì đó", note: "Đại từ bất định" },
  { surface: "壊れる", reading: "こわれる", romaji: "kowareru", meaning: "Bị hỏng, vỡ", note: "Bài 29: Tự động từ" },
  { surface: "大きい", reading: "おおきい", romaji: "ookii", meaning: "To, lớn", note: "Tính từ い" },
  { surface: "音", reading: "おと", romaji: "oto", meaning: "Âm thanh, tiếng động", note: "Khác 声 (giọng nói)" },
  { surface: "声", reading: "こえ", romaji: "koe", meaning: "Giọng nói", note: "Khác 音 (âm thanh đồ vật)" },

  // === CHƯƠNG 2 ===
  { surface: "急いで", reading: "いそいで", romaji: "isoide", meaning: "Vội vàng, khẩn trương", note: "Từ 急ぎます" },
  { surface: "開けて", reading: "あけて", romaji: "akete", meaning: "Mở ra (tha động từ)", note: "Từ 開けます" },
  { surface: "走った", reading: "はしった", romaji: "hashitta", meaning: "Đã chạy", note: "Từ 走ります" },
  { surface: "しまっておいた", reading: "しまっておいた", romaji: "shimatte oita", meaning: "Đã cất sẵn vào", note: "Bài 30: しまう (cất) + ておく" },
  { surface: "心配しないでください", reading: "しんぱいしないでください", romaji: "shinpai shinaide kudasai", meaning: "Xin đừng lo lắng", note: "Bài 27" },
  { surface: "たぶん", reading: "たぶん", romaji: "tabun", meaning: "Có lẽ, chắc là", note: "Phó từ" },
  { surface: "風", reading: "かぜ", romaji: "kaze", meaning: "Cơn gió", note: "Danh từ" },
  { surface: "窓", reading: "まど", romaji: "mado", meaning: "Cửa sổ", note: "Danh từ" },
  { surface: "閉まった", reading: "しまった", romaji: "shimatta", meaning: "Đã sập đóng lại", note: "Bài 29: Tự động từ" },
  { surface: "震えていた", reading: "ふるえていた", romaji: "furuete ita", meaning: "Đang run lên", note: "Động từ" },
  { surface: "キッチン", reading: "きっちん", romaji: "kicchin", meaning: "Nhà bếp", note: "Từ vay mượn" },
  { surface: "着くと", reading: "つくと", romaji: "tsuku to", meaning: "Khi vừa đến nơi", note: "Từ 着きます" },
  { surface: "背が高い", reading: "せがたかい", romaji: "se ga takai", meaning: "Cao (chiều cao cơ thể)", note: "Cụm miêu tả" },
  { surface: "学生", reading: "がくせい", romaji: "gakusei", meaning: "Học sinh, sinh viên", note: "Danh từ" },
  { surface: "床", reading: "ゆか", romaji: "yuka", meaning: "Sàn nhà", note: "Danh từ" },
  { surface: "座っていた", reading: "すわっていた", romaji: "suwatte ita", meaning: "Đang ngồi", note: "Từ 座ります" },
  { surface: "ガラス", reading: "がらす", romaji: "garasu", meaning: "Thủy tinh, kính", note: "Từ vay mượn" },
  { surface: "コップ", reading: "こっぷ", romaji: "koppu", meaning: "Cái cốc/ly", note: "Từ vay mượn" },
  { surface: "割れていた", reading: "われていた", romaji: "warete ita", meaning: "Đang bị vỡ (kính/cốc)", note: "Bài 29: Tự động từ" },
  { surface: "割れた", reading: "われた", romaji: "wareta", meaning: "Bị vỡ", note: "Bài 29" },
  { surface: "ラーメン", reading: "らーめん", romaji: "raamen", meaning: "Mì Ramen", note: "Ẩm thực Nhật" },
  { surface: "袋", reading: "ふくろ", romaji: "fukuro", meaning: "Cái túi, bao gói", note: "Danh từ" },
  { surface: "破れていた", reading: "やぶれていた", romaji: "yaburete ita", meaning: "Đang bị rách", note: "Bài 29: Tự động từ" },
  { surface: "ごめん", reading: "ごめん", romaji: "gomen", meaning: "Xin lỗi nhé (thân mật)", note: "Khẩu ngữ" },
  { surface: "棚", reading: "たな", romaji: "tana", meaning: "Cái kệ, giá để đồ", note: "Danh từ" },
  { surface: "落としてしまった", reading: "おとしてしまった", romaji: "otoshite shimatta", meaning: "Lỡ làm rơi mất rồi", note: "Bài 29: ～てしまう" },
  { surface: "片づけようと思っていた", reading: "かたづけようとおもっていた", romaji: "katazukeyou to omotte ita", meaning: "Đang định sẽ dọn gọn lại", note: "Bài 30 + Bài 31 (Thể Ý chí)" },
  { surface: "ため息", reading: "ためいき", romaji: "tameiki", meaning: "Tiếng thở dài", note: "ため息をつく = thở dài" },
  { surface: "健二", reading: "けんじ", romaji: "kenji", meaning: "Kenji (tên nhân vật)", note: "Tên riêng" },
  { surface: "散らかした", reading: "ちらかした", romaji: "chirakashita", meaning: "Làm bừa bộn", note: "Trái nghĩa: 片づけます" },
  { surface: "怪我", reading: "けが", romaji: "kega", meaning: "Vết thương, chấn thương", note: "Danh từ" },
  { surface: "笑いながら", reading: "わらいながら", romaji: "warainagara", meaning: "Vừa cười vừa...", note: "Bài 28: ～ながら" },
  { surface: "立ち上がった", reading: "たちあがった", romaji: "tachiagatta", meaning: "Đứng bật dậy", note: "Động từ ghép" },
  { surface: "大丈夫", reading: "だいじょうぶ", romaji: "daijoubu", meaning: "Không sao đâu, ổn mà", note: "Tính từ な" },
  { surface: "ベトナム", reading: "べとなむ", romaji: "betonamu", meaning: "Việt Nam", note: "Quốc gia" },
  { surface: "生活", reading: "せいかつ", romaji: "seikatsu", meaning: "Cuộc sống, sinh hoạt", note: "Danh từ" },
  { surface: "慣れていません", reading: "なれていません", romaji: "narete imasen", meaning: "Chưa quen với (đi với に)", note: "Bài 28/36: 慣れます" },
  { surface: "慣れた", reading: "なれた", romaji: "nareta", meaning: "Đã quen với", note: "Từ 慣れます" },
  { surface: "教えていただけませんか", reading: "おしえていただけませんか", romaji: "oshiete itadakemasen ka", meaning: "Chỉ dạy giúp em được không ạ?", note: "Bài 26: nhờ vả lịch sự" },
  { surface: "挨拶", reading: "あいさつ", romaji: "aisatsu", meaning: "Chào hỏi", note: "Danh từ / Động từ III" },
  { surface: "今夜", reading: "こんや", romaji: "konya", meaning: "Tối nay", note: "Thời gian" },
  { surface: "歓迎会", reading: "かんげいかい", romaji: "kangeikai", meaning: "Tiệc chào mừng", note: "Danh từ" },
  { surface: "準備しておく", reading: "じゅんびしておく", romaji: "junbi shite oku", meaning: "Chuẩn bị sẵn trước", note: "Bài 30" },
  { surface: "拾いながら", reading: "ひろいながら", romaji: "hiroinagara", meaning: "Vừa nhặt vừa...", note: "Bài 28: ～ながら" },
  { surface: "気がついた", reading: "きがついた", romaji: "ki ga tsuita", meaning: "Đã nhận ra, để ý thấy", note: "Cụm động từ" },
  { surface: "奥", reading: "おく", romaji: "oku", meaning: "Phía sâu bên trong", note: "Danh từ" },
  { surface: "続く", reading: "つづく", romaji: "tsuzuku", meaning: "Nối dài, dẫn tiếp tới", note: "Tự động từ" },
  { surface: "階段", reading: "かいだん", romaji: "kaidan", meaning: "Cầu thang", note: "Danh từ" },
  { surface: "見える", reading: "みえる", romaji: "mieru", meaning: "Nhìn thấy được", note: "Bài 27" },
  { surface: "立入禁止", reading: "たちいりきんし", romaji: "tachiiri kinshi", meaning: "Cấm phận sự miễn vào", note: "Biển báo N4 (Bài 33)" },
  { surface: "紙", reading: "かみ", romaji: "kami", meaning: "Tờ giấy", note: "Danh từ" },
  { surface: "貼ってあった", reading: "はってあった", romaji: "hatte atta", meaning: "Đã được dán sẵn", note: "Bài 30: ～てある" },
  { surface: "はず", reading: "はず", romaji: "hazu", meaning: "Đáng lẽ ra là / chắc hẳn là", note: "Bài 46" },

  // === CHƯƠNG 3 ===
  { surface: "作ってくれた", reading: "つくってくれた", romaji: "tsukutte kureta", meaning: "Đã làm (nấu) cho tôi", note: "N5 Bài 24: ～てくれます" },
  { surface: "おいしかった", reading: "おいしかった", romaji: "oishikatta", meaning: "Rất ngon", note: "Quá khứ của おいしい" },
  { surface: "楽しく", reading: "たのしく", romaji: "tanoshiku", meaning: "Một cách vui vẻ", note: "Từ 楽しい" },
  { surface: "話しながら", reading: "はなしながら", romaji: "hanashinagara", meaning: "Vừa nói chuyện vừa...", note: "Bài 28" },
  { surface: "食べた", reading: "たべた", romaji: "tabeta", meaning: "Đã ăn", note: "Từ 食べます" },
  { surface: "夜中", reading: "よなか", romaji: "yonaka", meaning: "Nửa đêm", note: "Thời gian" },
  { surface: "十二時", reading: "じゅうにじ", romaji: "juuniji", meaning: "12 giờ", note: "Thời gian" },
  { surface: "ふと", reading: "ふと", romaji: "futo", meaning: "Chợt, bỗng nhiên", note: "Phó từ" },
  { surface: "目が覚めた", reading: "めがさめた", romaji: "me ga sameta", meaning: "Tỉnh giấc", note: "Cụm động từ" },
  { surface: "やんでいた", reading: "やんでいた", romaji: "yande ita", meaning: "Đã tạnh rồi (mưa)", note: "Từ やみます" },
  { surface: "静かな", reading: "しずかな", romaji: "shizuka na", meaning: "Yên tĩnh, êm dịu", note: "Tính từ な" },
  { surface: "ピアノ", reading: "ぴあの", romaji: "piano", meaning: "Đàn piano", note: "Từ vay mượn" },
  { surface: "遅い", reading: "おそい", romaji: "osoi", meaning: "Muộn, khuya, chậm", note: "Kanji 遅" },
  { surface: "時間", reading: "じかん", romaji: "jikan", meaning: "Thời gian, giờ giấc", note: "Danh từ" },
  { surface: "弾いている", reading: "ひいている", romaji: "hiite iru", meaning: "Đang chơi (đàn piano/guitar)", note: "Từ 弾きます" },
  { surface: "部屋を出て", reading: "へやをでて", romaji: "heya o dete", meaning: "Bước ra khỏi phòng", note: "Rời nơi đi dùng を" },
  { surface: "耳を澄ます", reading: "みみをすます", romaji: "mimi o sumasu", meaning: "Lắng tai nghe kỹ", note: "Thành ngữ hay" },
  { surface: "しかも", reading: "しかも", romaji: "shikamo", meaning: "Hơn nữa, vả lại", note: "Liên từ" },
  { surface: "開いている", reading: "あいている", romaji: "aite iru", meaning: "Đang mở (tự động từ)", note: "Bài 29" },
  { surface: "行かないほうがいい", reading: "いかないほうがいい", romaji: "ikanai hou ga ii", meaning: "Không nên đi thì hơn", note: "Bài 32: lời khuyên" },
  { surface: "かもしれない", reading: "かもしれない", romaji: "kamoshirenai", meaning: "Có lẽ là (~50%)", note: "Bài 32: suy đoán" },
  { surface: "確かめてみよう", reading: "たしかめてみよう", romaji: "tashikamete miyou", meaning: "Thử kiểm chứng xem sao", note: "Bài 40 てみます + Bài 31 Ý chí" },
  { surface: "ライト", reading: "らいと", romaji: "raito", meaning: "Đèn pin, ánh đèn", note: "Từ vay mượn" },
  { surface: "つけながら", reading: "つけながら", romaji: "tsukenagara", meaning: "Vừa bật đèn vừa...", note: "Bài 28" },
  { surface: "ゆっくり", reading: "ゆっくり", romaji: "yukkuri", meaning: "Từ từ, chậm rãi", note: "Phó từ" },
  { surface: "上った", reading: "のぼった", romaji: "nobotta", meaning: "Đã bước lên / leo lên", note: "Từ 上ります" },
  { surface: "狭い", reading: "せまい", romaji: "semai", meaning: "Hẹp, chật", note: "Tính từ い" },
  { surface: "屋根裏", reading: "やねうら", romaji: "yaneura", meaning: "Gác mái, áp mái", note: "Từ mở rộng" },
  { surface: "廊下", reading: "ろうか", romaji: "rouka", meaning: "Hành lang", note: "Danh từ" },
  { surface: "一番奥", reading: "いちばんおく", romaji: "ichiban oku", meaning: "Trong cùng, cuối cùng", note: "Cụm từ" },
  { surface: "隙間", reading: "すきま", romaji: "sukima", meaning: "Khe hở", note: "Danh từ" },
  { surface: "一枚", reading: "いちまい", romaji: "ichimai", meaning: "Một tấm/tờ (vật mỏng)", note: "Lượng từ" },
  { surface: "写真", reading: "しゃしん", romaji: "shashin", meaning: "Tấm ảnh", note: "Danh từ" },
  { surface: "見ながら", reading: "みながら", romaji: "minagara", meaning: "Vừa nhìn vừa...", note: "Bài 28" },
  { surface: "泣きそうな", reading: "なきそうな", romaji: "nakisou na", meaning: "Trông có vẻ sắp khóc", note: "Bài 43: ～そうです" },
  { surface: "顔", reading: "かお", romaji: "kao", meaning: "Gương mặt", note: "Danh từ" },
  { surface: "声をかける", reading: "こえをかける", romaji: "koe o kakeru", meaning: "Bắt chuyện, gọi với lên tiếng", note: "Cụm giao tiếp hay" },
  { surface: "びっくりして", reading: "びっくりして", romaji: "bikkuri shite", meaning: "Giật mình, ngạc nhiên", note: "Từ びっくりします" },
  { surface: "見つからないように", reading: "みつからないように", romaji: "mitsukaranai you ni", meaning: "Để không bị ai phát hiện", note: "Bài 36: ～ように" },
  { surface: "閉めておいた", reading: "しめておいた", romaji: "shimete oita", meaning: "Đã đóng/khóa sẵn rồi", note: "Bài 30" },
  { surface: "実は", reading: "じつは", romaji: "jitsu wa", meaning: "Sự thật là / Thú thật là", note: "Phó từ" },
  { surface: "秘密", reading: "ひみつ", romaji: "himitsu", meaning: "Bí mật", note: "Danh từ" },
  { surface: "誰にも言えない", reading: "だれにもいえない", romaji: "dare ni mo ienai", meaning: "Không thể nói với bất kỳ ai", note: "Bài 27: thể khả năng phủ định" },
  { surface: "寮", reading: "りょう", romaji: "ryou", meaning: "Ký túc xá", note: "Danh từ" },
  { surface: "学校", reading: "がっこう", romaji: "gakkou", meaning: "Trường học", note: "Danh từ" },
  { surface: "停電", reading: "ていでん", romaji: "teiden", meaning: "Mất điện", note: "Danh từ" },
  { surface: "吹き込んで", reading: "ふきこんで", romaji: "fukikonde", meaning: "Thổi tạt vào trong", note: "Động từ ghép" },
  { surface: "カーテン", reading: "かーてん", romaji: "kaaten", meaning: "Rèm cửa", note: "Từ vay mượn" },
  { surface: "あわてて", reading: "あわてて", romaji: "awatete", meaning: "Cuống quýt, hấp tấp", note: "Động từ" },
  { surface: "上着", reading: "うわぎ", romaji: "uwagi", meaning: "Áo khoác ngoài", note: "Danh từ" },
  { surface: "ボタン", reading: "ぼたん", romaji: "botan", meaning: "Cúc áo / nút bấm", note: "Từ vay mượn" },
  { surface: "紙袋", reading: "かみぶくろ", romaji: "kamibukuro", meaning: "Túi giấy", note: "Danh từ" },
  { surface: "台所", reading: "だいどころ", romaji: "daidokoro", meaning: "Nhà bếp", note: "Danh từ" },
  { surface: "椅子", reading: "いす", romaji: "isu", meaning: "Cái ghế", note: "Danh từ" },
  { surface: "エアコン", reading: "えあこん", romaji: "eakon", meaning: "Máy điều hòa", note: "Từ vay mượn" },
  { surface: "修理", reading: "しゅうり", romaji: "shuuri", meaning: "Sự sửa chữa", note: "Danh từ / Động từ III" },
  { surface: "机", reading: "つくえ", romaji: "tsukue", meaning: "Cái bàn", note: "Danh từ" },
  { surface: "本棚", reading: "ほんだな", romaji: "hondana", meaning: "Giá sách", note: "Danh từ" },
  { surface: "玄関", reading: "げんかん", romaji: "genkan", meaning: "Sảnh trước cửa nhà Nhật", note: "Văn hóa Nhật" },
  { surface: "飲み物", reading: "のみもの", romaji: "nomimono", meaning: "Đồ uống", note: "Danh từ" },
  { surface: "敬語", reading: "けいご", romaji: "keigo", meaning: "Kính ngữ", note: "Bài 49–50" },
  { surface: "お菓子", reading: "おかし", romaji: "okashi", meaning: "Bánh kẹo", note: "Danh từ" },
  { surface: "気持ちがいい", reading: "きもちがいい", romaji: "kimochi ga ii", meaning: "Cảm giác dễ chịu, sảng khoái", note: "Cụm từ" },
  { surface: "傘", reading: "かさ", romaji: "kasa", meaning: "Chiếc ô (dù)", note: "Danh từ" },
  { surface: "笑顔", reading: "えがお", romaji: "egao", meaning: "Gương mặt tươi cười", note: "Danh từ" },
  { surface: "態度", reading: "たいど", romaji: "taido", meaning: "Thái độ", note: "Danh từ" },
  { surface: "雰囲気", reading: "ふんいき", romaji: "fun'iki", meaning: "Bầu không khí", note: "Hay đọc nhầm thành ふいんき!" },
  { surface: "目標", reading: "もくひょう", romaji: "mokuhyou", meaning: "Mục tiêu", note: "Danh từ" },
  { surface: "専門学校", reading: "せんもんがっこう", romaji: "senmon gakkou", meaning: "Trường chuyên môn/cao đẳng nghề", note: "Danh từ" },
  { surface: "達成感", reading: "たっせいかん", romaji: "tasseikan", meaning: "Cảm giác chinh phục thành công", note: "Danh từ" },
  { surface: "拍手", reading: "はくしゅ", romaji: "hakushu", meaning: "Tiếng vỗ tay", note: "Danh từ" },
  { surface: "堂々と", reading: "どうどうと", romaji: "doudou to", meaning: "Đường hoàng, tự tin", note: "Phó từ" },
  { surface: "緊張", reading: "きんちょう", romaji: "kinchou", meaning: "Căng thẳng, hồi hộp", note: "Danh từ / Động từ III" },
  { surface: "原稿", reading: "げんこう", romaji: "genkou", meaning: "Bản thảo bài phát biểu", note: "Danh từ" },
  { surface: "支店", reading: "してん", romaji: "shiten", meaning: "Chi nhánh", note: "Danh từ" },
  { surface: "変更", reading: "へんこう", romaji: "henkou", meaning: "Sự thay đổi (lịch trình)", note: "Danh từ / Động từ III" },
  { surface: "正直", reading: "しょうじき", romaji: "shoujiki", meaning: "Trung thực, thẳng thắn", note: "Tính từ な" },
  { surface: "雪", reading: "ゆき", romaji: "yuki", meaning: "Tuyết", note: "Danh từ" },
  { surface: "桜の木", reading: "さくらのき", romaji: "sakura no ki", meaning: "Cây hoa anh đào", note: "Danh từ" },
  { surface: "花", reading: "はな", romaji: "hana", meaning: "Bông hoa", note: "Danh từ" },
  { surface: "庭", reading: "にわ", romaji: "niwa", meaning: "Khu vườn", note: "Danh từ" },
  { surface: "壁", reading: "かべ", romaji: "kabe", meaning: "Bức tường", note: "Danh từ" },
  { surface: "試験", reading: "しけん", romaji: "shiken", meaning: "Kỳ thi, bài kiểm tra", note: "Danh từ" },
  { surface: "漢字", reading: "かんじ", romaji: "kanji", meaning: "Chữ Hán (Kanji)", note: "Danh từ" },
  { surface: "日本語", reading: "にほんご", romaji: "nihongo", meaning: "Tiếng Nhật", note: "Danh từ" },
  { surface: "ベトナム語", reading: "べとなむご", romaji: "betonamugo", meaning: "Tiếng Việt", note: "Danh từ" },
  { surface: "図書館", reading: "としょかん", romaji: "toshokan", meaning: "Thư viện", note: "Danh từ" },
  { surface: "駅前", reading: "えきまえ", romaji: "ekimae", meaning: "Trước nhà ga", note: "Danh từ" },
  { surface: "コンビニ", reading: "こんびに", romaji: "konbini", meaning: "Cửa hàng tiện lợi", note: "Từ vay mượn" },
  { surface: "スーパー", reading: "すーぱー", romaji: "suupaa", meaning: "Siêu thị", note: "Từ vay mượn" },
  { surface: "公園", reading: "こうえん", romaji: "kouen", meaning: "Công viên", note: "Danh từ" },
  { surface: "映画", reading: "えいが", romaji: "eiga", meaning: "Bộ phim", note: "Danh từ" },
  { surface: "パンフレット", reading: "ぱんふれっと", romaji: "panfuretto", meaning: "Tờ rơi hướng dẫn", note: "Từ vay mượn" },
  { surface: "観光地", reading: "かんこうち", romaji: "kankouchi", meaning: "Địa điểm du lịch", note: "Danh từ" },
  { surface: "家族", reading: "かぞく", romaji: "kazoku", meaning: "Gia đình", note: "Danh từ" },
  { surface: "空港", reading: "くうこう", romaji: "kuukou", meaning: "Sân bay", note: "Danh từ" },
  { surface: "京都", reading: "きょうと", romaji: "kyouto", meaning: "Kyoto (cố đô Nhật)", note: "Địa danh" },
  { surface: "大阪", reading: "おおさか", romaji: "oosaka", meaning: "Osaka", note: "Địa danh" },
  { surface: "日本", reading: "にほん", romaji: "nihon", meaning: "Nhật Bản", note: "Quốc gia" },
  { surface: "友達", reading: "ともだち", romaji: "tomodachi", meaning: "Bạn bè", note: "Danh từ" },
  { surface: "先生", reading: "せんせい", romaji: "sensei", meaning: "Thầy / Cô giáo", note: "Danh từ" },
  { surface: "先輩", reading: "せんぱい", romaji: "senpai", meaning: "Tiền bối, đàn anh/chị", note: "Danh từ" },
  { surface: "自分", reading: "じぶん", romaji: "jibun", meaning: "Bản thân mình", note: "Đại từ" },
  { surface: "私", reading: "わたし", romaji: "watashi", meaning: "Tôi", note: "Đại từ" },
  { surface: "仕事", reading: "しごと", romaji: "shigoto", meaning: "Công việc", note: "Danh từ" },
  { surface: "お金", reading: "おかね", romaji: "okane", meaning: "Tiền bạc", note: "Danh từ" },
  { surface: "言葉", reading: "ことば", romaji: "kotoba", meaning: "Từ vựng, lời nói", note: "Danh từ" },
  { surface: "勉強", reading: "べんきょう", romaji: "benkyou", meaning: "Việc học tập", note: "Danh từ" },
  { surface: "会話", reading: "かいわ", romaji: "kaiwa", meaning: "Hội thoại, giao tiếp", note: "Danh từ" },
  { surface: "間違い", reading: "まちがい", romaji: "machigai", meaning: "Lỗi sai, sự nhầm lẫn", note: "Danh từ" },
  { surface: "事件", reading: "じけん", romaji: "jiken", meaning: "Sự kiện, vụ việc", note: "Danh từ" },
  { surface: "数字", reading: "すうじ", romaji: "suuji", meaning: "Con số", note: "Danh từ" },
  { surface: "コピー", reading: "こぴー", romaji: "kopii", meaning: "Photo / sao chép", note: "Từ vay mượn" },
  { surface: "メール", reading: "めーる", romaji: "meeru", meaning: "Email, thư điện tử", note: "Từ vay mượn" },
  { surface: "イベント", reading: "いべんと", romaji: "ibento", meaning: "Sự kiện", note: "Từ vay mượn" },
  { surface: "バス", reading: "ばす", romaji: "basu", meaning: "Xe buýt", note: "Từ vay mượn" },
  { surface: "レストラン", reading: "れすとらん", romaji: "resutoran", meaning: "Nhà hàng", note: "Từ vay mượn" },
  { surface: "カレンダー", reading: "かれんだー", romaji: "karendaa", meaning: "Tờ lịch", note: "Từ vay mượn" },
  { surface: "スピーチ", reading: "すぴーち", romaji: "supiichi", meaning: "Bài phát biểu/thuyết trình", note: "Từ vay mượn" },
  { surface: "ルール", reading: "るーる", romaji: "ruuru", meaning: "Quy tắc, luật lệ", note: "Từ vay mượn" },
  { surface: "ゴミ", reading: "ごみ", romaji: "gomi", meaning: "Rác", note: "Từ vay mượn" },
  { surface: "ゴミ箱", reading: "ごみばこ", romaji: "gomibako", meaning: "Thùng rác", note: "Danh từ" },
  { surface: "最高", reading: "さいこう", romaji: "saikou", meaning: "Tuyệt nhất, số một", note: "Tính từ な / Danh từ" },
  { surface: "必要", reading: "ひつよう", romaji: "hitsuyou", meaning: "Cần thiết", note: "Tính từ な" },
  { surface: "土曜日", reading: "どようび", romaji: "doyoubi", meaning: "Thứ Bảy", note: "Ngày trong tuần" },
  { surface: "日曜日", reading: "にちようび", romaji: "nichiyoubi", meaning: "Chủ Nhật", note: "Ngày trong tuần" },
  { surface: "昨日", reading: "きのう", romaji: "kinou", meaning: "Hôm qua", note: "Thời gian" },
  { surface: "今朝", reading: "けさ", romaji: "kesa", meaning: "Sáng nay", note: "Thời gian" },
  { surface: "先週", reading: "せんしゅう", romaji: "senshuu", meaning: "Tuần trước", note: "Thời gian" },
  { surface: "来週", reading: "らいしゅう", romaji: "raishuu", meaning: "Tuần sau", note: "Thời gian" },
  { surface: "来年", reading: "らいねん", romaji: "rainen", meaning: "Năm sau", note: "Thời gian" },
  { surface: "去年", reading: "きょねん", romaji: "kyonen", meaning: "Năm ngoái", note: "Thời gian" },
  { surface: "今年", reading: "ことし", romaji: "kotoshi", meaning: "Năm nay", note: "Thời gian" },
  { surface: "午後", reading: "ごご", romaji: "gogo", meaning: "Buổi chiều (PM)", note: "Thời gian" },
  { surface: "夕方", reading: "ゆうがた", romaji: "yuugata", meaning: "Chiều tối, chập tối", note: "Thời gian" },
  { surface: "夜", reading: "よる", romaji: "yoru", meaning: "Buổi tối, ban đêm", note: "Thời gian" },
  { surface: "昼", reading: "ひる", romaji: "hiru", meaning: "Buổi trưa", note: "Thời gian" },
  { surface: "半年", reading: "はんとし", romaji: "hantoshi", meaning: "Nửa năm", note: "Thời gian" }
];

// Sinh biến thể chia động từ / tính từ để bắt từ chính xác trong câu truyện tự nhiên
function generateVariants(vocab) {
  const results = [];
  const baseK = vocab.kanji;
  const baseH = vocab.hiragana;
  const info = {
    reading: baseH,
    romaji: vocab.romaji || '',
    meaning: vocab.meaning,
    note: `${vocab.lesson || ''} • ${vocab.pos || ''}`.trim().replace(/^•\s*/, '')
  };

  results.push({ surface: baseK, ...info });

  if (baseK.endsWith('します') && baseK.length > 3) {
    const nounK = baseK.slice(0, -3);
    const nounH = baseH.endsWith('します') ? baseH.slice(0, -3) : baseH;
    results.push({ surface: nounK, ...info, reading: nounH });
    results.push({ surface: nounK + 'する', ...info, reading: nounH + 'する' });
    results.push({ surface: nounK + 'して', ...info, reading: nounH + 'して' });
    results.push({ surface: nounK + 'した', ...info, reading: nounH + 'した' });
    results.push({ surface: nounK + 'し', ...info, reading: nounH + 'し' });
  } else if (baseK.endsWith('ます') && baseK.length > 2) {
    const stemK = baseK.slice(0, -2);
    const stemH = baseH.endsWith('ます') ? baseH.slice(0, -2) : baseH;
    if (stemK.length >= 1) {
      results.push({ surface: stemK, ...info, reading: stemH });
    }
  } else if (vocab.pos && vocab.pos.includes('な')) {
    results.push({ surface: baseK + 'な', ...info, reading: baseH + 'な' });
    results.push({ surface: baseK + 'に', ...info, reading: baseH + 'に' });
  }

  return results;
}

export function buildLookupEntries(extraVocab = []) {
  const map = new Map();
  // Ưu tiên NOVEL_GLOSSARY trước để giữ cách đọc & ghi chú ngữ cảnh sát nhất cho từng câu
  for (const item of NOVEL_GLOSSARY) {
    if (item.surface && !map.has(item.surface)) {
      map.set(item.surface, item);
    }
  }
  for (const v of extraVocab) {
    for (const variant of generateVariants(v)) {
      if (variant.surface && variant.surface.length >= 1 && !map.has(variant.surface)) {
        map.set(variant.surface, variant);
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.surface.length - a.surface.length);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const HAS_KANJI_RE = /[\u4e00-\u9faf\u3005]/;

export function annotateJapaneseHtml(rawText, lookupEntries, showFurigana = true) {
  // Bỏ phần （...） gắn sẵn trong truyện cũ để match sạch và dùng <ruby> linh hoạt
  const clean = String(rawText || '').replace(/（[^）]+）/g, '');
  let out = '';
  let i = 0;

  while (i < clean.length) {
    let matched = null;
    for (const entry of lookupEntries) {
      if (entry.surface.length === 1 && !HAS_KANJI_RE.test(entry.surface)) continue;
      if (clean.startsWith(entry.surface, i)) {
        matched = entry;
        break;
      }
    }

    if (matched) {
      const surf = matched.surface;
      const inner =
        showFurigana && HAS_KANJI_RE.test(surf)
          ? `<ruby>${escapeHtml(surf)}<rt>${escapeHtml(matched.reading)}</rt></ruby>`
          : escapeHtml(surf);
      out += `<span class="jp-word" tabindex="0" data-word="${escapeHtml(surf)}" data-reading="${escapeHtml(matched.reading)}" data-romaji="${escapeHtml(matched.romaji || '')}" data-meaning="${escapeHtml(matched.meaning)}" data-note="${escapeHtml(matched.note || '')}">${inner}</span>`;
      i += surf.length;
    } else {
      const ch = clean[i];
      out += ch === '\n' ? '<br/>' : escapeHtml(ch);
      i += 1;
    }
  }

  return out;
}

// Đếm số lần mỗi từ mục tiêu trong ngày xuất hiện trong đoạn văn câu chuyện (bắt cả thể chia て/た/ない/る)
export function countTargetWordOccurrences(word, storyParagraphs) {
  const text = storyParagraphs.join(' ');
  const k = word.kanji;
  let searchKey = k;
  if (k.endsWith('します') && k.length > 3) {
    searchKey = k.slice(0, -3);
  } else if (k.endsWith('ます') && k.length > 2) {
    const stem = k.slice(0, -2);
    // Với động từ Nhóm I có đuôi ～き/～ぎ/～い/～り/～み/～び/～に/～ち trước ます, cắt thêm 1 ký tự kana để bắt thể て/た/る
    if (stem.length >= 2 && /[きぎしちりにびみい]$/.test(stem) && /[\u4e00-\u9faf\u3005]/.test(stem.slice(0, -1))) {
      searchKey = stem.slice(0, -1);
    } else if (k === 'つきます') {
      searchKey = 'つい';
    } else if (k === 'かかります') {
      searchKey = 'かかっ';
    } else if (k === 'しまいます') {
      searchKey = 'しまっ';
    } else if (k === 'やみます') {
      searchKey = 'やむ';
    } else if (k === 'しかります') {
      searchKey = 'しから';
    } else {
      searchKey = stem;
    }
  }
  if (!searchKey) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = text.indexOf(searchKey, idx)) !== -1) {
    count += 1;
    idx += searchKey.length;
  }
  return count;
}

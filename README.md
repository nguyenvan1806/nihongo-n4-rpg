# ⛩️ Nihongo N4 Quest RPG

Web App RPG tương tác hỗ trợ luyện thi **JLPT N4 & NAT-TEST 4Q**, thiết kế theo giáo trình **Minna no Nihongo II (Bài 26–50)** kết hợp ôn tập nền tảng **N5**, cơ chế ghi nhớ ngắt quãng (**SRS**) và tiểu thuyết tiếng Nhật dài kỳ.

## ✨ Tính năng chính

- **📊 HUD Nhân vật & Lịch học 120 phút/ngày:** Theo dõi cấp độ (Level 1 → Level 7), XP, bộ đếm thời gian 5 phiên học (`25p + 25p + 25p + 25p + 20p`), tự động lưu tiến độ qua `localStorage`.
- **🎯 Bài kiểm tra chẩn đoán đầu vào (20 câu):** Phân tích lỗ hổng N5 và Bài 26–30, tự động cá nhân hóa lịch học 120 phút/ngày.
- **📚 Kho kiến thức N4 & Phát âm tiếng Nhật (Web Speech TTS):**
  - **Từ vựng:** Đầy đủ Kanji, Hiragana, Romaji, nghĩa, loại từ, ví dụ, ngữ cảnh sử dụng, từ liên quan, gắn nhãn *Trọng tâm thi* / *Mở rộng* và trạng thái SRS.
  - **Kanji:** Âm Onyomi/Kunyomi, âm Hán Việt, từ ghép, ví dụ và cảnh báo chữ dễ nhầm lẫn.
  - **Ngữ pháp chuyên sâu:** Công thức, cách chia, trường hợp sử dụng, phân biệt cấu trúc tương tự, 3 ví dụ thực tế và 5 câu bài tập kiểm chứng (yêu cầu đạt ≥ 80%).
- **🎮 5 Chế độ Game học tập:**
  1. **Vocabulary Quest:** Đoán nghĩa, đoán Kanji, đoán cách đọc, điền từ, tự gõ từ; từ trả lời sai sẽ quay lại ở cuối màn và đưa vào SRS.
  2. **Boss Battle:** Đánh Boss theo chủ đề ngữ pháp (tới Boss cuối tổng hợp N4) với thanh HP, hiệu ứng phản đòn và giải thích chi tiết.
  3. **Survival Japanese:** Nhập vai 6 tình huống thực tế (Nhà hàng, Tàu điện, Bệnh viện, Phỏng vấn, Bạn bè Nhật, Công ty Nhật) — kết hợp chọn nhánh và tự viết câu tiếng Nhật.
  4. **Memory Challenge & SRS:** Nối từ với nghĩa, săn lỗi sai trong câu, và ôn tập thẻ từ vựng đến hạn theo chu kỳ **Ngày 1 → 2 → 4 → 7 → 14 → 30**.
  5. **Exam Simulator:** Đề thi mô phỏng JLPT N4 / NAT-TEST 4Q gồm Từ vựng, Kanji, Ngữ pháp, Đọc hiểu thông báo và Nghe hiểu hội thoại (kèm script sau khi nộp bài).
- **📖 Tiểu thuyết tiếng Nhật dài kỳ — 『桜寮の不思議な鍵』:** Có nút ẩn/hiện Furigana, nghe đọc cả chương, tóm tắt tiếng Việt, danh sách từ vựng/ngữ pháp và 10 câu hỏi kiểm tra để mở khóa chương tiếp theo.

## 🚀 Cách chạy dự án

### 1. Chạy trực tuyến (GitHub Pages)
Mở trực tiếp trên trình duyệt (máy tính hoặc điện thoại):
> https://nguyenvan1806.github.io/nihongo-n4-rpg/

### 2. Chạy trên máy local
Yêu cầu đã cài [Node.js](https://nodejs.org/):

```bash
node server.js
```

Sau đó truy cập `http://localhost:3456`.

## 📁 Cấu trúc thư mục

```text
nihongo-n4-rpg/
├── index.html              # Giao diện chính
├── styles.css              # Hệ thống style dark RPG
├── app.js                  # Logic điều hướng, SRS, TTS, 5 game & tiểu thuyết
├── server.js               # Static server Node.js chạy local
└── data/
    ├── vocab_kanji.js      # Kho từ vựng & Kanji
    ├── grammar_map.js      # Lộ trình Bài 26–50 & chuyên đề ngữ pháp
    ├── games_exams.js      # Test 20 câu, Boss, Survival, Đề thi mô phỏng
    └── novel_chapters.js   # Các chương tiểu thuyết tiếng Nhật
```

> **Lưu ý:** JLPT và NAT-TEST không công bố danh sách từ vựng chính thức cố định. Nội dung trong ứng dụng được phân tách giữa nhóm *Trọng tâm thi* (theo chuẩn Minna no Nihongo II & đề thi thực tế) và nhóm *Mở rộng giao tiếp*.

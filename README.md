# Website học tiếng Anh A1-C2

MVP React + Vite + Tailwind CSS cho người Việt học tiếng Anh theo lộ trình CEFR. Dữ liệu hiện là mẫu và lưu tiến độ bằng `localStorage`.

## Chạy dự án

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tính năng đã có

- Dashboard tiến độ, XP, streak, bài học gần đây.
- Lộ trình A1-C2, TOEIC, IELTS với tab cấp độ.
- Khung nội dung A1-B2: mỗi cấp có chủ đề, bài học mẫu, từ vựng, ngữ pháp, hội thoại, nghe transcript, đọc hiểu và luyện tập.
- C1-C2, TOEIC, IELTS có khung placeholder để mở rộng corpus sau.
- Chi tiết bài học: từ vựng có Web Speech API, ngữ pháp tiếng Việt, hội thoại song ngữ, listening/reading task, luyện tập.
- Flashcard lưu trạng thái vào `localStorage`.
- Quiz trộn câu hỏi, chấm điểm, cộng XP và đánh dấu hoàn thành khi đạt điểm.
- Luyện tập tổng hợp 10 câu theo cấp độ, lấy câu hỏi từ toàn bộ lesson A1-B2.
- Shadowing Practice A1-C2: nghe mẫu, nghe chậm, ghi âm bằng MediaRecorder, nghe lại, nhận dạng giọng nói nếu trình duyệt hỗ trợ, chấm điểm tham khảo và lưu tiến độ.
- AI Tutor mock, đăng nhập/đăng ký mock, leaderboard mock.
- Các mục menu chưa đủ dữ liệu có trang placeholder "Sắp ra mắt".

## Nguồn tham khảo

- VOA Learning English: định hướng bài nghe chậm, transcript, chủ đề thực tế.
- British Council LearnEnglish: tham khảo cách chia kỹ năng và dạng hoạt động theo CEFR.
- Oxford 3000/5000: tham khảo dải từ vựng theo CEFR, không nhúng danh sách đầy đủ.
- Project Gutenberg: định hướng bài đọc B1-C2 bằng tác phẩm không bị hạn chế bản quyền tại Hoa Kỳ; khi dùng nguyên văn cần kiểm tra giấy phép từng ebook.
- NASA: chủ đề khoa học, không gian, khí hậu và công nghệ, được viết lại theo cấp độ CEFR.
- National Park Service: chủ đề thiên nhiên, du lịch, an toàn công cộng, địa lý và lịch sử, được viết lại cho người học.

## Cấu trúc chính

- `src/data`: dữ liệu mẫu cấp độ, chủ đề, bài học, bài tập.
- `src/data/shadowingLessons.js`: dữ liệu bài Shadowing A1-C2.
- `src/components`: layout và các khối UI tái sử dụng.
- `src/pages`: các trang chính.
- `src/utils`: localStorage, phát âm, quiz helpers.

## Mở rộng sau này

- Kết nối Supabase/Firebase cho tài khoản và tiến độ.
- Gắn API AI Tutor thật qua hàm placeholder trong `src/pages/AiTutor.jsx`.
- Bổ sung dữ liệu TOEIC, IELTS và nội dung cho các kỹ năng nghe, nói, viết, dịch.

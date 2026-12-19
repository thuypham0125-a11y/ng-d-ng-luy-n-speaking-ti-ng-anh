# Nói phản xạ tiếng Anh

Ứng dụng web luyện nói tiếng Anh phản xạ cho người Việt, tập trung vào cách nói tự nhiên của người bản xứ (đời sống, công việc, du lịch), không theo kiểu học thuật như IELTS.

## Ý muốn của người dùng (giữ nguyên qua các phiên)
- Tập trung vào speaking và phản xạ: thấy câu tiếng Việt thì nói ngay câu tiếng Anh, có giới hạn thời gian.
- Lộ trình cuốn chiếu: 20 bài, mỗi ngày 30 từ hoặc cụm từ, tổng 600 từ, cuối tháng phải thuộc. Mỗi ngày học bài mới và ôn bài cũ.
- Hội thoại phải có kịch bản (script) song ngữ để tham khảo.
- Theo dõi tiến độ mỗi ngày (số từ mới, số câu ôn, số câu đã nói, tỷ lệ đúng, số phút, chuỗi ngày học).
- Chỉ cần bấm link (gửi qua Zalo hoặc Telegram) là học được, không cần vào Claude.
- Giao diện và nội dung bằng tiếng Việt. Người dùng xưng "chị", Claude xưng "em".

## Cấu trúc
- `index.html`: toàn bộ ứng dụng (HTML, CSS, JS, không cần build). Các tab: Lộ trình, Bài học (3 bước: học từ, phản xạ, hội thoại mẫu), Ôn tập, Hội thoại, Từ điển, Tiến độ.
- `lessons1.js`, `lessons2.js`: nội dung 20 bài. Mỗi bài có `w` (30 dòng `cụm từ|nghĩa|câu tiếng Anh|câu tiếng Việt`) và `d` (10 dòng hội thoại `A hoặc B|tiếng Anh|tiếng Việt`).
- `manifest.json`, `icon.svg`, `icon.png`: để thêm ra màn hình chính điện thoại.

## Cách chạy
- Ngoài Claude (GitHub Pages, mở từ Zalo hoặc Telegram): mic dùng Web Speech API của trình duyệt (Chrome, Edge, Safari), giọng đọc dùng speechSynthesis, tiến độ lưu localStorage trên từng máy. Không có phần chấm bằng AI.
- Trong Claude (artifact https://claude.ai/artifact/QGAdGT2SDP86ESx199Aedq): dùng các capability dictation, tts, sample (AI chấm câu và nhập vai), db (lưu tiến độ vào tài khoản).
- Ôn tập ngắt quãng: khoảng cách 0, 1, 3, 7, 14, 30 ngày. Mỗi từ lên tối đa một mức mỗi ngày, mức 3 trở lên là "đã thuộc".
- Giọng đọc ngoài Claude: tự chọn giọng nữ (ưu tiên Google US English, rồi Samantha, Aria/Jenny). Người dùng chọn lại được trong Tiến độ → Cài đặt → Giọng đọc, lưu ở `S.voice`. Chị từng chê giọng mặc định bị ồm.
- Khóa localStorage: `noiphanxa.v1`. Khi sửa code phải giữ khóa và cấu trúc dữ liệu để không mất tiến độ cũ.

## Việc có thể làm tiếp
- Thêm AI chấm câu ngoài Claude: cần một máy chủ trung gian (ví dụ Cloudflare Worker) giữ API key, không đặt key trong trang.
- Bot Telegram nhắc học mỗi ngày bằng GitHub Actions theo lịch (cần token bot và chat_id lưu trong GitHub Secrets).

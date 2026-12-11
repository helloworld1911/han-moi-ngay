# Hàn Mỗi Ngày – app học tiếng Hàn

App web cài được lên điện thoại (PWA), chạy cả khi không có mạng. Không cần build, không cần server.

## Chức năng
- **Hôm nay**: bài học của ngày, các khối học có bấm giờ, checklist output, nhật ký, bài tập đến hạn, chuỗi ngày học, đếm ngược đến TOPIK.
- **Lộ trình**: lưới 203 ngày (14/12/2026 – 4/7/2027), tiến độ từng giai đoạn, mốc đăng ký và thi TOPIK, kế hoạch theo tuần.
- **Từ vựng**: 3 bước Học từ mới → Kiểm tra ngay → Ôn thẻ; bài kiểm tra trắc nghiệm Hàn→Việt, Việt→Hàn, nghe chọn nghĩa, gõ tiếng Hàn; danh sách từ hay sai; khoảng 2.000 từ mức TOPIK I chia theo ngày học (sơ cấp 1–2 và trung cấp 3, mỗi ngày mở 20–45 từ, có nút học sớm), thẻ lặp lại ngắt quãng (Quên / Khó / Nhớ / Dễ), nghe phát âm tiếng Hàn, nhãn TOPIK, thêm từ mới.
- **Ngữ pháp**: 104 mẫu ngữ pháp từ sơ cấp 1 đến cao cấp 5 (đủ ngữ pháp TOPIK I), ghi chú dạng câu hay ra trong đề TOPIK II, trạng thái Chưa học / Đang học / Đã thuộc.
- **Bài tập**: bài gia sư giao, có hạn và đánh dấu xong.
- **Tiến bộ**: lịch học từng ngày, chỉ số tuần (từ vựng, điểm nghe, phút nói), nhập bài từ gia sư bằng JSON, sao lưu / khôi phục.

## Cấu trúc
- `public/` – toàn bộ app (HTML, JS, biểu tượng). Đây là thư mục được đưa lên web.
- `wrangler.jsonc` – cấu hình Cloudflare Worker (tên `muddy-frost-3e4d`, phục vụ file tĩnh trong `public/`).

## Deploy tự động bằng Cloudflare
1. Cloudflare → Workers & Pages → `muddy-frost-3e4d` → **Settings → Builds** → **Connect** → chọn repo `helloworld1911/han-moi-ngay`, nhánh `main`.
2. Build command: để trống. Deploy command: `npx wrangler deploy`.
3. Từ đó mỗi lần có commit mới trên `main`, Cloudflare tự deploy.

Nếu đổi tên Worker, sửa `name` trong `wrangler.jsonc` cho khớp.
Sau khi sửa file trong `public/`, đổi `VERSION` trong `public/sw.js` để điện thoại tải bản mới.

## Cài lên điện thoại
- **iPhone**: mở link bằng Safari → nút Chia sẻ → *Thêm vào MH chính*.
- **Android**: mở link bằng Chrome → menu ⋮ → *Cài đặt ứng dụng* (hoặc *Thêm vào màn hình chính*).

## Dữ liệu
- Dữ liệu lưu ngay trên điện thoại (localStorage), không gửi đi đâu. Mỗi máy có dữ liệu riêng.
- Vào tab **Tiến bộ → Tải file sao lưu** mỗi tuần. Đổi máy thì dùng **Khôi phục từ file**.
- Xóa dữ liệu trình duyệt / gỡ app sẽ mất dữ liệu nếu chưa sao lưu.

## Nhập bài từ gia sư
Nhắn Claude: "Xuất bài và bài tập hôm nay dạng JSON cho app Hàn Mỗi Ngày", rồi dán vào tab Tiến bộ → Nhập bài từ gia sư. Định dạng:

```json
{
  "lessons": { "2026-12-26": { "title": "…", "teach": "…", "outputs": ["…", "…"] } },
  "vocab":   [ { "ko": "공항", "vi": "Sân bay", "ex": "공항에 가요.", "topik": true } ],
  "grammar": [ { "level": "s2", "form": "아서/어서", "vi": "Vì… nên", "ex": "…", "note": "Đọc câu 1–2" } ],
  "tasks":   [ { "title": "Ghi âm tự giới thiệu", "detail": "1 phút", "due": "2026-12-27" } ]
}
```
`level`: s1, s2, t3, t4, c5, c6. Từ hoặc ngữ pháp trùng sẽ được bỏ qua.

## Sửa lộ trình
Lộ trình gốc nằm trong `public/plan.js`, từ vựng theo ngày nằm trong `public/vocab.js` và `public/vocab-extra.js`.

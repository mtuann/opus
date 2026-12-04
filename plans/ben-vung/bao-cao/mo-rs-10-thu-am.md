# Báo cáo: phần 10 của rà soát 12/2026 (`mo/rs-10-thu-am`)

04/12/2026. Phần 10 của `plans/ben-vung/ra-soat-2026-12.md` (C12, C13): thu âm, giữ màn hình sáng, chế độ giá nhạc. Việc bằng mã, mức Vừa; không mở khóa trang hay bản ghi nào (`node tools/khoa.mjs tinh` đạt).

## C12. Thu âm, giữ màn hình sáng (xong)

Đo lại trước khi sửa (các ý (A) đọc mã đều tái hiện): `thu-am.js` giữ micro bằng `ngheMicro(() => {})`, nên `micro.js` vẫn chạy `setInterval(nhip, 30)` (tự tương quan trên 2048 mẫu mỗi 30 ms) suốt lúc thu; `mr.start()` không chia đoạn; chỉ lưu trong sự kiện `stop`. Ý (N) "rời trang giữa chừng dễ mất bản thu": đã đo, đúng và nặng hơn ghi chú: một giao dịch IndexedDB bắt đầu trong `pagehide` (kể cả trên kết nối đã mở sẵn, kể cả một chuỗi ngắn) không còn sau khi tải lại trang, trên cả Chromium và Firefox (Playwright, 04/12). Vì vậy "lưu khi `pagehide`" của bản cũ thực tế không lưu gì khi trang tải lại hay đóng.

- **`src/scripts/micro.js`**: chỉ dò cao độ khi có công cụ nhận khung (`capNhatNhip`); thêm `giuMoMicro()`: giữ micro mở mà không phân tích; micro đóng khi không còn ai nhận hay giữ. Công cụ khác (so cao độ, hát lại, chơi theo, thị tấu) không đổi cách gọi.
- **`src/scripts/thu-am.js`**:
  - Thu bằng `giuMoMicro()` (không dò cao độ).
  - `start(1000)`: mỗi giây một đoạn.
  - Lưu tạm vào kho trong lúc thu (`ghiTam`): sau 5 giây, rồi mỗi khi độ dài tăng thêm một phần tư (tổng lượng ghi cỡ vài lần cỡ bản thu, không ghi lại cả bản mỗi giây), và ngay khi trang bị ẩn (chuyển ứng dụng, khóa máy trên điện thoại). Cùng một id, bấm Dừng thì ghi đè bằng bản đủ. Bản ghi cùng dạng như trước (`id, label, date, dur, mime, blob`), nên sao lưu không phải đổi.
  - `beforeunload` (chỉ gắn trong lúc thu, để không làm hỏng bộ nhớ đệm quay lại khi không thu): đóng hay tải lại trang thì trình duyệt hỏi lại.
  - `pagehide` vẫn thử lưu phần đã có (không chắc xong), phần lưu tạm thì đã có.
  - Đọc khóa và ghi trong một giao dịch (trước là hai).
  - Giữ màn hình sáng trong lúc thu.
- **`src/scripts/giu-sang.js`** (mới): tách từ `abc.js`; nhiều công cụ cùng xin theo tên thì một khóa, công cụ cuối thôi thì nhả, trang hiện lại thì xin lại. Nguồn (N): MDN, *Screen Wake Lock API*: Baseline 2025 (mọi trình duyệt chính từ 03/2025), chỉ ở HTTPS, khóa tự nhả khi trang ẩn và phải xin lại ở `visibilitychange`. Dùng ở giá nhạc (`abc.js`), thu âm, chơi theo (`choi-theo.js`: từ lúc đếm vào tới khi chấm).
- **Máy đếm nhịp chưa nối**: `src/scripts/may-dem-nhip.js` thuộc phần 8 (đang làm song song), nên không sửa ở đây. Sau khi gộp phần 8: `import { giuSang } from './giu-sang.js'`, gọi `giuSang('may-dem-nhip', true)` khi bắt đầu, `false` khi dừng. Đã ghi ở tiêu đề C12.
- Chưa làm: bản thu mất khi trang bị đóng thì không ghi số phút vào nhật ký (chỉ ghi khi bấm Dừng).

## C13. Chế độ giá nhạc không giữ tiêu điểm (xong)

Đọc lại mã: đúng, `giaNhac` chỉ bật lớp `oz-stand`, không có gì chặn tiêu điểm ra ngoài khung. `abc.js`: khi mở giá nhạc, mọi nhánh anh em của khung và của từng tổ tiên tới `body` được đặt `inert` (chỉ chỗ chính nó đặt, thoát thì gỡ đúng các chỗ ấy); khung có `role="dialog"`, `aria-modal="true"`, `aria-label="Giá nhạc"`; thoát (nút hay Esc) thì tiêu điểm về nút "Giá nhạc". CSS không đổi.

## Kiểm thử thêm

- `tests/giu-sang.test.mjs` (Node): hai công cụ một khóa, nhả khi hết; trang ẩn rồi hiện thì xin lại; thôi giữ trong lúc chờ cấp thì nhả ngay; không có API thì không lỗi.
- `tests/trinh-duyet/kiem-thanh-phan.mjs`: giá nhạc bằng bàn phím (1280 px): 12 lần Tab, 14 lần Shift+Tab không ra khỏi khung; phần ngoài `inert`; Esc thoát, tiêu điểm về nút, không còn `inert`; Wake Lock giả: xin một lần, nhả khi thoát.
- `tests/trinh-duyet/kiem-luyen-tap-d7.mjs` (thu âm): đang thu thì không gọi `getFloatTimeDomainData` lần nào và đang giữ màn hình sáng; dừng thì nhả; thu tới 0:07 rồi tải lại trang: có hộp `beforeunload`, bản "Rời trang" (dài 0:05 trở lên) còn trong danh sách; không thu thì tải lại không hỏi. WebKit của Playwright không lưu Blob vào IndexedDB nên phép thử này dừng sớm ở đó như trước.
- `tests/trinh-duyet/kiem-luyen-tap.mjs` (chơi theo): giữ màn hình sáng khi bắt đầu, nhả khi dừng.

## Kết quả

- `node tools/khoa.mjs tinh`: đạt (không mục nào lệch).
- `npm run build`: đạt. `npm test`: 361 phép, 358 đạt, 3 bỏ qua (máy không có `../opus-zero`, `.cache/site-cu/`), 0 hỏng.
- `npm run test:trinh-duyet` (ba trình duyệt): 891 phép, 887 đạt, 1 bỏ qua, 3 hỏng, đều Firefox: (1) thu âm: trang cũ báo "error loading dynamically imported module" khi tải lại trang giữa lúc module tìm kiếm đang tải dở (do bước tải lại mới thêm; phép thử nay bỏ đúng lỗi ấy, như lỗi của trang đang đóng); (2) chơi theo: chờ "1 – 2 – 3 – 4… chơi!" quá 8 giây (bước có từ trước, trước chỗ thêm mới); (3) service worker (`kiem-ung-dung.mjs`, không đổi): chờ quá 45 giây. Máy đang chạy nhiều agent. Build lại và chạy lại ba phép trên Firefox: cả ba đạt.
- `npm run lighthouse`: đạt. Trang chủ 100/100/100/100; `bat-dau/tom-tat/` hiệu năng 99 (96/99/99), TBT 0 ms; `hinh-thuc/bien-tau/` 100.

## Việc còn lại

- Nối máy đếm nhịp với `giu-sang.js` sau khi gộp phần 8 (một import, hai dòng).
- `AGENTS.md` chưa ghi `giu-sang.js`, `giuMoMicro` (để tránh xung đột với các nhánh đang chạy song song): thêm khi gộp.

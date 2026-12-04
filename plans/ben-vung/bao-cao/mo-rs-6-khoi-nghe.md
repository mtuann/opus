# mo/rs-6-khoi-nghe: khối nghe (rà soát 12/2026, phần 6: U10, M7) (04/12/2026)

Phần 6 của `plans/ben-vung/ra-soat-2026-12.md`. Việc bằng mã, mức Vừa: không mở khóa trang hay bản ghi nào (`node tools/khoa.mjs tinh` đạt). Theo ghi chú của phần: viết phép thử tương tác trước (M7), rồi sửa giao diện (U10). File đổi: `src/scripts/nghe.js`, khối CSS của khối nghe trong `src/styles/thanh-phan.css`, `tests/trinh-duyet/kiem-nghe.mjs` (mới).

## Đo lại trước khi sửa (U10 ghi A)

Chromium 360×780 cảm ứng, bản build `be31f4e`, Für Elise và Goldberg: tái hiện đủ.

| | Für Elise | Goldberg |
|---|---|---|
| Khối cao | 625 px | 649 px |
| Điều khiển | 7 (link nguồn, "Nghe bản này", ô mốc tham khảo, ô link, "Tải bản thu" là nút chính, "Chọn file trên máy", "Xuất mốc ra Markdown") | 8 |
| "Nghe bản này" cách đầu khối | 219 px, nút viền trong dòng chữ | 244 px |
| Sau khi bấm: trình phát / lời báo (màn hình cao 780) | 716–770 / 779–828: lời báo dưới mép | 740–794 / 857–931: cả hai dưới mép |
| "Ghi mốc" khi chưa phát | bật (ghi "0:00") | bật |

Câu «Dán vào file .md của trang này để lưu vĩnh viễn.» và ô trống «Link YouTube hoặc link file .mp3, .ogg» ở trang không có bản thu: có, như mục ghi.

## M7. Phép thử tương tác (xong)

`tests/trinh-duyet/kiem-nghe.mjs`, ba trình duyệt, 360 px cảm ứng chế độ tối, bản thu là mp3 của site (`public/audio/`, bài học đầu tiên trong bản build có bản thu như vậy, thường `piano/tac-pham/grieg-arietta`), phát tắt tiếng:

- mỗi dòng "…" của bảng "Theo dõi khi nghe" có nút ghi mốc. Bảng được tìm theo thứ tự `h2`, `table` trong trang, không qua lớp bọc tiêu đề của Starlight: nâng Starlight mà `nghe.js` không còn tìm ra bảng thì phép thử hỏng;
- bố cục của U10 (dưới);
- ghi mốc hai dòng ở giây 2 và 6: tiêu điểm về nút mốc mới trong cùng ô; mốc lưu ở `opus-zero:v1` (`store.listen["/opus/<trang>/"]`);
- tua tới giây 7 thì dòng 2 được tô (`oz-now`), về giây 3 thì dòng 1; chỉ một dòng được tô;
- xóa mốc: tiêu điểm về nút "Ghi mốc" mới; mốc bị gỡ khỏi kho;
- không tràn ngang, không lỗi trên trang; mở lại trang thì mốc còn.
- Hai phép thử nhỏ: trang không có bản thu gợi ý (ô dán link hiện ngay, có lời dẫn, "Tải bản thu" là nút chính, "Ghi mốc" tắt); trang có bản thu chỉ dẫn link (nút "Chọn file trên máy" hiện, không có "Nghe bản này").
- Máy không có thiết bị âm thanh (Firefox trên CI Linux, như `dongHoAmChay` của `chung.mjs`): bản thu có thể không phát; khi ấy phần phát tự bỏ qua, có lý do. Ở máy này chạy đủ trên cả ba trình duyệt.

Viết trước khi sửa: trên mã cũ phép thử hỏng ở bố cục (nút "Nghe bản này" không phải nút chính) và ở trang không có bản thu (không có lời dẫn).

Sửa trong `nghe.js`: sau khi ghi hay xóa mốc, tiêu điểm về nút mới trong cùng ô (nút cũ bị dựng lại; nút "Ghi mốc" còn tắt thì tiêu điểm về ô); mốc giữ trong bộ nhớ, chỉ đọc kho một lần và ghi khi đổi, vòng 400 ms không đọc lại `localStorage`. Tìm bảng vẫn như cũ (lớp bọc của Starlight); phép thử là chốt chặn khi nâng Starlight.

## U10. Khối nghe ở 360 px (xong)

- Bản thu gợi ý ở đầu khối, nút "Nghe bản này" là nút chính, đứng riêng một hàng; trình phát, ô chọn phần và lời báo ngay dưới.
- Nạp bản thu (bản gợi ý, bản khác, link, file trên máy, YouTube) thì cuộn vùng trình phát vào màn hình (`block: "nearest"`, không chuyển động khi người dùng chọn giảm chuyển động).
- Dán link, chọn file, xuất mốc nằm trong `<details>` "Nghe bản thu khác: dán link, chọn file trên máy, xuất mốc"; không có bản thu phát được trên trang (không bản thu, hay bản thu chỉ dẫn link) thì `<details>` mở sẵn. Trang không có bản thu gợi ý có lời dẫn «Trang này chưa có bản thu gợi ý. Tìm một bản thu của tác phẩm trên YouTube rồi dán link vào ô dưới đây, …»; "Tải bản thu" là nút chính chỉ ở trang ấy.
- "Ghi mốc" tắt tới khi bản thu đang dùng đã phát (sự kiện `playing` của `<audio>`, trạng thái PLAYING của YouTube); đổi bản thu thì tắt lại. Câu hướng dẫn ghi "(nút bật khi bản thu đã phát)"; nút tắt có `title` "Bấm phát bản thu trước".
- Câu xuất mốc thành «Đã sao chép bảng mốc dạng Markdown. Dán vào ghi chú của bạn để giữ lại, hay gửi cho người khác.»
- Nhãn nút giữ nguyên (trang `piano/nghe-si`, `nghe-nhac/*` nhắc "Ghi mốc", "Chọn file trên máy"): không đụng trang đã khóa.

Đo lại sau khi sửa (Chromium, 360 / 1280 px):

| Trang | Khối cao trước → sau | "Nghe bản này" cách đầu khối | Sau khi bấm: trình phát / lời báo |
|---|---|---|---|
| Für Elise | 625 → 540 / 388 → 348 | 219 → 79 px | 276–330 / 339–388: trong màn hình |
| Goldberg | 649 → 540 / 388 → 348 | 244 → 79 px | 275–329 / 393–466 |
| Schumann *Album* | 564 / 373 | 103 px | 301–355 / 418–492 |
| Mendelssohn (không bản thu) | 574 / 367 | | |

Chỗ giữ của khối chưa dựng (CSS `min-height`, chống nhảy trang) đo lại theo các số trên: có bản thu 33,8rem (360 px), 21,8rem; không bản thu 35,9rem, 22,9rem. Trang không bản thu cao hơn trước (400 → 574 px ở 360 px) vì có lời dẫn và phần dán link mở sẵn.

## Kiểm thử

Ở máy, sau commit mã (04/12/2026):

- `node tools/khoa.mjs tinh`: mọi mục khớp (không mở khóa gì).
- `npm run build`: đạt.
- `npm test`: đạt (357 + 365 phép thử; 0 hỏng, 5 bỏ qua như trước).
- `npm run test:trinh-duyet` (ba trình duyệt): 897 phép thử, 896 đạt, 0 hỏng, 1 bỏ qua (thu âm trên WebKit: không lưu được Blob vào IndexedDB, bỏ qua như trước). `kiem-nghe.mjs` riêng: 9/9 trên ba trình duyệt.
- `npm run lighthouse`: đạt. Trang chủ 100/100/100/100 (CLS 0,000); `bat-dau/tom-tat/` 99/100/100/100 (CLS 0,009); `hinh-thuc/bien-tau/` 100/100/100/100 (CLS 0,004).

## Còn lại

- AGENTS.md (bảng "Khối đặc biệt", dòng Khối nghe) chưa nhắc bố cục mới và `kiem-nghe.mjs`: để phiên sửa AGENTS.md (M12) gom, tránh đụng hai agent đang làm song song.
- Khối nghe vẫn cao khoảng 540 px ở 360 px: phần lớn là hai đoạn chữ (mốc tham khảo, hướng dẫn ghi mốc). Muốn gọn hơn nữa thì rút chữ; chưa làm vì chữ ấy giải thích cách dùng cho người mới.

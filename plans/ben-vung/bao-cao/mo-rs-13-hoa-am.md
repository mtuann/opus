# Báo cáo: phần 13 rà soát 12/2026, nhạc lý có ví dụ hòa âm một khuông (`mo/rs-13-hoa-am`)

04/12/2026. Mục L1, L2 của `plans/ben-vung/ra-soat-2026-12.md`, cùng phần của L3 và L8 cho tám trang mở ở phần này (bảng mục 11), và đổi tên thuật ngữ theo bảng của phần 14 (`plans/ben-vung/bao-cao/mo-rs-14-thuat-ngu.md`). Mở và khóa lại tám trang: `nhac-ly/10-hop-am-ba`, `11-hop-am-bay`, `12-hoa-am-chuc-nang`, `13-ket`, `18-am-ngoai-hop-am`, `19-at-phu-chuyen-giong`, `23-hop-am-muon`, `24-napoli-sau-tang`.

## Đổi trên từng trang

- **Bài 10**: khuông "7 hợp âm của Đô trưởng" bỏ `M:7/4` (đo lại: số chỉ nhịp sinh ra vì đếm bảy hợp âm nốt đen), viết `M:4/4`, mỗi hợp âm một ô nốt tròn, nốt giữ nguyên. "thế gốc" thành "thể gốc". L3: câu hỏi "Đô – Mi – Sol♯ là loại gì?" thay bằng khuông [Rê – Fa♯ – La] và câu "Hợp âm ở khuông ngay trên là loại gì?".
- **Bài 11**: khuông "5 loại hợp âm bảy" bỏ `M:5/2` (đo lại như trên), viết `M:4/4`, nốt giữ nguyên, giữ một khuông (không thuộc 14 khối của L1). L1, L2: khuông V7 – I thành khuông kép, hợp âm I thành Đô3 | Đô4 Mi4: Si lên Đô, Rê và Fa đi xuống (MT21C 27.3: V7 đủ về I thiếu, ba nốt gốc). L3: câu "Đô trưởng có Mi ở bè trầm" thay bằng khuông kép (La3 | Đô4 Fa4), hỏi hợp âm gì, thể nào.
- **Bài 12**: ba khuông thành khuông kép. Ví dụ i – iv – V7 – i của La thứ có quãng 5 song song giữa bè trầm và bè trên cùng (Rê3–La4 rồi Mi3–Si4): đổi hợp âm iv thành Rê3 | Fa4 La4 Rê5 (phát hiện khi viết lại, không có trong file rà soát; MT21C 26.3, 26.7.3). L8: hộp "Luyện tập kèm theo" thêm link [Nghe tiến trình hòa âm](/opus/luyen-tai/nghe-tien-trinh/). L3: câu "hợp âm nào có chức năng át" thay bằng khuông Sol trưởng trong Rê trưởng, hỏi chức năng (hạ át).
- **Bài 13**: bốn khuông kết thành khuông kép. L2 (ý (N), đã xác minh): kết lừa `[G,DFB] [A,EAc]` có quãng 5 song song bè trầm – tenor; hợp âm vi thành La3 | Đô4 Mi4 Đô5 (nhân đôi nốt ba, ba bè trên đi ngược bè trầm: MT21C 26.7, Principle 26.7.4). L3: câu "Kết lừa thường đi từ V đến đâu?" thay bằng khuông I – V7 – vi ở Sol trưởng, hỏi loại kết.
- **Bài 18**: khuông nốt treo 4–3 thành khuông kép. L8: hộp "Trên phím đàn" (nốt lướt, nốt thêu trên nền Đô – Sol; chơi nốt treo). L3: câu về nốt dựa thay bằng khuông Rê – Đô – Si trên Sol trưởng, hỏi loại âm ngoài hợp âm (nốt lướt đi xuống).
- **Bài 19**: hai khuông thành khuông kép. L2 (ý (N), đã xác minh): tiêu đề "V/V" thành "V7/V" vì hợp âm là D7 (OMT Applied Chords: V7/ii…). Khuông đầu có quãng 5 song song bè trầm – alto (Đô3–Sol4 rồi Rê3–La4): D7 viết Rê3 | Rê4 Fa♯4 Đô5 (thiếu nốt năm, MT21C 27.3). L8: hộp "Trên phím đàn" I – V7/V – V – I ở Đô, Sol, Fa trưởng. L3: câu "V/V trong Đô trưởng" thay bằng khuông Fa trưởng có G7 (Si♮), hỏi hợp âm thứ hai.
- **Bài 23**: hai khuông thành khuông kép. "bán giảm" thành "nửa giảm". L8: hộp "Trên phím đàn" IV – iv – I. L3: câu "iv trong Đô trưởng" thay bằng khuông I – IV – iv – I ở Fa trưởng, hỏi hợp âm thứ ba.
- **Bài 24**: khuông N6 – V – i thành khuông kép. L8: link [bài học Ánh trăng](/opus/piano/tac-pham/beethoven-anh-trang/) ở dòng "ô nhịp thứ 3", hộp "Trên phím đàn" N6 – V – i và tìm hợp âm ở ô 3. L3: câu "Napoli trong Đô thứ" thay bằng khuông N6 – V – i ở Mi thứ, hỏi hợp âm đầu.

Mỗi câu hỏi đọc khuông đứng đầu khối `quiz`, ngay sau khối `abc` mới (tiêu đề "Khuông cho câu hỏi 1"); câu hỏi không gọi tên nốt. Khuông đổi: so nốt với khuông cũ, ghi ở `khuong_nhac` của hồ sơ; một script kiểm quãng 5, 8 song song cho mọi cặp bè của các khối hợp âm.

Mục phần sau đã làm luôn (không mở lại ở phần 19): L3 cho tám bài; L8 cho bài 12 (link nghe tiến trình), 18, 19, 23, 24 (hộp và link Ánh trăng). L4, L10 không có ở tám trang này. Tên thuật ngữ: không còn tên bỏ nào trong tám trang ("bậc 5", "bậc 7" còn lại đều là bậc của gam). "liên ba"/"chùm ba", "hợp âm kép"/"ghép" không có trong tám trang.

## Kiểm định

- **Lượt 1** (Claude Opus 5.5): nhận định mới hay sửa ở tám hồ sơ (câu hỏi mới, hộp "Trên phím đàn", link, khuông sửa); câu hỏi cũ bị thay ghi `da-bo`. Nguồn mới: MT21C 26.3 Objectionable Parallels, 26.7 Voice Leading Root Position Triads in Four Parts, 27.3 Voice Leading the V7 to I Progression; OMT Applied Chords (Pressbooks trả 403, đọc qua bản lưu Wayback Machine bằng curl, User-Agent `opus-kiem-dinh/1.0`).
- **Lượt 2** (Claude Sonnet, agent con độc lập, không đọc hồ sơ): 18/18 đúng, cộng một câu khuyên tập của bài 18 (n31) kiểm thêm sau khi review đổi nhãn n30. Kiểm riêng khuông kết lừa mới của bài 13: đúng V7 – vi, không song song, nhân đôi nốt ba đúng quy tắc. Bị chặn: viva.pressbooks.pub, milnepublishing (403); dùng Wikipedia, MT21C.
- **Review** (Claude Sonnet, agent riêng): không lỗi nhạc lý, không lỗi nốt, không phải sửa trang. Hai chỗ sửa ở hồ sơ: ghi chú n24, n26 bài 12 (bè trên cùng ví dụ La thứ có một bước nhảy quãng 3 Rê – Si, không phải "vẫn bước liền"); n30 bài 18 đổi từ `khuyen-tap` sang `dinh-nghia` (gọi tên nốt lướt, nốt thêu là sự kiện cần nguồn). Câu `ve-site` (bài 12 n35, bài 24 n33) và n26 bài 12: đúng.
- **Kiểm mẫu** (Claude Opus 5.5, kiểm thay chủ repo): 13-ket n36, 19-at-phu-chuyen-giong n43, 24-napoli-sau-tang n36: 3/3 đúng.
- `doi_chu`: ghi cho mọi chữ khác trang cũ (`so-chu.mjs --doi-chu`); hai mục cũ (Saint-Saëns ở bài 23, khuông N6 ở bài 24) sửa `moi` theo chữ mới.

## Kiểm thử

- `node tools/khoa.mjs tinh`: mọi mục khớp.
- `node tools/khuong-nhac.mjs` cho tám trang: 31 khối, 0 lỗi.
- `npm run build` (bản thật): đạt. `npm test`: 383 phép thử, 381 đạt, 2 bỏ qua (kiểm phạm vi của nhánh `moi/…`, `them/…`), 0 hỏng; `tests/chuyen.test.mjs` so chữ thật với site cũ (`.cache/site-cu` của thư mục chính, liên kết vào worktree).
- `OPUS_TRINH_DUYET=chromium npm run test:trinh-duyet` (tám trang đổi tự vào trang mẫu): 545 phép thử, lần đầu 542 đạt, 1 bỏ qua, 2 hỏng (cùng một lỗi): "bảng ở 360 px": bảng thẻ của bài 23 (cột `Nốt "mượn"`, không đổi ở nhánh này) bị báo "ô thiếu nhãn tên cột". Nhãn vẫn hiện; lỗi ở phép thử: `content` của `::before` là chuỗi CSS, nháy kép bị thoát (`Nốt \"mượn\"`) nên so chuỗi trượt. Lỗi có từ U5 (phần 4), chỉ lộ ra vì bài 23 nay vào trang mẫu. Sửa `tests/trinh-duyet/kiem-hien-thi.mjs` (bỏ ký tự thoát trước khi so, một dòng); chạy lại file ấy trên Chromium: 253/253 đạt.
- Log: `build-rs13.log`, `test-rs13.log`, `trinh-duyet-rs13.log`, `trinh-duyet-hien-thi-rs13.log` (thư mục tạm của phiên).

## Cần chủ repo quyết

- Nhánh có sửa một dòng kiểm thử trình duyệt (`kiem-hien-thi.mjs`, mức Vừa theo "Ba mức review"): chưa qua review riêng, chưa chạy WebKit, Firefox.

- **Vòng Canon (bài 12)** và **♭VI – ♭VII – I (bài 23)**: các hợp âm khối có quãng 5, 8 song song (mọi bè cùng đi lên một bậc). Giữ, vì hai khối minh họa vòng hợp âm, không phải bài dẫn bè, và chuỗi ♭VI – ♭VII – I thường được chơi song song. Muốn sửa thì viết lại bè trên (đổi nhiều nốt).
- Ngoài file rà soát, phần này sửa thêm dẫn bè ở bài 12 (hợp âm iv của ví dụ La thứ) và bài 19 (D7 thiếu nốt năm): cùng loại lỗi với ý (N) của bài 13, đã qua đủ lượt kiểm định.
- Trang `ke-hoach` (đã khóa) còn ghi hộp "Trên phím đàn" cho bài 15–32 là dự định: nay có ở bài 18, 19, 23, 24; cập nhật ở lần rà tháng 2/2027 hay khi phần 19 xong.

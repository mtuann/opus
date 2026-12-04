# Báo cáo: phần 14 rà soát 12/2026, thuật ngữ một khái niệm một tên (`mo/rs-14-thuat-ngu`)

04/12/2026. Mục L5 của `plans/ben-vung/ra-soat-2026-12.md`. Chỉ sửa dữ liệu Từ điển (`src/data/thuat-ngu.yml`), hồ sơ bản ghi (`kiem-dinh/du-lieu/thuat-ngu/`) và `doi_chu` của `kiem-dinh/nhac-ly/tu-dien.yml`. Không mở trang nào khác: tên bỏ trên các trang đổi dần khi trang ấy được mở ở phần 12, 13, 17–20 (bảng dưới).

## Cách chọn

Mỗi cặp: đếm trang trong `src/content/docs/` (grep, không phân biệt hoa thường, 04/12/2026) và đối chiếu nguồn tiếng Việt: "Giáo trình môn Lý thuyết âm nhạc cơ bản" (PDF ở novaspro.vn, đã dùng ở hồ sơ bài nhạc lý 3; bậc 3, chỉ để chứng thực cách gọi), bảng thuật ngữ Anh–Việt tr. 50–53; Wikipedia tiếng Việt cho cảm âm, nốt dẫn. Tên trong cột Nghĩa và tên "còn gọi" ở cột Ghi chú là lời dịch, lựa chọn của site (như mọi hồ sơ thuật ngữ); nhận định chỉ kiểm khái niệm, trừ khi có nguồn tiếng Việt cho tên (loại `ten`).

## Bảng tên chọn, tên bỏ

| Khái niệm (bản ghi) | Tên chọn | Tên bỏ (ghi ở cột Ghi chú) | Trang còn dùng tên bỏ | Lý do |
|---|---|---|---|---|
| triplet (`triplet`) | chùm ba | liên ba | 13: `nhac-ly/15-tiet-tau-nang-cao` (tiêu đề mục, câu hỏi), `nhac-ly/22-doi-am`, `piano/hai-tay`, `piano/not-hoa-my` (chữ trên khuông), `piano/thi-tau`, `piano/tac-pham-theo-cap`, `piano/tac-pham/beethoven-op49-2`, `piano/tac-pham/beethoven-anh-trang`, `piano/tac-pham/chopin-fantaisie-impromptu`, `hinh-thuc/bien-tau`, `nghe-nhac/beethoven-moonlight`, `nghe-nhac/schubert-erlkonig`, `cap-nhat`; cộng nhãn cấp 4 của công cụ tiết tấu (`src/scripts/tiet-tau.js`, `CAP`: "4: liên ba, móc kép"; đổi là việc mã) | chùm ba 23 trang (231 lần), liên ba 13 (40 lần); giáo trình: thân bài viết "Chùm ba" (tr. 35), bảng thuật ngữ "Triplet: chùm ba, liên ba" (tr. 53). Ba trang đã viết "chùm ba (liên ba …)" |
| closely related keys, middle C (ghi chú) | Sol | Son | 0 (chỉ Từ điển viết Son) | mọi trang viết Sol |
| modal mixture (`modal-mixture`) | hòa âm hỗn hợp | pha trộn điệu thức | 0 | bài 23 (câu hỏi), bài 27 dùng "hòa âm hỗn hợp"; không trang nào dùng tên cũ. Chất liệu: "hợp âm mượn" (tên bài 23) ghi ở Ghi chú |
| leading tone (`leading-tone`) | cảm âm | nốt dẫn | 1: `luyen-tai/nghe-gam` (2 chỗ) | cảm âm 28 trang; Wikipedia tiếng Việt "Âm giai Trưởng tự nhiên": "Bậc VII: Cảm âm". `piano/hoa-am/ket` viết "nốt dẫn bè" (nghĩa khác, không đổi) |
| root position (`root-position`) | thể gốc | thế gốc | 3: `nhac-ly/10-hop-am-ba`, `piano/thi-tau`, `luyen-tai/nghe-hop-am` | thể gốc 12 trang; cùng chữ với thể đảo (giáo trình: "Inversion: đảo, thể đảo") |
| half-diminished seventh (`half-diminished-seventh`) | nửa giảm | bán giảm | 1: `nhac-ly/23-hop-am-muon` | nửa giảm 4 trang, Từ điển đã dùng |
| polychord (`polychord`) | hợp âm ghép (tạm, chờ chủ repo) | hợp âm kép | 1: `nhac-ly/32-ky-thuat-the-ky-20` | hai tên ngang nhau (mỗi tên 1 trang: ghép ở `nhan-dien/dau-van-tay`); giữ tên Từ điển đang có; "ghép" không lẫn với "kép" của nhịp kép, dấu thăng kép |
| chord members (`root`, ghi chú mới) | nốt ba, nốt năm, nốt bảy | bậc 3, bậc 5, bậc 7 (khi nói về nốt của hợp âm) | 1: `luyen-tai/nghe-hop-am` (khoảng 8 chỗ: dòng 24, 28, 44, 45, 63, 89, 92–94, 99) | bài 10, 11 định nghĩa "nốt ba (third)", "nốt năm (fifth)"; "bậc" để dành cho bậc của gam (ngay cạnh: "bậc 7 của giọng trưởng") |

## Mục thêm

| Bản ghi | Thuật ngữ | Nghĩa | Ghi chú |
|---|---|---|---|
| `whole-note` | whole note | Nốt tròn: bằng hai nốt trắng | |
| `quarter-note` | quarter note | Nốt đen: bằng nửa nốt trắng, hai nốt móc đơn | |
| `pentatonic-scale` | pentatonic scale | Gam ngũ cung: gam năm nốt trong một quãng tám | Ngũ cung trưởng: gam trưởng bỏ bậc 4 và bậc 7, như Đô – Rê – Mi – Sol – La; năm phím đen của piano cũng là một gam ngũ cung trưởng |
| `secondary-dominant` | secondary dominant | Át phụ: hợp âm át của một bậc khác bậc I, chủ âm hóa bậc ấy | Ký hiệu V/V (át của bậc V), V/ii…; tiếng Anh còn gọi applied dominant |

"Liên ba" không thành mục riêng: ghi ở Ghi chú của triplet (tìm kiếm thấy). Secondary dominant trước đây chưa thêm vì không mở được nguồn (`plans/ben-vung/ke-hoach-mo-rong.md` mục 5.3); nay có Glossary của OMT và OMT 1.0 "Applied chords". Bốn mục kia của 5.3 (harmonic rhythm, cent, double notes, half pedal) ngoài phạm vi L5, chưa làm.

## Sửa ở bản ghi đã có (mở khóa 9 bản ghi và trang `nhac-ly/tu-dien`)

- `triplet`: Ghi chú "Còn gọi liên ba" (n2, `ten`, nguồn giáo trình).
- `closely-related-keys`, `middle-c`: "Son" thành "Sol" (n2).
- `modal-mixture`: Nghĩa "Hòa âm hỗn hợp: …"; Ghi chú "Còn gọi pha trộn điệu thức; tiếng Anh còn gọi modal borrowing. Hợp âm như vậy gọi là hợp âm mượn (borrowed chord)" (n1, n2 viết lại câu).
- `leading-tone`: Ghi chú thêm "Còn gọi nốt dẫn".
- `root-position`: Ghi chú "Cùng chữ thể với thể đảo (inversion); không viết thế gốc" (n2, `ten`).
- `half-diminished-seventh`: Ghi chú "Còn gọi bán giảm".
- `polychord`: Ghi chú "Còn gọi hợp âm kép".
- `root`: Ghi chú "Các nốt khác gọi theo quãng tính từ nốt gốc: nốt ba (third), nốt năm (fifth), nốt bảy (seventh). Khác bậc 3, bậc 7 (bậc của gam)" (n2).
- `nhac-ly/tu-dien`: chữ trang không đổi (mã băm như cũ); `doi_chu` sửa 3 dòng trong khối hàng mới của `mo/thuat-ngu` (Son, modal mixture) và thêm 10 mục. Cột đầu (thuat_ngu, id thẻ ghi nhớ) không đổi chữ nào, nên tiến độ ôn thẻ đã lưu vẫn khớp.

## Kiểm định

- **Lượt 1** (Claude Opus 5.5): 13 nhận định mới hay viết lại cần nguồn (triplet n2, closely-related-keys n2, middle-c n2, modal-mixture n1–n2, root-position n2, root n2, whole-note n1, quarter-note n1, pentatonic-scale n1–n2, secondary-dominant n1–n2). Nguồn: Open Music Theory (Glossary, Triads, Notating Rhythm, Intro to Diatonic Modes), OMT 1.0 "Applied chords", giáo trình tiếng Việt. Bốn bản ghi chỉ thêm lời dịch khác ở Ghi chú (leading-tone, polychord, half-diminished-seventh; root-position phần "thế gốc") không có nhận định mới: lời dịch là lựa chọn của site.
- **Lượt 2** (Claude Sonnet, agent con độc lập, không đọc lượt 1): 13/13 đúng. Đề xuất: chuỗi quãng 2T–2T–3t–2T–3t chỉ đúng cho ngũ cung trưởng; đã sửa (pentatonic-scale n1, n2 `da-sua`, nghĩa chỉ còn "gam năm nốt trong một quãng tám"). Trang OMT Pressbooks trả 403 cho lượt 2: dùng OMT 1.0, Wikipedia (tiếng Anh) và giáo trình.
- **Review** (Claude Sonnet, agent riêng): 12 đúng, 1 phải sửa: Ghi chú ngũ cung "như Đô – Rê – Mi – Sol – La hay năm phím đen" mơ hồ (phím đen là một ngũ cung trưởng khác, Fa♯/Sol♭); sửa theo chữ đề xuất ("…như Đô – Rê – Mi – Sol – La; năm phím đen của piano cũng là một gam ngũ cung trưởng"). Đếm lại bảng tên: khớp. `doi_chu`: đúng.
- **Kiểm mẫu** (Claude Opus 5.5, kiểm thay chủ repo): triplet n2, whole-note n1, secondary-dominant n2: 3 đúng.
- Khóa lại 13 bản ghi (9 mở, 4 mới) và `nhac-ly/tu-dien` (mã băm trang như cũ) ngày 04/12/2026.

## Kiểm thử

- `node tools/khoa.mjs tinh`: mọi mục khớp.
- `npm run build` (bản thật): đạt. `npm test`: 376 phép thử, 374 đạt, 2 bỏ qua (hai phép kiểm phạm vi chỉ chạy trên nhánh `moi/…`, `them/…`), 0 hỏng. `tests/chuyen.test.mjs` so chữ thật với site cũ (`.cache/site-cu` của thư mục chính, liên kết vào worktree): `doi_chu` của `nhac-ly/tu-dien` đủ.
- `OPUS_TRINH_DUYET=chromium OPUS_TRANG="nhac-ly/tu-dien/" npm run test:trinh-duyet`: 444 đạt, 0 hỏng.
- Không cần `../opus-zero` cho các kiểm thử trên (không tạo liên kết nào ở thư mục cha).

## Cần chủ repo quyết

- **Hợp âm ghép hay hợp âm kép** (polychord): mỗi tên một trang. Tạm giữ "hợp âm ghép" (tên Từ điển đang có; review cũng chọn: "kép" đã mang nghĩa khác ở nhịp kép, dấu thăng kép); đổi thì chỉ sửa bài 32.
- **Chùm ba hay liên ba**: chọn chùm ba theo số trang và giáo trình, nhưng bài lõi 15 (tiêu đề mục "Liên ba") và nhãn công cụ tiết tấu dùng liên ba. Nếu muốn bài lõi giữ liên ba thì đảo lại (đổi `nghia` và Ghi chú của `triplet`), khi ấy 23 trang tác phẩm phải đổi.

## Việc cho các phần sau

Khi mở một trang ở phần 12, 13, 17–20 thì đổi tên bỏ theo bảng trên (danh sách trang ở cột "Trang còn dùng tên bỏ"); `luyen-tai/nghe-hop-am` gom ba việc (thế gốc, bậc 3/5/7 cho nốt hợp âm). Nhãn "liên ba" trong `src/scripts/tiet-tau.js` là việc mã (mức Vừa).

# Báo cáo: phần 16 của rà soát 12/2026 (`mo/rs-16-nghe`)

04/12/2026. Phần 16 của `plans/ben-vung/ra-soat-2026-12.md`: G3, G4, G5, G9, G11 (quanh hướng dẫn nghe: link, mục lục, câu có hạn, lỗi vặt). Chủ repo giao, coi như đã duyệt, với giới hạn: G4 chỉ đổi thứ tự, không đặt mặc định lọc bỏ bài học (quyết định 3.4 giữ nguyên).

## Lượt 1 (Claude Opus 5.5)

Mở khóa 20 trang (mỗi trang một lần, `mo_khoa` ghi lý do). Không mở bản ghi dữ liệu nào.

### G3: link tới hướng dẫn nghe, bài học có trang

- **Kiểm thử mới** `tests/link-tac-pham.test.mjs`: trang `lich-su/`, `hinh-thuc/`, `nhan-dien/` và `nghe-nhac/index`, `nghe-nhac/nghe-gi-tiep` nêu tên một tác phẩm có trang (theo cách gọi trong `TEN`, 63 bản ghi) thì phải link tới trang ấy ít nhất một lần (trang chính hay trang khai cùng `tac_pham`). Bỏ frontmatter, khối mã, mục "## Nguồn" trở xuống. `BO_QUA` có lý do: `hinh-thuc/index` (mục lục nêu bài phân tích, đã link trang hình thức), `nhan-dien/nghe-mu` (tên chỉ nằm trong khối nguồn bản thu, tiết lộ đáp án). Lần chạy đầu bắt 60 chỗ thiếu ở 17 trang; nay 0.
- Thêm link (chữ giữ như cũ, chỉ bọc link; vài chỗ thêm ngoặc chỉ rõ trang đích):
  - `nghe-nhac/nghe-gi-tiep`: 22 link (bảng "Theo tác phẩm bạn đã thích", "Theo tâm trạng", "Theo nhạc cụ"); "Bốn Mùa" kèm Mùa xuân, Mùa đông; "Dvořák Giao hưởng số 9 (chương Largo)".
  - `lich-su/nha-soan-nhac` (12 link; thêm Air của Bach vào "Nghe trước": `bach-air` trước chỉ vào được từ danh mục), `lich-su/index` (13), `lich-su/thoi-ky/baroque`, `co-dien`, `the-ky-20`, `lich-su/dong-thoi-gian`, `lich-su/duong-dai`.
  - `hinh-thuc/bien-tau` (Goldberg), `rondo` (Alla turca và K. 331), `sonata` (Pathétique), `overture` (Messiah → Hallelujah), `nhan-dien/dau-van-tay` (BWV 847, Hallelujah, K. 545, Liebestraum).
- **Cột "Hướng dẫn" trống**: bỏ cột ở `hinh-thuc/symphonic-poem` (cả ba ô trống), `scherzo`, `overture` (ô duy nhất có chữ lặp lại link ở cột đầu), `concerto` (link chuyển vào cột đầu). Không có hình vẽ lại các bảng này.

### G4: mục lục nghe

- `nghe-nhac/index`: mục "Nghe gì trong năm đầu" đưa lên trước "Các hướng dẫn nghe" (danh mục 91 mục). Không đổi mặc định lọc.
- **Chưa làm (bị chặn)**: xếp hướng dẫn nghe trước bài học và nhãn "có bản thu" cần sửa `danhMucTacPham`, `mucDanhMuc` trong `src/plugins/thanh-phan.mjs`, file của phần 1 (đang làm song song). Làm sau khi gộp phần 1; `src/scripts/danh-muc.js` chỉ lọc ở trình duyệt, không đủ.
- Câu của G1 (phần 18) cho trang này: "Nghe ở một ứng dụng khác mà không dán link vào được thì tự ghi phút:giây của từng sự kiện vào cột đầu của bảng "Theo dõi khi nghe"."

### G5: câu có hạn

- `lich-su/nhac-truyen-thong-viet-nam`: (N) đã xác minh: kỳ họp 21 của Ủy ban liên chính phủ (Hạ Môn, 30/11–5/12/2026) ghi danh **Mo Mường** vào danh sách cần bảo vệ khẩn cấp ngày 1/12/2026; trang Viet Nam của UNESCO nay liệt kê 18 yếu tố, "The art of Chèo" ở mục hồ sơ chờ xét. Sửa: 17 thành 18, thêm hàng Mo Mường vào bảng, "tính đến tháng 12/2026" cho chèo (thêm "hồ sơ đang chờ xét"), tuồng, cải lương; bỏ dòng viết tay "Cập nhật lần cuối: 11/2026"; hai nguồn mới.
- **Khác lời giao của mục**: không chuyển trang sang tầng `tham-chieu` mà giữ `ngoai-vi` và thêm `ra_soat: 2027-12` (cơ chế có sẵn cho trang tầng khác có câu dễ cũ, như `lich-su/nu-nha-soan-nhac`; `tools/ra-lai.mjs` liệt kê như `ra_lai`). Lý do: đổi sang `tham-chieu` đòi lượt 2 cho mọi nhận định (trang có 84) thay vì mẫu, và bỏ dòng "Đọc thêm, ngoài lộ trình" vốn đúng với trang. Chủ repo muốn đúng tầng `tham-chieu` thì đổi `tang`, `ra_lai` và chạy lượt 2 phần còn thiếu.
- `tools/ra-lai.mjs`: tháng 3 và tháng 9, liệt kê người trong `nha-soan-nhac.yml` có `mat: null` mà sinh trước 1940 (`nguoiCanXacNhan`; hiện 6 người: Kurtág, Pärt, Nguyễn Thị Nhung, Reich, Ashkenazy, Glass) và thoát 1, issue có thêm một mục hướng dẫn sửa. Không đổi workflow (`.github/workflows/` thuộc phần 11). Kiểm thử ở `tests/ra-lai.test.mjs`. `piano/nha-soan-nhac` ("vẫn còn sống") không mở: công cụ thay việc nhắc.
- Câu "hướng dẫn nghe đầu tiên của site về một nhà soạn nhạc nữ" ở `nghe-nhac/backer-grondahl-klage`: trang hướng dẫn nghe, để phần 18 (bảng mục 11).

### G9: nghe mù

- `src/scripts/nghe-mu.js`, `BAN_THU` (vẫn 10 bản, đủ năm thời kỳ): thay t2 (Brandenburg số 4 của Kevin MacLeod: trang tệp xếp vào thể loại "Synthesizer sound", tức bản dựng, xác nhận ý (N)), t3 (Mùa xuân), t5 (Eine kleine Nachtmusik), t8 (Für Elise) bằng Corelli, Concerto grosso Op. 6 số 4, chương 1 (Advent Chamber Orchestra, CC BY-SA 2.0); Gershwin, *Rhapsody in Blue*, mặt đĩa 1 bản thu 10/6/1924 (Gershwin, Whiteman; phạm vi công cộng ở Mỹ: bản thu công bố trước 1925, vào phạm vi công cộng từ 2025; mẫu trên Commons là PD-1923, không đúng loại cho bản thu, ghi ở hồ sơ); Bartók, Sonatina (La Pianista, CC BY-SA 3.0); Chaminade, *Automne* Op. 35 số 2 (CC BY-SA 4.0). Ba bản sau là tệp đã dùng trong `ban_thu` của bản ghi đã khóa. Mọi URL phát (mp3 trước, ogg sau) trả 200.
- Trang: ghi chú "chưa tìm được bản thu thế kỷ 20" sửa; danh sách nguồn bản thu đổi bốn dòng.
- `tests/nghe-mu.test.mjs`: đòi đủ năm thời kỳ và ít nhất hai bản thế kỷ 20; so với `recognition.js` cũ bỏ qua bốn bản đã thay.

### G11: lỗi vặt

- `lich-su/opera`: *Hänsel und Gretel*; dòng Countertenor viết lại "Giọng nam hát ở âm vực của giọng nữ (tương đương contralto, mezzo-soprano hay soprano)" (theo COD như lần kiểm trước; không thêm "giả thanh").
- `lich-su/nha-soan-nhac`: "Giao hưởng số 6 *Bi tráng*" đổi thành "*Pathétique*" (không tìm thấy nguồn cho tên tiếng Việt "Bi tráng"; tên gốc theo IMSLP).
- Goldberg: ở các trang đã mở dùng "Biến tấu Goldberg" (tên bản ghi); `hinh-thuc/bien-tau` giữ tên tiếng Anh trong ngoặc. Các trang `piano/` ("Goldberg Variations", "Biến khúc Goldberg" ở `piano/not-hoa-my`, `piano/lich-su-dan`) không mở chỉ vì tên.
- "hộp tắt tiếng (con sordino)" ở `nghe-nhac/dvorak-9-largo`: trang hướng dẫn nghe, để phần 18.

### Link `dolmetsch.com` (lời giao)

`nhac-ly/20-doc-tong-pho` không thuộc phần 16: không mở.

## Lượt 2 (Claude Sonnet 5.5)

21 nhận định đổi chữ hay mới cần nguồn (câu `ve-site` không qua lượt 2): 20 đúng, 1 sai, 2 chưa chắc lúc đầu.

- **Sai**: `lich-su/nhac-truyen-thong-viet-nam` n55. Ngày 20/10/2021 là Văn phòng Chính phủ (công văn 7611/VPCP-KGVX) truyền đạt ý kiến **Phó** Thủ tướng, không phải "Thủ tướng" (chữ có từ lần kiểm trước; Cục Di sản viết gọn). Trang sửa thành "Văn phòng Chính phủ truyền đạt ý kiến Phó Thủ tướng đồng ý…", thêm nguồn VietnamPlus 2021.
- **Chưa chắc**: dấu hiệu của t5 (Bartók: "nhịp đổi giữa 2/4 và 3/4", "tay trái lặp một hình nốt") và t8 (Chaminade: "fff", "pp") cần bản nhạc. Lượt 1 bỏ các chi tiết ấy khỏi `dau_hieu`, giữ phần lượt 2 đã xác nhận, ghi kết quả `dung` kèm ghi chú.
- Vì mẫu của trang Đọc thêm `nhac-truyen-thong-viet-nam` có câu sai, lượt 2 kiểm thêm cả trang (65 nhận định còn lại): 58 đúng (3 câu lượt 2 không mở nguồn, chỉ dựa kiến thức chung: ghi `khong-chac`), 0 sai, 10 chưa chắc tổng cộng. Giải quyết từng câu trong hồ sơ: 3 câu đã bỏ từ lần trước (n18, n52, n69, lượt 2 cũng không thấy nguồn), 6 câu giữ theo nguồn lượt 1 trích nguyên văn (n10, n14, n19, n25 luận án Cồ Huy Hùng, n49 Báo Lào Cai, n68 Văn chương Phương Nam), n9 đổi "18 link" thành "19 link" (thêm VietnamPlus)..

## Review (Claude Sonnet 5.5)

Câu `ve-site` (link, bảng bỏ cột, đổi thứ tự, nghe mù) kiểm trên trang và `nghe-mu.js`: đúng hết. Mã: không có chỗ phải sửa. Đã theo ba góp ý: issue của `ra-lai.mjs` khi chỉ có người cần xác nhận (không còn bảng trang rỗng, câu mở đầu đếm cả người; kiểm thử thêm), bỏ dòng trống thừa trong `BAN_THU`, ghi chú cũ "trang đích chưa chuyển" ở `hinh-thuc/concerto` n27, n29. Khi gộp lượt 2, một lỗi của script lượt 1 lộ ra: các câu `da-bo` của `nhan-dien/nghe-mu` (bốn bản thu cũ) bị xóa kết quả lượt 2 cũ; đã khôi phục từ `main` (câu không đổi chữ).

## Kiểm mẫu (Claude Opus 5.5 thay chủ repo)

5 nhận định, 5 đúng: `lich-su/opera` n36 (*Hänsel und Gretel*, IMSLP), `lich-su/nha-soan-nhac` t3 (*Pathétique*, IMSLP Op. 74), `hinh-thuc/bien-tau` n38 (aria và 30 biến tấu, IMSLP BWV 988), `nhan-dien/nghe-mu` n42 (Commons: thu 10/6/1924, phạm vi công cộng), `lich-su/nhac-truyen-thong-viet-nam` n84 (Mo Mường trên trang Viet Nam của UNESCO).

## Kiểm thử

Khóa lại cả 20 trang; `node tools/khoa.mjs tinh` thoát 0. Bản thật (`npm run build`) đạt; `npm test` 379 phép thử: 377 đạt, 2 bỏ qua (kiểm thử phạm vi của nhánh lô và nhánh `them/`). Máy có `../opus-zero` và `.cache/site-cu/` (symlink), nên phép so với site cũ chạy thật. Trên CI, nơi không có hai thư mục ấy, các phép đó tự bỏ qua. `npm run test:trinh-duyet` trên Chromium, WebKit và Firefox: 985 phép thử, 984 đạt, 1 bỏ qua. `npm run lighthouse` đạt luật 7 trên trang chủ, `hinh-thuc/bien-tau` và `hinh-thuc/concerto`. Riêng `concerto` có hiệu năng 96 và CLS 0,119, vẫn trong ngưỡng.

## Còn mở, chờ chủ repo

- G4: xếp hướng dẫn nghe trước bài học và gắn nhãn "có bản thu" ở `src/plugins/thanh-phan.mjs`. Việc này làm sau khi gộp phần 1. Mặc định lọc vẫn theo quyết định 3.4.
- G5: `lich-su/nhac-truyen-thong-viet-nam` đang dùng `ra_soat: 2027-12`, chưa chuyển sang tầng `tham-chieu`.
- G11: tên "Bi tráng" đã bỏ, thay bằng tên gốc *Pathétique*.
- Nghe mù t3 (Whiteman 1924): bản thu thuộc phạm vi công cộng ở Mỹ. Mẫu giấy phép trên Commons (PD-1923) chưa đúng loại; có thể báo cho Commons.
- `AGENTS.md` chưa nhắc phép kiểm người còn sống của `ra-lai.mjs` và `tests/link-tac-pham.test.mjs`. Việc này thuộc mục M12.
- Phần 18: câu "đầu tiên của site" ở `backer-grondahl-klage`, chữ "con sordino" ở `dvorak-9-largo`, tên Goldberg ở các trang `piano/`.

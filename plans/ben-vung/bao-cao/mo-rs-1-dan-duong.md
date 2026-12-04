# mo/rs-1-dan-duong: phần 1 của rà soát 12/2026, dẫn đường cho người mới và người quay lại

Nhánh `mo/rs-1-dan-duong` từ `main` (`be31f4e`), Claude Opus 5.5 (agent, worktree riêng), 04/12/2026. Làm phần 1 của `plans/ben-vung/ra-soat-2026-12.md`: U1, U2, U3, U4. Việc bằng mã, mức Vừa: không mở khóa trang hay bản ghi nào (`node tools/khoa.mjs tinh` đạt). Chưa push, chưa gộp `main`.

## Đo lại các ý (A)

Đo trên mã và bản build của `main` trước khi sửa; mọi ý đều tái hiện:

- U1: từ Bài 0 bấm "Tiếp" 65 lần mới tới Hai tuần đầu tiên (đếm theo `menu()` của `main` trên các trang của bản build); "Tiếp" của `piano/10-bai-dau-tien` là `piano/nam-ngon`. Chặng chỉ lưu khi người học đánh dấu một ô (`muc-do.js`: `hien(true)` chỉ chạy ở sự kiện `oz:check`).
- U2: `goi-y.js` chỉ đọc `pianoLevel` và `placement`; không đọc bài đang tập, ngày tập hay bài nhạc lý đã xong.
- U3: ba cách tính khác nhau: trang chủ lấy `placement.start` (không biết bài đã xong), kế hoạch ở `piano/` lấy bài đầu tiên chưa xong từ bài 1 (không biết `placement`), mục lục `nhac-ly/` không chỉ bài kế, câu hỏi cuối bài không có link sang bài sau.
- U4: `placement.js` lưu `{ date, start, ten, href }`; mở lại trang luôn về "Câu 1/28". Việc đã đánh dấu ở phần 1 bị gạch ngang (luật chung của danh sách việc, `thanh-phan.css`).

## U3: một hàm "bài kế"

`src/scripts/bai-ke.js` (mới, không đọc DOM hay `localStorage`): `BAI_NHAC_LY` (chuyển từ `ke-hoach.js`, thứ tự gợi ý cũ: 28–31 trước 21), `baiDaXong`, `soBaiBatDau`, `baiKe(xong, placement)`. Bài kế là bài đầu tiên chưa có trong `store.lessons`, tính từ `placement.start` (`"done"`: từ bài 15); từ đó đã xong hết thì bài đầu tiên chưa xong của cả danh sách; xong mọi bài thì `null`. Dùng ở bốn nơi:

- kế hoạch tập (`ke-hoach.js`): `trangThaiTu` đọc thêm `placement`; không có `placement` thì kết quả như `plan.js` cũ (phép thử so với bản cũ trên 400 trạng thái vẫn đạt);
- ô gợi ý tập ở trang chủ (`goi-y.js`): qua kế hoạch (U2);
- mục lục Nhạc lý (`trang-thai-bai.js`): nhãn "bài tiếp theo" cạnh link bài kế, dòng "Bài tiếp theo: bài N: …" dưới thanh tiến độ (`.oz-lesson-bar` giữ chỗ 5em thay 3,4em);
- câu hỏi cuối bài (`quiz.js`): ở bài nhạc lý (`nhac-ly/NN-…`), khối `.oz-quiz` có thêm `data-bai-ke` (thư mục, các bài có trong bản build; `quiz(src, trang)` trong `thanh-phan.mjs`, `opus-markdown.mjs` truyền trang); làm hết câu hỏi thì dòng kết thêm "Bài tiếp theo: bài N: …" (link, hay "sắp có").

## U1: người mới

- `src/nhom.mjs`: `BAT_DAU_PIANO` (`piano/hai-tuan-dau`, `piano/10-bai-dau-tien`) thuộc nhóm Bắt đầu, xếp ngay sau Bài 0. Thứ tự mới của nhóm: Bài 0 → Hai tuần đầu tiên → 10 bài đầu tiên → Kiểm tra đầu vào → Lộ trình piano năm đầu → … Từ Bài 0 tới Hai tuần đầu tiên còn 1 lần "Tiếp" (trước: 65). 10 bài đầu tiên dẫn tới bài kiểm tra đầu vào, khớp việc đầu tiên của phần 1 bài kiểm tra («Chơi được bằng hai tay vài bài đơn giản, như 10 bài đầu tiên»). Nhãn và màu trên tiêu đề hai trang đổi theo (Bắt đầu). `tests/giao-dien.test.mjs`: phép so với `plans/lam-lai/anh-xa.md` trừ hai trang này (kiểm riêng là Piano trong anh-xa.md, Bắt đầu trong nhom.mjs); phép thử mới cho thứ tự menu.
- Ô "Hôm nay tập gì?" dựng sẵn (người chưa lưu gì): «Mới bắt đầu? Theo Hai tuần đầu tiên bên phím đàn, rồi 10 bài đầu tiên.», nút "Tôi mới bắt đầu" (tắt tới khi script chạy; bấm thì lưu `pianoLevel: { stage: 1, date, updated }` như trang kiểm tra đầu vào, ô vẽ lại theo chặng 1), rồi lời mời làm bài kiểm tra cho người đã chơi được. Người có tiến độ mà chưa có chặng cũng thấy link Hai tuần đầu tiên và nút ấy.

## U2: trang chủ cho người quay lại

Ô `goi-y-tap` (không thêm khối mới; quyết định 3.11) dùng chung logic với kế hoạch ở trang Piano: `dungGoiY(data, tiến độ, hôm nay)` hiện ô riêng khi có chặng, kết quả nhạc lý, bài nhạc lý đã xong, bài đang tập hay ngày đã tập. Gồm: chặng; "Nên bắt đầu với" chỉ khi chưa có bài đang tập; "Buổi tập hôm nay (khoảng N phút, như ở trang Piano)" là danh sách của `tinhKeHoach` (bài đang tập lâu chưa tập nhất, bài nhạc lý kế, kỹ năng, nghe); "Chuỗi ngày tập: N ngày liên tiếp" (`chuoiNgay` của `tien-do.js`) và link Nhật ký luyện tập. Dữ liệu link thêm vào `data-goi-y` (`hai_tuan`, `muoi_bai`, `nhat_ky`, `ke_hoach`, và `goc`, `trang` như kế hoạch). Script trang chủ thêm `bai-ke.js` và `ke-hoach.js` (vài KB, không tải gì khác).

Câu dưới nút "Tôi đang tập" (`tap-bai.js`): «Bài sẽ hiện trong kế hoạch tập hôm nay ở trang chủ và trang Piano.», hai chữ cuối là link (`/opus/`, `/opus/piano/#phan-oc-nhac-va-luyen-tai-hom-nay`), vùng bấm cao 44 px.

## U4: bài kiểm tra đầu vào

- `store.placement` thêm `ket_qua: [{ n, dung, tong }]` (chỉ thêm trường; `date`, `start`, `ten`, `href` giữ nguyên). Mở lại trang: "Kết quả lần trước (dd/mm/yyyy)", gợi ý, bảng "Đã nắm / Cần học" và nút "Làm lại"; `ket_qua` thiếu (dữ liệu site cũ), lệch khối hay hỏng thì làm từ câu 1 (`ketQuaDaLuu`).
- Phần 1: dải dính đáy `.oz-muc-do-dai` "Chặng của bạn: N. Tên · Xem kết quả" (link xuống ô kết quả, `id="ket-qua-chang"`), là con của khối `.oz-piano-level` nên chỉ dính khi đang xem danh sách; hiện khi đã đánh dấu hay đã lưu. Việc đã đánh dấu trong khối không gạch ngang.

## Kiểm thử

Mới: `tests/bai-ke.test.mjs` (bài kế, kế hoạch đọc `placement`, `data-bai-ke` và câu dẫn của câu hỏi, đọc lại kết quả bài kiểm tra; trên bản build: "Tiếp" của Bài 0 là Hai tuần đầu tiên, trang chủ dựng sẵn có link Hai tuần đầu tiên và nút); `tests/trinh-duyet/kiem-dan-duong.mjs` (ba trình duyệt: U1 bấm "Tôi mới bắt đầu"; U2 đặt sẵn bài đang tập và hai ngày tập, trang chủ có tên bài và "Chuỗi ngày tập: 2 ngày"; U3 xong câu hỏi bài 3 thì câu hỏi, mục lục, trang Piano, trang chủ cùng chỉ bài 4; U4 trả lời hết, tải lại vẫn thấy kết quả, dải dính đáy, không gạch ngang). Sửa theo: `tests/khung-d2.test.mjs`, `tests/giao-dien.test.mjs`, `tests/tap-bai.test.mjs` (chú thích), `tests/trinh-duyet/kiem-thanh-phan.mjs` (chữ mới của ô gợi ý).

Kết quả (máy local, có `../opus-zero` và `.cache/site-cu/` qua liên kết tạm, nên các phép so với site cũ cũng chạy):

- `node tools/khoa.mjs tinh`: đạt (mọi mục khớp).
- `npm run build`: đạt (258 trang).
- `npm test`: 365 phép thử, 363 đạt, 0 hỏng, 2 bỏ qua (như `main`).
- `npm run test:trinh-duyet` (ba trình duyệt): lần đầu hỏng ở `kiem-hien-thi.mjs`: hai link mới trong dòng nhắc dưới nút "Tôi đang tập" (`span.oz-stats` trong `.oz-piece-actions`, không phải đoạn văn nên không được miễn) cao 18 px trên màn hình cảm ứng; sửa bằng CSS (link ấy `inline-flex`, cao từ 44 px). Lần hai: 900 phép thử, 898 đạt, 1 hỏng, 1 bỏ qua; chỗ hỏng là phép thử mới của nhánh (Firefox, U3): `TypeError: error loading dynamically imported module: …/_astro/ui-core….js`, lần nạp giao diện tìm kiếm bị bỏ dở khi phép thử chuyển trang nhanh; bỏ qua lỗi ấy như `kiem-ung-dung.mjs` đã làm. Chạy lại `kiem-dan-duong.mjs` và `kiem-tap-bai.mjs` trên ba trình duyệt: 18/18 đạt.
- `npm run lighthouse` (trang chủ, `bat-dau/tom-tat/`, `hinh-thuc/bien-tau/`): hiệu năng 100, 99, 100; trợ năng, thực hành tốt, SEO 100. Thêm ba trang đã đổi (`LH_TRANG`): `nhac-ly/` 100, `bat-dau/kiem-tra-dau-vao/` 99, `nhac-ly/03-truong-do/` 96 (CLS 0,108: khuông nhạc vẽ khi tới gần màn hình; nhánh chỉ thêm `data-bai-ke` vào khối câu hỏi, chưa so với `main`); ba mục còn lại 100. Đều đạt luật 7.

## Gộp `main` (`cdb3318`, rồi `0386b6f`) và sửa theo review

Review (Sonnet, chỉ đọc diff) không có chỗ phải sửa; năm ý nhỏ làm luôn khi gộp `main` (phần 2, 4 (U5), 6, 8, 10, 11 đã vào `main`):

- Xung đột: `src/scripts/quiz.js` (phía `main` thêm `esc` của `lien-ket.js`; giữ cả `bai-ke.js` và `lienKet` của nhánh), bảng mục 2 của file rà soát (giữ "xong" của phần 1 và phần 2). Dòng trạng thái đầu file rà soát thành "đang làm giai đoạn I".
- Dòng nhắc sao lưu (`nhac-sao-luu.js`, M3) tự thêm lại khi ô gợi ý bị dựng lại (MutationObserver, gỡ dòng cũ trước khi thêm), nên `ve()` của U2 chạy lại không làm lặp hay mất dòng nhắc. Phép thử mới trong `kiem-dan-duong.mjs`: người có ngày tập cũ, chưa sao lưu, bấm "Tôi mới bắt đầu": vẫn đúng một dòng nhắc.
- `cauBaiKe` (quiz.js) nhận bài đang xem: bài kế đứng trước bài vừa xong theo thứ tự gợi ý thì ghi "Bài còn dở: …" thay "Bài tiếp theo: …" (phép thử trong `tests/bai-ke.test.mjs`).
- `goi-y.js`: phần đưa ô lên trước các lối vào tách thành `duaLen`, chạy sau mỗi lần vẽ (bấm "Tôi mới bắt đầu" thì ô lên ngay); `pageshow` mà dữ liệu đã bị xóa thì ô về phần dựng sẵn (nút bật) và về chỗ cũ. Phép thử trong `kiem-dan-duong.mjs` (U1). Chiều cao: ô dựng sẵn chỉ đổi khi người học đã có dữ liệu (Lighthouse đo trang chủ không có dữ liệu: CLS 0); với người có dữ liệu, ô vốn được dựng lại và chuyển chỗ (như `homeOrder()` cũ), chừa chiều cao tối thiểu không bỏ được việc chuyển chỗ ấy nên chưa làm.
- `.oz-muc-do` có `scroll-margin-top` (thanh trên của Starlight không che ô kết quả khi bấm "Xem kết quả"; phép thử U4 kiểm).
- Phép thử U4 lấy số câu mỗi bài từ `data-placement`.

CLS của `nhac-ly/03-truong-do/` (Lighthouse, 3 lần, máy local): `main` (`cdb3318`, build trong worktree tạm) 0,045, hiệu năng 99; nhánh sau khi gộp 0,045, hiệu năng 99. Không lùi; số 0,108 ở lần đo trước là lúc máy chạy song song nhiều bộ kiểm thử của agent khác.

Lần chạy ba trình duyệt sau lần gộp đầu: 1140 phép thử, 1134 đạt, 2 hỏng, 4 bỏ qua. Hỏng (1) phép thử mới của nhánh trên WebKit: «Unhandled Promise Rejection: TypeError: Importing a module script failed.», do phép thử mở trang 404 để đặt dữ liệu rồi rời ngay khi trang ấy đang nạp module; sửa: đặt dữ liệu bằng `addInitScript` (một lần mỗi thẻ, cờ ở `sessionStorage`), không mở trang trung gian. (2) `firefox: micro: bấm hai lần…` (mã của `main`, không do nhánh): Audio Session `playback` thay `play-and-record`; lần chạy đủ sau không lặp lại.

Kiểm thử sau lần gộp thứ hai (`main` `0386b6f`, thêm phần 14, M1/M11): `npm run build` đạt; `node tools/khoa.mjs tinh` đạt; `npm test` 391 phép thử, 389 đạt, 0 hỏng, 2 bỏ qua; `npm run test:trinh-duyet` (ba trình duyệt) 1140 phép thử, 1136 đạt, 0 hỏng, 4 bỏ qua; `npm run lighthouse`: trang chủ 100, `bat-dau/tom-tat/` 99, `hinh-thuc/bien-tau/` 99; thêm `nhac-ly/03-truong-do/` 99 (CLS 0,045), `nhac-ly/` 100, `bat-dau/kiem-tra-dau-vao/` 100; trợ năng, thực hành tốt, SEO đều 100.

## Còn lại, cho phần sau

- `luyen-tap/` có "Trước" là `nghe-nhac/debussy-golliwogg` (ranh giới hai nhóm menu Tác phẩm và Luyện tập): U1 chỉ yêu cầu đổi chỗ hai trang người mới; chưa đổi.
- `bat-dau/kiem-tra-dau-vao` vẫn có "Tiếp" là Lộ trình piano năm đầu dù kết quả là chặng khác (phân trang tĩnh); ô kết quả và dải dính đáy dẫn tới trang chặng.
- Trang đã khóa, không mở ở phần này: dải mực trang chủ vẫn mời "Bắt đầu từ số 0" (Bài 0) cho mọi người (`index`); mô tả nhóm Bắt đầu ở thẻ trang chủ ("Bài 0, kiểm tra đầu vào, mỗi ngày tập gì") chưa nhắc Hai tuần đầu tiên (đổi `mo_ta` trong `src/nhom.mjs` phải sửa thẻ trong `index.md`). Phần 12 (N4: bốn danh sách "bắt đầu ở đây") nên xem lại hai chỗ này khi mở `index`.
- Kế hoạch tập ở chặng 1 chưa có bài đang tập vẫn gợi ý "Chọn một bài cho chặng 1" (tới `piano/tac-pham-theo-cap`) như `plan.js` cũ; ô trang chủ có thêm "Nên bắt đầu với: Hai tuần đầu tiên, 10 bài đầu tiên". Phần 3 (P5, bài để "đang tập" ở chặng 1) xử lý chỗ này.

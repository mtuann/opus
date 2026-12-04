# Báo cáo: phần 2 của rà soát 12/2026, an toàn dữ liệu người học (`mo/rs-2-du-lieu`)

04/12/2026, Claude Opus 5.5. Phần 2 của `plans/ben-vung/ra-soat-2026-12.md` (M6, M3). Việc bằng mã, không mở khóa trang hay bản ghi nào (`node tools/khoa.mjs tinh` đạt). Mức review: Vừa (script, CSS).

## M6. File sao lưu nhập vào không được lọc

**Đo lại trước khi sửa** (ý (A) của mục): script Node gọi `chuanHoa`, `gop`, `moTa`, `tomTat` của `src/scripts/sao-luu.js` và `dungBangNangLuc` của `src/scripts/nang-luc.js` với một file có `<img src=x onerror=…>` ở khóa ngày, ở `store.skills.intervals.n` và ở `store.lessons`: `chuanHoa` nhận file, bản thu `mime: "text/html"` đi qua, thẻ có nguyên trong HTML của tóm tắt trang Dữ liệu và của bảng năng lực; `store.lessons` giữ nguyên thẻ (`quiz.js` dựng nó bằng `innerHTML`). Tái hiện đủ.

**Sửa**:

- `chuanHoa` lọc theo kiểu (`locTienDo`, `locBanThu`): khóa ngày phải là `yyyy-mm-dd`; trong một ngày, số đếm (`TRUONG_SO`) ép thành số, `tasks` thành đúng/sai, `note` là chuỗi, trường lạ chỉ giữ khi là số hay đúng/sai. Kho: `lessons` chỉ nhận ngày; `skills`, `cards`, `blind`, `pianoLevel` chỉ giữ trường số, đúng/sai, chuỗi ngày; `skillHist`, `noteStats` thành cặp số; `checks` là ngày; `listen.marks` là số; `blindLog` cần ngày hợp lệ; phần khác giữ nguyên. Bản thu: `id` số dương, `mime` phải là `audio/*` (nhận `audio/webm;codecs=opus`), `data` là chuỗi, nhãn cắt 200 ký tự. `settings.sound` chỉ nhận `piano`, `synth`; `exported` phải là thời điểm ISO.
- Hai trường của phần 8 (gộp vào `main` ở 8d0adcd, theo lời nhắn của phiên chính): `store.keysigRange` chỉ nhận `"4"`, `"7"`; `store.metronome` chỉ nhận `{ bpm: số, phach: số, nhan: đúng/sai }` (trường thừa bỏ). Sai kiểu thì bỏ cả trường, máy đếm nhịp và luyện hóa biểu dùng mặc định. Phép thử "giữ hai trường của phần 8…" trong `tests/luyen-tap.test.mjs`. Nhánh này tạo từ `main` trước 8d0adcd, chưa rebase: phiên chính gộp và chạy lại kiểm thử.
- Dữ liệu đúng định dạng đi qua nguyên vẹn: kiểm với 200 bộ dữ liệu sinh như `gen` của `../opus-zero/tests/data.mjs` (`sinh` trong `tests/luyen-tap.test.mjs`).
- `esc` ở ba chỗ: tóm tắt trang Dữ liệu (`tomTat`), bảng năng lực (`nang-luc.js`, thêm `Number(ema)`), đầu câu hỏi (`quiz.js`, ngày đã hoàn thành). Dữ liệu đã lưu trong máy từ trước (không qua `chuanHoa`) cũng không chèn được gì.
- Đã xem các chỗ khác dựng HTML từ `opus-zero:v1` (`bai-dang-tap.js`, `ke-hoach.js`, `nhat-ky.js`, `nghe-mu.js`, `thu-am.js`, `trang-thai-bai.js`, `tap-bai.js`, `muc-do.js`): đã thoát ký tự hay dùng `textContent`.

**Kiểm thử**: `tests/luyen-tap.test.mjs`, hai phép mới ("file nhập vào được lọc theo kiểu…", "ba chỗ dựng HTML… đều thoát ký tự"); `tests/trinh-duyet/kiem-du-lieu-nguoi-hoc.mjs` (ba trình duyệt): nhập file có thẻ HTML ở tên file, khóa ngày, ngày đã học, số lần kỹ năng, bản thu `text/html`, rồi gộp: không có `<img>` nào trong ô, `window.__ozXss` không được đặt, không bản thu nào vào IndexedDB; trang câu hỏi với ngày đã học có thẻ: thẻ hiện thành chữ.

## M3. Dữ liệu người học có thể mất mà không ai báo

**Đo lại**: `src/` không gọi `navigator.storage.persist()`; `doc()` của `src/scripts/tien-do.js` trả `{ days: {} }` khi JSON hỏng, lần ghi sau đè mất bản gốc; `ghi()` trả `false` nhưng không chỗ nào báo; không có trường phiên bản. Đúng như mục ghi. Ý (N) về Safari: nguồn là WebKit, "Full Third-Party Cookie Blocking and More" (24/3/2020, https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/): ITP xóa mọi dữ liệu do script ghi (localStorage, IndexedDB, service worker và bộ đệm của nó) sau bảy ngày dùng Safari mà không tương tác với site; ứng dụng web đã thêm vào màn hình chính có đếm ngày riêng, WebKit "không dự kiến" dữ liệu của chúng bị xóa. Đúng như ý (N).

**Sửa**:

- **JSON hỏng** (`docChuoi`, `doc` trong `tien-do.js`): chuỗi đã lưu không đọc được, hay không phải `{ days: {…} }`, thì chép nguyên sang `opus-zero:v1:hong` trước khi lần ghi sau đè lên. Giữ bản hỏng đầu tiên (không đè). Không chép được (bộ nhớ đầy) thì ngừng ghi trong lần mở trang ấy, để không mất bản gốc. Trang Dữ liệu có dòng "Trình duyệt này từng có dữ liệu học không đọc được…" và nút "Tải bản dữ liệu hỏng" khi có khóa ấy. `sao-luu.js` đọc và ghi qua `tien-do.js` (trước đây tự đọc, tự ghi, nên bỏ qua các bước trên).
- **Ghi hỏng thì báo một lần**: dải `.oz-ghi-hong` (`role="alert"`, nút "Đóng" 44 px) ở cuối màn hình, một lần mỗi lần mở trang, kèm sự kiện `oz:ghi-hong`. Không in.
- **Trường `v`**: mỗi lần ghi đặt `v: 1` (`PHIEN_BAN`), số lớn hơn (do bản site mới hơn ghi) thì giữ. Không có `v` đọc như phiên bản 1 (dữ liệu của site cũ). Chỉ thêm trường, không đổi trường cũ; `gop` giữ `v` của máy này. Ba kiểm thử so với `progress.js` cũ (`luyen-tai`, `nghe-mu`, `nhan-dien`; chỉ chạy khi có `../opus-zero/`) bỏ `v` trước khi so.
- **`persist()`**: sau lần ghi thành công đầu tiên, nếu trình duyệt có `navigator.storage.persist` và chưa xin lần nào (`opus-zero:luu-ben`, ghi ngày xin), gọi `persisted()` rồi `persist()`. Chỉ xin một lần, vì Firefox hỏi người dùng.
- **Nhắc sao lưu** ở ô gợi ý tập (trang chủ): module mới `src/scripts/nhac-sao-luu.js`, nạp cùng bộ chọn `.oz-goi-y` (thêm một dòng vào `LUAT` của `tai.js`; không sửa `goi-y.js`, `thanh-phan.mjs` của phần 1). Module gọi `mount` của `goi-y.js` trước (chỉ chạy một lần) rồi thêm dòng `.oz-nhac-sao-luu`; ô bị dựng lại thì tự thêm lại (MutationObserver). Nhắc khi có ít nhất một ngày có luyện tập (`mucNgay` > 0) và từ 14 ngày (`NGUONG`) chưa sao lưu: "Đã N ngày bạn chưa sao lưu dữ liệu học." hay "Bạn chưa sao lưu dữ liệu học lần nào." (tính từ ngày luyện tập đầu tiên), rồi "Tiến độ chỉ nằm trong trình duyệt này: tải bản sao lưu…", link `/opus/luyen-tap/du-lieu/` (trang đã khóa; kiểm thử Node kiểm). Ngày sao lưu: `store.saoLuu`, ghi khi bấm "Tải file sao lưu" ở trang Dữ liệu (sau khi đã tạo file, nên file không có ngày của chính nó; nhập lại file của chính mình vẫn "không có gì mới").
- CSS ở cuối `src/styles/thanh-phan.css` (mục "An toàn dữ liệu người học"), không chen vào mục ô gợi ý tập để dễ gộp với phần 1.

**Kiểm thử**: `tests/du-lieu-nguoi-hoc.test.mjs` (mới; localStorage, document, navigator giả): nhận ra chuỗi hỏng, dữ liệu site cũ không bị coi là hỏng; chép sang `:hong` và giữ bản đầu; không chép được thì không ghi đè, báo một lần; bộ nhớ đầy thì báo một lần; `v` và giữ số lớn hơn; xin lưu bền một lần; số ngày chưa sao lưu và chữ của dòng nhắc. `tests/trinh-duyet/kiem-du-lieu-nguoi-hoc.mjs`: dữ liệu hỏng được giữ và tải về; tải sao lưu thì ghi `saoLuu`; bộ nhớ đầy (giả `Storage.prototype.setItem`) thì có dải báo nằm trong 360 px, nút cao từ 44 px, đóng được; trang chủ nhắc đúng ba trường hợp (chưa sao lưu lần nào, 20 ngày, vừa sao lưu), không tràn ngang ở 360 px.

## Kiểm thử của phần

- `npm run build`: đạt (258 trang).
- `npm test` (sau commit cuối, build lại): 366 phép, 363 đạt, 3 bỏ qua, 0 hỏng. Máy này không có `../opus-zero/` cạnh worktree, nên các phần so với JS của site cũ bỏ qua.
- `node tools/khoa.mjs tinh`: khớp.
- `npm run test:trinh-duyet` (ba trình duyệt): đạt: 900 phép, 899 đạt, 1 bỏ qua, 0 hỏng (Chromium, WebKit, Firefox; 41 phút). Lần chạy đầu có log bị một agent khác ghi đè cùng tên file (lỗi trong log là của worktree khác), nên chạy lại với tên log riêng. Sau commit keysigRange, metronome: build lại, `kiem-du-lieu-nguoi-hoc.mjs` 12/12 đạt trên ba trình duyệt.
- `npm run lighthouse`: đạt lần đầu: trang chủ 100, `bat-dau/tom-tat` 99, `hinh-thuc/bien-tau` 100 hiệu năng; trợ năng, thực hành tốt, SEO đều 100; TBT 0 ms, CLS tối đa 0,009.

## Còn lại, cần chủ repo

- Review mức Vừa (Haiku hay Sonnet đọc diff) chưa làm: lời giao không cho dùng agent con.
- Chưa chạy được ba kiểm thử so với `progress.js` cũ (cần `../opus-zero/`); đã sửa chúng để bỏ `v` trước khi so. Chạy `npm test` ở thư mục chính (có `opus-zero` cạnh) trước khi gộp.
- Khi gộp với phần 1: `tai.js` có dòng `.oz-goi-y` thứ hai ngay sau dòng của `goi-y.js`; nếu U4 đổi `goi-y.js` thành dựng lại ô khi tiến độ đổi, dòng nhắc vẫn tự thêm lại. `mount` của `goi-y.js` phải còn gọi lại được mà không chạy hai lần (hiện có `dataset.ready`).
- AGENTS.md chưa ghi `opus-zero:v1:hong`, `opus-zero:luu-ben`, `store.saoLuu`, trường `v`, module `nhac-sao-luu.js`: nên thêm vài dòng ở mục tiến độ khi gộp (ngoài phạm vi lời giao).
- Ngưỡng 14 ngày và câu nhắc là lựa chọn của lượt này; chủ repo muốn khác thì đổi `NGUONG` trong `src/scripts/nhac-sao-luu.js`.

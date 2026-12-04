# Báo cáo: phần 11 của rà soát 12/2026, M1 và M11 (`mo/rs-11-deploy`)

04/12/2026. Làm M1 (cổng deploy) và M11 (soundfont) của `plans/ben-vung/ra-soat-2026-12.md`. Chưa làm M5 (nâng gói: chờ các nhánh đang chạy gộp xong) và M2 (chờ chủ repo đồng ý). Không mở khóa trang hay bản ghi nào. Mức Lớn vì sửa workflow deploy: một agent Sonnet review diff, sửa theo review, kiểm lại một vòng.

## M1. Trang lên bản thật nhờ khóa không qua phép thử trình duyệt (xong)

Đo lại ý (A): đúng. Với mốc `HEAD~30` (trước nhánh `them/bach-prelude-fugue-sol-thu` và `mo/sau-dot-4`), `trangDaDoi` cũ chỉ thấy 7 trang có file đổi; ba trang chỉ mới khóa (`piano/tac-pham/bach-prelude-fugue-sol-thu`, `haydn-xvi-27`, `scarlatti-k208`) không vào mẫu. Bản mới cho ra 10 trang.

- **`tools/trang-mau.mjs`**:
  - `trangMoiKhoa`: khóa trong `trang` của `kiem-dinh/khoa.json` ở cây làm việc mà ở mốc chưa có (`git show <mốc>:kiem-dinh/khoa.json`; mốc chưa có file thì mọi trang đã khóa đều mới). Mốc như trước: `OPUS_NEN`, không thì merge-base với `main` (hàm chung `mocSoSanh`).
  - `trangDaDoi`: trang có file đổi, rồi trang mới khóa, không trùng.
  - `chiaTrangDoi`: trang đã đổi có trong bản build chia thành `mau` (8 trang đầu, `TOI_DA_TRANG_DOI`: mọi phép thử và Lighthouse như trước), `nhe` (phần vượt, tối đa `TOI_DA_TRANG_NHE` = 40: chỉ bộ nhẹ `kiem-hien-thi`, `kiem-tro-nang`) và `bo` (còn lại).
  - `trangNhe`: trang mẫu cộng `nhe`; `tests/trinh-duyet/chung.mjs` xuất `TRANG_NHE`, hai file bộ nhẹ dùng nó.
  - Dòng lệnh `node tools/trang-mau.mjs [dist]`: in số trang ở từng bộ và tên từng trang; trên GitHub Actions trang bị bỏ thêm một dòng `::warning::`.
  - Chọn bộ nhẹ thay chia `matrix`: một job, không cài và build lại. Đo ở máy (Chromium, hai file bộ nhẹ, 9 trang): 102 s, chừng 11 s mỗi trang, nên 40 trang thêm chừng 7 phút vào job 30 phút.
- **`tools/chon-phan-ci.mjs`**: `--deploy` in thêm danh sách trang mới khóa từ mốc (bỏ qua mốc rỗng hay toàn số 0, như `fileDoi`).
- **`.github/workflows/deploy.yml`**: bước mới "Trang đã đổi" (sau build, trước kiểm thử) chạy `node tools/trang-mau.mjs` với `OPUS_NEN` là mốc; chú thích đầu file ghi luật mới. Bước kiểm thử không đổi: `chung.mjs` tự tính trang với cùng `OPUS_NEN`.
- **`AGENTS.md`**: dòng trang mẫu ghi thêm trang mới khóa, bộ nhẹ và trần.
- Kiểm thử Node (`tests/chon-phan-ci.test.mjs`): trang mới khóa (thứ tự, không trùng với trang đổi file, mốc là HEAD, mốc không có, mốc chưa có `khoa.json`); chia ba bộ với 51 trang (8, 40, còn 2 bị bỏ, một trang khóa mà bản build không có thì không tính); `trangMau`, `trangNhe` với `OPUS_CHI_TRANG_DOI=1`; dòng in và `::warning::`; chạy dòng lệnh.

Không đổi: bản ghi mới khóa (`ban_ghi`) không tính, vì có đổi `src/data/` thì CI đã chạy đủ trang mẫu. Trên nhánh (không `OPUS_NEN`), trang mới khóa trong nhánh cũng tính là trang đã đổi; `tools/chup-anh.mjs`, `tools/lighthouse/kiem.mjs` dùng `trangMau` nên có trang mới khóa trong 8 trang đầu. `test.yml` chọn `du` (ba trình duyệt) với lô khóa nhiều trang thì bộ nhẹ dài hơn trước, tối đa 40 trang mỗi trình duyệt.

## M11. Soundfont của abcjs ở máy ngoài (xong phần kiểm; tự lưu chờ chủ repo chọn)

- **`.github/workflows/kiem-link.yml`**: bước mới trước lychee lấy địa chỉ soundfont mặc định từ `public/vendor/abcjs-basic-min.js` (`https://paulrosen.github.io/midi-js-soundfonts/abcjs/`), ghi `lychee/soundfont.md` với sáu file mẫu: piano (mọi khuông), `harpsichord`, `marimba`, `string_ensemble_1` (`%%MIDI program` 6, 12, 48 của `src/scripts/nhan-dien.js`) và `percussion` E5, F5 (gõ nhịp, nốt 76, 77 của `trong()` trong `src/scripts/abc.js`). Lychee kiểm file này cùng các link khác; hỏng thì vào issue "Báo cáo link hỏng" như mọi link. Không tìm thấy địa chỉ (nâng abcjs đổi chỗ) thì bước hỏng, ghi `::error::`.
- Đã thử ở máy: lychee đọc file sinh ra, 6/6 đạt; đổi tên file mẫu thì lychee báo lỗi.
- Không sửa `src/ung-dung/ung-dung.mjs`.

### Phương án tự lưu soundfont (chưa làm, chủ repo chọn)

1. **Giữ như hiện nay** cộng kiểm hằng tuần (đã làm). Rủi ro: máy ngoài đổi thì tiếng mất tới khi có người sửa (tối đa một tuần mới biết).
2. **Chép thư mục soundfont abcjs vào `public/`** (chỉ các âm sắc đang dùng: piano, harpsichord, marimba, string_ensemble_1, percussion), đặt `soundFontUrl` ở `abc.js`, `nhan-dien.js`, bỏ `MAY_NGOAI` khỏi service worker. Cần trước: (N) giấy phép của bộ `abcjs/` trong repo `paulrosen/midi-js-soundfonts` (bản fork của `gleitz/midi-js-soundfonts`; bộ FluidR3_GM ở đó ghi CC BY 3.0, MusyngKite CC BY-SA 3.0; bộ `abcjs/` chưa rõ lấy từ bộ nào): phải đọc README và LICENSE của repo ấy, rồi ghi nguồn ở `public/` như `public/mau-am/piano/LICENSE.txt` và trang `tai-lieu-tham-khao`. Cỡ (N): mỗi âm sắc chừng 88 file mp3, vài MB; tăng cỡ repo và `dist/`, service worker không lưu sẵn nên không đổi cỡ cài.
3. **Dùng mẫu Salamander đã có** (`public/mau-am/piano/`, CC BY 3.0) cho tiếng piano của khuông: giấy phép đã rõ, nhưng abcjs đòi một file mỗi nốt nên phải sinh lại các nốt thiếu (đổi cao độ bằng ffmpeg) hay viết lại phần phát; công lớn hơn, chỉ có piano.

Gợi ý: phương án 2 nếu giấy phép rõ; không thì giữ phương án 1.

## Review

Agent Sonnet đọc diff: không có chỗ phải sửa. Ba ý nên sửa đã sửa: thêm `percussion-mp3/F5` (phách sau dùng nốt 77); `|| true` ở lệnh gán địa chỉ (bash của GitHub chạy `pipefail`, grep không thấy thì bước dừng trước dòng báo lỗi); `--deploy` bỏ qua mốc toàn số 0. Thêm: kiểm thử chạy dòng lệnh theo `import.meta.dirname`, không theo thư mục đang đứng. Vòng kiểm lại: ba chỗ sửa đúng, không còn gì phải sửa.

## Kiểm thử

- `npm ci`, `npm run build`, `npm test`: đạt (378 phép thử, 375 đạt, 3 bỏ qua như trước).
- `node --test tests/chon-phan-ci.test.mjs`: 12/12.
- YAML của `deploy.yml`, `kiem-link.yml` parse được (gói `yaml`).
- Chromium, `kiem-hien-thi` và `kiem-tro-nang` (bộ nhẹ, 9 trang): 47/47.
- Không chạy `npm run test:trinh-duyet` ba trình duyệt và `npm run lighthouse`: không đổi mã chạy trong trang (chỉ công cụ chọn trang, kiểm thử và workflow). Không push, không chạy workflow trên GitHub.
- Log: thư mục tạm của phiên, `rs11-build.log`, `rs11-npm-test.log`, `rs11-nhe.log`.

## Còn mở

- M5, M2 của phần 11.
- Chủ repo chọn phương án soundfont (trên).

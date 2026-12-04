# mo/rs-4-bang-hep: bảng nhiều cột ở 360 px (U5, phần 4 của rà soát 12/2026; 04/12/2026)

Làm U5 của `plans/ben-vung/ra-soat-2026-12.md`. U6 (cùng phần 4) để sau: nó sửa `src/plugins/thanh-phan.mjs`, đang có phiên khác sửa. Việc bằng mã, mức **Vừa** (plugin, CSS): không trang hay bản ghi nào mở khóa (`node tools/khoa.mjs tinh` đạt).

## Đo lại trước khi sửa (Chromium, 360 px, bản thật)

Các ý (A) của U5 đều tái hiện:

| Trang, bảng | Trước | Sau |
|---|---|---|
| `nhac-ly/10-hop-am-ba`, "Loại \| Cấu tạo…" (5 cột) | rộng 367 px trong khung 328, cao 785 px, 8 ô mỗi từ một dòng, cột cuối bị cắt | thẻ, không cuộn, cao 725 px, 0 ô mỗi từ một dòng |
| `piano/tac-pham/fur-elise`, "Chỗ khó \| Vì sao khó \| Cách tập" | rộng 459 px, cao 1.626 px, cột "Cách tập" phải cuộn mới thấy | thẻ, không cuộn, cao 1.963 px |
| `piano/tac-pham/fur-elise`, "Đoạn \| Giọng \| Nội dung \| Điều cần chú ý" | rộng 551 px, cao 1.127 px | thẻ, cao 1.366 px |
| `piano/hai-tuan-dau`, hai bảng "Ngày \| Trọng tâm \| Việc làm" | rộng 437 và 334 px, cột cuối bị cắt | thẻ, không cuộn |
| `piano/tac-pham-theo-cap`, bảy bảng chặng | rộng 497–640 px | thẻ, không cuộn |
| `nghe-nhac/beethoven-5`, hai bảng | rộng 341 và 344 px | thẻ (4 cột), vừa khung (2 cột) |

Thẻ cao hơn bảng cuộn ngang vì cả chữ nằm trong 328 px thay vì 500–640 px; đổi lại đọc hết không phải cuộn ngang, không đoán cột.

Quét cả bản build (196 trang, 631 bảng) ở 360 px trên Chromium, WebKit, Firefox: sau khi sửa không còn ô nào hẹp dưới 120 px mà mỗi từ một dòng; 350 bảng thành thẻ; 9 bảng còn cuộn ngang, đều là bảng ô ngắn nhiều cột (bậc I–vii°, "Từ – đến" của gam, mười bốn giọng của `piano/gam`, lưới 6 và 12 của `piano/hai-tay`, "Hệ Việt Nam" của bài 1, cộng `nhac-ly/19-at-phu-chuyen-giong` trên WebKit): giữ là bảng, có bóng ở mép.

## Đã làm

- `src/plugins/bang-hep.mjs`:
  - **Bảng thẻ** (`laBangThe`): bảng có hàng tiêu đề, không ô gộp, từ 3 cột, và cột đầu là "Chỗ khó", hay có ít nhất hai cột chữ (ô dài từ 10 chữ) mà bề rộng ước lượng ở khung 360 px (`uocRong`) quá 20,5rem. Bảng ấy có lớp `oz-bang-the`, vai trò ARIA của bảng (`table`, `rowgroup`, `row`, `columnheader`, `cell`: `display: block` làm vài trình duyệt bỏ ngữ nghĩa bảng), mỗi ô thân bảng có `data-nhan` là tên cột.
  - **Cột ngắn** (mọi ô từ 12 chữ trở xuống): lớp `oz-o-ngan`, không xuống dòng.
  - **Cột chữ**: độ rộng tối thiểu 8–11rem (trước: đến 18rem, cột dưới 4rem không đặt); bảng không thành thẻ mà không vừa khung thì 8rem.
- `src/styles/thanh-phan.css` (khối "Bảng nhiều cột ở màn hình hẹp"):
  - bóng ở mép bảng còn cuộn được (nền `local` che bóng `scroll`, màu che là `--oz-nen-bang`: nền trang, nền thẻ trong hộp tác phẩm và khung công cụ; bảng trong hộp ghi chú không có bóng);
  - dưới 30rem: khoảng giữa hai cột 0,5rem mỗi bên (Starlight 1rem); bảng thẻ: hàng tiêu đề ẩn khỏi mắt (máy đọc màn hình vẫn đọc), mỗi hàng một thẻ có đường kẻ, ô đầu đậm, mỗi ô bắt đầu bằng nhãn "Tên cột: " (`content: attr(data-nhan) ': ' / ''`, chữ thay thế rỗng để máy đọc màn hình không đọc hai lần), bỏ lề 1rem của Starlight giữa các ô và hàng.
- Kiểm thử:
  - mới `tests/bang-hep.test.mjs` (Node): bảng "Chỗ khó" thành thẻ với lớp, vai trò, nhãn; bảng chữ không vừa khung thành thẻ, vừa khung thì không; bảng hai cột không bao giờ thành thẻ; bảng bậc vẫn là bảng, ô không xuống dòng; độ rộng 8–11rem; ô gộp thì không thành thẻ;
  - `tests/trinh-duyet/kiem-hien-thi.mjs`, phép thử mới "bảng ở 360 px đọc được, ở 1280 px vẫn là bảng" (ba trình duyệt): ở 360 px, trên năm trang U5 (khi có trong bản build) và trang mẫu có bảng, không ô nào mỗi từ một dòng; bảng thẻ không cuộn ngang, ô không ra ngoài khung, ô có chữ thì có nhãn; hai bảng U5 nêu tên phải thành thẻ; ở 1280 px bảng thẻ vẫn là bảng;
  - `tests/am-hoc.test.mjs`, `tests/dong-thoi-gian.test.mjs`: biểu thức so HTML của bảng (`<td>`, `<table>`) nhận thêm thuộc tính, vì ô ngắn nay có lớp và bảng Từ điển thành bảng thẻ.

Hình vẽ lại bảng (`tests/hinh-ve-lai-bang.test.mjs`, đọc bảng Markdown của trang) vẫn đạt. Thẻ ghi nhớ đọc chữ ô bảng (`textContent`): nhãn là nội dung CSS nên không lẫn vào.

## Kiểm thử

Ở máy, 04/12/2026, sau `npm ci`:

- `npm run build`: đạt; `node tools/khoa.mjs tinh`: đạt (không mục nào lệch).
- `npm test`: 362 phép thử, 359 đạt, 0 hỏng, 3 bỏ qua.
- `npm run test:trinh-duyet` (Chromium, WebKit, Firefox): 1.083 phép thử, 1.082 đạt, 0 hỏng, 1 bỏ qua.
- `npm run lighthouse`: trang chủ 100/100/100/100, `bat-dau/tom-tat` 100/100/100/100, `hinh-thuc/bien-tau` 99/100/100/100; CLS tối đa 0,009.

## Còn lại

- U6 (phần 4): chưa làm, chờ phiên đang sửa `src/plugins/thanh-phan.mjs`.
- Không bảng nào phải sửa trong trang: không cần mở khóa trang nào cho U5.
- Bảng ô ngắn nhiều cột (9 bảng nói trên) vẫn cuộn ngang ở 360 px, có bóng ở mép. Muốn bỏ cuộn thì phải đổi bảng trong trang (chuyển hàng thành cột), để khi mở các trang ấy vì việc khác.
- Câu `ve-site` nói về bảng ở các trang đã khóa: không có câu nào tả cách bảng hiện trên điện thoại (`grep -rn "cuộn ngang" kiem-dinh/` chỉ ra hồ sơ `lich-su/dong-thoi-gian`, nói về khung cuộn của biểu đồ).

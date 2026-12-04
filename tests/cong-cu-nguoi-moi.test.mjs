// Công cụ của người mới (rà soát 12/2026, phần 8: C1–C5), phần kiểm được không cần trình duyệt: phạm vi "Thế Đô và nốt mốc"
// và gợi ý bước kế của đọc nốt (C4), lựa chọn đã lưu và đồng hồ của máy đếm nhịp (C3), phạm vi mặc định của luyện hóa biểu
// (C2), tên kèm quãng tám và chỗ của ô MIDI trong chép giai điệu (C5), quãng tám cần thấy của xây gam (C1). Phần trên trình
// duyệt (cuộn tới phím, dòng nhắc kéo ngang, lời nhắc trên lưới nút, nhớ tốc độ sau khi tải lại…):
// tests/trinh-duyet/kiem-cong-cu-nguoi-moi.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MOC_NGAY, PHAM_VI, TEN_PHAM_VI, chonNot, goiYTiep, thongTin, veDocNot } from '../src/scripts/doc-not.js';
import { BPM_CAO, BPM_DAU, docLuaChon, dongHo, veMayDemNhip } from '../src/scripts/may-dem-nhip.js';
import { PHAM_VI_DAU, phamViDaChon } from '../src/scripts/luyen-hoa-bieu.js';
import { cham, tenQt, veChep } from '../src/scripts/chep.js';
import { CAO, THAP, quangTamTu, taoCau } from '../src/scripts/xay.js';
import { NHAC_KEO, cuonToiPhimTo, nhacKeoNgang } from '../src/scripts/ban-phim.js';

test('đọc nốt (C4): phạm vi "Thế Đô và nốt mốc" nằm trong Đô3–Sol4, có ba nốt mốc của ngày 4 Hai tuần đầu tiên', () => {
	const ten = (v) => thongTin(v).khoa_hoc;
	const cac = (khoa) => {
		const [tu, den] = PHAM_VI[khoa].moc;
		return Array.from({ length: den - tu + 1 }, (_, i) => ten(tu + i));
	};
	assert.deepEqual(cac('treble'), ['C4', 'D4', 'E4', 'F4', 'G4'], 'khóa Sol: tay phải ở thế Đô');
	assert.deepEqual(cac('bass'), ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'], 'khóa Fa: Đô3 đến Đô giữa');
	for (const khoa of Object.keys(PHAM_VI)) {
		const [tu, den] = PHAM_VI[khoa].moc;
		assert.ok(thongTin(tu).m >= 48 && thongTin(den).m <= 67, `${khoa}: trong Đô3–Sol4`);
		for (let i = 0; i < 100; i++) {
			const v = chonNot({ khoa, phamVi: 'moc', uuTien: true, thongKe: {}, truoc: tu, ngauNhien: Math.random() });
			assert.ok(v > tu && v <= den, `${khoa}: ${v}`);
		}
	}
	// ba nốt mốc: Đô giữa (cả hai khóa), Sol4 (khóa Sol), Fa3 (khóa Fa)
	assert.ok(cac('treble').includes('C4') && cac('treble').includes('G4') && cac('bass').includes('F3') && cac('bass').includes('C4'));
	// ô chọn dựng sẵn: phạm vi mới đứng đầu, "Trong khuông" vẫn là mặc định như site cũ
	const html = veDocNot();
	const chon = html.match(/<select data-k="pham-vi">(.*?)<\/select>/)[1];
	assert.deepEqual([...chon.matchAll(/value="(\w+)"/g)].map((m) => m[1]), ['moc', 'basic', 'ledger']);
	assert.match(chon, /<option value="moc">Thế Đô và nốt mốc \(Đô3–Sol4\)<\/option>/);
	assert.match(chon, /<option value="basic" selected>Trong khuông<\/option>/);
	assert.equal(TEN_PHAM_VI.moc, 'Thế Đô và nốt mốc');
});

test('đọc nốt (C4): gợi ý bước kế theo thứ tự của trang Đọc nốt; mốc của nhật ký là 10 nốt', () => {
	assert.equal(MOC_NGAY, 10);
	assert.equal(goiYTiep('treble', 'moc', { dung: 9, tong: 9 }), '', 'chưa đủ 10 câu');
	assert.match(goiYTiep('treble', 'basic', { dung: 8, tong: 10 }), /ở lại phạm vi này/);
	assert.equal(goiYTiep('treble', 'moc', { dung: 9, tong: 10 }), 'Gợi ý: đã đúng từ 9/10, thử bước kế: khóa Sol, phạm vi “Trong khuông”.');
	assert.match(goiYTiep('treble', 'basic', { dung: 10, tong: 10 }), /khóa Fa, phạm vi “Trong khuông”/);
	assert.match(goiYTiep('bass', 'basic', { dung: 10, tong: 10 }), /khóa Sol, phạm vi “Thêm dòng kẻ phụ”/);
	assert.match(goiYTiep('bass', 'ledger', { dung: 10, tong: 10 }), /cả hai khóa, phạm vi “Thêm dòng kẻ phụ”/);
	assert.match(goiYTiep('both', 'ledger', { dung: 10, tong: 10 }), /trong vòng 2 giây/);
	assert.match(goiYTiep('bass', 'moc', { dung: 10, tong: 10 }), /khóa Sol, phạm vi “Trong khuông”/);
});

test('máy đếm nhịp (C3): nút ±5, đồng hồ mm:ss, lựa chọn đã lưu được kiểm trước khi dùng', () => {
	const html = veMayDemNhip();
	for (const a of ['minus5', 'minus', 'plus', 'plus5']) assert.match(html, new RegExp(`data-act="${a}"`));
	assert.match(html, /aria-label="Giảm 5 BPM">−5</);
	assert.match(html, /aria-label="Tăng 5 BPM">\+5</);
	assert.match(html, /<span class="oz-stats oz-mdn-gio" role="timer" aria-label="Thời gian đã chạy">0:00<\/span>/);
	assert.equal(dongHo(0), '0:00');
	assert.equal(dongHo(59_999), '0:59');
	assert.equal(dongHo(5 * 60_000 + 7_000), '5:07');
	assert.equal(dongHo(-5), '0:00');
	assert.deepEqual(docLuaChon(undefined), { bpm: BPM_DAU, phach: 4, nhan: true });
	assert.deepEqual(docLuaChon({ bpm: 132, phach: 3, nhan: false }), { bpm: 132, phach: 3, nhan: false });
	assert.deepEqual(docLuaChon({ bpm: 999, phach: 5, nhan: 'x' }), { bpm: BPM_CAO, phach: 4, nhan: true });
	assert.deepEqual(docLuaChon({ bpm: '132' }), { bpm: BPM_DAU, phach: 4, nhan: true });
});

test('luyện hóa biểu (C2): phạm vi mặc định đến 4 dấu hóa; lựa chọn đã lưu được giữ', () => {
	assert.equal(PHAM_VI_DAU, '4');
	assert.equal(phamViDaChon(undefined), '4');
	assert.equal(phamViDaChon('7'), '7');
	assert.equal(phamViDaChon('9'), '4');
});

test('chép giai điệu (C5): tên kèm quãng tám; ô MIDI nằm dưới bàn phím và phần kết quả', () => {
	assert.equal(tenQt(60), 'Đô4');
	assert.equal(tenQt(72), 'Đô5');
	assert.equal(tenQt(55), 'Sol3');
	assert.equal(tenQt(70), 'Si♭4');
	assert.equal(cham([60, 62, 64, 60], [72, 62, 64, 60]).chu, 'Đúng 3/4 nốt. ✗ Đô4 (bạn nhập Đô5) · ✓ Rê4 · ✓ Mi4 · ✓ Đô4');
	const html = veChep();
	const vt = (s) => html.indexOf(s);
	assert.ok(vt('class="oz-midi ') > vt('class="oz-phim-cuon"'), 'ô MIDI sau bàn phím');
	assert.ok(vt('class="oz-midi ') > vt('class="oz-stats oz-chep-so"'), 'ô MIDI sau dòng kết quả');
});

test('xây gam (C1): quãng tám cần thấy bắt đầu từ nốt gốc, trong khung bàn phím; ban-phim.js xuất cách cuộn và dòng nhắc', () => {
	for (const bo of ['triads', 'sevenths', 'major', 'minor', 'modes'])
		for (let i = 0; i < 50; i++) {
			const cau = taoCau(bo, false);
			const q = quangTamTu(cau);
			assert.ok(q.length >= 1 && q.every((m) => m >= THAP && m <= CAO), `${cau.ten}: ${q}`);
		}
	assert.deepEqual(quangTamTu(taoCau('major', true, () => 0)), [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]);
	assert.equal(typeof cuonToiPhimTo, 'function');
	assert.equal(NHAC_KEO, 'Kéo ngang để xem thêm phím.');
	// dòng nhắc: chỉ khi bàn phím rộng hơn khung, và chỉ thêm một lần
	const nhac = { textContent: 'Bấm vào phím.' };
	nhacKeoNgang({ scrollWidth: 300, clientWidth: 300 }, nhac);
	assert.equal(nhac.textContent, 'Bấm vào phím.');
	nhacKeoNgang({ scrollWidth: 900, clientWidth: 300 }, nhac);
	nhacKeoNgang({ scrollWidth: 900, clientWidth: 300 }, nhac);
	assert.equal(nhac.textContent, 'Bấm vào phím. Kéo ngang để xem thêm phím.');
});

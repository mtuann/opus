// Plugin bảng hẹp (src/plugins/bang-hep.mjs; U5 của plans/ben-vung/ra-soat-2026-12.md): bảng chữ không vừa khung 360 px
// thành thẻ (lớp, vai trò ARIA, nhãn từng ô), cột ngắn không xuống dòng, cột chữ có độ rộng tối thiểu; bảng ô ngắn vẫn là
// bảng. Đo trên trình duyệt: tests/trinh-duyet/kiem-hien-thi.mjs ("bảng ở 360 px").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml } from 'satteri';
import { bangHep, uocRong } from '../src/plugins/bang-hep.mjs';

const dung = (md) => markdownToHtml(md, { hastPlugins: [bangHep()], features: { smartPunctuation: false } }).html;
const bang = (dau, ...hang) => [dau, dau.map(() => '---'), ...hang].map((h) => `| ${h.join(' | ')} |`).join('\n');
const DAI = 'Ngón 4 yếu nên nốt lặp không đều khi chơi nhanh, nhất là ở sắc thái nhỏ';

test('bảng "Chỗ khó" thành thẻ: lớp, vai trò ARIA, nhãn mỗi ô là tên cột', () => {
	const html = dung(bang(['Chỗ khó', 'Vì sao khó', 'Cách tập'], ['Ô 1–8', 'Khó', 'Chậm']));
	assert.match(html, /^<table class="oz-bang-the" role="table">/);
	assert.match(html, /<thead role="rowgroup">\s*<tr role="row">\s*<th[^>]* role="columnheader">Chỗ khó<\/th>/);
	assert.match(html, /<td[^>]* role="cell" data-nhan="Vì sao khó">Khó<\/td>/);
	assert.match(html, /<td[^>]*data-nhan="Cách tập">Chậm<\/td>/);
});

test('bảng chữ nhiều cột không vừa khung thì thành thẻ; vừa khung thì không', () => {
	assert.match(dung(bang(['Loại', 'Cấu tạo (từ dưới lên)', 'Ví dụ từ Đô', 'Ký hiệu', 'Cảm giác'], ['Trưởng', 'Ba trưởng + ba thứ', 'Đô–Mi–Sol', 'C', 'Sáng, vững'])), /^<table class="oz-bang-the"/);
	assert.match(dung(bang(['Ngày', 'Trọng tâm', 'Việc làm'], ['1', 'Tư thế và năm ngón', DAI + DAI])), /^<table class="oz-bang-the"/);
	// một cột chữ, hai cột ngắn: vừa khung, vẫn là bảng
	assert.match(dung(bang(['Tuần', 'Việc chính', 'Máy đếm nhịp'], ['1', DAI, '♩ = 60'])), /^<table>/);
	// hai cột: không bao giờ thành thẻ
	assert.match(dung(bang(['Mục', 'Thông tin'], ['Tác giả', DAI + DAI])), /^<table>/);
});

test('bảng ô ngắn (bậc, lưới) vẫn là bảng, ô không xuống dòng', () => {
	const html = dung(bang(['Bậc', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], ['Hợp âm', 'C', 'Dm', 'Em', 'F', 'G', 'Am', 'B°']));
	assert.match(html, /^<table>/);
	assert.doesNotMatch(html, /data-nhan|role=/);
	assert.equal((html.match(/class="oz-o-ngan"/g) ?? []).length, 16);
});

test('cột chữ: độ rộng tối thiểu 8–11rem; bảng không thành thẻ mà không vừa khung thì 8rem', () => {
	assert.match(dung(bang(['Mục', 'Thông tin'], ['Tác giả', DAI + DAI + DAI])), /<th style="--oz-cot: 11rem">Thông tin<\/th>/);
	assert.match(dung(bang(['Mục', 'Thông tin'], ['Tác giả', 'Beethoven, năm 1810'])), /<th style="--oz-cot: 8rem">Thông tin<\/th>/);
	const hep = dung(bang(['Thời điểm', 'Biến tấu', 'Sự kiện'], ['0:00', 'Chủ đề', DAI + DAI]));
	assert.ok(uocRong([9, 8, 150]) > 20.5);
	assert.match(hep, /^<table>/);
	assert.match(hep, /<th style="--oz-cot: 8rem">Sự kiện<\/th>/);
});

test('bảng có ô gộp hay hàng đầu không phải tiêu đề thì không thành thẻ', () => {
	const goi = dung(`<table><tr><th>Chỗ khó</th><th>Vì sao</th><th>Cách tập</th></tr><tr><td colspan="2">${DAI}</td><td>${DAI}</td></tr></table>`);
	assert.doesNotMatch(goi, /oz-bang-the/);
});

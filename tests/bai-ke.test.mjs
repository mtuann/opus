// Rà soát 12/2026 (plans/ben-vung/ra-soat-2026-12.md), phần 1: bài nhạc lý kế tiếp dùng chung (U3, src/scripts/bai-ke.js)
// cho kế hoạch tập, ô gợi ý tập ở trang chủ, mục lục Nhạc lý và câu hỏi cuối bài; kết quả bài kiểm tra đầu vào lưu từng bài
// (U4, src/scripts/placement.js). Phép thử trên trình duyệt: tests/trinh-duyet/kiem-dan-duong.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BAI_NHAC_LY, baiDaXong, baiKe, soBaiBatDau } from '../src/scripts/bai-ke.js';
import { BAI_NHAC_LY as BAI_KE_HOACH, tinhKeHoach, trangThaiTu } from '../src/scripts/ke-hoach.js';
import { cauBaiKe } from '../src/scripts/quiz.js';
import { ketQuaDaLuu } from '../src/scripts/placement.js';
import { quiz } from '../src/plugins/thanh-phan.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const giaiMa = (s) => s.replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');

test('danh sách bài nhạc lý: đủ 32 bài có trang trong src/content/docs/nhac-ly/, kế hoạch tập dùng chung danh sách', () => {
	assert.equal(BAI_KE_HOACH, BAI_NHAC_LY);
	const trang = fs.readdirSync(path.join(ROOT, 'src/content/docs/nhac-ly')).filter((f) => /^\d\d-/.test(f)).map((f) => f.replace(/\.md$/, ''));
	assert.deepEqual([...BAI_NHAC_LY.map(([k]) => k)].sort(), trang.sort());
});

test('bài kế: bài đầu tiên chưa xong, tính từ bài bắt đầu của bài kiểm tra đầu vào', () => {
	const xong = (...so) => Object.fromEntries(so.map((n) => [BAI_NHAC_LY.find(([k]) => Number(k.slice(0, 2)) === n)[0], '2026-12-01']));
	assert.deepEqual(baiKe({}, null), BAI_NHAC_LY[0]);
	assert.deepEqual(baiKe(xong(1, 2), null)[0], '03-truong-do');
	// bài kiểm tra báo bắt đầu từ bài 3; xong câu hỏi bài 3 thì bài kế là bài 4 (lượt 6 của rà soát: trang chủ vẫn ghi bài 3)
	assert.equal(baiKe({}, { start: 3 })[0], '03-truong-do');
	assert.equal(baiKe(xong(3), { start: 3 })[0], '04-nhip');
	assert.equal(baiKe(xong(3), { start: '3' })[0], '04-nhip', 'site cũ lưu số bài dạng chuỗi');
	// đã nắm phần nền tảng: từ bài 15; thứ tự gợi ý 28–31 trước 21
	assert.equal(baiKe({}, { start: 'done' })[0], '15-tiet-tau-nang-cao');
	assert.equal(baiKe(xong(15, 16, 17, 18, 19, 20), { start: 'done' })[0], '28-ket-cau');
	// từ bài bắt đầu đã xong hết: bài đầu tiên chưa xong của cả danh sách
	const tuBon = BAI_NHAC_LY.map(([k]) => Number(k.slice(0, 2))).filter((n) => n >= 4);
	assert.equal(baiKe(xong(...tuBon), { start: 4 })[0], '01-cao-do-ten-not');
	assert.equal(baiKe(xong(...BAI_NHAC_LY.map(([k]) => Number(k.slice(0, 2)))), { start: 4 }), null);
	// dữ liệu hỏng: như chưa làm bài kiểm tra
	for (const start of ['x', ' 4', 0, -1, 4.5, null, 99]) assert.equal(baiKe({}, { start })[0], '01-cao-do-ten-not', JSON.stringify(start));
	assert.equal(soBaiBatDau('4'), undefined);
	// khóa của store.lessons: site mới, site cũ
	assert.deepEqual(Object.keys(baiDaXong({ '/opus/nhac-ly/03-truong-do/': 'a', '/opus-zero/nhac-ly/04-nhip/': 'b', '/opus/piano/gam/': 'c' })), ['03-truong-do', '04-nhip']);
});

test('kế hoạch tập: bài học là bài kế (đọc store.placement); không có placement thì như plan.js cũ', () => {
	const kho = (store) => (k, md) => (store[k] !== undefined ? store[k] : md);
	const bai = (store) => tinhKeHoach(trangThaiTu(kho(store), '2026-12-04')).plan.find((p) => p.kind === 'lesson')?.url;
	assert.equal(bai({}), 'nhac-ly/01-cao-do-ten-not/');
	assert.equal(bai({ placement: { start: 3 }, lessons: { '/opus/nhac-ly/03-truong-do/': '2026-12-01' } }), 'nhac-ly/04-nhip/');
	assert.equal(bai({ lessons: { '/opus/nhac-ly/01-cao-do-ten-not/': 'x' } }), 'nhac-ly/02-khuong-nhac-khoa/');
});

test('câu hỏi cuối bài nhạc lý: data-bai-ke (thư mục, bài có trong bản build); làm xong thì câu dẫn tới bài kế', () => {
	const src = '? Hỏi\n+ Đúng\n- Sai';
	assert.doesNotMatch(quiz(src), /data-bai-ke/, 'không phải bài nhạc lý');
	assert.doesNotMatch(quiz(src, 'piano/gam', []), /data-bai-ke/);
	assert.doesNotMatch(quiz(src, 'nhac-ly/on-tap-1', []), /data-bai-ke/);
	const html = quiz(src, 'nhac-ly/03-truong-do', ['nhac-ly/index', 'nhac-ly/03-truong-do', 'nhac-ly/04-nhip', 'piano/gam']);
	assert.match(html, /^<div class="oz-quiz" data-quiz="[^"]*" data-bai-ke="/);
	const ke = JSON.parse(giaiMa(/data-bai-ke="([^"]*)"/.exec(html)[1]));
	assert.deepEqual(ke, { goc: '/opus/nhac-ly/', co: ['03-truong-do', '04-nhip'] });
	// vừa xong bài 3 (bài bắt đầu): bài kế là bài 4, có trong bản build thì link
	assert.equal(cauBaiKe(ke, { '/opus/nhac-ly/03-truong-do/': '2026-12-04' }, { start: 3 }), ' Bài tiếp theo: <a href="/opus/nhac-ly/04-nhip/">bài 4: Nhịp và số chỉ nhịp</a>.');
	// bài kế chưa có trong bản build: "sắp có"
	assert.match(cauBaiKe(ke, { '/opus/nhac-ly/03-truong-do/': 'x', '/opus/nhac-ly/04-nhip/': 'x' }, { start: 3 }), /^ Bài tiếp theo: <span class="oz-sap-co" data-href="\/opus\/nhac-ly\/05-dau-hoa\/"/);
	assert.equal(cauBaiKe(null, {}, null), '');
	// xong bài 10 khi bài 4 còn dở (bài kế đứng trước bài đang xem): "Bài còn dở", không đọc như nhảy lùi
	const xongDen3 = { '/opus/nhac-ly/03-truong-do/': 'x', '/opus/nhac-ly/10-hop-am-ba/': 'x' };
	assert.match(cauBaiKe(ke, xongDen3, { start: 3 }, '10-hop-am-ba'), /^ Bài còn dở: <a href="\/opus\/nhac-ly\/04-nhip\/">bài 4: /);
	assert.match(cauBaiKe(ke, xongDen3, { start: 3 }, '03-truong-do'), /^ Bài tiếp theo: /);
	const tatCa = Object.fromEntries(BAI_NHAC_LY.map(([k]) => [`/opus/nhac-ly/${k}/`, 'x']));
	assert.equal(cauBaiKe(ke, tatCa, null), ' Bạn đã làm xong câu hỏi của mọi bài nhạc lý.');
});

test('bài kiểm tra đầu vào: kết quả từng bài đọc lại được; ket_qua thiếu, lệch khối hay hỏng thì làm từ câu 1', () => {
	const bai = [1, 2, 3].map((n) => ({ n, ten: `Bài ${n}`, href: `/opus/nhac-ly/0${n}-x/`, co: true, cau: [{}, {}] }));
	const kq = ketQuaDaLuu(bai, {
		date: '2026-12-01',
		start: 2,
		ket_qua: [
			{ n: 1, dung: 2, tong: 2 },
			{ n: 2, dung: 1, tong: 2 },
			{ n: 3, dung: 0, tong: 2 },
		],
	});
	assert.equal(kq.ngay, '2026-12-01');
	assert.equal(kq.batDau.n, 2);
	assert.deepEqual(kq.theoBai.map((x) => [x.b.n, x.nam, x.dung]), [[1, true, 2], [2, false, 1], [3, false, 0]]);
	const daNam = ketQuaDaLuu(bai, { start: 'done', ket_qua: bai.map((b) => ({ n: b.n, dung: 2, tong: 2 })) });
	assert.equal(daNam.batDau, null);
	for (const luu of [null, { start: 2 }, { start: 2, ket_qua: [] }, { ket_qua: [{ n: 1, dung: 2, tong: 2 }] }, { ket_qua: bai.map((b) => ({ n: b.n, dung: 3, tong: 2 })) }, { ket_qua: bai.map((b) => ({ n: b.n, dung: 1, tong: 3 })) }, { ket_qua: 'x' }])
		assert.equal(ketQuaDaLuu(bai, luu), null, JSON.stringify(luu));
});

// ---------- bản build (U1) ----------

const DIST = path.join(ROOT, 'dist');
const doc = (t) => {
	const f = path.join(DIST, t, 'index.html');
	return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
};
const phanTrang = (html, rel) => new RegExp(`<a href="([^"]+)" rel="${rel}"`).exec(html)?.[1];

test('bản build, U1: "Tiếp" của Bài 0 là Hai tuần đầu tiên, rồi 10 bài đầu tiên, rồi bài kiểm tra đầu vào; nhãn nhóm Bắt đầu', (t) => {
	if (!doc('bat-dau/bai-0')) return t.skip('bản build chưa có Bài 0');
	const chuoi = [
		['bat-dau/bai-0', 'piano/hai-tuan-dau'],
		['piano/hai-tuan-dau', 'piano/10-bai-dau-tien'],
		['piano/10-bai-dau-tien', 'bat-dau/kiem-tra-dau-vao'],
	];
	for (const [tu, toi] of chuoi) {
		const [h, h2] = [doc(tu), doc(toi)];
		if (!h || !h2) continue;
		assert.equal(phanTrang(h, 'next'), `/opus/${toi}/`, `"Tiếp" của ${tu}`);
		assert.equal(phanTrang(h2, 'prev'), `/opus/${tu}/`, `"Trước" của ${toi}`);
	}
	for (const tr of ['piano/hai-tuan-dau', 'piano/10-bai-dau-tien']) {
		const h = doc(tr);
		if (h) assert.match(h, /<p class="oz-nhom" style="--c: var\(--oz-c-bat-dau\)"/, tr);
	}
});

test('bản build, U1: trang chủ dựng sẵn ô "Hôm nay tập gì?" có link Hai tuần đầu tiên và nút "Tôi mới bắt đầu"', (t) => {
	const h = doc('');
	if (!h) return t.skip('bản build chưa có trang chủ');
	const o = /<div class="oz-goi-y oz-tool"[\s\S]*?<\/div>/.exec(h)?.[0];
	assert.ok(o, 'trang chủ thiếu ô gợi ý tập');
	if (doc('piano/hai-tuan-dau')) assert.match(o, /<a href="\/opus\/piano\/hai-tuan-dau\/">Hai tuần đầu tiên<\/a>/);
	assert.match(o, /data-a="moi" disabled>Tôi mới bắt đầu<\/button>/);
});

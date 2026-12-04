// Rà soát 12/2026 (plans/ben-vung/ra-soat-2026-12.md), phần 1 "Dẫn đường cho người mới và người quay lại", trên ba trình
// duyệt: U1 (trang chủ mở lần đầu có Hai tuần đầu tiên, nút "Tôi mới bắt đầu" lưu chặng 1), U2 (người quay lại thấy bài
// đang tập, chuỗi ngày, Nhật ký trong ô "Hôm nay tập gì?"), U3 (xong câu hỏi bài 3 thì câu hỏi, mục lục Nhạc lý, kế hoạch ở
// trang Piano và trang chủ cùng chỉ bài 4), U4 (kết quả phần nhạc lý còn sau khi tải lại; dải "Chặng của bạn" dính đáy,
// việc đã đánh dấu không gạch ngang). Trang lấy từ bản build; thiếu trang thì bỏ qua. Chờ điều kiện, không chờ cố định.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DIST, TRINH_DUYET, dongMayChu, goc, nguCanh } from './chung.mjs';

after(dongMayChu);

const co = (t, lop) => {
	const f = path.join(DIST, t, 'index.html');
	return fs.existsSync(f) && (!lop || fs.readFileSync(f, 'utf8').includes(`class="${lop}`));
};
const boTrangChu = !co('', 'oz-goi-y') && 'bản build không có ô gợi ý tập ở trang chủ';
const BAI3 = 'nhac-ly/03-truong-do/';
const boBai3 = !(co(BAI3, 'oz-quiz') && co('nhac-ly/', 'oz-trang-thai-bai') && co('piano/', 'oz-ke-hoach')) && 'bản build thiếu bài nhạc lý 3, mục lục Nhạc lý hay trang Piano';
const KT = 'bat-dau/kiem-tra-dau-vao/';
const boKiemTra = !co(KT, 'oz-placement') && 'bản build không có bài kiểm tra đầu vào';
const DIEN_THOAI = { w: 360, h: 780, camUng: true, toi: false };

const kho = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('opus-zero:v1') || 'null'));
/** Ngày theo giờ máy của trình duyệt, lùi `lui` ngày (YYYY-MM-DD, như homNay của tien-do.js). */
const ngay = (p, lui = 0) =>
	p.evaluate((lui) => {
		const x = new Date();
		x.setDate(x.getDate() - lui);
		return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
	}, lui);
/** Trang mới, ghi lỗi script; `truoc`: dữ liệu đặt sẵn ở opus-zero:v1 (một lần, trước khi trang đầu tiên chạy). */
async function moi(ctx, truoc) {
	const p = await ctx.newPage();
	const loi = [];
	// Ô tìm kiếm (Starlight) nạp giao diện Pagefind (ui-core) lúc rảnh; phép thử chuyển trang nhanh nên Firefox thỉnh thoảng
	// báo lỗi nạp module ấy khi lần nạp bị bỏ dở (như kiem-ung-dung.mjs). Không tính lỗi ấy; mọi lỗi khác vẫn làm hỏng.
	p.on('pageerror', (e) => !/dynamically imported module: .*\/_astro\/ui-core\./.test(String(e)) && loi.push(String(e)));
	if (truoc) {
		await p.goto((await goc()) + '404.html', { waitUntil: 'load' }).catch(() => {});
		await p.evaluate((d) => localStorage.setItem('opus-zero:v1', JSON.stringify(d)), truoc);
	}
	return { p, loi };
}
const moGoiY = async (p) => {
	await p.goto(await goc(), { waitUntil: 'load' });
	await p.waitForFunction(() => document.querySelector('.oz-goi-y')?.dataset.ready, null, { timeout: 20000 });
	return p.locator('.oz-goi-y');
};

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(`${ten}: U1, người mới: ô "Hôm nay tập gì?" có Hai tuần đầu tiên; "Tôi mới bắt đầu" lưu chặng 1`, { skip: boTrangChu }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, DIEN_THOAI);
			const { p, loi } = await moi(ctx);
			const o = await moGoiY(p);
			assert.match(await o.innerText(), /Mới bắt đầu\? Theo Hai tuần đầu tiên/);
			if (co('piano/hai-tuan-dau')) assert.equal(await o.getByRole('link', { name: 'Hai tuần đầu tiên' }).getAttribute('href'), '/opus/piano/hai-tuan-dau/');
			const nut = o.getByRole('button', { name: 'Tôi mới bắt đầu' });
			assert.ok(await nut.isEnabled(), 'script bật nút');
			assert.ok((await nut.boundingBox()).height >= 44, 'nút cao từ 44 px');
			await nut.tap();
			await p.waitForFunction(() => document.querySelector('.oz-goi-y.oz-goi-y--rieng'), null, { timeout: 5000 });
			assert.equal((await kho(p)).store.pianoLevel.stage, 1);
			const chu = await o.innerText();
			assert.match(chu, /Chặng của bạn: 1\. /);
			assert.match(chu, /Buổi tập hôm nay/);
			assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'không tràn ngang');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await b.close();
		}
	});

	test(`${ten}: U2, người quay lại: trang chủ có bài đang tập, chuỗi ngày, link Nhật ký`, { skip: boTrangChu }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, DIEN_THOAI);
			const p0 = await ctx.newPage();
			await p0.goto((await goc()) + '404.html');
			const [hom, truoc] = [await ngay(p0), await ngay(p0, 1)];
			await p0.close();
			const { p, loi } = await moi(ctx, {
				days: { [truoc]: { piano: 1 }, [hom]: { piano: 1 } },
				store: {
					pianoLevel: { stage: 2, date: truoc },
					repertoire: { 'piano/tac-pham/minuet-sol/': { name: 'Petzold: Minuet Sol trưởng', since: truoc, n: 2, last: hom, status: 'learning' } },
				},
			});
			const o = await moGoiY(p);
			await p.waitForFunction(() => document.querySelector('.oz-goi-y.oz-goi-y--rieng'), null, { timeout: 5000 });
			const chu = await o.innerText();
			assert.match(chu, /Tập bài: Petzold: Minuet Sol trưởng/);
			assert.match(chu, /Chuỗi ngày tập: 2 ngày/);
			assert.match(chu, /Nhật ký luyện tập/);
			assert.doesNotMatch(chu, /Nên bắt đầu với/);
			if (co('luyen-tap/nhat-ky')) assert.equal(await o.getByRole('link', { name: 'Nhật ký luyện tập' }).getAttribute('href'), '/opus/luyen-tap/nhat-ky/');
			assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'không tràn ngang');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await b.close();
		}
	});

	test(`${ten}: U3, bắt đầu từ bài 3, xong câu hỏi bài 3: câu hỏi, mục lục Nhạc lý, trang Piano và trang chủ cùng chỉ bài 4`, { skip: boBai3 }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, { w: 1280, h: 800, camUng: false });
			const { p, loi } = await moi(ctx, { days: {}, store: { placement: { date: '2026-12-01', start: 3, ten: 'Trường độ và dấu lặng', href: '/opus/' + BAI3 } } });
			await p.goto((await goc()) + BAI3, { waitUntil: 'load' });
			const quiz = p.locator('.oz-quiz').last();
			await quiz.scrollIntoViewIfNeeded();
			await p.waitForFunction(() => [...document.querySelectorAll('.oz-quiz')].every((q) => q.dataset.ready && q.querySelector('button')), null, { timeout: 20000 });
			// làm hết mọi khối câu hỏi của trang: bấm đáp án đúng
			await p.evaluate(() => {
				for (const q of document.querySelectorAll('.oz-quiz')) {
					const ds = JSON.parse(q.dataset.quiz);
					q.querySelectorAll('.oz-quiz-q').forEach((hop, i) => {
						const mau = document.createElement('div');
						mau.innerHTML = ds[i].opts.find((o) => o.ok).t;
						[...hop.querySelectorAll('button')].find((x) => x.innerHTML === mau.innerHTML).click();
					});
				}
			});
			const ketQua = quiz.locator('.oz-quiz-result');
			assert.match(await ketQua.innerText(), /Bài tiếp theo: bài 4: Nhịp và số chỉ nhịp\./);
			if (co('nhac-ly/04-nhip')) assert.equal(await ketQua.getByRole('link').getAttribute('href'), '/opus/nhac-ly/04-nhip/');
			assert.ok((await kho(p)).store.lessons['/opus/' + BAI3]);
			// mục lục Nhạc lý: nhãn "bài tiếp theo" cạnh bài 4, dòng dưới thanh tiến độ
			await p.goto((await goc()) + 'nhac-ly/', { waitUntil: 'load' });
			await p.waitForFunction(() => document.querySelector('.oz-trang-thai-bai')?.dataset.san, null, { timeout: 20000 });
			assert.match(await p.locator('.oz-lesson-bar').innerText(), /Bài tiếp theo: bài 4: Nhịp và số chỉ nhịp/);
			const nhan = await p.evaluate(() => [...document.querySelectorAll('.oz-ke')].map((x) => (x.previousElementSibling.getAttribute('href') ?? x.previousElementSibling.dataset.href)));
			assert.deepEqual(nhan, ['/opus/nhac-ly/04-nhip/']);
			// kế hoạch ở trang Piano
			await p.goto((await goc()) + 'piano/', { waitUntil: 'load' });
			await p.waitForFunction(() => document.querySelector('.oz-ke-hoach')?.dataset.san, null, { timeout: 20000 });
			assert.match(await p.locator('.oz-ke-hoach').innerText(), /Bài học: Nhịp và số chỉ nhịp/);
			// trang chủ
			if (!boTrangChu) {
				const o = await moGoiY(p);
				assert.match(await o.innerText(), /Bài học: Nhịp và số chỉ nhịp/);
			}
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await b.close();
		}
	});

	test(`${ten}: U4, kết quả phần nhạc lý còn sau khi tải lại; dải "Chặng của bạn" dính đáy; việc đã đánh dấu không gạch ngang`, { skip: boKiemTra }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, DIEN_THOAI);
			const { p, loi } = await moi(ctx);
			await p.goto((await goc()) + KT, { waitUntil: 'load' });
			// công cụ dựng khi tới gần màn hình: cuộn tới từng ô rồi chờ
			await p.locator('.oz-muc-do').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => document.querySelector('.oz-muc-do p'), null, { timeout: 20000 });
			await p.locator('.oz-placement').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => document.querySelector('.oz-placement .oz-pl-dau')?.textContent, null, { timeout: 20000 });
			// phần 1: đánh dấu ô đầu; dải hiện, dính đáy màn hình khi ô kết quả còn ở dưới xa
			const dai = p.locator('.oz-muc-do-dai');
			assert.equal(await dai.isVisible(), false, 'chưa đánh dấu: chưa có dải');
			const o = p.locator('.oz-piano-level ul').first().locator(':scope > li.oz-viec').first();
			await o.scrollIntoViewIfNeeded();
			await o.locator('.oz-viec-o').tap();
			await p.waitForFunction(() => !document.querySelector('.oz-muc-do-dai').hidden, null, { timeout: 5000 });
			assert.match(await dai.innerText(), /Chặng của bạn: 1\. /);
			const [dinh, cao] = await dai.evaluate((el) => [el.getBoundingClientRect().bottom, innerHeight]);
			assert.ok(Math.abs(dinh - cao) <= 1, `dải dính đáy màn hình (đáy dải ${dinh}, màn hình ${cao})`);
			assert.equal(await o.locator('.oz-viec-chu').evaluate((el) => getComputedStyle(el).textDecorationLine), 'none', 'không gạch ngang');
			// phần 2: trả lời hết (luôn chọn "Tôi chưa biết"), tải lại: vẫn thấy kết quả và nút Làm lại
			const tong = await p.evaluate(() => JSON.parse(document.querySelector('.oz-placement').dataset.placement).bai.reduce((s, x) => s + x.cau.length, 0));
			for (let i = 0; i < tong; i++) await p.locator('.oz-placement .oz-pl-than button', { hasText: 'Tôi chưa biết' }).click();
			await p.waitForFunction(() => document.querySelector('.oz-placement .oz-pl-dau').textContent === 'Kết quả');
			const luu = (await kho(p)).store.placement;
			assert.equal(luu.start, 1);
			assert.equal(luu.ket_qua.length, tong / 2);
			assert.ok(luu.ket_qua.every((x) => x.dung === 0 && x.tong === 2));
			await p.reload({ waitUntil: 'load' });
			await p.locator('.oz-placement').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => /^Kết quả lần trước/.test(document.querySelector('.oz-placement .oz-pl-dau')?.textContent ?? ''), null, { timeout: 20000 });
			const pl = p.locator('.oz-placement');
			assert.doesNotMatch(await pl.innerText(), /Câu 1\//);
			assert.equal(await pl.locator('tbody tr').count(), tong / 2);
			assert.match(await pl.innerText(), /Gợi ý: bắt đầu từ bài 1/);
			await pl.getByRole('button', { name: 'Làm lại' }).click();
			assert.match(await pl.locator('.oz-pl-dau').innerText(), /^Câu 1\//);
			assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'không tràn ngang');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await b.close();
		}
	});
}

// An toàn dữ liệu người học (M6, M3 của plans/ben-vung/ra-soat-2026-12.md) trên ba trình duyệt: file sao lưu có thẻ HTML
// không chèn được phần tử nào vào trang (trang Dữ liệu, câu hỏi kiểm tra nhanh); dữ liệu hỏng được giữ lại và tải về được;
// ghi hỏng thì có dải báo; ô gợi ý tập ở trang chủ nhắc sao lưu khi lâu chưa sao lưu. Trang lấy thẳng từ bản build; bản
// build không có trang thì bỏ qua. Chờ điều kiện, không chờ cố định.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DIST, TRINH_DUYET, dongMayChu, goc, nguCanh } from './chung.mjs';

after(dongMayChu);

const coTrang = (t, lop) => {
	const f = path.join(DIST, t, 'index.html');
	return fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes(`class="${lop}`);
};
const bo = (t, lop) => !coTrang(t, lop) && `bản build không có trang ${t || '(trang chủ)'}`;
const TRANG_QUIZ = 'nhac-ly/01-cao-do-ten-not/';
const THE = '<img src=x onerror="window.__ozXss=1">';
const ngayLui = (n) => {
	const d = new Date();
	d.setDate(d.getDate() - n);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

async function moTrang(ctx, trang, chon, { truoc } = {}) {
	const p = await ctx.newPage();
	if (truoc) await p.addInitScript(truoc);
	const loi = [];
	p.on('pageerror', (e) => loi.push(String(e)));
	await p.goto((await goc()) + trang, { waitUntil: 'load' });
	const el = p.locator(chon).first();
	await el.scrollIntoViewIfNeeded();
	return { p, el, loi };
}
const datKho = (p, gt) => p.evaluate((g) => (g === null ? localStorage.removeItem('opus-zero:v1') : localStorage.setItem('opus-zero:v1', g)), gt);

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(`${ten}: trang Dữ liệu: file sao lưu có thẻ HTML không chèn được gì; dữ liệu hỏng được giữ lại và tải về được; tải sao lưu thì ghi ngày`, { skip: bo('luyen-tap/du-lieu/', 'oz-sao-luu') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/du-lieu/', '.oz-sao-luu');
			await datKho(p, '{"days":{"2026-10-01":{"notes":3');
			await p.reload({ waitUntil: 'load' });
			await p.waitForFunction(() => document.querySelector('.oz-sao-luu')?.dataset.san, null, { timeout: 20000 });
			await p.waitForFunction(() => /^0 ngày có luyện tập/.test(document.querySelector('.oz-sao-luu-tom-tat li')?.textContent), null, { timeout: 5000 });
			// bản hỏng đã chép sang opus-zero:v1:hong khi đọc, nút tải hiện ra
			assert.equal(await p.evaluate(() => localStorage.getItem('opus-zero:v1:hong')), '{"days":{"2026-10-01":{"notes":3');
			await p.waitForFunction(() => !document.querySelector('.oz-sao-luu-hong').hidden, null, { timeout: 5000 });
			const [tai] = await Promise.all([p.waitForEvent('download'), el.locator('[data-act="tai-hong"]').click()]);
			assert.equal(fs.readFileSync(await tai.path(), 'utf8'), '{"days":{"2026-10-01":{"notes":3');
			// file có thẻ HTML ở khóa ngày, ngày đã học, số lần của kỹ năng, mime của bản thu
			const file = {
				format: 'opus-zero-backup',
				version: 2,
				exported: THE,
				progress: {
					days: { [THE]: { notes: 1 }, '2026-10-02': { notes: 5, tasks: {}, note: THE } },
					store: { lessons: { '/opus/nhac-ly/01-cao-do-ten-not/': THE, '/opus/nhac-ly/02-khuong-nhac/': '2026-10-02' }, skills: { notes: { n: THE, c: 1, ema: 0.5, last: '2026-10-02' } } },
				},
				recordings: [{ id: 5, mime: 'text/html', data: btoa('<script>window.__ozXss=1</script>') }],
			};
			await el.locator('[data-k="file"]').setInputFiles({ name: `${THE}.json`, mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
			await p.waitForFunction(() => document.querySelector('.oz-sao-luu-xem [data-act="gop"]'), null, { timeout: 5000 });
			assert.deepEqual(await el.locator('.oz-sao-luu-xem li').allTextContents(), ['thêm 1 ngày luyện tập', 'thêm 1 bài đã học', 'cập nhật năng lực 1 kỹ năng (lấy bản mới hơn)']);
			await el.locator('.oz-sao-luu-xem [data-act="gop"]').click();
			await p.waitForFunction(() => document.querySelector('.oz-sao-luu .oz-feedback').textContent === 'Đã gộp xong.', null, { timeout: 5000 });
			await p.waitForFunction(() => /^1 ngày có luyện tập \(từ 2026-10-02 đến 2026-10-02\)/.test(document.querySelector('.oz-sao-luu-tom-tat li')?.textContent), null, { timeout: 5000 });
			const s = await p.evaluate(() => JSON.parse(localStorage.getItem('opus-zero:v1')));
			assert.deepEqual(Object.keys(s.days), ['2026-10-02']);
			assert.equal(s.days['2026-10-02'].note, THE, 'ghi chú là chữ, giữ nguyên (nhật ký đặt vào ô nhập, không dựng HTML)');
			assert.deepEqual(s.store.lessons, { '/opus/nhac-ly/02-khuong-nhac/': '2026-10-02' });
			assert.equal(s.store.skills.notes.n, undefined);
			assert.equal(s.v, 1, 'trường phiên bản');
			assert.equal(await p.evaluate(() => new Promise((ok) => { const r = indexedDB.open('opus-zero-recordings'); r.onsuccess = () => { const db = r.result; if (!db.objectStoreNames.contains('rec')) return ok(0); const q = db.transaction('rec').objectStore('rec').count(); q.onsuccess = () => ok(q.result); }; r.onerror = () => ok(0); })), 0, 'bản thu không phải audio/* bị bỏ');
			assert.equal(await p.locator('.oz-sao-luu img').count(), 0);
			assert.equal(await p.evaluate(() => window.__ozXss), undefined);
			// tải bản sao lưu: ghi ngày sao lưu (store.saoLuu) cho lời nhắc ở trang chủ
			await Promise.all([p.waitForEvent('download'), el.locator('[data-act="xuat"]').click()]);
			assert.match(await p.evaluate(() => JSON.parse(localStorage.getItem('opus-zero:v1')).store.saoLuu), /^\d{4}-\d\d-\d\d$/);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: không ghi được tiến độ (bộ nhớ đầy) thì có một dải báo, đóng được`, { skip: bo('luyen-tap/du-lieu/', 'oz-sao-luu') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: true });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/du-lieu/', '.oz-sao-luu', {
				truoc: () => {
					const goc = Storage.prototype.setItem;
					Storage.prototype.setItem = function (k, v) {
						if (k === 'opus-zero:v1') throw new DOMException('đầy', 'QuotaExceededError');
						return goc.call(this, k, v);
					};
				},
			});
			await p.waitForFunction(() => document.querySelector('.oz-sao-luu')?.dataset.san, null, { timeout: 20000 });
			const file = { format: 'opus-zero-backup', version: 2, progress: { days: { '2026-10-02': { notes: 5 } } }, recordings: [] };
			await el.locator('[data-k="file"]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
			await p.waitForFunction(() => document.querySelector('.oz-sao-luu-xem [data-act="gop"]'), null, { timeout: 5000 });
			await el.locator('.oz-sao-luu-xem [data-act="gop"]').click();
			const dai = p.locator('.oz-ghi-hong[role="alert"]');
			await dai.waitFor({ timeout: 5000 });
			assert.match(await dai.textContent(), /^Không lưu được tiến độ học/);
			assert.match(await el.locator('.oz-feedback').textContent(), /Không ghi được dữ liệu/);
			const hop = await dai.boundingBox();
			assert.ok(hop.x >= 0 && hop.x + hop.width <= 360, 'dải nằm trong màn hình 360 px');
			const nut = await dai.locator('button').boundingBox();
			assert.ok(nut.height >= 44, `nút Đóng cao ${nut.height} px`);
			await dai.locator('button').click();
			assert.equal(await p.locator('.oz-ghi-hong').count(), 0);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: câu hỏi kiểm tra nhanh: ngày đã học có thẻ HTML hiện thành chữ`, { skip: bo(TRANG_QUIZ, 'oz-quiz') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 1280, h: 800, camUng: false, toi: false });
			const { p, loi } = await moTrang(ctx, TRANG_QUIZ, '.oz-quiz');
			await p.evaluate((t) => localStorage.setItem('opus-zero:v1', JSON.stringify({ days: {}, store: { lessons: { [location.pathname]: t } } })), THE);
			await p.reload({ waitUntil: 'load' });
			await p.waitForFunction(() => document.querySelector('.oz-quiz-head'), null, { timeout: 20000 });
			assert.match(await p.locator('.oz-quiz-head').first().textContent(), /đã hoàn thành ngày <img/);
			assert.equal(await p.locator('.oz-quiz-head img').count(), 0);
			assert.equal(await p.evaluate(() => window.__ozXss), undefined);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: trang chủ: ô gợi ý tập nhắc sao lưu khi đã tập mà 14 ngày trở lên chưa sao lưu`, { skip: bo('', 'oz-goi-y') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, loi } = await moTrang(ctx, '', '.oz-goi-y');
			const tap = { tasks: { 'doc-not': true } };
			const nhac = p.locator('.oz-goi-y .oz-nhac-sao-luu');
			// chưa tập gì: không nhắc
			await p.waitForFunction(() => document.querySelector('.oz-goi-y')?.dataset.nhacSaoLuu, null, { timeout: 20000 });
			assert.equal(await nhac.count(), 0);
			// tập từ 30 ngày trước, chưa sao lưu lần nào
			await datKho(p, JSON.stringify({ days: { [ngayLui(30)]: tap }, store: { pianoLevel: { stage: 2, updated: '2026-10-01T00:00:00Z' } } }));
			await p.reload({ waitUntil: 'load' });
			await nhac.waitFor({ timeout: 20000 });
			assert.match(await nhac.textContent(), /^Bạn chưa sao lưu dữ liệu học lần nào\. /);
			assert.equal(await nhac.locator('a').getAttribute('href'), '/opus/luyen-tap/du-lieu/');
			assert.equal(await p.locator('.oz-goi-y .oz-nhac-sao-luu').count(), 1, 'một dòng');
			// sao lưu 20 ngày trước
			await datKho(p, JSON.stringify({ days: { [ngayLui(30)]: tap }, store: { saoLuu: ngayLui(20) } }));
			await p.reload({ waitUntil: 'load' });
			await nhac.waitFor({ timeout: 20000 });
			assert.match(await nhac.textContent(), /^Đã 20 ngày bạn chưa sao lưu dữ liệu học\. /);
			// vừa sao lưu: không nhắc
			await datKho(p, JSON.stringify({ days: { [ngayLui(30)]: tap }, store: { saoLuu: ngayLui(1) } }));
			await p.reload({ waitUntil: 'load' });
			await p.waitForFunction(() => document.querySelector('.oz-goi-y')?.dataset.nhacSaoLuu, null, { timeout: 20000 });
			assert.equal(await nhac.count(), 0);
			assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'không tràn ngang');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});
}

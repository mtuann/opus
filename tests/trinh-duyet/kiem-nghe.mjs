// Khối nghe (::khoi-nghe, src/scripts/nghe.js) chạy đúng trên ba trình duyệt ở 360 px cảm ứng (rà soát 12/2026, M7 và U10):
// - nút "Ghi mốc" có ở mọi dòng "…" của bảng "Theo dõi khi nghe" (bảng tìm độc lập với nghe.js: nâng Starlight mà lớp bọc
//   tiêu đề đổi thì phép thử này hỏng, không để nút mất lặng lẽ trên 91 trang);
// - bản thu gợi ý và nút "Nghe bản này" (nút chính) ở đầu khối, phần link, file, xuất mốc thu gọn trong <details>;
// - bấm "Nghe bản này" thì trình phát và lời báo nằm trong màn hình; "Ghi mốc" tắt tới khi bản thu phát;
// - ghi mốc, xóa mốc: tiêu điểm về nút mới trong cùng ô; mốc lưu ở opus-zero:v1 (listen), mở lại trang vẫn còn;
// - dòng có mốc gần nhất trước thời điểm đang phát được tô (oz-now);
// - trang không có bản thu gợi ý: ô dán link hiện ngay, có lời dẫn; trang chỉ dẫn link: phần chọn file mở sẵn.
// Bản thu là file mp3 của site (public/audio/), phát tắt tiếng (trình duyệt cho tự phát khi tắt tiếng). Chờ điều kiện,
// không chờ cố định. Bản build không có trang hợp thì bỏ qua.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CO, DIST, TRINH_DUYET, dongHoAmChay, dongMayChu, goc, nguCanh } from './chung.mjs';

after(dongMayChu);

const html = (t) => {
	const f = path.join(DIST, t, 'index.html');
	return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
};
const tatCa = () =>
	fs
		.readdirSync(DIST, { recursive: true })
		.filter((f) => f.endsWith('index.html'))
		.map((f) => path.dirname(f).split(path.sep).join('/'));
/** Bài học có bản thu gợi ý là file mp3 của site và có bảng ghi mốc (ưu tiên vài trang quen). */
const TRANG = [
	'piano/tac-pham/grieg-arietta',
	'piano/tac-pham/bach-prelude-bwv939',
	'piano/tac-pham/mozart-minuet-k2',
	...tatCa(),
].find((t) => {
	const h = html(t);
	return /class="oz-listen" data-rec="[^"]*mp3&quot;:&quot;\/opus\/audio\//.test(h) && h.includes('<td>…</td>');
});
const KHOA = TRANG && `/opus/${TRANG}/`;
/** Trang có khối nghe không có bản thu gợi ý; trang có bản thu chỉ dẫn link (không mp3). */
const TRANG_TRONG = tatCa().find((t) => html(t).includes('class="oz-listen"></div>'));
const TRANG_LINK = tatCa().find((t) => {
	const m = /class="oz-listen" data-rec="([^"]*)"/.exec(html(t));
	return m && !m[1].includes('mp3&quot;');
});

async function moTrang(ctx, t) {
	const p = await ctx.newPage();
	const loi = [];
	p.on('pageerror', (e) => loi.push(String(e)));
	await p.goto((await goc()) + t + '/', { waitUntil: 'load' });
	await p.locator('.oz-listen').scrollIntoViewIfNeeded();
	await p.waitForFunction(() => document.querySelector('.oz-listen')?.dataset.ready, null, { timeout: 20000 });
	return { p, k: p.locator('.oz-listen'), loi };
}

/** Các dòng "…" của bảng ngay sau tiêu đề "Theo dõi khi nghe", tìm theo thứ tự trong trang (không theo lớp bọc tiêu đề). */
const dongMoc = (p) =>
	p.evaluate(() => {
		const all = [...document.querySelectorAll('.sl-markdown-content h2, .sl-markdown-content table')];
		const i = all.findIndex((e) => e.tagName === 'H2' && /Theo dõi khi nghe/.test(e.textContent));
		const bang = i >= 0 && all[i + 1]?.tagName === 'TABLE' ? all[i + 1] : null;
		if (!bang) return { soDong: 0, coNut: 0 };
		const tr = [...bang.querySelectorAll('tbody tr')];
		const moc = tr.filter((r) => r.querySelector('td')?.classList.contains('oz-mark-cell') || r.querySelector('td')?.textContent.trim() === '…');
		return { soDong: moc.length, coNut: moc.filter((r) => r.querySelector('td button.oz-time-add, td button.oz-time')).length };
	});
const trongManHinh = (sel) =>
	`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || e.hidden) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; })()`;
const moc = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem('opus-zero:v1') || '{}')?.store?.listen?.[k], KHOA);
const tieuDiem = (p) => p.evaluate(() => {
	const e = document.activeElement;
	return { lop: e?.className || '', chu: e?.textContent || '', dong: e?.closest('tr') ? [...e.closest('tbody').children].indexOf(e.closest('tr')) : -1 };
});

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(`${ten}: khối nghe ở 360 px: bản thu gợi ý ở đầu, ghi mốc, xóa mốc, tiêu điểm, dòng đang phát, mở lại trang`, { skip: !TRANG && 'bản build không có bài học có bản thu mp3 của site' }, async (t) => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, CO[0]);
			const { p, k, loi } = await moTrang(ctx, TRANG);

			// nút ghi mốc có ở mọi dòng "…"
			const d = await dongMoc(p);
			assert.ok(d.soDong > 1, `bảng "Theo dõi khi nghe" có dòng "…" (${TRANG})`);
			assert.equal(d.coNut, d.soDong, 'mỗi dòng "…" có nút ghi mốc');

			// bố cục: nút "Nghe bản này" là nút đầu tiên, nút chính; phần link, file, xuất mốc thu gọn
			const nutDau = k.locator('button').first();
			assert.equal((await nutDau.textContent()).trim(), 'Nghe bản này');
			assert.match(await nutDau.getAttribute('class'), /oz-btn--primary/);
			const thuGon = k.locator('details');
			assert.equal(await thuGon.count(), 1, 'phần link, file, xuất mốc nằm trong một <details>');
			assert.equal(await thuGon.evaluate((e) => e.open), false, 'thu gọn khi có bản thu gợi ý');
			assert.equal(await k.locator('details input[type="url"]').count(), 1);
			assert.equal(await k.locator('details button', { hasText: 'Xuất mốc' }).count(), 1);
			assert.ok(!(await k.locator('input[type="url"]').isVisible()), 'ô dán link ẩn khi thu gọn');

			// chưa phát: "Ghi mốc" tắt
			const ghi = p.locator('.oz-time-add');
			assert.ok(await ghi.first().isDisabled(), '"Ghi mốc" tắt khi chưa phát');

			// nghe bản gợi ý: trình phát và lời báo trong màn hình
			await nutDau.click();
			await p.waitForFunction(trongManHinh('.oz-listen audio'), null, { timeout: 5000 });
			await p.waitForFunction(trongManHinh('.oz-listen .oz-feedback'), null, { timeout: 5000 });
			assert.ok(await ghi.first().isDisabled(), '"Ghi mốc" vẫn tắt khi đã nạp mà chưa phát');

			// phát (tắt tiếng), "Ghi mốc" bật
			await p.evaluate(() => { const a = document.querySelector('.oz-listen audio'); a.muted = true; a.play().catch(() => {}); });
			const bat = await p.waitForFunction(() => !document.querySelector('.oz-time-add')?.disabled, null, { timeout: 15000 }).catch((e) => e);
			if (bat instanceof Error) {
				// máy CI không có thiết bị âm thanh (Firefox trên Linux): đồng hồ âm thanh đứng, bản thu không phát; ở máy có loa thì chạy đủ
				if (!(await dongHoAmChay(b))) return t.skip('đồng hồ âm thanh đứng (máy không có thiết bị âm thanh): bỏ phần phát bản thu');
				throw bat;
			}

			// ghi mốc dòng 1 ở giây 2, dòng 2 ở giây 6: tiêu điểm về nút mốc mới trong cùng ô
			const ghiTai = async (dong, giay) => {
				await p.evaluate((g) => { const a = document.querySelector('.oz-listen audio'); a.pause(); a.currentTime = g; }, giay);
				await p.waitForFunction((g) => Math.abs(document.querySelector('.oz-listen audio').currentTime - g) < 0.5, giay);
				await p.locator('td.oz-mark-cell').nth(dong).locator('.oz-time-add').click();
				await p.waitForFunction((i) => document.querySelectorAll('td.oz-mark-cell')[i].querySelector('.oz-time'), dong);
			};
			await ghiTai(0, 2);
			let td = await tieuDiem(p);
			assert.match(td.lop, /oz-time\b/, `tiêu điểm ở nút mốc mới (đang ở "${td.lop}")`);
			await ghiTai(1, 6);
			td = await tieuDiem(p);
			assert.match(td.lop, /oz-time\b/);
			assert.equal(td.chu, '0:06');
			let v = await moc(p);
			assert.ok(v, `opus-zero:v1 có store.listen["${KHOA}"]`);
			assert.ok(Math.abs(v.marks[0] - 2) <= 1 && Math.abs(v.marks[1] - 6) <= 1, `mốc đã lưu: ${JSON.stringify(v.marks)}`);

			// dòng đang phát: tua tới giây 7 thì dòng 2 được tô, tua về giây 3 thì dòng 1
			const dongTo = (i) => p.waitForFunction((i) => document.querySelectorAll('td.oz-mark-cell')[i].closest('tr').classList.contains('oz-now') && document.querySelectorAll('tr.oz-now').length === 1, i, { timeout: 5000 });
			await p.evaluate(() => { document.querySelector('.oz-listen audio').currentTime = 7; });
			await dongTo(1);
			await p.evaluate(() => { document.querySelector('.oz-listen audio').currentTime = 3; });
			await dongTo(0);

			// xóa mốc dòng 2: tiêu điểm về nút "Ghi mốc" mới của dòng ấy
			await p.locator('td.oz-mark-cell').nth(1).getByRole('button', { name: 'Xóa mốc' }).click();
			await p.waitForFunction(() => document.querySelectorAll('td.oz-mark-cell')[1].querySelector('.oz-time-add'));
			td = await tieuDiem(p);
			assert.match(td.lop, /oz-time-add/, `tiêu điểm ở nút "Ghi mốc" (đang ở "${td.lop}")`);
			v = await moc(p);
			assert.equal(v.marks[1], undefined);

			// không tràn ngang
			assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'trang không tràn ngang');
			assert.deepEqual(loi, []);

			// mở lại trang: mốc còn, nút mốc hiện thời điểm đã ghi
			await p.reload({ waitUntil: 'load' });
			await p.locator('.oz-listen').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => document.querySelector('.oz-listen')?.dataset.ready);
			assert.match(await p.locator('td.oz-mark-cell').nth(0).locator('.oz-time').textContent(), /^0:0[123]$/);
			assert.equal(await p.locator('td.oz-mark-cell').nth(1).locator('.oz-time').count(), 0);
		} finally {
			await b.close();
		}
	});

	test(`${ten}: khối nghe không có bản thu gợi ý: ô dán link hiện ngay, có lời dẫn`, { skip: !TRANG_TRONG && 'bản build không có khối nghe không bản thu' }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, CO[0]);
			const { k } = await moTrang(ctx, TRANG_TRONG);
			assert.ok(await k.locator('input[type="url"]').isVisible(), 'ô dán link hiện');
			assert.match(await k.textContent(), /chưa có bản thu gợi ý/);
			assert.match(await k.getByRole('button', { name: 'Tải bản thu' }).getAttribute('class'), /oz-btn--primary/);
			assert.ok(await p0(k), '"Ghi mốc" tắt khi chưa có bản thu');
		} finally {
			await b.close();
		}
	});

	test(`${ten}: khối nghe có bản thu chỉ dẫn link: phần chọn file mở sẵn`, { skip: !TRANG_LINK && 'bản build không có bản thu chỉ dẫn link' }, async () => {
		const b = await loai.launch();
		try {
			const ctx = await nguCanh(b, ten, CO[0]);
			const { k } = await moTrang(ctx, TRANG_LINK);
			assert.ok(await k.getByRole('button', { name: 'Chọn file trên máy' }).isVisible(), 'nút chọn file hiện');
			assert.equal(await k.getByRole('button', { name: 'Nghe bản này' }).count(), 0);
		} finally {
			await b.close();
		}
	});
}

/** Mọi nút "Ghi mốc" trong trang đều tắt (hay trang không có bảng mốc). */
const p0 = (k) => k.page().evaluate(() => [...document.querySelectorAll('.oz-time-add')].every((b) => b.disabled));

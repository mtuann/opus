// Công cụ của người mới (rà soát 12/2026, phần 8: C1–C5) trên ba trình duyệt:
// - C1: ở 360 px, bàn phím trong khung cuộn tự đưa phím cần thấy vào tầm nhìn (tra gam và hợp âm: phím được tô, cả khi đổi
//   lựa chọn; xây gam: quãng tám từ nốt gốc; chép giai điệu: Đô4–Đô5), kèm dòng "Kéo ngang để xem thêm phím.";
// - C2: luyện hóa biểu mặc định đến 4 dấu hóa (9 giọng), lời nhắc nằm giữa câu hỏi và lưới nút, nhớ phạm vi đã chọn;
// - C3: máy đếm nhịp nhớ tốc độ, số phách sau khi tải lại; nút ±5; đồng hồ thời gian đã chạy;
// - C4: đọc nốt có phạm vi "Thế Đô và nốt mốc"; "Bỏ qua" hiện đáp án rồi sang nốt kế; dòng thống kê báo mốc của nhật ký;
// - C5: chép giai điệu ghi tên kèm quãng tám; ô MIDI nằm dưới bàn phím.
// Trang lấy thẳng từ bản build; bản build không có trang thì bỏ qua. Chờ điều kiện, không chờ cố định.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DIST, TRINH_DUYET, dongMayChu, goc, nguCanh } from './chung.mjs';

after(dongMayChu);

const coTrang = (t, lop) => {
	const f = path.join(DIST, t, 'index.html');
	return fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes(`class="${lop} `);
};
const bo = (t, lop) => !coTrang(t, lop) && `bản build không có trang ${t}`;

async function moTrang(ctx, trang, chon) {
	const p = await ctx.newPage();
	const loi = [];
	p.on('pageerror', (e) => loi.push(String(e)));
	p.on('console', (m) => m.type() === 'error' && loi.push(`console: ${m.text()}`));
	await p.goto((await goc()) + trang, { waitUntil: 'load' });
	const el = p.locator(chon).first();
	await el.scrollIntoViewIfNeeded();
	await p.waitForFunction((c) => document.querySelector(c)?.dataset.san, chon, { timeout: 20000 });
	return { p, el, loi };
}
const kho = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('opus-zero:v1') || 'null'));

/**
 * Các phím (bộ chọn trong svg) so với khung cuộn của công cụ `cong`: { tran (bàn phím rộng hơn khung), ngoai, ngoaiTrai: phím
 * bị khuất, vua (các phím ấy vừa khung), thay (số phím thấy trọn) }.
 */
/** Phím cần thấy đã vào tầm nhìn: vừa khung thì thấy hết; không vừa thì thấy từ phím thấp nhất, không phím nào khuất bên trái. */
function daThay(kq, moTa) {
	if (kq.vua) assert.deepEqual(kq.ngoai, [], `${moTa}: vừa khung mà có phím khuất`);
	else {
		assert.deepEqual(kq.ngoaiTrai, [], `${moTa}: phím khuất bên trái`);
		assert.ok(kq.thay >= 3, `${moTa}: chỉ thấy ${kq.thay} phím`);
	}
}
const phimThay = (p, cong, chonPhim) =>
	p.evaluate(
		([c, k]) => {
			const khung = document.querySelector(`${c} .oz-phim-cuon`);
			const r = khung.getBoundingClientRect();
			const ds = [...khung.querySelectorAll(k)];
			return {
				tran: khung.scrollWidth > khung.clientWidth + 1,
				so: ds.length,
				ngoai: ds.filter((x) => {
					const b = x.getBoundingClientRect();
					return b.left < r.left - 1 || b.right > r.right + 1;
				}).map((x) => x.dataset.ten),
				// phím khuất ở bên trái (đã cuộn quá): không được có
				ngoaiTrai: ds.filter((x) => x.getBoundingClientRect().left < r.left - 1).map((x) => x.dataset.ten),
				// các phím cần thấy có vừa khung không
				vua: ds.length > 0 && Math.max(...ds.map((x) => x.getBoundingClientRect().right)) - Math.min(...ds.map((x) => x.getBoundingClientRect().left)) <= r.width,
				thay: ds.length - ds.filter((x) => { const b = x.getBoundingClientRect(); return b.left < r.left - 1 || b.right > r.right + 1; }).length,
				nhac: document.querySelector(`${c} .oz-phim-ten`).textContent,
			};
		},
		[cong, chonPhim],
	);

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(`${ten}: C1 ở 360 px: tra gam và hợp âm đưa phím được tô vào tầm nhìn, cả khi đổi sang hợp âm La trưởng; có dòng nhắc kéo ngang`, { skip: bo('luyen-tap/ban-phim/', 'oz-tra-phim') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/ban-phim/', '.oz-tra-phim');
			let kq = await phimThay(p, '.oz-tra-phim', '.to');
			assert.ok(kq.tran, 'ở 360 px bàn phím Đô3–Đô6 rộng hơn khung');
			assert.equal(kq.so, 8);
			daThay(kq, 'gam Đô trưởng');
			assert.match(kq.nhac, /Kéo ngang để xem thêm phím\.$/);
			await el.locator('[data-k="goc"]').selectOption('A');
			await el.locator('[data-k="loai"]').selectOption('c:maj');
			kq = await phimThay(p, '.oz-tra-phim', '.to');
			assert.equal(kq.so, 3);
			assert.deepEqual(kq.ngoai, [], 'hợp âm La trưởng: cả ba phím trong tầm nhìn');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: C1 ở 360 px: xây gam đưa quãng tám từ nốt gốc vào tầm nhìn ở mỗi câu; chép giai điệu đưa Đô4–Đô5 vào tầm nhìn`, { skip: bo('luyen-tap/xay-hop-am/', 'oz-xay') || bo('luyen-tap/chep-giai-dieu/', 'oz-chep') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/xay-hop-am/', '.oz-xay');
			await el.locator('[data-k="it-dau"]').uncheck();
			const PC = { Đô: 0, Rê: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 };
			for (let i = 0; i < 6; i++) {
				// nốt gốc (quãng tám 4) đọc từ tên câu hỏi: "Gam trưởng Fa♯", "Hợp âm ba thứ Si♭ (B♭m)"
				const cau = await el.locator('.oz-xay-cau strong').textContent();
				const m = cau.match(/(Đô|Rê|Mi|Fa|Sol|La|Si)([♭♯]?)(?: \(|$)/);
				assert.ok(m, cau);
				const dau = 60 + PC[m[1]] + (m[2] === '♯' ? 1 : m[2] === '♭' ? -1 : 0);
				const chon = Array.from({ length: 12 }, (_, j) => dau + j)
					.filter((x) => x <= 83)
					.map((x) => `[data-m="${x}"]`)
					.join(', ');
				const kq = await phimThay(p, '.oz-xay', chon);
				assert.ok(kq.tran, 'ở 360 px bàn phím Đô4–Si5 rộng hơn khung');
				daThay(kq, cau);
				await el.locator('[data-act="khac"]').click();
			}
			assert.match(await el.locator('.oz-phim-ten').textContent(), /Kéo ngang để xem thêm phím\.$/);
			// chép giai điệu
			const t2 = await moTrang(ctx, 'luyen-tap/chep-giai-dieu/', '.oz-chep');
			const kq = await phimThay(t2.p, '.oz-chep', Array.from({ length: 13 }, (_, j) => `[data-m="${60 + j}"]`).join(', '));
			assert.ok(kq.tran, 'ở 360 px bàn phím Sol3–Fa5 rộng hơn khung');
			assert.equal(kq.so, 13);
			daThay(kq, 'Đô4–Đô5');
			assert.equal(kq.ngoaiTrai.length, 0);
			assert.match(kq.nhac, /Kéo ngang để xem thêm phím\.$/);
			assert.deepEqual([...loi, ...t2.loi], []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: C2 ở 360 px: luyện hóa biểu mặc định đến 4 dấu hóa; bấm sai thì lời nhắc hiện ngay dưới câu hỏi, trên lưới nút; phạm vi đã chọn được nhớ`, { skip: bo('luyen-tap/hoa-bieu/', 'oz-lhb') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: true });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/hoa-bieu/', '.oz-lhb');
			assert.equal(await el.locator('[data-k="pham-vi"]').inputValue(), '4');
			assert.equal(await el.locator('.oz-lhb-chon button').count(), 9);
			// thứ tự: câu hỏi, lời nhắc, lưới nút
			const y = async (c) => (await el.locator(c).boundingBox()).y;
			assert.ok((await y('.oz-lhb-hoi')) < (await y('.oz-feedback')) && (await y('.oz-feedback')) < (await y('.oz-lhb-chon')));
			// bấm một nút sai: nút đầu hay nút thứ hai, tới khi gặp câu mà nút ấy sai
			for (let i = 0; i < 6; i++) {
				await el.locator('.oz-lhb-chon button').nth(i % 2).tap();
				if (/^Chưa đúng/.test(await el.locator('.oz-feedback').textContent())) break;
				await p.waitForFunction(() => !document.querySelector('.oz-lhb .oz-feedback').textContent, null, { timeout: 5000 });
			}
			assert.match(await el.locator('.oz-feedback').textContent(), /^Chưa đúng\. Mẹo: /);
			// lời nhắc nằm trong màn hình khi nút vừa bấm còn trong màn hình
			const hop = await el.locator('.oz-feedback').boundingBox();
			assert.ok(hop.y >= 0 && hop.y + hop.height <= 780, `lời nhắc ở y ${hop.y}`);
			await el.locator('[data-k="pham-vi"]').selectOption('7');
			assert.equal((await kho(p)).store.keysigRange, '7');
			await p.reload({ waitUntil: 'load' });
			await p.locator('.oz-lhb').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => document.querySelector('.oz-lhb')?.dataset.san, null, { timeout: 20000 });
			assert.equal(await p.locator('.oz-lhb [data-k="pham-vi"]').inputValue(), '7');
			assert.equal(await p.locator('.oz-lhb .oz-lhb-chon button').count(), 15);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: C3: máy đếm nhịp có nút ±5, nhớ tốc độ và số phách sau khi tải lại, đồng hồ đếm thời gian đã chạy`, { skip: bo('luyen-tap/metronome/', 'oz-may-dem-nhip') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/metronome/', '.oz-may-dem-nhip');
			assert.equal(await el.locator('.oz-bpm').textContent(), '80');
			await el.locator('[data-act="plus5"]').tap();
			await el.locator('[data-act="plus5"]').tap();
			await el.locator('[data-act="minus"]').tap();
			assert.equal(await el.locator('.oz-bpm').textContent(), '89');
			await el.locator('[data-act="minus5"]').tap();
			assert.equal(await el.locator('.oz-bpm').textContent(), '84');
			await el.locator('[data-k="beats"]').selectOption('3');
			await p.waitForFunction(() => JSON.parse(localStorage.getItem('opus-zero:v1') || '{}').store?.metronome?.bpm === 84, null, { timeout: 5000 });
			assert.deepEqual((await kho(p)).store.metronome, { bpm: 84, phach: 3, nhan: true });
			// tải lại: tốc độ và số phách còn
			await p.reload({ waitUntil: 'load' });
			await p.locator('.oz-may-dem-nhip').scrollIntoViewIfNeeded();
			await p.waitForFunction(() => document.querySelector('.oz-may-dem-nhip')?.dataset.san, null, { timeout: 20000 });
			assert.equal(await p.locator('.oz-may-dem-nhip .oz-bpm').textContent(), '84');
			assert.equal(await p.locator('.oz-may-dem-nhip .oz-mdn-keo').inputValue(), '84');
			assert.equal(await p.locator('.oz-may-dem-nhip [data-k="beats"]').inputValue(), '3');
			assert.equal(await p.locator('.oz-may-dem-nhip .oz-beat').count(), 3);
			// chạy: đồng hồ đếm lên (trình duyệt không có AudioContext thì máy không chạy: bỏ phần này)
			if (await p.evaluate(() => !!(window.AudioContext || window.webkitAudioContext))) {
				assert.equal(await p.locator('.oz-mdn-gio').textContent(), '0:00');
				// Wake Lock giả: máy đếm nhịp giữ màn hình sáng khi chạy, nhả khi dừng (C3, module giu-sang.js của C12)
				await p.evaluate(() => {
					window.__ozKhoa = { xin: 0, nha: 0 };
					const wl = {
						request: async () => {
							window.__ozKhoa.xin++;
							const l = new EventTarget();
							l.release = async () => void window.__ozKhoa.nha++;
							return l;
						},
					};
					Object.defineProperty(navigator, 'wakeLock', { value: wl, configurable: true });
				});
				await p.locator('.oz-may-dem-nhip [data-act="toggle"]').tap();
				await p.waitForFunction(() => window.__ozKhoa.xin === 1, null, { timeout: 5000 });
				await p.waitForFunction(() => document.querySelector('.oz-mdn-gio').textContent === '0:01', null, { timeout: 8000 });
				await p.locator('.oz-may-dem-nhip [data-act="toggle"]').tap();
				assert.equal(await p.locator('.oz-may-dem-nhip [data-act="toggle"]').textContent(), 'Bắt đầu');
				await p.waitForFunction(() => window.__ozKhoa.nha === 1, null, { timeout: 5000 });
			}
			// hàng nút −5 … +5 không tràn ngang ở 360 px
			assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, 'trang tràn ngang');
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: C4: đọc nốt có phạm vi "Thế Đô và nốt mốc"; "Bỏ qua" hiện đáp án rồi sang nốt kế; dòng thống kê báo mốc của nhật ký`, { skip: bo('luyen-tap/doc-not/', 'oz-doc-not') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 1280, h: 800, camUng: false, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/doc-not/', '.oz-doc-not');
			await el.locator('[data-k="tieng"]').uncheck();
			assert.match(await el.locator('.oz-doc-not-so').textContent(), /Mốc của nhật ký: 10 nốt\.$/);
			await el.locator('[data-k="pham-vi"]').selectOption('moc');
			for (let i = 0; i < 4; i++) {
				await el.locator('[data-act="bo-qua"]').click();
				const chu = await el.locator('.oz-feedback').textContent();
				const m = chu.match(/^Đây là (Đô|Rê|Mi|Fa|Sol|La|Si) \(([A-G])(\d)\)\.$/);
				assert.ok(m, chu);
				const so = Number(m[3]) * 12 + 12 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[2]];
				assert.ok(so >= 60 && so <= 67, `khóa Sol, thế Đô: ${chu}`);
				assert.equal(await el.locator('.oz-answers .is-correct').count(), 1);
				// nốt kế tự hiện (sau 1,6 giây)
				await p.waitForFunction(() => !document.querySelector('.oz-doc-not .oz-feedback').textContent, null, { timeout: 5000 });
				assert.equal(await el.locator('.oz-answers .is-correct').count(), 0);
			}
			// bỏ qua tính như sai lần đầu (nốt ấy được hỏi lại nhiều hơn)
			assert.equal((await kho(p)).store.skills.notes.n, 4);
			assert.match(await el.locator('.oz-doc-not-so').textContent(), /^Lượt này: đúng ngay lần đầu 0\/4 \(0%\)\./);
			// bấm "Bỏ qua" hai lần: sang ngay
			await el.locator('[data-act="bo-qua"]').click();
			await el.locator('[data-act="bo-qua"]').click();
			assert.equal(await el.locator('.oz-feedback').textContent(), '');
			// đã đọc đúng 10 nốt hôm nay: báo đạt mốc
			await p.evaluate(() => {
				const d = new Date();
				const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
				const s = JSON.parse(localStorage.getItem('opus-zero:v1'));
				s.days[k] = { ...(s.days[k] || {}), notes: 10 };
				localStorage.setItem('opus-zero:v1', JSON.stringify(s));
			});
			await el.locator('[data-k="pham-vi"]').selectOption('basic');
			assert.match(await el.locator('.oz-doc-not-so').textContent(), /Hôm nay đã đọc đúng 10 nốt\. Đã đạt mốc 10 nốt của nhật ký hôm nay\./);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});

	test(`${ten}: C5: chép giai điệu ghi tên kèm quãng tám (cần Đô4 mà nhập Đô5 thì nói rõ); ô MIDI nằm dưới bàn phím`, { skip: bo('luyen-tap/chep-giai-dieu/', 'oz-chep') }, async () => {
		const trinhDuyet = await loai.launch();
		try {
			const ctx = await nguCanh(trinhDuyet, ten, { w: 360, h: 780, camUng: true, toi: false });
			const { p, el, loi } = await moTrang(ctx, 'luyen-tap/chep-giai-dieu/', '.oz-chep');
			const y = async (c) => (await el.locator(c).first().boundingBox()).y;
			assert.ok((await y('.oz-midi')) > (await y('.oz-phim-cuon')), 'ô MIDI dưới bàn phím');
			assert.ok((await y('.oz-phim-cuon')) - (await y('[data-act="moi"]')) < 160, 'bàn phím ngay dưới hàng nút');
			await el.locator('[data-act="moi"]').tap();
			// nhập Đô5 ở mọi ô: câu luôn bắt đầu bằng Đô4, nên nốt đầu sai và phản hồi ghi rõ quãng tám
			const phim = el.locator('.oz-phim-trang[data-m="72"]');
			await phim.scrollIntoViewIfNeeded();
			for (let i = 0; i < 4; i++) {
				const r = await phim.boundingBox();
				await phim.tap({ position: { x: r.width / 2, y: r.height - 8 } });
			}
			assert.equal(await el.locator('.oz-chep-nhap').textContent(), 'Đã nhập 4/4: Đô5 – Đô5 – Đô5 – Đô5');
			await el.locator('[data-act="kiem"]').tap();
			assert.match(await el.locator('.oz-feedback').textContent(), /^Đúng [0-4]\/4 nốt\. ✗ Đô4 \(bạn nhập Đô5\) · /);
			assert.deepEqual(loi, []);
			await ctx.close();
		} finally {
			await trinhDuyet.close();
		}
	});
}

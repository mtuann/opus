// Hiển thị trên ba trình duyệt, ba cỡ màn hình (AGENTS.md, mục Giao diện): không tràn ngang, không lỗi JavaScript hay lỗi
// ghi ra console, không file nào tải hỏng, mọi khối khởi tạo được (khuông vẽ xong, câu hỏi có nút, khối nghe dựng xong),
// các con của một hàng không lệch nhau; trên màn hình cảm ứng, vùng bấm từ 44 px. Bảng ở 360 px đọc được (cuối file).
import fs from 'node:fs';
import path from 'node:path';
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { CO, DIST, TRANG, TRANG_NHE, TRINH_DUYET, cuonHet, dongMayChu, goc, nguCanh, tenTrang } from './chung.mjs';

after(dongMayChu);

/**
 * Hàng (flex, grid) trong bài có con dính lề trên của Starlight (phần tử liền sau phần tử khác trong bài cách 1rem, kể cả
 * nút trong một hàng) mà con khác thì không: các con lệch nhau theo chiều dọc. Cả nút của thanh phát abcjs tràn khỏi thanh
 * (abcjs mặc định cho nút cao hơn thanh), và phần tử trong thanh phát dính lề ấy, kể cả hình chưa hiện (Pause, đang tải
 * hiện khi bấm Play; lề vẫn tính khi phần tử ẩn).
 */
const hangLech = () => {
	const bai = document.querySelector('.sl-markdown-content');
	if (!bai) return [];
	const thu = bai.appendChild(document.createElement('div'));
	thu.style.marginTop = 'var(--sl-content-gap-y)';
	const khoang = getComputedStyle(thu).marginTop;
	thu.remove();
	if (khoang === '0px') return ['Starlight không còn --sl-content-gap-y (đổi tên?): sửa hangLech'];
	const ten = (x) => `${x.tagName.toLowerCase()}${x.getAttribute('class') ? '.' + x.getAttribute('class').trim().split(/\s+/).join('.') : ''}`;
	const lech = [...bai.querySelectorAll('*')]
		.filter((x) => {
			const s = getComputedStyle(x);
			return /flex|grid/.test(s.display) && !(s.display.includes('flex') && s.flexDirection.startsWith('column'));
		})
		.filter((x) => {
			const le = [...x.children]
				.filter((c) => c.getClientRects().length && !/absolute|fixed/.test(getComputedStyle(c).position))
				.map((c) => getComputedStyle(c).marginTop);
			return le.includes(khoang) && le.some((m) => m !== khoang);
		})
		.map(ten);
	const tran = [...bai.querySelectorAll('.abcjs-inline-audio .abcjs-btn')]
		.filter((n) => {
			const t = n.closest('.abcjs-inline-audio').getBoundingClientRect();
			const r = n.getBoundingClientRect();
			return n.getClientRects().length && (r.top < t.top - 0.5 || r.bottom > t.bottom + 0.5);
		})
		.map((n) => `${ten(n)} tràn khỏi thanh phát`);
	// phần tử bên trong hình SVG (đường, nhóm) thì bỏ qua: lề không có tác dụng ở đó
	const trongThanh = [...bai.querySelectorAll('.abcjs-inline-audio *')]
		.filter((x) => !x.ownerSVGElement && getComputedStyle(x).marginTop === khoang)
		.map((x) => `${ten(x)} trong thanh phát`);
	return [...new Set(lech), ...tran, ...trongThanh];
};

/**
 * Phần tử bấm được thấp hay hẹp hơn 44 px: nút, ô nhập, link đứng riêng (link nằm trong câu chữ, như trong đoạn văn, mục
 * danh sách, ô bảng, thì được miễn), trừ ô chọn nằm trong nhãn bấm được, và link "bỏ qua tới nội dung" của Starlight (chỉ
 * hiện khi dùng bàn phím). Phím đen của bàn phím đàn chỉ cần từ 24 px (mức AA, WCAG 2.5.8): hẹp hơn phím trắng là hình dạng
 * của bàn phím (ngoại lệ "thiết yếu" của WCAG 2.5.5; chủ repo chấp nhận ngày 24/10/2026). Link neo cạnh tiêu đề của
 * Starlight nới vùng bấm bằng ::after mà không đổi bố cục, nên tính cả phần ấy. Cho sai số nửa px của bố cục.
 */
const nhoHon44 = () =>
	[...document.querySelectorAll(
		'a[href], button, summary, select, input:not([type=hidden]), [role=button], label:has(input), .abcjs-btn, .abcjs-midi-progress-background, .abcjs-midi-tempo',
	)]
		.filter((x) => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden' && !x.closest('[hidden], dialog:not([open])'))
		.filter((x) => !(x.matches('input[type=checkbox], input[type=radio]') && x.closest('label')))
		.filter((x) => !(x.matches('a') && x.closest('p, li, td, th, dd, dt, figcaption, blockquote, .sr-only, .sl-skip-link')))
		.map((x) => {
			const r = x.getBoundingClientRect();
			const toiThieu = x.matches('.oz-phim-den') ? 24 : 44;
			if (!x.matches('.sl-anchor-link')) return [x, r, toiThieu];
			const a = getComputedStyle(x, '::after');
			return [x, { width: r.width - parseFloat(a.left) - parseFloat(a.right), height: r.height - parseFloat(a.top) - parseFloat(a.bottom) }, toiThieu];
		})
		.filter(([, r, toiThieu]) => r.height < toiThieu - 0.5 || r.width < toiThieu - 0.5)
		// lớp lấy bằng getAttribute: phần tử SVG có className là đối tượng, không phải chuỗi
		.map(([x, r]) => `${x.tagName.toLowerCase()}${x.getAttribute('class') ? '.' + x.getAttribute('class').trim().split(/\s+/).join('.') : ''} ${Math.round(r.width)}×${Math.round(r.height)}`);

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(ten, async (t) => {
		const trinhDuyet = await loai.launch();
		try {
			for (const co of CO) {
				const ctx = await nguCanh(trinhDuyet, ten, co);
				for (const trang of TRANG_NHE) {
					await t.test(`${co.ten}: ${tenTrang(trang)}`, async () => {
						const p = await ctx.newPage();
						const loi = [];
						const dauTrang = (await goc()) + trang;
						p.on('pageerror', (e) => loi.push(String(e)));
						p.on('console', (m) => m.type() === 'error' && loi.push(`console: ${m.text()}`));
						p.on('requestfailed', (r) => loi.push(`tải hỏng: ${r.url()} (${r.failure()?.errorText})`));
						// trang 404 trả mã 404 là đúng; file khác của site thì phải có
						p.on('response', (r) => r.status() >= 400 && r.url() !== dauTrang && loi.push(`mã ${r.status()}: ${r.url()}`));
						await p.goto(dauTrang, { waitUntil: 'load' });
						await cuonHet(p, loi);
						assert.deepEqual(loi, [], 'lỗi JavaScript, lỗi ghi ra console, hay file tải hỏng');
						const tran = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
						assert.ok(tran <= 0, `tràn ngang ${tran} px`);
						if (co.camUng) assert.deepEqual(await p.evaluate(nhoHon44), [], 'vùng bấm dưới 44 px');
						assert.deepEqual(await p.evaluate(hangLech), [], 'con của hàng lệch nhau, hay nút tràn khỏi thanh phát');
						// Ô trống ở thanh trên vẫn chiếm chỗ (ô link mạng xã hội kèm vạch ngăn, khi không có link). Xét display của
						// chính ô, ở mọi cỡ màn hình (dưới 50rem cả nhóm bị ẩn, ô vẫn phải ẩn để lên màn rộng không hiện)
						assert.ok(await p.evaluate(() => document.querySelector('header.header .right-group')), 'thanh trên không còn .right-group: sửa phép thử');
						const oTrong = await p.evaluate(() =>
							[...document.querySelectorAll('header.header .right-group > :not(script)')]
								.filter((e) => !e.childElementCount && !e.textContent.trim() && getComputedStyle(e).display !== 'none')
								.map((e) => `${e.tagName.toLowerCase()}.${[...e.classList].join('.')}`),
						);
						assert.deepEqual(oTrong, [], 'ô trống ở thanh trên');
						await p.close();
					});
				}
				await ctx.close();
			}
		} finally {
			await trinhDuyet.close();
		}
	});
}

/**
 * Bảng ở 360 px (U5 của plans/ben-vung/ra-soat-2026-12.md; src/plugins/bang-hep.mjs): không ô nào hẹp mà mỗi từ một
 * dòng (ô từ 3 từ, rộng dưới 120 px, số dòng bằng số từ); bảng thẻ (oz-bang-the) không cuộn ngang, mọi ô nằm trong khung,
 * ô có chữ thì có nhãn tên cột. Ở 1280 px bảng thẻ vẫn là bảng. Trang: các trang U5 đã đo (có trong bản build) và trang mẫu
 * có bảng.
 */
const TRANG_BANG = [
	...new Set([
		...['nhac-ly/10-hop-am-ba/', 'piano/tac-pham/fur-elise/', 'piano/hai-tuan-dau/', 'piano/tac-pham-theo-cap/', 'nghe-nhac/beethoven-5/'].filter((t) =>
			fs.existsSync(path.join(DIST, t, 'index.html')),
		),
		...TRANG.filter((t) => !t.endsWith('.html') && fs.readFileSync(path.join(DIST, t, 'index.html'), 'utf8').includes('<table')),
	]),
];
/** Hai bảng U5 nêu tên: phải thành thẻ ở 360 px. */
const BANG_U5 = { 'nhac-ly/10-hop-am-ba/': 'Cấu tạo (từ dưới lên)', 'piano/tac-pham/fur-elise/': 'Vì sao khó' };

const doBang = () =>
	[...document.querySelectorAll('.sl-markdown-content table')]
		.filter((b) => b.getClientRects().length)
		.map((b) => {
			const ten = b.querySelector('tr')?.textContent.trim().replace(/\s+/g, ' ').slice(0, 40);
			const tuMotDong = [...b.querySelectorAll('td, th')]
				.filter((c) => {
					const w = c.getBoundingClientRect().width;
					if (w < 2 || w >= 120) return false; // < 2: hàng tiêu đề ẩn của bảng thẻ
					const tu = c.textContent.trim().split(/\s+/).filter(Boolean);
					if (tu.length < 3) return false;
					const r = document.createRange();
					r.selectNodeContents(c);
					return new Set([...r.getClientRects()].filter((x) => x.width).map((x) => Math.round(x.top))).size >= tu.length;
				})
				.map((c) => c.textContent.trim().slice(0, 30));
			const the = b.classList.contains('oz-bang-the');
			const br = b.getBoundingClientRect();
			const raNgoai = the ? [...b.querySelectorAll('tbody :is(td, th)')].filter((c) => c.getBoundingClientRect().right > br.right + 1).length : 0;
			// content của ::before là chuỗi CSS: nháy kép trong tên cột (Nốt "mượn") bị thoát bằng \, bỏ trước khi so.
			const thieuNhan = the
				? [...b.querySelectorAll('tbody td')].filter((c) => c.textContent.trim() && !getComputedStyle(c, '::before').content.replace(/\\(.)/g, '$1').includes(c.dataset.nhan ?? '\u0000')).length
				: 0;
			return { ten, the, tuMotDong, cuon: the ? b.scrollWidth - b.clientWidth : 0, raNgoai, thieuNhan, oBang: getComputedStyle(b.querySelector('td') ?? b).display };
		});

for (const [ten, loai] of Object.entries(TRINH_DUYET)) {
	test(`${ten}: bảng ở 360 px đọc được, ở 1280 px vẫn là bảng`, { skip: !TRANG_BANG.length && 'bản build không có trang có bảng' }, async (t) => {
		const trinhDuyet = await loai.launch();
		try {
			for (const co of [CO[0], CO[2]]) {
				const ctx = await nguCanh(trinhDuyet, ten, co);
				for (const trang of TRANG_BANG) {
					await t.test(`${co.ten}: ${tenTrang(trang)}`, async () => {
						const p = await ctx.newPage();
						await p.goto((await goc()) + trang, { waitUntil: 'load' });
						await p.evaluate(() => document.fonts.ready);
						const ds = await p.evaluate(doBang);
						if (co.w > 480) {
							for (const b of ds.filter((b) => b.the)) assert.equal(b.oBang, 'table-cell', `bảng thẻ "${b.ten}" ở ${co.ten} phải là bảng`);
						} else {
							for (const b of ds) {
								assert.deepEqual(b.tuMotDong, [], `bảng "${b.ten}": ô mỗi từ một dòng`);
								if (!b.the) continue;
								assert.equal(b.oBang, 'block', `bảng thẻ "${b.ten}" ở 360 px phải xếp thành thẻ`);
								assert.ok(b.cuon <= 1, `bảng thẻ "${b.ten}" cuộn ngang ${b.cuon} px`);
								assert.equal(b.raNgoai, 0, `bảng thẻ "${b.ten}": ô ra ngoài khung`);
								assert.equal(b.thieuNhan, 0, `bảng thẻ "${b.ten}": ô thiếu nhãn tên cột`);
							}
							if (BANG_U5[trang]) assert.ok(ds.some((b) => b.the && b.ten.includes(BANG_U5[trang])), `${trang}: bảng có cột "${BANG_U5[trang]}" phải thành thẻ`);
						}
						await p.close();
					});
				}
				await ctx.close();
			}
		} finally {
			await trinhDuyet.close();
		}
	});
}

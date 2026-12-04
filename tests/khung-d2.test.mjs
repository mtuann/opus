// Kiểm thử thành phần của lô D2-L1: sơ đồ 7 chặng (::hinh{ten="lo-trinh"}), bài kiểm tra đầu vào (khối ```placement), chặng
// piano tự đánh giá (::cong-cu{ten="piano-level"}), ô gợi ý tập ở trang chủ (::cong-cu{ten="goi-y-tap"}), tên tác phẩm trong
// danh sách, link do JavaScript dựng ("sắp có" như link dựng lúc build), trang chặng trong danh sách trang của bản build, và
// bọc plugin ở bản thật (trang chưa khóa không qua plugin). Chạy thẳng hàm và Sätteri, không cần build; trang chặng và ô gợi ý
// trên bản build: tests/trang-chang.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { markdownToHtml } from 'satteri';
import { chiTrangTrongBan, trangChang, trangDocsTrongBan, trangTrongBan } from '../src/ban-build.mjs';
import { chiDaKhoa, duLieuDaKiem } from '../src/du-lieu.mjs';
import { sapCo } from '../src/plugins/sap-co.mjs';
import { opusMarkdown } from '../src/plugins/opus-markdown.mjs';
import {
	canTaiScript,
	congCu,
	docPlacement,
	duLieuCho,
	ganDung,
	goiYTap,
	goiYTheoChang,
	gradeChang,
	hinh,
	hinhLoTrinh,
	lienKet,
	placement,
	tenTrongDanhSach,
} from '../src/plugins/thanh-phan.mjs';
import { lienKet as lienKetJs } from '../src/scripts/lien-ket.js';
import { dungGoiY } from '../src/scripts/goi-y.js';
import { tinhChang } from '../src/scripts/muc-do.js';
import { ketQua } from '../src/scripts/placement.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'src/content/docs');
const giaiMa = (s) => s.replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const json = (html, ten) => JSON.parse(giaiMa(new RegExp(`${ten}="([^"]*)"`).exec(html)[1]));

test('link do JavaScript dựng: cùng HTML với link dựng lúc build (src/plugins/sap-co.mjs), cả khi trang đã có lẫn chưa có', () => {
	const chu = '<em>Gam</em> trưởng';
	const quaPlugin = (trangCo) => markdownToHtml(`<p><a href="/opus/piano/gam/">${chu}</a></p>`, { hastPlugins: [sapCo({ base: '/opus/', trangCo: () => trangCo })] }).html;
	assert.equal(`<p>${lienKet('/opus/piano/gam/', chu, false)}</p>`, quaPlugin([]).trim());
	assert.equal(`<p>${lienKet('/opus/piano/gam/', chu, true)}</p>`, quaPlugin(['piano/gam']).trim());
	for (const co of [true, false]) assert.equal(lienKetJs('/opus/piano/gam/', chu, co), lienKet('/opus/piano/gam/', chu, co), 'script và build dựng giống nhau');
});

test('tên tác phẩm trong danh sách: "Tác giả: tên" như bảng cũ, số danh mục không ghi lại; khuyết danh, gán cho thì chỉ tên', () => {
	const { tacPham, nguoi } = duLieuCho('thử');
	const ten = (slug) => tenTrongDanhSach(tacPham.find((r) => r.slug === slug), nguoi);
	assert.equal(ten('fur-elise'), 'Beethoven: *Für Elise* WoO 59');
	assert.equal(ten('debussy-clair-de-lune'), 'Debussy: *Clair de lune*');
	assert.equal(ten('musette-re'), 'Musette Rê trưởng, BWV Anh. 126');
	assert.match(ten('beethoven-sonatina-sol'), /^Sonatina Sol trưởng, Anh\. 5 số 1 \(gán cho Beethoven\)$/);
});

test('Grade của chặng như trong trang: "≈ Grade 3"; trước Grade 1 và diploma giữ nguyên', () => {
	assert.equal(gradeChang({ tuong_duong: 'Grade 3' }), '≈ Grade 3');
	assert.equal(gradeChang({ tuong_duong: 'trước Grade 1' }), 'trước Grade 1');
	assert.equal(gradeChang({ tuong_duong: 'diploma trở lên' }), 'diploma trở lên');
	// Grade của bài (trường grade của tac-pham.yml) như chip cấp độ của bài học
	assert.equal(ganDung('Grade 8 trở lên'), '≈ Grade 8 trở lên');
	assert.equal(ganDung('Sau Grade 8'), 'Sau Grade 8');
});

test('trang chặng có trong danh sách trang của mọi bản build (link tới trang chặng không thành "sắp có"); menu đọc trang docs riêng', () => {
	const chang = duLieuDaKiem()['cap-do'].map((c) => `piano/lo-trinh/chang-${c.id}`).sort();
	assert.deepEqual(trangChang(), chang);
	const cu = process.env.OPUS_BAN;
	try {
		for (const b of [undefined, 'xem']) {
			if (b === undefined) delete process.env.OPUS_BAN;
			else process.env.OPUS_BAN = b;
			assert.deepEqual(trangTrongBan(), [...trangDocsTrongBan(), ...chang]);
			assert.ok(!trangDocsTrongBan().some((t) => t.includes('/chang-')));
		}
	} finally {
		if (cu === undefined) delete process.env.OPUS_BAN;
		else process.env.OPUS_BAN = cu;
	}
});

test('sơ đồ 7 chặng: mỗi chặng tên, Grade, mốc thời gian, thời lượng từ cap-do.yml, dẫn sang trang chặng; chặng đang xem có aria-current', () => {
	const { capDo } = duLieuCho('thử');
	const html = hinhLoTrinh(capDo, { hienTai: 3 });
	const muc = [...html.matchAll(/<li style="--i:(\d)"><a href="([^"]+)"( aria-current="page")?>[\s\S]*?<b><span class="oz-chang-n">Chặng \d\. <\/span>([^<]+)<\/b><span class="oz-chang-grade">([^<]+)<\/span><span class="oz-chang-tg"><span>([^<]+)<\/span> <span>([^<]+)<\/span>/g)];
	assert.deepEqual(
		muc.map((m) => [Number(m[1]), m[2], !!m[3], m[4], m[5], m[6], m[7]]),
		capDo.map((c) => [c.id, `/opus/piano/lo-trinh/chang-${c.id}/`, c.id === 3, c.ten, gradeChang(c), c.moc_thoi_gian, c.thoi_luong]),
	);
	assert.match(html, /^<figure class="oz-chang-hinh" data-sinh>/, 'data-sinh: so chữ với site cũ bỏ qua phần sinh từ dữ liệu');
	assert.equal(hinh('lo-trinh', 'piano/lo-trinh'), hinhLoTrinh(capDo));
	// trang chặng: bản gọn (màn hẹp: một hàng vòng số), cùng nội dung
	const gon = hinhLoTrinh(capDo, { hienTai: 3, gon: true });
	assert.equal(gon.replace(' oz-chang-hinh--gon', ''), html);
});

test('trang đã khóa: hình và công cụ dựng từ dữ liệu chỉ đọc trường đã khóa; thứ luôn đăng (luonKhoa) thì luôn chặn', () => {
	const khoaTrang = { trang: { 'piano/lo-trinh': 'x' }, ban_ghi: {} };
	assert.throws(() => hinhLoTrinh(duLieuCho('piano/lo-trinh', { khoa: khoaTrang }).capDo), /trang đã khóa piano\/lo-trinh hiện trường chưa khóa du-lieu\/cap-do\/1#ten/);
	const caCapDo = Object.fromEntries(duLieuDaKiem()['cap-do'].map((c) => [`cap-do/${c.id}`, 'x']));
	assert.match(hinhLoTrinh(duLieuCho('piano/lo-trinh', { khoa: { ...khoaTrang, ban_ghi: caCapDo } }).capDo), /Chặng 7/);
	// chưa khóa trang thì không chặn; luôn đăng thì chặn dù không có trang nào khóa
	assert.match(hinhLoTrinh(duLieuCho('piano/lo-trinh', { khoa: { trang: {}, ban_ghi: {} } }).capDo), /Chặng 7/);
	// tác phẩm khóa một phần (chỉ ten) thì đọc chang là lỗi; tác phẩm chưa khóa trường nào thì không có trong danh sách
	const chiTen = Object.fromEntries(duLieuDaKiem()['tac-pham'].map((r) => [`tac-pham/${r.slug}#ten`, 'x']));
	assert.throws(() => goiYTheoChang(duLieuCho('ô gợi ý tập', { luonKhoa: true, khoa: { trang: {}, ban_ghi: { ...caCapDo, ...chiTen } } }), []), /ô gợi ý tập hiện trường chưa khóa du-lieu\/tac-pham\//);
	assert.deepEqual(duLieuCho('ô gợi ý tập', { luonKhoa: true, khoa: { trang: {}, ban_ghi: caCapDo } }).tacPham, []);
	assert.equal(duLieuCho('ô gợi ý tập', { khoa: { trang: {}, ban_ghi: {} } }).tacPham.length, duLieuDaKiem()['tac-pham'].length, 'trang chưa khóa thấy mọi bản ghi');
	// chiDaKhoa vẫn cho đọc id
	assert.equal(chiDaKhoa({ id: 2, ten: 'x' }, 'cap-do', 'thử', () => false).id, 2);
});

test('khối placement: đọc bài, câu, đáp án; viết sai thì báo lỗi rõ', () => {
	const bai = docPlacement('@ 1 | Cao độ và tên nốt | nhac-ly/01-cao-do-ten-not/\n? Nốt Sol là gì?\n+ G\n- F\n@ 2 | Khóa | nhac-ly/02-khuong-nhac-khoa/\n? Hỏi?\n+ Đúng\n');
	assert.deepEqual(bai.map((b) => [b.n, b.ten, b.duong_dan, b.cau.length]), [[1, 'Cao độ và tên nốt', 'nhac-ly/01-cao-do-ten-not/', 1], [2, 'Khóa', 'nhac-ly/02-khuong-nhac-khoa/', 1]]);
	assert.deepEqual(bai[0].cau[0].opts, [{ t: 'G', ok: true }, { t: 'F', ok: false }]);
	assert.throws(() => docPlacement('@ 1 | Tên\n? Câu?\n+ A\n'), /phải dạng "@ số \| tên bài \| đường\/dẫn\/"/);
	assert.throws(() => docPlacement('@ 1 | Tên | a/b/\n? Câu?\n- A\n'), /không có đáp án đúng/);
	assert.throws(() => docPlacement('@ 1 | Tên | a/b/\n'), /bài 1 không có câu hỏi/);
	assert.throws(() => docPlacement('? Câu?\n+ A\n'), /dòng không hiểu/);
	assert.throws(() => docPlacement(''), /rỗng/);
});

test('công cụ placement: chữ dựng thành HTML (thẻ thô thành chữ), link tới bài kèm cờ có trong bản build; bộ tải thành phần nạp script', () => {
	const html = placement('@ 10 | Hợp âm ba | nhac-ly/10-hop-am-ba/\n? Rê – Fa – La là *loại* gì?\n+ Thứ <b>x</b>\n- Trưởng\n@ 1 | Tên nốt | nhac-ly/01-cao-do-ten-not/\n? A?\n+ B\n');
	assert.match(html, /^<div class="oz-placement oz-tool" data-placement="[^"]*"><noscript data-sinh><p>[^<]*JavaScript[^<]*<\/p><\/noscript><\/div>$/, 'tắt JavaScript: lời nhắc bật JavaScript');
	const d = json(html, 'data-placement');
	assert.equal(d.bai[0].cau[0].q, 'Rê – Fa – La là <em>loại</em> gì?');
	assert.equal(d.bai[0].cau[0].opts[0].t, 'Thứ &lt;b&gt;x&lt;/b&gt;');
	assert.deepEqual([d.bai[0].href, d.bai[1].href, d.nang_cao.href], ['/opus/nhac-ly/10-hop-am-ba/', '/opus/nhac-ly/01-cao-do-ten-not/', '/opus/nhac-ly/15-tiet-tau-nang-cao/']);
	assert.ok(d.bai.every((b) => typeof b.co === 'boolean'));
	assert.ok(canTaiScript(html));
	// trang thật: khối của trang, qua plugin như lúc build; thông số lạ thì báo
	const trang = 'bat-dau/kiem-tra-dau-vao';
	const plugin = opusMarkdown({ base: '/opus/', docsDir: DOCS })({ fileURL: pathToFileURL(path.join(DOCS, trang + '.md')) });
	const that = markdownToHtml('```placement\n(đọc từ nguồn của trang)\n```\n', { mdastPlugins: [plugin] }).html;
	assert.equal(json(that, 'data-placement').bai.length, 14);
	assert.throws(() => congCu({ ten: 'placement', x: '1' }, trang), /không nhận thông số/);
});

test('kết quả placement: bài đã nắm khi đúng mọi câu; bài nên bắt đầu là bài đầu tiên chưa nắm; "Tôi chưa biết" tính là chưa đúng', () => {
	const bai = [{ n: 1, cau: [{}, {}] }, { n: 2, cau: [{}, {}] }, { n: 3, cau: [{}] }];
	assert.deepEqual(ketQua(bai, [true, true, true, false, true]).batDau.n, 2);
	assert.equal(ketQua(bai, [true, true, true, true, true]).batDau, null);
	assert.deepEqual(ketQua(bai, [true, false, true, true, false]).theoBai.map((x) => [x.nam, x.dung, x.tong]), [[false, 1, 2], [true, 2, 2], [false, 0, 1]]);
});

test('chặng piano tự đánh giá: hai trong ba việc của một nhóm là xong chặng, đếm liền từ nhóm đầu, tối đa chặng cuối', () => {
	assert.equal(tinhChang([], 7), 1);
	assert.equal(tinhChang([[2, 3], [3, 3], [1, 3]], 7), 3);
	assert.equal(tinhChang([[1, 3], [3, 3]], 7), 1, 'nhóm đầu chưa xong thì không tính nhóm sau');
	assert.equal(tinhChang(Array(6).fill([3, 3]), 7), 7);
	assert.equal(tinhChang(Array(9).fill([3, 3]), 7), 7);
});

test('công cụ piano-level: mỗi chặng tên, Grade, trang chặng, bài nên bắt đầu (bài học có goi_y của chặng; chặng 1: trang khởi đầu)', () => {
	const html = congCu({ ten: 'piano-level' }, 'bat-dau/kiem-tra-dau-vao');
	assert.match(html, /^<div class="oz-muc-do oz-tool" aria-live="polite" data-chang="[^"]*"><noscript data-sinh><p>[^<]*JavaScript[^<]*<\/p><\/noscript><\/div>$/, 'tắt JavaScript: lời nhắc bật JavaScript');
	const { chang, lo_trinh } = json(html, 'data-chang');
	const { capDo, tacPham } = duLieuCho('thử');
	assert.deepEqual(chang.map((c) => c.id), capDo.map((c) => c.id));
	assert.deepEqual(chang[0].goi_y.map((x) => x.href), ['/opus/piano/hai-tuan-dau/', '/opus/piano/10-bai-dau-tien/']);
	for (const c of chang.slice(1))
		assert.deepEqual(
			c.goi_y.map((x) => x.href),
			tacPham.filter((r) => r.loai === 'bai-hoc' && r.chang === c.id && r.goi_y).map((r) => `/opus/piano/tac-pham/${r.slug}/`),
		);
	assert.equal(chang[2].trang.href, '/opus/piano/lo-trinh/chang-3/');
	assert.equal(lo_trinh.href, '/opus/piano/lo-trinh/');
	assert.ok(canTaiScript(html));
});

test('ô gợi ý tập: dữ liệu theo chặng (goi_y, chang), luôn đăng nên chỉ đọc trường đã khóa; phần dựng sẵn mời làm bài kiểm tra', () => {
	const ds = ['bat-dau/kiem-tra-dau-vao', 'nhac-ly/index', 'nhac-ly/10-hop-am-ba', 'piano/lo-trinh/chang-3'];
	const html = goiYTap(duLieuCho('thử', { luonKhoa: true }), ds);
	assert.match(html, /^<div class="oz-goi-y oz-tool" data-goi-y="/);
	assert.ok(canTaiScript(html));
	assert.match(html, /<strong>Đã chơi được một chút\?<\/strong> Làm <a href="\/opus\/bat-dau\/kiem-tra-dau-vao\/">bài kiểm tra đầu vào<\/a>/);
	// rà soát 12/2026, U1: người mới thấy Hai tuần đầu tiên và nút "Tôi mới bắt đầu" (tắt tới khi script chạy)
	assert.match(html, /<strong>Mới bắt đầu\?<\/strong> Theo <span class="oz-sap-co" data-href="\/opus\/piano\/hai-tuan-dau\/"/);
	assert.match(html, /<button type="button" class="oz-btn" data-a="moi" disabled>Tôi mới bắt đầu<\/button>/);
	const d = json(html, 'data-goi-y');
	assert.deepEqual(d.chang, goiYTheoChang(duLieuCho('thử'), ds));
	assert.deepEqual([d.kiem_tra, d.nhac_ly, d.nang_cao], [
		{ href: '/opus/bat-dau/kiem-tra-dau-vao/', co: true },
		{ href: '/opus/nhac-ly/', co: true },
		{ href: '/opus/nhac-ly/15-tiet-tau-nang-cao/', co: false },
	]);
	assert.deepEqual(d.bai_nhac_ly, ['/opus/nhac-ly/10-hop-am-ba/']);
	// luôn đăng: bản ghi chưa khóa thì build hỏng, dù không có trang nào khóa
	const caCapDo = Object.fromEntries(duLieuDaKiem()['cap-do'].map((c) => [`cap-do/${c.id}`, 'x']));
	const chiTen = Object.fromEntries(duLieuDaKiem()['tac-pham'].map((r) => [`tac-pham/${r.slug}#ten`, 'x']));
	assert.throws(() => goiYTap(duLieuCho('ô gợi ý tập ở trang chủ', { luonKhoa: true, khoa: { trang: {}, ban_ghi: { ...caCapDo, ...chiTen } } }), ds), /ô gợi ý tập ở trang chủ hiện trường chưa khóa du-lieu\/tac-pham\//);
	assert.equal(congCu({ ten: 'goi-y-tap' }, 'index'), goiYTap());
	assert.throws(() => congCu({ ten: 'goi-y-tap', chang: '3' }, 'index'), /không nhận thông số/);
});

test('ô gợi ý tập trong trình duyệt: chặng, bài nhạc lý kế, bài đang tập, buổi tập hôm nay, chuỗi ngày (site mới, site cũ); dữ liệu hỏng thì bỏ qua', () => {
	const ds = ['nhac-ly/index', 'nhac-ly/04-nhip', 'piano/lo-trinh/chang-3', 'piano/index', 'luyen-tap/nhat-ky', 'piano/tac-pham/minuet-sol'];
	const d = json(goiYTap(duLieuCho('thử', { luonKhoa: true }), ds), 'data-goi-y');
	const hom = '2026-12-04';
	const goi = (store, days = {}) => dungGoiY(d, { days, store }, hom);
	assert.equal(dungGoiY(d, null, hom), null, 'chưa lưu gì: giữ phần dựng sẵn');
	assert.equal(goi({}), null);
	for (const start of ['x', '4a', ' 4', '0', 0, -1, 4.5, null]) assert.equal(goi({ pianoLevel: { stage: '3' }, placement: { start } }), null, `chặng không phải số, bài ${JSON.stringify(start)} không dùng được`);
	assert.equal(goi({ pianoLevel: { stage: 9 } }), null, 'chặng ngoài 1–7');
	assert.equal(goi({ repertoire: { 'piano/tac-pham/x/': { status: 'removed' } } }), null, 'không có bài đang tập');
	const c3 = goi({ pianoLevel: { stage: 3, date: '2026-10-20' } });
	assert.match(c3, /Chặng của bạn: <a href="\/opus\/piano\/lo-trinh\/chang-3\/">3\. Sơ trung cấp<\/a><\/strong> \(<span class="oz-khong-ngat">≈ Grade 3<\/span>\)/);
	const goiY = d.chang[2].goi_y;
	assert.ok(goiY.length > 0);
	for (const x of goiY) assert.ok(c3.includes(lienKetJs(x.href, x.ten, x.co)), `thiếu bài nên bắt đầu ${x.href}`);
	// buổi tập hôm nay: cùng kế hoạch với trang Piano (ke-hoach.js), bài nhạc lý kế là bài 1; link Nhật ký
	assert.match(c3, /<strong>Buổi tập hôm nay<\/strong> \(khoảng \d+ phút, như ở <a href="\/opus\/piano\/#phan-oc-nhac-va-luyen-tai-hom-nay">trang Piano<\/a>\)/);
	assert.match(c3, /<ol class="oz-plan-list">[\s\S]*Bài học: Cao độ và tên nốt/);
	assert.match(c3, /Xem các ngày đã tập ở <a href="\/opus\/luyen-tap\/nhat-ky\/">Nhật ký luyện tập<\/a>/);
	assert.doesNotMatch(c3, /Chuỗi ngày tập/);
	// bài nhạc lý kế tính từ bài bắt đầu của bài kiểm tra, bỏ bài đã xong (U3); site cũ lưu số bài dạng chuỗi
	for (const placement of [{ start: 4, ten: 'Nhịp <b>', href: '/opus/nhac-ly/04-nhip/' }, { start: '4' }, { start: '04' }, { start: 4, href: 'javascript:alert(1)' }]) {
		const h = goi({ placement });
		assert.match(h, /Chưa có chặng piano của bạn/, JSON.stringify(placement));
		assert.match(h, /<a href="\/opus\/nhac-ly\/04-nhip\/">Bài học: Nhịp và số chỉ nhịp<\/a>/, JSON.stringify(placement));
		assert.doesNotMatch(h, /javascript|<b>/);
	}
	assert.match(goi({ placement: { start: 3 }, lessons: { '/opus/nhac-ly/03-truong-do/': '2026-12-01' } }), /Bài học: Nhịp và số chỉ nhịp/);
	assert.match(goi({ placement: { start: 5 } }), /<span class="oz-sap-co" data-href="\/opus\/nhac-ly\/05-dau-hoa\/"[^>]*>Bài học: Cung, nửa cung và dấu hóa/);
	assert.match(goi({ pianoLevel: { stage: 7 }, placement: { start: 'done' } }), /Bài học: Tiết tấu nâng cao/);
	// người chưa có chặng có nút "Tôi mới bắt đầu" (bật), link Hai tuần đầu tiên
	assert.match(goi({ placement: { start: 4 } }), /<button type="button" class="oz-btn" data-a="moi">Tôi mới bắt đầu<\/button>/);
	assert.doesNotMatch(c3, /data-a="moi"/);
	// U2: bài đang tập (tên thoát) và chuỗi ngày: hai ngày tập liền tới hôm nay
	const rep = { 'piano/tac-pham/minuet-sol/': { name: 'Minuet <Sol>', status: 'learning', n: 2, last: '2026-12-03' }, 'piano/tac-pham/cu/': { name: 'Cũ', status: 'done' } };
	const days = { '2026-12-03': { piano: 1 }, '2026-12-04': { piano: 1 }, '2026-11-30': { piano: 1 } };
	const co = goi({ pianoLevel: { stage: 2 }, repertoire: rep }, days);
	assert.match(co, /<a href="\/opus\/piano\/tac-pham\/minuet-sol\/">Tập bài: Minuet &lt;Sol&gt;<\/a> <span class="oz-stats">· 15 phút · 1 ngày chưa tập<\/span>/);
	assert.doesNotMatch(co, /Tập bài: Cũ/);
	assert.doesNotMatch(co, /Nên bắt đầu với/, 'đã có bài đang tập: không gợi ý bài mới');
	assert.match(co, /<strong>Chuỗi ngày tập: 2 ngày<\/strong> liên tiếp/);
	// chỉ có ngày tập (người dùng site cũ chưa lưu chặng) cũng thấy ô riêng
	assert.match(goi({}, days), /Chuỗi ngày tập: 2 ngày/);
});

test('bản thật: trang chưa khóa không qua plugin của dự án (lỗi cú pháp không làm hỏng bản build đăng lên site); bản xem thì có', () => {
	const ctx = (trang) => ({ fileURL: pathToFileURL(path.join(DOCS, trang + '.md')) });
	const goc = () => ({ name: 'goc' });
	// trang chưa khóa: một đường dẫn không có trong khoa.json (không dùng trang thật: lô sau khóa thì phép thử hỏng)
	const chuaKhoa = 'thu/trang-chua-khoa-khong-co';
	const cu = process.env.OPUS_BAN;
	try {
		delete process.env.OPUS_BAN;
		const bo = chiTrangTrongBan(goc)(ctx(chuaKhoa));
		assert.equal(bo.name, 'opus-bo-qua-trang-chua-khoa');
		assert.deepEqual(bo.code({ lang: 'abc' }), { type: 'html', value: '' }, 'khối ```abc không sang Expressive Code');
		assert.equal(chiTrangTrongBan(goc)(ctx('404')).name, 'goc', 'trang đã khóa vẫn qua plugin');
		assert.equal(chiTrangTrongBan(goc)({}).name, 'goc', 'không biết trang (kiểm thử gọi thẳng): vẫn qua plugin');
		// file ngoài thư mục trang (không phải trang của bộ docs): vẫn qua plugin, không bị coi là trang chưa khóa
		for (const f of [path.join(ROOT, 'src/pages/x.md'), path.join(DOCS, '../pages/x.md'), path.join(ROOT, '..', 'khac', 'x.md')])
			assert.equal(chiTrangTrongBan(goc)({ fileURL: pathToFileURL(f) }).name, 'goc', f);
		process.env.OPUS_BAN = 'xem';
		assert.equal(chiTrangTrongBan(goc)(ctx(chuaKhoa)).name, 'goc');
	} finally {
		if (cu === undefined) delete process.env.OPUS_BAN;
		else process.env.OPUS_BAN = cu;
	}
});

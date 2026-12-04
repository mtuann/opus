// Chọn phần kiểm thử của CI theo file đổi (tools/chon-phan-ci.mjs) và chế độ chỉ trang đã đổi của trang mẫu
// (OPUS_CHI_TRANG_DOI, tools/trang-mau.mjs). Nhánh ci-gon.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { cacPhan, chiTrangDoi as chiTrangDoiCi, fileDoi, laNoiDung, phanLoai, viecDeploy } from '../tools/chon-phan-ci.mjs';
import { KHOI, TOI_DA_TRANG_DOI, TOI_DA_TRANG_NHE, chiTrangDoi, chiaTrangDoi, moTaTrangDoi, trangDaDoi, trangMau, trangMoiKhoa, trangNhe } from '../tools/trang-mau.mjs';

test('phân loại file: nhóm nội dung', () => {
	for (const f of [
		'src/content/docs/nhac-ly/10-hop-am-ba.md',
		'src/content/docs/index.md',
		'src/data/tac-pham.yml',
		'kiem-dinh/khoa.json',
		'kiem-dinh/du-lieu/tac-pham/fur-elise.yml',
		'plans/lam-lai/README.md',
		'public/audio/NGUON.txt',
		'public/audio/fur-elise.mp3',
		'AGENTS.md',
		'README.md',
		'CLAUDE.md',
		'LICENSE',
		'LICENSE-CONTENT',
	])
		assert.ok(laNoiDung(f), f);
});

test('phân loại file: mã', () => {
	for (const f of [
		'src/scripts/abc.js',
		'src/styles/opus.css',
		'src/components/PageTitle.astro',
		'src/components/hinh/circle.html',
		'src/plugins/thanh-phan.mjs',
		'src/du-lieu.mjs',
		'src/content.config.ts',
		'src/pages/piano/lo-trinh/[chang].astro',
		'src/sach/sach.mjs',
		'src/ung-dung/sw.mjs',
		'src/tim-kiem/boc.js',
		'tools/trang-mau.mjs',
		'tools/audio/attach.py',
		'tests/link.test.mjs',
		'package.json',
		'package-lock.json',
		'astro.config.mjs',
		'.github/workflows/test.yml',
		'.nvmrc',
		'requirements.txt',
		'public/og.png',
		'public/vendor/abcjs-basic-min.js',
		'public/manifest.webmanifest',
		// file .md không ở gốc repo, ngoài nhóm nội dung: mã (như README của công cụ)
		'tools/audio/README.md',
		// tên gần giống thư mục nội dung
		'src/content/docs-cu/x.md',
		'src/data.mjs',
		'kiem-dinh.mjs',
	])
		assert.ok(!laNoiDung(f), f);
});

test('phân loại danh sách: chỉ nội dung thì noi-dung; có một file mã, rỗng hay không đọc được thì ma', () => {
	assert.equal(phanLoai(['src/content/docs/a.md', 'kiem-dinh/a.yml', 'src/data/trang.yml', 'plans/x.md']), 'noi-dung');
	assert.equal(phanLoai(['src/content/docs/a.md', 'src/scripts/abc.js']), 'ma');
	assert.equal(phanLoai(['AGENTS.md', '.github/workflows/test.yml']), 'ma');
	assert.equal(phanLoai([]), 'ma');
	assert.equal(phanLoai(null), 'ma');
	assert.equal(phanLoai(['', ' src/data/cap-do.yml ']), 'noi-dung');
});

test('các phần theo loại', () => {
	assert.deepEqual(cacPhan('noi-dung'), ['npm-test', 'chromium', 'lighthouse']);
	assert.deepEqual(cacPhan('ma'), ['npm-test', 'chromium', 'webkit', 'firefox', 'lighthouse']);
	assert.deepEqual(cacPhan('noi-dung', { du: true }), cacPhan('ma'));
	assert.deepEqual(cacPhan('noi-dung', { anhChup: true }), ['npm-test', 'chromium', 'lighthouse', 'anh-chup']);
	assert.deepEqual(cacPhan('ma', { anhChup: true }).at(-1), 'anh-chup');
});

test('chỉ trang đã đổi: nhánh nội dung không có src/data/; có dữ liệu thì Chromium chạy đủ trang mẫu', () => {
	assert.equal(chiTrangDoiCi(['src/content/docs/a.md', 'kiem-dinh/a.yml']), true);
	assert.equal(chiTrangDoiCi(['src/content/docs/a.md', 'src/data/tac-pham.yml']), false);
	assert.equal(chiTrangDoiCi(['src/data/cap-do.yml']), false);
	assert.equal(chiTrangDoiCi(['src/content/docs/a.md'], { du: true }), false);
	assert.equal(chiTrangDoiCi(['src/content/docs/a.md', 'src/scripts/abc.js']), false);
	assert.equal(chiTrangDoiCi([]), false);
	// có dữ liệu thì vẫn bỏ WebKit, Firefox
	assert.deepEqual(cacPhan(phanLoai(['src/data/tac-pham.yml'])), ['npm-test', 'chromium', 'lighthouse']);
});

test('việc của deploy.yml', () => {
	// chỉ trang: một job, Chromium trên trang đã đổi, không Lighthouse, không WebKit, Firefox
	assert.deepEqual(viecDeploy(['src/content/docs/a.md', 'kiem-dinh/a.yml']), { kieu: 'noi-dung', chiTrangDoi: true, lighthouse: false, baTrinhDuyet: false });
	// có dữ liệu: Chromium đủ trang mẫu
	assert.deepEqual(viecDeploy(['src/data/tac-pham.yml']), { kieu: 'noi-dung', chiTrangDoi: false, lighthouse: false, baTrinhDuyet: false });
	// có mã, hay không đọc được file đổi: đủ
	assert.deepEqual(viecDeploy(['src/content/docs/a.md', 'src/scripts/x.js']), { kieu: 'ma', chiTrangDoi: false, lighthouse: true, baTrinhDuyet: true });
	assert.deepEqual(viecDeploy(null), { kieu: 'ma', chiTrangDoi: false, lighthouse: true, baTrinhDuyet: true });
});

test('deploy: mốc là lần deploy đạt gần nhất, không phải commit trước', (t) => {
	// main: m (đã đăng) -> c1 (mã, deploy hỏng) -> c2 (nội dung). So với commit trước (c1) chỉ là nội dung; so với mốc (m)
	// có mã, nên phải chạy đủ.
	const goc = repoTam({ 'src/scripts/x.js': 'x' });
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	const git = (...a) => execFileSync('git', ['-C', goc, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { encoding: 'utf8' }).trim();
	const c1 = git('rev-parse', 'HEAD');
	fs.writeFileSync(path.join(goc, 'src/content/docs/a.md'), 'a2');
	git('commit', '-q', '-am', 'c2');
	assert.equal(viecDeploy(fileDoi(c1, goc)).kieu, 'noi-dung');
	assert.equal(viecDeploy(fileDoi('main', goc)).baTrinhDuyet, true);
	// không có mốc (API lỗi): đủ
	assert.equal(viecDeploy(fileDoi('', goc)).baTrinhDuyet, true);
});

/** Repo git tạm: main có một trang, nhánh đổi `doi` (đường dẫn -> nội dung). */
function repoTam(doi) {
	const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'opus-ci-'));
	const git = (...a) => execFileSync('git', ['-C', goc, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { stdio: 'ignore' });
	const ghi = (f, s) => {
		fs.mkdirSync(path.dirname(path.join(goc, f)), { recursive: true });
		fs.writeFileSync(path.join(goc, f), s);
	};
	git('init', '-q', '-b', 'main');
	ghi('src/content/docs/a.md', 'a');
	git('add', '-A');
	git('commit', '-q', '-m', 'main');
	git('checkout', '-q', '-b', 'moi/x');
	for (const [f, s] of Object.entries(doi)) ghi(f, s);
	git('add', '-A');
	git('commit', '-q', '-m', 'nhánh');
	return goc;
}

test('file đổi so với main (git diff main...HEAD)', (t) => {
	const goc = repoTam({ 'src/content/docs/b.md': 'b', 'kiem-dinh/b.yml': 'x' });
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	assert.deepEqual(fileDoi('main', goc).sort(), ['kiem-dinh/b.yml', 'src/content/docs/b.md']);
	assert.equal(phanLoai(fileDoi('main', goc)), 'noi-dung');
	assert.equal(fileDoi('khong-co-nhanh-nay', goc), null);
	assert.equal(fileDoi('', goc), null);
	assert.equal(fileDoi('0000000000000000000000000000000000000000', goc), null);
	const goc2 = repoTam({ 'src/content/docs/b.md': 'b', 'src/scripts/x.js': 'x' });
	t.after(() => fs.rmSync(goc2, { recursive: true, force: true }));
	assert.equal(phanLoai(fileDoi('main', goc2)), 'ma');
});

test('trang mẫu: OPUS_CHI_TRANG_DOI=1 bỏ phần trang mẫu theo loại khối', (t) => {
	const goc = repoTam({ 'src/content/docs/doi/b.md': 'b' });
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	const dist = path.join(goc, 'dist');
	const ghi = (f, s) => {
		fs.mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
		fs.writeFileSync(path.join(dist, f), s);
	};
	ghi('index.html', '<p>trang chủ</p>');
	ghi('404.html', '<p>404</p>');
	ghi('doi/b/index.html', '<p>b</p>');
	ghi('khoi/abc/index.html', `<div ${KHOI['khuông nhạc']}"></div>`);
	ghi('khoi/quiz/index.html', `<div ${KHOI['câu hỏi']}"></div>`);
	ghi('them/index.html', '<p>thêm</p>');

	assert.equal(chiTrangDoi({}), false);
	assert.equal(chiTrangDoi({ OPUS_CHI_TRANG_DOI: '1' }), true);
	assert.deepEqual(trangMau(dist, goc, {}), ['', '404.html', 'doi/b/', 'khoi/abc/', 'khoi/quiz/']);
	// chỉ trang đã đổi, cộng trang có khuông nhạc (KHOI_CO_DINH) để Lighthouse luôn có ba trang
	assert.deepEqual(trangMau(dist, goc, { OPUS_CHI_TRANG_DOI: '1' }), ['', '404.html', 'doi/b/', 'khoi/abc/']);
	assert.deepEqual(trangMau(dist, goc, { OPUS_CHI_TRANG_DOI: '1', OPUS_TRANG: 'them' }), ['', '404.html', 'doi/b/', 'khoi/abc/', 'them/']);
});

test('trang đã đổi: tính cả trang đổi tên hay chuyển chỗ', (t) => {
	const goc = repoTam({ 'plans/x.md': 'x' });
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	const git = (...a) => execFileSync('git', ['-C', goc, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { stdio: 'ignore' });
	fs.mkdirSync(path.join(goc, 'src/content/docs/moi'), { recursive: true });
	git('mv', 'src/content/docs/a.md', 'src/content/docs/moi/a.md');
	git('commit', '-q', '-m', 'chuyển chỗ');
	// env rỗng: trên CI, deploy.yml đặt OPUS_NEN cho cả bước này (mốc của repo thật, không có trong repo tạm)
	assert.deepEqual(trangDaDoi(goc, {}), ['moi/a/']);
	// OPUS_NEN: so với commit cho sẵn (deploy.yml, trên main): đứng ở main, mốc là main thì không có trang đổi
	const main = execFileSync('git', ['-C', goc, 'rev-parse', 'main'], { encoding: 'utf8' }).trim();
	assert.deepEqual(trangDaDoi(goc, { OPUS_NEN: main }), ['moi/a/']);
	assert.deepEqual(trangDaDoi(goc, { OPUS_NEN: 'HEAD' }), []);
	assert.deepEqual(trangDaDoi(goc, { OPUS_NEN: 'khong-co' }), []);
});

/** Repo tạm có kiem-dinh/khoa.json: main khóa `cu`, nhánh khóa thêm `moi` (tên trang như khoa.json: "x/y", "index"). */
function repoKhoa(cu, moi, doiTrang = {}) {
	const khoa = (ts) => JSON.stringify({ trang: Object.fromEntries(ts.map((t) => [t, 'sha256:x'])), ban_ghi: {} });
	const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'opus-ci-'));
	const git = (...a) => execFileSync('git', ['-C', goc, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { stdio: 'ignore' });
	const ghi = (f, s) => {
		fs.mkdirSync(path.dirname(path.join(goc, f)), { recursive: true });
		fs.writeFileSync(path.join(goc, f), s);
	};
	git('init', '-q', '-b', 'main');
	for (const t of [...cu, ...moi]) ghi(`src/content/docs/${t}.md`, t);
	ghi('kiem-dinh/khoa.json', khoa(cu));
	git('add', '-A');
	git('commit', '-q', '-m', 'main');
	git('checkout', '-q', '-b', 'moi/x');
	ghi('kiem-dinh/khoa.json', khoa([...cu, ...moi]));
	for (const [f, s] of Object.entries(doiTrang)) ghi(f, s);
	git('add', '-A');
	git('commit', '-q', '-m', 'khóa');
	return goc;
}

test('M1: trang mới khóa trong khoa.json tính là trang đã đổi, dù file trang không đổi', (t) => {
	const goc = repoKhoa(['index', 'a'], ['piano/tac-pham/haydn', 'nhac-ly/index'], { 'src/content/docs/b.md': 'b' });
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	assert.deepEqual(trangMoiKhoa(goc, {}), ['nhac-ly/', 'piano/tac-pham/haydn/']);
	// file đổi trước, rồi trang mới khóa; không trùng
	assert.deepEqual(trangDaDoi(goc, {}), ['b/', 'nhac-ly/', 'piano/tac-pham/haydn/']);
	// mốc là commit nhánh (như deploy.yml sau một lần đăng đạt): không còn trang mới
	assert.deepEqual(trangMoiKhoa(goc, { OPUS_NEN: 'HEAD' }), []);
	assert.deepEqual(trangMoiKhoa(goc, { OPUS_NEN: 'khong-co' }), []);
	// mốc chưa có khoa.json: mọi trang đã khóa đều mới
	fs.rmSync(path.join(goc, 'kiem-dinh/khoa.json'));
	execFileSync('git', ['-C', goc, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', 'commit', '-q', '-am', 'bỏ'], { stdio: 'ignore' });
	fs.writeFileSync(path.join(goc, 'kiem-dinh/khoa.json'), JSON.stringify({ trang: { a: 'x', index: 'y' } }));
	assert.deepEqual(trangMoiKhoa(goc, { OPUS_NEN: 'HEAD' }), ['a/', '']);
});

test('M1: trang đã đổi vượt trần chạy bộ nhẹ, quá nữa thì bị bỏ và in ra', (t) => {
	const n = TOI_DA_TRANG_DOI + TOI_DA_TRANG_NHE + 3;
	const ten = Array.from({ length: n }, (_, i) => `p/t${String(i).padStart(3, '0')}`);
	const goc = repoKhoa(['index'], ten);
	t.after(() => fs.rmSync(goc, { recursive: true, force: true }));
	const dist = path.join(goc, 'dist');
	const ghi = (f, s) => {
		fs.mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
		fs.writeFileSync(path.join(dist, f), s);
	};
	ghi('index.html', '<p>trang chủ</p>');
	ghi('404.html', '<p>404</p>');
	ghi('khoi/abc/index.html', `<div ${KHOI['khuông nhạc']}"></div>`);
	// trang đã khóa nhưng bản build không có (không xảy ra ở bản thật): không tính
	for (const t2 of ten.slice(1)) ghi(`${t2}/index.html`, '<p>x</p>');
	const trang = ten.slice(1).map((x) => x + '/');
	const { mau, nhe, bo } = chiaTrangDoi(dist, goc, {});
	assert.deepEqual(mau, trang.slice(0, TOI_DA_TRANG_DOI));
	assert.deepEqual(nhe, trang.slice(TOI_DA_TRANG_DOI, TOI_DA_TRANG_DOI + TOI_DA_TRANG_NHE));
	assert.deepEqual(bo, trang.slice(TOI_DA_TRANG_DOI + TOI_DA_TRANG_NHE));
	assert.equal(bo.length, 2);
	assert.deepEqual(trangMau(dist, goc, { OPUS_CHI_TRANG_DOI: '1' }), ['', '404.html', ...mau, 'khoi/abc/']);
	assert.deepEqual(trangNhe(dist, goc, { OPUS_CHI_TRANG_DOI: '1' }), ['', '404.html', ...mau, 'khoi/abc/', ...nhe]);
	const mt = moTaTrangDoi({ mau, nhe, bo }, true);
	for (const x of bo) assert.match(mt, new RegExp(`^  ${x}$`, 'm'));
	assert.match(mt, /^::warning::2 trang đã đổi không qua phép thử trình duyệt nào: /m);
	assert.doesNotMatch(moTaTrangDoi({ mau, nhe, bo }, false), /::warning::/);
	assert.doesNotMatch(moTaTrangDoi({ mau, nhe: [], bo: [] }, true), /::warning::|Bỏ/);
	// dòng lệnh in như deploy.yml
	const ra = execFileSync(process.execPath, [path.join(import.meta.dirname, '../tools/trang-mau.mjs'), dist], { encoding: 'utf8', env: { ...process.env, GITHUB_ACTIONS: '', OPUS_NEN: '' } });
	assert.ok(ra.startsWith('Trang đã đổi có trong bản build: '));
});

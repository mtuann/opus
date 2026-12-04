// Rà soát 12/2026, G3 (phần 16): trang khóa trước một hướng dẫn nghe hay bài học thì không tự trỏ tới trang ấy khi nó
// lên sau. Kiểm thử này đọc chữ Markdown của các trang lịch sử, hình thức, nhận diện và hai trang mục lục nghe: trang nào
// nêu tên một tác phẩm có trang trên site (theo các cách gọi trong TEN dưới đây) thì phải link tới trang ấy ít nhất một lần
// (trang chính của bản ghi, hay trang khai cùng tac_pham ở frontmatter). Không cần link ở mọi lần nhắc.
// Bỏ qua: frontmatter, khối mã (```abc, ```quiz…), mục "## Nguồn" trở xuống, và chính trang của tác phẩm.
// Thêm tác phẩm có trang mới: thêm các cách gọi vào TEN. Trang chỉ nhắc tên mà cố ý không link: thêm vào BO_QUA, kèm lý do.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { duLieuDaKiem } from '../src/du-lieu.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'src/content/docs');

/** Thư mục và trang được kiểm (đường dẫn trong docs/, không .md). */
const PHAM_VI = [/^lich-su\//, /^hinh-thuc\//, /^nhan-dien\//, /^nghe-nhac\/(index|nghe-gi-tiep)$/];

// Đoạn chữ tối đa giữa tên người và tên tác phẩm (không qua dấu chấm, chấm phẩy, ô bảng).
const G = '[^.;|\\n]{0,40}';

/** slug bản ghi → các cách gọi trên trang. Viết hẹp, để không bắt nhầm tác phẩm khác cùng tên chung. */
export const TEN = {
	// Hướng dẫn nghe
	'bach-air': [/Air on the G/, /\bAir\b[^.;|\n]{0,30}Tổ khúc (dàn nhạc )?số 3/],
	'bach-cello-1': [/Tổ khúc cello số 1/],
	'bach-goldberg': [/Goldberg/],
	'beethoven-5': [new RegExp(`Beethoven${G}Giao hưởng số 5`), /Giao hưởng số 5 (của|\()Beethoven/],
	'beethoven-op132': [/Op\. 132/],
	'beethoven-pathetique': [/Sonata[^.;|\n]{0,30}Pathétique/, /Pathétique\*?,? Op\. 13/],
	'bizet-habanera': [/Habanera/],
	'brahms-4': [new RegExp(`Brahms${G}Giao hưởng số 4`)],
	'brahms-intermezzo': [/Op\. 118/],
	'chopin-etude': [/Op\. 10 số (3|12)\b/],
	'debussy-preludes': [/Préludes,? quyển 1/],
	'dvorak-9-largo': [new RegExp(`Dvořák${G}Giao hưởng số 9`), /Từ Thế giới Mới/i],
	'gershwin-rhapsody': [/Rhapsody in Blue/],
	'grieg-buoi-sang': [/Peer Gynt/],
	'grieg-concerto': [new RegExp(`Grieg${G}Concerto`)],
	'handel-hallelujah': [/Hallelujah/, /Messiah/],
	'haydn-94': [new RegExp(`Haydn${G}(Giao hưởng )?số 94`), /Surprise Symphony/],
	'mendelssohn-violin': [new RegExp(`Mendelssohn${G}Concerto( cho)? violin`)],
	'mozart-40': [/Giao hưởng số 40/],
	'mozart-concerto-21': [/K\. 467/, /Concerto piano số 21/],
	'mozart-eine-kleine': [/Eine kleine Nachtmusik/],
	'mozart-k331': [/K\. 331/, /Alla turca/],
	'mozart-nu-hoang-bong-dem': [/Nữ hoàng bóng đêm/, /Der Hölle Rache/],
	'mozart-requiem': [new RegExp(`Mozart${G}Requiem`), /K\. 626/],
	'mussorgsky-tranh': [/Những bức tranh ở phòng triển lãm/, /Pictures at an Exhibition/],
	'part-spiegel': [/Spiegel im Spiegel/],
	'puccini-nessun-dorma': [/Nessun dorma/],
	'rachmaninoff-2': [new RegExp(`Rachmaninoff${G}Concerto piano số 2`)],
	'ravel-bolero': [/Boléro/],
	'schubert-ca-hoi': [/Con cá hồi/, /Forellenquintett/],
	'schubert-erlkonig': [/Erlkönig/],
	'schumann-kinderszenen': [/Kinderszenen/],
	'shostakovich-5': [new RegExp(`Shostakovich${G}Giao hưởng số 5`)],
	'stravinsky-sacre': [/Sacre du printemps/, /Nghi lễ mùa xuân/],
	'tchaikovsky-1812': [/1812 Overture/, /Overture 1812/],
	'tchaikovsky-ho-thien-nga': [/Hồ thiên nga/],
	'vivaldi-mua-xuan': [/Bốn [Mm]ùa/, /Mùa xuân\*?,? chương 1/],
	'bartok-sonatina': [new RegExp(`Bartók${G}Sonatina`)],
	'backer-grondahl-klage': [/\bKlage\b/],
	'debussy-golliwogg': [/Golliwogg/, /Children's Corner/],
	// Bài học
	'fur-elise': [/Für Elise/],
	'debussy-clair-de-lune': [/Clair de lune/],
	'beethoven-anh-trang': [/Ánh trăng/, /Moonlight/],
	'chopin-nocturne-op9-2': [/Op\. 9 số 2/],
	'satie-gymnopedie': [/Gymnopédie/],
	'liszt-liebestraum': [/Liebestraum/],
	'chopin-ballade-1': [new RegExp(`Chopin${G}Ballade số 1`)],
	'chopin-fantaisie-impromptu': [/Fantaisie-Impromptu/],
	'chopin-prelude-mi-thu': [/Op\. 28 số 4/],
	'chopin-prelude-la-truong': [/Op\. 28 số 7/],
	'bach-prelude-do': [/BWV 846/],
	'bach-prelude-fugue-do-thu': [/BWV 847/],
	'bach-invention-1': [/BWV 772/],
	'bach-prelude-fugue-sol-thu': [/BWV 861/],
	'mozart-k545': [/K\. 545/],
	'debussy-arabesque-1': [/Arabesque số 1/],
	'rachmaninoff-prelude-do-thang-thu': [/Op\. 3 số 2/, new RegExp(`Rachmaninoff${G}Prél?lude (cung )?Đô♯ thứ`)],
	'bartok-romanian-folk-dances': [/Romanian Folk Dances/],
	'schumann-album': [/Album für die Jugend/],
	'scarlatti-k208': [/K\. 208/],
	'haydn-xvi-27': [/XVI:27/],
	'schubert-impromptu-sol-giang': [/D\. 899/],
	'schumann-traumerei': [/Träumerei/],
};

/**
 * Trang nêu tên mà cố ý không link: 'trang|slug' → lý do. Trang hướng dẫn nghe (`nghe-nhac/*`, phần 18 của rà soát)
 * không nằm trong PHAM_VI.
 */
const BO_QUA = {
	'hinh-thuc/index|fur-elise': 'mục lục: nêu bài phân tích ở trang hình thức (rondo), đã link trang ấy',
	'hinh-thuc/index|bach-prelude-fugue-do-thu': 'mục lục: nêu bài phân tích ở trang Fugue, đã link trang ấy',
	'hinh-thuc/index|mozart-k545': 'mục lục: nêu bài phân tích ở trang Hình thức sonata, đã link trang ấy',
	'nhan-dien/nghe-mu|gershwin-rhapsody': 'tên chỉ nằm trong khối nguồn bản thu (tiết lộ đáp án), link ra trang tệp Commons',
	'nhan-dien/nghe-mu|bartok-sonatina': 'như trên',
};

/** Chữ được kiểm của một trang: bỏ frontmatter, khối mã, mục "## Nguồn" trở xuống. */
export function chuKiem(md) {
	let s = md.replace(/^---\n[\s\S]*?\n---\n/, '');
	s = s.replace(/^```[\s\S]*?^```/gm, '');
	const nguon = s.search(/^## Nguồn\b/m);
	return nguon >= 0 ? s.slice(0, nguon) : s;
}

function cacTrang() {
	const ra = [];
	const di = (dir) => {
		for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, f.name);
			if (f.isDirectory()) di(p);
			else if (f.name.endsWith('.md')) ra.push(path.relative(DOCS, p).replace(/\.md$/, ''));
		}
	};
	di(DOCS);
	return ra;
}

/** slug → các trang của tác phẩm (trang chính và trang khai cùng tac_pham). */
function trangCuaTacPham() {
	const { 'tac-pham': tacPham } = duLieuDaKiem();
	const ra = {};
	for (const r of tacPham) ra[r.slug] = new Set([r.loai === 'nghe' ? `nghe-nhac/${r.slug}` : `piano/tac-pham/${r.slug}`]);
	for (const t of cacTrang()) {
		const m = /^tac_pham:\s*([a-z0-9-]+)\s*$/m.exec(fs.readFileSync(path.join(DOCS, `${t}.md`), 'utf8').split(/\n---\n/)[0]);
		if (m && ra[m[1]]) ra[m[1]].add(t);
	}
	return ra;
}

export function thieuLink() {
	const trangTp = trangCuaTacPham();
	const ra = [];
	for (const t of cacTrang().filter((t) => PHAM_VI.some((r) => r.test(t)))) {
		const md = fs.readFileSync(path.join(DOCS, `${t}.md`), 'utf8');
		const chu = chuKiem(md);
		for (const [slug, mau] of Object.entries(TEN)) {
			const trang = trangTp[slug];
			if (!trang || trang.has(t) || BO_QUA[`${t}|${slug}`]) continue;
			const khop = mau.map((r) => r.exec(chu)).find(Boolean);
			if (!khop) continue;
			const coLink = [...trang].some((d) => md.includes(`](/opus/${d}/`));
			if (!coLink) ra.push(`${t}: «${khop[0]}» (${slug}) chưa link tới ${[...trang].map((d) => `/opus/${d}/`).join(' hay ')}`);
		}
	}
	return ra;
}

test('TEN chỉ gồm bản ghi có thật', () => {
	const slug = new Set(duLieuDaKiem()['tac-pham'].map((r) => r.slug));
	assert.deepEqual(Object.keys(TEN).filter((s) => !slug.has(s)), []);
});

test('trang lịch sử, hình thức, nhận diện, mục lục nghe link tới tác phẩm có trang mà chúng nêu tên', () => {
	assert.deepEqual(thieuLink(), []);
});

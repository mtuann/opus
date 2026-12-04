// An toàn dữ liệu người học (M3 của plans/ben-vung/ra-soat-2026-12.md): src/scripts/tien-do.js giữ lại bản dữ liệu hỏng
// (opus-zero:v1:hong) trước khi ghi đè, không ghi khi không giữ được, báo một lần khi ghi hỏng, ghi trường phiên bản `v`,
// xin lưu bền một lần; src/scripts/nhac-sao-luu.js tính số ngày chưa sao lưu. localStorage, document, navigator giả.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NGUONG, TRANG_DU_LIEU, dungNhac, soNgayChuaSaoLuu } from '../src/scripts/nhac-sao-luu.js';
import { docChuoi } from '../src/scripts/tien-do.js';

const ROOT = path.resolve(import.meta.dirname, '..');

/** localStorage giả; `day`: setItem ném lỗi (bộ nhớ đầy) cho các khóa trong danh sách. */
function khoGia(dau = {}, day = []) {
	const m = new Map(Object.entries(dau));
	return {
		m,
		getItem: (k) => (m.has(k) ? m.get(k) : null),
		setItem: (k, v) => {
			if (day.includes(k)) throw new DOMException('đầy', 'QuotaExceededError');
			m.set(k, String(v));
		},
		removeItem: (k) => m.delete(k),
	};
}

/** Nạp tien-do.js mới (trạng thái trong module riêng cho từng phép thử) với localStorage, document, navigator giả. */
let lan = 0;
async function nap(kho) {
	const su = [];
	const them = [];
	const xin = { persisted: 0, persist: 0 };
	globalThis.localStorage = kho;
	globalThis.document = {
		dispatchEvent: (e) => su.push(e.type),
		createElement: (t) => ({ t, con: [], setAttribute() {}, addEventListener() {}, append(...x) { this.con.push(...x); } }),
		body: { append: (x) => them.push(x) },
	};
	globalThis.CustomEvent ??= class {
		constructor(type) {
			this.type = type;
		}
	};
	Object.defineProperty(globalThis, 'navigator', {
		configurable: true,
		value: { storage: { persisted: async () => (xin.persisted++, false), persist: async () => (xin.persist++, true) } },
	});
	const m = await import(`../src/scripts/tien-do.js?lan=${++lan}`);
	return { m, su, them, xin };
}

test('tiến độ: chuỗi đã lưu hỏng thì nhận ra (dữ liệu của site cũ vẫn đọc được)', () => {
	assert.deepEqual(docChuoi(null), { data: { days: {} }, hong: false });
	assert.deepEqual(docChuoi('null'), { data: { days: {} }, hong: false });
	const cu = { days: { '2026-10-01': { notes: 3 } }, store: { lessons: {} } };
	assert.deepEqual(docChuoi(JSON.stringify(cu)), { data: cu, hong: false }, 'không có v: như phiên bản 1');
	for (const chu of ['{"days":{"2026-10-01":', '[]', '{"store":{}}', '{"days":[]}', '42'])
		assert.deepEqual(docChuoi(chu), { data: { days: {} }, hong: true }, chu);
});

test('tiến độ: JSON hỏng được chép sang opus-zero:v1:hong trước lần ghi đầu, bản hỏng đầu tiên được giữ', async () => {
	const kho = khoGia({ 'opus-zero:v1': '{"days":{"2026-10-01":{"notes":3' });
	const { m } = await nap(kho);
	m.ghiNgay('notes', 2);
	assert.equal(kho.getItem(m.KHOA_HONG), '{"days":{"2026-10-01":{"notes":3');
	const moi = JSON.parse(kho.getItem(m.KHOA));
	assert.equal(moi.days[m.homNay()].notes, 2);
	assert.equal(moi.v, m.PHIEN_BAN);
	kho.setItem(m.KHOA, 'hỏng lần hai');
	m.ghiNgay('notes', 1);
	assert.equal(kho.getItem(m.KHOA_HONG), '{"days":{"2026-10-01":{"notes":3', 'không đè bản hỏng đầu tiên');
});

test('tiến độ: không chép được bản hỏng thì không ghi đè, báo một lần', async () => {
	const kho = khoGia({ 'opus-zero:v1': 'hỏng' }, ['opus-zero:v1:hong']);
	const { m, su, them } = await nap(kho);
	m.ghiNgay('notes', 1);
	m.datKho('lessons', {});
	assert.equal(kho.getItem(m.KHOA), 'hỏng', 'bản gốc còn nguyên');
	assert.equal(them.length, 1, 'một dải báo');
	assert.equal(su.filter((x) => x === 'oz:ghi-hong').length, 1);
	assert.match(them[0].con[0].textContent, /tạm ngừng ghi để khỏi đè mất/);
});

test('tiến độ: ghi hỏng (bộ nhớ đầy) thì báo một lần trong mỗi lần mở trang, ghiTienDo trả false', async () => {
	const kho = khoGia({}, ['opus-zero:v1']);
	const { m, them } = await nap(kho);
	m.ghiNgay('notes', 1);
	m.kyNang('notes', true);
	assert.equal(m.ghiTienDo({ days: {} }), false);
	assert.equal(them.length, 1);
	assert.match(them[0].con[0].textContent, /^Không lưu được tiến độ học/);
	assert.equal(them[0].con[1].textContent, 'Đóng');
});

test('tiến độ: trường v ghi khi ghi, giữ số lớn hơn; xin lưu bền một lần, sau lần ghi thành công đầu tiên', async () => {
	const kho = khoGia({ 'opus-zero:v1': JSON.stringify({ v: 9, days: {} }) });
	const { m, xin } = await nap(kho);
	assert.equal(kho.getItem(m.KHOA_LUU_BEN), null);
	m.ghiNgay('notes', 1);
	m.ghiNgay('notes', 1);
	await new Promise((ok) => setImmediate(ok));
	assert.equal(JSON.parse(kho.getItem(m.KHOA)).v, 9, 'bản mới hơn: giữ số');
	assert.equal(kho.getItem(m.KHOA_LUU_BEN), m.homNay());
	assert.deepEqual(xin, { persisted: 1, persist: 1 });
	// lần mở trang sau: không xin lại
	const sau = await nap(kho);
	sau.m.ghiNgay('notes', 1);
	await new Promise((ok) => setImmediate(ok));
	assert.deepEqual(sau.xin, { persisted: 0, persist: 0 });
});

test('nhắc sao lưu: chỉ khi có ngày luyện tập và từ NGUONG ngày trở lên chưa sao lưu', () => {
	const tap = { tasks: { 'doc-not': true } };
	const hom = '2026-12-04';
	assert.equal(NGUONG, 14);
	assert.equal(soNgayChuaSaoLuu({ days: {} }, hom), null, 'chưa có gì');
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-11-01': { tasks: {}, notes: 0 } } }, hom), null, 'ngày không có hoạt động');
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-11-25': tap } }, hom), null, 'mới tập 9 ngày');
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-11-20': tap, '2026-12-01': tap } }, hom), 14, 'chưa sao lưu lần nào: tính từ ngày đầu');
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-10-01': tap }, store: { saoLuu: '2026-11-25' } }, hom), null);
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-10-01': tap }, store: { saoLuu: '2026-11-04' } }, hom), 30);
	assert.equal(soNgayChuaSaoLuu({ days: { '<b>': tap, '2026-12-24': tap } }, hom), null, 'khóa lạ, ngày tương lai bỏ qua');
	assert.equal(soNgayChuaSaoLuu({ days: { '2026-10-01': tap }, store: { saoLuu: '<b>' } }, hom), 64, 'saoLuu sai kiểu: như chưa sao lưu');
	assert.equal(dungNhac(30, true), `<p class="oz-nhac-sao-luu">Đã 30 ngày bạn chưa sao lưu dữ liệu học. Tiến độ chỉ nằm trong trình duyệt này: <a href="${TRANG_DU_LIEU}">tải bản sao lưu</a> để khỏi mất khi đổi máy hay xóa dữ liệu trình duyệt.</p>`);
	assert.match(dungNhac(20, false), /^<p class="oz-nhac-sao-luu">Bạn chưa sao lưu dữ liệu học lần nào\. /);
	// link của dòng nhắc dựng bằng JavaScript, không qua kiểm thử link: trang Dữ liệu phải đã khóa (có ở bản thật)
	const khoa = JSON.parse(fs.readFileSync(path.join(ROOT, 'kiem-dinh/khoa.json'), 'utf8'));
	assert.ok(JSON.stringify(khoa).includes(`"${TRANG_DU_LIEU.replace(/^\/opus\/|\/$/g, '')}"`), 'trang Dữ liệu đã khóa');
	assert.ok(fs.existsSync(path.join(ROOT, 'src/content/docs', `${TRANG_DU_LIEU.replace(/^\/opus\/|\/$/g, '')}.md`)));
});

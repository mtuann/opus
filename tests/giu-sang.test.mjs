// Giữ màn hình sáng dùng chung (src/scripts/giu-sang.js, rà soát 12/2026 C12): nhiều công cụ cùng xin thì một khóa; công cụ
// cuối thôi thì nhả; trang ẩn rồi hiện lại thì xin lại (trình duyệt tự nhả khi ẩn, MDN); không có Wake Lock API thì bỏ qua.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const doc = new EventTarget();
doc.visibilityState = 'visible';
globalThis.document = doc;
const dem = { xin: 0, nha: 0 };
let khoaCuoi = null;
const wl = {
	request: async (loai) => {
		assert.equal(loai, 'screen');
		dem.xin++;
		const l = new EventTarget();
		l.release = async () => {
			dem.nha++;
			l.dispatchEvent(new Event('release'));
		};
		khoaCuoi = l;
		return l;
	},
};
Object.defineProperty(globalThis.navigator, 'wakeLock', { value: wl, configurable: true });
const { giuSang, dangGiuSang } = await import('../src/scripts/giu-sang.js');
const cho = () => new Promise((r) => setTimeout(r, 0));

test('hai công cụ cùng xin: một khóa; còn một công cụ thì giữ; hết thì nhả', async () => {
	giuSang('a', true);
	giuSang('b', true);
	await cho();
	assert.deepEqual(dem, { xin: 1, nha: 0 });
	giuSang('a', false);
	await cho();
	assert.equal(dem.nha, 0);
	assert.ok(dangGiuSang());
	giuSang('b', false);
	await cho();
	assert.deepEqual(dem, { xin: 1, nha: 1 });
	assert.ok(!dangGiuSang());
});

test('trang ẩn (trình duyệt nhả khóa) rồi hiện lại: xin lại; không ai giữ thì không xin', async () => {
	giuSang('a', true);
	await cho();
	assert.equal(dem.xin, 2);
	// trình duyệt tự nhả khi trang ẩn
	doc.visibilityState = 'hidden';
	khoaCuoi.dispatchEvent(new Event('release'));
	doc.dispatchEvent(new Event('visibilitychange'));
	await cho();
	assert.equal(dem.xin, 2, 'trang ẩn thì không xin');
	doc.visibilityState = 'visible';
	doc.dispatchEvent(new Event('visibilitychange'));
	await cho();
	assert.equal(dem.xin, 3);
	giuSang('a', false);
	await cho();
	doc.visibilityState = 'hidden';
	doc.dispatchEvent(new Event('visibilitychange'));
	doc.visibilityState = 'visible';
	doc.dispatchEvent(new Event('visibilitychange'));
	await cho();
	assert.equal(dem.xin, 3);
});

test('thôi giữ trong lúc đang chờ trình duyệt cấp khóa: nhả ngay khi nhận', async () => {
	const truoc = { ...dem };
	giuSang('a', true);
	giuSang('a', false);
	await cho();
	await cho();
	assert.equal(dem.xin, truoc.xin + 1);
	assert.equal(dem.nha, truoc.nha + 1);
});

test('không có Wake Lock API: không lỗi', async () => {
	Object.defineProperty(globalThis.navigator, 'wakeLock', { value: undefined, configurable: true });
	giuSang('a', true);
	giuSang('a', false);
	await cho();
});

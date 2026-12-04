// Giữ màn hình sáng khi tập (rà soát 12/2026, C12), tách từ chế độ giá nhạc của src/scripts/abc.js: Screen Wake Lock API
// (MDN: Baseline 2025, chỉ chạy ở HTTPS; trình duyệt tự nhả khóa khi trang bị ẩn, nên xin lại khi trang hiện lại).
// Nhiều công cụ cùng xin: mỗi công cụ một tên (giá nhạc, chơi theo, thu âm…); còn ít nhất một tên thì giữ khóa, hết thì nhả.
// Trình duyệt không có API, hay từ chối (pin yếu…), thì bỏ qua: màn hình tắt theo cài đặt của máy như trước.
const dangGiu = new Set();
let khoa = null;
let dangXin = false;

function xin() {
	if (khoa || dangXin || !dangGiu.size || document.visibilityState !== 'visible') return;
	if (!navigator.wakeLock?.request) return;
	dangXin = true;
	navigator.wakeLock
		.request('screen')
		.then((l) => {
			dangXin = false;
			// đã thôi giữ trong lúc chờ: nhả ngay
			if (!dangGiu.size) return void l.release().catch(() => {});
			khoa = l;
			l.addEventListener?.('release', () => {
				if (khoa === l) khoa = null;
			});
		})
		.catch(() => {
			dangXin = false;
		});
}

function nha() {
	if (!khoa) return;
	const l = khoa;
	khoa = null;
	l.release().catch(() => {});
}

/** Công cụ `ten` bắt đầu (bat = true) hay thôi (false) cần màn hình sáng. */
export function giuSang(ten, bat) {
	if (bat) dangGiu.add(ten);
	else dangGiu.delete(ten);
	if (dangGiu.size) xin();
	else nha();
}

/** Có công cụ nào đang xin giữ sáng (cho kiểm thử). */
export const dangGiuSang = () => dangGiu.size > 0;

if (typeof document !== 'undefined')
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') xin();
	});

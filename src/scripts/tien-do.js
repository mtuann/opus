// Tiến độ của người học trong trình duyệt (localStorage), cùng khóa và định dạng với site cũ
// (../opus-zero/docs/assets/js/progress.js), để site mới đọc được dữ liệu đã lưu: cùng tên miền mtuann.github.io.
// Đợt 7 chuyển đủ các phần còn lại (nhật ký, kế hoạch, sao lưu). Dữ liệu chỉ nằm trên máy người học.
export const KHOA = 'opus-zero:v1';
/** Chỗ giữ bản dữ liệu hỏng (JSON không đọc được), chép sang trước khi lần ghi sau đè mất (M3 của ra-soat-2026-12). */
export const KHOA_HONG = 'opus-zero:v1:hong';
/** Đã xin trình duyệt lưu bền (navigator.storage.persist) chưa: chỉ xin một lần, ở lần lưu đầu tiên. */
export const KHOA_LUU_BEN = 'opus-zero:luu-ben';
/**
 * Phiên bản định dạng, ghi ở trường `v` mỗi lần ghi. Không có `v`: dữ liệu của site cũ hay của site mới trước 12/2026, cùng
 * định dạng với phiên bản 1, nên đọc như nhau. Bản mới hơn (số lớn hơn, do trang mở sau một lần đăng ghi) thì giữ nguyên số.
 */
export const PHIEN_BAN = 1;

export function homNay() {
	const d = new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const laDoiTuong = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
/** Dữ liệu hỏng mà không chép được sang KHOA_HONG: không ghi gì nữa trong lần mở trang này, để khỏi đè mất bản gốc. */
let chanGhi = false;

/**
 * Chuỗi đã lưu thành dữ liệu (hàm thuần, để kiểm thử): { data, hong }. Rỗng thì dữ liệu mới; JSON hỏng, hay không phải
 * { days: {…} }, thì `hong` (dữ liệu mới, bản gốc cần giữ lại trước khi ghi).
 */
export function docChuoi(chu) {
	if (chu === null || chu === undefined || chu === '' || chu === 'null') return { data: { days: {} }, hong: false };
	try {
		const data = JSON.parse(chu);
		if (laDoiTuong(data) && laDoiTuong(data.days)) return { data, hong: false };
	} catch {
		// JSON hỏng: như dưới
	}
	return { data: { days: {} }, hong: true };
}

function doc() {
	let chu;
	try {
		chu = localStorage.getItem(KHOA);
	} catch {
		// localStorage bị chặn: coi như chưa có gì (ghi cũng sẽ hỏng và được báo)
		return { days: {} };
	}
	const { data, hong } = docChuoi(chu);
	if (hong) {
		// giữ bản hỏng đầu tiên: bản hỏng sau (nếu có) thường là hệ quả của bản đầu
		try {
			if (localStorage.getItem(KHOA_HONG) === null) localStorage.setItem(KHOA_HONG, chu);
		} catch {
			chanGhi = true;
		}
	}
	return data;
}

let daBaoHong = false;
/** Ghi hỏng (bộ nhớ đầy, trình duyệt chặn): báo một lần trong mỗi lần mở trang, bằng một dải ở cuối màn hình. */
function baoGhiHong() {
	if (daBaoHong || typeof document === 'undefined') return;
	daBaoHong = true;
	document.dispatchEvent(new CustomEvent('oz:ghi-hong'));
	const d = document.createElement('div');
	d.className = 'oz-ghi-hong';
	d.setAttribute('role', 'alert');
	d.setAttribute('data-pagefind-ignore', '');
	const p = document.createElement('p');
	p.textContent = chanGhi
		? 'Dữ liệu học đã lưu trên máy này bị hỏng và không giữ lại được bản gốc, nên site tạm ngừng ghi để khỏi đè mất. Hãy giải phóng bộ nhớ trình duyệt rồi tải lại trang.'
		: 'Không lưu được tiến độ học: bộ nhớ trình duyệt đã đầy, hay trình duyệt chặn lưu (chế độ riêng tư). Kết quả lần này có thể mất khi đóng trang.';
	const nut = document.createElement('button');
	nut.type = 'button';
	nut.className = 'oz-btn';
	nut.textContent = 'Đóng';
	nut.addEventListener('click', () => d.remove());
	d.append(p, nut);
	document.body.append(d);
}

/** Xin trình duyệt giữ dữ liệu của site lâu dài (không tự xóa khi thiếu chỗ), một lần, sau lần ghi đầu tiên. */
function xinLuuBen() {
	try {
		if (localStorage.getItem(KHOA_LUU_BEN) || typeof navigator === 'undefined' || !navigator.storage?.persist) return;
		localStorage.setItem(KHOA_LUU_BEN, homNay());
		navigator.storage.persisted().then((da) => da || navigator.storage.persist()).catch(() => {});
	} catch {
		// không có localStorage hay StorageManager: bỏ qua
	}
}

function ghi(data) {
	if (chanGhi) {
		baoGhiHong();
		return false;
	}
	if (!(data.v >= PHIEN_BAN)) data.v = PHIEN_BAN;
	try {
		localStorage.setItem(KHOA, JSON.stringify(data));
	} catch {
		baoGhiHong();
		return false;
	}
	xinLuuBen();
	return true;
}

const bao = () => document.dispatchEvent(new CustomEvent('oz:progress'));

/** Ghi một hoạt động trong ngày, ví dụ ghiNgay("quizzes", 1). */
export function ghiNgay(truong, soLuong = 1) {
	const data = doc();
	const ngay = (data.days[homNay()] ??= { tasks: {}, note: '', notes: 0, intervals: 0, minutes: 0 });
	ngay[truong] = (ngay[truong] || 0) + soLuong;
	ghi(data);
	bao();
}

/** Số đã ghi hôm nay của một hoạt động (days[hôm nay][trường], như getDay của site cũ), ví dụ soHomNay("intervals"). */
export const soHomNay = (truong) => doc().days[homNay()]?.[truong] || 0;

/** Kho dài hạn (không theo ngày): bài đã học, mốc nghe… */
export function layKho(ten, macDinh) {
	const data = doc();
	return data.store && data.store[ten] !== undefined ? data.store[ten] : macDinh;
}

export function datKho(ten, giaTri) {
	const data = doc();
	(data.store ??= {})[ten] = giaTri;
	ghi(data);
	bao();
}

/**
 * Theo dõi một kỹ năng (skill của progress.js cũ, cùng chỗ lưu): số lần, số đúng, độ chính xác trượt (ema), ngày luyện cuối;
 * kèm lịch sử theo ngày (store.skillHist[kỹ năng][ngày] = [số lượt, số đúng]) để vẽ biểu đồ tiến bộ ở trang Luyện tập.
 */
export function kyNang(id, dung) {
	const data = doc();
	const kho = (data.store ??= {});
	const tat = (kho.skills ??= {});
	const s = (tat[id] ??= { n: 0, c: 0, ema: 0.5, last: '' });
	s.n++;
	if (dung) s.c++;
	s.ema = s.n === 1 ? (dung ? 0.7 : 0.3) : s.ema * 0.85 + (dung ? 1 : 0) * 0.15;
	s.last = homNay();
	const lich = ((kho.skillHist ??= {})[id] ??= {});
	const [luot, dungLuot] = lich[s.last] ?? [0, 0];
	lich[s.last] = [luot + 1, dungLuot + (dung ? 1 : 0)];
	ghi(data);
	bao();
}

// ---------- Nhật ký luyện tập (D7-L2): việc trong ngày, ghi chú, mức hoạt động, chuỗi ngày (progress.js cũ) ----------

/** Toàn bộ tiến độ đã lưu ({ days, store }; load cũ). */
export const docTienDo = doc;
/** Ghi lại toàn bộ tiến độ, không báo sự kiện (save cũ: nhật ký tự đánh dấu việc lúc vẽ lại, báo thì vẽ lại mãi). */
export const ghiTienDo = ghi;
/** Ngày `key` trong `data`, tạo mới nếu chưa có (getDay cũ). */
export const ngayCua = (data, key) => (data.days[key] ??= { tasks: {}, note: '', notes: 0, intervals: 0, minutes: 0 });

/** Đánh dấu một việc của hôm nay (setTask cũ). */
export function datViec(viec, xong) {
	const data = doc();
	const ngay = ngayCua(data, homNay());
	(ngay.tasks ??= {})[viec] = !!xong;
	ghi(data);
	bao();
}

/** Ghi chú của hôm nay (setNote cũ; không báo sự kiện, như bản cũ). */
export function datGhiChu(chu) {
	const data = doc();
	ngayCua(data, homNay()).note = chu;
	ghi(data);
}

/** Mức hoạt động của một ngày, 0–3 (level cũ). */
export function mucNgay(d) {
	if (!d) return 0;
	let diem = Object.values(d.tasks || {}).filter(Boolean).length;
	if ((d.notes || 0) >= 10) diem += 1;
	if ((d.intervals || 0) >= 10) diem += 1;
	if ((d.minutes || 0) >= 5) diem += 1;
	if ((d.chords || 0) + (d.keysigs || 0) + (d.rhythms || 0) + (d.melodies || 0) + (d.builds || 0) + (d.scales || 0) + (d.styles || 0) >= 10) diem += 1;
	if ((d.cards || 0) >= 10 || (d.quizzes || 0) >= 1) diem += 1;
	if ((d.piano || 0) >= 1) diem += 2; // đã ngồi vào đàn tập bài
	if ((d.checks || 0) >= 1) diem += 1;
	if ((d.readings || 0) >= 3) diem += 1; // thị tấu hai tay
	if (diem === 0) return 0;
	if (diem <= 1) return 1;
	if (diem <= 3) return 2;
	return 3;
}

/** Ngày iso (YYYY-MM-DD) lùi hay tiến `n` ngày, theo lịch (không lệch vì giờ mùa hè). */
export function congNgay(iso, n) {
	const [y, m, d] = iso.split('-').map(Number);
	const x = new Date(Date.UTC(y, m - 1, d + n));
	return x.toISOString().slice(0, 10);
}

/** Số ngày luyện tập liên tiếp tính tới hôm nay (streak cũ): hôm nay chưa tập thì vẫn tính chuỗi tới hôm qua. */
export function chuoiNgay(days, hom = homNay()) {
	let d = hom;
	let n = 0;
	if (mucNgay(days[d]) === 0) d = congNgay(d, -1);
	while (mucNgay(days[d]) > 0) {
		n++;
		d = congNgay(d, -1);
	}
	return n;
}

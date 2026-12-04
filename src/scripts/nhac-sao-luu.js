// Nhắc sao lưu ở ô gợi ý tập của trang chủ (M3 của plans/ben-vung/ra-soat-2026-12.md): tiến độ, nhật ký, bản thu chỉ nằm
// trong trình duyệt, và Safari xóa dữ liệu của site sau 7 ngày dùng Safari mà không ghé site (ITP, trừ khi đã thêm site
// vào màn hình chính). Người học đã có dữ liệu mà lâu chưa tải bản sao lưu (store.saoLuu, ghi ở trang Dữ liệu:
// src/scripts/sao-luu.js) thì ô có thêm một dòng nhắc, link tới trang Dữ liệu.
// Module riêng, nạp cùng goi-y.js (bộ tải src/scripts/tai.js, cùng bộ chọn .oz-goi-y): goi-y.js dựng lại ô bằng innerHTML,
// nên dòng nhắc chờ goi-y.js dựng xong rồi mới thêm, và tự thêm lại nếu ô bị dựng lại.
import { esc, lienKet } from './lien-ket.js';
import { docTienDo, homNay, mucNgay } from './tien-do.js';

/** Số ngày chưa sao lưu từ đó trở đi thì nhắc. */
export const NGUONG = 14;
/** Trang Dữ liệu (đã khóa nên luôn có trong bản build: tests/luyen-tap.test.mjs kiểm). */
export const TRANG_DU_LIEU = '/opus/luyen-tap/du-lieu/';

const NGAY = /^\d{4}-\d{2}-\d{2}$/;

/** Số ngày từ `a` tới `b` (yyyy-mm-dd), theo lịch. */
const cach = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);

/**
 * Số ngày chưa sao lưu (hàm thuần, để kiểm thử), hay null khi không cần nhắc: chưa có ngày nào có luyện tập, hay đã sao
 * lưu chưa tới NGUONG ngày. Chưa sao lưu lần nào thì tính từ ngày luyện tập đầu tiên.
 */
export function soNgayChuaSaoLuu(data, hom = homNay()) {
	const days = data && typeof data.days === 'object' && data.days ? data.days : {};
	const ngayTap = Object.keys(days)
		.filter((d) => NGAY.test(d) && d <= hom && mucNgay(days[d]) > 0)
		.sort();
	if (!ngayTap.length) return null;
	const s = (data && data.store) || {};
	const moc = typeof s.saoLuu === 'string' && NGAY.test(s.saoLuu) ? s.saoLuu : ngayTap[0];
	const n = cach(moc, hom);
	return n >= NGUONG ? n : null;
}

/** HTML của dòng nhắc. */
export const dungNhac = (n, saoLuuLanNao) =>
	`<p class="oz-nhac-sao-luu">${saoLuuLanNao ? `Đã ${esc(n)} ngày bạn chưa sao lưu dữ liệu học.` : 'Bạn chưa sao lưu dữ liệu học lần nào.'} ` +
	`Tiến độ chỉ nằm trong trình duyệt này: ${lienKet(TRANG_DU_LIEU, 'tải bản sao lưu', true)} để khỏi mất khi đổi máy hay xóa dữ liệu trình duyệt.</p>`;

export async function mount(root) {
	if (root.dataset.nhacSaoLuu) return;
	root.dataset.nhacSaoLuu = '1';
	// để goi-y.js dựng ô trước (mount của nó chỉ chạy một lần, gọi lại không sao)
	try {
		(await import('./goi-y.js')).mount(root);
	} catch (e) {
		console.error(e);
	}
	const them = () => {
		root.querySelector(':scope > .oz-nhac-sao-luu')?.remove();
		const data = docTienDo();
		const n = soNgayChuaSaoLuu(data);
		if (n === null) return;
		root.insertAdjacentHTML('beforeend', dungNhac(n, typeof data.store?.saoLuu === 'string'));
	};
	them();
	new MutationObserver(() => {
		if (!root.querySelector(':scope > .oz-nhac-sao-luu') && soNgayChuaSaoLuu(docTienDo()) !== null) them();
	}).observe(root, { childList: true });
	document.addEventListener('oz:progress', them);
}

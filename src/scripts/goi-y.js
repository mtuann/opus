// Ô gợi ý tập ở trang chủ (::cong-cu{ten="goi-y-tap"}), như khối "Hôm nay" của trang chủ cũ (plan.js, practice.js của
// ../opus-zero/docs/assets/js/): đọc tiến độ đã lưu ở opus-zero:v1 (site mới hay site cũ, cùng khóa): chặng piano
// (store.pianoLevel), kết quả phần nhạc lý (store.placement), bài nhạc lý đã xong (store.lessons), bài đang tập
// (store.repertoire) và các ngày đã tập (days). Chưa lưu gì thì giữ phần dựng sẵn lúc build (người mới: Hai tuần đầu tiên,
// nút "Tôi mới bắt đầu" lưu chặng 1; đã chơi được: bài kiểm tra đầu vào). Có tiến độ thì thấy chặng, bài nên bắt đầu hay bài
// đang tập, buổi tập hôm nay (cùng kế hoạch với trang Piano: tinhKeHoach của ke-hoach.js; bài nhạc lý kế: bai-ke.js), chuỗi
// ngày tập và link Nhật ký (rà soát 12/2026, U1, U2), và mục này lên trước mục các lối vào của trang chủ, như homeOrder()
// cũ. Dữ liệu (chặng, link kèm cờ "có trong bản build") ở data-goi-y: goiYTap trong src/plugins/thanh-phan.mjs.
import { soBaiBatDau } from './bai-ke.js';
import { dungKeHoach, tinhKeHoach, trangThaiTu } from './ke-hoach.js';
import { lienKet } from './lien-ket.js';
import { chuoiNgay, datKho, docTienDo, homNay, mucNgay } from './tien-do.js';

/** Bài đang tập (status learning) của store.repertoire, lâu chưa tập nhất trước. */
const dangTap = (rep) =>
	rep && typeof rep === 'object' ? Object.keys(rep).filter((k) => rep[k] && typeof rep[k] === 'object' && rep[k].status === 'learning') : [];

/**
 * Phần gợi ý theo tiến độ đã lưu (hàm thuần, để kiểm thử): HTML, hay null khi chưa lưu gì dùng được. `tien`: tiến độ
 * ({ days, store }, như docTienDo()); `today`: ngày hôm nay (YYYY-MM-DD). Dữ liệu lưu trong trình duyệt có thể cũ hay
 * hỏng: chặng ngoài 1–7, bài nhạc lý không phải số, bài đang tập không phải đường dẫn trong site thì bỏ qua.
 */
export function dungGoiY(data, tien, today) {
	const { chang, kiem_tra, hai_tuan, nhat_ky, ke_hoach } = data;
	const store = (tien && typeof tien.store === 'object' && tien.store) || {};
	const days = (tien && typeof tien.days === 'object' && tien.days) || {};
	const mucDo = store.pianoLevel;
	const c = Number.isInteger(mucDo?.stage) ? chang.find((x) => x.id === mucDo.stage) : undefined;
	const coXepLop = soBaiBatDau(store.placement) !== undefined;
	const coBai = Object.keys(store.lessons && typeof store.lessons === 'object' ? store.lessons : {}).some((k) => /nhac-ly\/[^/]+\/?$/.test(k));
	const tap = dangTap(store.repertoire);
	const chuoi = chuoiNgay(days, today);
	const coNgay = Object.values(days).some((d) => mucNgay(d) > 0);
	if (!c && !coXepLop && !coBai && !tap.length && !coNgay) return null;

	const kho = (k, md) => (store[k] !== undefined ? store[k] : md);
	const st = trangThaiTu(kho, today);
	// chặng hỏng (ngoài 1–7) thì kế hoạch tính như chưa có chặng
	if (!c) st.piano.stage = 0;
	const kq = tinhKeHoach(st);
	return (
		(c
			? `<p><strong>Chặng của bạn: ${lienKet(c.trang.href, `${c.id}. ${c.ten}`, c.trang.co)}</strong> (<span class="oz-khong-ngat">${c.grade}</span>).</p>` +
				(!tap.length && c.goi_y.length
					? `<p>Nên bắt đầu với:</p><ul class="oz-goi-y-bai">${c.goi_y.map((x) => `<li>${lienKet(x.href, x.ten, x.co)}</li>`).join('')}</ul>`
					: '')
			: `<p><strong>Chưa có chặng piano của bạn:</strong> đánh dấu những việc bạn làm được ở ${lienKet(kiem_tra.href, 'bài kiểm tra đầu vào', kiem_tra.co)}, ` +
				`hay theo ${lienKet(hai_tuan.href, 'Hai tuần đầu tiên', hai_tuan.co)} nếu bạn mới bắt đầu.</p>` +
				NUT_MOI) +
		`<p class="oz-goi-y-hom-nay"><strong>Buổi tập hôm nay</strong> (khoảng ${kq.total} phút, như ở ${lienKet(ke_hoach.href, 'trang Piano', ke_hoach.co)}):</p>` +
		dungKeHoach(kq, data).replace(/^<p class="oz-stats">[\s\S]*?<\/p>/, '') +
		`<p class="oz-goi-y-chuoi">` +
		(chuoi > 0 ? `<strong>Chuỗi ngày tập: ${chuoi} ngày</strong> liên tiếp. ` : '') +
		`Xem các ngày đã tập ở ${lienKet(nhat_ky.href, 'Nhật ký luyện tập', nhat_ky.co)}.</p>` +
		`<p class="oz-stats">Đã tiến bộ? Làm lại ${lienKet(kiem_tra.href, 'bài kiểm tra đầu vào', kiem_tra.co)} để cập nhật gợi ý.</p>`
	);
}

/** Nút "Tôi mới bắt đầu": lưu chặng 1 (store.pianoLevel, như trang kiểm tra đầu vào), để ô gợi ý theo chặng ấy. */
export const NUT_MOI = '<p class="oz-row oz-goi-y-moi"><button type="button" class="oz-btn" data-a="moi">Tôi mới bắt đầu</button></p>';

/** Tiêu đề mục (h2, hay khung bọc tiêu đề của Starlight) đứng ngay trước phần tử `el`. */
const tieuDeTruoc = (el) => {
	const t = el.previousElementSibling;
	return t && (t.matches('h2') || t.matches('.sl-heading-wrapper.level-h2')) ? t : null;
};

/**
 * Trang chủ: đưa mục này (tiêu đề và ô) lên trước mục các lối vào ("Bạn đang ở đâu?"), như homeOrder() cũ; `len` false
 * thì trả về chỗ cũ (dữ liệu đã bị xóa). Chỗ cũ đánh dấu bằng một nút chú thích.
 */
function duaLen(root, len) {
	const tieuDe = tieuDeTruoc(root) ?? root._ozTieuDe;
	if (!tieuDe) return;
	root._ozTieuDe = tieuDe;
	if (!len) {
		if (root._ozCho?.parentNode) root._ozCho.before(tieuDe, root);
		return;
	}
	const loiVao = document.querySelector('.oz-loi-vao');
	const tieuDeLoiVao = loiVao && tieuDeTruoc(loiVao);
	if (!tieuDeLoiVao || !(root.compareDocumentPosition(tieuDeLoiVao) & Node.DOCUMENT_POSITION_PRECEDING)) return;
	if (!root._ozCho) {
		root._ozCho = document.createComment('oz-goi-y');
		root.after(root._ozCho);
	}
	tieuDeLoiVao.before(tieuDe, root);
}

export function mount(root) {
	if (root.dataset.ready) return;
	root.dataset.ready = '1';
	const data = JSON.parse(root.dataset.goiY);
	root.querySelectorAll('button[data-a="moi"]').forEach((b) => (b.disabled = false));
	// phần dựng sẵn (người chưa lưu gì), để trả lại khi dữ liệu bị xóa rồi quay lại trang
	const dungSan = root.innerHTML;
	const ve = () => {
		const html = dungGoiY(data, docTienDo(), homNay());
		if (html) {
			root.innerHTML = html;
			root.classList.add('oz-goi-y--rieng');
		} else if (root.classList.contains('oz-goi-y--rieng')) {
			root.innerHTML = dungSan;
			root.classList.remove('oz-goi-y--rieng');
		}
		duaLen(root, !!html);
		return !!html;
	};
	root.addEventListener('click', (e) => {
		const b = e.target.closest('button[data-a="moi"]');
		if (!b || b.disabled) return;
		datKho('pianoLevel', { stage: 1, date: homNay(), updated: new Date().toISOString() });
		ve();
		// nút vừa bấm đã mất: đưa con trỏ bàn phím về ô
		root.setAttribute('tabindex', '-1');
		root.focus({ preventScroll: true });
	});
	// quay lại trang bằng nút Back (bfcache) sau khi tập ở trang khác: đọc lại
	addEventListener('pageshow', (e) => e.persisted && ve());
	ve();
}

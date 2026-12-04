// Bàn phím piano (::cong-cu{ten="piano" range="C3-C5" notes="C3 C4 C5"}), chuyển từ mountSimple của
// ../opus-zero/docs/assets/js/piano.js. Hình bàn phím đã dựng sẵn lúc build (veBanPhim trong src/scripts/ve.js), nên hiện
// ngay, không xô bố cục; ở đây thêm phần bấm được: bấm phím thì phát tiếng (src/scripts/am-thanh.js) và đọc tên nốt; bàn
// phím máy tính: Tab vào bàn phím đàn, mũi tên chọn phím, Enter hay Space để bấm; nút nghe các nốt được tô.
// Trên màn hình cảm ứng, phím phát tiếng khi chạm (click), không phải khi vừa đặt ngón: vuốt để cuộn trang hay cuộn ngang
// bàn phím không làm phím kêu. Chuột và bút thì phát ngay khi nhấn.
// Mẫu âm tải theo vùng (am-thanh.js): khi người học bắt đầu dùng bàn phím (rê chuột vào lần đầu, phím nhận tiêu điểm, đặt
// ngón, bấm) thì tải trước mẫu của các phím trong khoảng ±VUNG_TAI nửa cung quanh phím ấy; bấm sang vùng khác thì vùng tải
// mở rộng theo. Nhờ vậy chỉ lần bấm đầu (và lần sau đó, nếu mạng chậm) còn là âm tổng hợp.
// Không có âm thanh (trình duyệt không tạo được AudioContext) thì phím vẫn nháy và vẫn đọc tên nốt.
import { chuanBi, choiNot, layNgCanh, taiTruoc } from './am-thanh.js';
import { nghe } from './midi.js';
import { tenPhim } from './nhac-ly.js';

/** Nửa bề rộng vùng tải trước quanh phím người học đang dùng, tính bằng nửa cung (một quãng tám mỗi bên: tối đa 9 mẫu). */
export const VUNG_TAI = 12;
/** Các nốt trong `cac` (số MIDI các phím của bàn phím) cách nốt m không quá VUNG_TAI nửa cung. */
export const vungQuanh = (m, cac) => cac.filter((x) => Math.abs(x - m) <= VUNG_TAI);

/**
 * Thêm phần bấm được cho một hình bàn phím (svg.oz-phim do veBanPhim dựng). `thongBao`: chỗ đọc tên nốt vừa bấm (vùng
 * aria-live); `khiBam(m)`: gọi sau mỗi lần bấm. Phím bấm trên đàn MIDI đã kết nối (src/scripts/midi.js) cũng sáng lên và
 * được đọc tên, như piano.js cũ; `midi: false` thì không (công cụ tự nhận nốt từ đàn). Trả về { nhay(m): nháy phím m như
 * vừa bấm }. Dùng lại được cho công cụ khác cần bàn phím (bàn phím ở trang Luyện tập, nghe chép…).
 */
export function ganBanPhim(svg, { thongBao, khiBam, midi = true } = {}) {
	const phim = [...svg.querySelectorAll('[data-m]')].sort((a, b) => a.dataset.m - b.dataset.m);
	const cacNot = phim.map((k) => Number(k.dataset.m));
	/** Tải trước mẫu âm của vùng quanh phím k (mẫu gần k trước). */
	const taiQuanh = (k) => taiTruoc(vungQuanh(Number(k.dataset.m), cacNot), Number(k.dataset.m));
	svg.setAttribute('role', 'group');
	svg.setAttribute('aria-label', `${svg.getAttribute('aria-label')}. Dùng phím mũi tên để chọn phím, Enter để nghe.`);
	const dau = phim.find((k) => k.classList.contains('to')) ?? phim[0];
	for (const k of phim) {
		k.setAttribute('role', 'button');
		k.setAttribute('tabindex', k === dau ? '0' : '-1');
		// số ngón, nhãn của phím (data-mo-ta, veBanPhim): đọc kèm tên phím
		k.setAttribute('aria-label', k.dataset.ten + (k.classList.contains('to') ? ', được tô' : '') + (k.dataset.moTa ? `, ${k.dataset.moTa}` : ''));
	}
	const nhay = (m) => {
		const k = phim.find((x) => Number(x.dataset.m) === m);
		if (!k) return;
		k.classList.add('bam');
		setTimeout(() => k.classList.remove('bam'), 260);
	};
	const bam = (k) => {
		const m = Number(k.dataset.m);
		// mở rộng vùng tải trước theo phím vừa bấm (mẫu của chính nốt này trước); nốt này, nếu mẫu chưa có, phát âm tổng hợp
		taiQuanh(k);
		choiNot(m, undefined, 1.2);
		nhay(m);
		if (thongBao) thongBao.textContent = k.dataset.ten;
		khiBam?.(m);
	};
	if (midi)
		nghe((su) => {
			if (su.loai !== 'on' || !svg.isConnected) return;
			nhay(su.m);
			if (thongBao) thongBao.textContent = `${tenPhim(su.m)} (đàn MIDI)`;
		});
	const phimCua = (e) => e.target.closest?.('[data-m]');
	// rê chuột (hay bút) vào bàn phím lần đầu: tải trước quanh phím dưới con trỏ, để lần bấm đầu đã có tiếng piano
	let daRe = false;
	svg.addEventListener('pointerover', (e) => {
		const k = phimCua(e);
		if (daRe || !k || e.pointerType === 'touch') return;
		daRe = true;
		taiQuanh(k);
	});
	// phím nhận tiêu điểm (Tab, mũi tên): tải trước quanh phím ấy
	svg.addEventListener('focusin', (e) => {
		const k = phimCua(e);
		if (k) taiQuanh(k);
	});
	// chuột, bút: phát ngay khi nhấn; click ngay sau đó (cùng phím) bỏ qua. Chạm: chỉ tải trước (có thể là bắt đầu vuốt)
	let vuaNhan = null;
	svg.addEventListener('pointerdown', (e) => {
		const k = phimCua(e);
		if (!k || e.button > 0) return;
		if (e.pointerType === 'touch') return void taiQuanh(k);
		vuaNhan = k;
		bam(k);
	});
	svg.addEventListener('click', (e) => {
		const k = phimCua(e);
		const daBam = vuaNhan === k;
		vuaNhan = null;
		if (k && !daBam) bam(k);
	});
	svg.addEventListener('keydown', (e) => {
		const k = phimCua(e);
		// phím bổ trợ (Alt hay Cmd + mũi tên: lùi, tiến trang; Ctrl…) là việc của trình duyệt
		if (!k || e.altKey || e.ctrlKey || e.metaKey) return;
		const i = phim.indexOf(k);
		const j = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, Home: 0, End: phim.length - 1 }[e.key];
		if (j !== undefined) {
			e.preventDefault();
			const moi = phim[Math.max(0, Math.min(phim.length - 1, j))];
			k.setAttribute('tabindex', '-1');
			moi.setAttribute('tabindex', '0');
			moi.focus();
		} else if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			// giữ phím thì trình duyệt lặp keydown: chỉ lần nhấn đầu phát tiếng
			if (!e.repeat) bam(k);
		}
	});
	return { nhay };
}

/**
 * Cuộn khung bàn phím (khi bàn phím rộng hơn khung) cho các phím `phimCan` (danh sách số MIDI; mặc định: các phím được tô)
 * nằm trong tầm nhìn: vừa thì ở giữa, không vừa thì từ phím đầu. Dùng cho mọi công cụ có bàn phím trong khung cuộn
 * (.oz-phim-cuon): bàn phím, tra gam và hợp âm, xây gam, chép giai điệu.
 */
export function cuonToiPhimTo(khung, svg, phimCan) {
	if (!khung || khung.scrollWidth <= khung.clientWidth + 1) return;
	const can = phimCan && new Set(phimCan.map(Number));
	const to = [...svg.querySelectorAll(can ? '[data-m]' : '.to')].filter((k) => !can || can.has(Number(k.dataset.m))).map((k) => k.getBoundingClientRect());
	if (!to.length) return;
	const goc = khung.getBoundingClientRect().left - khung.scrollLeft;
	const trai = Math.min(...to.map((r) => r.left)) - goc;
	const phai = Math.max(...to.map((r) => r.right)) - goc;
	khung.scrollLeft = phai - trai <= khung.clientWidth ? (trai + phai - khung.clientWidth) / 2 : trai - 8;
}

/** Dòng nhắc thêm vào chỗ đọc tên nốt khi bàn phím rộng hơn khung (điện thoại). */
export const NHAC_KEO = 'Kéo ngang để xem thêm phím.';
/** Bàn phím rộng hơn khung: thêm NHAC_KEO vào cuối `nhac` (một lần; chữ mất khi người học bấm phím đầu tiên). */
export function nhacKeoNgang(khung, nhac) {
	if (khung && nhac && khung.scrollWidth > khung.clientWidth + 1 && !nhac.textContent.includes(NHAC_KEO)) nhac.textContent += ` ${NHAC_KEO}`;
}

export function mount(goc) {
	if (goc.dataset.san) return;
	const svg = goc.querySelector('svg.oz-phim');
	if (!svg) return;
	const { nhay } = ganBanPhim(svg, { thongBao: goc.querySelector('.oz-phim-ten') });
	const khung = goc.querySelector('.oz-phim-cuon');
	const nhac = goc.querySelector('.oz-phim-ten');
	if (khung) {
		// các phím đã nhận tiêu điểm (ganBanPhim): khung thôi là một điểm dừng của Tab; khung đang giữ tiêu điểm thì chuyển
		// sang phím nhận Tab (phím được tô đầu tiên, không có thì phím đầu)
		const dangGiu = document.activeElement === khung;
		for (const a of ['tabindex', 'role', 'aria-label']) khung.removeAttribute(a);
		if (dangGiu) svg.querySelector('[tabindex="0"]')?.focus();
		cuonToiPhimTo(khung, svg);
		// bàn phím rộng hơn khung (điện thoại): nhắc kéo ngang, tới khi người học bấm phím đầu tiên
		nhacKeoNgang(khung, nhac);
	}
	const nut = goc.querySelector('[data-k="nghe"]');
	// Trong lúc chờ mẫu âm (tới 2 giây), nút không bị khóa (khóa thì tiêu điểm rơi về body): aria-busy, và bấm thêm thì bỏ qua
	let dangChay = false;
	nut?.addEventListener('click', async () => {
		if (dangChay) return;
		dangChay = true;
		nut.setAttribute('aria-busy', 'true');
		const c = layNgCanh();
		const nots = [...svg.querySelectorAll('.to')].map((k) => Number(k.dataset.m)).sort((a, b) => a - b);
		const hopAm = goc.dataset.choi === 'hop-am';
		try {
			if (c) await chuanBi(nots); // tiếng piano ngay lần đầu, nếu mẫu âm tải kịp (tối đa 2 giây)
		} finally {
			nut.removeAttribute('aria-busy');
			dangChay = false;
		}
		const t = c?.currentTime ?? 0;
		nots.forEach((m, i) => {
			const luc = hopAm ? 0 : i * 0.35;
			if (c) choiNot(m, t + luc, hopAm ? 1.8 : 0.6, hopAm ? 0.14 : 0.22);
			setTimeout(() => nhay(m), luc * 1000);
		});
	});
	goc.dataset.san = '1';
}

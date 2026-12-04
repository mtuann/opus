// Vẽ khối ```abc thành khuông nhạc kèm trình phát luyện tập (abcjs), chuyển từ ../opus-zero/docs/assets/js/abc.js:
// tốc độ (%), lặp lại, nghe từng tay, tiếng gõ nhịp; khuông tự xuống dòng trên màn hình hẹp; chế độ "giá nhạc" phóng
// to khuông và giữ màn hình sáng khi tập. Tiêu đề và chỗ giữ chiều cao đã dựng lúc build (src/plugins/thanh-phan.mjs).
// abcjs 6.7.1 (MIT) nằm trong public/vendor/, tải khi khuông đầu tiên tới gần màn hình.
import { giuSang } from './giu-sang.js';

const BASE = import.meta.env.BASE_URL;
const HEP = 620; // khung hẹp hơn mức này (px) thì để abcjs tự ngắt dòng cho nốt đủ to
let tai = null;

/** Tải abcjs (một lần) và CSS của trình phát. Đoán phong cách (src/scripts/nhan-dien.js) dùng lại. */
let coCss = false;
const themCss = () => {
	if (coCss) return;
	coCss = true;
	const css = document.createElement('link');
	css.rel = 'stylesheet';
	css.href = `${BASE}vendor/abcjs-audio.css`;
	document.head.append(css);
};
export function taiAbcjs() {
	themCss();
	if (window.ABCJS) return Promise.resolve(window.ABCJS);
	tai ??= new Promise((ok, hong) => {
		const s = document.createElement('script');
		s.src = `${BASE}vendor/abcjs-basic-min.js`;
		s.onload = () => ok(window.ABCJS);
		s.onerror = () => {
			tai = null;
			hong(new Error('không tải được abcjs'));
		};
		document.head.append(s);
	});
	return tai;
}
/**
 * Mã abcjs đã tải về lúc rảnh, chưa chạy. Tải sẵn chỉ lấy mã về (fetch), không chạy: chạy abcjs là một tác vụ dài (khoảng
 * 400 ms trên điện thoại chậm), làm trang vừa tải xong bị đứng một lúc (TBT của Lighthouse). Trước khi in (inTruoc) thì
 * chạy mã này bằng thẻ <script> nội tuyến (chạy đồng bộ), để in ngay sau khi mở trang vẫn đủ khuông nhạc.
 */
let nguon = null;
export function taiSan() {
	if (window.ABCJS || tai || nguon) return;
	fetch(`${BASE}vendor/abcjs-basic-min.js`)
		.then((r) => (r.ok ? r.text() : null))
		.then((t) => (nguon = t))
		.catch(() => {});
}
/** Chạy ngay mã abcjs đã tải sẵn (đồng bộ), khi abcjs chưa có và chưa đang tải bằng thẻ script. */
function chayNgay() {
	if (window.ABCJS || tai || !nguon) return;
	const s = document.createElement('script');
	s.textContent = nguon;
	nguon = null;
	document.head.append(s);
}

/** Con trỏ: tô sáng nốt đang phát. */
export function conTro() {
	let sang = [];
	const tat = () => {
		sang.forEach((e) => e.classList.remove('oz-playing'));
		sang = [];
	};
	return {
		onStart: tat,
		onFinished: tat,
		onEvent(ev) {
			tat();
			(ev.elements || []).forEach((nhom) =>
				(nhom || []).forEach((e) => {
					if (e?.classList) {
						e.classList.add('oz-playing');
						sang.push(e);
					}
				}),
			);
		},
	};
}

/** Số phách mỗi ô cho tiếng gõ nhịp (6/8 -> 2 phách, 3/8 -> 1). */
function phach(visual) {
	let m = null;
	try {
		m = visual.getMeterFraction();
	} catch {
		// không có số chỉ nhịp
	}
	const tu = m?.num || 4;
	const mau = m?.den || 4;
	if (mau === 8 && tu % 3 === 0) return Math.max(1, tu / 3);
	return Math.max(1, Math.min(12, tu));
}
function trong(n) {
	const go = [];
	const not = [];
	const luc = [];
	for (let i = 0; i < n; i++) {
		go.push('d');
		not.push(i ? 77 : 76);
		luc.push(i ? 60 : 95);
	}
	return `${go.join('')} ${not.join(' ')} ${luc.join(' ')}`;
}
/** Các bè thuộc từng khuông: [[0], [1]] với hai khuông một bè; khuông có bè chồng (&) có nhiều số. */
function beTheoKhuong(visual) {
	const dong = (visual.lines || []).find((l) => l.staff);
	if (!dong) return [];
	let i = 0;
	return dong.staff.map((st) => Array.from({ length: (st.voices || []).length || 1 }, () => i++));
}

const rong = (el) => el.clientWidth || el.parentNode?.clientWidth || 0;
const mauChu = (el) => getComputedStyle(el).color || '#000';

function ve(el) {
	const st = el._oz;
	const w = rong(el);
	const o = { responsive: 'resize', foregroundColor: mauChu(el), paddingleft: 0, paddingright: 0, add_classes: true };
	if (st.giaNhac && w) {
		o.staffwidth = Math.max(320, Math.round(w / 1.3));
		o.wrap = { minSpacing: 1.6, maxSpacing: 2.4, preferredMeasuresPerLine: 4 };
	} else if (w && w < HEP) {
		o.staffwidth = Math.max(260, Math.round(w * 1.15));
		o.wrap = { minSpacing: 1.8, maxSpacing: 2.7, preferredMeasuresPerLine: 4 };
	}
	st.hep = !st.giaNhac && !!o.wrap;
	st.w = w;
	el.textContent = '';
	st.visual = window.ABCJS.renderAbc(el, st.src, o)[0];
	st.be = beTheoKhuong(st.visual);
	el.dataset.rendered = '1';
}
function thamSo(st) {
	const p = {};
	if (st.be.length === 2 && st.tay !== 'both') p.voicesOff = st.tay === 'rh' ? st.be[1] : st.be[0];
	if (st.goNhip) {
		p.drum = trong(phach(st.visual));
		p.drumBars = 1;
		p.drumIntro = 1;
	}
	return p;
}
function nap(el, nguoiDung) {
	const st = el._oz;
	st.ctrl?.setTune(st.visual, !!nguoiDung, thamSo(st)).catch(() => {
		st.audio.textContent = 'Không tải được âm thanh. Kiểm tra kết nối mạng rồi tải lại trang.';
	});
}
function veLai(el) {
	const st = el._oz;
	try {
		st.ctrl?.pause();
	} catch {
		// chưa phát
	}
	ve(el);
	nap(el, false);
}

// ---------- Chế độ giá nhạc ----------
// Khung giá nhạc phủ cả màn hình (position: fixed) nên phần còn lại của trang bị che: đặt inert cho mọi nhánh không chứa
// khung (anh em của khung và của từng tổ tiên tới body), để Tab và máy đọc màn hình không đi vào nội dung bị che (rà soát
// 12/2026, C13). Chỉ bỏ inert ở chỗ chính mình đặt. Thoát thì trả tiêu điểm về nút "Giá nhạc".
let biInert = [];
function chanNgoai(khung, bat) {
	for (const x of biInert) x.inert = false;
	biInert = [];
	if (!bat) return;
	for (let n = khung; n && n !== document.body && n.parentElement; n = n.parentElement)
		for (const a of n.parentElement.children)
			if (a !== n && !a.inert && !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(a.tagName)) {
				a.inert = true;
				biInert.push(a);
			}
}
function giaNhac(el, bat) {
	const st = el._oz;
	if (bat)
		document.querySelectorAll('.oz-abc.oz-stand .abc-notation').forEach((x) => {
			if (x !== el && x._oz) giaNhac(x, false);
		});
	st.giaNhac = bat;
	st.khung.classList.toggle('oz-stand', bat);
	document.documentElement.classList.toggle('oz-stand-open', !!document.querySelector('.oz-abc.oz-stand'));
	chanNgoai(st.khung, bat);
	if (bat) {
		st.khung.setAttribute('role', 'dialog');
		st.khung.setAttribute('aria-modal', 'true');
		st.khung.setAttribute('aria-label', 'Giá nhạc');
	} else for (const a of ['role', 'aria-modal', 'aria-label']) st.khung.removeAttribute(a);
	const b = st.khung.querySelector('[data-k="stand"]');
	if (b) {
		b.setAttribute('aria-pressed', String(bat));
		b.textContent = bat ? 'Thoát giá nhạc' : 'Giá nhạc';
	}
	veLai(el);
	giuSang('gia-nhac', bat);
	if (bat) st.khung.scrollTop = 0;
	b?.focus();
}
document.addEventListener('keydown', (e) => {
	if (e.key !== 'Escape') return;
	const el = document.querySelector('.oz-abc.oz-stand .abc-notation');
	if (el?._oz) giaNhac(el, false);
});

function congCu(el) {
	const st = el._oz;
	const thanh = document.createElement('div');
	thanh.className = 'oz-abc-tools';
	let h = '';
	// nghe từng tay: chỉ khuông piano hai tay; đoạn nhạc của dàn dây, marimba… (ví dụ phong cách) có data-khong-tay
	if (st.ctrl && st.be.length === 2 && !st.khung.closest('[data-khong-tay]')) {
		h +=
			'<span class="oz-hands" role="group" aria-label="Nghe tay nào">' +
			[
				['both', 'Hai tay'],
				['rh', 'Tay phải'],
				['lh', 'Tay trái'],
			]
				.map(([k, t]) => `<button type="button" data-hand="${k}" aria-pressed="${k === 'both'}">${t}</button>`)
				.join('') +
			'</span>';
	}
	if (st.ctrl) h += '<label class="oz-check"><input type="checkbox" data-k="click"> Gõ nhịp</label>';
	h +=
		'<button type="button" data-k="stand" aria-pressed="false" title="Phóng to khuông và giữ màn hình sáng khi tập (Esc để thoát)">Giá nhạc</button>';
	thanh.innerHTML = h;
	st.khung.append(thanh);
	thanh.addEventListener('click', (e) => {
		const b = e.target.closest('button');
		if (!b) return;
		if (b.dataset.hand) {
			st.tay = b.dataset.hand;
			thanh.querySelectorAll('[data-hand]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
			nap(el, true);
		} else if (b.dataset.k === 'stand') giaNhac(el, !st.giaNhac);
	});
	const c = thanh.querySelector('[data-k="click"]');
	c?.addEventListener('change', () => {
		st.goNhip = c.checked;
		nap(el, true);
	});
}

/**
 * iPhone: Web Audio (trình phát của abcjs) mặc định theo công tắc im lặng; "playback" phát như trình nghe nhạc (Audio
 * Session API, Safari 17+), như am-thanh.js. Chỉ đổi khi còn mặc định ("auto"): micro.js đang mở micro thì giữ
 * "play-and-record".
 */
export function ngoaiImLang() {
	try {
		const s = navigator.audioSession;
		if (s && s.type === 'auto') s.type = 'playback';
	} catch {
		// trình duyệt không cho đặt: để mặc định
	}
}

function dung(el) {
	if (el._oz) return;
	el._oz = { src: el.dataset.abc, tay: 'both', goNhip: false, giaNhac: false, khung: el.closest('.oz-abc') };
	const st = el._oz;
	ve(el);
	if (window.ABCJS.synth?.supportsAudio()) {
		ngoaiImLang();
		st.audio = document.createElement('div');
		st.audio.className = 'abc-audio';
		st.khung.append(st.audio);
		st.ctrl = new window.ABCJS.synth.SynthController();
		st.ctrl.load(st.audio, conTro(), {
			displayPlay: true,
			displayRestart: true,
			displayProgress: true,
			displayLoop: true,
			displayWarp: true,
		});
		nap(el, false);
	}
	congCu(el);
}

/**
 * Nhường lượt cho trình duyệt trước khi vẽ một khuông: abcjs tải xong thì mọi khuông đang chờ được gọi cùng lúc; vẽ liền
 * trong một tác vụ thì trang có khuông (như bat-dau/tom-tat) đứng hàng trăm ms trên máy chậm (TBT của Lighthouse ở CI).
 * Mỗi khuông một tác vụ riêng, trình duyệt xử lý được thao tác của người đọc ở giữa. In thì inTruoc vẽ đồng bộ, không nhường.
 */
const nhuong = () =>
	new Promise((r) => (globalThis.scheduler?.yield ? globalThis.scheduler.yield().then(r) : setTimeout(r, 0)));

export function mount(el) {
	return taiAbcjs()
		.then(nhuong)
		.then(() => dung(el));
}

/** Trước khi in: vẽ đồng bộ mọi khuông chưa vẽ (abcjs đã tải, hay mã đã tải sẵn: chạy ngay). */
export function inTruoc() {
	chayNgay();
	if (!window.ABCJS) return;
	document.querySelectorAll('.abc-notation').forEach((el) => {
		if (!el._oz) dung(el);
	});
}

// Vẽ lại khi đổi sáng/tối (màu nốt) và khi khung đổi qua lại mức hẹp (xoay màn hình, đổi cỡ cửa sổ)
new MutationObserver(() =>
	setTimeout(() => document.querySelectorAll('.abc-notation').forEach((el) => el._oz && veLai(el)), 50),
).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
let hen = null;
addEventListener('resize', () => {
	clearTimeout(hen);
	hen = setTimeout(() => {
		document.querySelectorAll('.abc-notation').forEach((el) => {
			const st = el._oz;
			const w = rong(el);
			if (st && Math.abs(w - (st.w || 0)) > 40 && (st.giaNhac || w < HEP !== st.hep)) veLai(el);
		});
	}, 250);
});

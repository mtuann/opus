// Bài kiểm tra đầu vào, phần nhạc lý (khối ```placement), chuyển từ ../opus-zero/docs/assets/js/placement.js: hỏi lần lượt
// từng câu, thứ tự lựa chọn trộn mỗi lần, thêm "Tôi chưa biết"; cuối bài có bảng kết quả theo bài và bài nên bắt đầu.
// Kết quả lưu như site cũ (store.placement: ngày, bài bắt đầu hay "done"), thêm tên và địa chỉ bài để trang chủ gợi ý, và
// kết quả từng bài (ket_qua: [{ n, dung, tong }], rà soát 12/2026, U4; chỉ thêm trường, site cũ bỏ qua): mở lại trang thì
// thấy "Kết quả lần trước" và nút "Làm lại" thay vì câu 1.
// Dữ liệu (chữ đã dựng thành HTML lúc build, link kèm cờ "có trong bản build") ở data-placement: src/plugins/thanh-phan.mjs.
import { lienKet } from './lien-ket.js';
import { datKho, homNay, layKho } from './tien-do.js';

function tron(a) {
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

/** Chữ thuần của một đoạn HTML (tên bài, để lưu). */
const chuThuan = (html) => {
	const d = document.createElement('div');
	d.innerHTML = html;
	return d.textContent.trim();
};

/** Kết quả theo bài: mỗi bài đã nắm khi đúng mọi câu; bài nên bắt đầu là bài đầu tiên chưa nắm (hàm thuần, để kiểm thử). */
export function ketQua(bai, traLoi) {
	let i = 0;
	const theoBai = bai.map((b) => {
		const r = traLoi.slice(i, (i += b.cau.length));
		return { b, nam: r.length === b.cau.length && r.every(Boolean), dung: r.filter(Boolean).length, tong: b.cau.length };
	});
	return { theoBai, batDau: theoBai.find((x) => !x.nam)?.b ?? null };
}

/**
 * Kết quả đã lưu (store.placement) đọc lại theo các bài của khối (hàm thuần, để kiểm thử): { theoBai, batDau, ngay } như
 * ketQua, hay null khi không có ket_qua hay ket_qua không khớp các bài (khối đã đổi, dữ liệu hỏng).
 */
export function ketQuaDaLuu(bai, luu) {
	const kq = luu && typeof luu === 'object' && Array.isArray(luu.ket_qua) ? luu.ket_qua : null;
	if (!kq || kq.length !== bai.length) return null;
	const theoBai = [];
	for (const b of bai) {
		const r = kq.find((x) => x && x.n === b.n);
		if (!r || r.tong !== b.cau.length || !Number.isInteger(r.dung) || r.dung < 0 || r.dung > r.tong) return null;
		theoBai.push({ b, nam: r.dung === r.tong, dung: r.dung, tong: r.tong });
	}
	return { theoBai, batDau: theoBai.find((x) => !x.nam)?.b ?? null, ngay: typeof luu.date === 'string' ? luu.date : '' };
}

/** Ngày YYYY-MM-DD thành dd/mm/yyyy; dạng khác thì bỏ. */
const ngayVi = (iso) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso.split('-').reverse().join('/') : '');

export function mount(root) {
	if (root.dataset.ready) return;
	root.dataset.ready = '1';
	const { bai, nang_cao } = JSON.parse(root.dataset.placement);
	const cau = bai.flatMap((b) => b.cau.map((c) => ({ b, c })));
	const traLoi = [];
	root.innerHTML =
		'<p class="oz-stats oz-pl-dau" aria-live="polite"></p><progress class="oz-pl-tien" max="' + cau.length + '" value="0"></progress><div class="oz-pl-than"></div>';
	const dau = root.querySelector('.oz-pl-dau');
	const tien = root.querySelector('.oz-pl-tien');
	const than = root.querySelector('.oz-pl-than');
	let daBam = false; // chỉ đưa focus vào câu mới sau khi người học đã bấm (không cướp focus lúc mở trang)

	function hien() {
		const i = traLoi.length;
		if (i >= cau.length) return xong();
		const { b, c } = cau[i];
		dau.textContent = `Câu ${i + 1}/${cau.length} (kiến thức bài ${b.n})`;
		tien.value = i;
		tien.setAttribute('aria-label', `Đã làm ${i}/${cau.length} câu`);
		than.innerHTML = `<p class="oz-pl-cau" tabindex="-1"><strong>${c.q}</strong></p><div class="oz-row"></div>`;
		const hang = than.querySelector('.oz-row');
		for (const o of [...tron(c.opts.slice()), { t: 'Tôi chưa biết', ok: false }]) {
			const nut = document.createElement('button');
			nut.type = 'button';
			nut.className = 'oz-btn';
			nut.innerHTML = o.t;
			nut.addEventListener('click', () => {
				traLoi.push(o.ok);
				daBam = true;
				hien();
			});
			hang.append(nut);
		}
		if (daBam) than.querySelector('.oz-pl-cau').focus({ preventScroll: true });
	}

	function xong() {
		const { theoBai, batDau } = ketQua(bai, traLoi);
		ve(theoBai, batDau, 'Kết quả');
		than.querySelector('.oz-feedback').focus({ preventScroll: true });
		datKho(
			'placement',
			Object.assign(batDau ? { date: homNay(), start: batDau.n, ten: chuThuan(batDau.ten), href: batDau.href } : { date: homNay(), start: 'done' }, {
				ket_qua: theoBai.map(({ b, dung, tong }) => ({ n: b.n, dung, tong })),
			}),
		);
	}

	function ve(theoBai, batDau, tieuDe) {
		dau.textContent = tieuDe;
		tien.value = cau.length;
		tien.setAttribute('aria-label', 'Đã làm hết');
		const goiY = batDau
			? `Gợi ý: bắt đầu từ ${lienKet(batDau.href, `<strong>bài ${batDau.n}: ${batDau.ten}</strong>`, batDau.co)}.` +
				(batDau.n > 1 ? ' Các bài trước đó bạn có thể đọc lướt và làm quiz cuối bài để đánh dấu đã học.' : ' Đây là điểm khởi đầu tốt cho người mới.')
			: `Bạn đã nắm chắc phần nền tảng. Hãy làm các bài ôn tập rồi chuyển sang ${lienKet(nang_cao.href, 'phần nâng cao', nang_cao.co)}.`;
		than.innerHTML =
			`<p class="oz-feedback ok" tabindex="-1">${goiY}</p>` +
			'<table><thead><tr><th scope="col">Bài</th><th scope="col">Kết quả</th></tr></thead><tbody>' +
			theoBai
				.map(({ b, nam, dung, tong }) => `<tr><td>${lienKet(b.href, `${b.n}. ${b.ten}`, b.co)}</td><td>${nam ? '<span class="oz-pl-nam">Đã nắm</span>' : `Cần học (${dung}/${tong})`}</td></tr>`)
				.join('') +
			'</tbody></table>';
		const lai = document.createElement('button');
		lai.type = 'button';
		lai.className = 'oz-btn';
		lai.textContent = 'Làm lại';
		lai.addEventListener('click', () => {
			traLoi.length = 0;
			daBam = true;
			hien();
		});
		than.append(lai);
	}

	// mở lại trang: kết quả lần trước (nếu đã lưu từng bài), không bắt làm lại từ câu 1
	const cu = ketQuaDaLuu(bai, layKho('placement', null));
	if (cu) {
		const ngay = ngayVi(cu.ngay);
		ve(cu.theoBai, cu.batDau, `Kết quả lần trước${ngay ? ' (' + ngay + ')' : ''}`);
	} else hien();
}

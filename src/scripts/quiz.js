// Câu hỏi kiểm tra nhanh (khối ```quiz), chuyển từ ../opus-zero/docs/assets/js/quiz.js. Câu hỏi và lựa chọn đã dựng
// sẵn bằng HTML lúc build (src/plugins/thanh-phan.mjs); ở đây biến chúng thành nút bấm, trộn thứ tự lựa chọn, báo đúng
// sai, và ghi bài là "đã học" khi làm hết (cùng chỗ lưu với site cũ: store.lessons, theo đường dẫn trang). Ở bài nhạc lý
// (data-bai-ke), dòng kết dẫn tới bài nhạc lý kế tiếp, chung với trang chủ, kế hoạch tập và mục lục (bai-ke.js).
import { BAI_NHAC_LY, baiDaXong, baiKe, soCuaBai } from './bai-ke.js';
import { esc, lienKet } from './lien-ket.js';
import { ghiNgay, homNay, layKho, datKho } from './tien-do.js';

/**
 * Câu dẫn tới bài nhạc lý kế (hàm thuần, để kiểm thử): `ke` là { goc, co } của data-bai-ke, `lessons` store.lessons,
 * `xepLop` store.placement, `hienTai` id của bài đang xem. Đã xong mọi bài thì câu chúc mừng; không phải bài nhạc lý (không
 * có `ke`) thì chuỗi rỗng. Bài kế đứng trước bài đang xem (theo thứ tự gợi ý) thì ghi "Bài còn dở", để không đọc như
 * nhảy lùi.
 */
export function cauBaiKe(ke, lessons, xepLop, hienTai) {
	if (!ke || typeof ke.goc !== 'string') return '';
	const b = baiKe(baiDaXong(lessons), xepLop);
	if (!b) return ' Bạn đã làm xong câu hỏi của mọi bài nhạc lý.';
	const [id, ten] = b;
	const viTri = (k) => BAI_NHAC_LY.findIndex(([x]) => x === k);
	const conDo = hienTai && viTri(hienTai) > viTri(id);
	return ` ${conDo ? 'Bài còn dở' : 'Bài tiếp theo'}: ${lienKet(ke.goc + id + '/', `bài ${soCuaBai(id)}: ${esc(ten)}`, Array.isArray(ke.co) && ke.co.includes(id))}.`;
}

/** Khóa bài theo đường dẫn, luôn có / ở cuối (như site cũ). */
const khoaBai = (p) => (p.replace(/index\.html$/, '').endsWith('/') ? p.replace(/index\.html$/, '') : p + '/');

function tron(a) {
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

export function mount(root) {
	if (root.dataset.ready) return;
	root.dataset.ready = '1';
	const qs = JSON.parse(root.dataset.quiz);
	const khoa = khoaBai(location.pathname);
	root.textContent = '';
	const dau = document.createElement('p');
	dau.className = 'oz-quiz-head';
	root.append(dau);
	// Site cũ ở /opus-zero/ lưu bài đã học theo đường dẫn cũ: vẫn nhận ra (cùng tên miền nên dữ liệu còn đó)
	const khoaCu = khoa.replace(/^\/opus\//, '/opus-zero/');
	const capNhatDau = () => {
		const bai = layKho('lessons', {});
		const xong = bai[khoa] ?? bai[khoaCu];
		dau.innerHTML = `<strong>Kiểm tra nhanh</strong> <span class="oz-stats">${qs.length} câu${xong ? ', đã hoàn thành ngày ' + esc(xong) : ''}</span>`;
	};
	let daXong = 0;
	let dungNgay = 0;
	const ketQua = document.createElement('p');
	ketQua.className = 'oz-quiz-result';
	ketQua.setAttribute('aria-live', 'polite');

	qs.forEach((item, qi) => {
		const hop = document.createElement('fieldset');
		hop.className = 'oz-quiz-q';
		hop.innerHTML = `<legend><strong>${qi + 1}.</strong> ${item.q}</legend>`;
		const hang = document.createElement('div');
		hang.className = 'oz-row';
		const phanHoi = document.createElement('p');
		phanHoi.className = 'oz-feedback';
		phanHoi.setAttribute('aria-live', 'polite');
		let lanDau = true;
		let xong = false;
		tron(item.opts.slice()).forEach((o) => {
			const nut = document.createElement('button');
			nut.type = 'button';
			nut.className = 'oz-btn';
			nut.innerHTML = o.t;
			nut.addEventListener('click', () => {
				if (xong) return;
				if (o.ok) {
					xong = true;
					daXong++;
					if (lanDau) dungNgay++;
					nut.classList.add('is-correct');
					phanHoi.innerHTML = 'Đúng. ' + item.why;
					phanHoi.className = 'oz-feedback ok';
					hang.querySelectorAll('button').forEach((x) => (x.disabled = x !== nut));
					if (daXong === qs.length) hoanThanh();
				} else {
					lanDau = false;
					nut.classList.add('is-wrong');
					nut.disabled = true;
					phanHoi.textContent = 'Chưa đúng, thử lại.';
					phanHoi.className = 'oz-feedback bad';
				}
			});
			hang.append(nut);
		});
		hop.append(hang, phanHoi);
		root.append(hop);
	});
	root.append(ketQua);

	function hoanThanh() {
		const bai = layKho('lessons', {});
		if (!bai[khoa]) {
			bai[khoa] = homNay();
			datKho('lessons', bai);
		}
		ketQua.innerHTML =
			`Hoàn thành! Đúng ngay lần đầu ${dungNgay}/${qs.length} câu.` +
			(dungNgay === qs.length ? ' Bạn đã sẵn sàng cho bài tiếp theo.' : ' Nên đọc lại các phần còn sai trước khi sang bài mới.') +
			cauBaiKe(root.dataset.baiKe ? JSON.parse(root.dataset.baiKe) : null, bai, layKho('placement', null), /nhac-ly\/([^/]+)\/$/.exec(khoa)?.[1]);
		ghiNgay('quizzes', 1);
		capNhatDau();
	}
	capNhatDau();
}

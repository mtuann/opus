// Plugin hast cho Sätteri (D2-nền; U5 của rà soát 12/2026): bảng nhiều cột đọc được ở màn hình hẹp. Cách chia cột tự động
// của trình duyệt thu mọi cột cho vừa khung 360 px, nên cột nhiều chữ chỉ còn khoảng 60–90 px, chữ xuống dòng từng từ và
// bảng cao vọt (bảng 4 cột của Für Elise: 2947 px; site cũ 1677 px). Plugin làm ba việc, CSS ở src/styles/thanh-phan.css:
// - Cột nhiều chữ: ô tiêu đề có độ rộng tối thiểu (--oz-cot) theo ô dài chữ nhất của cột, từ 8 đến 11rem (bảng không vừa
//   khung 360 px mà không thành thẻ: 8rem); bảng rộng hơn khung thì cuộn ngang trong khung (Starlight), có bóng ở mép còn
//   cuộn được, trang không tràn.
// - Cột ngắn (mọi ô từ NGAN chữ trở xuống, như "Ô nhịp", "C–E–G"): ô có lớp oz-o-ngan, không xuống dòng.
// - Bảng chữ không vừa khung 360 px (laBangThe): dưới 30rem xếp thành thẻ dọc, mỗi hàng một thẻ, tên cột thành nhãn của
//   từng ô (data-nhan). Bảng có lớp oz-bang-the và vai trò ARIA của bảng (display: block làm vài trình duyệt bỏ ngữ nghĩa
//   bảng). Bảng ô ngắn (bậc, lưới phách, hai hàng tên nốt) vẫn là bảng, cuộn ngang khi cần.
// Màn hình rộng thì đủ chỗ: độ rộng tối thiểu không đổi gì, bảng thẻ vẫn là bảng.

const REM_MOI_CHU = 0.1125;
/** Độ rộng tối thiểu của cột nhiều chữ (rem): đủ cho khoảng 14–22 chữ một dòng ở cỡ chữ của bảng. */
const TU = 8;
const TOI_DA = 11;
/** Cột mà mọi ô có chừng này chữ trở xuống thì không xuống dòng (đủ cho "Ô nhịp 17–22", "Đô–Mi–Sol"). */
const NGAN = 12;
/** Cột có ô dài từ chừng này chữ trở lên là cột chữ (dùng cho laBangThe). */
const DAI = 10;
/** Bề rộng chữ của bảng trong khung 360 px (rem) và bề rộng trung bình một chữ không xuống dòng (rem, đo ở Be Vietnam Pro). */
const KHUNG = 20.5;
const CHU_NGAN = 0.55;

const laPhanTu = (n, ...ten) => n?.type === 'element' && ten.includes(n.tagName);
const chuCua = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(chuCua).join(''));
const chuGon = (n) => chuCua(n).replace(/\s+/g, ' ').trim();
/** Các hàng của bảng (trong thead, tbody, tfoot hay nằm thẳng trong table). */
const hang = (bang) => (bang.children ?? []).flatMap((c) => (laPhanTu(c, 'tr') ? [c] : laPhanTu(c, 'thead', 'tbody', 'tfoot') ? c.children.filter((r) => laPhanTu(r, 'tr')) : []));
const o = (tr) => tr.children.filter((c) => laPhanTu(c, 'th', 'td'));

/** Độ rộng tối thiểu (rem) của cột chữ có ô dài nhất `d` chữ. */
const rongCot = (d) => Math.min(TOI_DA, Math.max(TU, Math.round(d * REM_MOI_CHU * 10) / 10));
/** Ước lượng bề rộng (rem) của bảng ở khung hẹp: cột ngắn không xuống dòng (khoảng CHU_NGAN rem mỗi chữ), cột chữ theo
 * rongCot, giữa hai cột 1rem (CSS dưới 30rem). */
export const uocRong = (dai) => dai.reduce((t, d) => t + (d <= NGAN ? d * CHU_NGAN : rongCot(d)), 0) + (dai.length - 1);

/**
 * Bảng xếp thành thẻ ở màn hình hẹp: hàng đầu là tiêu đề (toàn th), không ô gộp, các hàng cùng số ô; và
 * - cột đầu là "Chỗ khó" (bảng "Chỗ khó | Vì sao khó | Cách tập" của bài học tác phẩm);
 * - hay từ 3 cột, ít nhất hai cột chữ (có ô từ DAI chữ), và bảng không vừa khung 360 px (uocRong quá KHUNG). Bảng ô ngắn
 *   (bậc, lưới phách, hai hàng tên nốt) vẫn là bảng, cuộn ngang khi cần.
 * `dai`: số chữ của ô dài nhất mỗi cột.
 */
export function laBangThe(ds, dai) {
	if (ds.length < 2) return false;
	const dau = o(ds[0]);
	if (!dau.length || !dau.every((c) => c.tagName === 'th')) return false;
	if (ds.some((tr) => o(tr).length !== dau.length || o(tr).some((c) => ['colspan', 'rowspan', 'colSpan', 'rowSpan'].some((k) => Number(c.properties?.[k] ?? 1) > 1)))) return false;
	if (dau.length < 3) return false;
	if (/^chỗ khó$/i.test(chuGon(dau[0]))) return true;
	return dai.filter((d) => d >= DAI).length >= 2 && uocRong(dai) > KHUNG;
}

/** Thêm lớp vào thuộc tính của phần tử (Sätteri ghi `class` là chuỗi; hast thường ghi `className` là mảng). */
const themLop = (p, lop) => {
	const { className, class: c, ...conLai } = p ?? {};
	const cu = [...(Array.isArray(className) ? className : className ? [className] : []), ...(c ? String(c).split(/\s+/) : [])];
	return { ...conLai, class: [...cu.filter(Boolean), lop].join(' ') };
};

export function bangHep() {
	return () => ({
		name: 'opus-bang-hep',
		element: {
			filter: ['table'],
			visit(node) {
				const ds = hang(node);
				if (!ds.length) return;
				const dai = [];
				for (const tr of ds) o(tr).forEach((c, i) => (dai[i] = Math.max(dai[i] ?? 0, chuGon(c).length)));
				const dau = ds[0];
				const the = laBangThe(ds, dai);
				const nhan = o(dau).map(chuGon);
				// bảng không thành thẻ mà không vừa khung hẹp: cột chữ chỉ giữ độ rộng tối thiểu nhỏ nhất, cho bảng đỡ phải cuộn
				const hep = !the && uocRong(dai) > KHUNG;
				let doi = the;
				const suaO = (tr, c, i) => {
					const goc = c.properties ?? {};
					let p = goc;
					if (dai[i] <= NGAN) p = themLop(p, 'oz-o-ngan');
					if (tr === dau && dai[i] > NGAN) {
						p = { ...p, style: [p.style, `--oz-cot: ${hep ? TU : rongCot(dai[i])}rem`].filter(Boolean).join('; ') };
					}
					if (the) {
						p = { ...p, role: tr === dau ? 'columnheader' : c.tagName === 'th' ? 'rowheader' : 'cell' };
						if (tr !== dau && nhan[i]) p['data-nhan'] = nhan[i];
					}
					if (p === goc) return c;
					doi = true;
					return { ...c, properties: p };
				};
				const suaHang = (tr) => {
					let i = 0;
					const children = tr.children.map((c) => (laPhanTu(c, 'th', 'td') ? suaO(tr, c, i++) : c));
					return { ...tr, children, properties: the ? { ...tr.properties, role: 'row' } : tr.properties };
				};
				const thay = (n) => {
					if (laPhanTu(n, 'tr')) return suaHang(n);
					if (laPhanTu(n, 'thead', 'tbody', 'tfoot')) return { ...n, properties: the ? { ...n.properties, role: 'rowgroup' } : n.properties, children: n.children.map(thay) };
					return n;
				};
				const moi = { ...node, children: node.children.map(thay) };
				if (the) moi.properties = { ...themLop(node.properties, 'oz-bang-the'), role: 'table' };
				return doi ? moi : undefined;
			},
		},
	});
}

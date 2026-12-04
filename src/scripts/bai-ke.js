// Bài nhạc lý kế tiếp (rà soát 12/2026, U3): một hàm dùng chung cho ô gợi ý tập ở trang chủ (goi-y.js), kế hoạch tập
// (ke-hoach.js), mục lục Nhạc lý (trang-thai-bai.js) và dòng kết của khối câu hỏi (quiz.js), để bốn nơi chỉ cùng một bài.
// Bài kế là bài đầu tiên chưa xong (store.lessons: làm hết câu hỏi cuối bài) theo thứ tự gợi ý BAI_NHAC_LY, tính từ bài
// bắt đầu của bài kiểm tra đầu vào (store.placement.start: số bài, hay "done" khi đã nắm phần nền tảng, thì từ bài 15).
// Module nhẹ, không đọc DOM hay localStorage: các hàm thuần, kiểm thử bằng Node (tests/bai-ke.test.mjs).

/** Bài nhạc lý theo thứ tự gợi ý (LESSONS của plan.js cũ: 28–31 trước 21) và tên (LESSON_NAMES). */
export const BAI_NHAC_LY = [
	['01-cao-do-ten-not', 'Cao độ và tên nốt'],
	['02-khuong-nhac-khoa', 'Khuông nhạc và khóa'],
	['03-truong-do', 'Trường độ và dấu lặng'],
	['04-nhip', 'Nhịp và số chỉ nhịp'],
	['05-dau-hoa', 'Cung, nửa cung và dấu hóa'],
	['06-gam-truong', 'Gam trưởng'],
	['07-gam-thu', 'Gam thứ'],
	['08-hoa-bieu', 'Hóa biểu và vòng quãng năm'],
	['09-quang', 'Quãng'],
	['10-hop-am-ba', 'Hợp âm ba'],
	['11-hop-am-bay', 'Hợp âm bảy và thể đảo'],
	['12-hoa-am-chuc-nang', 'Hòa âm chức năng'],
	['13-ket', 'Kết và câu nhạc'],
	['14-ky-hieu-bieu-dien', 'Ký hiệu biểu diễn'],
	['15-tiet-tau-nang-cao', 'Tiết tấu nâng cao'],
	['16-dieu-thuc-ngu-cung', 'Điệu thức và ngũ cung'],
	['17-khoa-do-dich-giong', 'Khóa Đô và dịch giọng'],
	['18-am-ngoai-hop-am', 'Âm ngoài hợp âm'],
	['19-at-phu-chuyen-giong', 'Át phụ và chuyển giọng'],
	['20-doc-tong-pho', 'Đọc tổng phổ'],
	['28-ket-cau', 'Kết cấu âm nhạc'],
	['29-chuoi-hoa-am', 'Chuỗi hòa âm'],
	['30-phat-trien-motip', 'Phát triển môtip'],
	['31-hinh-thuc-nho', 'Hình thức nhỏ'],
	['21-hoa-am-bon-be', 'Hòa âm bốn bè'],
	['22-doi-am', 'Đối âm'],
	['23-hop-am-muon', 'Hợp âm mượn'],
	['24-napoli-sau-tang', 'Napoli và sáu tăng'],
	['25-be-tram-so', 'Bè trầm số'],
	['26-phan-tich', 'Phân tích một tác phẩm'],
	['27-ky-hieu-hop-am', 'Ký hiệu hợp âm pop và jazz'],
	['32-ky-thuat-the-ky-20', 'Kỹ thuật thế kỷ 20'],
];

/** Bài bắt đầu khi bài kiểm tra báo đã nắm phần nền tảng (start: "done"), như placement.js cũ. */
const BAI_NANG_CAO = 15;

/** Bài nhạc lý đã xong (lessonsDone cũ): khóa của store.lessons (/opus/nhac-ly/x/ hay /opus-zero/nhac-ly/x/) -> x. */
export function baiDaXong(lessons) {
	const xong = {};
	if (lessons && typeof lessons === 'object')
		for (const k of Object.keys(lessons)) {
			const m = /nhac-ly\/([^/]+)\/?$/.exec(k);
			if (m) xong[m[1]] = lessons[k];
		}
	return xong;
}

/** Số bài bắt đầu đã lưu: site mới lưu số, site cũ lưu chuỗi ("4"); "done" giữ nguyên; dữ liệu lạ thì undefined. */
export function soBaiBatDau(xepLop) {
	const x = xepLop && typeof xepLop === 'object' ? xepLop.start : undefined;
	if (x === 'done') return x;
	const n = typeof x === 'string' && /^\d+$/.test(x) ? Number(x) : x;
	return Number.isInteger(n) && n > 0 ? n : undefined;
}

/** Số của bài theo id ("03-truong-do" -> 3). */
export const soCuaBai = (id) => Number(id.slice(0, 2));

/**
 * Bài nhạc lý kế tiếp: [id, tên] hay null khi đã xong mọi bài. `xong`: bài đã xong theo id (baiDaXong); `xepLop`:
 * store.placement (có thể không có hay hỏng). Bài đầu tiên chưa xong tính từ bài bắt đầu; mọi bài từ đó đã xong thì bài
 * đầu tiên chưa xong của cả danh sách (bài trước bài bắt đầu mà người học muốn làm lại câu hỏi).
 */
export function baiKe(xong, xepLop) {
	const bd = soBaiBatDau(xepLop);
	const so = bd === 'done' ? BAI_NANG_CAO : bd;
	const tu = so ? Math.max(0, BAI_NHAC_LY.findIndex(([k]) => soCuaBai(k) === so)) : 0;
	const chua = ([k]) => !xong?.[k];
	return BAI_NHAC_LY.slice(tu).find(chua) ?? BAI_NHAC_LY.slice(0, tu).find(chua) ?? null;
}

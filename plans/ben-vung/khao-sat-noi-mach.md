# Khảo sát nối mạch tác phẩm (phần 22)

04/12/2026. Bước 2 của "Danh sách nối mạch (phần 22)" ở `plans/ben-vung/ra-soat-2026-12.md` mục 9: mỗi hàng 2–3 ứng viên, đủ sáu mục của `plans/ben-vung/them-tac-pham.md` mục 1. Chặng và nhãn `grade` đề nghị theo quy tắc giáp ranh vừa ghi ở `plans/ben-vung/them-tac-pham.md` mục 1 ("Bài giáp ranh chặng 6–7 và nhãn Grade") và bảng chặng suy từ Grade ở `plans/ben-vung/lo-trinh-them-tac-pham.md` mục 2. Chủ repo duyệt trước khi thêm bài nào.

Cách làm: một agent, chỉ đọc, không tải file nào từ IMSLP. Kiểm **bản thu trước**: Commons đọc bằng `tools/audio/commons.py --fresh page` (trang mô tả, vì `info` từng đọc nhầm giấy phép); IMSLP đọc wikitext trang tác phẩm qua API (`api.php?action=parse`) và HTML trang để lấy số chỉ mục; danh mục Commons qua API `categorymembers`. Đề cương: PDF ABRSM 2025–2026 và 2027–2028, danh sách ARSM 6/2024, danh sách Trinity (bản 8/2026), trích chữ bằng pypdf; trang Henle của tác phẩm. User-Agent `opus-kiem-dinh/1.0 (https://mtuann.github.io/opus/)`. Mọi link dưới đây mở ngày 04/12/2026, trừ chỗ ghi khác. (N) là suy đoán hay điều chưa kiểm.

Giấy phép bản thu được nhận (`plans/ben-vung/lo-trinh-them-tac-pham.md` mục 2): PD, CC0, CC BY, CC BY-SA, dùng tự do cả ở Mỹ; không NC, ND; không nhạc dựng từ MIDI hay synthesizer. Bản thu ghi "Public Domain" trên IMSLP (máy chủ ở Canada) mà thu thương mại 1923–1972 thì **không nhận**: ở Mỹ bản thu trước 1972 được bảo hộ theo Music Modernization Act (thu 1947–1956: tới 2067; thu 1957–1972: tới 15/2/2067) (N: theo hiểu biết chung về luật Mỹ, chưa mở văn bản luật trong lần khảo sát này). Mẫu `{{PD-EU-audio}}` của Commons cũng không nhận (như bản Schnabel ở `khao-sat-dot-4.md`).

## Tóm tắt và đề nghị

| # | Chỗ hổng | Đề nghị | Slug đề nghị | Chặng, `grade` | Cấp (bằng chứng) | Đối chiếu | Bản thu |
|---|---|---|---|---|---|---|---|
| 1 | Sonata Cổ điển chặng 7 | Beethoven, *Pathétique* Op. 13 trọn ba chương (cách A1) | `beethoven-pathetique-tron` | 7, Sau Grade 8 | ARSM 6/2024 *complete*; Henle 7, nhãn ARSM | Mutopia (3 chương), kern, ASAP | Paul Pitman, CC0, Commons: **phát được** |
| 2 | Sau 1900, chặng 6 | Bartók, Sonatina Sz. 55, chương 1 *Bagpipers* (có điều kiện ấn bản); dự phòng Debussy, *Golliwogg's Cakewalk* | `bartok-sonatina-chuong-1` (dự phòng `golliwogg-cakewalk`) | 6, Grade 7 | ABRSM Grade 7 (2025–2026, 2027–2028); Henle 4, nhãn Grade 7 | Chép tay từ bản in | La Pianista, CC BY-SA 3.0 + GFDL, Commons: **phát được** |
| 3 | Phức điệu chặng 5 | Bach, Invention số 14 Si♭ trưởng BWV 785; dự phòng số 13 La thứ BWV 784 | `bach-invention-14` | 5, Grade 6 | ABRSM Grade 6 (2025–2026); Henle 4, nhãn Grade 6 | Mutopia | Jason M. C. Han, CC BY-SA 4.0, Commons: **phát được** (phải nghe kiểm) |
| 4 | Étude chặng 4–5 | Burgmüller, *Berceuse* Op. 109 số 7 | `burgmuller-berceuse` | 4, Grade 5 | Trinity Grade 5 (danh sách từ 2023, bản 8/2026) | Chép tay từ bản in | BastienM, CC BY-SA 3.0, Commons: **phát được** (phải nghe kiểm độ trọn) |
| 5 | Chương đầu sonata chặng 6 | Mozart, Sonata Đô trưởng K. 330, chương 1 | `mozart-k330` | 6, Grade 8 (ước lượng) | Henle 6 (cả sonata), không nhãn ABRSM; không có trong ABRSM, Trinity | kern (chỉ dùng trên máy) hay chép tay | Bùi Nguyễn Triệu Tường (Musopen), CC BY-SA 3.0, Commons: **phát được** |
| 6 | Sau 1900, chặng 7 | Debussy, *La cathédrale engloutie* (*Préludes* I số 10); thay thế mạnh: Ravel, *Sonatine* | `debussy-cathedrale-engloutie` | 7, Sau Grade 8 | ARSM 6/2024; Henle 6, nhãn ARSM | DCML (NC, chỉ trên máy), chép tay | Ivan Ilić, CC BY 3.0 (vé OTRS), Commons: **phát được** |
| 7 | Étude chặng 6–7 | Chopin, *Nouvelle étude* số 2 La♭ trưởng (B. 130); thay thế: Étude Op. 10 số 3 (chặng 7) | `chopin-nouvelle-etude-la-giang` | 6, Grade 8 | Trinity Grade 8; ARSM ("hai trong ba bài"); Henle 7 | Chép tay từ bản in đầu | Martha Goldstein, CC BY-SA 2.0, Commons: **phát được** |
| 8 | Tác giả mới, giọng giáng, chặng 4 | Handel, Sarabande (có hai biến tấu) trong Suite Rê thứ HWV 437; thay thế: Invention số 8 BWV 779 | `handel-sarabande-re-thu` | 4, Grade 5 (ước lượng) | Không có trong ABRSM, Trinity đã đọc | Chép tay từ Walsh hay Chrysander | Constantin Stephan (harpsichord), CC BY-SA 4.0, Commons: **phát được** |
| 9 | Nhịp kép chặng 3 | **Không có ứng viên đạt**: *La chasse* Op. 100 số 9 không có bản thu được nhận | – | – | – | – | – |
| 10 | Schubert, Brahms chặng giữa | Schubert, *Moment musical* D. 780 số 3 Fa thứ; thay thế: Brahms, Valse Op. 39 số 15 | `schubert-moment-musical-fa-thu` | 5, Grade 6 | ABRSM Grade 6 (2025–2026, 2027–2028); Henle 5, nhãn Grade 6 | Chép tay từ BGA 1888 | Harald Vetter, CC BY 4.0, IMSLP: chỉ dẫn link |
| 11 | Sau 1900, chặng 4 | Granados, *Dedicatoria* (*Cuentos de la juventud* Op. 1 số 1) | `granados-dedicatoria` | 4, Grade 4 | ABRSM Grade 4 (2025–2026, 2027–2028) | Bản gõ lại của Brett Powley, CC BY-SA 3.0 (PDF) | Chris Breemer, CC0, IMSLP (một file cả mười bài): chỉ dẫn link |
| 12 | Bài thật chặng 1 | **Không có ứng viên đạt** trong Türk, Gurlitt, Reinagle, dân ca Việt Nam. Có điều kiện: Beyer, Op. 101 số 62 (ước lượng) | (`beyer-op101-62`) | 1, trước Grade 1 (ước lượng) | Không có (Beyer số 39 ở ABRSM Initial 2025–2026) | Chép tay | Ramón León Egea, CC BY-SA 4.0, IMSLP: chỉ dẫn link |
| 13 (mới) | Nhà soạn nhạc nữ chặng 3–5 | Chaminade, *Pièce romantique* Op. 9 số 1 (có điều kiện) | `chaminade-piece-romantique` | 5, Grade 6 (ước lượng) | Chỉ pianosyllabus.com PS 6 | Chép tay | Takashi Sato, CC BY 3.0, IMSLP: chỉ dẫn link |

Đề nghị viết trước (theo quyết định 04/12/2026: hàng 1–7, cộng hàng 12 nếu có bài đạt): hàng 1, 3, 4, 5, 6, 7, và hàng 2 khi giải quyết được ấn bản (không thì *Golliwogg's Cakewalk*). Hàng 12 không có bài đạt đủ; Beyer số 62 chỉ làm nếu chủ repo nhận bằng chứng cấp ước lượng và tác giả mới. Hàng 8–11, 13 để sau như quyết định.

Mạch sau khi làm các bài đề nghị (chữ đậm là bài mới; so với bảng "Các mạch sau khi thêm" của `ra-soat-2026-12.md`):

| Mạch | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Phức điệu | – | – | – | Invention số 1 | **Invention số 14** | BWV 847 | BWV 861 |
| Sonata | – | – | Clementi; Anh. 5 | Op. 49 số 2 | K. 545; XVI:27; *Ánh trăng* | **K. 330 chương 1**; *Pathétique* chương 2; *Alla turca* | ***Pathétique* trọn** |
| Étude | – | *La candeur* | Arabesque | **Berceuse Op. 109** | – | **Nouvelle étude La♭** | *Automne* |
| Sau 1900 | – | *For Children* | Gretchaninov | (**Granados**, hàng 11) | *Romanian Folk Dances* | **Sonatina của Bartók** | ***La cathédrale engloutie*** |

Khác bảng của kế hoạch: étude chặng 6 có bài (Nouvelle étude), étude chặng 5 vẫn trống (bài étude chặng 5 có bằng chứng cấp, Burgmüller Op. 109 số 10 *La vélocité* ABRSM Grade 6, không có bản thu được nhận). Étude của hàng 7 sang chặng 6 thay vì 7, vì chặng 7 đã có *Automne*.

## Bằng chứng cấp dùng chung (đã đọc)

- **ABRSM Practical Grades 2025 & 2026**: [PDF](https://www.abrsm.org/sites/default/files/2024-06/Piano%202025%20&%202026%20Prac%20syllabus%2020240524_access.pdf). **2027 & 2028**: [PDF](https://www.abrsm.org/sites/default/files/2026-06/Piano%20Practical%20Grades%20Qualification%20Specification%202027%20&%202028.pdf). Hai PDF tải được bằng urllib (abrsm.org không chặn file PDF).
- **ABRSM ARSM, danh sách piano 6/2024** ("This list is valid from June 2024 until further notice"): [PDF](https://www.abrsm.org/sites/default/files/2024-06/ARSM%20Repertoire%20(June%202024%20-%20Piano)%20PROOF4%20(Final)%20(1).pdf).
- **Trinity**, *Piano repertoire list, face-to-face and digital graded exams from 2023*, bản cập nhật 8/2026: [PDF](https://www.trinitycollege.com/resource?id=10125).
- **RCM** 2022: [PDF](https://rcmusic-production-strapi-media.s3.ca-central-1.amazonaws.com/piano_syllabus_2022_edition_9c6a49bb96.pdf). Chữ trích từ PDF lộn xộn; chỉ dùng cho Türk (mục 12).
- **Henle** (mức trên thang 1–9 cho từng bài, kèm nhãn ABRSM khi có): [Two-Part Inventions HN 1591](https://www.henle.de/Two-Part-Inventions/HN-1591), [Préludes I HN 383](https://www.henle.de/Preludes-Premier-livre/HN-383), [Burgmüller Op. 100 HN 1726](https://www.henle.de/25-Etudes-op.-100/HN-1726), [K. 330 HN 602](https://www.henle.de/Piano-Sonata-C-major-K.-330-300h/HN-602), [Chopin Etudes HN 124](https://www.henle.de/Etudes/HN-124), [Brahms Waltzes Op. 39 HN 1286](https://www.henle.de/Waltzes-op.-39/HN-1286), [Moments musicaux HN 375](https://www.henle.de/Moments-Musicaux-op.-94-D-780/HN-375), [Bartók Sonatina HN 1401](https://www.henle.de/Sonatina/HN-1401), [*Pathétique* HN 1348](https://www.henle.de/Piano-Sonata-no.-8-c-minor-op.-13-Grande-Sonata-Pathetique/HN-1348).

Những dòng liên quan (Grade theo ABRSM nếu không ghi khác):

| Bài | ABRSM 2025–2026 | ABRSM 2027–2028 | Trinity (từ 2023) | ARSM 6/2024 | Henle |
|---|---|---|---|---|---|
| *Pathétique*: chương 2 / trọn | G8 (Adagio) | G8 (Adagio) | | *complete* | 7, nhãn ARSM |
| Bartók Sonatina, chương 1 | G7 | G7 | | | 4, nhãn G7 |
| Invention số 4 BWV 775 | | | **G5** | | 3 |
| Invention số 6 BWV 777 | G6 | G6 | G6 | | 3, nhãn G6 |
| Invention số 8 BWV 779 | G5 | G5 | | | 4, nhãn G5 |
| Invention số 12 BWV 783 | | | G7 | | 4 |
| Invention số 13 BWV 784 | | | | | 4 |
| Invention số 14 BWV 785 | G6 | | | | 4, nhãn G6 |
| Burgmüller Op. 109 số 7 *Berceuse* | | | G5 | | |
| Burgmüller Op. 109 số 10 *La vélocité* | G6 | G6 | | | |
| Burgmüller Op. 109 số 14 *Refrain du gondolier* | | | G6 | | |
| Burgmüller Op. 100 số 9 *La chasse* | | | | | 2 |
| Heller Op. 45 số 2; Op. 47 số 15; Op. 46 số 7 | G4; G5; G5 | G4; G5; G5 | | | |
| Farrenc Op. 50 số 1; số 10 | | G5 | số 10: G4 | | |
| Beethoven Op. 14 số 1, chương 1 | G8 | G8 | | | |
| Mozart K. 570, chương 1 | | | G8 | | |
| Mozart K. 330 | | | | | 6 (cả sonata) |
| Debussy *La fille aux cheveux de lin* | G8 | | | | 5, nhãn G8 |
| Debussy *Minstrels* | | | G8 | | 6 |
| Debussy *La cathédrale engloutie*; *Les sons et les parfums* | | | | có | 6, nhãn ARSM |
| Ravel *Sonatine* | | | | *complete* | |
| Ravel Fugue (*Le tombeau de Couperin*) | | G8 | | "hai bài bất kỳ" của tập | |
| Poulenc *Mouvements perpétuels* | | | số 1: G7 | *complete* | |
| Prokofiev Toccata Op. 11 | | | | không có | |
| Chopin Étude Op. 10 số 3; số 12 | | | | không có (chỉ Op. 25 số 1, 2) | 7; 8, nhãn LRSM |
| Chopin *Nouvelle étude* số 2 La♭ | | | **G8** | "hai trong ba" | 7 |
| Schubert *Moment musical* số 3 | G6 | G6 | | | 5, nhãn G6 |
| Brahms Op. 39 số 15 | | | | | 6 |
| Granados Op. 1 số 1; số 9 | G4; G5 | G4; G5 | | | |
| Reinagle Op. 1 số 9 | Initial | Initial | Initial | | |
| Türk: *Arioso* Fa trưởng; *Spring Song* | G1 | | G1; Initial | | |
| Gurlitt Op. 117 số 15 *The Chase* | G1 | G1 | | | |
| Beyer Op. 101 số 39 | Initial | | | | |
| Chaminade *Gavotte* Op. 123 số 5 | G5 | G5 | | | |
| Hensel *Mélodie* Op. 4 số 2; *Bagatelle* Fa trưởng | G7; G6 | G7 | *Mélodie*: G7 | | |
| Bonis *Interlude* Op. 38 | G6 | | | | |

## 1. Beethoven, *Pathétique* Op. 13, trọn ba chương (chặng 7)

Đã khảo sát đủ ngày 24/11/2026 (`plans/ben-vung/khao-sat-dot-4.md` mục 2, ứng viên a1). Đọc lại ngày 04/12/2026 những gì có thể đổi:

| Mục | Nội dung (đọc lại 04/12/2026) |
|---|---|
| Bản quyền | Beethoven mất 1827; in 1799. Hết ở VN và Mỹ. **Đạt**, không đổi |
| Ấn bản | Như khảo sát đợt 4: Eder [1800] IMSLP [#50958](https://imslp.org/wiki/Special:ImagefromIndex/50958); Breitkopf & Härtel 1862 [#243128](https://imslp.org/wiki/Special:ImagefromIndex/243128). Không mở lại |
| Nguồn đối chiếu | Như khảo sát đợt 4: Mutopia id 299, 295, 296; kern `craigsapp/beethoven-piano-sonatas` (repo còn, [danh sách repo](https://github.com/craigsapp?tab=repositories) đọc qua API ngày 04/12/2026); ASAP. Không mở lại từng file |
| Bản thu | [Chương 1](https://commons.wikimedia.org/wiki/File:Beethoven,_Sonata_No._8_in_C_Minor_Pathetique,_Op._13_-_I._Grave_-_Allegro_di_molto_e_con_brio.ogg): trang mô tả đọc lại, `{{Cc-zero}}`, nguồn `{{Musopen}}`, người chơi Paul Pitman; 420 s. Chương 2, 3: 298 s, 275 s, CC0 (`commons.py search`). **Không đổi**. Vẫn phải nghe kiểm chương 1 có trọn tới coda không |
| Cấp độ | ARSM 6/2024 vẫn ghi "Sonata in C minor ('Pathétique'), Op. 13: complete". Henle HN 1348: mức 7, nhãn "ABRSM: Piano ARSM". ABRSM 2025–2026 và 2027–2028 vẫn xếp Adagio cantabile (chương 2) ở Grade 8. Theo quy tắc giáp ranh: `grade: Sau Grade 8`, **chặng 7**. Không đổi |
| Chỗ đứng | Chặng 7, Cổ điển; sonata trọn vẹn đầu tiên. Cách A1 (quyết định 04/12/2026): bản ghi mới không `cap`, link tay tới `nghe-nhac/beethoven-pathetique` và `piano/tac-pham/pathetique-adagio`; không mở khóa |

- Không có ứng viên thứ hai: hàng này do chủ repo chọn thẳng. Ứng viên đã xét ở đợt 4 (*Tempest*, LRSM, Henle 8) vẫn là dự phòng nếu bản Pitman chương 1 không trọn.
- Chỗ đổi so với khảo sát cũ: không có.

## 2. Nhạc sau 1900, chặng 6

Chặng 6 hiện 9 bài, đã có hai bài Debussy (*Clair de lune*, Arabesque số 1). Hai ứng viên của khảo sát G6 (`../opus-zero/plans/v16/khao-sat-g6.md`, lô A) đã có hướng dẫn nghe (`nghe-nhac/bartok-sonatina`, `nghe-nhac/debussy-golliwogg`, cả hai không có `cap`).

### Ứng viên 2a (đề nghị, có điều kiện): Bartók, Sonatina Sz. 55, chương 1 *Bagpipers*

| Mục | Nội dung |
|---|---|
| Bản quyền | Bartók mất 1945: hết ở VN. Mỹ: bản in Rózsavölgyi năm 1919 hết bảo hộ; bản sửa (theo khảo sát G6, đầu thập niên 1930) có thể còn. **Đạt nếu dùng bản 1919** |
| Ấn bản | [IMSLP](https://imslp.org/wiki/Sonatina,_Sz.55_(Bart%C3%B3k,_B%C3%A9la)) (wikitext đọc 04/12/2026): ba bản quét đều ghi `{{P\|Rózsavölgyi\|…\|Budapest\|\|1919\|\|R. és Tsa. 3953}}`, bản đầu ghi `{{FE}}`, hai bản sau `{{FE}} (reprint)`. **Đổi so với khảo sát G6**: G6 ghi bản in đầu mang số 3929 và mọi bản quét số 3953 là bản sửa (dựa trên bình chú Henle HN 1401). Hai nguồn nay trái nhau; phải xem trang bìa và dòng © của bản quét 3953 (chủ repo tải) hay bình chú Henle trước khi viết. Thêm: bản Boosey & Hawkes 1950 (bản sửa, PD ở Canada, không dùng); hai bản gõ lại CC0 của Alan Ernest Bonds ghi "Complete Score and Parts" (có lẽ là bản chuyển soạn, chưa mở) |
| Nguồn đối chiếu | Không có bản số mở (khảo sát G6). Chép tay từ bản in 1919 |
| Bản thu | [Commons, *Bartok - Sonatina.ogg*](https://commons.wikimedia.org/wiki/File:Bartok_-_Sonatina.ogg), 221 s (cả ba chương), La Pianista, thu 2009. Trang mô tả đọc lại: phần sáng tác `{{PD-old-auto-1923\|1945}}`, phần bản thu `{{self\|cc-by-sa-3.0\|GFDL…}}`. **CC BY-SA 3.0, phát được**. `commons.py search` vẫn báo nhầm "Public domain": khi ghi `ban_thu` phải sửa tay. Không đổi |
| Cấp độ | ABRSM Grade 7 danh sách C, "Bagpipers: Allegretto (1st movt from Sonatina)", **cả 2025–2026 và 2027–2028**. Henle HN 1401: mức 4, nhãn "ABRSM: Piano Grade 7". `grade: Grade 7`, **chặng 6** |
| Chỗ đứng | Chặng 6, nhóm Thế kỷ 20 (chặng 6 hiện 0 bài nhóm này). Bartók đã có hai bài học (chặng 2, 5): bài này nối mạch Bartók lên chặng 6 |

- Slug `bartok-sonatina-chuong-1` (slug `bartok-sonatina` đã là hướng dẫn nghe). Tác giả `bartok` (đã có).
- Kỹ năng: nhịp 2/4 dân dã, hòa âm quãng năm trống ở tay trái (tiếng kèn túi), nốt lặp nhanh.
- `cap` với `nghe-nhac/bartok-sonatina` (đã khóa, chưa có `cap`): làm theo cách A1 (link tay) hay mở khóa bản ghi nghe; chủ repo chọn.

### Ứng viên 2b (dự phòng): Debussy, *Golliwogg's Cakewalk* (*Children's Corner* số 6)

| Mục | Nội dung |
|---|---|
| Bản quyền | Debussy mất 1918; Durand 1908. **Đạt** |
| Ấn bản | Durand 1908 (khảo sát G6; [trang IMSLP](https://imslp.org/wiki/Children%27s_Corner,_CD_119_(Debussy,_Claude)), chưa đọc lại phần bản in) |
| Nguồn đối chiếu | DCML [`debussy_childrens_corner`](https://github.com/DCMLab/debussy_piano) (CC BY-NC-SA 4.0 theo khảo sát G6: chỉ dùng trên máy) |
| Bản thu | [Commons, eldüendesüarez](https://commons.wikimedia.org/wiki/File:Debussy_-_Golliwog%27s_Cake_Walk_(Children%27s_Corner)_(Piano_Performance_by_eld%C3%BCendes%C3%BCarez).wav), 160 s, ngày 21/12/2023; trang mô tả đọc lại: `{{cc-by-4.0}}`. **Phát được**, không đổi. IMSLP (đọc 04/12/2026): Stefano Ligoratti CC BY 4.0 (dự phòng, chỉ dẫn link); Firkušný "Public Domain" (bản thu thương mại cũ, không nhận); Gerluz, Riverside Wind Consort CC BY-NC-ND (loại) |
| Cấp độ | Không có trong ABRSM 2025–2028, Trinity (từ 2023). Henle HN 382 mức 6 và pianosyllabus PS 8 theo khảo sát G6 (trang Henle không mở được ngày 04/12/2026 qua đường dẫn đã thử). Ước lượng `Grade 8`, **chặng 6** |
| Chỗ đứng | Chặng 6, nhưng thành bài Debussy thứ ba của chặng 6; nếu hàng 6 cũng chọn Debussy thì Debussy có 5 bài học |

### Đã xét, không đề nghị

- Debussy, *La fille aux cheveux de lin* (*Préludes* I số 8): ABRSM Grade 8 (2025–2026), Henle 5 nhãn Grade 8; bản thu [Patrizia Prati](https://commons.wikimedia.org/wiki/File:Claude_Debussy_-_I_Livre_Prelude_VIII..._(...La_fille_aux_cheveux_de_lin)_-_Patrizia_Prati.ogg), CC BY-SA 4.0 (vé OTRS), phát được. Đạt đủ sáu mục, nhưng là bài Debussy thứ ba ở chặng 6 và trùng quyển với hàng 6. Dự phòng thứ hai.
- Debussy, *Minstrels*: Trinity Grade 8; Commons chỉ có bản Marcelle Meyer 1956 (không nhận ở Mỹ).
- Gershwin, *Three Preludes*: Trinity xếp số 2 ở Grade 8; bản thu số 2 trên Commons là CC BY-SA 1.0 (`commons.py` đánh ✗, ngoài danh sách 2.0–4.0).

## 3. Phức điệu, chặng 5

`piano/tac-pham-theo-cap` đang xếp Invention số 4 và số 13 ở chặng 5 (hồ sơ n51: lựa chọn của site). Kết quả mới: Trinity xếp số 4 ở **Grade 5**, tức chặng 4 theo quy tắc; số 6 và số 14 có bằng chứng Grade 6. Bản thu là chỗ loại: trang [IMSLP Inventions](https://imslp.org/wiki/Inventions,_BWV_772-786_(Bach,_Johann_Sebastian)) chỉ có Wanda Landowska (RCA Victor 1956, "Public Domain" trên IMSLP: không nhận ở Mỹ), Luis Kolodin (CC BY-SA 4.0, chỉ số 1, 4, 8, 13), các bản dựng MIDI; trang riêng [BWV 777](https://imslp.org/wiki/Invention_in_E_major,_BWV_777_(Bach,_Johann_Sebastian)) cũng chỉ có Landowska. Danh mục Commons ["Audio files of two-part Inventions and three-part Sinfonias by Johann Sebastian Bach"](https://commons.wikimedia.org/wiki/Category:Audio_files_of_two-part_Inventions_and_three-part_Sinfonias_by_Johann_Sebastian_Bach): không có số 4, 6, 13; số 8 "on piano" là bản dựng từ MIDI (trang mô tả: `{{Derived from|Invention 8 (BWV 779).mid}}`); số 14 có hai bản của Jason M. C. Han.

### Ứng viên 3a (đề nghị): Invention số 14 Si♭ trưởng BWV 785

| Mục | Nội dung |
|---|---|
| Bản quyền | Bach mất 1750. **Đạt** |
| Ấn bản | Bach-Gesellschaft Bd. 3 (Becker, 1853) trên trang IMSLP Inventions, chỉ mục [#396133](https://imslp.org/wiki/Special:ImagefromIndex/396133) (N: đọc từ HTML trang, tên người biên tập "Carl Ferdinand Becker" ngay sau số chỉ mục; kiểm khi tải) |
| Nguồn đối chiếu | Mutopia "Invention 14" BWV 785 (bảng tìm kiếm [Mutopia](https://www.mutopiaproject.org/cgibin/make-table.cgi?startat=10&searchingfor=Invention), id 72 (N: id ghép theo thứ tự bảng, kiểm lại)); MIDI Bednarek trên Commons (PD) dùng được cho căn mốc |
| Bản thu | [Commons, *Bach Invention 2P 14th.ogg*](https://commons.wikimedia.org/wiki/File:Bach_Invention_2P_14th.ogg), 112 s, Jason M. C. Han tự chơi (mô tả kể việc học bài này và lời mẹ nhận xét "son's play"), ngày 6/9/2017, `{{self\|cc-by-sa-4.0}}`. **Phát được**. Người chơi là giáo viên, bản thu tại nhà: **phải nghe kiểm** chất lượng và tốc độ. Không dùng bản *Invention 2P 14th Sostenuto.ogg* (cùng người, mô tả nói là bản "tự sáng tạo" chậm lại, hiệu ứng âm thanh) |
| Cấp độ | ABRSM 2025–2026 Grade 6 danh sách A số 1 (không còn ở 2027–2028). Henle HN 1591 mức 4, nhãn "ABRSM: Piano Grade 6". `grade: Grade 6`, **chặng 5** |
| Chỗ đứng | Chặng 5, Baroque (chặng 5 hiện chỉ Scarlatti K. 208). Giọng hai dấu giáng (P6) |

- Slug `bach-invention-14`; tác giả `bach`. Bài không có dòng ở `piano/tac-pham-theo-cap` (dòng chặng 5 ghi số 4 và 13): sau khi thêm phải sửa dòng ấy (bước 4 của kế hoạch).
- Kỹ năng: hai bè ngang nhau, hình nốt ba móc kép rải, trang sức; giọng Si♭ trưởng.

### Ứng viên 3b: Invention số 13 La thứ BWV 784

| Mục | Nội dung |
|---|---|
| Bản quyền | **Đạt** |
| Ấn bản | Như 3a |
| Nguồn đối chiếu | Mutopia (hồ sơ n51 của `kiem-dinh/piano/tac-pham-theo-cap.yml`; id 59 theo bảng tìm kiếm, (N)) |
| Bản thu | Luis Kolodin, CC BY-SA 4.0, IMSLP [#837876](https://imslp.org/wiki/Special:ImagefromIndex/837876) (đăng 2/2/2023). **Chỉ dẫn link** |
| Cấp độ | Không có trong ABRSM 2025–2028, Trinity. Henle 4. Ước lượng `Grade 6`, **chặng 5** |
| Chỗ đứng | Như 3a; đã có dòng ở chặng 5 của `piano/tac-pham-theo-cap` |

### Đã xét, không đề nghị

- Invention số 6 Mi trưởng BWV 777: bằng chứng cấp tốt nhất (ABRSM Grade 6 cả hai kỳ, Trinity Grade 6, Henle 3), Mutopia có; **không có bản thu được nhận**. Nếu chủ repo tìm được (Musopen…) thì số 6 thay 3a.
- Invention số 4 Rê thứ BWV 775: Trinity Grade 5, Henle 3: theo quy tắc là chặng 4, không lấp được chặng 5. Kolodin, IMSLP (N: chỉ mục #837874, đứng trước số 8).
- Sinfonia ba bè: Commons có đủ 15 bài của Randolph Hokanson (CC BY-SA 2.0, qua EFF OAL; [ví dụ số 2](https://commons.wikimedia.org/wiki/File:Bach_Sinfonien02.ogg)), nhưng không có trong ABRSM, Trinity đã đọc; site xếp chặng 6. Ghi lại cho bài Sinfonia sau hàng 3.

## 4. Étude, chặng 4–5

| Ứng viên | Cấp | Bản thu | Kết quả |
|---|---|---|---|
| Burgmüller Op. 109 số 7 *Berceuse* | Trinity G5 | Commons BastienM CC BY-SA 3.0; IMSLP Kolodin CC BY-SA 4.0 | **Đạt** (đề nghị) |
| Burgmüller Op. 109 số 10 *La vélocité* | ABRSM G6 (cả hai kỳ) | Không có: IMSLP chỉ Kolodin số 1, 7, 9, 13 và Bernd Krueger "digital piano (realization)" số 2, 5, 13 (nhạc dựng) | Loại |
| Heller Op. 45 số 2; Op. 47 số 15; Op. 46 số 7 | ABRSM G4; G5; G5 | [Op. 45](https://imslp.org/wiki/25_Etudes_m%C3%A9lodiques,_Op.45_(Heller,_Stephen)): chỉ Constantin Stephan CC BY-NC 3.0 (số 9, 14, 15); [Op. 46](https://imslp.org/wiki/30_Progressive_Studies,_Op.46_(Heller,_Stephen)): không có; Commons: không có | Loại |
| Farrenc Op. 50 số 1 (số 10) | ABRSM G5 2027–2028 (Trinity G4) | [IMSLP](https://imslp.org/wiki/25_Etudes_faciles,_Op.50_(Farrenc,_Louise)) và Commons: không có | Loại |
| Burgmüller Op. 100 số 20 *La tarantelle* | ABRSM G5 2025–2026 | [IMSLP Op. 100](https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)): chỉ số 14 (NC) và số 19 | Loại |
| Czerny | (chưa tra bài cụ thể) | Commons chỉ có bản dạy học ngắn của Jason M. C. Han (Op. 299 số 27, khoảng 50 s) | Không đề nghị |

### Ứng viên 4a (đề nghị): Burgmüller, *Berceuse*, *18 Études* Op. 109 số 7

| Mục | Nội dung |
|---|---|
| Bản quyền | Burgmüller mất 1874; in lần đầu 1858 ([IMSLP](https://imslp.org/wiki/18_Etudes,_Op.109_(Burgmuller,_Johann_Friedrich)), "Year of First Publication=1858"). **Đạt** |
| Ấn bản | Litolff, Braunschweig, [1905], số 2364, biên tập Clemens Schultze (mất 1900): IMSLP [#283546](https://imslp.org/wiki/Special:ImagefromIndex/283546). Thay thế: G. Schirmer, khoảng 1900 [#13543](https://imslp.org/wiki/Special:ImagefromIndex/13543). Bản in đầu (Schott, 1858 (N)) không có trên IMSLP |
| Nguồn đối chiếu | Không thấy trên Mutopia (bảng tác giả Burgmüller trang 1 chỉ có Op. 100; chưa xem hết các trang (N)). Chép tay từ bản Litolff |
| Bản thu | [Commons, *Berceuse Burgmuller.ogg*](https://commons.wikimedia.org/wiki/File:Berceuse_Burgmuller.ogg): mô tả "Berceuse de Friedrich Burgmüller Op.109 n°7 (Piano)", BastienM tự thu, 12/2007, `{{self\|GFDL\|cc-by-sa-3.0,2.5,2.0,1.0}}`, 84,6 s, có MP3 chuyển mã. **Phát được**. 85 s có vẻ ngắn cho bài hai trang (N): **phải nghe kiểm** có trọn bài và đúng nhắc lại không. Dự phòng: Luis Kolodin, CC BY-SA 4.0, IMSLP [#837095](https://imslp.org/wiki/Special:ImagefromIndex/837095) (chỉ dẫn link) |
| Cấp độ | Trinity Grade 5, Group B số 13 ("Berceuse (no. 7 from 18 Characteristic Studies, …)"). Không có trong ABRSM. Henle không có ấn bản Op. 109 (tìm trên henle.de chỉ ra Op. 100). `grade: Grade 5`, **chặng 4** |
| Chỗ đứng | Chặng 4, Lãng mạn; étude đầu tiên của chặng 4, nối *La candeur* (chặng 2), Arabesque (chặng 3) lên étude cùng tác giả ở mức cao hơn. Nếu bài ở nhịp 6/8 (N: chưa xem bản in) thì cũng thêm một bài nhịp kép trước chặng 5 (P6, xem hàng 9) |

- Slug `burgmuller-berceuse`; tác giả `burgmuller` (đã có).
- Kỹ năng (N, kiểm khi đọc bản in): giai điệu hát trên đệm rải đều ở tay trái, giữ tiếng ru đều nhịp, bàn đạp.

### Ứng viên 4b: Burgmüller, *L'orage* Op. 109 số 13

| Mục | Nội dung |
|---|---|
| Bản quyền, ấn bản, đối chiếu | Như 4a |
| Bản thu | Kolodin, CC BY-SA 4.0, IMSLP [#837097](https://imslp.org/wiki/Special:ImagefromIndex/837097): chỉ dẫn link. Bản Bernd Krueger trên Commons là bản dựng (loại) |
| Cấp độ | Không có trong ABRSM, Trinity đã đọc. Ước lượng (N) |
| Chỗ đứng | Chặng 4–5. Kém 4a ở bằng chứng cấp và bản thu |

## 5. Chương đầu hình thức sonata, chặng 6

### Ứng viên 5a (đề nghị): Mozart, Sonata Đô trưởng K. 330, chương 1 *Allegro moderato*

| Mục | Nội dung |
|---|---|
| Bản quyền | Mozart mất 1791. **Đạt** |
| Ấn bản | Bản in đầu Artaria, Wien, [1784], số bản in 47, IMSLP [#292670](https://imslp.org/wiki/Special:ImagefromIndex/292670) (cùng tập Op. VI với K. 331, như bản ghi `mozart-alla-turca`). Thay thế: *Mozart's Werke* Serie XX, Breitkopf & Härtel 1878 ([trang IMSLP](https://imslp.org/wiki/Piano_Sonata_No.10,_K.330_(Mozart,_Wolfgang_Amadeus))) |
| Nguồn đối chiếu | kern [`craigsapp/mozart-piano-sonatas`](https://github.com/craigsapp/mozart-piano-sonatas) `kern/sonata10-1.krn` (theo Alte Mozart-Ausgabe; GitHub ghi giấy phép NOASSERTION: chỉ dùng trên máy để soát nốt). Mutopia: không thấy (tìm "Sonata K. 330" không ra). Trích đoạn chép tay từ Artaria hay AMA |
| Bản thu | [Commons, Bùi Nguyễn Triệu Tường (Musopen), chương 1](https://commons.wikimedia.org/wiki/File:Mozart,_Wolfgang_Amadeus_%E2%80%94_Piano_Sonata_No._10_in_C_major,_K._330_%E2%80%94_1st_movement_%E2%80%94_Bui-Nguyen_Trieu-Tuong_%E2%80%94_MusOpen_Project.mp3), 354 s. Trang mô tả: nguồn `{{Musopen\|…/11609/}}`, mẫu `{{Cc-by-sa-3.0\|…}}` nhưng dòng dưới dẫn link CC BY 3.0; IMSLP ghi cùng bản thu (cả sonata, 25:01, [#188958](https://imslp.org/wiki/Special:ImagefromIndex/188958), đăng 2012) là CC BY 3.0. Cả hai giấy phép đều được nhận; ghi CC BY-SA 3.0 theo mẫu Commons. **Phát được**. Loại: Bernd Krueger trên Commons (bản dựng), GnuTuxZila trên IMSLP (IMSLP ghi "Synthesized Performance"), Bradley-Fulgoni (CC BY-NC-ND), Glenn Gould ("Public Domain", bản thu thương mại) |
| Cấp độ | Không có trong ABRSM 2025–2028, Trinity (từ 2023), ARSM 6/2024. Henle HN 602: mức 6 cho cả sonata, không nhãn ABRSM (ngang *Alla turca*, Henle 6, ABRSM Grade 8). Theo quy tắc: `grade: Grade 8` ghi "ước lượng", **chặng 6** |
| Chỗ đứng | Chặng 6, Cổ điển; chương đầu hình thức sonata trọn vẹn đầu tiên của site (*Ánh trăng* chương 1 không phải hình thức sonata thường). Chặng 6 thành 10 bài với hàng 2 |

- Slug `mozart-k330`; tác giả `mozart`. Người chơi là nghệ sĩ Việt Nam: chi tiết đáng ghi trên trang (N: kiểm tiểu sử trước khi viết).
- Kỹ năng: hình thức sonata (trình bày, phát triển, tái hiện) ở quy mô nhỏ, phát âm Cổ điển, đổi sắc thái nhanh.

### Ứng viên 5b: Beethoven, Sonata Mi trưởng Op. 14 số 1, chương 1

| Mục | Nội dung |
|---|---|
| Bản quyền, ấn bản | Hết bảo hộ. Ấn bản chưa tra |
| Cấp độ | **ABRSM Grade 8 cả 2025–2026 và 2027–2028** → chặng 6, bằng chứng mạnh hơn 5a |
| Bản thu | **Không có bản được nhận**. Commons: chỉ Artur Schnabel 1932 (`{{PD-EU-audio}}`, [chương 1](https://commons.wikimedia.org/wiki/File:Klaviersonate_Nr._9_E-Dur,_op._14.1_-_I._Allegro.ogg)). [IMSLP](https://imslp.org/wiki/Piano_Sonata_No.9,_Op.14_No.1_(Beethoven,_Ludwig_van)): Fritz Jank (thu ở São Paulo 15/2/1962), Richter, Claude Helffer (Club National du Disque 1959): "Public Domain" ở Canada, không nhận ở Mỹ; Bradley-Fulgoni, Jumppanen: CC BY-NC-ND |
| Kết quả | **Loại** vì bản thu |

### Đã xét, không đề nghị

- Mozart K. 570 chương 1 (Trinity Grade 8): [IMSLP](https://imslp.org/wiki/Piano_Sonata_No.17,_K.570_(Mozart,_Wolfgang_Amadeus)) chỉ có Jumppanen (NC-ND) và Gilels (bản thu thương mại).
- Mozart K. 332 chương 1: Commons chỉ có bản Bernd Krueger (dựng).
- Beethoven Op. 2 số 1, Op. 14 số 2 (Trinity Grade 8 có "Allegro (1st movt from Sonata in G, …)", N: có lẽ Op. 14 số 2): Commons chỉ có Schnabel 1932; bản Jumppanen của Op. 2 số 1 trên Commons ghi CC BY-SA 3.0 nhưng IMSLP ghi các bản Jumppanen là NC-ND (chưa giải quyết, không dùng).

## 6. Nhạc sau 1900, chặng 7

### Ứng viên 6a (đề nghị): Debussy, *La cathédrale engloutie* (*Préludes* quyển 1, số 10)

| Mục | Nội dung |
|---|---|
| Bản quyền | Debussy mất 1918; Durand 1910. **Đạt** |
| Ấn bản | Durand et Cie., Paris, 1910, số bản in D. & F. 7687, IMSLP ghi `{{FE}}` ([trang IMSLP](https://imslp.org/wiki/Pr%C3%A9ludes,_Livre_1,_CD_125_(Debussy,_Claude)); số chỉ mục bản trọn quyển chưa lấy được từ HTML, lấy khi tải) |
| Nguồn đối chiếu | DCML [`debussy_preludes`](https://github.com/DCMLab/debussy_piano) (CC BY-NC-SA 4.0 theo khảo sát G6: chỉ dùng trên máy). Bản gõ lại trên IMSLP: Ray Alston, *Piano Practical Editions* 2023, trọn quyển, CC BY-SA 4.0; Jakub Kowalewski (số 1, 5, 10), CC BY 3.0. Trích đoạn chép tay từ Durand 1910 |
| Bản thu | [Commons, Ivan Ilić](https://commons.wikimedia.org/wiki/File:La_Cath%C3%A9drale_engloutie_-_Claude_Debussy_-_performed_by_Ivan_Ilic.ogg), thu 4/2006 ở Paris, 325 s; `{{self\|cc-by-3.0}}`, có vé OTRS 2019081610007057. **Phát được**. Lưu ý: IMSLP đăng bản thu cùng bài của Ilić với CC BY-NC-ND 3.0; bản Commons có giấy phép riêng qua OTRS (N: có thể là hai lần thu khác nhau; kiểm khi gắn). Dự phòng: Stefano Ligoratti, CC BY 3.0, IMSLP [#220924](https://imslp.org/wiki/Special:ImagefromIndex/220924) (5:51, chỉ dẫn link). Loại: Monique Haas, Guiomar Novaes, André Watts ("Public Domain" ở Canada), Marcelle Meyer 1956 trên Commons, các bản MIDI |
| Cấp độ | ARSM 6/2024: "Prélude No. 10, 'La cathédrale engloutie'". Henle HN 383: mức 6, nhãn "ABRSM: Piano ARSM". Không có ở Grade nào. `grade: Sau Grade 8`, **chặng 7** |
| Chỗ đứng | Chặng 7, nhóm Thế kỷ 20 (Ấn tượng); bài Thế kỷ 20 đầu tiên của chặng 7. Ghép với `nghe-nhac/debussy-preludes` (trang nghe nêu tên bài ở mục "Nếu bạn muốn chơi": "*Voiles* và *La cathédrale engloutie* đòi bàn đạp tinh…"). Bản ghi nghe chưa có `cap`: link tay (A1) hay mở khóa |

- Slug `debussy-cathedrale-engloutie`; tác giả `debussy`.
- Kỹ năng: hợp âm trải rộng ở nhiều tầng âm lượng, bàn đạp giữ lâu, đọc ba khuông.
- Debussy sẽ có 4 bài học (5 nếu hàng 2 lấy *Golliwogg*): xem câu hỏi 3.

### Ứng viên 6b (thay thế mạnh): Ravel, *Sonatine* (trọn ba chương)

| Mục | Nội dung |
|---|---|
| Bản quyền | Ravel mất 1937; Durand 1905. **Đạt** |
| Ấn bản | Durand & Fils, 1905, D. & F. 6624, `{{FE}}`: IMSLP [#01616](https://imslp.org/wiki/Special:ImagefromIndex/01616) (bản quét màu, in sau) và [#06173](https://imslp.org/wiki/Special:ImagefromIndex/06173) (in lại) ([trang IMSLP](https://imslp.org/wiki/Sonatine_(Ravel,_Maurice))) |
| Nguồn đối chiếu | Ray Alston, bản gõ lại **CC0**, IMSLP [#505747](https://imslp.org/wiki/Special:ImagefromIndex/505747) (PDF; có file nguồn hay không: chưa kiểm (N)) |
| Bản thu | Commons, Irene Posviatovska (Talabira), thu 1/4/2014, nguồn "Lviv Conservatory Cooperation", vé OTRS, `{{cc-by-sa-3.0}}`: [chương 1](https://commons.wikimedia.org/wiki/File:Maurice_Ravel_-_Sonatine_-_1._Mod%C3%A9r%C3%A9.flac) 242 s, chương 2 194 s, chương 3 213 s. **Phát được**. Dự phòng IMSLP: Stefano Ligoratti CC BY 3.0 (ba chương), Max Norman CC BY 3.0 (chương 1). Loại: Meyer 1954, Casadesus 1951, Gieseking 1956 (Commons, bản thu thương mại), Bradley-Fulgoni (NC-ND) |
| Cấp độ | ARSM 6/2024: "Sonatine: complete". `grade: Sau Grade 8`, **chặng 7** |
| Chỗ đứng | Chặng 7, Thế kỷ 20; tác giả đã có (`ravel`, hướng dẫn nghe *Boléro*), chưa có bài học. Trọn một sonatina ba chương: cũng nối mạch sonata ở chặng 7 |

- Slug `ravel-sonatine`.

### Đã xét, không đề nghị

- Prokofiev, Toccata Op. 11: không có trong ARSM 6/2024; [IMSLP](https://imslp.org/wiki/Toccata,_Op.11_(Prokofiev,_Sergey)) không có bản thu; Commons tìm "Prokofiev Toccata" không ra. Loại.
- Poulenc, *Mouvements perpétuels* (ARSM *complete*): Commons tìm không ra bản thu; trang IMSLP chưa đọc phần bản thu (N).
- Debussy, *Les sons et les parfums* (ARSM, Henle 6): Mutopia có ("Prélude 4"); bản thu chưa tra.

## 7. Étude, chặng 6–7

Chặng 7 đã có một étude (*Automne*); bảng "Còn lệch" của kế hoạch ghi chặng 6 trống. Theo quy tắc giáp ranh, mọi étude Op. 10 của Chopin ở chặng 7 (Henle nhãn LRSM), còn *Nouvelle étude* số 2 ở chặng 6 (Trinity Grade 8).

### Ứng viên 7a (đề nghị): Chopin, *Nouvelle étude* số 2 La♭ trưởng (*Trois nouvelles études*, B. 130)

| Mục | Nội dung |
|---|---|
| Bản quyền | Chopin mất 1849; in 1840 trong *Méthode des méthodes* của Moscheles và Fétis (N: năm theo hiểu biết chung), bản Schlesinger [1844]. **Đạt** |
| Ấn bản | Bản in đầu, Maurice Schlesinger, Paris, [1844], M.S. 4102: IMSLP [#399450](https://imslp.org/wiki/Special:ImagefromIndex/399450) ([trang IMSLP](https://imslp.org/wiki/3_Nouvelles_%C3%A9tudes,_B.130_(Chopin,_Fr%C3%A9d%C3%A9ric))). Thay thế: Kullak (Schlesinger 1883), Mikuli, Breitkopf 1880 |
| Nguồn đối chiếu | Mutopia chỉ có số 1 Fa thứ (id 1895). Bản số số 2: chưa tìm (N: `craigsapp/chopin-humdrum-nifc` có thể có, chưa mở). Chép tay từ bản in đầu |
| Bản thu | [Commons, Martha Goldstein](https://commons.wikimedia.org/wiki/File:Frederic_Chopin_-_Etude,_Ab_major_no_opus.ogg), 163 s, CC BY-SA 2.0 (bộ ba bài, trang mô tả ghi "Performed by Martha Goldstein"). **Phát được**. Phải nghe kiểm (bộ Pandora thu đã lâu; đàn và chất lượng chưa biết) |
| Cấp độ | Trinity Grade 8 (Group B số 33, "Nouvelle étude in A♭ (from 3 nouvelles études, B 130)"). ARSM 6/2024: "Any two of the '3 Nouvelles Études'". Henle HN 124: mức 7 (số 1 và 3: mức 6). Có ở Grade 8 nên theo quy tắc: `grade: Grade 8`, **chặng 6** |
| Chỗ đứng | Chặng 6, Lãng mạn; étude đầu tiên ở chặng 6. Trang `nghe-nhac/chopin-etude` đã gọi *Trois nouvelles études* là "cửa vào hợp lý cho étude Chopin" (mục "Nếu bạn muốn chơi"). Chopin thành 8 bài học |

- Slug `chopin-nouvelle-etude-la-giang`; tác giả `chopin`.
- Kỹ năng: ba nốt chồng hai (nhịp 3 chồng 2 giữa giai điệu và đệm), giữ giai điệu hát trên hình đệm đều.

### Ứng viên 7b: Chopin, Étude Op. 10 số 3 Mi trưởng

| Mục | Nội dung |
|---|---|
| Bản quyền | **Đạt** |
| Ấn bản | [IMSLP Études Op. 10](https://imslp.org/wiki/%C3%89tudes,_Op.10_(Chopin,_Fr%C3%A9d%C3%A9ric)): nhiều bản in thế kỷ 19 (chưa chọn số chỉ mục) |
| Nguồn đối chiếu | Mutopia, kern: chưa tra (N) |
| Bản thu | Commons, Edward Neeman (dự án Musopen "Set Chopin Free", khoảng 2014): [số 3](https://commons.wikimedia.org/wiki/File:Chopin_-_12_%C3%89tudes,_Op._10_-_No._3_in_E_major_%27Tristesse%27_(Edward_Neeman).flac), 276 s, `{{PD-author\|Musopen}}`; và eldüendesüarez, CC BY-SA 4.0, 257 s. **Phát được** |
| Cấp độ | Không có ở Grade nào, không có trong ARSM. Henle HN 124: mức 7, nhãn "ABRSM: Piano LRSM". `grade: Sau Grade 8`, **chặng 7** |
| Chỗ đứng | Chặng 7; ghép với `nghe-nhac/chopin-etude` (Op. 10 số 3 và 12). Chặng 7 đã có *Automne* |

- Số 12 (*Cách mạng*): Henle 8, LRSM; bản thu Neeman (PD), eldüendesüarez (CC BY-SA 4.0), Goldstein (CC BY-SA 2.0). Khó hơn số 3.
- Thay thế không phải Chopin: Moszkowski, Étude Op. 72 số 5 ([Commons, Jason M. C. Han](https://commons.wikimedia.org/wiki/File:M._Moszkowsky_Etude_(Op.72_No.5)_played_by_Jixun_Han_(Jason)_for_piano_teaching.wav), CC BY-SA 4.0, 103 s, bản dạy học; cấp chưa tra). Các bản Moszkowski Op. 91 của "Kaila Rochelle" trên Commons ghi rõ dựng qua PianoTeq từ đàn số: nhạc dựng, loại. Cramer: Commons chỉ có hai bản dạy học khoảng 60 s của Jason M. C. Han. Không đề nghị.

## 8. Tác giả mới, giọng có dấu giáng, chặng 4 (để sau)

### Ứng viên 8a (đề nghị): Handel, Sarabande (chủ đề và hai biến tấu), Suite Rê thứ HWV 437

| Mục | Nội dung |
|---|---|
| Bản quyền | Handel mất 1759. **Đạt** |
| Ấn bản | Bản in đầu John Walsh, London, khoảng 1732, số 490: IMSLP [#110998](https://imslp.org/wiki/Special:ImagefromIndex/110998). Thay thế: Chrysander, *Händel-Gesellschaft* Bd. 2, 1858: [#402661](https://imslp.org/wiki/Special:ImagefromIndex/402661) ([trang IMSLP](https://imslp.org/wiki/Suite_in_D_minor,_HWV_437_(Handel,_George_Frideric))) |
| Nguồn đối chiếu | Không có bản số mở đã kiểm (bản gõ lại trên IMSLP: Fabio Sagner CC BY 3.0, PDF). Chép tay |
| Bản thu | [Commons, Constantin Stephan, harpsichord](https://commons.wikimedia.org/wiki/File:Handel_-_Suite_Vol._2_No._4_in_D_minor_HWV_437_(Constantin_Stephan).oga), trọn suite 485 s, 30/11/2019, `{{self\|cc-by-sa-4.0}}`. **Phát được** (mốc theo đoạn Sarabande trong file). Lưu ý: IMSLP đăng bản thu của cùng người với CC BY-NC 3.0; bản Commons tự đăng với CC BY-SA 4.0. Loại: Edward Cree trên Commons (trang mô tả: "performed on a laptop organ synthesiser"), bản đàn accordion, bản dựng MIDI |
| Cấp độ | Không có trong ABRSM 2025–2028, Trinity đã đọc. Ước lượng `Grade 5` (N), **chặng 4** |
| Chỗ đứng | Chặng 4, Baroque; tác giả mới với bài học (`handel` đã có trong `nha-soan-nhac.yml`); giọng một dấu giáng |

### Ứng viên 8b: Bach, Invention số 8 Fa trưởng BWV 779

| Mục | Nội dung |
|---|---|
| Bản quyền, ấn bản | Như hàng 3 |
| Nguồn đối chiếu | Mutopia (id 61 theo bảng tìm kiếm (N)) |
| Bản thu | Kolodin, CC BY-SA 4.0, IMSLP (N: #837875): chỉ dẫn link. Commons "on piano" là bản dựng từ MIDI; "Strolling Strings – US Air Force Band" là bản dàn dây (PD, không phải piano) |
| Cấp độ | ABRSM Grade 5 (2025–2026, 2027–2028); Henle 4, nhãn Grade 5. `Grade 5`, **chặng 4** |
| Chỗ đứng | Không phải tác giả mới; nếu hàng 3 lấy Invention số 14 thì thêm một Invention nữa là trùng mạch |

## 9. Nhịp kép, chặng 3 (để sau): không có ứng viên đạt

- Burgmüller, *La chasse* Op. 100 số 9: Henle HN 1726 mức 2; không có trong ABRSM 2025–2028, Trinity. **Không có bản thu được nhận**: [IMSLP Op. 100](https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)) chỉ có số 14 (Teo Vincent, CC BY-NC-SA) và số 19 (Mississippi College, CC BY-SA 4.0; Kolodin, CC BY-SA 4.0); Commons tìm "Burgmüller La chasse", "Burgmuller chasse" không ra. Mutopia có bản số. **Loại.**
- Hướng khác (N, chưa kiểm): bài 6/8 khác ở Grade 3, như Schumann *Jägerliedchen* Op. 68 số 7 (vướng `cap` với `schumann-album`). Burgmüller *Berceuse* (hàng 4) nếu ở 6/8 thì đã đưa nhịp kép xuống chặng 4.

## 10. Schubert, Brahms ở chặng giữa (để sau)

### Ứng viên 10a (đề nghị): Schubert, *Moment musical* D. 780 số 3 Fa thứ

| Mục | Nội dung |
|---|---|
| Bản quyền | Schubert mất 1828. **Đạt** |
| Ấn bản | *Franz Schuberts Werke* Serie XI, Breitkopf & Härtel 1888 (biên tập Julius Epstein): IMSLP [#53594](https://imslp.org/wiki/Special:ImagefromIndex/53594) ([trang IMSLP](https://imslp.org/wiki/Moments_musicaux,_D.780_(Schubert,_Franz))) |
| Nguồn đối chiếu | Bản gõ lại số 3 của Drew Weymouth trên IMSLP [#285383](https://imslp.org/wiki/Special:ImagefromIndex/285383) (giấy phép chưa đọc (N)). Không thấy trên Mutopia. Chép tay |
| Bản thu | Harald Vetter, CC BY 4.0, IMSLP [#456648](https://imslp.org/wiki/Special:ImagefromIndex/456648), 2:18, đăng 22/1/2017: **chỉ dẫn link**. Loại: Commons *Moments Musicaux opus 94-3 audio.ogg* (trang mô tả: "synthetisch erzeugter Klavierklang"), Bernd Krueger (dựng), Serkin ("Public Domain", bản thu thương mại), Brett Bachus (NC; bản chuyển soạn của Godowsky), Kolodin (chỉ số 4–6) |
| Cấp độ | ABRSM Grade 6 cả 2025–2026 và 2027–2028; Henle HN 375 mức 5, nhãn "ABRSM: Piano Grade 6". `Grade 6`, **chặng 5** |
| Chỗ đứng | Chặng 5, Lãng mạn sớm; bài Schubert dưới chặng 7 đầu tiên. Có dòng ở chặng 5 của `piano/tac-pham-theo-cap` |

### Ứng viên 10b: Brahms, Valse La♭ trưởng Op. 39 số 15

| Mục | Nội dung |
|---|---|
| Bản quyền | Brahms mất 1897. **Đạt** |
| Ấn bản | [IMSLP Op. 39](https://imslp.org/wiki/16_Waltzes,_Op.39_(Brahms,_Johannes)): chưa chọn bản (N) |
| Nguồn đối chiếu | Chưa tra (N) |
| Bản thu | [Commons, eldüendesüarez](https://commons.wikimedia.org/wiki/File:Brahms_-_Waltz_in_A-flat_Op-39_No-15_(Piano_Performance_by_eld%C3%BCendes%C3%BCarez).wav), 94 s, 2/11/2023, `{{cc-by-sa-4.0}}`. **Phát được** |
| Cấp độ | Không có trong ABRSM, Trinity đã đọc. Henle HN 1286: mức 6 (bản gốc; Henle có bản giản lược riêng HN 1287). Ước lượng `Grade 7` (N), tức chặng 6, không phải chặng 5 như dòng của `piano/tac-pham-theo-cap` |
| Chỗ đứng | Brahms chưa có bài học. Kém 10a ở bằng chứng cấp; hơn ở bản thu |

## 11. Nhạc sau 1900, chặng 4 (để sau)

### Ứng viên 11a (đề nghị): Granados, *Dedicatoria* (*Cuentos de la juventud* Op. 1 số 1)

Đã khảo sát ở G6 (lô A, thay thế 1). Đọc lại 04/12/2026:

| Mục | Nội dung |
|---|---|
| Bản quyền | Granados mất 1916. IMSLP ghi năm sáng tác "1906?"; G6 ghi in 1910. Bản Llobet không ghi năm [1914]. **Đạt** |
| Ấn bản | Musical Emporium de Viuda de J. M. Llobet, Barcelona, [1914], J.M.LL. 36: IMSLP [#567312](https://imslp.org/wiki/Special:ImagefromIndex/567312). Nhà xuất bản lần đầu: vẫn chưa kiểm được |
| Nguồn đối chiếu | **Đổi so với G6** (G6 ghi "không có"): bản gõ lại số 1 *Dedicatoria* của Brett Powley, CC BY-SA 3.0, IMSLP [#197772](https://imslp.org/wiki/Special:ImagefromIndex/197772) (PDF; so được nốt với bản in) |
| Bản thu | Chris Breemer, **CC0**, IMSLP [#937398](https://imslp.org/wiki/Special:ImagefromIndex/937398), một file 18:36 cho cả mười bài, đăng 18/10/2024: **chỉ dẫn link** (mốc theo vị trí số 1 trong file). Không đổi. Loại: bản "Instrumentos virtuales (Staffpad)" (dựng). Commons: không có |
| Cấp độ | ABRSM Grade 4 (số 1) và Grade 5 (số 9 *La huérfana*), **cả 2025–2026 và 2027–2028**. Không đổi. `Grade 4`, **chặng 4** |
| Chỗ đứng | Chặng 4, nhóm Thế kỷ 20 theo năm (phong cách gần Lãng mạn) |

- Thay thế: *La huérfana* số 9 (Grade 5, chặng 4), cùng bản thu. Granados, *Vals poético* số 3 (ABRSM Grade 6, 2027–2028): chưa tra năm in và bản thu.
- Các ứng viên Thế kỷ 20 khác ở Grade 4–5 trong ABRSM: Prokofiev *Musiques d'enfants* Op. 65 (in 1935: còn bảo hộ ở Mỹ), Bartók *For Children* số 38 (khảo sát G6: không có bản thu).

## 12. Bài thật cho chặng 1: không có ứng viên đạt đủ

Chặng 1 là "trước Grade 1" (`src/data/cap-do.yml`), tức ABRSM, Trinity Initial Grade hay RCM Preparatory.

| Ứng viên | Cấp | Bản thu | Kết quả |
|---|---|---|---|
| Dân ca Việt Nam (lượt 11 của lộ trình) | – | Commons, danh mục ["Songs of Vietnam"](https://commons.wikimedia.org/wiki/Category:Songs_of_Vietnam), ["Music of Vietnam"](https://commons.wikimedia.org/wiki/Category:Music_of_Vietnam): không có bản piano nào (chỉ một bản hát trống quân). Chưa tìm được bản ghi chép hết bảo hộ | **Loại** (cả hai điều kiện của giao việc đều không có) |
| Reinagle, *24 Short and Easy Pieces* Op. 1 số 9 Allegretto | **ABRSM Initial (2025–2026, 2027–2028) và Trinity Initial** | [IMSLP](https://imslp.org/wiki/24_Short_and_Easy_Pieces_for_Keyboard,_Op.1_(Reinagle,_Alexander)): không có bản thu; Commons: không có | **Loại** (bằng chứng cấp tốt nhất, nhưng không có bản thu) |
| Türk, *120 Handstücke* | Trinity Initial "Spring Song"; ABRSM, Trinity Grade 1 *Arioso*; RCM: *The Lively Boy* (Preparatory A), *A Carefree Fellow*, *Children's Ballad* (Preparatory B), *Contentment* (Level 2) | [IMSLP](https://imslp.org/wiki/120_Handst%C3%BCcke_f%C3%BCr_angehende_Klavierspieler_(T%C3%BCrk,_Daniel_Gottlob)): Dimitrios Kapanidis, CC BY 3.0, bảy bài ("11 Melancholy", "15 Contentment", 19, 21, 25, 40, 42; IMSLP gắn thẻ "numbers do not match numbers in either volume"); Mississippi College (NC). Commons: không có | **Loại**: bài có bản thu không trùng bài có bằng chứng chặng 1; *Contentment* là RCM Level 2 (chặng 2) |
| Gurlitt, *Anfangs-Stunden* Op. 117 | Số 15 *The Chase*: ABRSM Grade 1 (cả hai kỳ), tức chặng 2 | [IMSLP](https://imslp.org/wiki/Anfangs-Stunden,_Op.117_(Gurlitt,_Cornelius)): chỉ số 13 (Mississippi College, CC BY-NC-SA) | **Loại** |
| Gurlitt, *Das kleine Konzert* số 2 *Dance* | ABRSM Initial (cả hai kỳ) | [IMSLP](https://imslp.org/wiki/Das_kleine_Konzert_(Gurlitt,_Cornelius)): không có bản thu | **Loại** |
| Beyer, *Vorschule im Klavierspiel* Op. 101 số 62 | Không có (ABRSM Initial 2025–2026 có số 39 của cùng tập) | Ramón León Egea, CC BY-SA 4.0, IMSLP (đăng 2/7/2025): chỉ dẫn link | **Có điều kiện** (dưới) |

### Ứng viên có điều kiện: Beyer, Op. 101 số 62 *Allegro moderato*

| Mục | Nội dung |
|---|---|
| Bản quyền | Beyer mất 1863; in lần đầu 1850, Schott, Mainz, số 10139 ([IMSLP](https://imslp.org/wiki/Vorschule_im_Klavierspiel,_Op.101_(Beyer,_Ferdinand))). **Đạt** |
| Ấn bản | Edition Peters 1895, biên tập Adolf Ruthardt (mất 1934), số 8033 (số chỉ mục chưa lấy). Bản Schott 1850 không có trên IMSLP |
| Nguồn đối chiếu | Không có bản số. Chép tay |
| Bản thu | Ramón León Egea, piano, CC BY-SA 4.0, IMSLP: chỉ dẫn link (số chỉ mục chưa lấy) |
| Cấp độ | Không có bằng chứng cho số 62. Số 39 ở ABRSM Initial (2025–2026); tập có 106 bài "in 2 stages" (IMSLP). Ước lượng "trước Grade 1" (N): yếu |
| Chỗ đứng | Chặng 1, Lãng mạn (theo năm). Tác giả mới (`beyer` chưa có trong `nha-soan-nhac.yml`: phải thêm bản ghi tác giả có hồ sơ). Bài đầu tiên của chặng 1 có hộp tác phẩm |

- Slug (nếu duyệt) `beyer-op101-62`. Đề nghị: **không làm** cho tới khi có bằng chứng cấp hay chủ repo nhận ước lượng; phần (a) của P5 (nút "Tôi đang tập bài này" cho các bài của `piano/10-bai-dau-tien`) đã cho chặng 1 chỗ ghi bài đang tập mà không cần bài mới.

## 13. Nhà soạn nhạc nữ, chặng 3–5 (hàng mới, có điều kiện)

| Ứng viên | Cấp | Bản thu | Kết quả |
|---|---|---|---|
| Chaminade, *Pièce romantique* Op. 9 số 1 | pianosyllabus.com PS 6 ([trang](https://pianosyllabus.com/x-detail.php?ref=879209722)); không có trong ABRSM, Trinity | Takashi Sato, CC BY 3.0, IMSLP [#99442](https://imslp.org/wiki/Special:ImagefromIndex/99442), 2:03 | **Đạt, cấp ước lượng** |
| Chaminade, *Gavotte* Op. 123 số 5 | ABRSM Grade 5 (cả hai kỳ) | [IMSLP Op. 123](https://imslp.org/wiki/Album_des_enfants_-_1%C3%A8re_s%C3%A9rie,_Op.123_(Chaminade,_C%C3%A9cile)): chỉ "Synthesized MIDI" | Loại |
| Farrenc, Étude Op. 50 số 1 (số 10) | ABRSM Grade 5 2027–2028 (Trinity Grade 4) | Không có (IMSLP, Commons) | Loại |
| Hensel, *Mélodie* Op. 4 số 2; *Bagatelle* Fa trưởng | ABRSM Grade 7; Grade 6 (2025–2026) | [IMSLP Op. 4](https://imslp.org/wiki/3_M%C3%A9lodies,_Op.4_(Hensel,_Fanny)): không có bản thu; Commons: không thấy | Loại |
| Bonis, *Album pour les tout-petits* Op. 103; *Interlude* Op. 38 | ABRSM Grade 2–3 (Op. 103), Grade 6 (Op. 38, 2025–2026); Trinity Grade 1–2 | [IMSLP Op. 103](https://imslp.org/wiki/Album_pour_les_tout-petits,_Op.103_(Bonis,_Mel)): không có; Commons: không thấy | Loại |

### Chaminade, *Pièce romantique* Op. 9 số 1

| Mục | Nội dung |
|---|---|
| Bản quyền | Chaminade mất 1944; in 1880. **Đạt** |
| Ấn bản | **Đổi so với G6** (G6: "chưa kiểm được bản quét bản in đầu"): [IMSLP](https://imslp.org/wiki/2_Piano_Pieces,_Op.9_(Chaminade,_C%C3%A9cile)) có bản Durand, Schœnewerk et Cie., Paris, không ghi năm [1880], D. S. & Cie. 2818 (cả hai bài Op. 9), và bản in trong phụ trương nhạc của *L'Illustration* 14/8/1897 |
| Nguồn đối chiếu | Không có bản số. Chép tay |
| Bản thu | Takashi Sato, CC BY 3.0, IMSLP #99442 (2:03; đăng 19/4/2011): **chỉ dẫn link**. Không đổi so với G6 |
| Cấp độ | Chỉ pianosyllabus PS 6. Ước lượng `Grade 6`, **chặng 5** (yếu, như G6) |
| Chỗ đứng | Chặng 5 (chưa có nhà soạn nhạc nữ dưới chặng 6). Chaminade đã có hai bài (chặng 6, 7) |

- Slug `chaminade-piece-romantique`. Đề nghị thêm **hàng 13** vào "Danh sách nối mạch" nếu chủ repo nhận bằng chứng cấp ước lượng; xếp sau hàng 7.

## File chủ repo cần tải (vào `../opus-zero/_imslp/`)

Cho các bài đề nghị viết trước (hàng 1–7). Bản thu Commons, bản số Mutopia, GitHub tải tự động được, không cần ở đây.

| Hàng | Bài | File | Link |
|---|---|---|---|
| 1 | *Pathétique* | Bản Eder [1800] hay Breitkopf 1862 (như khảo sát đợt 4) | https://imslp.org/wiki/Special:ImagefromIndex/50958 ; https://imslp.org/wiki/Special:ImagefromIndex/243128 |
| 2 | Bartók Sonatina | Bản quét Rózsavölgyi R. és Tsa. 3953 (xem trang bìa, dòng ©, năm) | https://imslp.org/wiki/Sonatina,_Sz.55_(Bart%C3%B3k,_B%C3%A9la) (số chỉ mục lấy khi tải) |
| 2 (dự phòng) | *Golliwogg's Cakewalk* | Durand 1908 | https://imslp.org/wiki/Children%27s_Corner,_CD_119_(Debussy,_Claude) |
| 3 | Invention số 14 | Bach-Gesellschaft Bd. 3 (N: #396133) | https://imslp.org/wiki/Special:ImagefromIndex/396133 |
| 3 (dự phòng) | Invention số 13 | Bản thu Kolodin | https://imslp.org/wiki/Special:ImagefromIndex/837876 |
| 4 | *Berceuse* Op. 109 số 7 | Litolff [1905] | https://imslp.org/wiki/Special:ImagefromIndex/283546 |
| 4 | *Berceuse* | Bản thu Kolodin (dự phòng, để so độ trọn với bản Commons) | https://imslp.org/wiki/Special:ImagefromIndex/837095 |
| 5 | K. 330 | Bản in đầu Artaria [1784] | https://imslp.org/wiki/Special:ImagefromIndex/292670 |
| 6 | *La cathédrale engloutie* | Durand 1910, D. & F. 7687 (bản trọn quyển, `{{FE}}`) | https://imslp.org/wiki/Pr%C3%A9ludes,_Livre_1,_CD_125_(Debussy,_Claude) (số chỉ mục lấy khi tải) |
| 6 (thay thế) | Ravel *Sonatine* | Durand 1905 | https://imslp.org/wiki/Special:ImagefromIndex/06173 |
| 7 | *Nouvelle étude* số 2 | Bản in đầu Schlesinger [1844] | https://imslp.org/wiki/Special:ImagefromIndex/399450 |

Hàng 8–13 (để sau): Walsh [#110998](https://imslp.org/wiki/Special:ImagefromIndex/110998); BGA Schubert [#53594](https://imslp.org/wiki/Special:ImagefromIndex/53594) và bản thu Vetter [#456648](https://imslp.org/wiki/Special:ImagefromIndex/456648); Granados Llobet [#567312](https://imslp.org/wiki/Special:ImagefromIndex/567312), Powley [#197772](https://imslp.org/wiki/Special:ImagefromIndex/197772), Breemer [#937398](https://imslp.org/wiki/Special:ImagefromIndex/937398) (G6 đã ghi; tải đủ ngày 16/11/2026 theo lộ trình mục 9 (N: kiểm trong `_imslp/`)); Chaminade Sato [#99442](https://imslp.org/wiki/Special:ImagefromIndex/99442) (đã ghi ở G6).

## Chỗ chưa chắc

1. Bartók Sonatina: IMSLP nay ghi bản 3953 là bản in đầu 1919, trái với khảo sát G6 (dựa trên Henle: bản đầu 3929, bản 3953 là bản sửa). Cần xem bản quét và bình chú Henle trước khi dùng làm ấn bản trích đoạn.
2. Bốn bản thu phát được phải nghe kiểm trước khi viết: Pitman *Pathétique* chương 1 (trọn tới coda?), Jason M. C. Han Invention số 14 (bản thu tại nhà), BastienM *Berceuse* (85 s, có trọn bài?), Martha Goldstein *Nouvelle étude* (chất lượng).
3. Ivan Ilić *La cathédrale engloutie*: Commons CC BY 3.0 qua OTRS, IMSLP CC BY-NC-ND cho bản thu cùng người. Dùng bản Commons (giấy phép có vé); nếu là cùng một file thì hỏi lại hay dùng Ligoratti (chỉ dẫn link).
4. Bùi Nguyễn Triệu Tường K. 330: mẫu trên Commons là CC BY-SA 3.0, link kèm và IMSLP là CC BY 3.0. Cả hai đều nhận; `ban_thu` ghi theo mẫu Commons.
5. Cấp ước lượng: K. 330 (Henle 6, không có đề cương), Handel Sarabande, Brahms Op. 39 số 15, Chaminade Op. 9 số 1, Beyer số 62.
6. Luật bản thu Mỹ trước 1972 (lý do loại các bản "Public Domain" của IMSLP): theo hiểu biết chung, chưa mở văn bản luật lần này (N).
7. Số id Mutopia của các Invention đọc từ bảng tìm kiếm theo thứ tự, chưa mở trang từng bài (N).

## Chủ repo đã duyệt (04/12/2026)

1. Hàng 2: Sonatina của Bartók, chương 1, nếu bản quét xác nhận bản 3953 là bản in đầu 1919; không thì Debussy, *Golliwogg's Cakewalk*.
2. Hàng 3: Invention số 14 BWV 785, nhận bản thu thu tại nhà nếu nghe kiểm đạt (không sai nốt, tiếng nghe được); không đạt thì Invention số 13.
3. Hàng 6: Ravel, *Sonatine* (không chọn *La cathédrale engloutie*, để Debussy không lên 4–5 bài học).
4. Hàng 7: Chopin, *Nouvelle étude* số 2 La♭ trưởng, chặng 6.
5. Ghép với hướng dẫn nghe đã khóa: cách A1 cho mọi bài (bản ghi riêng không `cap`, link viết tay, không mở khóa); link ngược thêm khi các trang ấy được rà lại.
6. Hàng 9 và 12: "không có ứng viên đạt"; không nhận Beyer.
7. Hàng 13 (Chaminade): chưa thêm, giữ làm dự phòng.
8. Ba bản ghi lệch nhãn theo P10 (`schubert-impromptu-sol-giang`, `chopin-fantaisie-impromptu`, `liszt-liebestraum`): sửa ở phần 15.
9. Các hàng còn lại theo bảng đề nghị. Phạm vi viết trước mắt như quyết định ngày 04/12/2026 ở `plans/ben-vung/ra-soat-2026-12.md`: hàng 1–7 (hàng 12 không có bài đạt); hàng 8, 10, 11 để sau.

Kiểm ngày 04/12/2026:

- Bản quét Sonatina của Bartók đã có ở `../opus-zero/_imslp/IMSLP893630-PMLP03799-Bartok-Sz55-Sonatina.pdf`: bìa ghi "Copyright 1919 by Rózsavölgyi & C°, Budapest"; trang 3 (chương 1, *Dudások*) ghi "Copyright 1919 by Rózsavölgyi & C° Budapest - Leipzig" và số bản in "R. és T^sa 3953". Khớp điều kiện của hàng 2: dùng Sonatina. Còn ngờ (N): bản in sau có thể giữ dòng © 1919; lúc viết bài, đối chiếu chương 1 với bình chú Henle HN 1401 về chỗ khác giữa bản 1919 và bản sửa.
- Chủ repo đã tải vào `../opus-zero/_imslp/`: `IMSLP396133` (Bach-Gesellschaft Bd. 3, BWV 772–786), `IMSLP283546` (Burgmüller Op. 109, Litolff), `IMSLP837095` (bản thu Kolodin *Berceuse*; tên đuôi `.mp3` nhưng là file MPEG-4/M4A, 93,8 s), `IMSLP06173` (Ravel *Sonatine*, Durand), `IMSLP399450` (Chopin, *Nouvelle étude*, bản BnF). Đã có từ trước: `IMSLP50958`, `IMSLP243128`, `IMSLP994456` (*Pathétique*), `IMSLP292670` (K. 330), `IMSLP252526` (*Children's Corner*).

Nghe kiểm (chủ repo, 04/12/2026): cả bốn bản thu đạt (Pitman *Pathétique* chương 1, Jason M. C. Han Invention số 14, BastienM *Berceuse*, Martha Goldstein *Nouvelle étude*). Hàng 3 dùng Invention số 14. Trước khi viết từng bài: đọc lại giấy phép. Thứ tự: sau phần 15 và 17 (cột "Cần trước" của phần 22).

## Câu hỏi chủ repo phải duyệt

1. Duyệt danh sách đề nghị cho hàng 1–7: *Pathétique* trọn (1), Sonatina của Bartók hay *Golliwogg's Cakewalk* (2), Invention số 14 hay số 13 (3), *Berceuse* Op. 109 (4), K. 330 chương 1 (5), *La cathédrale engloutie* hay *Sonatine* của Ravel (6), *Nouvelle étude* số 2 ở chặng 6 hay Op. 10 số 3 ở chặng 7 (7).
2. Hàng 3: nhận bản thu tại nhà của một giáo viên (Invention số 14, phát được, ABRSM Grade 6) hay chọn số 13 (bản thu Kolodin chỉ dẫn link, cấp ước lượng, đã có dòng ở `piano/tac-pham-theo-cap`)?
3. Debussy: nếu hàng 6 chọn *La cathédrale engloutie* thì Debussy có 4 bài học (5 nếu hàng 2 lấy *Golliwogg*). Chọn Ravel *Sonatine* ở hàng 6 để giảm, đổi lại không ghép được với hướng dẫn nghe đã có?
4. Hàng 7: đặt étude ở chặng 6 (*Nouvelle étude*, lấp chặng 6 trống) thay cho chặng 7 như bảng của kế hoạch; cập nhật bảng "Sau khi làm hết 12 hàng" theo?
5. `cap` với hướng dẫn nghe đã khóa (`bartok-sonatina`, `debussy-preludes`, `chopin-etude`): cách A1 (link tay, không mở khóa) như hàng 1, hay mở khóa bản ghi nghe để trỏ `cap`?
6. Hàng 9 và 12 ghi "không có ứng viên đạt (04/12)" ở cột Kết quả, hay chờ chủ repo tìm thêm bản thu (Reinagle Op. 1 số 9 có bằng chứng Initial ở cả ABRSM và Trinity; *La chasse*)? Nhận Beyer Op. 101 số 62 với cấp ước lượng không?
7. Thêm hàng 13 (Chaminade *Pièce romantique*, chặng 5, cấp ước lượng)?
8. Quy tắc giáp ranh ở `plans/ben-vung/them-tac-pham.md` mục 1 chỉ ra ba bản ghi lệch nhãn (`schubert-impromptu-sol-giang`, `chopin-fantaisie-impromptu`, `liszt-liebestraum`: có bằng chứng diploma nhưng ghi "Grade 8 trở lên"). Sửa nhãn ở phần 15 không (quyết định 3.1)?

## Nguồn bị chặn hay chưa kiểm

- Trang Henle *Children's Corner* (thử `https://www.henle.de/Childrens-Corner/HN-382`) không ra trang tác phẩm; mức 6 lấy theo khảo sát G6. Trang Henle *Sonatine* của Ravel không tìm được qua tìm kiếm henle.de.
- Mutopia chỉ tra qua bảng tìm kiếm (10 kết quả mỗi trang); chưa mở trang từng bài.
- abrsm.org: file PDF tải được; không mở trang HTML.
- pianosyllabus.com: chỉ mở trang *Pièce romantique*.

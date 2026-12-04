---
title: 11. Hợp âm bảy và thể đảo
description: "Hợp âm không phải lúc nào cũng có nốt gốc ở dưới cùng. Nốt nằm ở bè trầm (thấp nhất) quyết định thể của hợp âm:"
---

## Thể đảo của hợp âm ba

Hợp âm không phải lúc nào cũng có nốt gốc ở dưới cùng. Nốt nằm ở **bè trầm** (thấp nhất) quyết định **thể** của hợp âm:

| Thể | Nốt ở bè trầm | Ví dụ Đô trưởng | Ký hiệu số | Ký hiệu hợp âm |
|---|---|---|---|---|
| Thể gốc | Nốt gốc | Đô – Mi – Sol | (không ghi) | C |
| Đảo 1 | Nốt ba | Mi – Sol – Đô | 6 | C/E |
| Đảo 2 | Nốt năm | Sol – Đô – Mi | 6/4 | C/G |

```abc
X:1
T:Đô trưởng: thể gốc, đảo 1, đảo 2
L:1/4
M:3/2
Q:1/4=80
K:C
[CEG]2 [EGc]2 [Gce]2 |]
```

Các con số "6" và "6/4" đến từ **bè trầm số** (figured bass) thời Baroque: chúng ghi các quãng tính từ nốt trầm. Ký hiệu kiểu C/E (hợp âm C, bè trầm Mi) thuộc hệ ký hiệu hợp âm của jazz và nhạc pop.

Ba thể của Đô trưởng trên phím đàn: nhãn dưới phím ghi nốt gốc, nốt ba, nốt năm; ngoặc ghi quãng tính từ nốt trầm mà con số ghi lại (6 ở đảo 1; 6 và 4 ở đảo 2).

Thể gốc: Đô – Mi – Sol.

::cong-cu{ten="piano" range="C4-E5" play="chord" notes="C4 E4 G4" nhan="C4:nốt_gốc E4:nốt_ba G4:nốt_năm"}

Đảo 1: Mi – Sol – Đô.

::cong-cu{ten="piano" range="C4-E5" play="chord" notes="E4 G4 C5" nhan="E4:nốt_ba G4:nốt_năm C5:nốt_gốc" ngoac="E4-C5:quãng_6"}

Đảo 2: Sol – Đô – Mi.

::cong-cu{ten="piano" range="C4-E5" play="chord" notes="G4 C5 E5" nhan="G4:nốt_năm C5:nốt_gốc E5:nốt_ba" ngoac="G4-C5:quãng_4 G4-E5:quãng_6"}

Thể đảo không đổi **tên** hợp âm (nốt gốc vẫn là nốt gốc), chỉ đổi nốt ở bè trầm. Thể đảo 2 được xử lý đặc biệt: nốt năm ở bè trầm tạo quãng 4 nghịch với bè trầm. Dạng thường gặp là **6/4 kết**, trang trí cho hợp âm V ở chỗ kết.

## Hợp âm bảy

Chồng thêm một quãng 3 lên hợp âm ba, ta được **hợp âm bảy**: bốn nốt, nốt trên cùng cách nốt gốc quãng 7.

| Loại | Cấu tạo | Ví dụ | Ký hiệu | Thường gặp ở |
|---|---|---|---|---|
| Bảy trưởng | Hợp âm trưởng + 7 trưởng | Đô – Mi – Sol – Si | Cmaj7 | I, IV trong giọng trưởng |
| **Bảy át** | Hợp âm trưởng + 7 thứ | Sol – Si – Rê – Fa | G7 | **V7** |
| Bảy thứ | Hợp âm thứ + 7 thứ | Rê – Fa – La – Đô | Dm7 | ii, iii, vi |
| Bảy nửa giảm | Hợp âm giảm + 7 thứ | Si – Rê – Fa – La | Bø7 | vii trong giọng trưởng |
| Bảy giảm | Hợp âm giảm + 7 giảm | Si – Rê – Fa – La♭ | B°7 | vii trong giọng thứ |

```abc
X:1
T:5 loại hợp âm bảy
L:1/4
M:4/4
Q:1/4=80
K:C
[CEGB]4 | [G,B,DF]4 | [DFAc]4 | [B,DFA]4 | [B,DF_A]4 |]
```

## Hợp âm bảy át (V7)

Hợp âm bảy át được xây trên **bậc 5** và có hai nốt "muốn đi tiếp":

- **Cảm âm** (Si trong Đô trưởng) muốn đi **lên** nửa cung về chủ âm Đô.
- **Nốt bảy** (Fa) muốn đi **xuống** về Mi.

Si và Fa cách nhau một **tritone**, một quãng nghịch cần được giải quyết. Khi chúng giải quyết về Đô và Mi, ta nghe cảm giác "về nhà":

```abc
X:1
T:V7 giải quyết về I trong Đô trưởng
L:1/2
M:2/2
Q:1/2=60
K:C
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [B,DF]2 | [CE]2 |]
[V:LH] G,2 | C,2 |]
```

## Thể đảo của hợp âm bảy

Hợp âm bảy có 4 nốt nên có **ba thể đảo**:

| Thể | Bè trầm | Ký hiệu số |
|---|---|---|
| Thể gốc | Nốt gốc | 7 |
| Đảo 1 | Nốt ba | 6/5 |
| Đảo 2 | Nốt năm | 4/3 |
| Đảo 3 | Nốt bảy | 4/2 (hoặc 2) |

:::tip[Trên phím đàn]
Thể đảo giúp tay di chuyển ít: từ Đô–Mi–Sol sang Đô–Fa–La hay Si–Fa–Sol chỉ cần dời một hai ngón. Ngón bấm cho từng thể đảo ở hai tay: [Hợp âm, hợp âm rải và hình đệm](/opus/piano/hop-am-rai/).
:::

## Bài tập

1. Viết hợp âm Fa trưởng ở đảo 1. Nốt nào ở bè trầm?
2. Trong Rê trưởng, hợp âm V7 gồm những nốt nào?
3. Trên [bàn phím piano](/opus/luyen-tap/ban-phim/), chọn "Hợp âm bảy át" và nghe trên nhiều nốt gốc khác nhau.

<details>
<summary>Đáp án</summary>

1. La – Đô – Fa. Nốt **La** (nốt ba) ở bè trầm.
2. Bậc V của Rê trưởng là La: **La – Đô♯ – Mi – Sol** (A7).

</details>

:::tip[Luyện tập kèm theo]
[Nhận biết hợp âm](/opus/luyen-tai/nghe-hop-am/#luyen-voi-cong-cu) bộ hợp âm bảy, và [xây hợp âm](/opus/luyen-tap/xay-hop-am/) bài "Hợp âm bảy".
:::

```abc
X:4
T:Khuông cho câu hỏi 1
L:1/4
M:4/4
Q:1/4=80
K:C
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [CF]4 |]
[V:LH] A,4 |]
```

```quiz
? Hợp âm ở khuông ngay trên là hợp âm gì, ở thể nào?
+ Fa trưởng, đảo 1
- La thứ, thể gốc
- Fa trưởng, đảo 2
> Ba nốt La, Đô, Fa xếp chồng quãng 3 thành Fa – La – Đô: Fa trưởng. Nốt ở bè trầm là La, nốt ba của hợp âm, nên đây là đảo 1 (F/A, số 6).
? Hợp âm bảy át được xây trên bậc nào?
- Bậc 1
- Bậc 4
+ Bậc 5
> Ví dụ G7 trong Đô trưởng.
? Hai nốt nào trong G7 tạo thành tritone?
+ Si và Fa
- Sol và Rê
- Rê và Fa
> Si – Fa cách nhau 6 nửa cung.
? Ký hiệu 6/4 nghĩa là gì?
- Hợp âm bảy thể gốc
- Hợp âm ba đảo 1
+ Hợp âm ba đảo 2
> Nốt năm ở bè trầm: các quãng tính từ bè trầm là 6 và 4.
```

## Nguồn

- *Open Music Theory*: [Triads](https://viva.pressbooks.pub/openmusictheory/chapter/triads/); [Intervals](https://viva.pressbooks.pub/openmusictheory/chapter/intervals/); [Introduction to Harmony, Cadences, and Phrase Endings](https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-harmony/); [Inversion](https://viva.pressbooks.pub/openmusictheory/chapter/inversion/); [Figured Bass and Roman Numerals with Figures](https://viva.pressbooks.pub/openmusictheory/chapter/figured-bass/); [Chord Symbols](https://viva.pressbooks.pub/openmusictheory/chapter/chord-symbols/); [Seventh Chords](https://viva.pressbooks.pub/openmusictheory/chapter/seventh-chords/); [6/4 Chords as Forms of Prolongation](https://viva.pressbooks.pub/openmusictheory/chapter/64-chords-as-prolongations/); [Introduction to Species Counterpoint](https://viva.pressbooks.pub/openmusictheory/chapter/species-counterpoint/).
- Andre Mount, *Fundamentals, Function, and Form*: chương [13. Triads](https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/13-triads/), [18. Seventh Chords](https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/18-seventh-chords/), [19. The Dominant Seventh Chord](https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/19-the-dominant-seventh-chord/) và [21. Figured Bass](https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/21-figured-bass/).
- Xem [tài liệu tham khảo](/opus/tai-lieu-tham-khao/).

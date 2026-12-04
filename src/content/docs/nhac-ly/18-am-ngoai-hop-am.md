---
title: 18. Âm ngoài hợp âm
description: Nếu giai điệu chỉ dùng các nốt thuộc hợp âm đang vang, nó sẽ cứng như bài tập rải hợp âm. Các nốt không thuộc hợp âm làm giai điệu mềm mại, tạo căng thẳng rồi…
---

Nếu giai điệu chỉ dùng các nốt thuộc hợp âm đang vang, nó sẽ cứng như bài tập rải hợp âm. Các nốt **không thuộc hợp âm** làm giai điệu mềm mại, tạo căng thẳng rồi giải tỏa. Chúng được gọi là **âm ngoài hợp âm** (non-chord tones), và mỗi loại có một "hành vi" riêng.

## Các loại chính

| Tên | Đến bằng | Rời bằng | Ví dụ trên hợp âm C |
|---|---|---|---|
| **Nốt lướt** (passing tone) | Bước liền | Bước liền, **cùng hướng** | Đô – **Rê** – Mi |
| **Nốt thêu** (neighbor tone) | Bước liền | Bước liền, **quay lại** | Mi – **Fa** – Mi |
| **Nốt treo** (suspension) | Giữ nguyên từ hợp âm trước | Bước liền **xuống** | Fa (giữ từ F) – xuống Mi |
| **Nốt dựa** (appoggiatura) | **Nhảy** đến, ở phách mạnh | Bước liền | **Rê** (nhảy tới) – Đô |
| **Nốt đón trước** (anticipation) | Không có quy định | Giữ nguyên sang hợp âm sau | Nốt của hợp âm sau vang lên sớm |
| **Âm nền** (pedal point) | Một nốt **giữ dài** ở bè trầm | Trong khi hợp âm bên trên thay đổi | Sol giữ ở bè trầm qua nhiều hợp âm |

::hinh{ten="am-ngoai"}

## Nghe từng loại

**Nốt lướt** (bè trầm giữ hợp âm Đô trưởng, giai điệu đi qua Rê và Fa):

```abc
X:1
L:1/8
M:4/4
Q:1/4=80
%%score (V1 V2)
V:V1
V:V2 clef=bass
K:C
[V:V1] c2 d2 e2 f2 | g8 |]
[V:V2] [C,G,]8 | [C,G,]8 |]
```

Rê và Fa không thuộc hợp âm Đô (Đô – Mi – Sol); chúng **nối** các nốt hợp âm theo một hướng đi lên.

**Nốt treo 4–3**: nốt Fa của hợp âm G7 được **giữ lại** khi bè trầm đã chuyển sang Đô, tạo nghịch tai, rồi **rơi xuống** Mi.

```abc
X:2
T:Treo 4–3: Fa giữ lại rồi xuống Mi
L:1/4
M:4/4
Q:1/4=60
K:C
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [DFB]2 [FGc]2- | [FGc] [EGc]3 |]
[V:LH] G,2 C,2- | C, C,3 |]
```

**Nốt dựa**: giai điệu nhảy tới một nốt ngoài hợp âm ở phách mạnh, rồi bước về nốt hợp âm, giống một tiếng thở dài.

```abc
X:3
T:Nốt dựa: nhảy tới Rê ở phách mạnh, rồi bước về Đô
L:1/4
M:4/4
Q:1/4=60
%%score (V1 V2)
V:V1
V:V2 clef=bass
K:C
[V:V1] G4 | d2 c2 |]
[V:V2] [C,E,G,]4 | [C,E,G,]4 |]
```

Rê không thuộc hợp âm Đô trưởng; nó rơi vào phách 1 của ô thứ hai bằng một bước nhảy từ Sol, rồi bước xuống Đô ngay sau đó.

**Nốt đón trước**: một nốt của hợp âm *sắp tới* vang lên sớm, rồi giữ nguyên khi hợp âm mới đến.

```abc
X:4
T:Nốt đón trước: nốt Đô vang lên sớm trên nền Sol7, rồi ở lại
L:1/4
M:4/4
Q:1/4=60
%%score (V1 V2)
V:V1
V:V2 clef=bass
K:C
[V:V1] B2 c2 | c4 |]
[V:V2] [G,,D,F,B,]4 | [C,,E,G,C]4 |]
```

Nốt Đô xuất hiện từ giữa ô đầu, khi hòa âm vẫn là Sol7 (lúc đó nó là âm ngoài hợp âm), rồi ngân dài thành nốt chủ âm khi hợp âm Đô trưởng đến.

**Âm nền**: bạn đã nghe ở [Bach *Prelude cung Đô trưởng*](/opus/piano/tac-pham/bach-prelude-do/), nơi nốt Sol giữ ở bè trầm qua nhiều ô nhịp gần cuối.

## Vì sao quan trọng khi nghe nhạc?

Nốt treo và nốt dựa rơi vào phách mạnh: ở đó chúng nghe nghịch tai với hợp âm, rồi giải quyết bằng một bước liền. Khi bạn nghe một hòa âm "nhói lên" rồi tan ra, rất có thể đó là một nốt treo hay nốt dựa.

:::tip[Trên phím đàn]
Tay trái giữ Đô – Sol, tay phải chơi Đô – Rê – Mi (nốt lướt) rồi Mi – Fa – Mi (nốt thêu): nghe nốt ngoài hợp âm chạm vào nền rồi đi tiếp. Rồi chơi ví dụ nốt treo 4–3 ở trên: tay phải giữ Fa khi tay trái đổi từ Sol xuống Đô, nghe chỗ nghịch, rồi mới thả Fa xuống Mi.
:::

## Bài tập viết

1. Trên hợp âm Sol trưởng (Sol – Si – Rê), viết một giai điệu 5 nốt có một nốt lướt và một nốt thêu.
2. Trong chuỗi Mi – Fa – Mi trên hợp âm Đô, nốt Fa là loại gì?
3. Trong chuỗi Đô – Rê – Mi trên hợp âm Đô, nốt Rê là loại gì?

<details>
<summary>Đáp án</summary>

1. Ví dụ: Sol – **La** – Si – **Đô** – Si (La là nốt lướt, Đô là nốt thêu).
2. Nốt thêu.
3. Nốt lướt.

</details>

```abc
X:5
T:Khuông cho câu hỏi 1
L:1/4
M:4/4
Q:1/4=72
K:G
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] d2 c2 | B4 |]
[V:LH] [G,,D,G,]4 | [G,,D,G,]4 |]
```

```quiz
? Ở khuông ngay trên, bè trầm giữ hợp âm Sol trưởng. Nốt duy nhất của giai điệu không thuộc hợp âm ấy là loại âm ngoài hợp âm nào?
+ Nốt lướt
- Nốt thêu
- Nốt dựa
> Giai điệu Rê – Đô – Si. Đô không thuộc Sol trưởng (Sol – Si – Rê); nó đến bằng bước liền xuống từ Rê và đi tiếp xuống Si, cùng hướng: nốt lướt.
? Nốt lướt được rời bằng cách nào?
+ Bước liền, cùng hướng với lúc đến
- Bước liền, quay lại nốt cũ
- Nhảy quãng
> Nó "lướt" giữa hai nốt hợp âm.
? Nốt treo được chuẩn bị như thế nào?
+ Giữ nguyên từ hợp âm trước
- Nhảy tới từ xa
- Vang lên sớm trước hợp âm
> Sau đó nó giải quyết bằng bước liền xuống.
? Âm nền (pedal point) là gì?
+ Một nốt giữ dài trong khi hợp âm thay đổi
- Nốt được nhấn bằng bàn đạp piano
- Nốt cao nhất của giai điệu
> Thường ở bè trầm: âm nền át, âm nền chủ.
```

## Nguồn

- *Open Music Theory*: [Embellishing Tones](https://viva.pressbooks.pub/openmusictheory/chapter/embellishing-tones/).
- Sierra College, *Equipping the Musical Ear*: [13.06 Suspensions](https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/13%3A_Melodic_Embellishments/13.06%3A_Suspensions). *The Oxford Dictionary of Music* (qua encyclopedia.com): [appoggiatura](https://www.encyclopedia.com/arts/dictionaries-thesauruses-pictures-and-press-releases/appoggiatura).
- Bach, *Prelude cung Đô trưởng*, BWV 846: [bản Mutopia](https://www.mutopiaproject.org/ftp/BachJS/BWV846/wtk1-prelude1/wtk1-prelude1.ly).
- Xem [tài liệu tham khảo](/opus/tai-lieu-tham-khao/).

---
title: 19. Át phụ và chuyển giọng
description: 'Ở bài 12, hợp âm V kéo mạnh về I. Bài này mở rộng ý tưởng đó: mọi hợp âm ba trưởng hay thứ trong giọng đều có thể có một "hợp âm V của riêng nó"…'
---

Ở [bài 12](/opus/nhac-ly/12-hoa-am-chuc-nang/), hợp âm V kéo mạnh về I. Bài này mở rộng ý tưởng đó: **mọi hợp âm ba trưởng hay thứ** trong giọng đều có thể có một "hợp âm V của riêng nó", và từ đó âm nhạc có thể **chuyển hẳn sang giọng mới**.

## Át phụ

Lấy hợp âm **V của Sol trưởng** (là Rê trưởng, D) và chèn nó trước hợp âm G trong một bản nhạc ở Đô trưởng. Hợp âm D chứa **Fa♯**, nốt không có trong Đô trưởng, nhưng nó đóng vai **cảm âm tạm thời** kéo lên Sol. Ta gọi D là **át phụ** của V, ký hiệu **V/V** (đọc: "năm của năm").

```abc
X:1
T:I – V7/V – V – I trong Đô trưởng (D7 là át phụ của G)
L:1/2
M:4/2
Q:1/2=60
K:C
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [EGc] [D^Fc] [DGB] [EGc] |]
[V:LH] C, D, G, C, |]
```

Tương tự, có thể có **V/ii, V/iii, V/IV, V/vi**: hợp âm át của bất kỳ hợp âm trưởng hoặc thứ nào trong giọng.

| Át phụ | Trong Đô trưởng | Dẫn đến | Nốt "lạ" |
|---|---|---|---|
| V/V | D hoặc D7 | G | Fa♯ |
| V/vi | E hoặc E7 | Am | Sol♯ |
| V/ii | A hoặc A7 | Dm | Đô♯ |
| V/IV | C7 | F | Si♭ |

Ngoài hợp âm V, **hợp âm vii°** (hoặc vii°7) cũng có thể làm "át phụ": hợp âm **cảm âm phụ**. Ví dụ **vii°/V** trong Đô trưởng là Fa♯ – La – Đô (hoặc Fa♯ – La – Đô – Mi♭, hợp âm bảy giảm), dẫn về G vì Fa♯ là cảm âm của Sol.

**Mẹo nhận ra át phụ:** khi thấy một **dấu hóa bất thường** xuất hiện rồi biến mất ngay, đặc biệt là một nốt thăng đi lên nửa cung, rất có thể đó là cảm âm của một át phụ.

Át phụ làm hợp âm đích được **"chủ âm hóa" tạm thời** (tonicization): trong một khoảnh khắc, G nghe như chủ âm, rồi nhạc vẫn ở Đô trưởng.

## Chuyển giọng

Khi giọng mới được **khẳng định đủ lâu**, thường bằng một kết ở giọng mới, ta nói bản nhạc đã **chuyển giọng** (modulation).

### Giọng gần

Các giọng **chỉ khác 0–1 dấu hóa** là giọng gần, chuyển qua lại rất tự nhiên. Với Đô trưởng, các giọng gần là: Sol trưởng (giọng át), Fa trưởng (giọng hạ át), La thứ (song song), Mi thứ, Rê thứ. Trên [vòng quãng năm](/opus/luyen-tap/hoa-bieu/#vong-quang-nam), chúng nằm sát Đô trưởng: Fa trưởng và Sol trưởng ở hai bên Đô trưởng, Rê thứ và Mi thứ ở hai bên La thứ.

### Chuyển giọng qua hợp âm chung

Một cách thường dùng, mượt hơn đổi giọng đột ngột: tìm một hợp âm **thuộc cả hai giọng** làm "bản lề" (pivot chord).

Ví dụ Đô trưởng → Sol trưởng: hợp âm **Am** là vi của Đô trưởng và cũng là ii của Sol trưởng.

```abc
X:1
T:Đô trưởng → Sol trưởng qua hợp âm chung Am
L:1/2
M:4/2
Q:1/2=66
K:C
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [EGc] [FAc] [EAc] [D^FA] | [DGB]4 |]
[V:LH] C, F, A, D, | G,4 |]
```

Đọc theo hai giọng:

| Hợp âm | C | F | **Am** | D | G |
|---|---|---|---|---|---|
| Đô trưởng | I | IV | **vi** | | |
| Sol trưởng | | | **ii** | V | I |

### Chuyển giọng trực tiếp

Đôi khi nhạc đổi giọng **đột ngột**, không cần bản lề, thường ở chỗ bắt đầu câu mới. Ví dụ trong nhạc cổ điển: đầu phần phát triển của [Mozart Giao hưởng số 40](/opus/nghe-nhac/mozart-40/) chuyển đột ngột sang Fa♯ thứ, một giọng xa giọng chính.

## Bản đồ giọng gần

::hinh{ten="keymap"}

## Chuyển giọng trong hình thức sonata

Trong hình thức sonata, phần trình bày **chuyển sang giọng át** (hoặc giọng trưởng song song nếu ở giọng thứ) cho chủ đề 2, tạo xung đột giữa hai giọng; phần tái hiện đưa chủ đề 2 **về giọng chính**, giải quyết xung đột đó.

:::tip[Trên phím đàn]
Chơi I – V7/V – V – I như ví dụ đầu bài (tay trái nốt trầm, tay phải ba nốt), rồi ở Sol trưởng (G – A7 – D – G) và Fa trưởng (F – G7 – C – F). Ở hợp âm V7/V, để ý ngón chơi cảm âm tạm thời (Fa♯ trong Đô trưởng) đi lên nửa cung, còn ngón chơi nốt bảy (Đô) đi xuống.
:::

## Bài tập viết

1. Trong Sol trưởng, V/V là hợp âm gì? Nó chứa nốt "lạ" nào?
2. Tìm một hợp âm chung giữa Đô trưởng và Fa trưởng.
3. Nghe chương 1 [Mozart Giao hưởng số 40](/opus/nghe-nhac/mozart-40/): giọng của chủ đề 2 ở phần trình bày là gì?

<details>
<summary>Đáp án</summary>

1. A (La – Đô♯ – Mi), nốt lạ là Đô♯, cảm âm tạm thời của Rê.
2. Ví dụ Dm (ii của Đô trưởng, vi của Fa trưởng), hoặc C (I của Đô, V của Fa), hoặc F (IV của Đô, I của Fa).
3. Si♭ trưởng, giọng trưởng song song của Sol thứ.

</details>

```abc
X:3
T:Khuông cho câu hỏi 1 (Fa trưởng)
L:1/2
M:4/2
Q:1/2=60
K:F
%%score {RH LH}
V:RH clef=treble
V:LH clef=bass
[V:RH] [Acf] [G=Bf] [Gce] [Acf] |]
[V:LH] F,, G,, C, F,, |]
```

```quiz
? Khuông ngay trên ở Fa trưởng. Hợp âm thứ hai là gì?
+ V7/V, át phụ dẫn về C
- V7 của Fa trưởng
- ii (Sol thứ)
> Sol – Si♮ – Fa là G7 (thiếu nốt Rê). Si♮ không có trong Fa trưởng (hóa biểu có Si♭); nó là cảm âm tạm thời đi lên Đô, nên G7 là át phụ của C (V của Fa trưởng): V7/V.
? Dấu hiệu thường gặp của át phụ trên bản nhạc là gì?
+ Một dấu hóa bất thường xuất hiện rồi biến mất ngay
- Hóa biểu thay đổi
- Số chỉ nhịp thay đổi
> Thường là cảm âm tạm thời.
? Hợp âm Am thuộc những giọng nào sau đây?
+ Cả Đô trưởng (vi) và Sol trưởng (ii)
- Chỉ La thứ
- Chỉ Đô trưởng
> Đó là hợp âm chung để chuyển giọng.
? Giọng nào là giọng gần của Đô trưởng?
+ Sol trưởng
- Mi trưởng
- Fa♯ trưởng
> Chỉ khác một dấu hóa.
```

## Nguồn

- *Open Music Theory*: [Introduction to Harmony, Cadences, and Phrase Endings](https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-harmony/); [Tonicization](https://viva.pressbooks.pub/openmusictheory/chapter/tonicization/); [Extended Tonicization and Modulation to Closely Related Keys](https://viva.pressbooks.pub/openmusictheory/chapter/extended-tonicization-and-modulation-to-closely-related-keys/); [Sonata Form](https://viva.pressbooks.pub/openmusictheory/chapter/sonata-form/).
- San Francisco Conservatory of Music, [Sonata form developments](https://sfcm.edu/sites/default/files/sfcm-theory/analysis_lectures/18_sonata_form_devo/sonata_form_developments.pdf). Hollywood Bowl, [Symphony No. 40 in G Minor, K. 550](https://www.hollywoodbowl.com/works/symphony-no-40-in-g-minor-k-550). Indianapolis Symphony Orchestra, [lời giới thiệu Giao hưởng số 40 của Mozart](https://www.indianapolissymphony.org/backstage/program-notes/mozart-symphony-no-40/).
- Xem [tài liệu tham khảo](/opus/tai-lieu-tham-khao/).

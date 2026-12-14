# 模組四：雜訊與傳輸的物理學
## 法拉第定律與傳輸線——別讓你的線變成天線

> **課程設計理念**：本模組從理論轉向實戰。前三個模組教你理解訊號，這個模組教你**保護訊號**。我們將學習如何對抗 60 Hz 電源雜訊、如何避免訊號在傳輸過程中損失，以及濾波器的隱藏代價。

---

## 導論：別讓你的線變成天線

### 一個熟悉的噩夢

你花了三個小時把 tetrode 降到完美位置，終於看到漂亮的 Spike。你興奮地準備開始記錄——

然後你看到這個：

```
    理想訊號                    實際訊號
    
    ▁▁▁╱╲▁▁▁                   ～～╱╲～～～
                               ～～～～～～～
    乾淨的 Spike                淹沒在 60 Hz 裡
```

那個無所不在的 **60 Hz 嗡嗡聲**（在台灣和日本部分地區是 50 Hz）。

或者更糟——你的訊號振幅莫名其妙地變小了，Spike 從 100 µV 變成 30 µV，彷彿有什麼東西在「吃掉」你的訊號。

### 兩個核心問題

本模組要解決的兩個問題：

| 問題 | 症狀 | 物理根源 |
|------|------|----------|
| **電磁干擾（EMI）** | 60/50 Hz 嗡嗡聲 | 法拉第定律 |
| **訊號損失** | 振幅衰減、波形失真 | 阻抗不匹配 |

### 本模組的兩條黃金法則

> **法則一：最小化迴路面積**
> 
> 你的纜線圍成的面積越大，捕捉到的電磁雜訊越多。

> **法則二：匹配阻抗**
> 
> 阻抗不匹配 = 訊號反射 = 訊號損失。

接下來四天，我們將把這兩條法則從口訣變成直覺。

---

## Day 1：迴路是敵人（法拉第定律）

**閱讀材料**：Griffiths, *Introduction to Electrodynamics*, Chapter 7.2; Feynman Lectures Vol II, Chapter 17

### 一個改變世界的實驗

1831 年，麥可·法拉第（Michael Faraday）發現了一個驚人的現象：

**變化的磁場會產生電動勢（EMF）。**

這個發現催生了發電機、變壓器，以及——我們實驗室裡的 60 Hz 噩夢。

### 法拉第定律的核心公式

$$\mathcal{E} = -\frac{d\Phi_B}{dt}$$

其中：
- $\mathcal{E}$：感應電動勢（Induced EMF），單位伏特（V）
- $\Phi_B = \int \vec{B} \cdot d\vec{A}$：磁通量（Magnetic Flux）
- $\frac{d\Phi_B}{dt}$：磁通量的變化率

**白話翻譯**：穿過一個迴路的磁場變化越快、面積越大，產生的電壓就越大。

### 你的纜線迴路：一張捕魚的網

現在讓我們把這個物理學帶回實驗室。

想像你的記錄纜線和接地線在空間中形成一個迴路：

```
           電源線（60 Hz 交流電）
                 ║
                 ║  ← 產生 60 Hz 振盪的磁場
                 ║
         ~~~~~~~~║~~~~~~~~
        ↗        ↓        ↖
       ↗    磁力線穿過     ↖
      ↗                    ↖
    ┌──────────────────────────┐
    │                          │
    │     你的纜線迴路          │  ← 面積 = A
    │                          │
    └──────────────────────────┘
           訊號線 ─── 接地線
```

每一條交流電線都在周圍產生振盪的磁場。這些磁力線會「穿過」你的纜線迴路。

**你的迴路就像一張網，而磁力線就是魚。**

網越大（迴路面積 $A$ 越大），捕到的魚（感應電壓）越多。

### 量化感應雜訊

讓我們估算一下這個效應有多嚴重。

假設：
- 電源線產生的磁場：$B \approx 1$ µT（微弱，但存在）
- 迴路面積：$A = 100$ cm² $= 0.01$ m²（很常見的纜線佈局）
- 頻率：$f = 60$ Hz

感應電動勢的量級：

$$\mathcal{E} \approx 2\pi f \cdot B \cdot A \approx 2\pi \times 60 \times 10^{-6} \times 0.01 \approx 4 \text{ µV}$$

4 µV 看起來不多？但記住：

- 你的 Spike 可能只有 50-100 µV
- 這個雜訊是**持續不斷**的 60 Hz 正弦波
- 如果迴路面積更大，或離電源線更近，可能達到 **數十甚至上百 µV**

### 導師提點：現場示範

這是一個非常有教育意義的示範實驗：

1. 把示波器接上一條沒有接任何東西的 BNC 纜線
2. 把纜線捲成一個大圈
3. 觀察示波器上的 60 Hz 波形

```
    纜線捲成大圈                  纜線拉直
    
         ╭───╮                    ════════
        │     │                   
        │  👁  │                   幾乎沒有
        │     │                   60 Hz
         ╰───╯
    
    巨大的 60 Hz！
```

然後把纜線拉直（減小迴路面積），看 60 Hz 神奇地消失。

**這就是法拉第定律的現場證明。**

### Day 1 檢核點

- [ ] 我能用自己的話解釋法拉第定律嗎？
- [ ] 我理解為什麼「迴路面積」是關鍵因素嗎？
- [ ] 我能做「捲纜線」的示範實驗嗎？

---

## Day 2：雙絞線的智慧

**閱讀材料**：實務應用日，延伸法拉第定律的概念

### 核心問題：如何消除磁通量？

從 Day 1 我們知道：

$$\mathcal{E} \propto A \quad \text{（感應電壓正比於迴路面積）}$$

最直接的解法是「把迴路面積縮到最小」。但在實驗室裡，你的纜線總要從 headstage 連到放大器，距離可能有一公尺。

怎麼辦？

### 雙絞線（Twisted Pair）的魔法

答案是**不要消除面積，而是消除淨磁通量**。

想像你把訊號線和接地線絞在一起：

```
    未絞合的纜線              雙絞線
    
    ═══════════════          ╱╲╱╲╱╲╱╲╱╲
    ───────────────          ╲╱╲╱╲╱╲╱╲╱
    
    一個大迴路                很多小迴路，方向交替
```

每一次絞合都創造一個小迴路。關鍵在於：**相鄰的迴路方向相反**。

### 磁通量抵消的原理

讓我們仔細看這個抵消是怎麼發生的：

```
         磁場 B（垂直紙面向外）
              ⊙ ⊙ ⊙ ⊙ ⊙ ⊙
    
    ─────╱╲─────╱╲─────╱╲─────
        ╱  ╲   ╱  ╲   ╱  ╲
       ╱ +A ╲ ╱ -A ╲ ╱ +A ╲
      ╱      ╳      ╳      ╲
         迴路1   迴路2   迴路3
    
    迴路1：磁通量 = +Φ（感應 EMF 向右）
    迴路2：磁通量 = -Φ（感應 EMF 向左）
    迴路3：磁通量 = +Φ（感應 EMF 向右）
    
    總和：+Φ - Φ + Φ - Φ + ... ≈ 0
```

因為相鄰迴路的「繞向」相反，它們捕捉到的磁通量**符號相反**。

如果絞合夠密、夠均勻：

$$\Phi_{\text{total}} = \sum_i \Phi_i \approx 0$$

**淨磁通量為零 → 感應電壓為零 → 60 Hz 雜訊消失！**

### 為什麼 Headstage Tether 必須是雙絞線

現在你明白為什麼商業化的神經記錄系統（如 Open Ephys、Intan）的 headstage 纜線都是雙絞線或同軸設計了。

```
    ┌─────────┐          雙絞線纜線          ┌─────────┐
    │         │    ╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲    │         │
    │Headstage│────╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱────│Amplifier│
    │         │                            │         │
    └─────────┘                            └─────────┘
          ↑                                      ↑
       電極端                                 放大器端
```

如果你自己焊接纜線，**一定要絞合訊號線和接地線**。

經驗法則：每公分至少絞合 1-2 次（每公尺 100-200 次絞合）。

### 同軸電纜：另一種解法

同軸電纜（Coaxial Cable）用不同的方式解決問題：

```
    同軸電纜截面
    
         ┌─────────────┐
         │  外導體      │  ← 接地/屏蔽
         │  ┌───────┐  │
         │  │絕緣層 │  │
         │  │ ┌───┐ │  │
         │  │ │芯線│ │  │  ← 訊號
         │  │ └───┘ │  │
         │  └───────┘  │
         └─────────────┘
```

外導體形成一個**法拉第籠（Faraday Cage）**，阻擋外部磁場進入。

但同軸電纜較硬、較重，對於自由活動的小動物實驗，雙絞線通常是更好的選擇。

### Day 2 檢核點

- [ ] 我能解釋雙絞線如何抵消磁通量嗎？
- [ ] 我理解為什麼相鄰迴路的磁通量符號相反嗎？
- [ ] 我知道如何檢查/製作合格的 headstage 纜線嗎？

---

## Day 3：纜線是彈簧（傳輸線理論）

**閱讀材料**：Cheng, *Field and Wave Electromagnetics*, Chapter 9; Feynman Lectures Vol II, Chapter 22

### 認知轉換：纜線不是電線

到目前為止，你可能把纜線想像成「訊號從一端瞬間傳到另一端」的理想導體。

**這是錯的。**

在高頻（或長距離）情況下，纜線表現得像一個**分布式電路**——一連串的電感和電容。

### 傳輸線的等效電路模型

想像把你的纜線切成很多小段，每一段都有：

```
    L     L     L     L     L
    ┌─⊏⊐─┬─⊏⊐─┬─⊏⊐─┬─⊏⊐─┬─⊏⊐─┐
    │     │     │     │     │     │
    ═     ═     ═     ═     ═     ═  ← C（對地電容）
    │     │     │     │     │     │
    └─────┴─────┴─────┴─────┴─────┘
    
    L = 單位長度電感
    C = 單位長度電容
```

訊號沿著這條「LC 鏈」傳播，就像波沿著彈簧傳播一樣。

### 特性阻抗：纜線的「個性」

每條傳輸線都有一個固有屬性叫做**特性阻抗（Characteristic Impedance）**：

$$Z_0 = \sqrt{\frac{L}{C}}$$

對於常見的同軸電纜，$Z_0$ 通常是 **50 Ω** 或 **75 Ω**。

**這個數字告訴你**：如果你想讓訊號「無損」地通過這條纜線，兩端的阻抗都應該等於 $Z_0$。

### 阻抗不匹配 = 反射

這是本節最重要的概念。

當訊號從一個阻抗區域進入另一個阻抗區域時，如果兩邊阻抗不同，**部分訊號會被反射回來**。

```
    阻抗匹配                      阻抗不匹配
    
    Z₁ = Z₂                       Z₁ ≠ Z₂
    
    ───→───→───→               ───→───→──┐
                                          │
    訊號完全通過                    ←──←──←─┘
                                   反射波！
```

反射係數（Reflection Coefficient）：

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

- 如果 $Z_1 = Z_2$：$\Gamma = 0$，沒有反射
- 如果 $Z_2 \gg Z_1$（開路）：$\Gamma \approx +1$，全反射
- 如果 $Z_2 \ll Z_1$（短路）：$\Gamma \approx -1$，全反射（反相）

### 類比：丟球與接球

想像你把球丟向不同的目標：

| 目標 | 類比 | 結果 |
|------|------|------|
| 牆壁 | 阻抗不匹配（開路）| 球彈回來 |
| 網子 | 阻抗匹配 | 球被吸收 |
| 黏土 | 阻抗匹配（有損耗）| 球停住，能量消散 |

**你的訊號需要被「網子」接住，而不是被「牆壁」彈回。**

### 為什麼 Headstage 至關重要

現在讓我們把這個理論連回神經記錄：

```
    電極      Headstage       纜線        放大器
    
    高阻抗  →  阻抗轉換  →   低阻抗  →   低阻抗
    ~1 MΩ      (緩衝器)       ~50 Ω       ~50 Ω
                  ↑
             這是關鍵！
```

你的電極阻抗很高（可能 100 kΩ - 1 MΩ）。

如果你直接把高阻抗電極接到低阻抗纜線，會發生什麼？

$$\Gamma = \frac{50 - 10^6}{50 + 10^6} \approx -1 \quad \text{（幾乎全反射！）}$$

**Headstage 的核心功能**就是做**阻抗轉換**：

- 輸入端：高輸入阻抗（~TΩ），匹配電極
- 輸出端：低輸出阻抗（~Ω），驅動纜線

這就是為什麼你不能跳過 headstage 直接把電極接到放大器。

### Day 3 檢核點

- [ ] 我能畫出傳輸線的等效電路模型嗎？
- [ ] 我理解「阻抗不匹配導致反射」的概念嗎？
- [ ] 我能解釋 headstage 為什麼是必要的嗎？

---

## Day 4：濾波器的隱藏代價

**閱讀材料**：Feynman Lectures Vol II, Chapter 22; 訊號處理基礎

### 濾波器：必要之惡

在神經記錄中，我們幾乎總是會對訊號做濾波：

- **高通濾波（High-pass Filter）**：300 Hz，去除慢漂移和 LFP
- **低通濾波（Low-pass Filter）**：6000 Hz，去除高頻雜訊
- **帶通濾波（Band-pass Filter）**：300-6000 Hz，只保留 Spike 頻段

這些濾波器讓你的數據變得「乾淨」。但它們有代價。

### 代價一：相位偏移（Phase Shift）

這是最常被忽略的問題。

**任何濾波器都會對訊號產生相位偏移**，而且偏移量隨頻率變化。

```
    原始訊號
    ────╱╲────────────────────
    
    濾波後訊號
    ──────╱╲──────────────────
           ↑
        延遲了！
```

對於一個典型的 300 Hz 高通濾波器（二階 Butterworth）：

| 頻率 | 相位偏移 | 時間延遲 |
|------|----------|----------|
| 300 Hz | ~90° | ~0.8 ms |
| 1 kHz | ~18° | ~0.05 ms |
| 3 kHz | ~6° | ~0.006 ms |

**問題**：不同頻率成分延遲不同 → **波形失真**。

### 視覺化：保鏢的類比

想像濾波器是一個夜店保鏢（Bouncer）：

```
              夜店入口
                 │
         ┌───────┴───────┐
         │               │
    低頻  │    🚫 停！    │  高頻
    訊號  │               │  訊號
         │   保鏢檢查中   │
         └───────────────┘
                 │
                 ↓
            
    低頻：完全擋住
    中頻：等一下才能進（延遲）
    高頻：快速通過
```

保鏡不只是「讓高頻通過」——他還會**讓它們排隊等待不同時間**。

### 代價二：邊緣效應

濾波器在頻率邊界附近的行為不是「全通」或「全擋」，而是漸變的：

```
    增益
     │
   1 │─────────╲
     │          ╲
 0.5 │           ╲
     │            ╲
   0 │─────────────╲────────→ 頻率
              300 Hz
              (截止頻率)
```

這意味著：

- 300 Hz 的訊號被衰減到原來的 ~70%（-3 dB）
- 200 Hz 的訊號被衰減更多
- 400 Hz 的訊號幾乎不受影響

**如果你的 Spike 有顯著的低頻成分，濾波後波形會改變。**

### 對 Spike Sorting 的影響

這對 Spike 分析有實際影響：

1. **Spike 波形的絕對形狀**被濾波器改變了
2. 不同實驗室用不同濾波器設定，**波形不能直接比較**
3. Spike 時間戳可能有 **亞毫秒級的偏移**

### 解法：零相位濾波（離線處理）

如果你在做離線分析，可以用**零相位濾波（Zero-phase Filtering）**：

```python
# MATLAB: filtfilt() 
# Python: scipy.signal.filtfilt()

# 原理：正向濾波一次，再反向濾波一次
# 結果：相位偏移抵消，只保留振幅效果
```

但這只能在離線處理時使用——即時記錄無法「往回看」。

### 實務建議

| 情況 | 建議 |
|------|------|
| Spike Sorting | 記錄時用較寬的帶通（如 300-6000 Hz），離線用 filtfilt |
| Spike 時間分析 | 注意濾波器引入的延遲，考慮補償 |
| 跨實驗室比較 | 詳細記錄濾波器參數（類型、階數、截止頻率）|
| LFP 分析 | 相位敏感分析（如 Phase-Amplitude Coupling）要特別小心 |

### Day 4 檢核點

- [ ] 我能解釋濾波器如何導致相位偏移嗎？
- [ ] 我理解「保鏡類比」嗎？
- [ ] 我知道何時該用零相位濾波嗎？

---

## 模組總結：保護你的訊號

### 兩條黃金法則回顧

**法則一：最小化迴路面積**

$$\mathcal{E}_{\text{noise}} = -\frac{d\Phi_B}{dt} \propto A$$

- 使用雙絞線
- 讓訊號線和接地線靠近
- 避免纜線形成大圈

**法則二：匹配阻抗**

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

- 使用 headstage 做阻抗轉換
- 確保纜線兩端阻抗匹配
- 高阻抗電極需要高輸入阻抗的前置放大器

### 故障排除速查表

| 症狀 | 可能原因 | 解法 |
|------|----------|------|
| 60/50 Hz 嗡嗡聲 | 迴路面積太大 | 使用雙絞線、縮小迴路 |
| 訊號振幅太小 | 阻抗不匹配 | 檢查 headstage、纜線連接 |
| Spike 波形怪異 | 濾波器設定不當 | 檢查濾波器參數 |
| 間歇性雜訊 | 接觸不良 | 重新焊接、檢查連接器 |
| 寬頻雜訊增加 | 接地問題 | 單點接地、檢查接地迴路 |

### 四個模組的完整串接

```
Module 1: 電極阻抗
    ↓ 決定雜訊底層
Module 2: 體積傳導
    ↓ 決定訊號強度
Module 3: 單極/偶極
    ↓ 決定空間選擇性
Module 4: 雜訊與傳輸
    ↓ 決定訊號完整性
    ═══════════════
    高品質神經記錄
```

### 最後的導師叮嚀

> 物理學告訴你「為什麼」，工程學告訴你「怎麼做」。
> 
> 這四個模組給了你「為什麼」的框架。
> 
> 但真正的學習發生在你**第一次親手解決 60 Hz 問題**的時候。
> 
> 去實驗室，把纜線捲成圈，看看示波器上的 60 Hz。
> 然後拉直它，看它消失。
> 
> 那一刻，法拉第定律會從公式變成你的直覺。

---

## 延伸閱讀與參考文獻

1. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 7.2: Electromagnetic Induction.

2. Cheng, D. K. (1989). *Field and Wave Electromagnetics* (2nd ed.). Addison-Wesley. Chapter 9: Theory and Applications of Transmission Lines.

3. Feynman, R. P., Leighton, R. B., & Sands, M. (1964). *The Feynman Lectures on Physics, Vol. II*. Addison-Wesley. Chapters 17 & 22.

4. Horowitz, P., & Hill, W. (2015). *The Art of Electronics* (3rd ed.). Cambridge University Press. Chapters 1 & 8.

5. Nelson, M. J., Pouget, P., Bhaktan, B. K., & Gold, J. I. (2008). Neural signal detection with and without spike sorting. *Journal of Neuroscience Methods*, 169(2), 498-506.

6. Quiroga, R. Q. (2007). Spike sorting. *Scholarpedia*, 2(12), 3583.

7. Oppenheim, A. V., & Schafer, R. W. (2009). *Discrete-Time Signal Processing* (3rd ed.). Prentice Hall. Chapter 5: Transform Analysis of LTI Systems.

---
---
---

# Module 4: The Physics of Noise & Transport
## Faraday's Law & Transmission Lines — Don't Let Your Wire Become an Antenna

> **Pedagogical Framework**: This module shifts from theory to tactics. The first three modules taught you how to understand signals; this module teaches you how to **protect them**. We'll learn to combat 60 Hz power line noise, prevent signal loss during transmission, and understand the hidden costs of filtering.

---

## Introduction: Don't Let Your Wire Become an Antenna

### A Familiar Nightmare

You've spent three hours lowering your tetrode to the perfect position. You finally see beautiful Spikes. You're excited to start recording—

Then you see this:

```
    Ideal Signal                   Actual Signal
    
    ▁▁▁╱╲▁▁▁                      ～～╱╲～～～
                                  ～～～～～～～
    Clean Spike                   Drowned in 60 Hz
```

That omnipresent **60 Hz hum** (or 50 Hz in some regions).

Or worse—your signal amplitude mysteriously shrinks, Spikes drop from 100 µV to 30 µV, as if something is "eating" your signal.

### Two Core Problems

This module addresses two problems:

| Problem | Symptom | Physical Root |
|---------|---------|---------------|
| **EMI (Electromagnetic Interference)** | 60/50 Hz hum | Faraday's Law |
| **Signal Loss** | Amplitude attenuation, waveform distortion | Impedance Mismatch |

### The Two Golden Rules of This Module

> **Rule One: Minimize Loop Area**
> 
> The larger the area enclosed by your cables, the more electromagnetic noise you capture.

> **Rule Two: Match Impedance**
> 
> Impedance mismatch = Signal reflection = Signal loss.

Over the next four days, we'll transform these rules from mantras into intuition.

---

## Day 1: The Loop is the Enemy (Faraday's Law)

**Reading**: Griffiths, *Introduction to Electrodynamics*, Chapter 7.2; Feynman Lectures Vol II, Chapter 17

### An Experiment That Changed the World

In 1831, Michael Faraday discovered a stunning phenomenon:

**A changing magnetic field produces an electromotive force (EMF).**

This discovery gave birth to generators, transformers, and—the 60 Hz nightmare in our labs.

### The Core Formula of Faraday's Law

$$\mathcal{E} = -\frac{d\Phi_B}{dt}$$

Where:
- $\mathcal{E}$: Induced EMF, in Volts (V)
- $\Phi_B = \int \vec{B} \cdot d\vec{A}$: Magnetic Flux
- $\frac{d\Phi_B}{dt}$: Rate of change of magnetic flux

**Plain English**: The faster the magnetic field changes and the larger the loop area, the greater the induced voltage.

### Your Cable Loop: A Net Catching Fish

Now let's bring this physics back to the lab.

Imagine your recording cable and ground wire forming a loop in space:

```
           Power Line (60 Hz AC)
                 ║
                 ║  ← Produces 60 Hz oscillating magnetic field
                 ║
         ~~~~~~~~║~~~~~~~~
        ↗        ↓        ↖
       ↗   Field lines    ↖
      ↗    pass through   ↖
    ┌──────────────────────────┐
    │                          │
    │     Your Cable Loop      │  ← Area = A
    │                          │
    └──────────────────────────┘
         Signal ─── Ground
```

Every AC power line produces an oscillating magnetic field around it. These field lines "thread through" your cable loop.

**Your loop is like a net, and the magnetic field lines are fish.**

The bigger the net (loop area $A$), the more fish you catch (induced voltage).

### Quantifying the Induced Noise

Let's estimate how severe this effect can be.

Assumptions:
- Magnetic field from power line: $B \approx 1$ µT (weak, but present)
- Loop area: $A = 100$ cm² $= 0.01$ m² (common cable layout)
- Frequency: $f = 60$ Hz

Order of magnitude for induced EMF:

$$\mathcal{E} \approx 2\pi f \cdot B \cdot A \approx 2\pi \times 60 \times 10^{-6} \times 0.01 \approx 4 \text{ µV}$$

4 µV doesn't sound like much? But remember:

- Your Spike might only be 50-100 µV
- This noise is a **continuous** 60 Hz sine wave
- If the loop area is larger, or you're closer to power lines, it could reach **tens to hundreds of µV**

### Mentor's Tip: Live Demonstration

This is a highly educational demonstration:

1. Connect a BNC cable (with nothing attached) to an oscilloscope
2. Coil the cable into a large loop
3. Observe the 60 Hz waveform on the scope

```
    Cable in Large Loop              Cable Straightened
    
         ╭───╮                       ════════
        │     │                   
        │  👁  │                      Almost no
        │     │                      60 Hz
         ╰───╯
    
    Huge 60 Hz!
```

Then straighten the cable (reducing loop area) and watch the 60 Hz magically disappear.

**This is live proof of Faraday's Law.**

### Day 1 Checkpoint

- [ ] Can I explain Faraday's Law in my own words?
- [ ] Do I understand why "loop area" is the key factor?
- [ ] Can I perform the "coiled cable" demonstration?

---

## Day 2: The Wisdom of Twisted Pairs

**Reading**: Practical application day, extending Faraday's Law concepts

### Core Question: How Do We Cancel Magnetic Flux?

From Day 1 we know:

$$\mathcal{E} \propto A \quad \text{(Induced voltage is proportional to loop area)}$$

The most direct solution is to "shrink the loop area to minimum." But in the lab, your cable has to run from headstage to amplifier—possibly a meter or more.

What to do?

### The Magic of Twisted Pairs

The answer is **don't eliminate the area—eliminate the net flux**.

Imagine twisting your signal and ground wires together:

```
    Untwisted Cable               Twisted Pair
    
    ═══════════════              ╱╲╱╲╱╲╱╲╱╲
    ───────────────              ╲╱╲╱╲╱╲╱╲╱
    
    One large loop               Many small loops, alternating direction
```

Each twist creates a small loop. The key: **adjacent loops have opposite orientations**.

### The Principle of Flux Cancellation

Let's look closely at how this cancellation works:

```
         Magnetic Field B (out of page)
              ⊙ ⊙ ⊙ ⊙ ⊙ ⊙
    
    ─────╱╲─────╱╲─────╱╲─────
        ╱  ╲   ╱  ╲   ╱  ╲
       ╱ +A ╲ ╱ -A ╲ ╱ +A ╲
      ╱      ╳      ╳      ╲
         Loop1   Loop2   Loop3
    
    Loop 1: Flux = +Φ (induced EMF rightward)
    Loop 2: Flux = -Φ (induced EMF leftward)
    Loop 3: Flux = +Φ (induced EMF rightward)
    
    Total: +Φ - Φ + Φ - Φ + ... ≈ 0
```

Because adjacent loops have opposite "winding directions," the flux they capture has **opposite signs**.

If the twisting is tight and uniform enough:

$$\Phi_{\text{total}} = \sum_i \Phi_i \approx 0$$

**Net flux equals zero → Induced voltage equals zero → 60 Hz noise disappears!**

### Why Headstage Tethers Must Be Twisted Pairs

Now you understand why commercial neural recording systems (Open Ephys, Intan, etc.) use twisted pair or coaxial designs for headstage cables.

```
    ┌─────────┐       Twisted Pair Cable        ┌─────────┐
    │         │    ╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲    │         │
    │Headstage│────╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱────│Amplifier│
    │         │                              │         │
    └─────────┘                              └─────────┘
          ↑                                        ↑
     Electrode End                           Amplifier End
```

If you're soldering your own cables, **always twist the signal and ground wires**.

Rule of thumb: At least 1-2 twists per centimeter (100-200 twists per meter).

### Coaxial Cables: Another Solution

Coaxial cables solve the problem differently:

```
    Coaxial Cable Cross-Section
    
         ┌─────────────┐
         │  Outer      │  ← Ground/Shield
         │  Conductor  │
         │  ┌───────┐  │
         │  │Insulator│  │
         │  │ ┌───┐ │  │
         │  │ │Core│ │  │  ← Signal
         │  │ └───┘ │  │
         │  └───────┘  │
         └─────────────┘
```

The outer conductor forms a **Faraday Cage**, blocking external magnetic fields from entering.

But coaxial cables are stiffer and heavier; for freely-moving small animal experiments, twisted pairs are usually the better choice.

### Day 2 Checkpoint

- [ ] Can I explain how twisted pairs cancel magnetic flux?
- [ ] Do I understand why adjacent loops have opposite flux signs?
- [ ] Do I know how to check/make a proper headstage cable?

---

## Day 3: The Cable is a Spring (Transmission Line Theory)

**Reading**: Cheng, *Field and Wave Electromagnetics*, Chapter 9; Feynman Lectures Vol II, Chapter 22

### Cognitive Shift: A Cable is Not a Wire

Until now, you might have imagined cables as ideal conductors where "signals travel instantly from one end to the other."

**This is wrong.**

At high frequencies (or long distances), cables behave like **distributed circuits**—a chain of inductors and capacitors.

### The Equivalent Circuit Model of Transmission Lines

Imagine slicing your cable into many small segments, each with:

```
    L     L     L     L     L
    ┌─⊏⊐─┬─⊏⊐─┬─⊏⊐─┬─⊏⊐─┬─⊏⊐─┐
    │     │     │     │     │     │
    ═     ═     ═     ═     ═     ═  ← C (capacitance to ground)
    │     │     │     │     │     │
    └─────┴─────┴─────┴─────┴─────┘
    
    L = Inductance per unit length
    C = Capacitance per unit length
```

Signals propagate along this "LC chain" like waves traveling along a spring.

### Characteristic Impedance: The Cable's "Personality"

Every transmission line has an intrinsic property called **Characteristic Impedance**:

$$Z_0 = \sqrt{\frac{L}{C}}$$

For common coaxial cables, $Z_0$ is typically **50 Ω** or **75 Ω**.

**This number tells you**: If you want signals to pass through this cable "losslessly," the impedance at both ends should equal $Z_0$.

### Impedance Mismatch = Reflection

This is the most important concept in this section.

When a signal travels from one impedance region to another, if the two impedances differ, **part of the signal reflects back**.

```
    Impedance Matched                Impedance Mismatched
    
    Z₁ = Z₂                          Z₁ ≠ Z₂
    
    ───→───→───→                  ───→───→──┐
                                            │
    Signal passes through             ←──←──←─┘
    completely                        Reflected wave!
```

Reflection Coefficient:

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

- If $Z_1 = Z_2$: $\Gamma = 0$, no reflection
- If $Z_2 \gg Z_1$ (open circuit): $\Gamma \approx +1$, total reflection
- If $Z_2 \ll Z_1$ (short circuit): $\Gamma \approx -1$, total reflection (inverted)

### Analogy: Throwing and Catching Balls

Imagine throwing a ball at different targets:

| Target | Analogy | Result |
|--------|---------|--------|
| Wall | Impedance mismatch (open) | Ball bounces back |
| Net | Impedance matched | Ball is absorbed |
| Clay | Impedance matched (lossy) | Ball stops, energy dissipates |

**Your signal needs to be "caught by a net," not "bounced off a wall."**

### Why the Headstage is Critical

Now let's connect this theory back to neural recording:

```
    Electrode    Headstage       Cable        Amplifier
    
    High Z   →  Z Conversion  →  Low Z   →    Low Z
    ~1 MΩ       (Buffer)        ~50 Ω        ~50 Ω
                    ↑
              This is key!
```

Your electrode impedance is high (possibly 100 kΩ - 1 MΩ).

If you directly connect a high-impedance electrode to a low-impedance cable, what happens?

$$\Gamma = \frac{50 - 10^6}{50 + 10^6} \approx -1 \quad \text{(Almost total reflection!)}$$

**The core function of a headstage** is **impedance conversion**:

- Input: High input impedance (~TΩ), matching the electrode
- Output: Low output impedance (~Ω), driving the cable

This is why you cannot skip the headstage and connect electrodes directly to amplifiers.

### Day 3 Checkpoint

- [ ] Can I draw the equivalent circuit model of a transmission line?
- [ ] Do I understand the concept of "impedance mismatch causes reflection"?
- [ ] Can I explain why a headstage is necessary?

---

## Day 4: The Hidden Cost of Filters

**Reading**: Feynman Lectures Vol II, Chapter 22; Signal Processing Fundamentals

### Filters: A Necessary Evil

In neural recording, we almost always filter our signals:

- **High-pass Filter**: 300 Hz, removes slow drift and LFP
- **Low-pass Filter**: 6000 Hz, removes high-frequency noise
- **Band-pass Filter**: 300-6000 Hz, keeps only the Spike band

These filters make your data "clean." But they come at a cost.

### Cost One: Phase Shift

This is the most commonly overlooked problem.

**Any filter produces phase shifts in the signal**, and the shift varies with frequency.

```
    Original Signal
    ────╱╲────────────────────
    
    Filtered Signal
    ──────╱╲──────────────────
           ↑
        Delayed!
```

For a typical 300 Hz high-pass filter (2nd order Butterworth):

| Frequency | Phase Shift | Time Delay |
|-----------|-------------|------------|
| 300 Hz | ~90° | ~0.8 ms |
| 1 kHz | ~18° | ~0.05 ms |
| 3 kHz | ~6° | ~0.006 ms |

**The Problem**: Different frequency components are delayed differently → **Waveform distortion**.

### Visualization: The Bouncer Analogy

Imagine the filter as a nightclub bouncer:

```
              Club Entrance
                   │
           ┌───────┴───────┐
           │               │
    Low    │    🚫 STOP!   │   High
    Freq   │               │   Freq
    Signal │ Bouncer Check │   Signal
           └───────────────┘
                   │
                   ↓
            
    Low freq: Completely blocked
    Mid freq: Wait before entering (delayed)
    High freq: Quick passage
```

The bouncer doesn't just "let high frequencies through"—he also **makes them wait different amounts of time**.

### Cost Two: Edge Effects

Filter behavior near the cutoff frequency isn't "all pass" or "all block"—it's gradual:

```
    Gain
     │
   1 │─────────╲
     │          ╲
 0.5 │           ╲
     │            ╲
   0 │─────────────╲────────→ Frequency
              300 Hz
              (Cutoff)
```

This means:

- 300 Hz signals are attenuated to ~70% (-3 dB)
- 200 Hz signals are attenuated more
- 400 Hz signals are nearly unaffected

**If your Spike has significant low-frequency components, the waveform changes after filtering.**

### Impact on Spike Sorting

This has practical implications for Spike analysis:

1. The **absolute shape of Spike waveforms** is altered by filters
2. Different labs use different filter settings—**waveforms cannot be directly compared**
3. Spike timestamps may have **sub-millisecond offsets**

### Solution: Zero-Phase Filtering (Offline)

If you're doing offline analysis, you can use **Zero-phase Filtering**:

```python
# MATLAB: filtfilt() 
# Python: scipy.signal.filtfilt()

# Principle: Filter forward once, then backward once
# Result: Phase shifts cancel, only amplitude effects remain
```

But this only works for offline processing—real-time recording cannot "look back."

### Practical Recommendations

| Situation | Recommendation |
|-----------|----------------|
| Spike Sorting | Record with wider bandpass (e.g., 300-6000 Hz), use filtfilt offline |
| Spike Timing Analysis | Account for filter-induced delay, consider compensation |
| Cross-lab Comparison | Document filter parameters in detail (type, order, cutoff) |
| LFP Analysis | Be extra careful with phase-sensitive analyses (e.g., Phase-Amplitude Coupling) |

### Day 4 Checkpoint

- [ ] Can I explain how filters cause phase shifts?
- [ ] Do I understand the "bouncer analogy"?
- [ ] Do I know when to use zero-phase filtering?

---

## Module Summary: Protecting Your Signal

### Review of the Two Golden Rules

**Rule One: Minimize Loop Area**

$$\mathcal{E}_{\text{noise}} = -\frac{d\Phi_B}{dt} \propto A$$

- Use twisted pairs
- Keep signal and ground wires close together
- Avoid cables forming large loops

**Rule Two: Match Impedance**

$$\Gamma = \frac{Z_2 - Z_1}{Z_2 + Z_1}$$

- Use headstages for impedance conversion
- Ensure impedance matching at both cable ends
- High-impedance electrodes need high input impedance preamplifiers

### Troubleshooting Quick Reference

| Symptom | Possible Cause | Solution |
|---------|----------------|----------|
| 60/50 Hz hum | Loop area too large | Use twisted pairs, reduce loop size |
| Signal amplitude too small | Impedance mismatch | Check headstage, cable connections |
| Strange Spike waveforms | Improper filter settings | Check filter parameters |
| Intermittent noise | Poor contact | Re-solder, check connectors |
| Broadband noise increase | Grounding issues | Single-point ground, check ground loops |

### Complete Integration of All Four Modules

```
Module 1: Electrode Impedance
    ↓ Determines noise floor
Module 2: Volume Conduction
    ↓ Determines signal strength
Module 3: Monopole/Dipole
    ↓ Determines spatial selectivity
Module 4: Noise & Transport
    ↓ Determines signal integrity
    ═══════════════════════
    High-Quality Neural Recording
```

### Final Mentor's Note

> Physics tells you "why," engineering tells you "how."
> 
> These four modules gave you the framework for "why."
> 
> But real learning happens when you **solve your first 60 Hz problem yourself**.
> 
> Go to the lab, coil a cable into a loop, watch the 60 Hz on the scope.
> Then straighten it, watch it disappear.
> 
> In that moment, Faraday's Law transforms from a formula into your intuition.

---

## Further Reading and References

1. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 7.2: Electromagnetic Induction.

2. Cheng, D. K. (1989). *Field and Wave Electromagnetics* (2nd ed.). Addison-Wesley. Chapter 9: Theory and Applications of Transmission Lines.

3. Feynman, R. P., Leighton, R. B., & Sands, M. (1964). *The Feynman Lectures on Physics, Vol. II*. Addison-Wesley. Chapters 17 & 22.

4. Horowitz, P., & Hill, W. (2015). *The Art of Electronics* (3rd ed.). Cambridge University Press. Chapters 1 & 8.

5. Nelson, M. J., Pouget, P., Bhaktan, B. K., & Gold, J. I. (2008). Neural signal detection with and without spike sorting. *Journal of Neuroscience Methods*, 169(2), 498-506.

6. Quiroga, R. Q. (2007). Spike sorting. *Scholarpedia*, 2(12), 3583.

7. Oppenheim, A. V., & Schafer, R. W. (2009). *Discrete-Time Signal Processing* (3rd ed.). Prentice Hall. Chapter 5: Transform Analysis of LTI Systems.

---

*Module 4 Complete. You now have the complete physics framework for neural recording.*

*Next Steps: Apply these principles in the lab. Build intuition through hands-on troubleshooting.*

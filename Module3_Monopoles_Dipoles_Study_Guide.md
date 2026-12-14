# 模組三：訊號的幾何學
## 單極子與偶極子——為什麼 Spike 是局部的？

> **課程設計理念**：本模組將揭示一個看似神秘的實驗現象背後的物理原理：為什麼移動電極 50 微米，Spike 就消失了，但 Theta 節律還在？答案藏在電荷分布的幾何學中。

---

## 導論：耳語與廣播

### 一個令人困惑的實驗觀察

想像你第一次做 CA1 tetrode 記錄。你找到了一個完美的位置——Spike 波形漂亮，訊噪比極佳。

然後，你把電極往下推了 **50 微米**。

發生了什麼事？

```
    位置 A（原始）              位置 B（下移 50 µm）
    
    ▁▁▁╱╲▁▁▁                   ▁▁▁▁▁▁▁▁▁
       Spike 清晰可見              Spike 消失了！
    
    ～～～～～～～               ～～～～～～～
       Theta 節律                   Theta 節律
       依然存在                     依然存在
```

**Spike 消失了，但 LFP 還在。**

這不是儀器故障。這是物理學。

### 核心問題

為什麼這兩種訊號的「可見範圍」如此不同？

| 訊號類型 | 可偵測距離 | 衰減速度 |
|----------|------------|----------|
| Spike（動作電位）| ~50-100 µm | 非常快 |
| LFP（局部場電位）| 數百 µm 至數 mm | 較慢 |

答案不在於頻率，不在於振幅——**答案在於幾何**。

### 本模組的核心論點

> **電荷分布的幾何形狀決定了電位的衰減速度。**

- **單極子（Monopole）**：像廣播電台，訊號傳得遠 → $\phi \propto 1/r$
- **偶極子（Dipole）**：像耳語，只有靠近才聽得到 → $\phi \propto 1/r^2$

接下來四天，我們將建立這個關鍵的物理直覺。

---

## Day 1：單極子——廣播的物理學

**閱讀材料**：Griffiths, *Introduction to Electrodynamics*, Chapter 3.4 (Multipole Expansion)

### 什麼是單極子？

**單極子（Monopole）** 是最簡單的電荷分布——一個孤立的點電荷。

```
              ⊕
           ╱  │  ╲
         ╱    │    ╲
       ╱      │      ╲
      ●───────●───────●
               
    電位向外均勻擴散
```

想像一顆心臟在跳動，每次收縮都向四面八方推送血液。或者，想像一個脈動的球體：

```
    收縮        擴張        收縮
    
     ○    →    ◯    →     ○
    小         大          小
    
    推出電流   吸回電流    推出電流
```

### 單極子的電位公式

對於一個帶電量 $q$ 的點電荷（或等效的電流源）：

$$\phi_{\text{monopole}}(r) = \frac{q}{4\pi\epsilon r} \propto \frac{1}{r}$$

**關鍵特徵**：電位隨距離 $r$ 的**一次方**衰減。

### 視覺化：體育場裡的廣播

讓我們用一個類比來理解單極子：

**單極子就像體育場中央的大喇叭。**

```
                ┌─────────────────────┐
               ╱                       ╲
              ╱    👤 👤 👤 👤 👤       ╲
             │   👤 👤 👤 👤 👤 👤      │
             │  👤 👤  📢  👤 👤 👤     │  ← 中央大喇叭
             │   👤 👤 👤 👤 👤 👤      │
              ╲    👤 👤 👤 👤 👤       ╱
               ╲                       ╱
                └─────────────────────┘
    
    所有人都聽得到，只是遠處比較小聲
```

- 站在喇叭旁邊：**超大聲**
- 站在看台最遠處：**小聲，但還是聽得到**

聲音強度（類比電位）隨距離衰減，但衰減得不算太快。

### 生物來源：LFP 的單極子特性

在神經科學中，什麼東西表現得像單極子？

**答案：大規模同步的突觸電流。**

當數千個神經元同時接收突觸輸入時：

```
    樹突層（Dendritic Layer）
    ═══════════════════════════
    ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓    ← 興奮性突觸電流
    ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○    ← 數千個神經元
    ═══════════════════════════
    胞體層（Somatic Layer）
```

這些電流加總起來，形成一個巨大的「電流匯」（Current Sink）。

從遠處看，這個電流匯就像一個**等效單極子**——細節被抹平，只剩下整體效應。

**這就是 LFP 的物理本質**：
- 來源：大量神經元的同步活動
- 幾何：近似單極子
- 衰減：$1/r$（相對緩慢）
- 結果：**傳得遠，數百微米外還偵測得到**

### Day 1 檢核點

- [ ] 我能畫出單極子的電位分布圖嗎？
- [ ] 我記住了單極子衰減公式 $\phi \propto 1/r$ 嗎？
- [ ] 我理解為什麼 LFP 表現得像單極子嗎？

---

## Day 2：偶極子——耳語的物理學

**閱讀材料**：Griffiths, *Introduction to Electrodynamics*, Chapter 3.4 (Multipole Expansion)

### 什麼是偶極子？

**偶極子（Dipole）** 是兩個等量異號的電荷，靠得很近。

```
         ⊕        ⊖
        正極      負極
         ←── d ──→
           很近！
```

這看起來很簡單，但它有一個驚人的性質：**電位衰減得比單極子快得多**。

### 為什麼偶極子衰減得快？

讓我們用直覺來理解。

在距離很遠的地方，正電荷和負電荷產生的電位會**幾乎抵消**：

```
    近處觀察                    遠處觀察
    
         ⊕    ⊖                     ⊕⊖
        │      │                     │
        ↓      ↓                     ↓
    正電位  負電位              兩者幾乎抵消！
    明顯不同                    只剩下微小差異
```

當你離偶極子很遠時，正負電荷看起來幾乎在同一點——它們的貢獻互相抵消，只留下一個微小的「殘餘」。

### 偶極子的電位公式

對於一個偶極矩為 $p = qd$ 的偶極子：

$$\phi_{\text{dipole}}(r) = \frac{p\cos\theta}{4\pi\epsilon r^2} \propto \frac{1}{r^2}$$

**關鍵特徵**：電位隨距離 $r$ 的**平方**衰減。

### $1/r$ vs $1/r^2$：天壤之別

讓我們感受一下這個差異：

| 距離 | 單極子 ($1/r$) | 偶極子 ($1/r^2$) |
|------|----------------|------------------|
| 1（基準）| 100% | 100% |
| 2 | 50% | **25%** |
| 4 | 25% | **6.25%** |
| 10 | 10% | **1%** |

**偶極子的訊號衰減得快太多了！**

### 視覺化：面對面的耳語

偶極子就像兩個人面對面耳語：

```
                ┌─────────────────────┐
               ╱                       ╲
              ╱    👤 👤 👤 👤 👤       ╲
             │   👤 👤 👤 👤 👤 👤      │
             │  👤 👤 🗣️🗣️ 👤 👤 👤     │  ← 兩人對談
             │   👤 👤 👤 👤 👤 👤      │
              ╲    👤 👤 👤 👤 👤       ╱
               ╲                       ╱
                └─────────────────────┘
    
    只有最近的人聽得到他們在說什麼
```

- 站在他們旁邊：聽得很清楚
- 站在三排之外：完全聽不到

這就是為什麼我們說偶極子是「耳語」——它的影響範圍非常**局部**。

### 生物來源：單一動作電位

什麼東西表現得像偶極子？

**答案：單一神經元的動作電位。**

這是 Day 3 的主題，但讓我們先預告：當一個動作電位在細胞膜上傳播時，它會創造出一個電流「源」和一個電流「匯」——這正是偶極子的結構。

### Day 2 檢核點

- [ ] 我能畫出偶極子的電荷分布嗎？
- [ ] 我理解為什麼偶極子的電位會「抵消」嗎？
- [ ] 我記住了偶極子衰減公式 $\phi \propto 1/r^2$ 嗎？
- [ ] 我能用「耳語」類比解釋偶極子的局部性嗎？

---

## Day 3：動作電位作為偶極子

**閱讀材料**：Gold et al., 2006, "On the origin of the extracellular action potential waveform"; Griffiths Ch 3.4

### 動作電位的電流迴路

讓我們仔細看看動作電位在細胞膜上傳播時發生什麼事。

**關鍵時刻：動作電位的峰值**

```
                    細胞外
    ────────────────────────────────
              ↑           ↓
              │    Na+    │
              │    通道   │
              │           │
    ──────────●───────────●──────────  ← 細胞膜
              │           │
              │           │
              ↓           ↑
    ────────────────────────────────
                    細胞內
    
         電流匯        電流源
         (Sink)       (Source)
```

在動作電位的峰值：

1. **Na⁺ 通道打開**：正離子**流入**細胞（電流匯，Sink）
2. **鄰近區域**：為了平衡，正離子**流出**細胞（電流源，Source）

### 電流偶極子的誕生

這個「進-出」的配對，就是一個**電流偶極子（Current Dipole）**：

```
    軸突傳導方向 →
    
    ═══════════════════════════════════
           ⊖           ⊕
          匯(-)       源(+)
           ●───────────●
                ↑
           電流偶極子！
    ═══════════════════════════════════
```

偶極矩的方向大致沿著軸突，指向動作電位傳播的方向。

### 導師提點：畫出完整的電流迴路

讓我們畫出完整的圖像：

```
              細胞外電流（體積傳導）
                 ←←←←←←←←←
                ↙         ↘
               ↓           ↓
    ──────────[⊖]─────────[⊕]──────────
               ↑    膜     ↑
               │           │
               │  →→→→→→→  │
                  細胞內電流
```

電流形成一個**閉合迴路**：
- 在「匯」處流入細胞
- 在細胞內沿軸突流動
- 在「源」處流出細胞
- 在細胞外通過體積傳導返回

**你的電極記錄的，就是這個細胞外電流產生的電位。**

### 為什麼電場在遠處抵消？

這是偶極子的核心特性：

```
    近處（看得到細節）              遠處（細節模糊）
    
         ⊖     ⊕                      ⊖⊕
        ↓↓↓   ↑↑↑                      ?
        
    兩邊的場不同                    兩邊的場幾乎抵消
    可以分辨                        只剩微弱殘餘
```

從遠處看，正負電荷幾乎在同一點。它們產生的電場大小相等、方向相反，**幾乎完全抵消**。

這就是為什麼動作電位的訊號衰減得這麼快：

$$\phi_{\text{spike}} \propto \frac{1}{r^2}$$

### 錐體細胞的特殊性

CA1 錐體細胞（Pyramidal Cell）的形態讓這個效應更明顯：

```
           頂端樹突
              │
              │  ← 電流源（+）
              │
         ═════●═════  ← 胞體層
              │
              │  ← 電流匯（-）
              │
           基底樹突/軸突
```

錐體細胞的樹突和軸突分布在胞體兩側，形成一個「拉長」的偶極子。這種整齊排列是 LFP 可以被清晰測量的原因之一。

### Day 3 檢核點

- [ ] 我能畫出動作電位峰值時的電流源/匯分布嗎？
- [ ] 我理解為什麼動作電位形成「電流偶極子」嗎？
- [ ] 我能解釋為什麼偶極子的電場在遠處會抵消嗎？

---

## Day 4：距離測試——實驗室模擬

**閱讀材料**：綜合應用日，量化你的直覺

### 核心問題：Spike 能傳多遠？

今天我們要用具體數字來建立量化直覺。

**情境設定**：
- 你在 CA1 錐體層記錄
- 在距離神經元 50 µm 處，Spike 振幅 = **100 µV**

### 模擬：移動電極會發生什麼？

讓我們比較單極子（$1/r$）和偶極子（$1/r^2$）的衰減：

**Step 1：從 50 µm 移動到 100 µm（距離 ×2）**

| 模型 | 計算 | 結果 |
|------|------|------|
| 單極子 | $100 \times (50/100) = 100 \times 0.5$ | **50 µV** |
| 偶極子 | $100 \times (50/100)^2 = 100 \times 0.25$ | **25 µV** |

**Step 2：從 50 µm 移動到 200 µm（距離 ×4）**

| 模型 | 計算 | 結果 |
|------|------|------|
| 單極子 | $100 \times (50/200) = 100 \times 0.25$ | **25 µV** |
| 偶極子 | $100 \times (50/200)^2 = 100 \times 0.0625$ | **6.25 µV** |

**Step 3：從 50 µm 移動到 400 µm（距離 ×8）**

| 模型 | 計算 | 結果 |
|------|------|------|
| 單極子 | $100 \times (50/400) = 100 \times 0.125$ | **12.5 µV** |
| 偶極子 | $100 \times (50/400)^2 = 100 \times 0.0156$ | **1.56 µV** 🔴 |

### 視覺化：衰減曲線

```
    振幅 (µV)
    100 │●
        │ ╲
     75 │  ╲
        │   ╲_____ 單極子 (1/r)
     50 │    ╲____________________
        │     ●
     25 │      ╲
        │       ●_____ 偶極子 (1/r²)
      0 │─────────●────●────●────→ 距離
        50    100   200   400  (µm)
                          ↑
                     雜訊底層！
```

### 雜訊底層：訊號的墳墓

典型的神經記錄系統，雜訊底層（Noise Floor）約為 **5-10 µV**。

當訊號降到這個水平以下，就被雜訊淹沒，無法分辨。

**對於偶極子（Spike）**：
- 50 µm：100 µV ✓ 清晰可見
- 100 µm：25 µV ✓ 還可以
- 200 µm：6 µV ⚠️ 接近雜訊底層
- 400 µm：1.5 µV ✗ **完全淹沒**

**對於單極子（LFP）**：
- 即使在 400 µm，仍有 12.5 µV
- 可以傳播到數百微米甚至數毫米

### 這就是為什麼 Spike Sorting 可行

現在你可以理解 Spike Sorting 的物理基礎了：

```
    你的電極位置
           ↓
           ◎
          ╱│╲
         ╱ │ ╲
        ●  ●  ●  ← 50 µm 內：這些 Spike 你看得到
       ╱   │   ╲
      ╱    │    ╲
     ○     ○     ○  ← 100+ µm：這些 Spike 被雜訊淹沒
```

**Spike Sorting 之所以可行，是因為**：
1. 每個電極只「看到」一小群局部神經元（~50-100 µm 範圍）
2. 這個範圍內通常只有幾十個神經元
3. 不同神經元因為位置不同，波形也不同
4. 我們可以利用波形差異來分離它們

如果 Spike 像 LFP 一樣傳得遠，你會同時「看到」數千個神經元的 Spike，根本無法分離！

### 完整的物理圖像

讓我們把三個模組串起來：

> **Spike 的物理基礎**
> 
> 動作電位 = 電流偶極子
> ⟹ $\phi_{\text{spike}} \propto 1/r^2$（快速衰減）
> ⟹ 只有局部神經元可見
> ⟹ Spike Sorting 可行

> **LFP 的物理基礎**
> 
> 同步突觸電流 ≈ 等效單極子
> ⟹ $\phi_{\text{LFP}} \propto 1/r$（緩慢衰減）
> ⟹ 整合大範圍活動
> ⟹ 反映群體動態（Theta, Ripple...）

### Day 4 檢核點

- [ ] 我能計算 Spike 在不同距離的振幅衰減嗎？
- [ ] 我理解「雜訊底層」如何限制 Spike 的可見範圍嗎？
- [ ] 我能解釋為什麼 Spike Sorting 在物理上是可行的嗎？

---

## 模組總結：廣播與耳語

### 兩種衰減，兩個世界

| 特性 | 單極子（LFP）| 偶極子（Spike）|
|------|-------------|----------------|
| 電荷分布 | 淨電荷（或等效）| 正負配對 |
| 衰減規律 | $\phi \propto 1/r$ | $\phi \propto 1/r^2$ |
| 類比 | 廣播 | 耳語 |
| 空間範圍 | 數百 µm - 數 mm | ~50-100 µm |
| 來源 | 大量神經元同步 | 單一神經元 |
| 資訊內容 | 群體動態 | 個別單元活動 |

### 回到導論的問題

為什麼移動電極 50 µm，Spike 消失了但 Theta 還在？

**因為 Spike 是偶極子，Theta（LFP）近似單極子。**

- Spike：$1/r^2$ 衰減 → 50 µm 可能就是臨界距離
- Theta：$1/r$ 衰減 → 50 µm 的移動幾乎沒影響

### 對實驗的啟示

1. **電極定位至關重要**：對 Spike 而言，微米級的精度很重要
2. **Tetrode 設計的智慧**：四個電極間距 ~25 µm，正好在 Spike 可見範圍內
3. **LFP 分析的優勢**：即使電極位置不完美，LFP 還是能記錄到
4. **Spike Sorting 的極限**：你無法分離 100+ µm 外的神經元

### 連結到前兩個模組

| 模組 | 核心概念 | 對記錄的影響 |
|------|----------|--------------|
| Module 1 | 電極阻抗 | 低阻抗 → 低雜訊 |
| Module 2 | 體積傳導 | 電極位置 → 訊號強度 |
| **Module 3** | **單極子 vs 偶極子** | **幾何 → 衰減速度** |

三者結合，你就擁有了理解神經記錄物理學的完整框架。

---

## 延伸閱讀與參考文獻

1. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 3.4: Multipole Expansion.

2. Gold, C., Henze, D. A., Koch, C., & Buzsáki, G. (2006). On the origin of the extracellular action potential waveform: A modeling study. *Journal of Neurophysiology*, 95(5), 3113-3128.

3. Buzsáki, G., Anastassiou, C. A., & Koch, C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. *Nature Reviews Neuroscience*, 13(6), 407-420.

4. Henze, D. A., Borhegyi, Z., Csicsvari, J., Mamiya, A., Harris, K. D., & Buzsáki, G. (2000). Intracellular features predicted by extracellular recordings in the hippocampus in vivo. *Journal of Neurophysiology*, 84(1), 390-400.

5. Pettersen, K. H., & Einevoll, G. T. (2008). Amplitude variability and extracellular low-pass filtering of neuronal spikes. *Biophysical Journal*, 94(3), 784-802.

6. Lindén, H., Tetzlaff, T., Potjans, T. C., Pettersen, K. H., Grün, S., Diesmann, M., & Einevoll, G. T. (2011). Modeling the spatial reach of the LFP. *Neuron*, 72(5), 859-872.

---
---
---

# Module 3: The Geometry of Signals
## Monopoles vs. Dipoles — Why Spikes Are Local

> **Pedagogical Framework**: This module reveals the physics behind a seemingly mysterious experimental observation: Why does moving the electrode 50 micrometers make the Spike disappear, while the Theta rhythm persists? The answer lies in the geometry of charge distributions.

---

## Introduction: The Whisper and The Broadcast

### A Puzzling Experimental Observation

Imagine your first time doing CA1 tetrode recording. You've found a perfect spot—beautiful spike waveforms, excellent signal-to-noise ratio.

Then, you advance the electrode **50 micrometers**.

What happens?

```
    Position A (Original)           Position B (50 µm lower)
    
    ▁▁▁╱╲▁▁▁                        ▁▁▁▁▁▁▁▁▁
       Spike clearly visible            Spike is gone!
    
    ～～～～～～～                    ～～～～～～～
       Theta rhythm                     Theta rhythm
       still present                    still present
```

**The Spike disappeared, but the LFP remains.**

This isn't equipment malfunction. This is physics.

### The Core Question

Why do these two signal types have such different "detection ranges"?

| Signal Type | Detectable Distance | Decay Rate |
|-------------|---------------------|------------|
| Spike (Action Potential) | ~50-100 µm | Very fast |
| LFP (Local Field Potential) | Hundreds of µm to mm | Slower |

The answer isn't about frequency, isn't about amplitude—**the answer is about geometry**.

### The Core Argument of This Module

> **The geometric shape of charge distribution determines how fast the potential decays.**

- **Monopole**: Like a radio broadcast, signal travels far → $\phi \propto 1/r$
- **Dipole**: Like a whisper, you can only hear it up close → $\phi \propto 1/r^2$

Over the next four days, we'll build this crucial physical intuition.

---

## Day 1: The Monopole — The Physics of Broadcasting

**Reading**: Griffiths, *Introduction to Electrodynamics*, Chapter 3.4 (Multipole Expansion)

### What is a Monopole?

A **Monopole** is the simplest charge distribution—an isolated point charge.

```
              ⊕
           ╱  │  ╲
         ╱    │    ╲
       ╱      │      ╲
      ●───────●───────●
               
    Potential spreads uniformly outward
```

Imagine a heart beating, pushing blood in all directions with each contraction. Or, imagine a pulsating sphere:

```
    Contract    Expand     Contract
    
       ○    →    ◯    →     ○
     small     large      small
    
    Push out   Pull in    Push out
    current    current    current
```

### The Monopole Potential Formula

For a point charge (or equivalent current source) with charge $q$:

$$\phi_{\text{monopole}}(r) = \frac{q}{4\pi\epsilon r} \propto \frac{1}{r}$$

**Key Feature**: Potential decays with the **first power** of distance $r$.

### Visualization: The Stadium Loudspeaker

Let's use an analogy to understand monopoles:

**A monopole is like the central loudspeaker in a stadium.**

```
                ┌─────────────────────┐
               ╱                       ╲
              ╱    👤 👤 👤 👤 👤       ╲
             │   👤 👤 👤 👤 👤 👤      │
             │  👤 👤  📢  👤 👤 👤     │  ← Central loudspeaker
             │   👤 👤 👤 👤 👤 👤      │
              ╲    👤 👤 👤 👤 👤       ╱
               ╲                       ╱
                └─────────────────────┘
    
    Everyone can hear it, just quieter in the back
```

- Standing next to the speaker: **Very loud**
- Standing in the farthest seats: **Quiet, but still audible**

Sound intensity (analogous to potential) decays with distance, but not too rapidly.

### Biological Source: The Monopole Character of LFP

In neuroscience, what behaves like a monopole?

**Answer: Large-scale synchronized synaptic currents.**

When thousands of neurons simultaneously receive synaptic input:

```
    Dendritic Layer
    ═══════════════════════════
    ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓ ↓    ← Excitatory synaptic currents
    ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○ ○    ← Thousands of neurons
    ═══════════════════════════
    Somatic Layer
```

These currents sum together to form a massive "Current Sink."

From a distance, this current sink looks like an **equivalent monopole**—details are smoothed out, only the aggregate effect remains.

**This is the physical essence of LFP**:
- Source: Synchronized activity of many neurons
- Geometry: Approximately monopolar
- Decay: $1/r$ (relatively slow)
- Result: **Travels far, detectable hundreds of micrometers away**

### Day 1 Checkpoint

- [ ] Can I draw the potential distribution of a monopole?
- [ ] Have I memorized the monopole decay formula $\phi \propto 1/r$?
- [ ] Do I understand why LFP behaves like a monopole?

---

## Day 2: The Dipole — The Physics of Whispering

**Reading**: Griffiths, *Introduction to Electrodynamics*, Chapter 3.4 (Multipole Expansion)

### What is a Dipole?

A **Dipole** consists of two equal and opposite charges, placed close together.

```
         ⊕        ⊖
      Positive  Negative
         ←── d ──→
           Very close!
```

This looks simple, but it has a remarkable property: **the potential decays much faster than a monopole**.

### Why Does the Dipole Decay Faster?

Let's understand this intuitively.

At large distances, the potentials from the positive and negative charges **nearly cancel**:

```
    Close-up View                  Distant View
    
         ⊕    ⊖                       ⊕⊖
        │      │                       │
        ↓      ↓                       ↓
    Positive  Negative           They nearly cancel!
    clearly different            Only tiny difference remains
```

When you're far from the dipole, the positive and negative charges appear to be almost at the same point—their contributions cancel each other, leaving only a tiny "residual."

### The Dipole Potential Formula

For a dipole with dipole moment $p = qd$:

$$\phi_{\text{dipole}}(r) = \frac{p\cos\theta}{4\pi\epsilon r^2} \propto \frac{1}{r^2}$$

**Key Feature**: Potential decays with the **square** of distance $r$.

### $1/r$ vs $1/r^2$: A World of Difference

Let's feel the magnitude of this difference:

| Distance | Monopole ($1/r$) | Dipole ($1/r^2$) |
|----------|------------------|------------------|
| 1 (baseline) | 100% | 100% |
| 2 | 50% | **25%** |
| 4 | 25% | **6.25%** |
| 10 | 10% | **1%** |

**The dipole signal decays so much faster!**

### Visualization: Face-to-Face Whispering

A dipole is like two people whispering face-to-face:

```
                ┌─────────────────────┐
               ╱                       ╲
              ╱    👤 👤 👤 👤 👤       ╲
             │   👤 👤 👤 👤 👤 👤      │
             │  👤 👤 🗣️🗣️ 👤 👤 👤     │  ← Two people talking
             │   👤 👤 👤 👤 👤 👤      │
              ╲    👤 👤 👤 👤 👤       ╱
               ╲                       ╱
                └─────────────────────┘
    
    Only those closest can hear what they're saying
```

- Standing right next to them: Hear clearly
- Three rows away: Can't hear anything

This is why we call the dipole a "whisper"—its influence is very **local**.

### Biological Source: The Single Action Potential

What behaves like a dipole?

**Answer: A single neuron's action potential.**

This is Day 3's topic, but let's preview: when an action potential propagates along a cell membrane, it creates a current "source" and a current "sink"—exactly the structure of a dipole.

### Day 2 Checkpoint

- [ ] Can I draw the charge distribution of a dipole?
- [ ] Do I understand why dipole potential "cancels out"?
- [ ] Have I memorized the dipole decay formula $\phi \propto 1/r^2$?
- [ ] Can I use the "whisper" analogy to explain the locality of dipoles?

---

## Day 3: The Action Potential as a Dipole

**Reading**: Gold et al., 2006, "On the origin of the extracellular action potential waveform"; Griffiths Ch 3.4

### The Current Loop of an Action Potential

Let's look closely at what happens when an action potential propagates along a cell membrane.

**The Critical Moment: Peak of the Action Potential**

```
                    Extracellular
    ────────────────────────────────
              ↑           ↓
              │    Na+    │
              │  Channels │
              │           │
    ──────────●───────────●──────────  ← Cell Membrane
              │           │
              │           │
              ↓           ↑
    ────────────────────────────────
                    Intracellular
    
         Current Sink    Current Source
           (Sink)          (Source)
```

At the peak of the action potential:

1. **Na⁺ channels open**: Positive ions flow **into** the cell (Current Sink)
2. **Adjacent regions**: To balance, positive ions flow **out** of the cell (Current Source)

### The Birth of a Current Dipole

This "in-out" pairing is a **Current Dipole**:

```
    Direction of axon propagation →
    
    ═══════════════════════════════════
           ⊖           ⊕
        Sink(-)     Source(+)
           ●───────────●
                ↑
           Current Dipole!
    ═══════════════════════════════════
```

The dipole moment points roughly along the axon, in the direction of action potential propagation.

### Mentor's Tip: Draw the Complete Current Loop

Let's draw the complete picture:

```
              Extracellular current (volume conduction)
                 ←←←←←←←←←
                ↙         ↘
               ↓           ↓
    ──────────[⊖]─────────[⊕]──────────
               ↑  Membrane  ↑
               │           │
               │  →→→→→→→  │
                 Intracellular current
```

Current forms a **closed loop**:
- Flows into the cell at the "sink"
- Travels along the axon intracellularly
- Flows out of the cell at the "source"
- Returns via volume conduction extracellularly

**What your electrode records is the potential generated by this extracellular current.**

### Why the Field Cancels at a Distance

This is the core property of dipoles:

```
    Close-up (see details)           Far away (details blur)
    
         ⊖     ⊕                          ⊖⊕
        ↓↓↓   ↑↑↑                          ?
        
    Fields are different              Fields nearly cancel
    Can distinguish them              Only weak residual
```

From far away, the positive and negative charges appear almost coincident. Their fields are equal in magnitude but opposite in direction—**they almost completely cancel**.

This is why action potential signals decay so rapidly:

$$\phi_{\text{spike}} \propto \frac{1}{r^2}$$

### The Special Case of Pyramidal Cells

The morphology of CA1 pyramidal cells makes this effect more pronounced:

```
           Apical Dendrite
              │
              │  ← Current Source (+)
              │
         ═════●═════  ← Somatic Layer
              │
              │  ← Current Sink (-)
              │
           Basal Dendrite/Axon
```

The dendrites and axon of pyramidal cells are distributed on opposite sides of the soma, forming an "elongated" dipole. This orderly arrangement is one reason why LFP can be clearly measured.

### Day 3 Checkpoint

- [ ] Can I draw the current source/sink distribution at the peak of an action potential?
- [ ] Do I understand why action potentials form "current dipoles"?
- [ ] Can I explain why dipole fields cancel at a distance?

---

## Day 4: The Distance Test — Lab Simulation

**Reading**: Synthesis day—quantify your intuition

### Core Question: How Far Can a Spike Travel?

Today we'll build quantitative intuition using concrete numbers.

**Scenario Setup**:
- You're recording in the CA1 pyramidal layer
- At 50 µm from a neuron, Spike amplitude = **100 µV**

### Simulation: What Happens When You Move the Electrode?

Let's compare monopole ($1/r$) and dipole ($1/r^2$) decay:

**Step 1: From 50 µm to 100 µm (distance ×2)**

| Model | Calculation | Result |
|-------|-------------|--------|
| Monopole | $100 \times (50/100) = 100 \times 0.5$ | **50 µV** |
| Dipole | $100 \times (50/100)^2 = 100 \times 0.25$ | **25 µV** |

**Step 2: From 50 µm to 200 µm (distance ×4)**

| Model | Calculation | Result |
|-------|-------------|--------|
| Monopole | $100 \times (50/200) = 100 \times 0.25$ | **25 µV** |
| Dipole | $100 \times (50/200)^2 = 100 \times 0.0625$ | **6.25 µV** |

**Step 3: From 50 µm to 400 µm (distance ×8)**

| Model | Calculation | Result |
|-------|-------------|--------|
| Monopole | $100 \times (50/400) = 100 \times 0.125$ | **12.5 µV** |
| Dipole | $100 \times (50/400)^2 = 100 \times 0.0156$ | **1.56 µV** 🔴 |

### Visualization: Decay Curves

```
    Amplitude (µV)
    100 │●
        │ ╲
     75 │  ╲
        │   ╲_____ Monopole (1/r)
     50 │    ╲____________________
        │     ●
     25 │      ╲
        │       ●_____ Dipole (1/r²)
      0 │─────────●────●────●────→ Distance
        50    100   200   400  (µm)
                          ↑
                     Noise floor!
```

### The Noise Floor: Where Signals Go to Die

A typical neural recording system has a noise floor of about **5-10 µV**.

When signals drop below this level, they're drowned in noise and become indistinguishable.

**For Dipoles (Spikes)**:
- 50 µm: 100 µV ✓ Clearly visible
- 100 µm: 25 µV ✓ Still okay
- 200 µm: 6 µV ⚠️ Approaching noise floor
- 400 µm: 1.5 µV ✗ **Completely buried**

**For Monopoles (LFP)**:
- Even at 400 µm, still 12.5 µV
- Can propagate hundreds of micrometers to millimeters

### This is Why Spike Sorting Works

Now you can understand the physical basis of spike sorting:

```
    Your electrode position
           ↓
           ◎
          ╱│╲
         ╱ │ ╲
        ●  ●  ●  ← Within 50 µm: You can see these Spikes
       ╱   │   ╲
      ╱    │    ╲
     ○     ○     ○  ← Beyond 100 µm: These Spikes are buried in noise
```

**Spike Sorting works because**:
1. Each electrode only "sees" a small local group of neurons (~50-100 µm range)
2. This range typically contains only a few dozen neurons
3. Different neurons have different waveforms due to different positions
4. We can use waveform differences to separate them

If Spikes traveled as far as LFP, you'd "see" thousands of neurons' spikes simultaneously—impossible to sort!

### The Complete Physical Picture

Let's connect all three modules:

> **Physical Basis of Spikes**
> 
> Action Potential = Current Dipole
> ⟹ $\phi_{\text{spike}} \propto 1/r^2$ (Fast decay)
> ⟹ Only local neurons visible
> ⟹ Spike Sorting is feasible

> **Physical Basis of LFP**
> 
> Synchronized Synaptic Currents ≈ Equivalent Monopole
> ⟹ $\phi_{\text{LFP}} \propto 1/r$ (Slow decay)
> ⟹ Integrates large-scale activity
> ⟹ Reflects population dynamics (Theta, Ripple...)

### Day 4 Checkpoint

- [ ] Can I calculate Spike amplitude decay at different distances?
- [ ] Do I understand how the "noise floor" limits the visible range of Spikes?
- [ ] Can I explain why Spike Sorting is physically feasible?

---

## Module Summary: Broadcast and Whisper

### Two Decay Laws, Two Worlds

| Property | Monopole (LFP) | Dipole (Spike) |
|----------|----------------|----------------|
| Charge Distribution | Net charge (or equivalent) | Paired positive/negative |
| Decay Law | $\phi \propto 1/r$ | $\phi \propto 1/r^2$ |
| Analogy | Broadcast | Whisper |
| Spatial Range | Hundreds of µm - mm | ~50-100 µm |
| Source | Synchronized many neurons | Single neuron |
| Information Content | Population dynamics | Individual unit activity |

### Back to the Introduction's Question

Why does moving the electrode 50 µm make the Spike disappear while Theta remains?

**Because Spikes are dipoles, while Theta (LFP) approximates a monopole.**

- Spike: $1/r^2$ decay → 50 µm might be the critical distance
- Theta: $1/r$ decay → 50 µm movement barely affects it

### Implications for Your Experiments

1. **Electrode positioning is critical**: For Spikes, micrometer precision matters
2. **The wisdom of Tetrode design**: Four electrodes spaced ~25 µm apart, right within Spike visible range
3. **The advantage of LFP analysis**: Even with imperfect electrode position, LFP is still recordable
4. **The limits of Spike Sorting**: You cannot sort neurons beyond 100+ µm

### Connection to Previous Modules

| Module | Core Concept | Impact on Recording |
|--------|--------------|---------------------|
| Module 1 | Electrode Impedance | Low impedance → Low noise |
| Module 2 | Volume Conduction | Electrode position → Signal strength |
| **Module 3** | **Monopole vs Dipole** | **Geometry → Decay rate** |

Combining all three, you have the complete framework for understanding the physics of neural recording.

---

## Further Reading and References

1. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 3.4: Multipole Expansion.

2. Gold, C., Henze, D. A., Koch, C., & Buzsáki, G. (2006). On the origin of the extracellular action potential waveform: A modeling study. *Journal of Neurophysiology*, 95(5), 3113-3128.

3. Buzsáki, G., Anastassiou, C. A., & Koch, C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. *Nature Reviews Neuroscience*, 13(6), 407-420.

4. Henze, D. A., Borhegyi, Z., Csicsvari, J., Mamiya, A., Harris, K. D., & Buzsáki, G. (2000). Intracellular features predicted by extracellular recordings in the hippocampus in vivo. *Journal of Neurophysiology*, 84(1), 390-400.

5. Pettersen, K. H., & Einevoll, G. T. (2008). Amplitude variability and extracellular low-pass filtering of neuronal spikes. *Biophysical Journal*, 94(3), 784-802.

6. Lindén, H., Tetzlaff, T., Potjans, T. C., Pettersen, K. H., Grün, S., Diesmann, M., & Einevoll, G. T. (2011). Modeling the spatial reach of the LFP. *Neuron*, 72(5), 859-872.

---

*Module 3 Complete. Proceed to Module 4: The Amplifier — Input Impedance & Signal Conditioning*

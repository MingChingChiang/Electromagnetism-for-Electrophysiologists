# 模組二：傳導介質的物理學
## 體積傳導與電位

> **課程設計理念**：本模組旨在打破「電路板思維」，建立「導電海洋」的心智模型。我們將用水、墨水、漣漪等視覺類比，取代抽象的數學推導。

---

## 導論：海洋，而非電線

### 一個危險的直覺

當你第一次學習電學時，教科書上畫的是什麼？

```
    ──────●──────────●──────
          │          │
          ▼          ▼
        燈泡        電阻
```

電流沿著電線流動，就像火車沿著鐵軌前進。這個「電路板模型（PCB Model）」在電子學中非常有用。

**但它在神經科學中是錯的。**

### 腦組織不是電路板

讓我們做一個思考實驗：

想像你在一杯鹽水中滴入一滴墨水。墨水會怎麼擴散？

```
    電路板模型（錯誤）          體積傳導模型（正確）
    
         ↓                         ○
    ─────●─────               ╱   │   ╲
         │                   ╱    │    ╲
         ▼                  ●─────●─────●
    單一路徑               ╲    │    ╱
                            ╲   │   ╱
                               ○
                          
                        三維擴散
```

在腦組織中，電流不會乖乖沿著「電線」走。它會像墨水一樣，**向所有方向同時擴散**。

這就是**體積傳導（Volume Conduction）**的核心概念。

### 為什麼這很重要？

當一個 CA1 錐體細胞（Pyramidal Cell）發放動作電位時：

1. 離子電流從細胞膜流出
2. 這些電流**立即**在三維空間中擴散
3. 你的電極記錄到的，是這個擴散電流產生的**電位場**

如果你用「電線」的思維來理解，你會問：「電流從哪裡流到哪裡？」

正確的問題是：「**電流場的空間分布是什麼樣子？**」

### 本模組的核心類比

| 錯誤模型 | 正確模型 |
|----------|----------|
| 電路板 | 導電海洋 |
| 電線中的電流 | 水中的墨水 |
| 單一路徑 | 三維擴散 |
| 歐姆定律（簡單版）| 電流密度場 |

接下來四天，我們將建立這個「導電海洋」的完整圖像。

---

## Day 1：電流密度（流動的本質）

**閱讀材料**：Cheng, *Field and Wave Electromagnetics*, Chapter 5

### 從「電流」到「電流密度」

在基礎電學中，我們說「電流 $I$ 是每秒通過的電荷量」，單位是安培（Ampere, A）。

但這個定義有個隱藏的假設：**電流被限制在一條線（電線）裡流動**。

在三維導體中，我們需要一個新概念：

> **電流密度（Current Density）**：$\vec{J}$，單位：A/m²

**物理意義**：在空間中的每一點，$\vec{J}$ 告訴我們：
- **方向**：電流往哪裡流
- **大小**：單位面積上流過多少電流

### 視覺化：水流穿過海綿

想像把水倒進一塊海綿：

```
        水流入
           ↓
    ┌──────────────┐
    │ ↓  ↓  ↓  ↓  │
    │  ↘ ↓ ↓ ↙   │
    │   ↘↓↓↙    │  ← 海綿（多孔介質）
    │    ↓↓     │
    │   ↙ ↘    │
    └──────────────┘
           ↓
        水流出
```

水不會只走一條路——它會分散到所有可能的路徑。在每一點，水流都有一個**方向**和**強度**。

這就是電流密度 $\vec{J}$ 在腦組織中的行為。

### 歐姆定律的場形式

你熟悉的歐姆定律是：$V = IR$

在連續介質中，我們有一個更基本的版本：

$$\vec{J} = \sigma \vec{E}$$

其中：
- $\vec{J}$：電流密度（A/m²）
- $\sigma$：電導率（Conductivity），單位 S/m（西門子每公尺）
- $\vec{E}$：電場（V/m）

**直覺理解**：電場 $\vec{E}$ 是「推力」，電導率 $\sigma$ 是「介質有多容易讓電流通過」，$\vec{J}$ 是結果。

### 電導率：材料的「通透性」

不同材料的電導率差異巨大：

| 材料 | 電導率 $\sigma$ (S/m) | 直覺描述 |
|------|----------------------|----------|
| 空氣 | $\approx 0$ | 絕緣體，電流無法通過 |
| 純水 | $\approx 10^{-4}$ | 很差的導體 |
| 腦組織 | $\approx 0.3$ | 中等導體（鹽水！）|
| 腦脊髓液 | $\approx 1.8$ | 較好的導體 |
| 銅 | $\approx 6 \times 10^7$ | 極佳導體 |

### 導師提點：為什麼腦是「鹽水」？

腦組織的電導率約為 0.3 S/m——這跟生理食鹽水（約 1-2 S/m）在同一個數量級。

為什麼？因為腦組織本質上就是**充滿離子的水溶液**：

- **細胞外液**：Na⁺、Cl⁻、K⁺ 離子在水中自由移動
- **細胞內液**：K⁺ 為主的離子溶液

這些離子就是電流的載體。當電場存在時，正離子往一個方向移動，負離子往相反方向移動——這就是**離子電流（Ionic Current）**。

```
    電場方向 →
    
    Na⁺ →  →  →
    Cl⁻ ←  ←  ←
    K⁺  →  →  →
    
    淨電流方向 →
```

**關鍵洞見**：我們記錄到的神經訊號，本質上是**離子在鹽水中移動**產生的電位變化。

### Day 1 檢核點

- [ ] 我能解釋「電流」和「電流密度」的差別嗎？
- [ ] 我能用海綿/水流的類比描述電流密度場嗎？
- [ ] 我理解為什麼腦組織是「離子導體」嗎？

---

## Day 2：漣漪效應（電位的空間分布）

**閱讀材料**：Griffiths, *Introduction to Electrodynamics*, Chapter 2.3; Feynman Lectures Vol II, Chapter 4

### 核心概念：電位是「電學高度」

讓我們先建立一個直覺：

**電位（Electric Potential, $\phi$）就像地形的高度。**

```
    高度 h                    電位 φ
       │                         │
    山頂 ●                    正電荷 ●
        ╲                        ╲
         ╲                        ╲
          ╲                        ╲
           ●                        ●
          平地                    零電位
```

- 水往**低處**流（重力驅動）
- 正電荷往**低電位**移動（電場驅動）

電位差（電壓）就是「電學高度差」——它決定了電流流動的方向和強度。

### 點電荷的電位公式

對於一個點電荷 $q$，在距離 $r$ 處的電位為：

$$\phi(r) = \frac{q}{4\pi\epsilon r} \propto \frac{1}{r}$$

**關鍵訊息**：電位隨距離衰減，衰減規律是 $1/r$。

### 視覺化：池塘中的漣漪

現在來到本模組最重要的類比：

**一個神經元發放動作電位，就像在池塘中丟入一顆石頭。**

```
            石頭落點（神經元）
                 ↓
                 ●
              ╱     ╲
            ╱         ╲
          ╱             ╲
        ╱                 ╲
      ●───────●───────●───────●
      ↑       ↑       ↑       ↑
    近處    稍遠    更遠    很遠
    振幅大  振幅中  振幅小  幾乎消失
```

漣漪（電位波動）向外擴散，但**振幅隨距離衰減**。

對於神經訊號：
- **靠近神經元**：訊號強，可能達到 1 mV
- **遠離神經元**：訊號弱，可能只剩幾 µV

### 距離決定一切

讓我們用具體數字感受一下 $1/r$ 衰減：

| 距離 (µm) | 相對電位強度 | 直覺描述 |
|-----------|--------------|----------|
| 10 | 100% | 貼著神經元 |
| 50 | 20% | 很近 |
| 100 | 10% | 一般記錄距離 |
| 500 | 2% | 較遠 |
| 1000 | 1% | LFP 主導區 |

**這就是為什麼電極位置如此關鍵**：移動 50 微米，訊號強度可能掉一半。

### 疊加原理：多個神經元的貢獻

現在想像池塘中同時丟入很多石頭：

```
    ●           ●
     ╲         ╱
      ╲       ╱
       ╲     ╱
        ◎ ← 電極位置
       ╱     ╲
      ╱       ╲
     ╱         ╲
    ●           ●
```

電極記錄到的電位是**所有漣漪的疊加**：

$$\phi_{\text{total}} = \phi_1 + \phi_2 + \phi_3 + \cdots = \sum_i \frac{q_i}{4\pi\epsilon r_i}$$

每個神經元貢獻一份，貢獻大小取決於距離。

### Day 2 檢核點

- [ ] 我能用「電學高度」來解釋電位嗎？
- [ ] 我記住了電位隨距離衰減的規律：$\phi \propto 1/r$ 嗎？
- [ ] 我能用「池塘漣漪」類比解釋多神經元記錄嗎？

---

## Day 3：各向異性（方向的重要性）

**閱讀材料**：進階選讀，關於組織結構對電場的影響

> **注意**：本日內容較為進階，初學者可以先跳過，待基礎穩固後再回來研讀。

### 核心概念：腦組織不是均質的

到目前為止，我們假設腦組織在所有方向上都一樣——電流可以等同地往任何方向流動。

**但這是一個簡化。**

真實的腦組織具有**各向異性（Anisotropy）**：電流在不同方向上流動的難易度不同。

### 白質是「光纖電纜」

最明顯的例子是**白質（White Matter）**：

```
    灰質（Gray Matter）           白質（White Matter）
    
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    
    神經元胞體隨機排列            軸突束平行排列
    → 大致各向同性               → 高度各向異性
```

白質由大量平行排列的**髓鞘軸突（Myelinated Axons）**組成。

### 平行 vs 垂直：電導率的差異

對於白質束：

$$\sigma_{\parallel} > \sigma_{\perp}$$

- $\sigma_{\parallel}$：沿著軸突方向的電導率（較高）
- $\sigma_{\perp}$：垂直於軸突方向的電導率（較低）

**直覺理解**：

想像你在竹林中行走：
- **沿著竹子**走：路徑暢通（$\sigma_{\parallel}$ 高）
- **穿越竹子**走：不斷被阻擋（$\sigma_{\perp}$ 低）

```
    沿軸突方向                 垂直軸突方向
    
    ═══════→═══════           ═══════════
         電流                      ↓ 電流
    ═══════→═══════           ═══════════
         容易！                    ↓ 困難
    ═══════→═══════           ═══════════
```

### 對記錄的影響

各向異性會**扭曲電位場的空間分布**：

```
    各向同性介質              各向異性介質
    
        ○                         ○
      ╱   ╲                     ╱   ╲
     ╱     ╲                  ╱╱     ╲╲
    ●   ●   ●                ●●       ●●
     ╲     ╱                  ╲╲     ╱╱
      ╲   ╱                     ╲   ╱
        ○                         ○
    
    等電位線是圓形             等電位線被拉長
```

**實際意義**：

1. 訊號可能沿著軸突束傳播得更遠
2. 從不同方向記錄同一個神經元，可能得到不同的波形
3. 源定位（Source Localization）需要考慮組織結構

### 何時需要考慮各向異性？

| 情況 | 是否需要考慮各向異性 |
|------|----------------------|
| 皮質灰質中的局部記錄 | 通常可忽略 |
| 海馬 CA1 錐體層 | 部分需要（樹突排列整齊）|
| 跨越白質的 ECoG/EEG | 必須考慮 |
| 脊髓記錄 | 必須考慮 |

對於你的 CA1 tetrode 記錄，各向異性的影響通常不是主要因素，但了解這個概念有助於理解更複雜的情況。

### Day 3 檢核點

- [ ] 我能解釋什麼是「各向異性」嗎？
- [ ] 我理解為什麼白質像「光纖電纜」嗎？
- [ ] 我知道何時需要（或不需要）考慮各向異性嗎？

---

## Day 4：綜合應用——「聆聽球」的概念

**閱讀材料**：綜合應用日，整合前三天的概念

### 核心問題：電極到底「聽到」什麼？

經過前三天的學習，我們現在可以回答這個根本問題：

> 當你把電極插入 CA1，它記錄到的訊號是什麼？

### 記錄體積（Recording Volume）

電極不只「聽」一個神經元——它「聽」一個**三維空間區域**內所有神經元的活動。

```
              記錄體積
            ╱         ╲
          ╱     ●       ╲
        ╱    ●     ●      ╲
       │   ●   ◎   ●      │  ← ◎ = 電極
        ╲    ●     ●      ╱
          ╲     ●       ╱
            ╲         ╱
```

這個區域的大小取決於：
- 電極的靈敏度（噪音水平）
- 神經元的發放強度
- 組織的電導率

### 加權函數：誰的聲音最大？

但不是每個神經元的貢獻都相等。根據 Day 2 學到的 $1/r$ 衰減：

$$W(r) \propto \frac{1}{r}$$

**加權函數 $W(r)$** 告訴我們：距離電極越近的神經元，對記錄訊號的貢獻越大。

```
    貢獻度
       │
     大 │●
       │ ●
       │   ●
       │     ●
       │       ●───────────
     小 │
       └────────────────────→ 距離 r
```

### 體育場類比：理解 Spike 與 LFP

這是本模組最實用的類比：

**想像你在一個擠滿人的體育場裡，戴著一個麥克風。**

```
                    ┌─────────────────────┐
                   ╱                       ╲
                  ╱    👤 👤 👤 👤 👤       ╲
                 │   👤 👤 👤 👤 👤 👤      │
                 │  👤 👤  🎤  👤 👤 👤     │  ← 你在這裡
                 │   👤 😱 👤 👤 👤 👤      │     😱 = 旁邊大叫的人
                  ╲    👤 👤 👤 👤 👤       ╱
                   ╲                       ╱
                    └─────────────────────┘
```

**你聽到什麼？**

1. **旁邊大叫的人（😱）**
   - 聲音很大、很清晰
   - 你可以分辨出他在說什麼
   - **這就是 Spike**：近處神經元的動作電位

2. **全場觀眾的歡呼聲**
   - 模糊的背景嗡嗡聲
   - 無法分辨個別人的聲音
   - **這就是 LFP**：遠處大量神經元活動的總和

### 數學表達

電極記錄到的電位是所有神經元貢獻的加權總和：

$$\phi_{\text{electrode}} = \sum_{i=1}^{N} W(r_i) \cdot \phi_i = \sum_{i=1}^{N} \frac{\phi_i}{r_i}$$

其中：
- $\phi_i$：第 $i$ 個神經元產生的電位
- $r_i$：第 $i$ 個神經元到電極的距離
- $W(r_i) = 1/r_i$：加權函數

### Spike vs LFP：距離的遊戲

| 訊號類型 | 來源 | 距離 | 特性 |
|----------|------|------|------|
| **Spike** | 少數近處神經元 | < 100 µm | 高頻（300-6000 Hz）、可分離 |
| **LFP** | 大量遠處神經元 | 100 µm - 數 mm | 低頻（< 300 Hz）、整體趨勢 |

**關鍵洞見**：

- Spike 和 LFP 不是兩種不同的「訊號」——它們是**同一個物理過程的不同空間尺度**
- Spike 是近場效應，LFP 是遠場效應
- 你的濾波器（高通/低通）只是在選擇看哪個尺度

### 回到你的實驗

對於 CA1 tetrode 記錄：

1. **Spike Sorting** 之所以可行，是因為近處的神經元（< 50-100 µm）貢獻主導
2. **Tetrode** 的四個電極間距（~25 µm）讓你能用三角定位法估計神經元位置
3. **LFP 分析**（如 Theta、Sharp-Wave Ripple）反映的是更大範圍的群體活動

### Day 4 檢核點

- [ ] 我能解釋「記錄體積」的概念嗎？
- [ ] 我能用體育場類比解釋 Spike 和 LFP 的差異嗎？
- [ ] 我理解加權函數 $W \propto 1/r$ 的物理意義嗎？

---

## 模組總結：從電路板到導電海洋

讓我們回顧這四天的心智模型轉換：

### 舊模型 vs 新模型

| 舊模型（電路板）| 新模型（導電海洋）|
|-----------------|-------------------|
| 電流沿電線流動 | 電流在三維空間擴散 |
| 單一路徑 | 電流密度場 $\vec{J}$ |
| 電壓是「位置」| 電位是「高度」，隨 $1/r$ 衰減 |
| 神經元 = 訊號源 | 神經元 = 池塘中的石頭 |
| 電極 = 接線端子 | 電極 = 麥克風 |

### 核心公式回顧

1. **歐姆定律（場形式）**：$\vec{J} = \sigma \vec{E}$

2. **電位衰減**：$\phi \propto 1/r$

3. **電極訊號**：$\phi_{\text{electrode}} = \sum_i \frac{\phi_i}{r_i}$

### 對實驗的啟示

1. **電極位置至關重要**：微米級的移動會顯著改變訊號
2. **Spike 是近場現象**：只有最近的神經元會產生可分離的 Spike
3. **LFP 是遠場現象**：反映大範圍的同步活動
4. **組織結構會扭曲電場**：白質、細胞層排列都有影響

### 連結到 Module 1

還記得 Module 1 的結論嗎？

> 低阻抗 → 低雜訊 → 高訊噪比

現在我們可以更完整地理解：

> **高品質神經記錄 = 電極阻抗 ↓ (Module 1) + 電極位置最佳化 (Module 2)**

---

## 延伸閱讀與參考文獻

1. Cheng, D. K. (1989). *Field and Wave Electromagnetics* (2nd ed.). Addison-Wesley. Chapter 5: Steady Electric Currents.

2. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 2.3: Electric Potential.

3. Feynman, R. P., Leighton, R. B., & Sands, M. (1964). *The Feynman Lectures on Physics, Vol. II*. Addison-Wesley. Chapter 4: Electrostatics.

4. Nunez, P. L., & Srinivasan, R. (2006). *Electric Fields of the Brain: The Neurophysics of EEG* (2nd ed.). Oxford University Press.

5. Buzsáki, G., Anastassiou, C. A., & Koch, C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. *Nature Reviews Neuroscience*, 13(6), 407-420.

6. Einevoll, G. T., Kayser, C., Logothetis, N. K., & Panzeri, S. (2013). Modelling and analysis of local field potentials for studying the function of cortical circuits. *Nature Reviews Neuroscience*, 14(11), 770-785.

---
---
---

# Module 2: The Physics of the Medium
## Volume Conduction & Electric Potential

> **Pedagogical Framework**: This module aims to replace the "Circuit Board" mental model with the "Conductive Ocean" model. We will use visual analogies—water, ink, ripples—instead of abstract mathematical derivations.

---

## Introduction: The Ocean, Not the Wire

### A Dangerous Intuition

When you first learned about electricity, what did the textbook draw?

```
    ──────●──────────●──────
          │          │
          ▼          ▼
        Bulb      Resistor
```

Current flows along wires, like a train on tracks. This "PCB Model" is incredibly useful in electronics.

**But it's wrong in neuroscience.**

### Brain Tissue is Not a Circuit Board

Let's do a thought experiment:

Imagine dropping a drop of ink into a glass of salt water. How does the ink spread?

```
    Circuit Board Model (Wrong)      Volume Conduction Model (Correct)
    
         ↓                                  ○
    ─────●─────                        ╱   │   ╲
         │                            ╱    │    ╲
         ▼                           ●─────●─────●
    Single Path                     ╲    │    ╱
                                      ╲   │   ╱
                                         ○
                          
                                  3D Diffusion
```

In brain tissue, current doesn't obediently follow "wires." It spreads like ink, **diffusing in all directions simultaneously**.

This is the core concept of **Volume Conduction**.

### Why Does This Matter?

When a CA1 pyramidal cell fires an action potential:

1. Ionic current flows out of the cell membrane
2. This current **immediately** spreads in three-dimensional space
3. What your electrode records is the **potential field** generated by this spreading current

If you think in terms of "wires," you'd ask: "Where does the current flow from and to?"

The correct question is: "**What does the spatial distribution of the current field look like?**"

### The Core Analogies of This Module

| Wrong Model | Correct Model |
|-------------|---------------|
| Circuit board | Conductive ocean |
| Current in wires | Ink in water |
| Single path | 3D diffusion |
| Ohm's Law (simple) | Current density field |

Over the next four days, we'll build the complete picture of this "conductive ocean."

---

## Day 1: Current Density (The Flow)

**Reading**: Cheng, *Field and Wave Electromagnetics*, Chapter 5

### From "Current" to "Current Density"

In basic electricity, we say "current $I$ is the amount of charge passing per second," measured in Amperes (A).

But this definition has a hidden assumption: **current is confined to flow in a line (a wire)**.

In a three-dimensional conductor, we need a new concept:

> **Current Density**: $\vec{J}$, Units: A/m²

**Physical Meaning**: At every point in space, $\vec{J}$ tells us:
- **Direction**: Where current is flowing
- **Magnitude**: How much current passes through a unit area

### Visualization: Water Flowing Through a Sponge

Imagine pouring water into a sponge:

```
        Water In
           ↓
    ┌──────────────┐
    │ ↓  ↓  ↓  ↓  │
    │  ↘ ↓ ↓ ↙   │
    │   ↘↓↓↙    │  ← Sponge (porous medium)
    │    ↓↓     │
    │   ↙ ↘    │
    └──────────────┘
           ↓
        Water Out
```

Water doesn't take just one path—it distributes across all possible routes. At every point, the water flow has a **direction** and **strength**.

This is how current density $\vec{J}$ behaves in brain tissue.

### Ohm's Law in Field Form

The Ohm's Law you know is: $V = IR$

In continuous media, we have a more fundamental version:

$$\vec{J} = \sigma \vec{E}$$

Where:
- $\vec{J}$: Current density (A/m²)
- $\sigma$: Conductivity, in S/m (Siemens per meter)
- $\vec{E}$: Electric field (V/m)

**Intuitive Understanding**: The electric field $\vec{E}$ is the "push," conductivity $\sigma$ is "how easily the medium lets current through," and $\vec{J}$ is the result.

### Conductivity: The "Permeability" of Materials

Different materials have vastly different conductivities:

| Material | Conductivity $\sigma$ (S/m) | Intuitive Description |
|----------|----------------------------|----------------------|
| Air | $\approx 0$ | Insulator, current cannot pass |
| Pure water | $\approx 10^{-4}$ | Very poor conductor |
| Brain tissue | $\approx 0.3$ | Moderate conductor (salt water!) |
| Cerebrospinal fluid | $\approx 1.8$ | Better conductor |
| Copper | $\approx 6 \times 10^7$ | Excellent conductor |

### Mentor's Note: Why is the Brain "Salt Water"?

Brain tissue conductivity is about 0.3 S/m—in the same order of magnitude as physiological saline (~1-2 S/m).

Why? Because brain tissue is essentially **an aqueous solution full of ions**:

- **Extracellular fluid**: Na⁺, Cl⁻, K⁺ ions moving freely in water
- **Intracellular fluid**: Primarily K⁺-dominated ionic solution

These ions are the charge carriers. When an electric field exists, positive ions move one way, negative ions move the opposite way—this is **ionic current**.

```
    Electric Field Direction →
    
    Na⁺ →  →  →
    Cl⁻ ←  ←  ←
    K⁺  →  →  →
    
    Net Current Direction →
```

**Key Insight**: The neural signals we record are fundamentally potential changes generated by **ions moving through salt water**.

### Day 1 Checkpoint

- [ ] Can I explain the difference between "current" and "current density"?
- [ ] Can I describe current density fields using the sponge/water analogy?
- [ ] Do I understand why brain tissue is an "ionic conductor"?

---

## Day 2: The Ripple Effect (Spatial Distribution of Potential)

**Reading**: Griffiths, *Introduction to Electrodynamics*, Chapter 2.3; Feynman Lectures Vol II, Chapter 4

### Core Concept: Potential is "Electrical Height"

Let's build an intuition first:

**Electric Potential ($\phi$) is like the height of terrain.**

```
    Height h                    Potential φ
       │                           │
    Peak ●                    Positive Charge ●
        ╲                          ╲
         ╲                          ╲
          ╲                          ╲
           ●                          ●
        Flat Ground              Zero Potential
```

- Water flows **downhill** (driven by gravity)
- Positive charges move toward **lower potential** (driven by the electric field)

Potential difference (voltage) is "electrical height difference"—it determines the direction and strength of current flow.

### The Point Charge Potential Formula

For a point charge $q$, the potential at distance $r$ is:

$$\phi(r) = \frac{q}{4\pi\epsilon r} \propto \frac{1}{r}$$

**Key Message**: Potential decays with distance, following a $1/r$ law.

### Visualization: Ripples in a Pond

Now for the most important analogy of this module:

**A neuron firing an action potential is like throwing a stone into a pond.**

```
            Stone Impact Point (Neuron)
                 ↓
                 ●
              ╱     ╲
            ╱         ╲
          ╱             ╲
        ╱                 ╲
      ●───────●───────●───────●
      ↑       ↑       ↑       ↑
    Close   Medium    Far   Very Far
    Large   Medium   Small  Nearly Gone
```

The ripples (potential fluctuations) spread outward, but **amplitude decays with distance**.

For neural signals:
- **Close to the neuron**: Strong signal, possibly 1 mV
- **Far from the neuron**: Weak signal, possibly just a few µV

### Distance Determines Everything

Let's feel the $1/r$ decay with concrete numbers:

| Distance (µm) | Relative Potential Strength | Intuitive Description |
|---------------|----------------------------|----------------------|
| 10 | 100% | Right next to the neuron |
| 50 | 20% | Very close |
| 100 | 10% | Typical recording distance |
| 500 | 2% | Further away |
| 1000 | 1% | LFP-dominated region |

**This is why electrode position is critical**: Moving 50 micrometers might cut your signal strength in half.

### Superposition: Contributions from Multiple Neurons

Now imagine many stones thrown into the pond simultaneously:

```
    ●           ●
     ╲         ╱
      ╲       ╱
       ╲     ╱
        ◎ ← Electrode Position
       ╱     ╲
      ╱       ╲
     ╱         ╲
    ●           ●
```

The potential recorded by the electrode is a **superposition of all ripples**:

$$\phi_{\text{total}} = \phi_1 + \phi_2 + \phi_3 + \cdots = \sum_i \frac{q_i}{4\pi\epsilon r_i}$$

Each neuron contributes, weighted by distance.

### Day 2 Checkpoint

- [ ] Can I explain potential using "electrical height"?
- [ ] Have I memorized the distance decay law: $\phi \propto 1/r$?
- [ ] Can I use the "pond ripples" analogy to explain multi-neuron recording?

---

## Day 3: Anisotropy (Direction Matters)

**Reading**: Advanced topic on how tissue structure affects electric fields

> **Note**: This day's content is more advanced. Beginners may skip ahead and return after building a solid foundation.

### Core Concept: Brain Tissue is Not Homogeneous

Until now, we've assumed brain tissue is the same in all directions—current can flow equally in any direction.

**But this is a simplification.**

Real brain tissue exhibits **Anisotropy**: current flows more easily in some directions than others.

### White Matter as "Fiber Optic Cables"

The most obvious example is **White Matter**:

```
    Gray Matter                      White Matter
    
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    ○ ○ ○ ○ ○                    ═══════════════
    
    Cell bodies randomly           Axon bundles aligned
    arranged                       in parallel
    → Roughly isotropic           → Highly anisotropic
```

White matter consists of large numbers of parallel **myelinated axons**.

### Parallel vs. Perpendicular: Conductivity Differences

For a white matter bundle:

$$\sigma_{\parallel} > \sigma_{\perp}$$

- $\sigma_{\parallel}$: Conductivity along the axon direction (higher)
- $\sigma_{\perp}$: Conductivity perpendicular to axons (lower)

**Intuitive Understanding**:

Imagine walking through a bamboo forest:
- Walking **along** the bamboo: Clear path ($\sigma_{\parallel}$ high)
- Walking **across** the bamboo: Constantly blocked ($\sigma_{\perp}$ low)

```
    Along Axons                  Across Axons
    
    ═══════→═══════           ═══════════
         Current                    ↓ Current
    ═══════→═══════           ═══════════
         Easy!                      ↓ Difficult
    ═══════→═══════           ═══════════
```

### Impact on Recording

Anisotropy **distorts the spatial distribution of the potential field**:

```
    Isotropic Medium              Anisotropic Medium
    
        ○                             ○
      ╱   ╲                         ╱   ╲
     ╱     ╲                      ╱╱     ╲╲
    ●   ●   ●                    ●●       ●●
     ╲     ╱                      ╲╲     ╱╱
      ╲   ╱                         ╲   ╱
        ○                             ○
    
    Isopotential lines           Isopotential lines
    are circular                 are elongated
```

**Practical Implications**:

1. Signals may propagate further along axon bundles
2. Recording the same neuron from different directions may yield different waveforms
3. Source localization must account for tissue structure

### When to Consider Anisotropy?

| Situation | Need to Consider Anisotropy? |
|-----------|------------------------------|
| Local recording in cortical gray matter | Usually negligible |
| Hippocampal CA1 pyramidal layer | Partially (dendrites are aligned) |
| ECoG/EEG crossing white matter | Must consider |
| Spinal cord recording | Must consider |

For your CA1 tetrode recordings, anisotropy is usually not a primary factor, but understanding this concept helps with more complex situations.

### Day 3 Checkpoint

- [ ] Can I explain what "anisotropy" means?
- [ ] Do I understand why white matter acts like "fiber optic cables"?
- [ ] Do I know when I need (or don't need) to consider anisotropy?

---

## Day 4: Synthesis — The "Listening Sphere" Concept

**Reading**: Synthesis day—integrate concepts from the previous three days

### Core Question: What Does the Electrode Actually "Hear"?

After the past three days of study, we can now answer this fundamental question:

> When you insert an electrode into CA1, what signal does it record?

### The Recording Volume

An electrode doesn't just "hear" one neuron—it "hears" the activity of all neurons within a **three-dimensional region of space**.

```
              Recording Volume
            ╱         ╲
          ╱     ●       ╲
        ╱    ●     ●      ╲
       │   ●   ◎   ●      │  ← ◎ = Electrode
        ╲    ●     ●      ╱
          ╲     ●       ╱
            ╲         ╱
```

The size of this region depends on:
- Electrode sensitivity (noise floor)
- Neuronal firing strength
- Tissue conductivity

### The Weighting Function: Whose Voice is Loudest?

Not every neuron contributes equally. Based on the $1/r$ decay we learned on Day 2:

$$W(r) \propto \frac{1}{r}$$

The **weighting function $W(r)$** tells us: neurons closer to the electrode contribute more to the recorded signal.

```
    Contribution
       │
    High│●
       │ ●
       │   ●
       │     ●
       │       ●───────────
    Low│
       └────────────────────→ Distance r
```

### The Stadium Analogy: Understanding Spikes vs. LFP

This is the most practical analogy of this module:

**Imagine you're in a crowded stadium, wearing a microphone.**

```
                    ┌─────────────────────┐
                   ╱                       ╲
                  ╱    👤 👤 👤 👤 👤       ╲
                 │   👤 👤 👤 👤 👤 👤      │
                 │  👤 👤  🎤  👤 👤 👤     │  ← You are here
                 │   👤 😱 👤 👤 👤 👤      │     😱 = Person shouting next to you
                  ╲    👤 👤 👤 👤 👤       ╱
                   ╲                       ╱
                    └─────────────────────┘
```

**What do you hear?**

1. **The person shouting next to you (😱)**
   - Very loud, very clear
   - You can make out what they're saying
   - **This is a Spike**: Action potential from a nearby neuron

2. **The crowd cheering throughout the stadium**
   - A fuzzy background hum
   - Cannot distinguish individual voices
   - **This is LFP**: The sum of activity from many distant neurons

### Mathematical Expression

The potential recorded by the electrode is a weighted sum of all neuronal contributions:

$$\phi_{\text{electrode}} = \sum_{i=1}^{N} W(r_i) \cdot \phi_i = \sum_i \frac{\phi_i}{r_i}$$

Where:
- $\phi_i$: Potential generated by the $i$-th neuron
- $r_i$: Distance from the $i$-th neuron to the electrode
- $W(r_i) = 1/r_i$: Weighting function

### Spike vs. LFP: The Distance Game

| Signal Type | Source | Distance | Characteristics |
|-------------|--------|----------|-----------------|
| **Spike** | Few nearby neurons | < 100 µm | High frequency (300-6000 Hz), separable |
| **LFP** | Many distant neurons | 100 µm - several mm | Low frequency (< 300 Hz), aggregate trend |

**Key Insight**:

- Spike and LFP are not two different "signals"—they are **different spatial scales of the same physical process**
- Spikes are near-field effects, LFP is a far-field effect
- Your filters (high-pass/low-pass) are just selecting which scale to observe

### Back to Your Experiment

For CA1 tetrode recording:

1. **Spike Sorting** is possible because nearby neurons (< 50-100 µm) dominate the contribution
2. **Tetrode** inter-electrode spacing (~25 µm) allows triangulation to estimate neuron position
3. **LFP analysis** (e.g., Theta, Sharp-Wave Ripple) reflects larger-scale population activity

### Day 4 Checkpoint

- [ ] Can I explain the concept of "recording volume"?
- [ ] Can I use the stadium analogy to explain the difference between Spikes and LFP?
- [ ] Do I understand the physical meaning of the weighting function $W \propto 1/r$?

---

## Module Summary: From Circuit Board to Conductive Ocean

Let's review the mental model transformation over these four days:

### Old Model vs. New Model

| Old Model (Circuit Board) | New Model (Conductive Ocean) |
|---------------------------|------------------------------|
| Current flows along wires | Current spreads in 3D space |
| Single path | Current density field $\vec{J}$ |
| Voltage is "position" | Potential is "height," decaying as $1/r$ |
| Neuron = signal source | Neuron = stone thrown in pond |
| Electrode = terminal | Electrode = microphone |

### Core Formulas Review

1. **Ohm's Law (Field Form)**: $\vec{J} = \sigma \vec{E}$

2. **Potential Decay**: $\phi \propto 1/r$

3. **Electrode Signal**: $\phi_{\text{electrode}} = \sum_i \frac{\phi_i}{r_i}$

### Implications for Your Experiments

1. **Electrode position is critical**: Micrometer-scale movements significantly change the signal
2. **Spikes are near-field phenomena**: Only the closest neurons produce separable spikes
3. **LFP is a far-field phenomenon**: Reflects large-scale synchronized activity
4. **Tissue structure distorts the field**: White matter, cell layer arrangements all have effects

### Connection to Module 1

Remember the conclusion from Module 1?

> Low impedance → Low noise → High SNR

Now we can understand more completely:

> **High Quality Neural Recording = Electrode Impedance ↓ (Module 1) + Optimal Electrode Positioning (Module 2)**

---

## Further Reading and References

1. Cheng, D. K. (1989). *Field and Wave Electromagnetics* (2nd ed.). Addison-Wesley. Chapter 5: Steady Electric Currents.

2. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press. Chapter 2.3: Electric Potential.

3. Feynman, R. P., Leighton, R. B., & Sands, M. (1964). *The Feynman Lectures on Physics, Vol. II*. Addison-Wesley. Chapter 4: Electrostatics.

4. Nunez, P. L., & Srinivasan, R. (2006). *Electric Fields of the Brain: The Neurophysics of EEG* (2nd ed.). Oxford University Press.

5. Buzsáki, G., Anastassiou, C. A., & Koch, C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. *Nature Reviews Neuroscience*, 13(6), 407-420.

6. Einevoll, G. T., Kayser, C., Logothetis, N. K., & Panzeri, S. (2013). Modelling and analysis of local field potentials for studying the function of cortical circuits. *Nature Reviews Neuroscience*, 14(11), 770-785.

---

*Module 2 Complete. Proceed to Module 3: The Amplifier — Input Impedance & Signal Conditioning*

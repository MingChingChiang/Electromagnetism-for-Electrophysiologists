# Electromagnetism for Electrophysiologists
**電生理學家的電磁學互動學習指南**

> **[🚀 Open Live Interactive Study Guide / 直連互動式網頁](https://mingchingchiang.github.io/Electromagnetism-for-Electrophysiologists/)**
> *(Supports one-click **EN / 繁體中文** toggle, **Dark / Light** mode, colour-blind-safe equations, and local progress tracking)*

---

## Overview 專案簡介

A five-module interactive study guide distilling the core electromagnetism concepts from **David J. Griffiths** (*Introduction to Electrodynamics*) and **The Feynman Lectures on Physics, Vol. II** specifically for neuroscientists and electrophysiologists.

專為神經科學與電生理研究人員設計的五模組互動學習教材，萃取 **Griffiths**（嚴謹推導）與 **費曼物理學講義第二冊**（物理直覺）中最核心的電磁學觀念，並搭配 15 個即時互動物理實驗室與 4 份 Python 模擬 Notebook。

---

## Modules & Interactive Labs 模組與互動實驗

| Module | Topic | Interactive Labs |
|---|---|---|
| **Module 0** | Vector Calculus 向量微積分 | Animated Gradient ($\nabla\varphi$ vs $-\nabla\varphi$ with equipotential contours), Divergence ($\nabla\cdot\vec{E}$), and Curl ($\nabla\times\vec{E}$) |
| **Module 1** | Electrode Physics 感測器的物理學 | Sea of Electrons & Feynman Hollow Shell · Fractal Surface & Double Layer · 1 kHz Bode Plot Gatekeeper |
| **Module 2** | Volume Conduction 體積傳導與電位 | Conductive Ocean ($1/r$ superposition & $\vec{J}$ field) · White-Matter Anisotropy ($\sqrt{\sigma_\parallel/\sigma_\perp}$) · Listening Sphere (Spike vs. LFP) |
| **Module 3** | Monopoles & Dipoles 單極子與偶極子 | Monopole ($1/r$) vs. Dipole ($1/r^2$) Cancellation · Propagating AP Current Dipole & Extracellular Waveform · Spike Sorting & Noise Floor |
| **Module 4** | Noise & Transport 雜訊與傳輸 | Faraday's Law & Twisted-Pair Flux Cancellation · Transmission Line Reflection & Headstage Buffer · Causal vs. Zero-Phase (`filtfilt`) Filtering |

---

## Repository Contents 檔案結構

- **`index.html`** — GitHub Pages entry point (live interactive study guide)
- **`電生理電磁學互動學習指南.html`** — Online single-file interactive study guide (lightweight, loads KaTeX via CDN)
- **`電生理電磁學互動學習指南_offline.html`** — Fully self-contained offline version with embedded KaTeX & math fonts (works without internet)
- **`notebooks/`** — 4 Python/Jupyter simulation notebooks (`sim_M1` – `sim_M4`) using NumPy, SciPy, and Matplotlib
- **`Module1~4_*_Study_Guide.md`** — Bilingual Markdown study notes (Traditional Chinese + English)
- **`vector_calculus_learning_tool.jsx`** — React component source for Module 0 vector field animations

---

## Offline Usage 離線閱讀

Download `電生理電磁學互動學習指南_offline.html` and open it directly in any modern browser — all equations, fonts, and interactive physics simulations work completely offline.

---

## Credits & References 致謝與參考文獻

- Curated and tested by **MingChingChiang** with AI collaboration (**Claude** & **Gemini**).
- Primary references:
  - Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press.
  - Feynman, R. P., Leighton, R. B., & Sands, M. (1964). *The Feynman Lectures on Physics, Vol. II*. Addison-Wesley.
  - Buzsáki, G., Anastassiou, C. A., & Koch, C. (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. *Nature Reviews Neuroscience, 13*(6), 407–420.
  - Gold, C., Henze, D. A., Koch, C., & Buzsáki, G. (2006). On the origin of the extracellular action potential waveform. *Journal of Neurophysiology, 95*(5), 3113–3128.

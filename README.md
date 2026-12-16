# Bahria University CGPA to Percentage Calculator (2026)

[![Live Demo](https://shields.io)](https://<YOUR-GITHUB-USERNAME>.github.io/bahria-university-cgpa-to-percentage-calculator/)
[![Zero Dependencies](https://shields.io)](#architecture--engineering-practices)
[![Client-Side Only](https://shields.io)](#security--privacy-highlights)

A free, fast, privacy-first **Bahria University (BUIC, BUKC, BULC) CGPA to Percentage Equivalence Calculator** and **Target CGPA Finder** with an interactive y = mx + c piecewise linear graph.

---

## Live Tool
**[Use the Bahria University CGPA to Percentage Calculator Here](https://bilalraza9170.github.io/bahria-university-cgpa-to-percentage-calculator/)**

---

## Why This Tool Exists
Unlike universities that apply a flat `CGPA × 25` multiplier, Bahria University maps final CGPAs onto equivalence percentages using **piecewise linear interpolation** across stepped academic bands. 

For example, in the First Division band (`3.00 – 3.66` CGPA), equivalence follows the exact straight-line equation:

$$\text{Percentage} = (22.2 \times \text{CGPA}) + 5.29$$

* **3.20 CGPA** → **76.33%**
* **3.37 CGPA** (3.3653) → **80.00%**
* **3.45 CGPA** → **81.88%**

This calculator lets students convert any CGPA (`0.00 – 4.00`) into an estimated equivalence percentage—or work backward from a **Target Percentage** (such as `80.00%`) to find the exact minimum CGPA required.

---

## Key Features
* **Two-Way Conversion:** Switch between **CGPA → Percentage** and **Target % → Required CGPA** in one click.
* **Full `0.00 – 4.00` Bracket Coverage:** Handles every division band seamlessly without inaccurate flat-multiplier distortion.
* **Interactive HTML5 Canvas Graph:** Plots the piecewise y = mx + c curve and highlights your exact `(CGPA, Percentage)` coordinate in real time.
* **Mobile-First & Lightweight:** Loads instantly on 3G/4G mobile connections with zero external libraries.
* **100% Free & Private:** Runs entirely client-side in your browser—no ads, no paywalls, and zero data tracking.

---

## Piecewise Equivalence Brackets

| CGPA Range | Percentage Span | Linear Equation (y = mx + c) | Academic Band |
| :--- | :--- | :--- | :--- |
| **3.67 – 4.00** | 86.76% – 94.00% | y = 21.93x + 6.29 | Distinction Band |
| **3.00 – 3.66** | 71.89% – 86.76% | y = 22.20x + 5.29 | First Division (Verified Anchors) |
| **2.00 – 2.99** | 60.00% – 71.89% | y = 11.89x + 36.22 | Second Division |
| **1.00 – 1.99** | 50.00% – 60.00% | y = 10.00x + 40.00 | Pass / Third Division |
| **0.00 – 0.99** | 0.00% – 50.00% | y = 50.00x + 0.00 | Probation / Fail Band |

---

## Architecture & Engineering Practices
Built using vanilla ES6 modules with **Separation of Concerns (SoC)** and zero third-party dependencies:

```text
bahria-university-cgpa-to-percentage-calculator/
├── index.html      # Semantic HTML5, SEO metadata & strict Content Security Policy (CSP)
├── styles.css      # Mobile-first responsive CSS variables & layout
├── brackets.js     # Pure mathematical interpolation functions (zero DOM coupling)
├── graph.js        # High-DPI HTML5 <canvas> y = mx + c plotter
└── app.js          # UI state controller & event listeners
```

### Security & Privacy Highlights
* **Zero Backend Attack Surface:** All computations happen locally in the browser; no user data is transmitted or stored.
* **Strict Content Security Policy (CSP):** Blocks inline script execution and external origins (`default-src 'self'; script-src 'self'; object-src 'none'`), mitigating Cross-Site Scripting (XSS).
* **Supply-Chain Safe:** Zero npm packages or external CDN scripts that could introduce vulnerabilities.

---

## Disclaimer
This is an independent, student-built utility calibrated against verified Bahria University equivalence anchors (`3.20 = 76.33%`, `3.45 = 81.88%`). Because equivalence policies can vary slightly by intake year and degree program, always verify your final percentage with your official transcript or the **Bahria University Examination Office** before submitting formal FPSC, PPSC, or scholarship applications.

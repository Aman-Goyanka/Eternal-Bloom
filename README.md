<div align="center">

# 🌸 EternalBloom

### A flower made of love, written in 117 languages.

A cinematic 3D experience where **approximately 23,000 expressions of “I love you”** come together to form a blooming flower — each written in its own script.

<br/>

[![🌸 Explore the Live Website](https://img.shields.io/badge/🌸_Explore-Live_Website-ec4899?style=for-the-badge)](https://eternalbloom.amangoyanka.eu.cc/)

**[Visit EternalBloom](https://eternalbloom.amangoyanka.eu.cc/)** — experience the flower directly in your browser.

<br/>

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=threedotjs)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![GSAP](https://img.shields.io/badge/Animation-GSAP-88CE02?logo=greensock&logoColor=black)](https://gsap.com/)

<br/>

**A little reminder that love speaks every language.** 💗

</div>

---

## ✨ The idea

What if a flower could be made entirely out of words?

Love Words Flower turns thousands of multilingual expressions of *“I love you”* into a living, breathing 3D bloom. The experience begins with a tiny bud, grows a stem and leaves, then slowly unfolds layer by layer into a full flower above a glossy reflective floor.

There are no conventional flower meshes: the petals, leaves, stem, and centre are formed from text.

> 🌍 **117 languages · ~23,000 sentences · One flower**

---

## 🌷 The experience

- 🌱 **A growing story** — watch a small bud rise and transform into a full bloom.
- 💬 **Typography as geometry** — every visible part of the flower is built from multilingual text.
- 🌏 **Many scripts, one message** — expressions are displayed in their native writing systems.
- 🎥 **Cinematic animation** — a coordinated camera and flower sequence brings the scene to life.
- 🪞 **Reflective finish** — the flower blooms above a glossy mirror-like surface.
- 🖱️ **Explore the result** — orbit around the finished flower and zoom in or out.

---

## 🧰 Built with

| Technology | What it does |
|---|---|
| [React](https://react.dev/) | UI and application structure |
| [Three.js](https://threejs.org/) | Real-time 3D rendering |
| [React Three Fiber](https://r3f.docs.pmnd.rs/) | React renderer for Three.js |
| [GSAP](https://gsap.com/) | Animation timeline and choreography |
| GLSL | Custom GPU shaders and text movement |
| [Vite](https://vite.dev/) | Development server and production builds |

---

## ⚡ Quick start — no installation required

Want to try the flower without installing Node.js, npm, or project dependencies?

1. Open the [`code/love-flower-standalone.html`](code/love-flower-standalone.html) file from this repository.
2. Download it using GitHub's **Download raw file** option.
3. Open the downloaded HTML file directly in a modern browser (double-click it).

That's it — the standalone version includes the application bundle and styles in one HTML file. No terminal commands, package installation, or development server are required. A modern browser with WebGL support is needed.

If your browser blocks local HTML execution, try another modern browser or use the regular Vite workflow below.

## 🚀 Run it locally

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)
- A modern browser with WebGL support

### 1. Clone the repository

```bash
git clone https://github.com/A2gamer2345V/i-love-you-flower.git
cd i-love-you-flower/code
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite — usually `http://localhost:5173`.

### 4. Create a production build

```bash
npm run build
```

To create a single self-contained HTML build:

```bash
npm run build:single
```

The single-file output is generated in `code/dist-single/`.

---

## 🎮 Controls

| Action | Control |
|---|---|
| Rotate / orbit | Click and drag |
| Zoom | Scroll |
| Replay the animation | Press `R` |

There is no on-screen control panel; the experience is designed to unfold on its own.

---

## ⏳ The 30-second bloom

| Time | What happens |
|:---:|---|
| 0–5s | A tiny closed bud appears on a short stem. |
| 5–10s | The bud grows, rises, and begins forming leaves and sepals. |
| 10–16s | The outer petals unfold one by one. |
| 16–23s | Inner petals assemble and the centre takes shape. |
| 23–27s | The full flower settles into a gentle sway. |
| 27–30s | The camera pulls back, revealing the flower and its reflection. |

After the sequence, you can freely explore the finished scene.

---

## 🗂️ Project structure

```text
code/
├── index.html
├── package.json
├── vite.config.js
├── love-flower-standalone.html
├── tools/
│   └── build_fonts.py
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── animations/
    │   └── growthTimeline.js
    ├── components/
    │   ├── CameraController.jsx
    │   ├── Experience.jsx
    │   ├── ParticleSystem.jsx
    │   ├── ReflectiveFloor.jsx
    │   └── TypographyFlower.jsx
    ├── fonts/
    ├── love/
    ├── shaders/
    │   └── wordShaders.js
    └── utils/
        ├── languageData.json
        ├── petalCoordinates.js
        ├── textAtlas.js
        ├── typographyPlacement.js
        └── fonts.js
```

### A little under the hood

- **Text atlas:** multilingual glyphs are shaped into a texture atlas.
- **Flower guides:** parametric surfaces describe where each text element belongs.
- **GPU animation:** custom shaders move, bend, and animate the text in 3D.
- **Instanced rendering:** the typography is rendered efficiently, keeping draw calls low.

The text-atlas approach helps preserve complex writing systems that may not render correctly with simpler 3D text approaches.

---

## 🛠️ Customisation

Want to experiment? These are useful places to start:

| What to change | Where to look |
|---|---|
| Flower shape and petal layout | `src/utils/petalCoordinates.js` |
| Density of the flower | `buildFlower(..., { density })` in `src/App.jsx` |
| Animation timing and camera | `src/animations/growthTimeline.js` |
| Shader effects and movement | `src/shaders/wordShaders.js` |
| Reflection appearance | `src/components/ReflectiveFloor.jsx` |
| Language data | `src/utils/languageData.json` |

After changing language data, the font subsets can be regenerated with:

```bash
npm run fonts
```

---

## 📜 Credits, assets & licensing

This repository uses third-party software and font assets. Their original copyright notices and license terms remain applicable. In particular, bundled fonts retain their respective **SIL Open Font License** terms. Please preserve third-party notices when redistributing those components.

**Project license status:** No repository-level `LICENSE` file is currently included. The `license` field in `code/package.json` says `ISC`, but that metadata alone is not the full license text. Please confirm the intended project license with the rights holder before redistributing the project or describing it as MIT-licensed.

---

<div align="center">

### 💗 Made of words. Built with code. Inspired by love.

**Aman Goyanka**

<br/>

*Made with care by Aman Goyanka.*

</div>

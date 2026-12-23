<div align="center">

# ✊ ✋ ✌️ RPS Showdown

**A pixel-art rock-paper-scissors game for the browser, built in p5.js and p5play.**

Made by Team St. Marcellinus (Stream 1) at the **2024 Sheridan Game Making Competition**.

![p5.js](https://img.shields.io/badge/p5.js-ED225D?style=for-the-badge&logo=p5dotjs&logoColor=white)
![p5play](https://img.shields.io/badge/p5play_v3-1E90FF?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

![RPS Showdown running on our table at the competition, with the printed rock and scissors cards in front](assets/rps-showdown-table.jpg)

<p align="center"><em>Our table at the competition: the title screen running in the browser, and the printed rock and scissors cards.</em></p>

---

## 🎬 Demo

<p align="center">
  <a href="https://immich.ishaan-lab.dev/share/DT4tdQuIWwBiYy-MRArFLmoMAvqrl6zONhZP0VuTZSCccBcgow1tkTMLVnDNYNuOaFo">
    <img src="assets/demo-thumbnail.jpg" alt="Watch the RPS Showdown demo: holding up the scissors card to the webcam" width="560">
  </a>
  <br>
  <em>Click to watch a short clip of the game reacting to a scissors card held up to the webcam.</em>
</p>

## 🎮 About the game

RPS Showdown turns rock-paper-scissors into a pixel-art showdown. Two characters face off across floating platforms, each with a health bar, and you play by holding printed rock, paper and scissors cards up to the webcam. A [Teachable Machine](https://teachablemachine.withgoogle.com/) image model reads which card you're showing.

The title screen leads to four menus:

| Menu | What it's for |
| --- | --- |
| **Play** | Start a match |
| **Tutorial** | Learn how a round works |
| **Settings** | Adjust the game |
| **Credits** | The team behind it |

The cards come in red and blue, one colour for each player.

## 📁 What's in this repo

> **Note:** this repo holds the early prototype from the start of the competition: a p5play physics test with a player sprite that runs and jumps across a tile map. The finished RPS Showdown build (menus, pixel art and gameplay) isn't in the repo yet.

```
.
├── assets/                  Photo and demo thumbnail for this README
└── GameMaking Comp-2024/
    ├── index.html           Loads p5.js, p5play and the sketch
    ├── sketch.js            Game code
    ├── p5soundtest.mp3      Sound test clip
    ├── package.json         Packages for working offline
    └── jsconfig.json        Editor autocomplete for p5 and p5play
```

## 🚀 Run it locally

The game is a static web page, so any local web server works.

**Option 1: VS Code**

1. Open the repo folder in VS Code.
2. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.
3. Open `GameMaking Comp-2024/index.html` and click **Go Live** in the bottom right.

**Option 2: Python**

```bash
cd "GameMaking Comp-2024" && python3 -m http.server 5500
```

Then open http://localhost:5500 in your browser.

The page loads p5.js and p5play from a CDN, so it needs an internet connection. To work offline, run `npm install` in `GameMaking Comp-2024` and switch to the offline script links in `index.html`.

### Controls (prototype)

| Key | Action |
| --- | --- |
| ← / → | Move |
| ↑ | Jump (while on the ground) |
| ↓ | Drop faster |

## 🛠️ Built with

- [p5.js](https://p5js.org/) for drawing and input
- [p5play v3](https://p5play.org/) for sprites, tiles and physics
- [p5.sound](https://p5js.org/reference/#/libraries/p5.sound) for audio
- [Teachable Machine](https://teachablemachine.withgoogle.com/) for recognizing the cards through the webcam

## 👥 Team

**St. Marcellinus, Stream 1**

- Jayden Coutinho ([@jayden-cou](https://github.com/jayden-cou))
- Ishaan Abraham ([@Choc-Shake](https://github.com/Choc-Shake))
- Kristen Lai

Built for the 2024 Sheridan Game Making Competition.

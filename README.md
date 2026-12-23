<div align="center">

# ✊ ✋ ✌️ RPS Showdown

**A two-player pixel-art rock-paper-scissors brawler for the browser, built in p5.js and p5play.**

Made by Team St. Marcellinus (Stream 1) at the **2024 Sheridan Game Making Competition**.

![p5.js](https://img.shields.io/badge/p5.js-ED225D?style=for-the-badge&logo=p5dotjs&logoColor=white)
![p5play](https://img.shields.io/badge/p5play_v3-1E90FF?style=for-the-badge)
![ml5.js](https://img.shields.io/badge/ml5.js-6F42C1?style=for-the-badge)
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

RPS Showdown is a two-player pixel-art brawler where rock, paper and scissors are your power-ups. Both players share one keyboard and fight across floating platforms until one health bar runs out.

- **Brawl:** run, jump, down-slam and punch your opponent. Falling off the map costs health.
- **Power-ups:** an ability block drops from the sky about every ten seconds. Grab one to get a rock to throw, scissors to dash with, or paper that heals you.
- **Maps:** fight on grass, desert and snow stages, or play the tutorial map that walks you through the controls.
- **Webcam cards:** the game watches the webcam with a [Teachable Machine](https://teachablemachine.withgoogle.com/) image model and shows which printed card it sees.

The title screen leads to Play, Tutorial, Settings and Credits.

### Controls

| Action | Player 1 | Player 2 |
| --- | --- | --- |
| Move | A / D | ← / → |
| Jump | W | ↑ |
| Down-slam (in the air) | S | ↓ |
| Punch | C | M |
| Use power-up | V | N |

## 📁 What's in this repo

```
.
├── assets/                     Photo and demo thumbnail for this README
└── GameMaking Comp-2024/
    ├── index.html              Loads p5.js, p5play, ml5 and the game
    ├── sketch.js               The game (menus, maps, players, power-ups)
    ├── assets/                 Character sprites, tiles, power-ups and backgrounds
    ├── PixelifySans.ttf        Pixel font
    ├── PermanentMarker.ttf     Marker font
    ├── fast-8_Bit_Adventure.mp3  Music
    ├── package.json            Packages for working offline
    └── jsconfig.json           Editor autocomplete for p5 and p5play
```

> **Note:** this is the last saved version of the game, from May 6, 2024. Two files from that save are missing: the Teachable Machine `model/` folder and the character preview image `assets/Boy_Adventure_Pre.png`. The game still runs without them, but the webcam card reading only works once `model/` (with `model.json`, `metadata.json` and `weights.bin`) is added to the game folder.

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

Then open http://localhost:5500 in your browser and allow webcam access when asked.

The page loads p5.js, p5play and ml5 from a CDN, so it needs an internet connection.

## 🛠️ Built with

- [p5.js](https://p5js.org/) for drawing and input
- [p5play v3](https://p5play.org/) for sprites, tiles and physics
- [p5.sound](https://p5js.org/reference/#/libraries/p5.sound) for audio
- [ml5.js](https://ml5js.org/) and [Teachable Machine](https://teachablemachine.withgoogle.com/) for reading the cards through the webcam

## 👥 Team

**St. Marcellinus, Stream 1**

- Jayden Coutinho ([@jayden-cou](https://github.com/jayden-cou))
- Ishaan Abraham ([@Choc-Shake](https://github.com/Choc-Shake))
- Kristen Lai

Built for the 2024 Sheridan Game Making Competition.

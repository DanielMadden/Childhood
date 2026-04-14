# Eat The Cake

A browser-based game I built as a kid — one of my earliest programming projects. Minecraft-themed sprites, multiple game versions, and way more features than a child had any business implementing.

## Versions

### ETC — Original
The first version. Pure HTML, CSS, and vanilla JavaScript. A simple game loop with collectible cakes, multiple difficulty settings, power-ups, and a cast of Minecraft-skin characters to play as.

**Features:**
- Multiple cake types (Lava, Ender, Lightning, Pumpkin, and more)
- Biome-themed backgrounds (Grass, Nether, Ender, Water, Iron, Aether, Marsh)
- Power-ups: Speed, Magnet, Teleport, Grace, Boosts, Flash
- Playable skins including Steve, Ninja, Robot Steve, Red Dino, Panda, and others
- Difficulty selector (Easy / Med / Hard / Impossible)
- Sound effects (hurt, money, pling)
- Animated sprites and GIFs throughout

### Etc2 — Version 2
A JavaScript-only rewrite (`ETC2.js`, `ETC2Game.js`), likely an experimental mid-step between the original and the remaster.

### EtcR — Remastered
The most feature-complete version, built with jQuery. A significant upgrade over the original with a full UI system.

**Added in the remaster:**
- **Shop system** — buy skins and upgrades with in-game currency
- **Skin categories** — People, Animals (Bat, Bunny, Chicken, Cow, Pig, Sheep, Squid, Mooshroom), Monsters (Creeper, Enderman, Slime, Blaze, Herobrine)
- **XP & leveling system** with an animated XP bar
- **Music player** with multiple tracks (Aeriths, Assault, Clowns, Cyarons, Deeper, F-Further, King Desert)
- **Custom alert system** — replaced browser alerts with styled in-game popups
- **Tutorial system** with animated progress indicators
- **Animated cake types** (Ender, Slender with frame-by-frame sprite sheets)
- **Screen sizer** for responsive layout
- **Credits screen**

## Tech

- Vanilla HTML/CSS/JavaScript (ETC, Etc2)
- jQuery (EtcR)
- No build tools, no frameworks — just files you open in a browser

## How to Play

Open `ETC/ETC.html`, `ETC2.html`, or `EtcR/ETCR.html` directly in a browser. No server required.

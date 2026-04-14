# Childhood — CLAUDE.md

## What This Is
"Eat The Cake" (ETC) — a browser-based Minecraft-themed game built as a kid. Three versions representing progression in complexity. Pure HTML/CSS/JS, no build tools, no dependencies. Open directly in a browser.

## Versions
```
ETC/              # Original — vanilla JS game loop
  ETC.html        # Entry point
  Css/ETCR.css    # Styles
  Js/Etc/Game.js  # Core game logic
  Images/         # All sprites, backgrounds, power-up icons
  Sounds/         # Hurt, money, pling sound effects

Etc2/             # V2 rewrite — JS only
  ETC2.js
  ETC2Game.js

EtcR/             # Remaster — jQuery, full feature set
  ETCR.html       # Entry point
  JQSrc/jQuery.js # Bundled jQuery
  Js/EtcR/        # Modular JS files (Game, Shop, Music, Skins, XP, etc.)
  Images/ETCR/    # Full sprite library (BGs, Cakes, Skins, Controls, UI)

ETC2.html         # Standalone ETC2 entry point
```

## EtcR Features
- Shop system with purchasable skins and upgrades
- Skin categories: People, Animals, Monsters (all Minecraft-themed)
- XP and leveling system with animated XP bar
- In-game music player (multiple tracks)
- Custom alert/modal system (replaces browser dialogs)
- Tutorial system with animated progress tracking
- Animated cake types with frame-by-frame sprite sheets
- Responsive screen sizer

## Notes
- No build step — open any `.html` file directly in a browser
- No dependencies beyond bundled jQuery in EtcR
- Assets are all PNGs/GIFs/OGGs — pixel-art style
- This is an archive repo; don't refactor or modernize the code

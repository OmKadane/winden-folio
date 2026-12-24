# Winden Folio

The portfolio of **Om Kadane**, a full-stack software engineer. It is a playful, single-page site themed as a Christmas night in Winden, with a bright day mode and a moody dark night mode.

**Live site:** <https://winden-christmas.omwhocode.com>

## Features

- Day / night theme toggle (moon button)
- Falling snow that piles up on the cards and rolls into a snowball you can pop
- Twinkling string lights, a Christmas tree and a foggy pine forest
- Builder cursors (Jonas, Claudia, Tannhaus) that type and draw each page as you open it
- Floating toolbar with stickers, a drawing pen, frames and a text tool
- Pure Web Audio API sound engine with separate **Music** (ambient Winden winter music-box loop) and **SFX** toggles saved in `localStorage`
- Interactive **2027** tab with a live countdown clock, a wish form (updates your floating cursor name & saves to `localStorage`), personalized greeting card, and golden glitter burst
- Home, About, Work (six projects), Say hi and 2027 pages

## Tech stack

Plain HTML, CSS and vanilla JavaScript. There is no build step and no dependencies. Fonts (Caveat, DM Sans) load from Google Fonts.

## Run locally

```bash
git clone <repo-url>
cd winden-folio
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly in a browser.

## Project structure

```
index.html   markup
styles.css   styles and day/night theme
script.js    all behaviour
assets/      portrait.jpg, scene.jpg, jonas.ico (favicon)
```

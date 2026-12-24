# Winden Folio

The interactive portfolio of **Om Kadane**, a full-stack software engineer. It is a single-page site themed as a snowy Christmas in Winden (*Dark*-inspired), complete with a bright winter day mode, moody dark night mode, snow physics, builder cursors, and a pure Web Audio sound engine.

**Live site:** <https://winden-christmas.omwhocode.com>

## Demo

[![Watch the Winden Folio demo](assets/scene.jpg)](assets/winden-folio-demo.mp4)

*Click the preview above to watch the demo ([`assets/winden-folio-demo.mp4`](assets/winden-folio-demo.mp4)), showcasing snowball physics, stickers, Winden sticky notes, the clickable cave, and audio controls.*

## Features

- **Day / Night theme toggle & Winden landmarks** — switch between a bright snowy winter day and a dark foggy Winden forest night (moon button), featuring the twin nuclear cooling towers with rising steam, a clickable Winden Cave entrance (glowing amber in Dark mode), a faint rotating *Sic Mundus* Triquetra, and iconic string-light flickers when the passage shifts
- **Live snow physics & flying Santa** — falling snowflakes that pile up on cards, can be brushed off with your cursor, and roll into a snowball you can burst, plus an animated Santa & galloping reindeer sleigh gliding across the sky (click Santa for a sleigh-bell shimmer & golden glitter)
- **Builder cursors & dynamic visitor tag** — Jonas, Claudia, and Tannhaus animate in to draw frames, sketch doodles, and type out every section, while your floating visitor cursor updates its icon per section (Home, About, Work, Say hi, 2027)
- **Interactive canvas toolbar** — drag/move, drop frames, type notes, freehand draw, stamp Christmas stickers, or clear the canvas
- **Pure *Dark*-inspired Web Audio API soundscape** — separate **Music** (evolving minor-key Winden drone with cave wind, sub-bass pulse & distant bell harmonics) and **SFX** (time-portal whoosh, Tannhaus pocket-watch tick on the 2027 tab, cellar-switch theme toggle, analog key clicks, icy snow crunch) toggles saved in `localStorage` with zero external MP3 files
- **Interactive 2027 tab** — live `DD : HH : MM : SS` New Year 2027 countdown, a wish form (updates your floating cursor name & saves to `localStorage`), personalized greeting card with one-click **Jan 1, 2027 `.ics` calendar reminder** and **downloadable Winden Wish Card PNG**, plus a rising shimmer burst
- **Clean path routing & 404 page** — direct shareable URLs (`/`, `/about`, `/work`, `/hi`, `/2027`) with browser Back/Forward support and a custom *Dark*-themed **404 "Wrong timeline"** page for unknown routes
- **5 sections** — Home, About, Work (6 projects), Say hi (Email, Website, GitHub, LinkedIn, Twitter), and 2027

## Tech stack

Plain **HTML**, **CSS**, and **vanilla JavaScript** — zero frameworks, zero build step, zero dependencies. Fonts (`Caveat`, `DM Sans`) load from Google Fonts.

## Run locally

```bash
git clone https://github.com/OmKadane/winden-folio.git
cd winden-folio
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

> **Deploying on Render (or any static host):** Add a single rewrite rule so clean routes (`/about`, `/work`, `/hi`, `/2027`) and the custom 404 page work on direct refresh:
> - **Source:** `/*` · **Destination:** `/index.html` · **Action:** `Rewrite`

## Make it yours (Fork & Customize)

Feel free to fork this repo and build your own version:

1. **Fork** the repository on GitHub and clone your fork.
2. **Edit [`index.html`](index.html)** — update your name, bio, timeline, project cards, contact links, and SEO/Open Graph meta tags.
3. **Replace images in [`assets/`](assets/)** — swap `portrait.jpg`, `scene.jpg`, and `jonas.ico` with your own artwork and favicon.
4. **Tweak colors & themes in [`styles.css`](styles.css)** — customize the CSS variables under `body.xmas` (day mode) and `body.xmas.dark` (night mode).
5. **Add your own touches in [`script.js`](script.js)** — customize the builder cursor names, countdown target date, stickers, or Web Audio synth notes.
6. **Deploy** anywhere that hosts static sites (Render, GitHub Pages, Netlify, Cloudflare Pages, Vercel).

## Project structure

```text
index.html   semantic markup & social meta tags
styles.css   layout, responsive breakpoints & day/night themes
script.js    animations, snow physics, 2027 tab & Web Audio engine
assets/      portrait.jpg, scene.jpg, jonas.ico, winden-folio-demo.mp4
LICENSE      MIT license
```

## Contributing & Credits

Pull requests with fun new features, visual polish, or accessibility improvements are welcome! If you fork and publish your own portfolio based on **Winden Folio**, a link back to [OmKadane/winden-folio](https://github.com/OmKadane/winden-folio) is appreciated.

## License

Released under the [MIT License](LICENSE).

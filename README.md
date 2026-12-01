# Coast Watchers – Debrief Scoring Sheet

An interactive, browser-based version of the end-of-game Debrief scoring sheet for **Coast Watchers** (Volko Ruhnke, © 2026 GMT Games, LLC; used with the game designer's permission).

## Features

- Pick the **Situation** (LV, A–N) and **Ending Turn** (I–V).
- Tick the Operations, Missions and Assets cards you scored, and enter their VP.
- Multiplier rows (Warning, Taken, Network) take a count and calculate their VP for you.
- **Japanese Total**, **Allied Total** and **Final Net VP** update as you type. The Victory box ticks itself: positive net VP is a Japanese victory, negative is an Allied victory.
- A free-text **Notes** box, and a **Reset Sheet** button that clears everything.

Japanese VP count as positive and Allied VP as negative. Inputs accept whole, non-negative numbers only, and you don't type the sign.

## Usage

There is no build step and nothing to install. Open `coast_watchers_debrief.html` in a browser, or serve the folder:

```sh
python3 -m http.server
# then visit http://localhost:8000/coast_watchers_debrief.html
```

You need an internet connection for the Google Fonts. Without one the page falls back to system fonts.

Nothing is saved: reloading the page clears the sheet.

## Files

| File | Purpose |
| --- | --- |
| `coast_watchers_debrief.html` | Sheet markup |
| `styles.css` | Layout and styling |
| `script.js` | Input checks, calculations, totals, reset |
| `cw_screenCap.jpg` | Coast Watchers logo, turned to black ink by an inline SVG filter |
| `favicon.svg` | Browser tab icon |

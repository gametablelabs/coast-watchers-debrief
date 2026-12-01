# CLAUDE.md

A static, single-page scoring sheet for the Coast Watchers board game Debrief. It uses plain HTML, CSS and vanilla JS, with no framework, build step, package manager or tests. To check a change, open `coast_watchers_debrief.html` in a browser.

## Layout

- `coast_watchers_debrief.html`: all markup. A two-column CSS grid (`.sheet-grid`): Japanese boxes (`.jp-col`) on the left, Allied boxes (`.al-col`) on the right, row by row, then `.jp-footer` and `.al-footer`.
- `script.js`: one `DOMContentLoaded` handler. It finds elements by **class**, so the class names in the HTML decide what gets calculated.
- `styles.css`: theme variables live in `:root` (`--sheet-bg`, `--ink-black`, the font stacks). The page has a fixed width (`<meta name="viewport" content="width=870">`) to match the printed sheet. It is not responsive.

## Class conventions the JS depends on

| Class | Meaning |
| --- | --- |
| `.user-int-input` | A field the user edits. Kept to non-negative whole numbers (keydown blocks `- + . e E`, and an input handler strips anything else). |
| `.jp-vp` / `.al-vp` | Counted into the Japanese / Allied total. Totals use `Math.abs`: Japanese values are added and Allied values are subtracted. |
| `.row-calc` | A multiplier row: a `.mult-line` count (with `data-mult`) and a read-only `.calc-output` that shows `count × abs(data-mult)`. |
| `.calc-output` | Read-only calculated VP, `tabindex="-1"`. Also carries `.jp-vp`/`.al-vp` so it counts toward the total. |
| `.al-direct-vp` | An Allied VP field the user types into directly (only a label, the JS doesn't use it). |

The sign of `data-mult` is only for the label. The side is decided by `.jp-vp` vs `.al-vp`. Users never type a sign: the `+`/`-` in `.vp-sign` is static text.

Checkboxes are reminders only. They don't affect any calculation. The victory checkboxes (`#jp-victory`, `#al-victory`) are set by script from the sign of the net VP.

## Gotchas

- **`tabindex` values are numbered by hand** (1–78): Japanese column first (3–52), then Allied (53–76), Notes 77, Reset 78. If you add or reorder a field, renumber the ones around it to keep the tab order.
- Decimals come only from the `x -½VP` row (`data-mult="-0.5"`). `cleanFloat` rounds to 2 places, and `Object.is(x, -0)` checks keep `-0` from being shown. Fields that can show halves need `step="any"`.
- Reset must clear the selects, the notes, every `.user-int-input`, every `.calc-output` and the checkboxes, then call `updateTotals()`. If you add a new kind of input, add it to the reset handler too.
- Mouse-wheel changes on number inputs are turned off on purpose.
- The logo is shown in black through the inline SVG filter `#cw-ink-filter`. Keep that filter if you change the logo.
- Nothing is saved (no localStorage). Fonts load from Google Fonts.
- Keep the game credits (Volko Ruhnke / GMT Games / designer's permission) in the footer.

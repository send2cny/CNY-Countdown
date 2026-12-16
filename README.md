# CNY Countdown

A full-screen countdown timer for exams, events and presentations, in a single self-contained HTML file. Open `index.html` in any modern browser; no install or server needed.

## Features

- Huge hours / minutes / seconds digits, readable from the back of a hall
- Durations up to 5:00:00, with presets (5 min to 5 hr)
- Start, pause, resume, reset and fullscreen
- Two editable lines of large text under the clock (saved in the browser)
- Current-time readout and **Sync**: enter the time the countdown started (e.g. 9:00) to show the time actually left
- Last minute turns red; a generated buzzer sounds at zero (about 10 seconds, silenced by any key or click)
- Light and dark themes follow the system setting
- **Seat plan** link to a seating page (see below)

## Seat plan (`seating.html`)

Open `seating.html`, or click **Seat plan** on the timer, and upload a CSV or Excel list. The page draws the room layout, and its **Countdown timer** button brings you back.

- The first row holds column headings. Only **Name** is required. **ID**, **Seat** (`A1`, `3-5` or a plain number), **Row**/**Column**, **Room** and **Note** are used when present.
- People without a seat fill the free seats in file order. Set "Seats per row" and "Aisle every" to match the room.
- Each room gets its own plan, and prints on its own page.
- Search by name, ID or seat to highlight it.
- **Download seat plan (HTML)** saves a standalone page with the plan, search and a link to the timer.
- **Download template CSV** gives a starting file.
- Files are read in the browser and never uploaded. Excel files are read with [SheetJS](https://sheetjs.com) (Apache 2.0), bundled in `vendor/` so it works offline.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Space | Start / pause |
| R | Reset |
| F | Fullscreen (Esc to exit) |
| Any key / click | Silence the buzzer |

## Notes

- The buzzer is synthesised with the Web Audio API, so there are no audio files. Browsers only allow sound after a user action, so press Start (or Sync) on the page rather than relying on a timer started elsewhere.
- The fonts (Inter, Inter Tight) load from Google Fonts; without a connection the page falls back to system fonts.

## Licence

Apache 2.0, see [LICENSE](LICENSE).

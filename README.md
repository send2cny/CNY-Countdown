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

Open `seating.html`, or click **Seat plan** on the timer, and upload the class list as a CSV or Excel file. The page draws a printable seating plan, and its **Countdown timer** button brings you back.

- The list needs three columns: **Name**, **Admin No** and **Class** (e.g. `PC08`). Press **Download sample CSV** for a file to copy. Headings are optional; without them the columns are read in that order.
- The big title is the subject as "Subject name / Short name / Code", e.g. "Internet of Things Security / IOTS / CAN1C03". The classes in the file are listed under it, then the venue as blk-level-room, e.g. "03-08-28".
- Each room gets a 5 × 6 grid of 30 seats, with **FRONT** and **BACK** bars and **BAGS** strips on both sides, or on the left or right only.
- Each seat shows the student's class next to the seat number, e.g. `PC08 | 12`. Seats are numbered 1 to 30 in seating order.
- By default, students fill column 1 from front to back, column 2 from back to front, and so on. You can also fill down each column, or across each row. Names can be sorted A to Z, and the admin number can be shown under each name.
- Students over 30 are listed under the plan as "Not seated".
- For several rooms in one file, add a **Venue** column (e.g. `03-08-28`); each venue gets its own page.
- Search by name, admin number or class to highlight seats.
- **Print** uses A4 landscape, one room per page. **Download seat plan (HTML)** saves a standalone page with search, print and a link to the timer.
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

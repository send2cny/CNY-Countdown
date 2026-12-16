# CNY ExamTool

A full-screen countdown timer for exams, events and presentations, in a single self-contained HTML file. Open `index.html` in any modern browser; no install or server needed.

## Features

- Huge hours / minutes / seconds digits, readable from the back of a hall
- Durations up to 5:00:00, with presets (5 min to 5 hr)
- Start, pause, resume, reset and fullscreen
- Two editable lines of large text under the clock (saved in the browser)
- Current-time readout and **Sync**: enter the time the countdown started (e.g. 9:00) to show the time actually left
- Last minute turns red; a generated buzzer sounds at zero (about 10 seconds, silenced by any key or click)
- Light and dark themes follow the system setting
- **Seat plan** button that opens the latest seat plan, fitted to the screen (see below)
- A running or paused countdown carries on when you switch to the seat plan and back, or reload the page

## Seat plan (`seating.html`)

Open `seating.html` and upload the class list. The page draws the seating plan and makes a sign sheet.

The finished plan is the page you cast to the screen. It opens fitted to a landscape screen, one room per screen, and its **Countdown timer** button goes to the timer. The timer's **Seat plan** button comes back to it (`plan.html`, which shows the latest plan made in that browser). **Download seat plan (HTML)** saves the same page as a file.

### File format (import and export)

Excel (`.xlsx`) or CSV, with the same columns as the mark-entry sheet:

| *Semester | *Subject code | *Component name | *Admission number | Student name | Class group | Remarks |
| --- | --- | --- | --- | --- | --- | --- |
| AY2026/2027 October Semester | CAN1C03 | Test I | 2601001A | ALEX TAN WEI MING | PC08; EC01 | |

- **Remarks** is optional and carries over to the sign sheet. A **Raw marks** column from the original sheet is ignored.
- **Download sample (Excel)** gives a filled-in example with made-up students.
- Older lists with just **Name**, **Admin No** and **Class** columns still work.

### Seating plan

- The big title is "Subject name / Short name / Code", e.g. "Internet of Things Security / IOTS / CAN1C03". The code fills in from the file, and you type the name and short name.
- Under the title are the classes, component and semester (e.g. "PC08 · Test I · AY2026/2027 October Semester"), then the venue as blk-level-room, e.g. "03-08-28".
- Each room gets a 5 × 6 grid of 30 seats, with **FRONT** and **BACK** bars and **BAGS** strips on both sides, or on the left or right only.
- Each seat shows the student's class next to the seat number, e.g. `PC08 | 12`. For a class group like `PC08; EC01`, the first group is shown. Seats are numbered 1 to 30 in seating order.
- By default, students fill column 1 from front to back, column 2 from back to front, and so on. You can also fill down each column, or across each row. Names can be sorted A to Z, and the admission number can be shown under each name.
- Students over 30 are listed under the plan as "Not seated". A student whose subject code differs from the rest is flagged.
- For several rooms in one file, add a **Venue** column (e.g. `03-08-28`); each venue gets its own page.
- **Open seat plan** shows the finished plan. **Download seat plan (HTML)** saves it as a standalone file. Both fit one room per landscape screen, with a faint toolbar in the bottom-right corner (it shows on hover) for search, **Edit plan** and **Countdown timer**. Ctrl+P on the plan prints it A4 landscape, one room per page.

### Sign sheet

**Print sign sheet** prints a sheet for students to sign, and **Download sign sheet (Excel)** saves the same sheet as an Excel file. Students are in seat order:

| Seat No | Class | Admission number | Student name | Remarks | Signature |
| --- | --- | --- | --- | --- | --- |

- A4 portrait at 100%, with all 30 seats on one page
- Each venue starts on a new page, and students over 30 are marked "Not seated" on the next page
- The heading row repeated on every page
- A page header with the subject, component and venue, and page numbers in the footer

Files are read in the browser and never uploaded. Excel files are read with [SheetJS](https://sheetjs.com) (Apache 2.0), bundled in `vendor/` so it works offline. Excel files are written by the page itself.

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

# CNY ExamTool

A full-screen countdown timer and seat-plan maker for exams. Open `index.html` (the timer) or `seating.html` (seat plans) in any modern browser; no install or server needed. Keep the files together: both pages use `timer.js`.

For each exam room it can make a **room package**: one self-contained HTML file with that room's seat plan and the countdown timer, for the invigilator to open on the classroom laptop.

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

Open `seating.html` and upload the class lists. The page draws a seat plan for every room, makes sign sheets, and packages each room's plan with the timer.

### Batch upload and invigilation roster

- **Class lists:** choose or drop any number of files at once, or one file with many classes. Each class becomes its own room. Uploading a file with the same name again replaces it.
- **Invigilation roster (optional):** a sheet with the columns **Date**, **Location**, **Subject**, **Subject Short Name**, **Subject Code**, **Class #** and **Invigilator** (title rows above the headings are fine). Each class takes its location (`03-08-35 / Classroom` becomes `03-08-35`), date and invigilator from it. The date is shown on the seat plan and timer; the invigilator's name is not shown on the plan, it only names the room package file and appears in the room list. Classes sharing a location share a room. Rows without a matching class list, like examiners or spares, are ignored. Each class takes its Subject, Subject Short Name and Subject Code from its roster row, so one upload can hold several subjects: each room's plan, package and sign sheet show that room's subject. If a class sits more than one subject, give it one roster row per subject; students are matched by the Subject code in the class list. The Subject boxes on the page are used only for rooms the roster gives no subject. The same location on different dates makes separate rooms. An older roster with only a short Subject (e.g. `SMWS`) still works: it fills in the short name.
- The room list shows each room's location, classes, number of students, date and invigilator, and flags classes missing from the roster.

### Room packages

- **Download package** (one room) or **Download all room packages (ZIP)** makes one HTML file per room, named like `PC01-03-08-35-SMWS-Invig-A.html` (class, location, subject short name, invigilator).
- The file opens on the countdown timer, with the subject, class, component and room on its two lines. **Seat plan** (or the P key) shows the room's seat plan fitted to the screen, and **Countdown timer** (or P) goes back. The countdown keeps running while the plan is showing.
- Each package is self-contained and keeps its own timer, so several can be used on one laptop.

### Seat plan on the main timer

The timer's **Seat plan** button opens `plan.html`, which shows the latest plans made on `seating.html` in that browser, fitted to the screen. **Open seat plan** on `seating.html` does the same.

### File format (import and export)

Excel (`.xlsx`) or CSV, with the same columns as the mark-entry sheet:

| *Semester | *Subject code | *Component name | *Admission number | Student name | Class group | Remarks |
| --- | --- | --- | --- | --- | --- | --- |
| AY2026/2027 October Semester | ZZW1X01 | Test I | 9900001A | Student1 | PC08; EC01 | |

- **Remarks** is optional and carries over to the sign sheet. A **Raw marks** column from the original sheet is ignored.
- **Sample ClassList** gives a filled-in class list with made-up students, and **Sample Roster** a matching invigilation roster. Both class lists and the roster can be Excel (`.xlsx`, `.xls`, `.ods`) or CSV.
- Older lists with just **Name**, **Admin No** and **Class** columns still work.

### Seating plan

- The big title is "Subject name / Short name / Code", e.g. "Smart Widget Systems / SMWS / ZZW1X01". All three fill in from the roster; without a roster the code comes from the class list and you type the name and short name.
- Under the title are the classes, component and semester (e.g. "PC08 · Test I · AY2026/2027 October Semester"), then the venue as blk-level-room, e.g. "03-08-28".
- Each room gets a 5 × 6 grid of 30 seats, with **FRONT** and **BACK** bars and **BAGS** strips on both sides, or on the left or right only.
- Each seat shows the student's class next to the seat number, e.g. `PC08 | 12`. For a class group like `PC08; EC01`, the first group is shown. Seats are numbered 1 to 30 in seating order.
- By default, students fill column 1 from front to back, column 2 from back to front, and so on. You can also fill down each column, or across each row. Names can be sorted A to Z, and the admission number can be shown under each name.
- Students over 30 are listed under the plan as "Not seated". A student whose subject code differs from the rest is flagged.
- Without a roster, a **Venue** column (e.g. `03-08-28`) puts classes that share it into one room.
- On screen (plan.html and packages), each room fills one landscape screen, with a faint toolbar in the bottom-right corner (it shows on hover). Ctrl+P prints the plan A4 landscape, one room per page.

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

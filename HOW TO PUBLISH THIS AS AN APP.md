# LWNG MEMBERS REGISTER — Loveworld Newcastle & Gateshead

This folder is a complete, ready-to-publish app. It starts **empty**: no names, addresses, birthdays or attendance figures are in it, on purpose, because the folder lives on the open web. Your records are kept only on the phone, iPad or computer you use it on.

**Do not put your members list on GitHub.** The member import file (made separately and kept in the private folder) must never be uploaded here.

## What's in this folder

- `index.html` — the app
- `manifest.json` — tells phones and iPads how to install it
- `service-worker.js` — lets it work with no internet once opened
- `icons/` — the home-screen icons

Keep all of these together in the same layout.

## Put it on the web (GitHub Pages, free)

1. On github.com click **+** → **New repository**, name it e.g. `members-register`, leave it Public, **Create repository**.
2. **Add file → Upload files**, drag in `index.html`, `manifest.json`, `service-worker.js` and the `icons` folder, then **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch**, branch **main**, folder **/ (root)** → **Save**.
4. After a minute you get an address like `https://yourname.github.io/members-register/`.

## Install it

- **iPad / iPhone (Safari):** open the address → Share → **Add to Home Screen**. Works upright and sideways.
- **Android (Chrome):** open the address → ⋮ menu → **Install app**.
- **Mac / Windows (Chrome or Edge):** use the Install icon in the address bar.

## Using it

- **Record** — date and service; Men, Women, Teens, Children; first-timers (already inside the total). A banner flags birthdays coming up.
- **First-timers** — contact details, date of birth, follow-up notes and next follow-up date; assign a cell; make them a member when they finish Foundation School.
- **People** — **Members** (titles such as Sis/Bro/Dcn, designations, status, birthday, any number of departments, cell), **Cells** (leadership, members), **Departments** (a member can serve in several), **Cell meetings** (one report per meeting: attended, first-timers, offering, leader, Bible study teacher, topic, date held, leader’s notes) and **Birthdays** (flagged from 3 to 30 days ahead — set in Settings — with quick entry for members who have no birthday yet).
- **Foundation** — the 8 classes: Class one: The New Creation · Class two: The Holy Spirit · Class three: Christian Doctrines · Class four (A): Evangelism · Class four (B): Introduction to cell ministry · Class five: Christian Character & Prosperity · Class six: The Local Assembly and Loveworld Kingdom (Christ Embassy) · Class seven: Introduction to mobile technology for personal growth, evangelism and church growth. Record each class held with its date, teacher, **onsite or online**, and who attended. Each student’s page shows every class they completed, who taught it, when, onsite/online, plus completion and graduation dates.
- **Reports** — choose **Attendance**, **Foundation School** or **Cell ministry**, then **Print / save as PDF**.
  - *Foundation School:* students and their progress, filterable by status (in school, not started, completed, awaiting graduation, graduated) and by class (currently on / has completed); plus the list of classes held.
  - *Cell ministry:* the weekly report for all cells (leader, Bible study teacher, date held, topic, attended, first-timers, offering, leader’s notes, and which cells sent no report), one cell over time, or a summary by cell.
- **Settings** — church name, week start, reporting year, birthday warning days, this device’s name, titles and roles, Foundation class names, services, backup and update files, passcode.

## Two devices (for example the staff iPad and the Mac)

1. In **Settings** give each device a name (e.g. *Staff iPad*).
2. On the iPad, after updating the records, choose **Download update file**. On iPad the share sheet opens — choose *Save to Files*, AirDrop, Mail or WhatsApp.
3. On the Mac (this app, or later the LWNG app), choose **Merge an update file or backup** and pick that file. It adds new records, takes the newer version of anything edited on both devices, and removes anything deleted on the other device. It never wipes the register, and it is safe to merge the same file twice. **Undo the last restore or merge** is available straight after.
4. **Restore** is only for full backups and replaces everything — the app refuses to “restore” an update file.

The file is plain JSON with `"format": "lwng-members-register"`, `"kind": "update"` (or `"full"`), the device name, the date range and a `data` section. Records carry a stable id and an `updatedAt` time, and deletions are recorded, so the LWNG app can use the same merge rules later.

## Your data and backups

Records are saved in the browser on that device. Download a full backup after each week’s entries and keep a copy somewhere safe. Clearing browser data erases the register, so a recent backup matters. The optional passcode is stored on the device only and is not in backups.

## Updating later

Upload the new files over the old ones in the same repository. Backups from the earlier attendance-only and attendance + members versions restore or merge into this one (Foundation classes recorded under the old seven-class list are renumbered automatically so Class four becomes 4(A)/4(B)). Installed copies update the next time they are opened online.

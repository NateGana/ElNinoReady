# InitWatch (demo prototype)
A Web-Based El Niño Heat and Water Readiness Monitoring System for Schools in Cabuyao City, Laguna.
For school heads, coordinators and authorized personnel to record heat and water conditions and track preparedness.
HTML, CSS, vanilla JavaScript, LocalStorage, SVG.

## Run
Open this folder in VS Code, install Live Server, right-click index.html, "Open with Live Server".

## Accounts
admin@initwatch.demo / Admin123!
coordinator@initwatch.demo / Coord123!
staff@initwatch.demo / Staff123!

## Modules
Dashboard: summaries and quick actions. Heat and water: add readings, filter, export CSV.
4H reference: the four scenario levels. Checklist and action plans: add, assign, update, view.
Notifications: read or clear. Activity history (Administrator): search, filter, export.
Reports: choose type and dates, then Print or save as PDF.
User management and settings (Administrator): accounts, profile, logo, locations, water sources, notification switch, outdated-data days, thresholds, JSON backup and restore.
Staff add heat/water records and update status and remarks of tasks assigned to them or to "Staff".

## Folders
js/core.js storage and demo data; modules.js fields and validation; features.js log, notifications, roles, 4H; app.js events; views.js pages. css/, assets/, docs/.

## Data and limits
Saved in this browser only (key initwatch.v1), not shared between devices. Demo passwords are stored in plain text, including in JSON backups. Login and roles are not server-enforced. Do not store confidential data.

## Firebase later
Replace load/save in core.js with Firestore, db.users with Firebase Auth, and enforce roles with security rules.

## Testing
See docs/TESTING_CHECKLIST.md.

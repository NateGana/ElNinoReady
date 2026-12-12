# Final version
Fixed: valid water entries could be rejected (text comparison); refresh now returns to the same page; collapsed sidebar broke the mobile menu; report summaries ignored filters and report filters carried between types; unescaped imported notification text; imports now validate each record; corrupted saved data is kept as a backup copy.
Added: school logo, water sources, notification switch, outdated-data days, sorting, report remarks and overview counts, more dashboard sections, manual-entry limit for extreme heat values.
Changed: activity history is Administrator only; HINGA and HINTO wording follows the latest brief.
Files: js/core.js, modules.js, features.js, app.js, views.js, css/style.css, docs.
Known limits: 4H, PAGASA and NOAA content not checked against sources; the water chart plots all tanks on one line.

# Changes
New: redesigned interface and collapsible sidebar, 4H reference, five readiness domains, notifications, user management, activity history, record details, filters and sorting, report types, extra school fields, favicon.
Fixed: edit and delete now check role permissions in the handlers; heat bands round decimals to whole degrees; records store the user's name.
Kept: storage key and saved records (old checklist categories are converted), accounts, CSV, JSON backup, heat formula.
Not done: school logo upload, default measurement settings, notification preferences, status donut charts, per-report remarks field.

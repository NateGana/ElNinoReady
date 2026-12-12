# Overview
Purpose: school-level heat and water readiness records.
Flow: forms -> validation (modules.js) -> LocalStorage (core.js) -> notifications and log (features.js) -> pages (views.js).
Roles: Administrator (all), Coordinator (records, no users or settings), Staff (add heat/water, update assigned tasks).
Modules: dashboard, heat, water, 4H reference, checklist, action plans, notifications, reports, history, users, settings.
Storage: one LocalStorage object (initwatch.v1); current page in sessionStorage.
Calculations: heat index (NOAA/NWS equation, values above 58 °C need manual entry), water % = available / capacity x 100, days = available / daily use, readiness = completed / total.
Limits: browser-only data, demo login, no server enforcement, local history is not tamper-proof.

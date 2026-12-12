# Test results
Automated run, headless Chromium, file://. Expected result: the behavior named in each row.

| ID | Test | Result | Notes |
|---|---|---|---|
| A1 | Invalid password rejected | Pass |  |
| A2 | Administrator login | Pass |  |
| A3 | Refresh restores session and page | Pass |  |
| N-dashboard | Page opens: dashboard | Pass |  |
| N-heat | Page opens: heat | Pass |  |
| N-water | Page opens: water | Pass |  |
| N-4h | Page opens: 4h | Pass |  |
| N-checklist | Page opens: checklist | Pass |  |
| N-action-plans | Page opens: action-plans | Pass |  |
| N-notifications | Page opens: notifications | Pass |  |
| N-reports | Page opens: reports | Pass |  |
| N-users | Page opens: users | Pass |  |
| N-settings | Page opens: settings | Pass |  |
| N-history | Page opens: history | Pass |  |
| B1 | Heat add, view, edit, delete | Pass |  |
| B2 | Humidity above 100 rejected | Pass |  |
| B3 | Temperature above 55 rejected | Pass |  |
| B4 | Out-of-range calculation asks for manual value | Pass |  |
| B5 | Heat index 32.22 C, 70% is about 41.1 | Pass |  |
| B6 | PAGASA and 4H boundaries | Pass |  |
| B7 | Location filter | Pass |  |
| B8 | Heat CSV export | Pass |  |
| C1 | Water add, view, edit, delete | Pass |  |
| C2 | Available above capacity rejected | Pass |  |
| C3 | Negative daily use rejected | Pass |  |
| C4 | Low water: percentage, days, one alert | Pass |  |
| D1 | Four 4H cards and disclaimer | Pass |  |
| E1 | Checklist add, view, edit, delete | Pass |  |
| E2 | Overdue task identified | Pass |  |
| F1 | Plan add, view, edit, delete | Pass |  |
| F2 | Target before start rejected | Pass |  |
| G1 | No duplicate notifications on refresh | Pass |  |
| G2 | Mark one and all as read | Pass |  |
| G3 | Clear notifications | Pass |  |
| H1 | Create user and deactivate | Pass |  |
| H2 | Last Administrator protected | Pass |  |
| I1 | History records actions and exports CSV | Pass |  |
| J1 | All six report types render | Pass |  |
| J2 | Report date filter | Pass |  |
| J3 | Print layout hides navigation, PDF renders | Pass |  |
| K1 | JSON export | Pass |  |
| K2 | Valid JSON import | Pass |  |
| K3 | Corrupt and invalid JSON rejected | Pass |  |
| K4 | Restore demo data | Pass |  |
| A4 | coordinator: logout, login, refresh, restricted pages hidden | Pass |  |
| A5 | staff: logout, login, refresh, restricted pages hidden | Pass |  |
| A6 | Staff cannot add tasks via handler | Pass |  |
| L1 | No page overflow at 1366px (staff) | Pass |  |
| L2 | No page overflow at 768px (staff) | Pass |  |
| L3 | No page overflow at 390px (staff) | Pass |  |
| M1 | No uncaught errors in the whole run | Pass |  |

Not tested: Live Server, Firefox, Safari, physical phones or tablets, paper printing.

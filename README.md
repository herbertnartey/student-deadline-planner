# Student Deadline Planner

Students often lose track of assignment due dates. This web app lists
their deadlines, soonest first, and warns them about urgent ones.

**Live site:** https://herbertnartey.github.io/student-deadline-planner/

## Features
- Add, complete and delete assignments
- Days remaining and a reminder banner
- Data saved in the browser with localStorage
- Layout for phones and laptops

## Built with
HTML, CSS, JavaScript, GitHub Pages

## How to run
Download the files and open index.html in a browser.

## Accessibility and security
- Labelled form fields and visible keyboard focus
- Input validation
- User text is displayed with textContent to prevent code injection

## Testing
| Test | Expected | Result |
|---|---|---|
| Add a valid assignment | Appears in the list | |
| Spaces-only title | Error message | |
| Past date | Error message | |
| Refresh the page | Assignment remains | |
| Complete and Undo | Status changes | |
| Delete | Assignment removed | |
| Due tomorrow | Reminder appears | |
| Keyboard only | All controls usable | |

## Limitations and future improvements
- Data stays in one browser on one device
- No reminders while the site is closed
- Editing an assignment is not yet possible

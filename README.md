# Tiger Steps — FHSU Student Resource Finder

Tiger Steps is a student-made informational prototype that organizes selected Fort Hays State University resources and lets a student save a practical next step. It is not an official FHSU service and has not been approved or adopted by the university.

## Open the project

To use the preferred resource list, serve the project folder locally:

1. Open a terminal in this project folder.
2. Run `python3 -m http.server 8000`.
3. Visit `http://localhost:8000` in a browser.

At startup the app first checks `http://localhost:8000/resources.json` and uses it only if it returns a valid list. If that check fails, the app uses the hard-coded resource list in `placeholderResources/resources.js`. You can also use VS Code Live Server; if it uses a different port, the built-in list will be used unless another service is available at port 8000.

The local server only serves files; the app has no backend, login, or external API. Bootstrap 5.3.9 CSS is loaded from jsDelivr, so an internet connection is needed for Bootstrap's layout and form styles. The JavaScript is organized in ordered files under `scripts/`. Bookmarks and tasks are stored in that browser's local storage and do not leave the device. Clearing browser data removes them.

## Features

- Search resource names and descriptions; filter by category and format.
- Load resource records from `localhost:8000`, with a built-in JavaScript fallback, loading message, and retryable error message.
- Expand resource details and follow links to official FHSU pages.
- Save resources, with a saved-only view that persists after refresh.
- Add, edit, complete, reopen, and remove tasks; optionally connect a task to a resource and set a due date.
- See upcoming and completed tasks separately, with dated tasks sorted by due date.
- Responsive layout, keyboard focus styling, labeled controls, validation feedback, and screen-reader status messages.
- Short, privacy-conscious reminders only: the app does not request names, student IDs, passwords, health details, or financial details.

## JavaScript concepts

The app reads the primary resource list from a local JSON file and keeps a hard-coded JavaScript list as a fallback. Its JavaScript uses task lists, reusable functions, page updates, event listeners, list searching and sorting, input checks, and browser storage.

## Styling

Bootstrap supplies responsive columns, spacing, form controls, and buttons. `styles.css` adds the app's colors and resource-specific styling.

## Official resource sources

Pages checked **December 2, 2026**. Resource information can change; confirm current hours, services, eligibility, costs, and requirements with the linked FHSU office.

| Resource(s) | Official FHSU page |
| --- | --- |
| Academic Success Programs | [fhsu.edu/success/asp](https://www.fhsu.edu/success/asp/) |
| Success Coaching | [fhsu.edu/success/asp/success-coaching](https://www.fhsu.edu/success/asp/success-coaching/) |
| Free Tutoring | [fhsu.edu/success/asp/free-tutoring](https://www.fhsu.edu/success/asp/free-tutoring/) |
| Online Tutoring | [fhsu.edu/success/online/tutoring](https://www.fhsu.edu/success/online/tutoring/) |
| Tiger Pantry and Victor E. Garden | [fhsu.edu/food-and-hunger](https://www.fhsu.edu/food-and-hunger/) |
| Student Emergency Assistance Fund | [fhsu.edu/sga/student-emergency-fund](https://www.fhsu.edu/sga/student-emergency-fund) |
| Counseling Services | [fhsu.edu/health-and-wellness/counseling](https://www.fhsu.edu/health-and-wellness/counseling/) |
| Medical Services | [fhsu.edu/health-and-wellness/medical](https://www.fhsu.edu/health-and-wellness/medical/) |
| TigerTech Student Support | [fhsu.edu/technology/support-students](https://www.fhsu.edu/technology/support-students) |
| Forsyth Library | [fhsu.edu/library](https://www.fhsu.edu/library/) |
| Career Development | [fhsu.edu/career](https://www.fhsu.edu/career/) |
| Tailored for Tigers | [fhsu.edu/tailored-for-tigers](https://www.fhsu.edu/tailored-for-tigers/) |
| Student resource overview and background | [FHSU Student Resources](https://www.fhsu.edu/student-affairs/students) · [FHSU Care Team](https://www.fhsu.edu/success/care/) |

The context statistics shown in the app are from the Hope Center's [2023–2024 Student Basic Needs Survey Report](https://hope.temple.edu/research/hope-center-basic-needs-survey/2023-2024-student-basic-needs-survey-report). The report describes 74,350 students at 91 participating institutions in 16 states; its findings are not presented as FHSU estimates.

## Presentation and live-demo outline

1. **The problem:** Campus resources can be hard to find, and students may not know where to begin. The survey figures are participating-institution findings, not claims about FHSU.
2. **The idea:** Tiger Steps brings together 13 selected official FHSU resources and points students to the offices for current guidance.
3. **The demo:** Search “tutor”; filter to “Basic needs”; save a resource and refresh to show it stays saved. Add a task with a due date and linked resource, edit the task, mark it complete, then delete it.
4. **One limitation / next step:** This class prototype is not reviewed or endorsed by FHSU, and resource details can change. A next step would be asking the relevant offices to review the directory before any real-world use.

No Sass is used; `styles.css` is the browser-ready stylesheet.
# Final-Project---Tiger-Support-Navigator

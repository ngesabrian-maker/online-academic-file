# Teaching Portfolio

A reusable, responsive teaching-portfolio template built with plain HTML, CSS, and JavaScript. The layout and rendering code are separate from teacher details and academic records, so the template can represent medical or non-medical courses.

## Reuse for another teacher

1. Copy the project folder.
2. Update `js/teacher-profile.js` with the teacher's name, institution, role, subject areas, branding, experience label, and profile sections.
3. Update `js/portfolio-data.js` with the new teacher's terms, courses, resources, assessments, and evidence links.
4. Replace the logo image and set its path in `js/teacher-profile.js`.
5. Open `PORTFOLIO.HTML` in a browser to review the result.

`js/portfolio.js` and `js/ui.js` contain reusable rendering and interaction logic. They should not need changes for a new teacher or discipline.

## Project files

- `PORTFOLIO.HTML` — shared page structure and styles.
- `js/teacher-profile.js` — teacher identity, institution branding, metadata, and profile content.
- `js/portfolio-data.js` — academic terms, units/courses, and linked records.
- `js/portfolio.js` — data rendering.
- `js/ui.js` — navigation and page initialization.

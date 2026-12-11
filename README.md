# Teaching Portfolio

A reusable, responsive teaching-portfolio template built with plain HTML, CSS, and JavaScript. The layout and rendering code are separate from teacher details and academic records, so the template can represent medical or non-medical courses.

## Reuse for another teacher

1. Copy the project folder.
2. Fill in `P.O.E_Teacher_Intake_Template.xlsx` to collect the teacher's profile, terms, units, plans, resources, assessments and public profile sections.
3. Use the completed workbook to update `js/teacher-profile.js` and `js/portfolio-data.js`.
4. Replace the logo image and set its path in `js/teacher-profile.js`.
5. Open `PORTFOLIO.HTML` in a browser to review the result.

For documents that should display inside the portfolio instead of opening a folder, set a unit's `learningPlanEmbed` or `sessionPlanEmbed` to the published Google Docs embed URL. These plans appear inline in the Teaching and Unit Plans & Evidence sections.

Academic terms use `startDate` and `endDate` in `js/portfolio-data.js`. The portfolio selects the term matching the viewer's local date and refreshes the default automatically; add future term entries with their date ranges to keep that behavior current.

Set `graduationDate` in `js/teacher-profile.js` to calculate completed years since graduation. The displayed value updates automatically as the anniversary passes.

## Phone installation and offline use

- The install prompt and manifest are enabled only on phone-sized Android and iPhone browsers. Android uses the browser install prompt; iPhone users get the Safari **Share → Add to Home Screen** instructions.
- PWA installation and service workers require the site to be served over HTTPS (or localhost during development). Opening `PORTFOLIO.HTML` directly as a local file does not enable installation or offline caching.
- The service worker saves the portfolio page, scripts, manifest, and Goshen logo/icons for offline use. On reconnect, it refreshes these same-origin files and offers a reload; when a new service-worker release activates, older portfolio caches are removed.
- Published Google Docs, Drive folders, and other external websites are not copied into this site's cache. Their own offline/download features and permissions must be configured separately.
- For each service-worker release, increment `CACHE_NAME` in `service-worker.js` so activation replaces the previous offline cache.

`js/portfolio.js` and `js/ui.js` contain reusable rendering and interaction logic. They should not need changes for a new teacher or discipline.

## Project files

- `PORTFOLIO.HTML` — shared page structure and styles.
- `P.O.E_Teacher_Intake_Template.xlsx` — reusable information-gathering workbook for other teachers.
- `js/teacher-profile.js` — teacher identity, institution branding, metadata, and profile content.
- `js/portfolio-data.js` — academic terms, units/courses, and linked records.
- `js/portfolio.js` — data rendering.
- `js/ui.js` — navigation and page initialization.
- `manifest.webmanifest` — phone-installable app metadata.
- `service-worker.js` — offline shell and cache updates.
- `js/pwa.js` — phone-only installation and reconnect handling.
- `icons/` — install icons created from the Goshen logo.

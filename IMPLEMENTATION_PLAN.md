# Implementation plan

[Reference research](spec/00-reference.md) preceded implementation. Sujal subsequently supplied my-portfolio-main and requested a content-only adaptation. This replaces the initial rebuild approach.

- [x] 1. Use the supplied project in place, preserve its dependency versions, run npm ci and retire the separate draft.
- [x] 2. Set the profile, résumé, work history, education, achievements, projects and writing from [verified sources](spec/01-content.md).
- [x] 3. Replace hard-coded personal labels, links, social handles, counters, keyboard shortcuts and preview assets. Keep the original layout, styles, navigation and interactions.
- [x] 4. Run type checks and the Vite production build. Check for stale identity data and missing assets.
- [x] 5. Use Selenium on desktop and mobile to verify profile switching, navigation, theme, filters, project details, palette, résumé, writing and activity. Record results and startup commands.

Publishing is a separate decision. The bundled résumé contains the owner's contact details.

## Verified on 12 December 2026

- Clean workspace install, TypeScript check and production build passed. npm reported three moderate and six high severity advisories for the supplied dependencies. Versions were preserved for the content-only adaptation.
- Selenium passed on all five routes in headless Chrome. Screenshots at 1440 × 960 and 390 × 844 are in test-results. See [startup and verification](README.md).
- The GitHub calendar returned 1,037 contributions. The separate view counter showed zero during verification. Counter persistence was not verified.
- The résumé file matches the December 12 attachment byte for byte. The application has not been deployed.

## Follow-up content refresh

- [x] Compare both supplied résumés with the previous site's education, skills, project, experience and contact pages.
- [x] Use the supplied outdoor portrait, update the biography and include additional verified projects, credentials and competition results in the existing template.
- [x] Verify the new content and portrait switch in the production build on desktop and mobile.

The follow-up build and Selenium suite passed on desktop and mobile. Checks cover the avatar switcher, the favicon URL, the LeetCode destination, AI & ML filtering, school leadership, certification content and mobile navigation to the awards section. The view counter returned one during this run.

- [x] Verified the two-image rotation on desktop and mobile. Sujal → Steve Jobs → Sujal.

## Engineering portfolio update

- [x] Apply Sujal’s latest biography and three role descriptions. Keep the PDF unchanged.
- [x] Show four live demos first, followed by two GitHub projects, with filtering for enterprise engineering and generative AI.
- [x] Replace Open Source with Achievements and competitive programming links. Use the uploaded examples for icon treatment. Keep Writing as an availability notice.
- [x] Verify both themes, routes, navigation, contact actions and responsive views with the production build and Selenium.

On 12 December 2026, npm ci, npm run check, npm run build and the Selenium suite passed. Reviewed desktop and mobile screenshots under test-results, including the Achievements grid, project order and contact panel. The first run exposed a sticky header issue after a section jump. Fixed the scroll container and verified the jump again. The copy test uses an isolated clipboard stub. No messages were sent.

Checked the public profile data documented in [content sources](spec/01-content.md). All four project destinations opened. DoubtSolver requires sign-in and DeepRAG showed a Streamlit wake prompt. Neither authenticated features nor the sleeping app were exercised. The downloadable PDF retains its earlier role descriptions. No deployment was performed.

- [x] Remove AI & ML and its skills from Tech Stack only. TypeScript, production build and desktop and mobile Selenium checks passed.

## Repository consolidation

- [x] Flatten `my-portfolio-main/` into the repository root so the workspace is a single unified project.
- [x] Remove duplicate top-level `components/` and `config/`, unused legacy `src/pages/` (`HomePage`, `AboutPage`, `ProjectsPage`, `ContactPage`) and `src/components/` (`about`, `experience`, `github-graph`, `hero`, `live-clock`, `projects`, `reveal`, `scroll-progress`, `skills`, `socials`), and unreferenced `public/` assets (`banner.png`, `social-banner.png`, `ocean.webp`, `seek.webp`).
- [x] Update `package.json`, `tailwind.config.ts`, `tests/smoke.py`, and `README.md` for the unified root layout, and verify with `npm run check`, `npm run build`, and Selenium.

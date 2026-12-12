# Reference research • 12 December 2026

[Live application](https://anuragdotdev.vercel.app/) · [Reference repository](https://github.com/nodeanurag/my-portfolio) · [Router](https://github.com/nodeanurag/my-portfolio/blob/main/src/App.tsx)

## Functionalities

1. Visitors land on a long home page. The sticky header offers Home, Projects, Experience and Contact. The right index jumps to About, Contact, Projects, Experience, Open Source, Skills, Writing and GitHub. Separate routes are /projects, /experience, /contact and /writing.
2. The cover and avatar introduce the developer. The role rotates. Clicking the portrait or its switch changes the image. Location and a view count sit beside it.
3. About includes a short bio and a developer snapshot. Contact offers GitHub, LinkedIn, email and a résumé. The deployed résumé pointed to # during inspection.
4. Projects shows a category switch on home and adds free text search on /projects. Search checks title, description and stack. Cards include previews, year, status, featured flags, technology labels, external links and expandable engineering notes.
5. Experience summarizes roles and metrics. Freelance previews lead to fuller accounts of responsibilities and tools. Open Source lists merged PRs with repo, number and link.
6. Skills filter by discipline. Writing previews four items and links to /writing. Articles come from a configured list of Medium URLs, with no feed fetch in the rendering path.
7. GitHub activity displays a seven-row contribution calendar, months, intensity legend, annual total and profile link.
8. The search buttons and Cmd/Ctrl K open a command palette for navigation, projects, theme, Medium and copying email. Typing filters results. Arrows, Enter, Escape and pointer selection control the list.
9. The footer offers a mail link, rotating quotes, credits and a local clock. A pixel cat follows the cursor. Name shortcuts and the Konami sequence trigger confetti.

## Design and implementation features

- Narrow centered dark canvas, fine dashed column edges, cross marks, diagonal hatch bands, serif titles, muted mono metadata, chromatic name treatment, painted panorama and grayscale avatar. Light mode persists locally.
- Mobile stacks the profile and cards, replaces desktop navigation with a menu and hides the index. Desktop projects use two columns.
- [Dependencies](https://github.com/nodeanurag/my-portfolio/blob/main/package.json) include React 18, Vite, TypeScript, React Router, Tailwind, Framer Motion, GSAP, Lucide, Iconify and Vercel Analytics. The active app imports from src and uses a [site config](https://github.com/nodeanurag/my-portfolio/blob/main/src/config/site.ts). Vercel rewrites routes to the SPA.
- [VisitorContext](https://github.com/nodeanurag/my-portfolio/blob/main/src/context/VisitorContext.tsx) adds a baseline to a counter service. [useGithubHeatmap](https://github.com/nodeanurag/my-portfolio/blob/main/src/hooks/useGithubHeatmap.ts) requests a third-party contribution API and falls back to seeded pseudo-random data. Our implementation should avoid both offsets and fabricated activity.
- No license file appeared in the repository root. Sujal later supplied the repository directly and requested that its components, artwork and styles stay intact.

## Evidence from Selenium

Chrome 158 headless, fresh profile, 1440 px desktop and 390 × 844 mobile emulation. This was an interactive review, with no messages sent.

| Action | Observed |
| --- | --- |
| Click avatar switch | Image changed from profile.jpg to profile2.png |
| Change theme, then load /writing | Light selection persisted and writing entries rendered |
| Ctrl K, type "proj", Enter | Navigated to /projects with search and category buttons |
| Select Backend, enter "zzz" | List narrowed, then showed the empty state |
| Open Experience | Detailed responsibilities appeared below the summary |
| Open mobile menu, select Projects, expand first card | Route changed and the details control switched to Hide |
| Inspect mobile writing width | Document and viewport both measured 390 px |

Side-index logic, skill filtering, shortcut triggers, clipboard handling, analytics and data fallbacks were also inspected in the source. External publishing and counter accuracy were not tested.

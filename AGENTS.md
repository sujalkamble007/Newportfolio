# Portfolio working agreement

Read specs.md, spec/00-reference.md and IMPLEMENTATION_PLAN.md before changing behavior. Keep one plan and update it as work lands.

- Content work belongs in src/content.ts. Use Sujal's public sources in spec/01-content.md. Never invent project outcomes or copy the reference developer's personal material.
- UI work follows spec/02-design.md. Keep keyboard, mobile, both themes and reduced motion usable. Keep third-party network behavior isolated to the activity component.
- Verification work uses npm ci, npm run check, npm run build and the Selenium smoke suite in tests. Inspect desktop and mobile after visual changes. Document any gaps.
- Preserve unrelated files. Do not commit secrets, generated build output or machine-specific environments. Publishing is a separate task.

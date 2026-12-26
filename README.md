# salih04.github.io

Personal site of Salih Camcı, MSc Data Science student at the University of Basel
(backend and data engineering). It is a single animated page plus a printable resume,
exported as static HTML and deployed to GitHub Pages.

| Route | What it is |
| --- | --- |
| `/` | One page: introduction and availability, experience, projects, education, skills, certificates, volunteering |
| `/resume/` | The same content as a plain page that prints cleanly to PDF |

## Content

All text lives in `src/content/profile.ts` and `src/content/site.ts` and must match the CV:
same titles, dates and numbers. `tests/content.test.ts` guards the decisions that matter,
such as the CV headline, FinanceIQ as the bachelor thesis, PIT-Kernel without a link until
the paper is submitted, and no phone number, address or date of birth.

## Motion

Scroll reveals, the timeline line, number count-ups and the drifting background are in
`src/components/Motion.tsx` and `src/styles/site.css`. The HTML already holds the final
state, so the page reads correctly without JavaScript, and `prefers-reduced-motion`
turns every animation off.

## Commands

```bash
npm ci
npm run dev        # local development
npm run check      # typecheck, tests and public-boundary scan
SITE_URL=https://salih04.github.io npm run build   # static export to out/
```

The public-boundary scan (`scripts/public-boundary.mjs`, see `docs/PUBLIC_BOUNDARY.md`)
fails the build on credentials, private hosts, private paths or unlisted email addresses.
Brand images are rendered from `scripts/brand/*.html` (see `scripts/brand/render.mjs`).

The documents in `docs/` other than `PUBLIC_BOUNDARY.md` and `DEPLOYMENT.md` describe the
earlier "S//LAB" version of the site and are kept for history.

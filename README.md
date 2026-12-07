# UM-SEM Website

Official website of **UM-SEM** — the Universiti Malaya Shell Eco-marathon Team.

Built with [Astro](https://astro.build/) as a fast, multi-page static site with automatic WebP image optimization, Markdown club updates, and simple TypeScript data files so any team member can keep content up to date.

---

## Run Locally

Requires Node.js 18+ (`npm`).

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal (usually `http://localhost:4321`).

### Other Commands

- `npm run check` — Run Astro + TypeScript diagnostics
- `npm run build` — Build production static site into `dist/`
- `npm run preview` — Preview the production build locally

---

## Site Pages

| Route | Purpose |
| :--- | :--- |
| `/` | Home — hero, live Pit Board countdown, quick facts, sponsor marquee, legacy teaser, latest updates |
| `/about` | Club story, Vision & Mission, Shell Eco-marathon intro, 2012 podium legacy, Road to 2027 timeline |
| `/car` | 2027 Battery-Electric Prototype overview, specs, and 6 technical departments |
| `/team` | Leadership, advisors, and filterable roster across all 10 technical & admin units |
| `/sponsors` | Current partners, sponsorship tiers, benefit matrix, interactive car logo-zone preview, in-kind & industry partnerships |
| `/updates` | Markdown build updates & events (`/updates/<slug>`) plus filterable photo gallery with fullscreen lightbox |
| `/join` | Recruitment status banner, all 10 departments guide, and FAQ |
| `/contact` | Official email with one-click copy, pre-filled inquiry templates, socials, and campus location |

---

## How to Edit Content

All club content is separated from page layouts:

- **General settings, recruitment toggle & race countdown:** edit `src/data/site.ts`
  - Flip `recruitment.open` to `true` and set `recruitment.applyUrl` when a new intake opens.
  - Add a sponsorship deck PDF to `public/docs/` and set `sponsorshipDeckUrl` to enable the download button on `/sponsors`.
- **Sponsors, tiers & benefit matrix:** add the logo to `src/assets/img/` and update `src/data/sponsors.ts`.
- **Team roster & leadership:** edit `src/data/team.ts`.
- **Departments & car specs:** edit `src/data/departments.ts`.
- **Timeline ("Road to 2027"):** edit `src/data/timeline.ts`. Each milestone's `end` date (`YYYY-MM-DD`) automatically advances the `"We are here"` marker and Pit Board.
- **Photo gallery:** add photos to `src/assets/img/` and add an entry to `src/data/gallery.ts`.
- **Club updates / blog posts:** add a new `.md` file in `src/content/updates/` following the frontmatter of existing posts.

---

## Deploy on Vercel

1. Push your branch / merge to `main` on GitHub.
2. In Vercel project settings, set **Framework Preset** to **Astro** (Build Command: `npm run build`, Output Directory: `dist`).
3. Every push to `main` automatically rebuilds and deploys the site.

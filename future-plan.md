# UM-SEM Website — Future Plan & Roadmap

A practical checklist of completed upgrades and upcoming features for the **UM-SEM (Universiti Malaya Shell Eco-marathon Team)** website.

---

## Completed Foundation

- [x] Multi-page Astro static site (`Home`, `About`, `The Car`, `Team`, `Sponsors`, `Updates`, `Join Us`, `Contact`, `404`)
- [x] Motion design system across all pages (Lenis smooth scroll, GSAP SplitText & ScrollTrigger, page transitions, preloader, custom cursor, magnetic buttons)
- [x] Procedural 3D concept car in the hero (`src/scripts/heroCar.ts`), with real CAD chassis (`public/models/umsem_current_chassis.glb`) + Draco decoder (`public/draco/`) already stored and ready for when body panels arrive
- [x] Official 2027 race details & Pit Board countdown (Shell Eco-marathon United States, April 6–10, 2027, Indianapolis Motor Speedway)
- [x] Interactive sponsorship car logo-zone preview, filterable team & department rosters, filterable photo gallery with fullscreen lightbox, and auto-advancing Road to 2027 timeline

---

## Upcoming Tasks

### 1. Downloadable Sponsorship Deck (PDF)
- **Status:** Ready to plug in (currently falls back to a *"Request sponsorship deck"* email button on `/sponsors`).
- **Files:** `public/docs/`, `src/data/site.ts`, `src/pages/sponsors.astro`
- **Steps:**
  - [ ] Place the finalized PDF at `public/docs/umsem-sponsorship-deck.pdf`.
  - [ ] Set `sponsorshipDeckUrl: '/docs/umsem-sponsorship-deck.pdf'` in `src/data/site.ts`.
  - [ ] Verify the download button appears and downloads cleanly on `/sponsors`.

### 2. Working Contact & Recruitment Waitlist Forms
- **Status:** Paused by choice. `/contact` currently uses pre-filled `mailto:` email templates, and `/join` links to Instagram/email.
- **Files:** `src/pages/contact.astro`, `src/pages/join.astro`
- **Steps:**
  - [ ] Pick a free static form backend (**Web3Forms** or **Formspree**) connected to `umsem40@gmail.com`.
  - [ ] Add an in-page **Sponsor & General Inquiry Form** on `/contact` (Name, Email, Organisation, Topic, Message) with client-side validation and confirmation state.
  - [ ] Add an in-page **Next Intake Waitlist Form** on `/join` (Name, UM Email, Faculty/Year, Department of Interest).

### 3. Final Prototype Technical Specs & Interactive Breakdown (`/car`)
- **Status:** `src/data/departments.ts` currently uses high-level placeholder specs (`Composite Shell`, `Custom MCU & VCU`, etc.).
- **Files:** `src/data/departments.ts`, `src/pages/car.astro`
- **Steps:**
  - [ ] Collect finalized figures from the technical HODs (target curb mass, wheelbase, motor rating, battery pack capacity in Wh, target efficiency km/kWh, drag coefficient $C_d$).
  - [ ] Update `prototypeSpecs` in `src/data/departments.ts`.
  - [ ] *(Optional)* Add interactive subsystem hotspots or an interactive 3D chassis/car viewer on `/car`.

### 4. Upgrade 3D Hero from Concept Placeholder to Full Real Prototype Car
- **Status:** Hero uses the procedural placeholder concept car (`src/scripts/heroCar.ts`). The bare CAD chassis (`public/models/umsem_current_chassis.glb`) and local Draco decoder (`public/draco/`) are already saved in the repo, waiting for the body panels.
- **Files:** `public/models/`, `src/scripts/heroCar.ts`
- **Steps:**
  - [ ] Export the complete prototype (chassis + exterior body panels + canopy + separate wheels named e.g. `Wheel_FL`, `Wheel_FR`, `Wheel_Rear`) as a lightweight `.glb` (under ~5 MB).
  - [ ] Wire `GLTFLoader` + `DRACOLoader` into `src/scripts/heroCar.ts` (pointing to `/draco/`) and sync wheel rotation to scroll speed.
  - [ ] *(Stretch idea)* Keep both the outer shell and internal chassis meshes and add a scroll or button-driven **X-Ray / Shell-Off reveal** showing the real tubular chassis underneath the aerodynamic body.

### 5. UM-SEM Racer Game Showcase / Live Link
- **Status:** Mentioned in `src/content/updates/um-sem-racer-tef-2026.md` and the photo gallery, without a live link.
- **Files:** `src/pages/index.astro`, `src/pages/updates/index.astro`, `src/content/updates/um-sem-racer-tef-2026.md`
- **Steps:**
  - [ ] If hosted online, add a *"Play UM-SEM Racer"* showcase card or CTA linking to the live game.

### 6. Clickable Sponsor Links
- **Status:** `Sponsor` in `src/data/sponsors.ts` already supports an optional `url` field, currently blank.
- **Files:** `src/data/sponsors.ts`, `src/pages/sponsors.astro`, `src/components/SponsorMarquee.astro`
- **Steps:**
  - [ ] Add official website URLs for `ERS Energy`, `RExcharge`, and `Li-Zainal Consulting Engineers` (plus any new partners).
  - [ ] Wrap partner cards/logos with external links (`target="_blank" rel="noopener noreferrer"`).

### 7. High-Res Media & Short Video Loops
- **Status:** Using the original 19 workshop photos (~120–250 KB each).
- **Files:** `src/assets/img/`, `src/data/gallery.ts`, `src/content/updates/`
- **Steps:**
  - [ ] Coordinate with Multimedia & Publicity for higher-resolution fabrication, testing, and team portraits.
  - [ ] *(Optional)* Add short muted, compressed MP4/WebM workshop loops for hero or feature sections (respecting `prefers-reduced-motion`).

### 8. Live Recruitment Toggle (`/join`)
- **Status:** `recruitment.open` is currently `false` in `src/data/site.ts`.
- **Files:** `src/data/site.ts`
- **Steps:**
  - [ ] When the next student intake opens, set `recruitment.open: true` and fill in `recruitment.applyUrl` (e.g., Google Form link).
  - [ ] Update `intakeLabel` and `nextIntakeNote` as needed.

### 9. Production Domain, Merge & Vercel Deployment
- **Status:** Currently on branch `Dhaneesh-motion`; `astro.config.mjs` and `public/robots.txt` use `https://umsem-website.vercel.app`.
- **Files:** `astro.config.mjs`, `public/robots.txt`
- **Steps:**
  - [ ] Update `site` in `astro.config.mjs` and the `Sitemap:` URL in `public/robots.txt` once the final domain is confirmed.
  - [ ] Open a PR and merge `Dhaneesh-motion` into `main` on GitHub.
  - [ ] In Vercel project settings, switch **Framework Preset** from **Other** to **Astro** (`npm run build` → `dist`).

# Eco-Orbit Initiatives — Full UI/UX Audit Preview

Branch: full-ui-ux-audit-preview
Scope: source audit and safe preview-only corrections. Production was not changed.

## Architecture and inventory

- Vite + React homepage in index.html and src/main.jsx.
- Static HTML internal pages in public/, with shared site-shell.js and site-shell.css.
- Shared header and footer are injected into #site-header and #site-footer.
- 15 primary public pages identified: homepage, About, Founder, What We Do, Projects, Social Impact, Compliance, Get Involved, Pickup, Plastic-Free Orbit, gifting, and four project detail pages.
- Existing legacy aliases and redirects are retained.
- The source contains multiple inline style blocks and overlapping responsive rules. src/styles.css is approximately 134 KB and needs a dedicated CSS consolidation pass after visual regression testing.

## Implemented in this preview branch

1. Added canonical, Open Graph and Twitter metadata to all 15 public pages.
2. Added public/sitemap.xml and public/robots.txt.
3. Removed obsolete Punar Urja Chakra rewrite that duplicated the permanent redirect.
4. Grouped the existing Plastic-Free Orbit link into the Plastic-Free Essential dropdown while preserving its URL.
5. Converted Get Involved from a one-item dropdown to a direct primary navigation CTA.
6. Added mobile navigation scroll locking, resize cleanup, improved Escape focus handling and 44px submenu targets.
7. Added mobile single-column footer stacking, touch target spacing and safe-area positioning for the floating chat button.
8. Preserved the latest production hero copy when synchronising the audit branch with main.

## Source audit findings requiring further work

### Homepage

- The React homepage contains school roadmap, 4-Bin, resources and registration sections. These should not be moved or deleted until their existing anchors and registration workflow have dedicated destinations.
- The homepage contains existing claims such as “zero-waste campuses” and a recognition programme. Client approval is required before changing or expanding these claims.
- Existing home anchors: #home, #sdg-alignment, #about, #purpose, #who-we-serve, #how-it-works, #dedicated-projects, #schools, #bins, #roadmap, #quiz, #resources, #register and #contact.

### Header and footer

- Shared shell is present on all 15 primary pages.
- Header CSS contains historical override blocks; consolidation requires browser regression testing.
- Footer links to homepage school anchors remain functional only while those sections exist.
- Social links were not found in the shared footer and must not be invented.

### Forms

- Pickup uses /api/pickup and requires GOOGLE_APPS_SCRIPT_URL and GOOGLE_APPS_SCRIPT_TOKEN. Live submission was not tested.
- Get Involved and school registration use mailto workflows; no new backend was introduced.
- Social Impact Google Forms configuration contains empty destinations. Published URLs are required before those integrations can be tested.

### Images and performance

- Existing Plastic-Free Orbit and gifting images use lazy loading where appropriate, but several lack explicit intrinsic width/height attributes.
- Image dimensions must be measured from the actual files before adding attributes; no dimensions were guessed.
- Hero imagery is externally hosted on Unsplash and already uses responsive preload URLs.
- Image conversion, CSS reduction, font subsetting and unused JavaScript removal remain pending measured testing.

### Accessibility and responsive testing

- Existing pages generally have one H1 and image alt attributes.
- Full WCAG 2.2 AA compliance, keyboard navigation, focus order, touch targets, contrast and all requested viewport sizes require browser testing.
- Existing inline page styles use inconsistent typography and containers; these should be migrated gradually into shared styles.

### SEO

- Canonical and social metadata, sitemap and robots files were added.
- Structured data was not added because organisation details and schema claims require verification.
- Redirects and internal links still require deployed route-by-route testing.

## Verification and blockers

- The production deployment for commit 79d2201 was READY.
- Earlier preview builds for the new branch were READY, but they predate most audit commits.
- Vercel rejected a new preview deployment with HTTP 402, code api-deployments-free-per-day, retryAfter 86400. The latest branch commit therefore has not been built or browser-tested.
- No Lighthouse scores, visual screenshots, form submissions or route tests are claimed.
- No production merge or promotion was performed for this audit branch.

## Recommended continuation

After the Vercel deployment quota resets or is resolved, build the exact latest commit, test every public route and breakpoint, capture screenshots, then continue homepage content relocation, CSS consolidation, image optimisation and verified SEO structured data in controlled preview-only batches.

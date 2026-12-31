# Ingenium Schools — performance optimization report
**Date:** 31 December 2026  
**Source:** INU-main.zip (180,904,574 bytes)  
**Stack:** React 19, TypeScript, Vite 8.1.7, Tailwind CSS; separate existing Node/Supabase enquiry server.

## Executive summary
The dominant problem was a 102.2 MB, 30,000 × 11,250 CMYK JPEG incorrectly named .webp. This was the first homepage slide. The image has been converted to genuine RGB WebP at the same aspect ratio, 1920 × 720, with a 960 × 360 responsive variant. No new imagery or design changes were introduced. The uploaded source has three school programme cards; that actual layout was preserved rather than applying a previously proposed five-card redesign.

## Measured changes
Decimal bytes / MB / KB are used; percentages are calculated from actual files unless noted.
| Measure | Before | After | Reduction |
|---|---:|---:|---:|
| Primary banner | 102,212,629 B | 81,122 B | 99.92% |
| Mobile banner variant | None | 24,702 B | — |
| Original image set (25 originals) | 106,049,349 B | 2,327,184 B | 97.81% |
| All shipped images, including 20 responsive variants | 106,049,349 B | 3,564,392 B | 96.64% |
| Homepage JS, minified build output | ~646,630 B (single original bundle) | 425,188 B (four initial chunks) | ~34.2% |
| Minified CSS | ~90,060 B | 46,859 B | ~48.0% |
| Total optimized production build | Not measured before | 4,151,786 B | — |

A theoretical 4-byte-per-pixel decoded buffer for the old banner is 1.35 GB, compared with roughly 5.53 MB for the new desktop file (1.38 million pixels) and 1.38 MB for the mobile file. This is an illustration of pixel-buffer savings, not a measured browser RAM result.

## Implementation details
- All 25 original images were inspected. 20 photographs were converted/recompressed; 5 small branding assets retained unchanged for quality. 20 responsive 960px variants added. All 45 delivered images decode as WebP; original image names remain intact.
- Carousel moved to src/components/sections/HeroCarousel.tsx, isolating slide state from the rest of the homepage. Four slides, order, automatic 5-second rhythm, dots and independent play/pause retained.
- Only the active image and the outgoing crossfade image are mounted; request the next slide after current load, decode before switching, retain current slide if the next fails. Autoplay and zoom suspend offscreen or while the document is hidden; reduced-motion preferences respected. Images selected through srcset/sizes in ResponsiveImage.tsx.
- One-time scroll reveal changed from the GSAP ScrollTrigger engine to IntersectionObserver plus the Web Animations API; 25px/0.8s movement remains. Easing is a close approximation, not pixel-identical. Mascot animation runs when visible. Original viewport-specific styling, copy, hero overlay and programme structure preserved.
- HomePage, StandardPage (shared interior template), and ProgrammeDetailPage load through React.lazy/Suspense; metadata and programme records extracted to small data modules. Native link navigation is retained. Form validation and API code load on first submission rather than initial render.
- Removed 43 unused UI source files and 35 unused runtime dependencies; retained accordion, select and dialog controls, actual routes, forms, backend, migrations, test scripts, and image folder conventions. Repaired lockfile, excluded node_modules, added environment credential ignore rules, removed stale framework-specific configuration references.
- dist/ is included as a verified build. It is reproducible with npm ci followed by npm run build. Do not edit dist directly.

## Verification results
| Check | Result |
|---|---|
| Clean npm ci | PASS (corrected lockfile, Node 24.24.0/npm 11.21.3) |
| npm run build | PASS, Vite 8.1.7, dist generated, no oversized-chunk warning |
| npm run typecheck | PASS |
| npm test | PASS — 4 existing enquiry schema tests |
| Browser routes | PASS — 17 supported URLs + 2 not-found cases, no page errors or failed non-API responses captured |
| Carousel | PASS — autoplay, manual slide selection, independent pause, outgoing slide removal, offscreen autoplay suspension |
| Gallery and directory | PASS — filter, dialog, search query persistence |
| Mobile | PASS — 390px viewport, no horizontal overflow, menu, reduced motion, 960px banner |
| Enquiries | PASS — admission and franchise mock API submissions; actual local backend rejects invalid consent (400) and missing database credentials (503) |
| Visual verification | Desktop 1440×900 and mobile 390×844 hero/header/stats compared with baseline using the same optimized banner; layout preserved |

### Local browser performance sample
Chromium, fresh context, 1440×900, local Vite preview; sample captured 500ms after load. Initial JS transfer: **138,287 bytes**. Total observed resource transfer (excludes document) **563,959 bytes**. Reported LCP **836 ms**. These are a single unthrottled local sample, not a Lighthouse score or a forecast of live network performance. We deliberately did not load the unsafe oversized original banner in a baseline browser benchmark. No measured CPU/RAM comparison or production Core Web Vitals guarantee.

## Deployment
1. Extract to a new folder; do not overwrite an active workspace until backed up.
2. Node 22.16+ or newer supported LTS: npm ci; npm run dev.
3. npm run build; npm run preview (typically localhost:4173). npm run typecheck and npm test can be rerun.
4. For domain-root static hosting, upload the **contents** of dist/ to public_html. Included Apache/Netlify SPA fallback files support direct routes; production API requests must be routed separately to the deployed Node backend. HTTPS/rate limits/monitoring and server-only Supabase credentials are required before real submissions.
5. Keep original source and package-lock.json in GitHub; exclude node_modules/, dist/ and .env. No repository or live hosting modification was performed.

## Maintenance
- Banner paths and timing: src/components/sections/HeroCarousel.tsx
- Photography: public/assets/banners, activities, campus, branding; update both main and -960.webp derivatives when replacing an existing responsive asset.
- Responsive variant registry: src/components/common/ResponsiveImage.tsx
- Page routing/SEO: src/App.tsx and src/data/page-info.ts
- Global styling: src/styles/global.css
- Form API and schema: src/features/enquiries/; server/index.mjs

## Limitations
- Live Supabase writes, email notifications and production host configuration were not tested or changed.
- Browser tests used Chromium; Safari/Firefox and remote Lighthouse/field performance remain to be checked.
- Existing client-side rendering and native page reload navigation remain. Interior routes share one lazy module, not a separate chunk for each interior page.
- Compression is lossy on photographs; the 960px mobile variants are intentionally smaller. Visual check focused on hero/header/stats, not exhaustive pixel-perfect comparison of every section.
- No changes to school programme claims or the 3-card design from the supplied archive.

Detailed byte counts and smoke-test results: docs/asset-size-audit.json and docs/browser-smoke-test.json.

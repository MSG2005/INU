# Ingenium Schools — React + Vite

Standalone React 19 + TypeScript + Vite website. Uses native browser navigation, React state, lazy-loaded page modules and responsive WebP images. No external routing or query framework.

## Local development
Use Node.js 22.16+ or a newer supported LTS.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build command outputs `dist/`. Deploy that folder at the domain root. Configure SPA fallback to index.html for direct page URLs (Apache and Netlify fallback files included). The enquiry API must be hosted separately.

## Editing guide
- `src/App.tsx`: page selection and metadata.
- `src/pages/HomePage.tsx`: homepage section order and content.
- src/components/sections/HeroCarousel.tsx: banner paths, timing and controls.
- src/components/common/ResponsiveImage.tsx: responsive image variants and decoding.
- src/hooks/use-scroll-reveal.ts: intersection-based entrance and mascot animations.
- `src/pages/StandardPage.tsx`: interior page layouts and content.
- `src/pages/ProgrammeDetailPage.tsx`: programme details.
- `src/components/layout/`: header and footer.
- `src/components/sections/`: cards, galleries, FAQs and other sections.
- `src/components/forms/`: enquiry form.
- `src/components/ui/`: reusable UI controls.
- `src/data/`: school directory, programme content and shared image selections.
- `src/lib/assets.ts`: image path registry.
- `src/styles/global.css`: global and responsive styling.
- `public/assets/`: branding, banners, activities and campus images.
- `server/`: separate enquiry API; `drizzle/` and `supabase/` retain database configuration.

## Forms
Copy `.env.example` to `.env`, configure server-only Supabase credentials, apply the supplied SQL migration if needed, and run `npm run server` separately. Vite proxies `/api` to localhost:3001. Production requires API routing, HTTPS, rate limiting and monitoring. Email notifications need a separate provider. Never expose service credentials in frontend code.

## Verification
Clean npm ci, npm run build, npm test and npm run typecheck were executed in the verification environment. See PERFORMANCE-REPORT.md for results and limitations. The ready-built dist/ directory is included for convenience. Client-rendered metadata should be reviewed for SEO before production deployment.

## Updating pictures
Replace images with real WebP files. For an existing photo, update both its main file and its -960.webp variant, or remove the corresponding variant registry entry in ResponsiveImage.tsx. For a new banner, add its local path to heroSlides in HeroCarousel.tsx. Keep photos under approximately 200 KB whenever practical. Do not rename JPEG files to WebP without conversion.

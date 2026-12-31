# Ingenium Schools — React + Vite

Standalone React 19 + TypeScript + Vite website. Uses native browser navigation and React state; no external routing or query framework.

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
- `src/pages/HomePage.tsx`: homepage and banners.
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
The lockfile was updated offline. Dependency installation and production build could not be completed because the package cache is unavailable. Run the commands above locally. Client-rendered metadata should be reviewed for SEO before production deployment.

# Swap Tech

Static website built with Next.js App Router, TypeScript, Tailwind CSS, the existing shadcn/ui and Studio navigation components, Magic UI Marquee, Lucide, Motion and local Simple Icons. No application server or external data source is required.

## Local development

Use Node 22 LTS and npm. Install with `npm ci` on a fresh checkout. Run `npm run dev` and visit http://localhost:3000. On Windows use npm.cmd if PowerShell blocks npm.ps1.

## Checks and preview

Run `npm run lint`, `npm run typecheck` and `npm run build`. The build writes the static site to out/. Run `npm start` to preview it at http://127.0.0.1:4180. This is a local file preview only.

In another terminal run `npm run check:browser` for Playwright checks against the static preview. The script uses Edge by default. Run `node scripts/frames.mjs` for additional desktop and mobile captures. Screenshots go to the operating system temp directory. The tests inspect WhatsApp draft links without visiting them.

## Editing

- src/content/company.ts holds company.name, email, phone, whatsapp, links, services, projects and FAQ data. Use international digits for whatsapp and a formatted international number for phone. Both are currently set to +91 74473 66962. The contact page builds the draft locally and never sends it. Update matching browser assertions when changing the numbers.
- src/content/technologies.ts defines the logos and groups. src/components/TechnologyOrbit.tsx lays out the tracks. src/app/motion.css defines --outer-speed, --inner-speed, --outer-radius and --inner-radius on .orbit. The inner and outer badges counter-rotate against their parent tracks. The .film, .row1, .words, .rider, .beam and .slip rules control other timings. Animations respect reduced motion and pause when scrolled out of view.
- src/app/site.css contains the theme variables --navy, --blue, --sky, --ice, --ink and --link. Theme preference is stored locally.
- src/components/ProjectMarquee.tsx contains original SVG concept previews. The first four entries are projects with illustrative previews. The remaining entries are design concepts. Add a corresponding graphic when adding a project. All /work/[slug]/ pages are generated at build time.
- Until a verified production origin is configured with NEXT_PUBLIC_SITE_URL, pages remain noindex. A rebuild is required for content and environment changes.

## Static hosting

Serve the contents of out/ from the domain root with directory index support and 404.html for missing routes. Keep _next/ intact. Test a refresh on /work/flow/ and /contact/?service=erp. No private keys, enquiry endpoint, database or runtime Next.js process are needed.

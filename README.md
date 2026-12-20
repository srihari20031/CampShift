# CampShift: portfolio + studio site

Next.js (App Router) · TypeScript · Tailwind v4 · Framer Motion · Lenis

```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Add a project
Add one object to `src/content/projects.ts`. For `owner: "both"` also fill `contributions`.

## Change copy
Everything lives in `src/content/site.ts`. Search the repo for `TODO:` to find placeholders.

## Change colours
CSS variables at the top of `src/app/globals.css` (`--sri`, `--harish`, `--together`, light-mode overrides).

## Contact form
Set `RESEND_API_KEY` (and optionally `RESEND_FROM`, `CONTACT_TO`) in `.env.local`. Without a key, inquiries are only logged to the server console.

## Deploy
Push to GitHub, import in Vercel, add the env vars.

## Assets still needed
- Photos of both of you (`public/team/sri.jpg`, `harish.jpg`)
- Real roles, skills and bios; real projects with screenshots (`public/projects/<slug>/`)
- Real domain, email, calendar link, social links, testimonials, metrics
- Not yet built: custom cursor, preloader, page transitions, R3F shader hero, OG images, sitemap, JSON-LD, analytics

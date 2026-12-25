# Dev Portfolio v2 — Next.js 16

Editorial dark portfolio for M. Abu Bakar Salar. Pure black + off-white + muted gold, Instrument Serif + DM Sans, with a gold-on-black door intro.

**Stack:** Next.js 16 · React 19 · TypeScript 5 (strict) · CSS Modules

## Quick start

```bash
npm install
npm run dev   # http://localhost:3000 (door intro: /enter)
```

## Structure

| Path | Purpose |
|---|---|
| `src/app/page.tsx` | Main portfolio sections |
| `src/app/enter/page.tsx` | Door-gate intro (`DoorGate`) |
| `src/app/layout.tsx` | Metadata, fonts, global starfield & coder chrome |
| `src/app/opengraph-image.tsx` | Generated social share image |
| `src/lib/data.ts` | All profile, project, skill, fact, and experience content |
| `src/components/` | Section components + CSS Modules, `SealEmblem`, `Starfield`, `ClipReveal` |
| `public/door/` | Seal artwork assets |

## Customise content

Edit `PERSON`, `PROJECTS`, `SKILLS`, `FACTS`, and `EXPERIENCE` in `src/lib/data.ts`.
Set `NEXT_PUBLIC_SITE_URL` in production for canonical and Open Graph URLs.

## Contact

The contact section offers a direct `mailto:` link and a copy-address button — no backend or form handler. To accept messages on-site, add an API route (Resend / Formspree) and protect it against spam.

## Accessibility & motion

`prefers-reduced-motion` is respected across the starfield, reveals, and door animation. The gate and seal are transparent over the shared starfield so the background is continuous when the door opens.

## Deploy

Push to GitHub → connect Vercel. Zero config needed.

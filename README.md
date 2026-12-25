# M. Abu Bakar Salar — Developer Portfolio

Editorial dark portfolio: pure black, off-white, muted gold. Instrument Serif for display type, DM Sans for body, a canvas starfield behind every page, and a gold-on-black door intro at `/enter`.

## Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript 5 (strict)
- **Styling:** hand-written CSS Modules — no UI framework
- **Motion:** IntersectionObserver reveals (`ClipReveal`), canvas starfield, film-grain overlay, door animation — all respecting `prefers-reduced-motion`
- **Sharing:** generated Open Graph image (`opengraph-image.tsx`)

## Sections

| # | Section | What's in it |
|---|---|---|
| 01 | Hero | Name, availability, primary CTAs |
| 02 | Projects | Six role-based case studies, featured screenshots + expandable rows |
| 03 | About | Stats rail, bio, quick contact strip |
| 04 | Experience | Roles timeline with gold hover indicator |
| 05 | Capabilities | Skills grouped by frontend / backend / data / tools |
| 06 | Contact | `mailto:` link, copy-to-clipboard button, social links |

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000 — door intro lives at /enter
npm run build   # production build
npm start       # serve the production build
```

## Project structure

| Path | Purpose |
|---|---|
| `src/app/page.tsx` | Main portfolio sections |
| `src/app/enter/page.tsx` | Door-gate intro (`DoorGate`) |
| `src/app/layout.tsx` | Metadata, fonts, global starfield & coder chrome |
| `src/app/opengraph-image.tsx` | Generated social share image |
| `src/lib/data.ts` | All profile, project, skill, fact, and experience content |
| `src/components/` | Section components + CSS Modules, `SealEmblem`, `Starfield`, `ClipReveal`, `LetterDrop` |
| `public/door/` | Seal artwork assets |
| `public/projects/` | Project screenshots |

## Customising content

Everything on the page is data-driven: edit `PERSON`, `PROJECTS`, `SKILLS`, `FACTS`, and `EXPERIENCE` in `src/lib/data.ts` — copy changes don't require touching components.

Set `NEXT_PUBLIC_SITE_URL` in production for canonical and Open Graph URLs.

## Deployment

Push to GitHub → connect the repo to [Vercel](https://vercel.com). Zero config; `next build` works out of the box.

## Accessibility & motion

`prefers-reduced-motion` is respected across the starfield, letter reveals, and door animation. The gate and seal are transparent over the shared starfield so the background stays continuous when the door opens. Keyboard users get a skip link, visible focus states, and a fully navigable mobile drawer.

## Contact

- **Email:** muhammadabubakarsalar@gmail.com
- **GitHub:** [github.com/Salar11111](https://github.com/Salar11111)
- **LinkedIn:** [linkedin.com/in/muhammadabubakarsalar](https://www.linkedin.com/in/muhammadabubakarsalar)
- **X:** [x.com/SalarDoesWeb](https://x.com/SalarDoesWeb)
- **Instagram:** [instagram.com/salardoeswebstuff](https://www.instagram.com/salardoeswebstuff/)

The contact section offers a direct `mailto:` link and a copy-address button — no backend or form handler. To accept messages on-site, add an API route (Resend / Formspree) and protect it against spam.

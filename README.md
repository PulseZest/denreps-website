# DenReps website

Next.js (App Router, TypeScript, Tailwind), exported as plain HTML for Cloudflare.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # finished site in /out

| Page | File |
|---|---|
| Home | `src/app/page.tsx` |
| Privacy policy | `src/app/privacy/page.tsx` |
| Support | `src/app/support/page.tsx` |
| Terms of use | `src/app/terms/page.tsx` |
| Community guidelines | `src/app/community-guidelines/page.tsx` |
| Child safety standards | `src/app/child-safety/page.tsx` |
| Delete account | `src/app/delete-account/page.tsx` |

**Settings, links and game numbers: `src/lib/site.ts`.** Change them there, not in the pages.
Colours and fonts are in `src/app/globals.css` and `src/app/layout.tsx`.

## Before it goes live

- [x] `supportEmail` and `operatorName` in `site.ts`
- [x] `grievanceOfficer` in `site.ts`
- [ ] `minimumAge`: 18 is a suggestion. It must match the stores and the check in the app
- [ ] `url`: the domain you really bought
- [ ] The app has Profile > Settings > Delete account, as the Delete account page says
- [ ] Someone with legal knowledge has read the privacy policy, terms, guidelines and child safety page. They are drafts made from the API plan
- [ ] `links`: TestFlight or store links. The buttons appear by themselves
- [ ] Screens in `public/screens` replaced with captures of the real app

## Cloudflare Workers

Build command `npm run build`, deploy command `npx wrangler deploy`. `wrangler.jsonc` says what to publish.

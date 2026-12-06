# Dandy Puppies website completion plan

## Scope
- Keep the existing local dog photos and owner-selected brand direction; replace the starter home screen without discarding existing assets.
- Build the five requested pages—Home, About, Gallery, Services, and Contact—with shared navigation, footer, and consistent mobile-friendly styling.
- Use only verified business details and the exact customer reviews from the supplied brief; do not show prices or invent availability, a business email, or an awards/qualifications history.
- Add local image fallbacks, working gallery and makeover interactions, a validated contact form that opens a prefilled SMS, and route-specific search/social metadata.
- Configure server-rendered routing for Vercel rather than adding a static SPA rewrite; leave canonical links unset until the public domain is confirmed.

## Technical approach
- Use TanStack Start file-based route pages and shared React components/data modules, with existing Tailwind semantic tokens and locally stored images.
- Preserve server rendering and direct route requests with the Vercel-supported Nitro output; do not add `vercel.json` SPA rewrites.
- Check the home and each page at desktop and mobile widths, run relevant tests, and resolve current build errors before finishing.

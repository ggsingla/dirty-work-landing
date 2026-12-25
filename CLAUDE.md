@AGENTS.md

# Dirty Work

One-page landing site for a **fictional** laundry pickup brand, shown as a portfolio piece. There is no backend and no other routes: footer and navbar links point at section ids on the page, and the legal links are deliberate placeholders.

Ideas to build next live in `UPCOMING.md`. Read it when asked what to work on, and remove an idea once it ships.

## Working here

- Use pnpm.
- Commit straight to `main`. Push only when asked.
- Before committing a visual change, check it at 375px, 320px and 1280px wide.

## Brand

- Voice: playful, dry, short sentences, still professional. "We won't ask what happened to that shirt."
- Brand name, tagline, membership name and contact details come from `src/constant/brand.ts`. Some copy and the pictures still hardcode the name, so search for it before renaming.
- Colors: bottle green `primary`, cream `background`, butter-yellow `highlight` saved for one-off offers and savings. Use the tokens in `src/app/globals.css`, never raw hex. `src/app/icon.svg` is the exception: it repeats the green by hand.
- Pictures are soft 3D illustrations with gradients, highlights and shadows. Their green matches the buttons.
- The business section is the exception: it uses real photos (free Unsplash license) with other brands' names cropped or painted out.

## Facts the copy must agree on

These appear in several components and in `src/constant/faq.json`, so change them everywhere at once.

- $35 per pickup, or $25 for members plus $9.99 a month. No membership needed to book.
- 5 lb minimum per pickup. First 20 lbs included, then $1/lb for the next 20, $1.50/lb for the 20 after, $2/lb beyond 60 (`src/lib/priceCalculatorUtils.ts`).
- "Less than 4 hours" turnaround, stated as a promise.
- Austin and Houston only.

## Layout

- Style with Tailwind classes, not CSS files. Keyframes go in the `@theme` block of `src/app/globals.css`, each with its `animate-*` name.
- Write custom breakpoints in rem (`min-[75rem]`): Tailwind puts px ones out of order with `sm`, `md` and `lg`.
- Sections use `scroll-mt-10 py-12 md:scroll-mt-0 md:py-24`. The scroll margin keeps headings clear of the sticky navbar when a link jumps to them.
- Every section uses `container` at full width, with no `max-w-*` or side padding of its own, so all edges line up. Only the membership letter differs.
- Card grids stay two per row on phones, with smaller padding, icons and text.
- The hero is layered cut-outs from `public/hero`, positioned and animated in `HeroSection.tsx` and `HeroVan.tsx`. The navbar is green at the top of the page to join it, cream once scrolled.
- The membership section is the exception to the section spacing: a letter standing up out of a page-wide envelope, laid out in `MembershipCardHighlight.tsx`. Below 1024px it shows shorter copy.
- The footer's big name and bubbles live in `FooterBubbles.tsx`. The name's size numbers (`--fit`, `KERNING`) are measured for "DIRTY WORK", so a rename needs new ones. Email and phone are left out on purpose: the FAQ section shows them.
- Page sections go in `src/components/Home`, shadcn/ui components in `src/components/ui`.

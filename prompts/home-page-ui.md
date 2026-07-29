# Home Page UI Implementation

## Goal

Replace the design-system preview at `/` with the **biasly News home page** from the attached UI reference: utility bar, sticky two-level header, scrollable category pills, "Top News" 3-column article grid, and expanded footer. Use static placeholder article data until Supabase wiring exists.

## Skills read

- None required (UI-only; no Clerk, Supabase, Oxylabs, or AI SDK yet)

## Existing code inspected

- `app/page.tsx` — design system preview page (to be replaced)
- `app/globals.css` — design tokens from prior design-system work
- `components/ui/news-card.tsx` — horizontal card (list layout); homepage needs **vertical** card variant
- `components/ui/bias-meter.tsx` — bar only; homepage needs **labeled** segments (L / Center / Right %)
- `components/ui/chip.tsx`, `button.tsx` — reusable for category bar and header CTAs
- `components/layout/logo.tsx`, `container.tsx`, `footer.tsx` — layout primitives; footer needs homepage variant
- No Supabase or article query layer exists yet

## Decisions / assumptions

1. **Static mock data for now** — 12 placeholder articles shaped like future DB rows (title, category, location, image, framing percentages, source count). No scraping or API calls. Structure data in `lib/mock/home-articles.ts` so it can swap to Supabase later.
2. **Keep design-system tokens** — extend with `--bg-page: #f2f2f0` for the off-white page background from the reference; keep existing bias colors unless the labeled bar needs contrast tweaks.
3. **Vertical `ArticleCard`** — new component for grid cards (image top, uppercase meta, title, labeled bias bar, "N sources"). Keep existing horizontal `NewsCard` unchanged for future list views.
4. **Labeled bias bar** — extend `BiasMeter` with optional `variant="labeled"` showing in-segment text: `L 20%`, `Center 31%`, `Right 49%`; hide labels when segment too narrow on mobile.
5. **Header is UI-only** — nav links, theme toggle, Subscribe, Login are non-functional placeholders (no Clerk routes yet). "Home" shows active state styling.
6. **Category bar** — horizontal scroll with prev/next arrow buttons; uses existing `Chip` styling.
7. **Logo in header** — add `orientation="horizontal"` to `Logo` (`biasly` bold + `News` lighter beside/below per reference).
8. **Footer homepage variant** — four link columns (Company, Help, Connect with social icons), tagline, copyright "© 2028 Biasly News. All rights reserved."
9. **Responsive** — 1 column mobile, 2 columns tablet, 3 columns desktop for the article grid; utility bar hides non-essential items on small screens.
10. **Images** — Unsplash placeholders (already allowed in `next.config.ts`); info "i" badge overlay on card images per reference.

## Files likely to change

| File | Change |
|------|--------|
| `app/globals.css` | Add `--bg-page` token; optional utility for uppercase meta labels |
| `app/page.tsx` | Compose full homepage from new layout components |
| `lib/mock/home-articles.ts` | 12 mock articles for Top News grid |
| `components/layout/logo.tsx` | Horizontal logo variant for header |
| `components/layout/footer.tsx` | Homepage footer with link columns + social + copyright |
| `components/layout/utility-bar.tsx` | Top utility bar (new) |
| `components/layout/site-header.tsx` | Main nav header with hamburger, links, CTAs (new) |
| `components/layout/category-bar.tsx` | Scrollable topic pills (new) |
| `components/ui/bias-meter.tsx` | Labeled variant with segment text |
| `components/ui/article-card.tsx` | Vertical grid card (new) |
| `components/home/top-news-section.tsx` | Section title + responsive grid (new) |

## Implementation requirements

### Visual interpretation (from reference)

**Page background:** off-white `#f2f2f0`, full viewport height, content on white/surface cards where needed.

**Utility bar (top):**
- Height ~36px, border-bottom, caption text
- Left: "Browser Extension" link
- Center (desktop): "Theme: Light | Dark | Auto" (Light active)
- Right: formatted date ("Monday, June 1, 2026"), "Set Location", globe + "International Edition"

**Main header:**
- Sticky below utility bar, white bg, border-bottom
- Left: hamburger icon + horizontal logo
- Center nav: Home (active/bold), For You (red dot badge), Local, Blindspot
- Right: dark Subscribe button + outlined Login button

**Category bar:**
- Horizontal scroll row of chips: World Cup, IPL, Social Media, Business & Markets, etc.
- Left/right chevron buttons to scroll

**Top News section:**
- H1 "Top News" — 32px bold
- 3-column CSS grid, 24px gap, 12 cards
- Each card: top image (~16:10), white "i" info circle top-right on image, uppercase meta (`POLITICS · UNITED STATES`), bold title (2–3 lines), labeled bias bar, grey "12 sources" footer text
- Cards have subtle border or shadow, 8px image radius, no heavy card chrome

**Footer:**
- Dark `#0D0D0F` (or `#1a1a1a` — match reference closely)
- Left: logo + tagline "Balanced news coverage, powered by AI."
- Four columns: Company (About, Careers, Press, Contact), Help (Help Center, Guides, Privacy Policy, Terms of Service), Connect (X, LinkedIn, Instagram, YouTube icons)
- Bottom bar: "© 2028 Biasly News. All rights reserved."

**Typography & spacing:** reuse existing `text-h1`, `text-h3`, `text-caption`, `text-body-sm`; container max 1280px, 24px horizontal padding.

**Responsiveness:**
- `<640px`: 1-col grid, utility bar trimmed, nav links hidden (hamburger only), category bar scrollable
- `640–1024px`: 2-col grid
- `≥1024px`: 3-col grid, full utility bar and nav visible

## Security requirements

- No secrets in components; mock data only
- External links use `rel="noopener noreferrer"` where `target="_blank"`

## Acceptance criteria

- [ ] `/` renders the homepage layout matching the reference structure (not the design-system preview)
- [ ] Utility bar, site header, category bar, Top News grid, and footer all present
- [ ] 12 vertical article cards in a responsive 3-column grid
- [ ] Labeled bias meter shows L / Center / Right percentages
- [ ] Logo, buttons, chips, and typography reuse existing design-system components/tokens
- [ ] Page uses off-white background; header/footer match reference
- [ ] `npm run typecheck`, `npm run lint`, and `npm run build` pass

## Checks to run

```bash
npm run typecheck
npm run lint
npm run build
```

## Manual test steps

1. Run `npm run dev` and open `http://localhost:3000`
2. Confirm utility bar, header, category pills, "Top News" heading, and 12-card grid
3. Confirm each card: image, info badge, uppercase meta, title, labeled bias bar, source count
4. Confirm footer: logo, tagline, three link columns, social icons, copyright
5. Resize to mobile — grid stacks to 1 column, header simplifies
6. Resize to tablet — 2 columns; desktop — 3 columns
7. Click category scroll arrows — pills scroll horizontally

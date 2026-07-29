# Design System Implementation

## Goal

Implement the **biasly News** design system from the attached UI reference as the foundation for all future pages. Establish design tokens (colors, typography, spacing, shadows, radii), load the Poppins font, and add reusable layout + UI components (logo, container, footer, button, chip, bias meter).

## Skills read

- None required (Tailwind CSS v4 + Next.js font loading only; no Clerk, Supabase, Oxylabs, or AI SDK)

## Existing code inspected

- `app/globals.css` — Tailwind v4 with minimal `:root` vars, Geist font refs, dark-mode overrides
- `app/layout.tsx` — Geist Sans/Mono fonts, default Create Next App metadata
- `app/page.tsx` — default Next.js starter placeholder
- `package.json` — Next.js 16, React 19, Tailwind v4; no shadcn/ui or `clsx`/`tailwind-merge` yet
- No `components/` directory exists yet

## Decisions / assumptions

1. **Light mode only for now** — the reference is a light design system; remove the starter dark-mode body overrides so tokens match the spec (`#FFFFFF` background, `#0D0D0F` text).
2. **Tailwind v4 `@theme inline`** — define all tokens in `globals.css` so utilities like `text-text-primary`, `bg-surface`, `shadow-md`, `rounded-lg` are available project-wide.
3. **Poppins replaces Geist** — load via `next/font/google` with weights 400, 500, 600, 700.
4. **No shadcn/ui init yet** — build minimal components with Tailwind + a small `cn()` helper (`clsx` + `tailwind-merge`) rather than pulling in the full shadcn scaffold; keeps scope focused on the design system.
5. **Typography via utility classes** — add semantic classes in `@layer utilities` (`.text-h1`, `.text-body-md`, etc.) matching exact px/weight/line-height from the reference.
6. **Home page becomes a design-system preview** — replace the Create Next App placeholder with a lightweight showcase section demonstrating logo, typography scale, buttons, chip, bias meter, and a sample news card layout from the reference. This gives a visual acceptance surface without building full news features yet.
7. **Icons** — use inline SVG or Lucide React if already present; since neither exists, use minimal inline SVGs with 2px stroke for the sample card (clock, bookmark) to avoid adding a dependency unless needed.

## Files likely to change

| File | Change |
|------|--------|
| `app/globals.css` | Full design token theme, typography utilities, base body styles |
| `app/layout.tsx` | Poppins font, updated metadata (`biasly News`) |
| `app/page.tsx` | Design system preview / sample card |
| `lib/utils.ts` | `cn()` helper |
| `components/layout/logo.tsx` | biasly + News wordmark |
| `components/layout/container.tsx` | 1280px max-width, 24px horizontal padding |
| `components/layout/footer.tsx` | Dark footer per reference |
| `components/ui/button.tsx` | Primary, secondary, text variants + disabled |
| `components/ui/chip.tsx` | Category pill with optional `+` |
| `components/ui/bias-meter.tsx` | Segmented left/center/right bar |
| `components/ui/news-card.tsx` | Horizontal card matching reference |
| `package.json` | Add `clsx`, `tailwind-merge` |

## Implementation requirements

### Color tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `text-primary` | `#0D0D0F` | Headings, primary text |
| `text-secondary` | `#6B7280` | Meta, supporting text |
| `surface` | `#F6F6F6` | Subtle backgrounds |
| `bg-primary` | `#FFFFFF` | Page background |
| `bg-secondary` | `#F0F0F0` | Chip bg, secondary surfaces |
| `border` / `divider` | `#E5E7EB` | Borders, dividers |
| `bias-left` | `#B42318` | Left segment |
| `bias-center` | `#E5E7EB` | Center segment |
| `bias-right` | `#1D4ED8` | Right segment |
| `footer-bg` | `#0D0D0F` | Footer background |

### Typography (Poppins)

| Class | Size | Weight | Line height |
|-------|------|--------|-------------|
| `text-h1` | 32px | 700 | 1.2 |
| `text-h2` | 24px | 600 | 1.3 |
| `text-h3` | 20px | 600 | 1.3 |
| `text-h4` | 16px | 500 | 1.4 |
| `text-body-lg` | 16px | 400 | 1.6 |
| `text-body-md` | 14px | 400 | 1.6 |
| `text-body-sm` | 13px | 400 | 1.6 |
| `text-caption` | 11px | 400 | 1.4 |

### Spacing scale (4px base)

4, 8, 16, 24, 32, 40, 64 — expose via Tailwind spacing where not already default.

### Layout

- Container: `max-w-[1280px]`, horizontal padding `24px`, centered
- 12-column grid available via `grid grid-cols-12 gap-6` (24px gutter)

### Shadows

- `shadow-sm`: `0 1px 2px rgba(0,0,0,0.05)`
- `shadow-md`: `0 4px 12px rgba(0,0,0,0.08)`
- `shadow-lg`: `0 12px 24px rgba(0,0,0,0.12)`

### Border radius

- `rounded-sm` 4px, `rounded-md` 8px, `rounded-lg` 12px, `rounded-full` 9999px

### Button component

- **Primary**: `#0D0D0F` bg, white text, `rounded-md`, hover slightly lighter/darker
- **Secondary**: white bg, `#E5E7EB` border, `#0D0D0F` text
- **Text**: no bg/border, hover underline or `#1D4ED8` text
- **Disabled**: reduced opacity, no pointer events

### Chip component

- Pill (`rounded-full`), `#F0F0F0` bg, caption/body-sm text, optional trailing `+`

### Bias meter component

- Props: `leftPercentage`, `centerPercentage`, `rightPercentage` (must sum to 100)
- Horizontal flex bar with colored segments, small height (~6–8px), `rounded-full` ends

### Logo component

- "biasly" bold + "News" smaller/lighter below or beside per reference

### Footer component

- `#0D0D0F` background, white/light text, logo, tagline "Balanced news coverage, powered by AI.", version line, "Stay consistent. Stay unbiased."

### Sample news card

- Left image (8px radius), caption meta, H3 title, body-sm excerpt, mini bias meter, footer row with time/read meta

## Security requirements

- None (static UI tokens and components only; no secrets or API routes)

## Acceptance criteria

- [ ] Poppins loads globally; body uses design system background and text colors
- [ ] All color, shadow, radius, and typography tokens are defined and usable via Tailwind/classes
- [ ] Button, Chip, BiasMeter, Logo, Container, Footer components exist and match reference specs
- [ ] Home page shows a readable design-system preview including a sample news card
- [ ] No dark-mode starter styles conflicting with the light design system
- [ ] `npm run typecheck` and `npm run lint` pass (add `typecheck` script if missing)

## Checks to run

```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
```

## Manual test steps

1. Run `npm run dev`
2. Open `http://localhost:3000`
3. Confirm Poppins font renders (not Arial/Geist)
4. Confirm page background is white, text is `#0D0D0F`
5. Scroll the preview: verify H1–caption typography scale
6. Verify primary, secondary, and text buttons render with correct colors and hover states
7. Verify chip pill and bias meter (e.g. 25/50/25) match red/gray/blue segments
8. Verify sample news card layout: image left, meta, title, meter, footer meta
9. Verify footer is dark with logo, tagline, and secondary slogan
10. Resize to mobile — container padding and card stack responsively (card may stack vertically on small screens)

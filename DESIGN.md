# DESIGN.md

Portfolio design system. Warm-dark charcoal + sand, with a single cobalt accent reserved for project demo links.

## Colors

Tokens live in `tailwind.config.ts`; use the token classes, not raw hex, except where noted.

| Token | Hex | Use |
| --- | --- | --- |
| `canvas` | `#171512` | Page background (`body`), hero, navbar band, footer, scrollbar track |
| `surface-1` | `#1e1b17` | Cards (skills, education, project cards) |
| `surface-2` | `#25211b` | Nested/secondary surfaces (code button, tags, logo tiles, private badge, project preview) |
| `hover` | `#2c2720` | Hover surface for neutral controls |
| `sand-100` | `#ece3d2` | Primary text, headings, navbar brand, hero name |
| `sand-300` | `#c9bda6` | Secondary text (hero subtitle, project tags, institutions) |
| `muted` | `#b3a892` | Body copy, eyebrow labels, hints |
| `subtle` | `#8f8574` | Tertiary labels (skill categories, section index) |
| `faint` | `#6f6759` | Decoration only; not for text |
| `sage` | `#98d472` | Status: completed / available |
| `ochre` | `#e0b15f` | Status: in progress |
| `accent` | `#4166f2` | Visit (demo) button only |
| `accent-hover` | `#3355e6` | Visit hover |

Borders: `border-hairline` = `rgba(236,227,210,0.10)`, `border-hairline-strong` = `rgba(236,227,210,0.18)`.

Contrast (approx. on `canvas`): `sand-100` 14.3:1, `sand-300` 9.8:1, `muted` 7.75:1, `subtle` 6.0:1. Keep body/label text at `muted` or lighter; `faint` is decorative.

Accent rule: `#4166f2` is used by exactly one element, the project "Visit" link. Everything else is monochrome. Accent button: `bg-[#4166f2] text-white ring-1 ring-inset ring-white/15`, hover `bg-[#3355e6]`, focus ring `#ece3d2` with `ring-offset-[#171512]`. The "Code" button and all tags stay neutral (`surface-2` / `hairline-strong`).

## Typography

- `Inter` via `next/font/google`, `latin` subset.
- Body: `bg-canvas text-sand-100 antialiased`.
- Headings: bold, `text-sand-100`; body copy `text-muted`; hero subtitle `text-sand-300`.

## Spacing & Layout

- Hero: `min-h-screen pt-32 pb-12 px-6`, inner `max-w-6xl`.
- Content sections: `py-24` (`About` uses `py-32`), `px-6`, inner `max-w-4xl`.
- Navbar: fixed, `max-w-5xl`, transparent until `scrollY > 60` or the mobile menu is open.

## Motion & Accessibility

- Scroll-reveal (`.reveal`) is gated behind `@media (scripting: enabled)`; `prefers-reduced-motion` and print show content immediately.
- Hero hologram pulse is disabled under `prefers-reduced-motion`.
- Project progress trace is static (no animation beyond width transition) and the in-progress dot uses `motion-reduce:animate-none`.
- Global `:focus-visible`: 2px `#ece3d2` ring, 2px offset. Selection: `rgba(236,227,210,0.22)` background on `#ece3d2` text.
- External links opened with `target="_blank"` carry `rel="noreferrer"`.

## Key UI Patterns

- Warm dark theme. Allowed effects: the hero's single warm radial (`rgba(236,227,210,0.06)`), the hero portrait glow (`bg-sand-100/[0.05]`), and the project cover scrim (`from-canvas/85 via-canvas/40`). No cool gradients; no purple/navy surfaces.
- Hero: static SSR name, role eyebrow, `aria-hidden` ASCII portrait. Portrait above the name on mobile, right column from `lg`.
- Projects: horizontal snap-scroll cards with `aspect-[16/10]` covers, persistent bottom actions, a sand progress trace, and a "Private client work" badge for projects without public links. Only projects with a demo get the cobalt Visit button.
- Fixed navbar with a `sm:hidden` hamburger and smooth scrolling.

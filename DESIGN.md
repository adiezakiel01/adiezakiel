# DESIGN.md

Portfolio design system. Light-first warm cream ("L-B") with a coffee-inspired dark espresso theme. The navbar coffee-bean toggle switches themes; light is the default. Tokens are CSS variables in `app/globals.css` (`:root` = light, `.dark` = dark); `tailwind.config.ts` maps token names to those variables — use token classes, not raw hex.

## Colors

Tokens are CSS variables in `app/globals.css`; `tailwind.config.ts` maps them to utility classes — use the token classes, not raw hex, except where noted.

| Token | Light (`:root`) | Dark (`.dark`) | Use |
| --- | --- | --- | --- |
| `canvas` | `#f4ecd9` | `#130e0a` | Page background (`body`), hero, navbar band, footer, scrollbar track |
| `surface-1` | `#f3efe2` | `#1e1812` | Cards (skills, education, project cards) |
| `surface-2` | `#eae2cb` | `#2f2721` | Nested/secondary surfaces (code button, tags, logo tiles, private badge, project preview) |
| `hover` | `#ddd0b2` | `#3d332b` | Hover surface for neutral controls |
| `ink-100` | `#54432c` | `#e6d7bc` | Primary text, headings, navbar brand, hero name |
| `ink-300` | `#6e5a41` | `#c4b294` | Secondary text/UI (hero subtitle, navbar links, theme toggle, institutions) |
| `muted` | `#7d6f5a` | `#a08b6f` | Body copy, eyebrow labels, hints |
| `subtle` | `#9a8a70` | `#7d6f5c` | Tertiary labels (skill categories, section index) |
| `faint` | `#bcb096` | `#55483a` | Decoration only; not for text |
| `sage` | `#5d7d4a` | `#8fa876` | Status: completed / available |
| `ochre` | `#a06a14` | `#c9a04e` | Status: in progress |
| `accent` | `#8a6a35` | `#c08a5e` | Visit (demo) button only |
| `accent-hover` | `#71552a` | `#a5744e` | Visit hover |
| `on-accent` | `#fff8ea` | `#221603` | Text on accent surfaces |

Borders: `border-hairline` = `rgba(43,33,24,0.14)` light / `rgba(168,151,127,0.14)` dark; `border-hairline-strong` = `rgba(43,33,24,0.26)` / `rgba(168,151,127,0.28)`.

Theme rule: no stored preference = light. A pre-paint script in `<head>` (`app/layout.tsx`) adds `.dark` only when `localStorage theme === "dark"` (and removes it otherwise), so first load never flashes dark. Keying text off `faint` in either theme is not allowed.

Accent rule: `accent` is used by exactly one element, the project "Visit" link (`bg-accent text-on-accent`, hover `bg-accent-hover`). Everything else is neutral ink/surface tones. The "Code" button and all tags stay neutral (`surface-2` / `hairline-strong`).

## Typography

- `Inter` via `next/font/google`, `latin` subset.
- Body: `bg-canvas text-ink-100 antialiased`.
- Headings: bold, `text-ink-100`; body copy `text-muted`; hero subtitle `text-ink-300`.

## Spacing & Layout

- Hero: `min-h-screen pt-32 pb-12 px-6`, inner `max-w-6xl`.
- Content sections: `py-24` (`About` uses `py-32`), `px-6`, inner `max-w-4xl`.
- Navbar: fixed, `max-w-5xl`, transparent until `scrollY > 60` or the mobile menu is open.

## Motion & Accessibility

- Hero entrance uses `.hero-enter` (fade-up, `--enter-delay` stagger); disabled under `prefers-reduced-motion`. Scroll reveals are disabled.
- Hero hologram pulse is disabled under `prefers-reduced-motion`. Its keyframes animate `opacity: var(--ascii-opacity)` (x1.125 mid-pulse), which is `0` in light and `0.8` in dark — the ASCII portrait is dark-theme only.
- Project in-progress dot uses `motion-reduce:animate-none`.
- Global `:focus-visible`: 2px `var(--ink-100)` outline, 2px offset. Selection: `var(--selection)` wash on `ink-100` text.
- External links opened with `target="_blank"` carry `rel="noreferrer"`.

## Key UI Patterns

- Light-first theme with dark toggle. Allowed effects: the hero's warm radial glow (`var(--hero-glow)`), dither/grain texture utilities, and the project cover scrim (`from-canvas/85 via-canvas/40`). No cool gradients; no purple/navy surfaces.
- Theme toggle: coffee-bean icon in the navbar (`components/ThemeToggle.tsx`). Light mode shows a dark-brown bean (`#54432c`) matching the ink words; dark mode shows a dark-roast bean (`#4a2e1b` fill, copper `#c08a5e` stroke, cream crease). Choice persists in `localStorage theme`.
- Hero: static SSR name, role eyebrow, `aria-hidden` ASCII portrait (dark theme only — container is `hidden dark:flex`). Portrait above the name on mobile, right column from `lg`.
- Projects: accordion list (one project expanded at a time) with flush rectangular screenshot previews, tags, Visit/Code actions, and a "Private client work" badge for projects without public links. Only projects with a demo get the accent Visit button.
- Fixed navbar with a `sm:hidden` hamburger and smooth scrolling.

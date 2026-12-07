# DESIGN.md

## Colors

- Page background: `#020b18` (dark blue-black) on `<body>`, the hero, the navbar band, and the scrollbar track
- Primary text: `text-gray-100`; muted text: `text-gray-400`
- Borders: `border-white/5` (navbar/footer), `border-white/10` (cards)
- Card surfaces: `bg-white/[0.02]` to `bg-white/[0.03]`
- Hero accent: a single radial gradient, `radial-gradient(ellipse_at_top, rgba(255,255,255,0.06), transparent 60%)`
- Scrollbar: track `#020b18`, thumb `#3f3f46`, width 6px
- Primary CTA: `bg-white text-black hover:bg-gray-200`; secondary: neutral `border-white/20` outline
- Semantic colors only where they carry meaning: emerald (open to roles / completed), blue, amber, rose (skill categories). The rest of the UI is monochrome.

## Typography

- Font family: `Inter` via `next/font/google`
- Subsets: `latin`
- Body: `text-gray-100 antialiased`

## Spacing & Layout

- Hero: `min-h-screen pt-32 pb-12 px-6`, inner `max-w-6xl`
- Content sections: `py-24` (`About` uses `py-32`), `px-6`, inner `max-w-4xl`
- Navbar: fixed, `max-w-5xl`, transparent until `scrollY > 60` or the mobile menu is open

## Key UI Patterns

- Dark monochrome theme with no gradients or glows
- Scroll-reveal (`.reveal`) is gated behind `@media (scripting: enabled)`; `prefers-reduced-motion` and print show content immediately
- Hero: static SSR name, role eyebrow, and an `aria-hidden` ASCII portrait with a slow hologram pulse. The portrait sits above the name on mobile and in the right column from `lg`
- Projects: horizontal snap-scroll cards (`aspect-[16/10]` covers), persistent bottom actions, a white progress trace, and a "Private client work" badge for projects without public links
- Fixed navbar with a `sm:hidden` hamburger menu and smooth scrolling

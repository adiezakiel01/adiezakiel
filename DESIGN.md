# DESIGN.md

## Colors

- Background: `#020b18` (dark blue-black)
- Text: `text-gray-100` (light gray)
- Footer text: `text-gray-600`
- Border: `border-white/5`
- Hero gradient: `#010510` to `#020a1f` to `#06102e` to `#1a1040` to `#3d2060` to `#7d4b7a`
- Accent glows: `violet-600/5` and `blue-600/5`
- Scrollbar track: `#0a0a14`
- Scrollbar thumb: `#4a2d5e`

## Fonts

- Font family: `Inter` from Next.js font loader
- Subsets: `latin`
- Body background class: `antialiased`

## Spacing Scale

- Footer padding: `py-8 px-6`
- Hero padding: `pt-32 pb-12 px-6`
- Section spacing: inferred from component order (no explicit gap tokens in globals.css)

## Key UI Patterns

- Dark theme with gradient background
- Scroll-reveal animation for hero elements
- Typewriter effect for name display
- Subtle noise overlay via `grainy-gradients.vercel.app/noise.svg`
- Fixed navbar with smooth scroll behavior
- Minimal scrollbar styling
- Footer with copyright and tech stack mention

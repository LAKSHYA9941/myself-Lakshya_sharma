# DESIGN.md

The design rules for this portfolio. Read this before you change any UI.

## Idea

A printed technical journal. Strict black and white. Type, hairlines and space do the work. No decoration that does not carry information.

A recruiter should remember three things after 30 seconds:

1. Lakshya Sharma builds AI products that are reliable.
2. He measures them.
3. He ships them.

## Colour tokens

Only neutral values are allowed. No tint, no colour, no gradients, no glows, no blur, no shadows.

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0A0A0A` | Black background, text on white |
| `--paper` | `#FFFFFF` | White background, text on black |
| `--surface-dark` | `#141414` | Raised block on black (terminal, plates) |
| `--rule-dark` | `#262626` | Hairline and hover fill on black |
| `--tone-white` | `#525252` | Secondary body text on white (4.5:1 or better) |
| `--tone-mid` | `#737373` | Quiet labels and inactive steps |
| `--tone-black` | `#A3A3A3` | Secondary body text on black (4.5:1 or better) |
| `--rule-light` | `#E5E5E5` | Hairline on white |

Theme mapping:

| Theme | Background | Primary text | Secondary text | Hairline | Focus outline |
| --- | --- | --- | --- | --- | --- |
| `data-theme="dark"` | `#0A0A0A` | `#FFFFFF` | `#A3A3A3` | `#262626` | `#FFFFFF` |
| `data-theme="light"` | `#FFFFFF` | `#0A0A0A` | `#525252` | `#E5E5E5` | `#0A0A0A` |

Every section sets `data-theme`. Components read `bg-bg`, `text-fg`, `text-tone` and `border-rule` from these tokens.

No green. No emerald, lime, amber, blue or red classes. Selection is inverted per theme. Scrollbar is 6px and neutral. The favicon and OG image use only `#0A0A0A`, `#FFFFFF` and `#A3A3A3`.

## Type

Fonts load with `next/font/google`:

- `Instrument_Serif` (400, normal and italic): name, headlines, big numbers, pull lines.
- `Inter_Tight` (400, 500): body and UI text.
- `JetBrains_Mono` (400, 500): labels, metadata, data, terminal.

| Style | Size | Line height | Tracking |
| --- | --- | --- | --- |
| Hero name | `clamp(4rem, 14vw, 13rem)` | `0.9` | `-0.03em` |
| Section title | `clamp(2.5rem, 6vw, 5.5rem)` | `0.95` | `-0.02em` |
| Row title | `clamp(2.25rem, 4.5vw, 4.25rem)` | `0.95` | `-0.02em` |
| Big number | `clamp(3rem, 6vw, 5.5rem)` | `0.9` | `-0.02em` |
| Statement | `clamp(1.5rem, 2.6vw, 2.25rem)` | `1.2` | `-0.01em` |
| Body | `17px` to `18px` | `1.6` | `0` |
| Mono label | `11px` to `12px`, uppercase | `1.4` | `0.08em` |

Rules:

- Body copy is at most 62 characters wide.
- Numbers use `font-variant-numeric: tabular-nums`.
- Mono labels are always uppercase with `0.08em` tracking.
- Headlines use line-by-line mask reveals.

## Layout

- 12-column grid, `gap: clamp(1rem, 2vw, 2rem)`.
- Page gutter: `clamp(1.25rem, 4vw, 4rem)`. Maximum content width: `1440px`.
- Section padding: `clamp(5rem, 10vw, 10rem)` top and bottom.
- Sections are numbered in mono: `(01) Work`, `(02) About`, `(03) Stack`, `(04) Contact`.
- Sections are separated by full-width 1px hairlines.
- Structure comes from 1px hairlines. Corners are `0` to `2px` radius. No cards with shadows or blur.
- Hero: name first, mono line (`AI FULL STACK ENGINEER / DELHI, IN / live IST clock`), terminal block, italic word-swap line, availability line, plain text links.
- Theme order on home: hero and proof strip dark, Work light, About dark, Stack light, Contact dark.
- Case studies live at `/work/[slug]` and use one template.
- Portrait and screenshots are always grayscale with slightly raised contrast. Never show colour on hover.

## Motion

- One easing curve for the site: `cubic-bezier(0.16, 1, 0.3, 1)`.
  - Framer Motion and CSS use the exact curve.
  - GSAP uses `expo.out`, the closest built-in curve.
- Durations: `400ms` to `700ms`. Section wash: `600ms`. Reveals: `600ms` to `700ms`.
- No spring, no bounce, no overshoot.
- No more than one thing moves at a time in a viewport.
- Headlines reveal line by line behind a mask.
- Section boundaries wipe with `clip-path: inset(0 0 100% 0)` to `inset(0 0 0 0)` when the section enters the viewport. The outer section keeps the previous theme colour, so the boundary is visible during the wipe.
- The proof strip counts up once on scroll.
- The work index preview follows the pointer with a `clip-path` reveal.
- Reveals are visible by default in CSS. The hidden start state exists only under `html.js-ready`, which JavaScript adds (`js-ready` before first paint, `js-live` confirmed by React). A failed reveal leaves the text readable.
- `prefers-reduced-motion: reduce`: no clip wipes, no transforms, no count-up, no typing loop, no word swap, no custom cursor. Static content shows at once. CSS also drops all transition and animation durations.

## Details

- Cursor: white jelly blob (28px, `mix-blend-mode: difference`) that lags behind the pointer and stretches and squashes along movement. It mounts through a portal as a direct child of `<body>` so no ancestor stacking context breaks the blend. One `requestAnimationFrame` loop writes only `transform`. `data-cursor` values: `link` (grow 1.8), `view` and `open` (grow 3.2, mono label VIEW or OPEN), `none` (grow 0). The label is a second fixed element at the same position, not rotated, with the same blend. Fine pointers only. Hidden on touch and under reduced motion. Native cursor stays on inputs, iframes and selectable text.
- Fixed grain layer: `body::after`, grayscale SVG noise data URI, `opacity: 0.04`, `pointer-events: none`. It never animates.
- Scroll progress: 1px hairline at the top, white with `mix-blend-mode: difference`.
- Header: fixed, solid background that follows the section under the header line (black on dark, white on light, 1px bottom hairline, switched by an IntersectionObserver on `[data-theme]`). Hides on scroll down and shows on scroll up with the site easing. Mobile menu opens a full-screen black panel. `aria-expanded`, `aria-controls`, Escape closes and returns focus.
- Selection: white on black in dark sections, black on white in light sections.
- Skip link: "Skip to content", visible on focus.
- Focus outline: 2px solid, offset 3px, theme colour.
- Console: one line with name, role and GitHub URL.
- 404: `ERROR: relation 'page' does not exist`, with a link home.

## Copy

- Short, specific, true, first person.
- Banned words: passionate, cutting-edge, seamless, leverage, robust, "I love", "crafting", "journey".
- No em dashes in site copy.
- About is 4 sentences or fewer: Delhi, BCA 2024, builds AI products solo, cares about evals and guardrails.
- Never invent metrics, features, users, screenshots or stories.
- Missing screenshots get a marked slot, not a fake image.

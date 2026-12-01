# DESIGN.md — Reem Sayed Mohammed Portfolio

Updated: 2026-11-22

## Direction

- **Concept:** A campaign call sheet prepared after a regional launch: structured, concise, and warm with the confidence of an experienced marketing lead.
- **Scene:** A recruiter or potential client reviewing Reem's work between meetings, looking for credible experience and an easy way to start a conversation.
- **Built:** Rank #6 of 7 from direction deal `fa77d9bc`; road not taken: a conventional image-led personal-brand showcase.
- **Qualities:** precise, capable, internationally aware.
- **Avoid:** generic portfolio card grids, invented proof or metrics, low-contrast accents.
- **Palette:** Dust palette with Natural palette white. Lavender-white surfaces support deep plum text, violet actions, muted lavender borders, and coral details.
- **Motion:** Corporate and restrained. Controls answer immediately; sections enter only when useful. No ambient movement.
- **Signature details:** Call-sheet ledger in the hero and editorial experience rows. No pool effects.

## Code tokens

| Platform | File | Naming |
| --- | --- | --- |
| Web | `style.css` | CSS custom properties in `:root` |

Units: CSS pixels and rems.

## Fonts

| Role | Family | Fallback | Weights | Loading |
| --- | --- | --- | --- | --- |
| Display | Sora | Arial, sans-serif | 500, 600, 700 | Google Fonts |
| UI / text | Source Sans 3 | Arial, sans-serif | 400, 500, 600, 700 | Google Fonts |

No other type families. Sora gives the name and section headings a modern, confident form; Source Sans 3 keeps longer experience details easy to read.

## Type scale

| Role | Token | Usage |
| --- | --- | --- |
| Display | `clamp(3.1rem, 5.3vw, 5.3rem)`; mobile `clamp(2.5rem, 8.5vw, 4rem)` | Hero name |
| Section heading | `clamp(2rem, 3.5vw, 3.25rem)` | Section ideas |
| Item heading | `clamp(1.2rem, 1.5vw, 1.45rem)` | Experience and expertise |
| Body | `1.0625rem / 1.65` | Supporting copy |
| Label | `0.86rem` | Section kickers and ledger labels |

## Color

The Dust palette uses violet `#845EC2`, plum `#4B4453`, muted lavender `#B0A8B9`, and coral `#FF8066`. Natural palette white `#FEF6FF` forms the primary canvas; a light lavender tint separates surfaces. Plum and white provide readable text, violet marks actions and highlighted phrases, and coral is reserved for accents and hover states.

## Spacing, geometry, and layout

- Scale: `4, 8, 12, 16, 24, 32, 48, 72, 112` px through `--space-1` to `--space-9`.
- Content width: `72rem`; side gutters: `1rem` on small phones and `1.25rem` to `1.5rem` at larger widths.
- Breakpoints: `28rem` and `48rem`; the layout becomes single-column at `48rem`.
- Experience rows use three keylines: date, content, and scope note. On mobile they become a readable vertical sequence.
- Reading text stays within approximately 43rem.

## Components

- Controls use `--radius-control: 0.35rem`, a minimum 44px target, visible focus, and one consistent press response.
- Containers use `--radius-container: 0.75rem`; no nested card stacks.
- Primary actions use deep ink or signal surfaces with action-specific text.
- Inline Lucide icons support the experience and contact links; selected phrases use bold violet for emphasis.

## Motion

- Press: `--motion-press: 90ms` scale response; return is handled by the same named transition.
- Micro: `--motion-micro: 160ms` for color, underline, focus, and menu state.
- Section entry: `--motion-medium: 320ms` with `--ease-enter` and an 0.75rem transform only when JavaScript and reduced-motion settings allow it.
- Reduced motion removes spatial transitions while preserving focus, state, and the copy confirmation.

## Voice and copy

- Tone: direct, practical, confident, specific.
- Use sentence case. Do not add invented results, client logos, testimonials, pricing, or generic marketing claims.
- The visitor's job is **hire**; the page ends with a plain email and phone action rather than a stock newsletter form.

## Prohibited in this project

- `slop:identical-card-grid`, `slop:split-hero-reflex`, `slop:stock-close`, `slop:ai-palette`, `slop:category-hue`, `slop:gradient-text`, `slop:emoji-icon`, `slop:scroll-reveal-all`, `slop:generic-claims`.
- Decorative movement, looping status indicators, and dead controls.


## December 2026 refresh

User-requested direction supersedes the earlier no-ambient-motion and no-card-grid guidance: a full-name hero with slow violet SVG waves and three photographic work cards in one desktop row. Mobile stacks the cards. Sora remains the display face; Source Sans 3 body copy is 19px, with supporting text generally 16?18px. Palette: lavender paper #FEF6FF, hero #F5EDF9, plum ink #40364C, violet #7650AE, deep violet #5F3C90. Motion is limited to subtle transform-based hero waves and interactive feedback; reduced motion stops the waves. Repeated lower-page copy is consolidated; office photography supports the expertise and regional sections. No results or credentials were invented.


## GradientBlinds hero correction

Replaced the SVG waves with the user-provided React Bits GradientBlinds WebGL2 renderer, adapted to plain JavaScript without dependencies. Preserved the supplied shaders and interaction logic. Light mode uses lavender #D8BCEB, muted purple #9872C0, and site violet #7049AC, with a pale veil behind the name for readability. Includes responsive slat counts, pointer light, click ripples, and low-amplitude sway. Rendering idles offscreen and in hidden tabs; reduced motion renders a static frame and disables pointer animation. A CSS gradient remains when WebGL2 is unavailable.


## React Bits preset, dark treatment

The supplied exact preset now supersedes the earlier light-mode adaptation: #FF9FFC to #5227FF, lightMode false, no distortion or gradient drift, angle 20, 16 slats, and original spotlight, shine, relief, sway, speed, hover, and noise settings. Canvas renders at full opacity without a pale overlay or multiply blending. The animation occupies a 600px hero stage; white typography and pale controls sit above it, followed by dark-plum experience highlights. This preserves the component's luminous sculpted appearance and ties the purple hero to the pale lavender page below.


## Fresh lavender refinement

Retain the diagonal GradientBlinds geometry, pointer response, and ripple interaction. Replace the retro dark/neon treatment with clean light-mode lavender (#D7C5EF, #AC8CD5, #8662B8), very low grain (0.025), softer shine/relief, and slower light movement. Full-opacity canvas remains unobscured. Plum text and violet actions sit above the light shader; the highlights use a matching lavender surface. Remove the hero role/location byline per user request.


## GradientWaves hero

User-selected GradientWaves replaces earlier effects. Light mode uses site violet #845EC2, pale lavender #D3BCEA, and paper #FEF6FF, with low grain and plum text. Original wave geometry, pointer parallax, and click swell are preserved.

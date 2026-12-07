# DESIGN.md — Signal core

A light, editorial instrument panel built around one dark object: a faceted chrome core that assembles on load, follows the pointer and turns as the page scrolls. The core is the memorable thing. Everything around it stays quiet: oversized Sora, hairline structure, glass only where it does a job, and dark "product panels" that show how FlowBoard and Cipher actually behave.

## Tokens (`src/index.css`, Tailwind v4 `@theme`)

| Token | Value | Role |
|---|---|---|
| `bg` | `#f5f6f8` | Page ground — near-white, cool |
| `ink` | `#17191e` | Headings, primary text, core graphite |
| `muted` | `#5c6370` | Body copy |
| `faint` | `#626a78` | Metadata, captions (≥5:1 on bg) |
| `line` | `rgba(23,25,30,0.08)` | Hairline structure |
| `accent` | `#17191e` | Buttons, progress, dots (monochrome) |
| `signal` | `#8ea9ff` | Scene rim light and live nodes only — never UI text |
| `shadow-soft` | dual low-contrast shadows | Glass lift, pressed tracks |

## Surfaces

- **Hairlines, not cards.** About, Journey and Skills are separated with rules and whitespace. Their stat and tag groups use border-only grids. No neumorphic tiles.
- **Glass** (`.glass` / `.glass-soft`): nav pill, mobile menu, hero annotations, contact chips. White 135° gradient, `backdrop-blur(22px) saturate(1.6)`, inset specular line.
- **Slab** (`.slab`): only the work cards. Frosted white with hairline and soft shadow; hover lift on pointer-fine.
- **Product captures**: real FlowBoard and Cipher screenshots in light frames. FlowBoard is a tabbed 16:9 capture board (Workspace / Board / Sign in) with keyboard tabs. Cipher is a warm-cream capture board: the real workspace above, the real "Invite someone" modal below, with a short invite-flow note. No fabricated dark UI; screenshots are decorative where marked.
- **Signal core**: dark chrome shards around a cool inner core, three orbit rings with live nodes, hatched floor ring. The object is art, not a diagram.

## Type

- **Sora** (self-hosted variable 300–800) for all human text. Hero H1 `clamp(3.9rem, 8.6vw, 7.9rem)` weight 800, `-0.055em`; section H2s `clamp(2.6rem, 4.4vw, 4.6rem)` weight 700; body 18px / 1.75.
- **JetBrains Mono** 400/500 for dates, coordinates, diagram data, tags and small captions. Sentence case, no tracked-out all-caps eyebrows.
- Line lengths stay under ~80 characters; the hero copy is capped at 34rem.

## Sections

- **Nav**: floating glass pill, monogram + name, About / Work / Journey / Skills, Résumé, Contact. Hide-on-scroll-down, return on scroll-up. Track-press progress line at the pill bottom. Active link gets a white pill.
- **Social rail**: fixed glass circles on xl+; hides while Work or Contact is on screen.
- **Hero**: status pill, `Parag / Manwal` mask reveal, rule, sub, primary/secondary CTAs + résumé link, compact "currently building" row. Right column is the 3D stage with two glass annotations. Dot field masked toward the stage; soft cool bloom behind it. Faint parallax separates copy and stage on scroll.
- **Marquee**: hairline band, sentence-case stack list, velocity-reactive timeScale (inverts on scroll-up), pauses on hover.
- **About**: "I build for the moment several people are in the room." + specific edge-case copy + 2×2 hairline fact grid.
- **Work**: pinned horizontal track from 1280px (vertical stack below). A title block, two 72vw cards with light product captures, and a light GitHub end card with an oversized ghost glyph and black CTA. Scrub-linked progress line. Cards clear the floating nav.
- **Section bridges**: five 112px transition bands, each with a scroll-drawn hairline and a small asterisk medallion. Non-pinned sections additionally wipe in from the left with a soft 20% mask feather.
- **Journey**: sticky heading left, hairline timeline right, scrubbed ink line, sequential entries (dates are real sequence data).
- **Skills**: borderless two-column group grid with outline tags.
- **Contact**: open-to-work pill, oversized closing statement, email rule, primary email action + glass social circles, résumé link. Social rail hides here.
- **Footer**: monogram metadata in mono, no decorative sign-off.

## Motion

- **Lenis** (`src/lib/smoothScroll.js`): window scroll, `autoRaf:false` driven by GSAP's ticker; ScrollTrigger updated from `lenis.on('scroll')`; lag smoothing off. Nav glaze transitions stop Lenis, jump under the sheet, then restart.
- **GSAP/ScrollTrigger**: one orchestrated hero load sequence; SplitHeading reveals; hero parallax; marquee loop; pinned work track; journey line scrub; scroll-drawn section bridges; masked section reveal wipes (About, Journey, Skills, Contact).
- **3D** (`SignalCore`): lazy-loaded Three.js chunk. 80 shards (20 on phones) assemble from an exploded state, float, and respond to pointer and scroll; rings orbit at different rates; the core breathes. Scene stops when offscreen; DPR capped at 2 (1.5 on small screens). RoomEnvironment gives the chrome real reflections. Static SVG core fallback while the chunk loads, and for reduced motion / no WebGL.
- **Pointer detail**: magnetic CTAs, tilt + spotlight on cards, custom arrow cursor. All pointer-fine and reduced-motion gated.
- **Reduced motion**: no Lenis, no WebGL, no mask reveals or scroll scrubs; projects become a vertical list; marquee becomes a wrapped list; glass/3D fallbacks stay static.

## Accessibility

- Text pairs ≥4.5:1 (`faint` re-tuned to 5:1). Mock data is decorative and hidden from AT.
- Visible keyboard focus (`2px` ink outline, 3px offset); keyboard-operable nav and mobile menu.
- Canvas is `aria-hidden`; all meaning lives in DOM text.
- Single light theme; no color-only state.

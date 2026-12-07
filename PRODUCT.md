# PRODUCT.md — Parag Manwal Portfolio

## Product truth

- **Subject:** Parag Manwal — BCA student (2023–26, Swami Rama Himalayan University) and full-stack developer based in Dehradun, Uttarakhand, India.
- **Surface:** Single-page portfolio (Experience mode). Job: prove capability to recruiters, hiring managers, and peer developers; primary actions: view work, download résumé, get in touch (email).
- **Mechanism:** Two shipped full-stack products with real-time cores — FlowBoard (collaborative Kanban, Socket.io + acknowledged mutations) and Cipher (end-to-end encrypted chat, Web Crypto API, ciphertext-only server). Proof lives in honest technical highlights, not claims.
- **Content invariants (never invent beyond these):** name, role, email `mparag838@gmail.com`, phone, GitHub `zenXD45`, LinkedIn `parag-manwal`, location + coordinates, internship at Him Village E-Prahari NGO (Oct–Nov 2025), degree 2023–26, the two projects and their tech/highlights, skill groups, résumé PDF path.
- **Voice:** First person, plain, technically specific. No marketing inflation.

## Constraints

- Stack: React 19 + Vite + Tailwind v4 + GSAP (+SplitText/ScrollTrigger) + Three.js + Lenis + Phosphor icons only. Self-hosted fonts only (Sora variable + JetBrains Mono), no third-party font hosts.
- The 3D signal core is the one bold visual move: dark graphite shards, cool signal light, glass annotations, real-time and encryption cues. Keep the rest of the page quiet and editorial; no aurora or decorative colour gradients in the UI. Section boundaries are marked with animated hairline bridges and a soft reveal wipe, not hard cuts.
- Single light theme. Dark graphite appears only inside the hero core; product visuals are the real app screenshots. The black GitHub CTA is a button, not a card.
- Reduced-motion: no Lenis smoothing, no WebGL (static SVG core), no reveals/pins/scrubs; marquee becomes a wrapped list and projects become a vertical stack.
- WCAG AA contrast on all text; visible focus rings; keyboard-operable nav/menu.
- 3D is lazy-loaded and pauses offscreen; DPR capped at 2 (1.5 on small screens); no essential meaning depends on the canvas.
- Horizontal work track only at ≥1280px; vertical cards below that. Nav content clears the floating header. No horizontal page overflow at any breakpoint.

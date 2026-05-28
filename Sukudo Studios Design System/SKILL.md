---
name: sukudo-studios-design
description: Use this skill to generate well-branded interfaces and assets for Sukudo Studios — dubbing, subtitling, and localization studio — either for production or throwaway prototypes, decks, social posts, and mocks. Contains the locked Identity C design system (Dark + Gradient), brand colors, SF Pro Display typography, real logo + watermark assets, and a marketing-site UI kit.
user-invocable: true
---

# Sukudo Studios design skill

Read `README.md` for the full design system, then look at:

- `colors_and_type.css` — all tokens (colors, fonts, type scale, spacing, radii, shadows, motion) + ready-made `@font-face` rules for SF Pro Display + primitive classes (`.sk-card`, `.sk-btn`, `.t-display`, `.sk-bg-cross-light`, etc.). **Always link this file** instead of redefining tokens.
- `fonts/` — SF Pro Display OTFs (already wired in CSS).
- `assets/` — logos (monogram, wordmark, gradient wordmark), watermarks (white 20% / 80%), two finished social-post references, source company-profile PDF.
- `preview/` — small reference cards for every token group; copy patterns from here.
- `ui_kits/marketing-site/` — full React/JSX recreation of the marketing site. Reuse `components.jsx` as a component library: `SiteHeader`, `Hero`, `WhoSection`, `PipelineSection`, `WhySection`, `CompareSection`, `LanguagesSection`, `LeadershipSection`, `FinalCTA`, `SiteFooter` + atoms `Eyebrow`, `GradText`, `Button`.
- `slides/` — 9-slide sample corporate deck using `deck_stage.js`. Use it as a template for new decks.

## Quick brand summary
- Dark mode first. Background `#1A1A2E`. **Brand gradient `linear-gradient(135deg, #7C3AED, #E879A8, #60A5FA)`** is the visual signature — appears as card borders, key-noun text fill, CTA buttons.
- Type: **SF Pro Display**, headlines 700, white on dark. Body 400 in `#B4B4C0`. Eyebrows 600 all-caps in `#A855F7`.
- Voice: confident, direct, sentence-case headlines, single-noun gradient emphasis, strikethrough reframing.
- Signature CTA: glass card with "Comment **'Sample'** and we will send a custom localization roadmap…" — used on social. On web/deck, the gradient pill button.
- No warm/earthy colors. No red unless it's an error indicator. No emoji as decoration.

## When invoked

If creating visual artifacts (slides, mocks, social posts, throwaway prototypes):
1. Copy needed assets out of `assets/` into your output folder.
2. Link `colors_and_type.css` (or copy the tokens you need into your stylesheet).
3. Use the existing components from `ui_kits/marketing-site/components.jsx` and slide patterns from `slides/index.html`. Don't redesign — recompose.
4. Output a static HTML file (or set of files) the user can view.

If working on production code, copy the tokens + fonts + asset paths into the production project and apply the rules from `README.md`.

If the user invokes this skill without any other guidance, ask them what they want to build (deck? social post? landing page? app screen?), ask 3–5 sharp questions (audience, length, tone if different, asset overrides), then act as an expert Sukudo designer and ship.

## Hard rules

- **Never** invent a new gradient or replace the brand gradient.
- **Never** use Inter, Roboto, or system-ui as the primary face — always SF Pro Display via the supplied `@font-face`.
- **Never** use emoji as decorative iconography (background flag texture is OK; foreground icons are NOT).
- **Never** mix in the deprecated Identity A red (`#C62828`) or Identity B (`#6B21A8` solids) unless the request is explicitly for a YouTube creator pitch (A) or a legacy OTT deck (B).
- **Always** put the SG monogram top-left and (if a deck) the year badge top-right.
- **Always** prefer glow (`0 0 40px rgba(124,58,237,0.30)`) over drop-shadow on dark surfaces.

# Sukudo Studios — Design System

**Canonical identity:** Dark + Gradient (Identity C, locked 2026-05-28)
**Tagline:** _One story, many languages._

---

## 1. Company context

Sukudo Studios is a premium dubbing, subtitling, and localization company built for high-volume, fast-moving content teams. They help **micro-drama apps, OTTs, YouTubers, and production houses** scale releases across **40+ languages** with disciplined delivery, fast revision loops, and TPN-certified secure workflows.

| | |
|---|---|
| Founded | 2017 |
| HQ | Delhi, India |
| Team | 300+ |
| Services | Dubbing • Subtitling • Localization • Sound Post |
| Coverage | 40+ languages (Indian + global) |
| Best for | Micro-drama • OTT • YouTube • Films/Studios |
| Web | www.sukudostudios.com |
| Email | business@sukudostudios.com |

**Sister entities** (Sukudo Group): Sukudo Studios (dubbing/loc), Sukudo Media (advertising & video production), Sukudo Consumer Products (beverages & packaged goods), Sukudo Analytica (marketing strategy/analytics), Sukudo AI (AI for audio post-production).

**Leadership:** Prashant Srivastava (CEO/Founder), Harpreet Kaur (COO), Ravindar Pal (Managing Director).

### Source materials used
All ingested from `uploads/` and preserved in `assets/`:

- `Sukudo Studios Company Profile.pdf` — 11-page corporate deck (the primary tone + content source)
- `Sukudo_Design_System_v2_LOCKED.md` — pre-existing v2 design system spec
- `SG LOGO MAIN.svg` — full lockup (SG monogram + "Sukudo Studios" wordmark)
- `icon.svg` / `Artboard 1.png` / `Artboard 2@3x.png` — SG monogram alone
- `text.svg` / `sukudo logo.png` / `2.png` / `Asset 1@4x.png` — "Sukudo Studios" wordmark, several states (white, light-pink, purple gradient)
- `WHITE 20%.png` / `WHITE 80%.png` — watermark "Dubbed by Sukudo Studios" overlays (low-opacity bug + high-opacity bug)
- `fixed.svg` — 1080×1080 social-canvas master
- `post1.png`, `post2.png` — finished social carousel posts (the canonical visual reference)
- SF Pro Display OTFs (9 weight/italic combos) — wired in `colors_and_type.css`

---

## 2. Index — what's in this folder

```
README.md                 — this file
SKILL.md                  — Claude Code-compatible skill entry point
colors_and_type.css       — all tokens, fonts, primitives
fonts/                    — SF Pro Display OTFs
assets/                   — logos, watermarks, social references, source PDF
preview/                  — Design System tab cards (registered)
ui_kits/
  marketing-site/         — recreation of the marketing site (no codebase given)
slides/                   — corporate-deck slide samples
```

UI Kits:
- **`ui_kits/marketing-site/`** — Marketing site landing page + components (hero, services pipeline, comparison table, language coverage, leadership, footer CTA). No site codebase was supplied, so this is a fresh recreation that follows the brand exactly — flag if you want it pixel-matched to a live URL.

Slides:
- **`slides/`** — Title, "Who we serve", Pain → Cure comparison, Pipeline, Languages grid, Leadership, Closing/CTA. Modeled on the Company Profile deck.

---

## 3. Content fundamentals — voice & copy

**Vibe.** Confident, premium, operations-savvy. Sukudo doesn't sell "translation" — they sell a **disciplined delivery system**. Copy is written like a sharp B2B sales deck for content ops leads, not a fluffy creative agency. Concrete numbers (3–5 days, 40+ languages, 48h TAT, 10M views) appear constantly.

**Voice axes.**
- Direct over decorative. Sentences are short, declarative, often verbless.
- Speaks **to "you"** (the platform/creator) and **as "we"** (the studio). No "I."
- Confident, never apologetic. Frames the customer's status quo as broken, then offers the fix.
- Trust signals are stated, not bragged about — "TPN-certified", "300+ team", "in-house" appear as facts.

**Casing.**
- **Headlines:** sentence case — "Late dubs don't win." "We ship fast, and sound native."
- **Section labels / eyebrows:** Title Case OR ALL CAPS (latter for the most important navigational labels — "WHO WE SERVE", "WHY SUKUDO STUDIOS").
- **Buttons/CTAs:** Title Case ("Click To See Samples") or imperative sentence-case ("Comment 'Sample'").
- Em-dashes are used liberally for asides.

**Gradient-keyword emphasis.** Headlines often single out one or two words and wash them in the brand gradient: "Your next **10M views**", "you need a **Localization Partner**", "Why **Sukudo Studios**?". This is a brand signature — never wash a whole headline, only the key noun.

**Setup → payoff framing.** The buyer's mental model gets reframed by stacking a small body-weight setup line above the hero headline, with the gradient-keyword payoff doing the heavy lifting. Example: small line _"You don't need translation —"_ above hero _"you need a **Localization Partner**."_ No crossed-out text — the small/big scale contrast carries the rhetorical pivot.

**Blurred-reveal headlines.** A third signature, seen on `post1.png`: the negative keyword (the thing the customer is stuck on — "language barrier") is gradient-filled and then blurred so it reads as an obstacle. Use sparingly, only when the headline is about something blocking the customer.

**CTA pattern.** Social posts end with a **"Comment 'Sample' and we will send a custom localization roadmap for your platform"** card. Always inside a gradient/glass pill block — never a flat button on social. On the web/deck, the CTA is the gradient pill: "Click To See Samples", "Book a sample dub", etc.

**Examples worth copying verbatim:**
- "Go global with dubbing, subtitles & localization in 40+ languages."
- "Your next 10M views are trapped behind a language barrier."
- "Fast content needs fast localization. The trend won't wait."
- "We ship fast, and sound native."
- "Late dubs don't win. TAT delays kill momentum, views, revenue."
- "Studio-grade output while staying budget-friendly and transparent."

**Avoid.** Cheesy creative-agency phrases ("we craft stories", "your journey"), emoji as decoration (post2 uses 1 angry face + 1 crying face _diegetically_, as if they're stickers on a screenshot — that's the only acceptable use), exclamation points in body copy, vague verbs ("leverage", "unlock", "empower"). Never use red text outside the deprecated YouTube-only Identity A.

---

## 4. Visual foundations

### Mode & background
- **Dark mode is the default.** Background is **`#1A1A2E`** — a near-black with a faint navy-purple cast. NOT pure black.
- The **brand gradient** (`#7C3AED → #E879A8 → #60A5FA`, 135deg) is the visual signature. It appears as: card borders, key-word text fill, CTA buttons, decorative blobs, ambient glow.
- Light-mode (`#FAFAFA`) exists as a rhythm break inside a dark deck — used sparingly, maybe 1–2 slides out of 11. Never the default.
- **Backgrounds carry texture, not noise.** Three canonical background recipes:
  1. Flat `#1A1A2E` (most common).
  2. **Neon cross-light** — vertical + horizontal soft purple bars at ~20% opacity, intersecting near the top-left. Signature for **social posts**.
  3. **Flag collage** — world flags at ~8% opacity behind content. Used when the message is global reach.

### Color vibe of imagery
**Cool, dark, slightly desaturated.** Phone mockups are deep blue-black with purple rim-light. Photography (where present) is studio/booth — high contrast, low warmth. No warm sunlight, no earth tones, no beige. If you must place a warm photo, desaturate or tint it cool.

### Type
- Sans: **SF Pro Display** at weights 400 / 500 / 700, with 600/800/900 italics for italic-only contexts. ⚠ The Heavy/Black weights ship as italic OTFs only — for big upright display use 700 Bold scaled large, not 800/900 upright.
- Headlines: bold/extrabold, white on dark. **Single noun in gradient** for emphasis.
- Body: 400 regular, `#B4B4C0` on dark.
- Eyebrows / section labels: 600 semibold, all-caps, letter-spacing ~0.12em, `#A855F7` purple.
- No serif. No mono unless showing code/specs.

### Spacing & rhythm
4-pt scale: 4 / 8 / 16 / 24 / 40 / 64 / 96. Slide margins are generous (80–100px); section breaks use the largest steps.

### Cards
- **Default dark card:** `#2D2D3A` fill, 16px radius, 1px gradient or low-opacity white border, 24px padding.
- **Glass card:** `rgba(45,45,58,0.55)` fill + `backdrop-filter: blur(12px)`, gradient hairline border. Used for floating CTAs over textured backgrounds (flag collage, cross-light).
- **Light card (rare):** white fill, `0 2px 8px rgba(0,0,0,0.08)` shadow.
- 6-card 2×3 grid is the canonical feature layout.

### Borders & dividers
- Hairlines are `rgba(255,255,255,0.10–0.18)` on dark, never solid white.
- Decorative dividers are thin gradient bars (1–2px tall, `linear-gradient(90deg, transparent, brand, transparent)`).
- No heavy 1px-black borders. No drop-shadow inset borders.

### Corner radii
`4 / 8 / 16 / 24 / 32 / 9999`. **16px is the workhorse** (cards, feature blocks). 9999 (pill) for every button and tag. 24+ for hero/full-bleed CTA containers. Never use square corners except inside data tables.

### Shadow & glow
The brand prefers **glow over shadow** on dark.
- Subtle purple glow: `0 0 40px rgba(124,58,237,0.30)` — on focused buttons, hovered cards.
- Hard drop shadow on dark cards: `0 8px 32px rgba(0,0,0,0.45)` — only when stacked over the cross-light or flag collage.
- Light-mode cards: classic soft shadow `0 2px 8px rgba(0,0,0,0.08)`.

### Effects
- **Glass-morphism** — `backdrop-filter: blur(12px); background: rgba(45,45,58,0.55)`. Wrap floating CTA blocks and chips over busy backgrounds.
- **Neon cross-light** — two intersecting blurred light bars at top-left, 20–55% purple. The single most recognizable Sukudo treatment.
- **Watercolor blob** — radial gradient ellipses in purple/pink at 10–20% opacity. Used to soften light-mode slides.
- **SG watermark** — oversized monogram at 5–10% opacity behind content; never on the foreground.

### Transparency, blur, layering
Blur is used on **glass cards and ambient light**, never on text or imagery directly. Transparency levels in active use: `0.05` (watermarks), `0.10–0.18` (hairlines), `0.20–0.30` (cross-light bars), `0.40–0.55` (glass fills).

### Layout rules
- Slide format: **1920×1080** (or 16:9). Margins ~80–100px.
- Social format: **1080×1080**.
- **Logo lock-up:** SG monogram top-left, ~64–80px tall. Year badge top-right (small dark pill).
- Footer bar on title slides: thin hairline, then three columns (Deck type / Website / Email) at caption size.
- Phone mockups are **angled ~8–12° clockwise** — never upright. They float right side of a 60/40 split layout.

### Animation & easing
The brand has no native motion (it's a print-first deck/social brand) but the digital extension uses:
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo) — smooth, no bounce.
- Hover: 140ms color/glow lift. Buttons get `brightness(1.08)` + purple glow on hover, `scale(0.97)` on press.
- Card hover: lift to `--bg-elevated` (#3A3A4A), glow appears.
- Page transitions: fade + 8px translate, 220ms. **No** parallax, **no** swooping, **no** bouncy springs.

### Hover / press
- Hover: lighten one bg step, add purple glow.
- Press: 0.97 scale + brightness drop.
- Focus ring: 2px outer ring in `--purple-light`, offset 2px. Always visible — accessibility matters on dark.

---

## 5. Iconography

**Approach: outlined, monoline, white-on-dark.** The source materials show **outline icons at ~1.5–2px stroke**, white on dark, neutral-weight (no novelty/branded shapes). They are typically 20–24px, sometimes with a small purple fill behind them in a rounded square.

**No native icon font in the supplied materials.** The deck and posts use a mix of:
- Outline pictograms (clock, play, globe, document, microphone, checkmark) for the pipeline/services
- App store / OS UI screenshots (real Google Play / WhatsApp / iOS chat surfaces used diegetically in posts)
- Country flags (real flag PNGs used as background texture)
- Watermark wordmark/monogram as decorative element

**Recommendation (and substitution flag).** Since no icon set was provided, this design system uses **Lucide** (https://lucide.dev) for in-system icons — outline, 1.5px stroke, 24px default. Lucide matches the visual weight of the icons seen in `post1.png` (play, globe, clock, check). _Flag for the owner:_ if Sukudo standardizes on a different set (Phosphor, Heroicons, Iconoir), swap the CDN link in `colors_and_type.css` and re-export. The design-system spec's "Open Items" section already lists icon-library choice as an unresolved question.

**CDN link:** `<script src="https://unpkg.com/lucide@latest"></script>` then `<i data-lucide="play"></i>` + `lucide.createIcons()`.

**Emoji policy.** Effectively **off**. The only acceptable emoji are when a screenshot is shown diegetically (e.g. a 😡 sticker on a screenshot of a chat in `post2.png`) — that's a screenshot, not the brand. **Never** use emoji as decorative bullets, CTAs, or section markers.

**Unicode chars.** `▸` (right-pointing pointer, U+25B8) appears in post copy as a list bullet ("▸ Dubbing + subs.") — it's purple-tinted. `•` for inline separators ("Dubbing • Subtitling • Localization") in caption-weight text. No checkmark emoji — use the icon.

**Flags.** Country flags are PNG, **never** SVG/emoji. They appear as: collage background texture (~8% opacity, photographic source), individual chip with rounded corner (~20% radius) in flag-pinning visualizations.

---

## 6. Font caveat (⚠ flag)

The pre-existing design system MD listed "Inter" as the font, but flagged it as **unconfirmed**. The owner uploaded **SF Pro Display** OTFs in this session, so SF Pro Display is now wired as canonical. **Substitutions / caveats:**

- Heavy (800) and Black (900) shipped as **italic OTFs only**. For big upright display headlines, use **700 Bold sized large** rather than synthesized upright 800/900.
- Regular / Medium / Bold uprights all present and wired.
- If the owner intends 800/900 upright to exist, please re-upload the upright Heavy + Black OTFs. Until then the `--fw-heavy` / `--fw-black` tokens map to italic faces — fine for accent italics, wrong for hero headlines.

---

## 7. How to use this with Claude

Paste this at the top of any design conversation:

```
DESIGN SYSTEM: Sukudo Studios Identity C (Dark + Gradient)
- Background: #1A1A2E (dark), #FAFAFA (light, rare)
- Brand gradient: #7C3AED → #E879A8 → #60A5FA (135deg)
- Cards: glass-morphism on dark, gradient borders, 16px radius
- Type: SF Pro Display 700/400, white headlines on dark
- Accent text: #A855F7 (purple-light)
- Body: #B4B4C0 on dark
- Logo: SG monogram top-left, white on dark
- Social: 1080×1080, dark bg, neon cross-light effect, phone mockups
- Voice: confident, direct, sentence-case headlines, one gradient noun
```

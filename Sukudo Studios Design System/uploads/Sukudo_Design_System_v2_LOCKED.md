# Sukudo Design System v2 — LOCKED
**Canonical identity:** Dark + Gradient (Identity C)  
**Locked:** 2026-05-28  
**Owner-approved:** Yes

---

## Brand Overview

Sukudo Studios / Sukudo Group uses a dark-mode-first design language with purple-pink-blue gradient accents. The system communicates premium quality, speed, and global scale. It avoids the generic SaaS aesthetic in favor of cinematic depth — dark backgrounds, glass-morphism cards, and selective gradient highlights that draw the eye to key messages.

**Tagline:** One story, many languages.  
**Logomark:** SG interlocking monogram (top-left anchor on all assets)

---

## COLOR SYSTEM

### Backgrounds
| Token | Hex | Usage |
|-------|-----|-------|
| bg-primary | #1A1A2E | Default dark canvas — slides, social posts, website sections |
| bg-secondary | #2D2D3A | Card surfaces on dark backgrounds |
| bg-elevated | #3A3A4A | Hover states, active cards |
| bg-light | #FAFAFA | Light-mode alternating slides (used sparingly for contrast rhythm) |
| bg-light-warm | #F5F0EB | Warm light variant (legacy, use only if light-mode slide is needed) |

### Brand Gradient
The core visual signature. A three-stop gradient from purple through pink to blue.

| Token | Definition | Usage |
|-------|-----------|-------|
| gradient-brand | `linear-gradient(135deg, #7C3AED, #E879A8, #60A5FA)` | Card borders, decorative accents, section dividers |
| gradient-card-bg | `linear-gradient(135deg, rgba(124,58,237,0.4), rgba(232,121,168,0.3), rgba(96,165,250,0.2))` | Frosted card backgrounds |
| gradient-cta | `linear-gradient(90deg, #7C3AED, #A855F7)` | Buttons, CTA pills |
| gradient-watercolor | `radial-gradient(ellipse at top-right, rgba(124,58,237,0.15), rgba(232,121,168,0.1), transparent 70%)` | Background blobs on light-mode slides |

### Brand Colors (Solid)
| Token | Hex | Usage |
|-------|-----|-------|
| purple-primary | #7C3AED | Primary brand purple — buttons, icons, links |
| purple-deep | #4A148C | Dark-end gradient anchor |
| purple-light | #A855F7 | Accent text, section labels ("What we do", "Core services") |
| pink-accent | #E879A8 | Gradient midpoint, highlight emphasis |
| blue-accent | #60A5FA | Gradient endpoint, secondary highlights |
| green-success | #4ADE80 | Comparison table "Strong" indicator |
| orange-warn | #FB923C | Comparison table "Inconsistent" indicator |
| red-error | #EF4444 | Comparison table "Weak" indicator |

### Text Colors
| Token | Hex | On Background | Usage |
|-------|-----|---------------|-------|
| text-headline | #FFFFFF | Dark | All headlines, display text |
| text-body | #B4B4C0 | Dark | Paragraphs, descriptions |
| text-muted | #6B7280 | Dark | Captions, metadata, footer |
| text-accent | #A855F7 | Dark | Section labels, gradient-keyword highlights |
| text-headline-light | #1A1A2E | Light | Headlines on white/cream slides |
| text-body-light | #4B5563 | Light | Body text on light slides |

---

## TYPOGRAPHY

### Font Stack
**Primary:** Inter (confirm from Canva/Figma source — if not Inter, update here)  
**Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

### Type Scale
| Role | Weight | Size (slide) | Size (social 1080px) | Line Height |
|------|--------|-------------|----------------------|-------------|
| Display | 800 ExtraBold | 80–120px | 64–80px | 1.0–1.1 |
| H1 | 700 Bold | 48–64px | 40–52px | 1.15 |
| H2 | 700 Bold | 36–48px | 32–40px | 1.2 |
| H3 | 600 SemiBold | 24–32px | 22–28px | 1.3 |
| Body | 400 Regular | 18–22px | 16–20px | 1.5 |
| Caption | 500 Medium | 12–14px | 11–13px | 1.4 |
| Stat Number | 800 ExtraBold | 100–160px | 72–100px | 1.0 |

### Text Treatments
- **Gradient highlight:** Key phrases in headlines can use `gradient-brand` as text fill (CSS `background-clip: text`) — used for emphasis words like "trust, speed, quality" or "dubbing, subtitling, and localization partner"
- **Strikethrough emphasis:** Occasionally used in social posts to cross out the wrong framing (e.g., "~~Translation~~" → "Localization Partner")
- **Section labels:** All-caps or Title Case, `text-accent` color, placed above headlines with `space-sm` gap

---

## SPACING

| Token | Value | Usage |
|-------|-------|-------|
| space-2xs | 4px | Tight element gaps |
| space-xs | 8px | Icon-to-text, inline gaps |
| space-sm | 16px | Card internal padding (tight), text gaps |
| space-md | 24px | Between elements within a section |
| space-lg | 40px | Between sections on a slide |
| space-xl | 64px | Major section breaks |
| space-2xl | 80–100px | Slide margins (top, left) |

---

## BORDER RADIUS

| Token | Value | Usage |
|-------|-------|-------|
| radius-xs | 4px | Table cells, small chips |
| radius-sm | 8px | Tags, status pills |
| radius-md | 16px | Feature cards, content blocks |
| radius-lg | 24px | Hero cards, CTA containers |
| radius-full | 9999px | Buttons, pill shapes, circular icons |

---

## COMPONENT LIBRARY

### 1. Feature Card (2×3 Grid)
The signature layout component. Six cards in a 2-row × 3-column grid.

**Dark variant (canonical):**
- Background: `bg-secondary` or `gradient-card-bg`
- Border: 1px `gradient-brand` or left-border accent
- Corner radius: `radius-md`
- Title: `text-headline`, H3 weight, `text-accent` color for the title
- Body: `text-body`, Body weight
- Icon: White outline, 24px, positioned top-right of title row
- Padding: `space-md` all sides

**Light variant:**
- Background: #FFFFFF with subtle shadow (0 2px 8px rgba(0,0,0,0.08))
- Same layout, swap text colors to light-mode equivalents

### 2. Comparison Table
Matrix layout for competitive positioning.

- Container: Full-width card, `gradient-card-bg` background, `radius-md`
- Header row: Column labels, regular weight, `text-body` color
- Row labels: Left column, bold, `text-headline`
- Cells: Circular status icons (green star, orange ?, red ??, green thumbs-up)
- Grid lines: 1px rgba(255,255,255,0.15) white
- Legend row: Below table, icon + label pairs

### 3. Pipeline/Timeline
Horizontal flow from "Your Content" to "Delivery."

- Container: Card with `bg-secondary` or branded background, `radius-md`
- Nodes: Connected by horizontal arrow line
- Steps alternate above/below the center line
- Each step: Icon prefix + label text
- Start node: "Your Content" with play icon
- End node: "Delivery" with clock icon

### 4. Hero Slide
- Full-bleed `bg-primary` or solid brand color background
- "Welcome to" in `text-body` weight above brand name
- Brand name: Display weight, 100–120px, `text-headline`
- Subtitle: Body weight, `text-body`
- Footer bar: Thin horizontal rule, then three columns (Deck type / Website / Email) in Caption style
- SG logomark: Top-left, white
- Year badge: Top-right, dark pill with white text

### 5. Client Logo Grid
- Dark slide background
- 2–3 rows of white card containers, each holding a client logo
- Card: White background, `radius-md`, ~200×120px
- Logos: Centered, natural aspect ratio, no distortion

### 6. CTA / Contact Slide
- Background: `bg-primary` with `gradient-watercolor` blobs (top-right and bottom-left)
- Contact info: Inside a card with `gradient-brand` background, white text
- "Thank you" in Display weight
- Optional: Play button circle (white) with LinkedIn icon link

### 7. Social Post (Carousel)
- Canvas: 1080×1080px per slide
- Background: `bg-primary` with purple neon cross-light effect (vertical + horizontal light bars at ~20% opacity)
- Optional: World flags collage at ~8% opacity behind content
- Headlines: White, H1 or H2 weight
- Phone mockups: Angled, showing app screenshots
- CTA: "Comment 'Sample'" pattern in pill container
- Footer: Brand wordmark + website + email, Caption size

---

## EFFECTS & TREATMENTS

| Effect | CSS/Definition | Usage |
|--------|---------------|-------|
| Glass-morphism | `backdrop-filter: blur(12px); background: rgba(45,45,58,0.7)` | Card overlays on dark backgrounds |
| Neon glow | `box-shadow: 0 0 40px rgba(124,58,237,0.3)` | Subtle purple glow on focus elements |
| Watercolor blob | Radial gradient blobs in purple/pink at 10–20% opacity | Background decoration on light slides |
| SG watermark | Oversized logomark at 5–10% opacity, centered or offset | Background texture on branded slides |
| Neon cross-light | Vertical + horizontal light bars intersecting, purple/white, 15–25% opacity | Social post backgrounds |

---

## DEPRECATED VARIANTS

### Identity A: "Studio Red" — YouTube only
- Use ONLY for YouTube creator-specific pitch decks
- Primary: #C62828 | Background: #F0E6DA
- Same component layouts, swap color tokens
- Do NOT mix red tokens into Identity C materials

### Identity B: "Deep Purple" — Legacy OTT
- Deprecated. Migrate existing OTT decks to Identity C on next revision
- If urgent and can't migrate: #6B21A8 primary on full-purple backgrounds
- Will be fully retired after OTT deck refresh

---

## USAGE WITH CLAUDE

Paste this block at the start of any design conversation:

```
DESIGN SYSTEM: Sukudo Studios Identity C (Dark + Gradient)
- Background: #1A1A2E (dark), #FAFAFA (light)
- Brand gradient: #7C3AED → #E879A8 → #60A5FA
- Cards: glass-morphism on dark, gradient borders, radius-md (16px)
- Headlines: Inter 700-800, white on dark
- Accent text: #A855F7
- Body: Inter 400, #B4B4C0 on dark
- Logo: SG monogram top-left, white on dark
- Social: 1080×1080, dark bg, neon cross-light effect, phone mockups
```

---

## OPEN ITEMS (Owner Action Required)

1. **FONT CONFIRMATION** — Open your Canva/Figma source file for the Group Corporate deck and check the actual font name. Update the "Inter" references above if different.
2. **EXACT HEX VERIFICATION** — The colors above are visually extracted (±5-10%). Pull the exact hex values from your source files and update this document.
3. **Icon library** — Which icon set do you use? (Phosphor? Lucide? Custom?) Document the standard set.
4. **Photography style** — The Framer site uses studio/recording booth photography. Is this the canonical photo style for all materials, or only the website?
5. **Social post templates** — Consider building 3-4 reusable Canva/Figma templates that bake these tokens in, so your team doesn't have to reference this doc every time.

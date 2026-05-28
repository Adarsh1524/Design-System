# Marketing-site UI kit — Sukudo Studios

A single-page recreation of what the public sukudostudios.com landing page would look like under Identity C (Dark + Gradient). **No production codebase or live URL was supplied** for the site, so this is a fresh recreation built directly from the visual system: deck slides, social posts, and the design-system spec. If a live site exists, share the URL or a Figma file and we'll pixel-match it.

## File layout

```
index.html        — entry; mounts React components
components.jsx    — all factored components, exported to window
styles.css        — site styles, @imports ../../colors_and_type.css for tokens
```

## Components

| Component | Purpose |
|---|---|
| `SiteHeader` | Sticky blur header, monogram + wordmark, nav, language pill, primary CTA |
| `Hero` | Two-column hero: gradient-keyword headline + stats + CTAs / flag-collage globe visual |
| `WhoSection` | 4-card grid for the four customer segments |
| `PipelineSection` | Horizontal Your Content → Delivery rail with alternating above/below nodes |
| `WhySection` | Signature 2×3 feature-card grid with gradient hairline borders |
| `CompareSection` | Capability vs vendor table with success / warn / error semantic dots |
| `LanguagesSection` | Two language-pill grids (Dubbing / Subtitling) |
| `LeadershipSection` | 3 leader cards with gradient-fill avatar tiles |
| `FinalCTA` | Cross-light background + glass "Comment 'Sample'" pill + email CTA |
| `SiteFooter` | Brand col + Services / Company / Contact + tiny legal row |

## Atoms exported

`Eyebrow`, `GradText`, `Button` (variants: `primary` / `ghost`, sizes: default / `lg`).

## Open items

- No real site to match against. **Flag for owner:** share the live URL or Figma if you want pixel-parity.
- Flag emoji used as background texture in the hero only — this is the **single** intentional use of emoji in the kit (matches how flags appear in `post1.png` and `post2.png` as photo collage). Replace with PNG flags if a higher-fidelity treatment is needed.
- Icons are unicode glyphs in feature cards (`⟶ ↺ ★ ⌂ ◐ ⛨`). Swap to Lucide outline icons (`zap`, `repeat`, `star`, `home`, `globe`, `shield`) when an icon library is locked in.

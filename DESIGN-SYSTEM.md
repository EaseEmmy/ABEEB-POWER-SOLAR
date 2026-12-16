# Abeeb Power Technology Design System

**Brand:** Abeeb Power Technology  
**Tagline:** Light Up Everything.  
**Direction:** Premium, editorial renewable energy. Navy-led, gold as a restrained signal.  
**Reference benchmark:** [Voltzen visual analysis](./REFERENCE-ANALYSIS.md)

This system translates the approved Abeeb identity into reusable UI rules. It takes the reference's image-led sections, editorial hierarchy, and varied section rhythm without copying Voltzen's visual identity or assets. This phase establishes tokens and shared foundations; it does not redesign the page compositions.

## Source of truth

`src/styles/tokens.css` is the canonical source for colours, type, spacing, surfaces, motion, and layout primitives. Components should consume these tokens rather than introduce new brand literals. Breakpoints are documented here because CSS custom properties cannot be used as standard media-query values.

## 1. Colour

| Token | Value | Use |
|---|---|---|
| `--color-brand-navy` | `#071D3B` | Primary brand field, header, hero, footer |
| `--color-brand-navy-deep` | `#0C2A52` | Secondary navy surface |
| `--color-brand-gold` | `#E99A18` | Primary action, rules, active states |
| `--color-brand-gold-hover` | `#F2B13F` | Hover/pressed emphasis |
| `--color-brand-white` | `#FFFFFF` | Main canvas and text on dark surfaces |
| `--color-brand-silver` | `#B8BEC8` | Secondary text and dark-surface rules |

Semantic tokens provide the neutral canvas (`--color-surface`, `--color-surface-soft`), primary/muted text, borders, focus, errors, overlays, shadows, and WhatsApp's recognizable green. Navy carries the main brand structure; white and soft silver preserve space and legibility. Gold is reserved for clear actions and small highlights rather than large decorative fills. WhatsApp green is limited to WhatsApp actions.

Use gold controls with navy text, white text on navy, and silver only where contrast remains sufficient. Do not invent extra accent colours, use gradients as decoration, or communicate state through colour alone.

## 2. Typography

- **Display/headings:** Sora.
- **Body/interface:** DM Sans.
- **Weights:** 400 regular, 500 medium, 700 bold. Avoid adding font families or weights without a clear role.
- **Body:** 17px default, 1.6 line height; keep long copy to a readable measure.
- **Lead:** about 18px.
- **Section heading:** responsive 26–38px.
- **Display/H1:** responsive 35–64px, compact line height, balanced wrapping.
- **Card heading:** 20px.
- **Small/meta:** 14–15px; reserve for secondary information, not core body copy.
- **Controls:** 16px minimum.

Use one clear heading level per page and preserve semantic heading order. Keep copy concise and factual; do not use all-caps labels as decoration.

## 3. Spacing and layout

Use the shared 4px-based scale: 4, 8, 12, 16, 24, 32, 48, 64, and 96px. The page container is capped at 1160px with 20px minimum side gutters. Standard section padding is responsive, approximately 48–88px. Align sections to the same container and prefer whitespace or a fine rule over extra boxes.

For layouts, use CSS Grid for page-level composition and Flexbox inside components. Image-bearing grid tracks must be shrinkable (`minmax(0, 1fr)`). Avoid forcing card grids to remain multi-column on narrow screens.

## 4. Buttons and navigation

- **Primary:** gold fill, navy label, 48px minimum height, 8px corner radius.
- **Secondary:** navy outline or understated text action; never louder than the primary.
- **WhatsApp:** green is reserved for the floating/contact action; contextual product and installation CTAs use the shared primary style where appropriate.
- Use a clear verb, comfortable touch target, hover and pressed feedback, and an immediate visible focus outline.
- Avoid pill-shaped styling for every control; reserve full pills for a distinct floating action if useful.

The header uses a 72px navigation row, navy background, white brand lockup, muted silver links, and a restrained gold active indicator. On smaller screens, links move behind an accessible menu. Keep the WhatsApp action easy to reach without covering page content.

## 5. Cards and surfaces

- **Default card:** white surface, fine neutral border, 12px radius, no default shadow.
- **Raised/floating surface:** use the single restrained floating-shadow token only when elevation communicates a real layer.
- Do not combine a border and shadow on the same card or nest cards inside cards.
- Use navy sections for editorial contrast; use soft neutral backgrounds for quiet grouping.
- Keep independent interactive content visually distinct without boxing every paragraph or list.

## 6. Images and logo

- Preserve the supplied A-orbit-lightning logo's proportions, colours, and structure. Use `object-fit: contain`; never crop or redraw the mark.
- The current logo has a dark square background. A transparent PNG/SVG remains a client asset request for production.
- Product and project images must be supplied/approved. Never present generic stock or generated imagery as Abeeb installations.
- Use consistent product/project ratios (4:3) and a deliberate hero crop. Use `object-fit: cover` for photographs and set intrinsic dimensions/aspect ratios to avoid layout shift.
- Add a dark overlay only when copy sits over a photograph and needs contrast. Keep image treatment photographic, not glossy or excessively gradient-heavy.

## 7. Borders, shadows, and radii

Use 1px neutral rules for separation and a 2px gold focus ring for keyboard focus. Control corners are 8px; inputs 10px; cards 12px. The round token is for circular icons/actions only. Use no more than one low-contrast floating shadow style. Avoid thick outlines, glow, and nested borders.

## 8. Responsive breakpoints

| Name | Width | Intent |
|---|---:|---|
| Small mobile | 320–520px | One-column cards, compact spacing, touch-friendly actions |
| Tablet | 521–820px | Reflow split sections and reduce grids |
| Navigation collapse | 821–900px | Switch to mobile navigation before links become crowded |
| Desktop | 901–1199px | Full navigation, flexible two-column content |
| Wide desktop | 1200px+ | Capped container; gutters grow rather than content width |

Design from 320px upward. Check 375px, 768px, 1024px, and 1440px. Do not allow horizontal overflow; maintain comfortable touch targets and keep important actions clear of the floating WhatsApp control.

## 9. Motion and interaction

Use stillness by default. Where interaction benefits from motion, use opacity or transform only: about 150ms for control feedback, 220ms for hover/menu transitions, and up to 400ms for a drawer or modal. Use the shared easing tokens. Avoid parallax, autoplay carousels, excessive reveals, and animated layout dimensions. Honor `prefers-reduced-motion`; content must remain available without animation.

Every interactive control needs hover, focus-visible, active, and disabled/expanded states as applicable. Focus rings must appear immediately and never animate.

## 10. Iconography

Use one consistent family of simple inline SVG line icons, generally 20–24px with a consistent stroke weight. Prefer navy, white, silver, or gold according to the surface. Keep icons secondary to labels, decorative icons hidden from assistive technology, and meaningful icons labelled. Use the recognizable WhatsApp mark only for WhatsApp actions. Do not use emoji or unrelated icon styles.

## 11. Accessibility and content integrity

- Meet WCAG AA contrast for body text and interactive boundaries.
- Keep a visible keyboard focus state and semantic landmarks.
- Respect reduced motion and provide meaningful alt text for real product/project photos.
- Do not show unconfirmed warranty claims, invented specifications, prices, statistics, testimonials, services, or project locations.
- A null product price displays “Request current price.” Missing imagery uses a neutral placeholder, not a fictional project photo.

## 12. Token implementation map

| Concern | Token group |
|---|---|
| Brand and semantic colours | `--color-*` |
| Font families, weights, sizes, line heights | `--font-*`, `--text-*`, `--line-height-*` |
| Spacing and section rhythm | `--space-*`, `--space-section` |
| Container and shared dimensions | `--container-*`, `--navigation-height`, `--control-height` |
| Corners and borders | `--radius-*`, `--border-width*` |
| Shadow, easing, and duration | `--shadow-*`, `--ease-*`, `--motion-*` |
| Media ratios and icons | `--ratio-*`, `--icon-size-*` |
| Layering | `--z-*` |

Keep tokens centralized in `src/styles/tokens.css`. Add a new token only when it represents a reusable role, not a one-off decoration.

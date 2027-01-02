# Design: Gabriel Uwaila portfolio

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Portfolio Grid
- Theme: brand (the teal, the logo and the portrait, kept)
- Axes: light/slab-serif/chromatic-teal · posture: Committed, one teal band closes a page
- Hero per route: Stage (/), Banner (/services), Counter (/contact)

## Tokens
`src/app/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97% 0.008 172);  --color-paper-2: oklch(93.5% 0.014 172);  --color-paper-3: oklch(89% 0.018 172);
  --color-ink: oklch(20% 0.014 172);  --color-ink-2: oklch(36% 0.016 172);  --color-muted: oklch(47% 0.018 172);  --color-rule: oklch(83% 0.016 172);
  --color-accent: #00d4aa;  --color-accent-ink: var(--color-night);  --color-focus: #00755e;
  --font-display: "Solway", serif;  --font-body: "Hanken Grotesk", sans-serif;
  --radius-card: 3px;  --shadow-card: none;
}
```
`.on-night` and `.on-teal` put the same roles on a dark or teal ground; controls inside follow by themselves. Teal text on light paper uses `--color-teal-ink`, never the accent.

## Controls
- Primary: accent fill (night on a teal band) · 3px · 48px
- Secondary: 1px muted outline · same radius and height (44px in the nav and on cards)

## Motion
- Character: still. No reveals; colour changes on hover, one chevron turns. Under reduced motion everything ends at once.

## Exports
`src/app/tokens.css` in this project. Other formats are added here on request.

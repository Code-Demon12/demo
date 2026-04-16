# Design Brief

## Direction

Rachanatva Premium SaaS — A trustworthy, conversion-focused marketplace for ready-made software projects built with premium design conventions from Stripe and Notion.

## Tone

Refined minimalism with conversion intent — cool, calm, and confident. Every interaction guides users toward purchasing and learning from projects without visual clutter or distraction.

## Differentiation

Strong blue-green accent hierarchy (ocean blue primary, vibrant green CTAs) uniquely signals trust for a student/developer/business marketplace while creating obvious conversion funnels through color coding.

## Color Palette

| Token      | OKLCH          | Role                                 |
| ---------- | -------------- | ------------------------------------ |
| background | 0.98 0.008 230 | Off-white, cool base (light mode)    |
| foreground | 0.18 0.015 230 | Deep cool gray text                  |
| card       | 1.0 0.004 230  | Pure white card surfaces             |
| primary    | 0.42 0.14 240  | Deep ocean blue for headers/rings    |
| accent     | 0.6 0.18 140   | Vibrant green for CTAs (buy/action)  |
| muted      | 0.94 0.01 230  | Light gray for disabled/secondary    |
| border     | 0.9 0.008 230  | Subtle borders + input fields        |

## Typography

- Display: Space Grotesk — modern, tech-forward headers and hero text
- Body: Plus Jakarta Sans — clean, readable, approachable UI labels and body copy
- Scale: Hero `text-6xl font-bold tracking-tight`, H2 `text-3xl font-bold tracking-tight`, Label `text-sm font-semibold tracking-widest uppercase`, Body `text-base leading-relaxed`

## Elevation & Depth

Soft, subtle shadows on cards (`shadow-sm shadow-black/5`) create gentle elevation. Header and footer use thin bottom/top borders instead of shadows. Layers: background → card (white) → hover states (+shadow).

## Structural Zones

| Zone    | Background     | Border          | Notes                                              |
| ------- | -------------- | --------------- | -------------------------------------------------- |
| Header  | white (card)   | bottom border   | Logo + nav + auth buttons. Sticky on scroll.       |
| Hero    | gradient       | none            | Gradient overlay (blue→green). Hero headline/CTA.  |
| Content | background    | section divider | Cream background. Cards alternate white on muted.  |
| Footer  | background    | top border      | Light footer with links, copyright, social.        |

## Spacing & Rhythm

Spacious layout: 3–4rem gaps between sections, 1.5–2rem card padding, 0.5rem micro-spacing. Mobile-first breakpoints: `sm:px-4 md:px-8 lg:px-12`. Creates breathing room for premium feel.

## Component Patterns

- **Buttons**: Rounded-lg. Primary (blue bg, white text), Accent (green bg, white text), Secondary (white bg, border, text). Hover: opacity + subtle lift.
- **Cards**: White bg, rounded-lg, soft shadow on hover, border-b accent stripe (green for paid, blue for secondary).
- **Badges**: Inline, small `text-xs`, muted background, primary text for category/tech stack tags.

## Motion

- **Entrance**: Fade + subtle slide-up (`opacity-0 → opacity-100`, `translate-y-4 → translate-y-0`) on first load, staggered by 50ms per card.
- **Hover**: Button lift (`scale-1 → scale-1.02`, shadow deepens) + text color shift on interactive elements (200ms ease).
- **Decorative**: None; clean interactions only. Focus on clarity over delight.

## Constraints

- No gradients except hero section (blue→green allowed)
- No animations longer than 300ms — conversions matter more than polish
- Always use semantic tokens; no hardcoded colors or hex values
- Mobile breakpoints required on all pages: `sm`, `md`, `lg`

## Signature Detail

Blue accent on card borders creates subtle category hierarchy (blue = info/secondary, green = action/purchase) without needing explicit labels — a premium micro-pattern that trains users toward conversions.

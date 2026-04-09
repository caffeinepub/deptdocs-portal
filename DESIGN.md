# Design Brief

## Direction

Minimalist Professional Portal — Clean, distraction-free document management with editorial clarity, professional color palette, dark/light theme toggle, admin-customizable accents, and subtle section colour coding. Inspired by Linear and Notion.

## Tone

Refined, trustworthy, spacious, and responsive to user preference. Dark mode mirrors light mode's restraint. Admin accent customization and section colour coding enhance scanability without ornament.

## Differentiation

Sidebar with inline category counts and section colour indicators; dark mode toggle in header with localStorage persistence; admin accent colour selector (6-8 predefined options); document sections auto-assigned distinct, restrained colours for visual chunking.

## New Features

| Feature                    | Implementation |
| -------------------------- | --------------- |
| Dark Mode Toggle | Button in Header with sun/moon icon; localStorage persists preference |
| Admin Accent (6-8 options) | Indigo, Teal, Amber, Rose, Violet, Emerald — applied globally |
| Section Colours (8 distinct) | Auto-assigned; admin override; applied as small badges only |

## Color Palette (Light | Dark)

| Token      | Light | Dark | Role |
| ---------- | ----- | ---- | ---- |
| background | `0.99 0 260` | `0.15 0 264` | Primary surface |
| foreground | `0.15 0 260` | `0.94 0 264` | Text |
| card | `1.0 0 0` | `0.19 0 264` | Elevated |
| primary | `0.45 0.2 265` | `0.68 0.18 258` | Actions |
| destructive | `0.55 0.22 25` | `0.58 0.22 25` | Dangerous |

## Admin Accent Palette

| Option | Light | Dark | Intent |
| ------ | ----- | ---- | ------ |
| Indigo | `0.44 0.19 265` | `0.68 0.18 258` | Default, trust |
| Teal | `0.50 0.18 180` | `0.70 0.17 185` | Cool, calm |
| Amber | `0.65 0.15 85` | `0.75 0.14 80` | Warm, caution |
| Rose | `0.55 0.18 15` | `0.65 0.17 20` | Energetic |
| Violet | `0.50 0.20 300` | `0.60 0.20 305` | Creative |
| Emerald | `0.60 0.16 155` | `0.70 0.15 160` | Growth |

## Section Colour Palette (8 Slots)

| Slot | Light | Dark | Intent |
| ---- | ----- | ---- | ------ |
| 1 | `0.62 0.17 255` | `0.72 0.17 255` | Blue |
| 2 | `0.70 0.15 85` | `0.75 0.15 85` | Amber |
| 3 | `0.65 0.16 160` | `0.70 0.16 160` | Emerald |
| 4 | `0.58 0.18 15` | `0.65 0.18 15` | Rose |
| 5 | `0.52 0.20 300` | `0.60 0.20 300` | Violet |
| 6 | `0.64 0.13 195` | `0.70 0.13 195` | Teal |
| 7 | `0.65 0.15 65` | `0.71 0.15 65` | Lime |
| 8 | `0.56 0.16 25` | `0.64 0.16 25` | Coral |

## Typography

- Display: Space Grotesk — Section headers, emphasis, UI hierarchy
- Body: Figtree — Paragraphs, labels, descriptions, metadata
- Mono: Geist Mono — File hashes, technical identifiers

## Dark Mode

Enabled via button in Header; localStorage persists user preference; applies `.dark` class to root `<html>`. All CSS variables have light and dark mode values. Seamless transition on toggle.

## Elevation & Depth

Subtle shadow system: cards use minimal `0.5px border` with `shadow-subtle` (8% opacity); hover state lifts via `transition-smooth` with `shadow-elevated` (10% opacity). Section colour badges are flat, no shadows.

## Structural Zones

| Zone | Light | Dark | Notes |
| ---- | ----- | ---- | ----- |
| Header | `bg-card` | `bg-card` | Search, user menu, dark toggle |
| Sidebar | `bg-sidebar` | `bg-sidebar` | Category counts with colour badges |
| Content | `bg-background` | `bg-background` | Spacious grid, breathing room |
| Cards | `bg-card` | `bg-card` | Documents with section colour labels |

## Section Colour Usage

Section badges render as small, restrained labels. Auto-assigned on creation; admin override available. Applied only as indicators on labels, not backgrounds.

## Spacing & Rhythm

16px section gaps, 12px component gaps, 8px baseline. Sidebar max 280px. Generous whitespace emphasizes hierarchy.

## Component Patterns

- Buttons: `bg-primary text-primary-foreground rounded-sm hover:opacity-90`
- Cards: `border border-border shadow-subtle rounded-sm` with `shadow-elevated` on hover
- Section badges: `bg-section-{N} text-white text-xs font-semibold px-2 py-1 rounded-sm`

## Motion & Constraints

Fade-in (200ms), cards lift on hover. No gradients. Shadows limited to subtle/elevated. Border radius max 8px. Section colours enhance scanability only as badges.

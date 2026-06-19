---
name: Architect Portfolio
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf4'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dde9ff'
  surface-container-highest: '#d5e3fd'
  on-surface: '#0d1c2f'
  on-surface-variant: '#43474e'
  inverse-surface: '#233144'
  inverse-on-surface: '#ebf1ff'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#455f88'
  primary: '#002045'
  on-primary: '#ffffff'
  primary-container: '#1a365d'
  on-primary-container: '#86a0cd'
  inverse-primary: '#adc7f7'
  secondary: '#4b41e1'
  on-secondary: '#ffffff'
  secondary-container: '#645efb'
  on-secondary-container: '#fffbff'
  tertiary: '#002522'
  on-tertiary: '#ffffff'
  tertiary-container: '#003d37'
  on-tertiary-container: '#3cafa2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#adc7f7'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#2d476f'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#3323cc'
  tertiary-fixed: '#89f5e7'
  tertiary-fixed-dim: '#6bd8cb'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#005049'
  background: '#f8f9ff'
  on-background: '#0d1c2f'
  surface-variant: '#d5e3fd'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is engineered for high-end professional portfolios, balancing the authority of an executive presence with the refined aesthetics of a modern creative studio. It targets industry professionals and recruiters, evoking a sense of reliability, precision, and curated taste.

The visual direction is **Modern Minimalism**. It leverages heavy whitespace to allow the portfolio work to breathe, high-quality typography for immediate legibility, and a disciplined approach to decorative elements. The interface acts as a sophisticated frame for the content, using subtle motion and depth to guide the user without distracting from the showcased projects.

## Colors

The palette is anchored by **Deep Blue (#1A365D)**, used for primary headings and navigational anchors to establish trust. **Indigo (#4F46E5)** serves as the primary action color, providing a vibrant but professional focal point for CTAs. **Teal (#0D9488)** is utilized as a tertiary accent for success states and status badges, adding a layer of creative flair.

The neutral scale is rooted in **Slate (#334155)**, ensuring that body text and UI borders remain soft yet legible, avoiding the harshness of pure black. Backgrounds should primarily utilize white or very light slate tints to maintain the minimalist aesthetic.

## Typography

This design system uses **Inter** exclusively to ensure a systematic, utilitarian, and professional feel. The typographic hierarchy relies on weight and tight letter-spacing for headlines to create a "locked-in" editorial look.

- **Display & Headlines:** Use SemiBold or Bold weights with slight negative letter-spacing for impact.
- **Body Text:** Standardized at 16px for optimal readability across all devices.
- **Labels:** Caps or Medium weights are used for status badges and metadata to differentiate from prose.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a max-width container for desktop viewing. 

- **Desktop (1280px+):** 12-column grid, 24px gutters, and 48px side margins.
- **Tablet (768px - 1279px):** 8-column grid, 20px gutters, 32px side margins.
- **Mobile (<767px):** 4-column grid, 16px gutters, 16px side margins.

Vertical rhythm is strictly maintained using multiples of **8px**. Generous section padding (80px - 120px on desktop) is encouraged to reinforce the premium, minimalist feel.

## Elevation & Depth

Hierarchy is achieved through **Ambient Shadows** and tonal layering. Shadows are designed to be extremely soft and diffused, using the neutral Slate color as a tint to prevent a "dirty" look.

- **Level 1 (Cards/Inputs):** 0px 1px 3px rgba(51, 65, 85, 0.1).
- **Level 2 (Hover states/Modals):** 0px 10px 25px -5px rgba(51, 65, 85, 0.1), 0px 8px 10px -6px rgba(51, 65, 85, 0.1).
- **Interactive Depth:** When hovering over project cards, the element should lift slightly (translate -4px) and the shadow should expand, creating a tactile response.

## Shapes

The design system utilizes **Rounded (8px)** corners as the standard for all primary UI elements. This radius provides a modern, approachable feel while maintaining the structural integrity required for a professional brand. 

- **Standard (Base):** 8px for buttons, inputs, and small widgets.
- **Large (lg):** 16px for project cards and main containers.
- **Extra Large (xl):** 24px for large section highlights or dashboard panels.

## Components

### Buttons
- **Primary:** Solid Indigo (#4F46E5) with white text. 8px border radius. Subtle lift on hover.
- **Secondary:** Transparent background with a 1px Slate border or light Slate fill.
- **Tertiary:** Text-only with an underline transition on hover.

### Project Cards
Cards feature a "full-bleed" image at the top with a 16px padding container for metadata below. On hover, images should subtly scale (1.05x) within their clipped container.

### Status Badges
Small, pill-shaped indicators using low-opacity Teal or Slate backgrounds with high-contrast text. Used for "In Progress," "Completed," or category tags.

### Form Inputs
Dashboard inputs use a 1px Slate border (#CBD5E1) that transitions to Indigo (#4F46E5) on focus. Labels are positioned above the input in the `label-md` style.

### Navigation Bar
A sticky, glassmorphic top bar (Blur: 10px, Opacity: 90% White) with a slim 1px bottom border. Links use the `label-md` typography with an Indigo active state indicator.

### Dashboards
Use a "Surface-on-Surface" approach. The main background is a light grey-tinted slate, while individual modules (lists, stats) are white cards with Level 1 shadows.
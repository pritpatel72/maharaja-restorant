---
name: Regal Heritage
colors:
  surface: '#fff8f6'
  surface-dim: '#f8d1cb'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e5'
  surface-container-high: '#ffe2dd'
  surface-container-highest: '#ffdad4'
  on-surface: '#2b1613'
  on-surface-variant: '#584141'
  inverse-surface: '#422a26'
  inverse-on-surface: '#ffedea'
  outline: '#8c7071'
  outline-variant: '#e0bfbf'
  surface-tint: '#af2b3e'
  primary: '#570013'
  on-primary: '#ffffff'
  primary-container: '#800020'
  on-primary-container: '#ff828a'
  inverse-primary: '#ffb3b5'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#2a271d'
  on-tertiary: '#ffffff'
  tertiary-container: '#403d31'
  on-tertiary-container: '#ada898'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b5'
  on-primary-fixed: '#40000b'
  on-primary-fixed-variant: '#8e0f28'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e9e2d2'
  tertiary-fixed-dim: '#ccc6b6'
  on-tertiary-fixed: '#1e1c12'
  on-tertiary-fixed-variant: '#4a473b'
  background: '#fff8f6'
  on-background: '#2b1613'
  surface-variant: '#ffdad4'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-mobile: 24px
  container-padding-desktop: 80px
  gutter: 24px
  section-gap: 64px
---

## Brand & Style
The design system is built to evoke the opulence of Indian royalty while maintaining the clarity of a modern premium dining establishment. The brand personality is "Majestic Hospitality"—warm, authoritative, and deeply rooted in tradition. 

The aesthetic blends **Modern Minimalism** with **Traditional Decorative accents**. It utilizes heavy whitespace (or "cream-space") to allow the rich primary colors to feel intentional and luxurious rather than cluttered. The emotional response should be one of trust, comfort, and high-status belonging, catering to families and connoisseurs seeking a refined vegetarian experience.

## Colors
The palette is centered around the "Imperial Trio" of Royal Maroon, Gold, and Cream.

- **Primary (Royal Maroon):** Used for brand-heavy elements, primary buttons, and critical headers. It provides the "Regal" foundation.
- **Accent (Gold):** Used sparingly for borders, icons, and interactive highlights. It represents the "Maharaja" quality.
- **Background (Cream):** The primary canvas color. It is warmer and more inviting than pure white, reducing eye strain and feeling more "organic."
- **Text (Dark Brown):** Replaces pure black to maintain a soft, premium warmth that complements the maroon and gold.
- **Neutral (White):** Used only for specific card surfaces or high-contrast utility elements.

## Typography
The typography strategy employs a "High-Contrast Pairing." 

**Playfair Display** is used for all headings. Its high-contrast strokes and elegant serifs mirror calligraphy and royal proclamations. **Work Sans** is used for body copy and UI labels; its grounded and neutral character ensures menus and descriptions are legible at any size. 

For mobile, display sizes scale down aggressively to ensure the long names of traditional dishes do not break layouts. Use uppercase styling for labels and small buttons to add a sense of formality.

## Layout & Spacing
This design system uses a **Fixed Grid** approach for desktop (1200px max-width) to maintain a centered, balanced "editorial" look. 

The spacing rhythm is "Generous." Avoid tight clusters. Content sections should be separated by large vertical gaps (64px+) to allow the brand to "breathe." 
- **Desktop:** 12-column grid with 24px gutters.
- **Mobile:** Single column with 24px side margins to ensure touch targets are isolated and premium.
- **Padding:** Use internal card padding of at least 32px for menu items to maintain the high-end feel.

## Elevation & Depth
Depth is created through **Low-Contrast Outlines** and **Tonal Layers** rather than heavy shadows.

1.  **Surfaces:** Cards use a White (#FFFFFF) surface against the Cream (#FFF8E7) background. This creates a natural, subtle lift.
2.  **Borders:** Use 1px solid Gold (#D4AF37) or a very faint Maroon (#800020 at 10% opacity) for card boundaries.
3.  **Shadows:** If used, they must be "Ambient Shadows"—very large blur (30px+), very low opacity (5%), and tinted with the Primary Maroon color to avoid a "dirty" grey look.

## Shapes
The shape language is **Soft (0.25rem)**. 

While the brand is traditional, overly rounded "pill" shapes feel too casual/tech-oriented. Sharp corners feel too aggressive. A subtle 4px (Soft) radius provides a professional, "tailored" appearance for buttons and image containers. 

For decorative elements (like the "Maharaja" seal or special offers), use a circular shape to differentiate from functional UI cards.

## Components
- **Buttons:** Primary buttons are solid Royal Maroon with White text. Secondary buttons are Ghost-style with a Gold border and Dark Brown text. Use `label-md` typography.
- **Menu Cards:** White background, 1px Gold border. Image at the top with a subtle fade. Title in `headline-sm`.
- **Testimonial Cards:** Centered typography, italicized `body-lg`, with a small Gold ornament icon (like a leaf or crown) at the top.
- **Input Fields:** Cream background with a bottom-border only in Dark Brown. Focus state transitions the border to Gold.
- **Chips/Filters:** Use Maroon for "Selected" states and a light Cream-Maroon tint for "Unselected" states. 
- **Dividers:** Use a 1px Gold line, occasionally broken in the center by a small diamond or crown icon for a heritage touch.
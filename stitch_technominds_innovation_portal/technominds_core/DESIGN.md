---
name: TechnoMinds Core
colors:
  surface: '#0d1515'
  surface-dim: '#0d1515'
  surface-bright: '#333b3b'
  surface-container-lowest: '#080f10'
  surface-container-low: '#151d1e'
  surface-container: '#192122'
  surface-container-high: '#232b2c'
  surface-container-highest: '#2e3637'
  on-surface: '#dce4e4'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dce4e4'
  inverse-on-surface: '#2a3232'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#d1bcff'
  on-secondary: '#3c0090'
  secondary-container: '#7000ff'
  on-secondary-container: '#ddcdff'
  tertiary: '#d8fffa'
  on-tertiary: '#003734'
  tertiary-container: '#00f4e8'
  on-tertiary-container: '#006b65'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d1bcff'
  on-secondary-fixed: '#23005b'
  on-secondary-fixed-variant: '#5700c9'
  tertiary-fixed: '#00fdf0'
  tertiary-fixed-dim: '#00ded2'
  on-tertiary-fixed: '#00201e'
  on-tertiary-fixed-variant: '#00504b'
  background: '#0d1515'
  on-background: '#dce4e4'
  surface-variant: '#2e3637'
typography:
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-x: 64px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 80px
---

## Brand & Style
The design system embodies a "Hyper-Tech Innovation" aesthetic, positioning the university club as a high-end incubator for future technologies. The brand personality is visionary, precise, and high-energy.

The visual style is a sophisticated blend of **Glassmorphism** and **Cyber-Minimalism**. It utilizes deep obsidian backgrounds to allow neon accents to "bleed" light into the interface, creating a sense of infinite depth. Every interaction should feel like operating a high-fidelity terminal from 2026—fast, responsive, and aesthetically premium. The target audience is elite student developers and tech enthusiasts who value both performance and cutting-edge visual flair.

## Colors
The palette is engineered for maximum contrast on OLED displays. The **Background Deep Dark Black** serves as the void, while **Dark Navy** defines structural surfaces. 

**Neon Blue** is the primary driver for action and identity. **Secondary Purple** is reserved for high-level technical categories and depth gradients. **Electric Cyan** acts as a "hot" accent for active states and critical data points. Gradients should primarily flow from Secondary Purple to Primary Neon Blue at a 135-degree angle to simulate motion and energy.

## Typography
This design system utilizes **Space Grotesk** for headings to provide a technical, geometric edge that feels futuristic yet legible. For body text, **Plus Jakarta Sans** offers a softer, modern balance that ensures long-form content is readable against high-contrast backgrounds.

Use all-caps for labels and small metadata to reinforce the "instrument cluster" feel of the UI. Headings should utilize tighter letter-spacing to appear more aggressive and architectural.

## Layout & Spacing
The system uses a **Fluid Grid** model with a 12-column architecture. On desktop, generous horizontal margins (64px) ensure the content feels centered and premium, like a cockpit display. 

Vertical rhythm follows a base-8 scale, but uses larger "Stack" increments to create breathing room between high-intensity visual elements. Components should feel "un-crowded" to maintain a high-end startup aesthetic.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional drop shadows. Surfaces are defined by:
1. **Backdrop Blur:** 12px to 20px blur on container backgrounds.
2. **Surface Fill:** Semi-transparent Dark Navy (approx. 40-60% opacity).
3. **Inner Borders:** 1px "Light Leak" borders on the top and left edges using a low-opacity Cyan or White to simulate a 3D glass edge.
4. **Glow Emission:** High-priority elements emit a soft, colored outer glow (`box-shadow: 0 0 30px rgba(0, 242, 255, 0.2)`).

Elements lower in the hierarchy should have less blur and higher opacity, appearing "closer" to the background void.

## Shapes
The shape language is "Sophisticated Geometric." We use a **Rounded** (Level 2) approach to prevent the UI from feeling too cold or "military." 

Standard components use a 0.5rem (8px) radius. Larger cards and containers use 1.5rem (24px) to create a distinct, modern silhouette. Interactive elements like buttons may use pill-shapes (3rem) when they represent primary global actions to distinguish them from structural data cards.

## Components

### Interactive Cards
Cards are the primary container. On hover, they should transition from a subtle 1px border to a vibrant Neon Blue glowing border with a slight scale increase (1.02x). The background blur should intensify on hover.

### Buttons
- **Primary:** Solid Neon Blue to Purple gradient background, black text, with a persistent outer glow.
- **Ghost:** 1px Electric Cyan border, transparent background, text glows on hover.

### Inputs
Fields should be dark-filled with only a bottom-border visible in the idle state. Upon focus, the 1px border should wrap the entire element in Electric Cyan with a subtle pulse animation.

### Navigation
A "Floating Dock" style navigation bar, centered at the bottom or top of the screen, using maximum glassmorphism (25px blur) and ultra-thin borders.

### Additional Elements
- **Data Visualizers:** Use thin-stroke line charts in Electric Cyan with gradient area fills.
- **Micro-interactions:** Every click should trigger a subtle "ripple" of light that expands from the cursor point across the component surface.
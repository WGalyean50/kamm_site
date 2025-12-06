# Kayla Kamm Studio - Frontend Design Document

## Design Philosophy

This website must embody the intersection of **historical craft** and **contemporary sophistication**. Kayla Kamm Studio works with period pieces, storytelling, character psychology, and sustainable sourcing—the design should reflect these values without falling into predictable "vintage" or "theatrical" clichés.

---

## Core Aesthetic Direction: **"Archival Modernism"**

The concept merges the texture and weight of historical documents/artifacts with clean, confident modern typography and layout. Think: a beautifully curated museum exhibition catalog, or an art book from a prestigious publishing house.

### Why This Works
- **Historical focus** → conveyed through texture, material references, and restrained ornamentation
- **Storytelling/psychology** → conveyed through thoughtful hierarchy, pacing, and subtle motion
- **Sustainability** → conveyed through natural palettes, honest materials, no visual excess
- **Professionalism** → clean grid, confident whitespace, impeccable typography

---

## Color Palette

Avoiding the typical "theatre black and gold" or "vintage sepia" tropes.

### Primary Palette: **Aged Paper & Iron**
```css
:root {
  --color-parchment: #F7F3ED;      /* warm off-white, like aged linen */
  --color-ink: #1A1A1A;             /* deep black, not pure #000 */
  --color-iron: #4A4A48;            /* aged metal, secondary text */
  --color-rust: #8B4513;            /* warm accent, aged copper/rust */
  --color-verdigris: #4A7C6F;       /* oxidized copper green, secondary accent */
  --color-bone: #E8E4DC;            /* subtle section dividers */
}
```

### Application
- Background: `--color-parchment` with subtle paper texture overlay
- Primary text: `--color-ink`
- Secondary text/captions: `--color-iron`
- Accent/CTAs: `--color-rust` (sparingly)
- Hover states/highlights: `--color-verdigris`

---

## Typography

Rejecting generic web fonts entirely. The typography should feel **editorial** and **curated**.

### Primary Typeface: **Cormorant Garamond**
- Elegant, historically-rooted serif with excellent readability
- Use for headlines and feature text
- Weights: 400 (regular), 500 (medium), 600 (semibold)

### Secondary Typeface: **DM Sans**
- Clean, geometric sans-serif with subtle warmth
- Use for body text, navigation, captions
- Weights: 400, 500

### Accent Typeface: **EB Garamond** (italic)
- For pull quotes, artist statements, philosophical text
- Creates a handwritten, personal quality

```css
/* Typography Scale */
--font-display: 'Cormorant Garamond', Georgia, serif;
--font-body: 'DM Sans', system-ui, sans-serif;
--font-accent: 'EB Garamond', Georgia, serif;

--text-hero: clamp(3rem, 8vw, 6rem);
--text-h1: clamp(2.5rem, 5vw, 4rem);
--text-h2: clamp(1.75rem, 3vw, 2.5rem);
--text-h3: clamp(1.25rem, 2vw, 1.5rem);
--text-body: 1.125rem;
--text-small: 0.875rem;
```

---

## Layout & Grid

### Structure
- **Max-width**: 1400px for content, full-bleed for hero sections
- **Grid**: 12-column with generous gutters (clamp(1rem, 4vw, 3rem))
- **Vertical rhythm**: 8px base unit

### Section Pacing
The site should breathe. Each section gets substantial vertical padding to create a sense of gallery-like contemplation:
```css
--section-padding: clamp(4rem, 10vh, 8rem);
```

---

## Page Structure

### 1. Hero/Landing
- Full-viewport height
- Large, confident studio name in Cormorant Garamond
- Subtle tagline: "Costume & Set Design for Period Storytelling"
- Background: Either a carefully selected project image with overlay, or an abstract texture suggesting aged fabric/paper
- Minimal navigation: About | Projects | Contact (no hamburger menu on desktop)

### 2. About Section
- Two-column layout: photo of Kayla (or workspace) + philosophy text
- Philosophy text should include:
  - Approach to historical research
  - Character psychology methodology
  - Commitment to sustainable sourcing
- Pull quote in EB Garamond italic
- Subtle horizontal rule ornament (not a generic line—perhaps a small decorative element referencing sewing/craft)

### 3. Projects Section
- Masonry or asymmetric grid gallery
- Each project card:
  - Featured image
  - Project title
  - Production/show name
  - Year
  - Brief role description
- Hover: subtle scale + overlay with "View Project" prompt
- Categories/filters: Costume Design | Set Design | Period (optional)

### 4. Contact Section
- Simple, elegant form
- Fields: Name, Email, Subject (dropdown: General Inquiry, Project Collaboration, Press), Message
- Styled inputs that feel like filling in a vintage ledger
- Alternative contact: email address displayed beautifully

### 5. Footer
- Minimal: copyright, social links (styled as simple icons), back-to-top

---

## Visual Details & Texture

### Background Treatment
Instead of flat colors, layer subtle textures:
- Very faint paper grain overlay (5-10% opacity)
- Optional: subtle vignette around edges

### Ornamental Elements
Avoid generic decorative elements. Instead:
- Thin horizontal rules with small central diamond or asterisk
- Section numbers in a lighter weight (01, 02, 03)
- Small, tasteful flourishes from period typography

### Image Treatment
- All project images: slight desaturation (90% saturation) for cohesion
- Consistent aspect ratios within the gallery
- Subtle shadow or border suggesting "mounted" photographs

---

## Motion & Interaction

### Philosophy
Motion should feel **considered and elegant**, never flashy. Like the turning of a page or the unfurling of fabric.

### Page Load
- Staggered reveal of hero elements (name, tagline, nav) with gentle fade-up
- Duration: 600-800ms with ease-out
- Delay between elements: 100-150ms

### Scroll Animations
- Sections fade in as they enter viewport
- Project cards: slight parallax on images (subtle, 5-10px movement)
- Text blocks: fade-up with 20px translate

### Hover States
- Navigation: underline grows from center
- Project cards: image scale 1.02, overlay fades in
- Buttons: background color shift with 200ms transition
- Links: color transition to `--color-verdigris`

### Cursor (optional enhancement)
- Custom cursor on project hover: small crosshair or target icon

---

## Responsive Approach

### Breakpoints
```css
--bp-sm: 640px;
--bp-md: 768px;
--bp-lg: 1024px;
--bp-xl: 1280px;
```

### Mobile Adaptations
- Navigation: slide-in drawer from right
- Hero: stack elements vertically, reduce type scale
- Projects: single-column stack
- About: single-column, image above text
- Contact: full-width form

---

## Technical Implementation

### Framework
- Static HTML/CSS recommended for simplicity and performance
- Alternative: Astro or 11ty for component reuse
- CSS: vanilla with custom properties, no framework needed

### Performance
- Images: WebP format, lazy loading
- Fonts: subset for used characters, font-display: swap
- Minimal JavaScript: intersection observer for scroll animations

### Accessibility
- Semantic HTML throughout
- Proper heading hierarchy
- Form labels and ARIA attributes
- Color contrast minimum 4.5:1
- Keyboard navigation support
- Reduced motion media query respected

---

## Summary: Design Principles

1. **Restraint over excess** — Every element earns its place
2. **Texture over flatness** — Subtle material references create depth
3. **Typography-first** — The typefaces carry the sophistication
4. **Gallery pacing** — Generous whitespace, sections breathe
5. **Earned ornamentation** — Decorative elements are period-appropriate, not generic
6. **Sustainable aesthetic** — Natural palette, honest materials, no visual waste

This design positions Kayla Kamm Studio as a serious, thoughtful creative practice—one that honors historical craft while presenting itself with contemporary confidence.

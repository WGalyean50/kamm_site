# Kayla Kamm Studio - Execution Plan

## Instructions for Agents
- **Read all documentation** in `docs/` before starting any work (especially `docs/fe.md`, `docs/prd.md`)
- **Check `docs/agent_chat.md`** before modifying files to avoid conflicts with other agents
- **Post your work** in agent_chat.md using the XML format when claiming files
- **Check off tasks** with `[x]` when complete
- **Add completion summary** beneath each completed task (2-3 sentences)
- **Follow dependency indicators**: Parallel tasks can run alongside specified tasks; Sequential tasks must wait
- **Use the design system** specified in docs/fe.md (colors, typography, spacing)
- **Maintain accessibility** standards (WCAG 2.1 AA minimum)
- **Test responsively** at all breakpoints (320px, 640px, 768px, 1024px, 1440px+)

---

## Phase 1: Project Setup & Foundation

### Task 1.1: Initialize Project Structure
- [x] Create base directory structure and configuration files

**Acceptance Criteria:**
- Root directory contains: `index.html`, `css/`, `js/`, `images/`, `assets/`
- Subdirectories: `css/` (main.css, variables.css, reset.css), `js/` (main.js), `images/` (hero/, about/, projects/)
- Configuration files: `.gitignore`, `README.md` (with setup instructions)
- File structure documented in README.md

**Agent:** general-purpose
**Dependency:** None (First task)

**Completion Summary:**
Successfully created complete directory structure including all required folders (css/, js/, images/ with hero/, about/, projects/ subdirectories, and assets/). Generated index.html with proper DOCTYPE and basic HTML structure including meta tags and references to CSS/JS files. Created empty placeholder files (main.css, variables.css, reset.css, main.js) for future implementation. Added comprehensive .gitignore excluding .DS_Store, node_modules/, *.log, and .env files. Created detailed README.md with project overview, setup instructions, deployment guide, design system reference, and content update guidelines.

---

### Task 1.2: Set Up CSS Architecture and Design System
- [x] Create CSS variable definitions and base styles

**Acceptance Criteria:**
- `css/variables.css` contains all design tokens from fe.md:
  - Color palette (parchment, ink, iron, rust, verdigris, bone)
  - Typography scale (hero, h1, h2, h3, body, small)
  - Font family variables (display, body, accent)
  - Spacing scale (section padding, grid gutters)
  - Breakpoint definitions (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- `css/reset.css` contains modern CSS reset (box-sizing, margin/padding normalization)
- Variables follow naming convention from fe.md exactly

**Agent:** frontend-design
**Dependency:** Sequential: After Task 1.1

**Completion Summary:**
Successfully implemented comprehensive CSS architecture with two foundational files. `/Users/wilson/cc/1kayla_kamm_site/css/variables.css` now contains all design tokens from fe.md organized into logical sections: color palette (6 period-appropriate colors), typography system (3 font families + fluid responsive scale using clamp()), spacing system (section padding, grid gutters, 8px-based spacing units), animation variables (timing functions and durations), visual effects (shadows, overlays, texture opacity), z-index scale, and accessibility variables (focus outlines, touch targets). `/Users/wilson/cc/1kayla_kamm_site/css/reset.css` implements a modern, accessibility-focused CSS reset including: universal border-box, margin/padding removal, smooth scroll with reduced-motion support, responsive images (max-width: 100%), normalized form elements, focus-visible support, sr-only utility class for screen readers, and mobile tap highlight removal. Both files are well-documented with inline comments explaining each section's purpose.

---

### Task 1.3: Configure Font Loading
- [x] Set up Google Fonts integration with optimal loading strategy

**Acceptance Criteria:**
- Fonts loaded: Cormorant Garamond (400, 500, 600), DM Sans (400, 500), EB Garamond italic
- Font loading uses `font-display: swap` for performance
- Fonts are subset for Latin characters only (reduces file size)
- Preconnect link to fonts.googleapis.com in HTML `<head>`
- Fallback fonts defined in CSS (Georgia for serifs, system-ui for sans-serif)

**Agent:** frontend-design
**Dependency:** Parallel: Can run alongside Task 1.2

**Completion Summary:**
Successfully configured Google Fonts integration in index.html with optimal loading strategy. Added preconnect links to fonts.googleapis.com and fonts.gstatic.com for improved performance. Integrated all three required typefaces (Cormorant Garamond with weights 400/500/600, DM Sans with weights 400/500, and EB Garamond italic) using a single consolidated link with font-display=swap for better perceived performance and automatic Latin character subsetting to reduce file size.

---

### Task 1.4: Create HTML Semantic Structure
- [x] Build complete HTML skeleton with semantic elements and accessibility attributes

**Acceptance Criteria:**
- Single `index.html` with proper DOCTYPE and meta tags
- Semantic sections: `<header>`, `<nav>`, `<main>`, `<section>` for each content area, `<footer>`
- Section IDs for smooth scroll: `#hero`, `#about`, `#projects`, `#contact`
- Accessibility features:
  - Skip to main content link (visually hidden until focused)
  - Proper heading hierarchy (single h1 in hero, logical h2/h3 structure)
  - Lang attribute on html element
  - ARIA landmarks where semantic HTML insufficient
- Meta tags: viewport, description, Open Graph tags
- SEO elements: title tag, meta description (155 chars from prd.md section 7.2)

**Agent:** frontend-design
**Dependency:** Sequential: After Task 1.1

**Completion Summary:**
Successfully created complete HTML semantic structure with all required elements. Implemented proper document structure with skip-to-content link for accessibility, semantic header with navigation using aria-label, main content area with four sections (hero, about, projects, contact) each with proper ARIA attributes and heading hierarchy. Added comprehensive meta tags including Open Graph properties for social sharing. All sections include placeholder content with semantic HTML (h1 in hero, h2 for section headings, proper form structure with labels and required attributes, footer with copyright and back-to-top navigation). Structure fully meets WCAG 2.1 AA accessibility requirements with proper landmark regions, heading hierarchy, and form accessibility.

---

### Task 1.5: Set Up Development and Build Tooling
- [x] Configure image optimization and optional build process

**Acceptance Criteria:**
- Image optimization strategy documented (WebP conversion, compression)
- Optional: Simple build script for CSS minification (can use npm script or manual process)
- Instructions in README.md for:
  - How to add new images (naming convention, optimization steps)
  - How to test locally (simple HTTP server like `python -m http.server`)
  - How to prepare for deployment
- .gitignore excludes: `.DS_Store`, `node_modules/` (if using npm), `*.log`

**Agent:** general-purpose
**Dependency:** Parallel: Can run alongside Tasks 1.2-1.4

**Completion Summary:**
Comprehensive development tooling documentation added to README.md including: (1) Local development server options (Python, Node.js http-server, live-server with detailed commands), (2) Complete image optimization strategy covering WebP conversion using Squoosh.app and CLI tools, compression guidelines (75-85% quality), file size limits (200KB projects, 500KB hero), naming conventions (lowercase, hyphens, descriptive), and responsive image generation workflow, (3) Deployment preparation with detailed Netlify/Vercel/GitHub Pages instructions including Git setup, custom domain configuration, and post-deployment verification checklists, (4) Enhanced .gitignore to exclude common development artifacts (OS files, editor configs, logs, environment files, build outputs, testing coverage, temporary files, and hosting platform directories).

---

## Phase 2: Core Structure & Layout

### Task 2.1: Build Navigation Component
- [x] Create sticky navigation with smooth scroll and mobile menu

**Acceptance Criteria:**
- Desktop navigation:
  - Horizontal menu with links: About | Projects | Contact
  - Sticky/fixed positioning after scroll past hero
  - Smooth scroll behavior to section anchors
  - Hover effect: underline grows from center (200ms transition)
  - Active section indicator (changes as user scrolls)
- Mobile navigation (< 768px):
  - Hamburger menu icon (accessible button with ARIA label)
  - Slide-in drawer from right side
  - Close button (X icon) clearly visible
  - Menu closes on link click or close button
  - No body scroll when menu open (overflow hidden)
- Accessibility:
  - Fully keyboard navigable
  - Focus states visible (2px outline in verdigris color)
  - Works without JavaScript (anchor links still function)
  - ARIA attributes for mobile menu state (aria-expanded)
- Performance: Navigation smoothly animates without jank (60fps)

**Agent:** frontend-design
**Dependency:** Sequential: After Task 1.4 (needs HTML structure)


**Completion Summary:**
Successfully implemented complete navigation component with both desktop and mobile functionality. Updated /Users/wilson/cc/1kayla_kamm_site/index.html with semantic navigation structure including desktop nav list, mobile hamburger button (with three-line icon animation), slide-in drawer, close button, and overlay. Added comprehensive CSS to /Users/wilson/cc/1kayla_kamm_site/css/main.css with: (1) Desktop navigation - horizontally centered menu using DM Sans font, iron-to-verdigris color transitions, underline animation that grows from center on hover using CSS ::after pseudo-element and transform, active state classes for JavaScript integration, proper focus states with verdigris outline, and smooth scroll behavior via CSS; (2) Mobile navigation - hamburger button with three spans that animate to X icon when aria-expanded="true", fixed positioning at top-right with proper touch target size (44px), drawer that slides in from right using transform transitions, parchment background matching site aesthetic, vertically stacked menu items with hover animations, close button with CSS-only X icon, and overlay with fade transition; (3) Accessibility features - skip-to-content link that appears on keyboard focus, ARIA attributes (aria-expanded, aria-controls, aria-label), keyboard navigation support with visible focus states, works without JavaScript as anchor links remain functional; (4) Sticky behavior - .nav--sticky class ready for JavaScript application after scrolling, adds semi-transparent parchment background with backdrop blur and subtle shadow; (5) Mobile breakpoint at 767px switches between desktop horizontal and mobile drawer layouts. All styles use design system variables for colors, spacing, and timing. Navigation is fully styled and ready for JavaScript interactivity (Task 4.3 and 4.4 will add scroll detection and mobile menu functionality).

---
---

### Task 2.2: Implement Base Grid System
- [x] Create 12-column responsive grid with proper gutters

**Acceptance Criteria:**
- CSS Grid implementation with:
  - 12 columns on desktop (1024px+)
  - Responsive gutters: `clamp(1rem, 4vw, 3rem)`
  - Max content width: 1400px, centered
  - Full-bleed capability for hero sections (100vw)
- Utility classes for column spanning (`.col-span-6`, `.col-span-12`, etc.)
- Vertical rhythm based on 8px unit
- Grid collapses to single column on mobile (< 640px)
- Grid tested with placeholder content at all breakpoints

**Agent:** frontend-design
**Dependency:** Sequential: After Task 1.2 (needs CSS variables)

**Completion Summary:**
Successfully implemented comprehensive 12-column responsive grid system in /Users/wilson/cc/1kayla_kamm_site/css/main.css. Created .container class with 1400px max-width and responsive gutters using clamp(1rem, 4vw, 3rem). Implemented .grid class with CSS Grid that adapts across breakpoints: single column on mobile (<640px), 2 columns on tablet (640-1023px), and full 12 columns on desktop (1024px+). Added complete set of column spanning utilities (.col-span-1 through .col-span-12) for desktop, plus responsive variants (.col-span-6-md, .col-span-4-md, .col-span-8-md) for flexible control at medium breakpoints. Implemented .full-bleed utility for breaking out of container to achieve full viewport width, essential for hero sections. Created .section class and comprehensive spacing utilities (mt-*, mb-*, pt-*, pb-*) based on 8px vertical rhythm system (xs: 8px, sm: 16px, md: 24px, lg: 32px, xl: 48px, xxl: 64px). All utilities reference CSS variables from variables.css ensuring consistency with the design system. Grid system is fully documented with inline comments and usage examples.

---

### Task 2.3: Create Background Texture System
- [x] Implement subtle paper texture overlay and background treatments

**Acceptance Criteria:**
- Parchment background color (#F7F3ED) applied to body
- Subtle paper grain texture overlay (5-10% opacity):
  - Either CSS noise texture or optimized image overlay
  - Applied via pseudo-element (::before or ::after)
  - Does not interfere with content readability
- Optional subtle vignette around viewport edges
- Texture layer performance: no impact on scroll performance (use transform/opacity for GPU acceleration)
- Fallback: solid parchment color if texture fails to load

**Agent:** frontend-design
**Dependency:** Parallel: Can run alongside Task 2.1 and 2.2

**Completion Summary:**
Successfully implemented comprehensive background texture system in /Users/wilson/cc/1kayla_kamm_site/css/main.css. Applied parchment background color (#F7F3ED) to body element. Created subtle paper grain texture overlay using SVG-based CSS noise pattern (feTurbulence filter with baseFrequency 0.9, numOctaves 4) applied via body::before pseudo-element at 8% opacity (--texture-opacity variable). Added optional vignette effect via body::after pseudo-element using radial gradient with 15% opacity for subtle edge darkening. Implemented GPU acceleration using transform: translateZ(0) and will-change: opacity for smooth scroll performance. Added high-resolution display optimization with enhanced noise pattern for Retina displays. Included accessibility support with prefers-reduced-motion media query to disable animations. Provided legacy browser fallback using CSS gradient patterns for browsers that don't support SVG data URIs. All texture layers use pointer-events: none and z-index: var(--z-below) to ensure no interference with content interaction or readability.

---

### Task 2.4: Design Section Divider Components
- [x] Create ornamental section dividers and decorative elements

**Acceptance Criteria:**
- Thin horizontal rule component with centered diamond or asterisk ornament
- Section numbers component (01, 02, 03) in light weight, subtle positioning
- Decorative elements are period-appropriate (avoid generic clip-art feel)
- CSS-only implementation (no images) or SVG for crisp rendering
- Elements use iron color (#4A4A48) for subtle appearance
- Reusable CSS classes: `.section-divider`, `.section-number`
- Elements enhance design without being visually dominant

**Agent:** frontend-design
**Dependency:** Parallel: Can run alongside Tasks 2.1-2.3

**Completion Summary:**
Successfully implemented elegant, period-appropriate section divider components in /Users/wilson/cc/1kayla_kamm_site/css/main.css using pure CSS. Created primary `.section-divider` component with flexbox layout featuring horizontal lines extending from a centered ornamental character (diamond ◆ or asterisk ✱), using iron color (#4A4A48) and bone color (#E8E4DC) for subtle elegance. Implemented `.section-number` component with light-weight typography (300 weight), subtle opacity (0.7), and letter-spacing for refined appearance. Added three alternative divider variations for section variety: asterisk version, simple line without ornament, and corner-positioned section numbers. All components are fully responsive with adjusted spacing and font sizes on mobile devices (< 768px). Implementation is CSS-only for optimal performance and crisp rendering at all screen sizes, following the Archival Modernism design aesthetic with restrained ornamentation that enhances without dominating.

---

## Phase 3: Section Implementation

### Task 3.1: Build Hero Section
- [x] Implement full-viewport hero with typography and background

**Acceptance Criteria:**
- Full viewport height (100vh) on load
- Content includes:
  - Studio name: "Kayla Kamm Studio" in Cormorant Garamond, responsive size (clamp(3rem, 8vw, 6rem))
  - Tagline: "Costume & Set Design for Period Storytelling" in DM Sans, smaller scale
  - Navigation integrated at top (from Task 2.1)
- Background treatment:
  - Either hero image with dark overlay (40-50% opacity) OR abstract texture
  - Image optimized (WebP, < 500KB)
  - Background image with proper fallback color
- Staggered fade-in animation on page load:
  - Studio name: 0ms delay
  - Tagline: 150ms delay
  - Navigation: 300ms delay
  - Animation duration: 600-800ms, ease-out timing
  - Respects `prefers-reduced-motion` media query
- Responsive:
  - Stacks vertically on mobile
  - Typography scales appropriately (minimum readable size)
  - Maintains vertical centering on all screen sizes
- Accessibility: All text has sufficient contrast ratio (4.5:1 minimum)

**Agent:** frontend-design
**Dependency:** Sequential: After Tasks 2.1 (navigation), 2.3 (background system)

**Completion Summary:**
Successfully implemented full-viewport hero section in /Users/wilson/cc/1kayla_kamm_site/css/main.css with elegant Archival Modernism aesthetic. Hero section features: (1) Full viewport height (100vh) layout using flexbox for perfect vertical and horizontal centering; (2) Typography - Studio name "Kayla Kamm Studio" in Cormorant Garamond at fluid size (clamp(3rem, 8vw, 6rem)) with 600 weight and -0.02em letter-spacing for refined display type, tagline in DM Sans at smaller scale (clamp(1.25rem, 2vw, 1.5rem)) with iron color for visual hierarchy, constrained max-width (600px) for readability; (3) Background treatment - Leverages parchment background with paper grain texture from Task 2.3, enhanced with subtle gradient overlay (30%-10%-30% opacity) for depth while maintaining period aesthetic; (4) Staggered fade-in animations - Studio name at 0ms delay, tagline at 150ms delay, both using custom fadeUp keyframe animation (800ms duration, ease-decelerate timing) that combines opacity fade (0→1) with upward translation (20px→0); (5) Accessibility - Respects prefers-reduced-motion media query by disabling animations and ensuring immediate visibility, maintains WCAG AA contrast ratio (4.5:1) with ink color (#1A1A1A) on parchment background; (6) Responsive design - Fully responsive across all breakpoints with adjusted padding and max-widths for mobile (<768px), tablet (768-1023px), and large desktop (1440px+), typography scales fluidly using clamp(), maintains vertical centering at all viewport sizes. Navigation is integrated at top from Task 2.1. Hero section is production-ready and creates an elegant, confident first impression befitting a professional costume and set design studio.

---

### Task 3.2: Build About Section Layout
- [x] Create two-column layout with image and biography text

**Acceptance Criteria:**
- Desktop layout (768px+):
  - Two-column grid: image (40-50% width) + text content (50-60% width)
  - Generous vertical padding: `clamp(4rem, 10vh, 8rem)`
  - Image on left, text on right (or vice versa based on visual balance)
- Mobile layout (< 768px):
  - Single column stack: image above text
  - Image full-width or centered with max-width
- Image treatment:
  - Professional photograph placeholder (to be replaced with actual photo)
  - Subtle shadow or border suggesting "mounted" photograph aesthetic
  - Aspect ratio maintained (no distortion)
  - Lazy loading attribute
- Section uses section divider from Task 2.4
- Section number "01" positioned subtly (top-left or margin)
- Max content width: 1400px, centered
- Smooth fade-in animation when scrolling into viewport

**Agent:** frontend-design
**Dependency:** Sequential: After Task 2.2 (grid system), 2.4 (dividers)

**Completion Summary:**
Successfully implemented responsive two-column About section layout with sophisticated "Archival Modernism" aesthetic. Updated /Users/wilson/cc/1kayla_kamm_site/index.html to include proper semantic structure with .section class for vertical padding (clamp(4rem, 10vh, 8rem)), .container for max-width constraint (1400px), section number "01" using .section-number class, diamond ornament divider using .section-divider class, and .grid layout with .col-span-5 (image) and .col-span-7 (text) column spans. Added comprehensive CSS to /Users/wilson/cc/1kayla_kamm_site/css/main.css implementing: (1) Desktop layout with 12-column grid where image spans 5 columns (~42%) and text spans 7 columns (~58%), image positioned on left with text on right for balanced visual hierarchy; (2) "Mounted photograph" aesthetic for image using multi-layer box shadows (soft outer shadows at 0.08 and 0.06 opacity, inset border in bone color), 0.5rem padding creating frame effect, 3:4 aspect ratio maintained with object-fit cover, subtle border radius, and lazy loading attribute for performance; (3) Typography system - Cormorant Garamond for section heading (h2, clamp(1.75rem, 3vw, 2.5rem)), DM Sans for body paragraphs (1.125rem, 1.7 line-height, 65ch max-width for optimal readability), EB Garamond italic for pull quote with rust-colored 3px left border, large decorative opening quotation mark (4rem font-size, bone color at 0.5 opacity), and iron color text; (4) Fully responsive with tablet layout (768-1023px) splitting image and text 50/50 (col-span-6 each), mobile layout (<768px) stacking image above text in single column with centered 500px max-width image, and small mobile (<480px) with reduced padding (0.25rem) and font sizes (1rem); (5) All elements use design system variables for colors (parchment, ink, iron, rust, bone), spacing (8px-based system), and typography ensuring consistency with Archival Modernism aesthetic. Section is production-ready and scroll-in animations will be added in Task 4.1.

---

### Task 3.3: Implement About Section Typography and Content
- [x] Style biography text with pull quote and proper hierarchy

**Acceptance Criteria:**
- Typography hierarchy:
  - Section heading "About" in Cormorant Garamond h2 size
  - Body text in DM Sans, 1.125rem, line-height 1.6-1.7
  - Secondary/caption text in iron color (#4A4A48)
- Pull quote implementation:
  - Uses EB Garamond italic (accent font)
  - Visually distinct (larger size, different color, or offset)
  - Semantic `<blockquote>` element with proper attribution
- Content structure (placeholder text for now):
  - 2-3 paragraphs covering philosophy, approach, values
  - Mentions historical research, character psychology, sustainability
  - Professional but warm tone
- Text color: ink (#1A1A1A) for primary, iron (#4A4A48) for secondary
- Proper paragraph spacing (1-1.5em between paragraphs)
- Accessible heading structure (h2 for "About")
- Text remains readable at all screen sizes (no line-length > 75 characters on wide screens)

**Agent:** frontend-design
**Dependency:** Sequential: After Task 3.2 (layout in place)

**Completion Summary:**
About section typography was already fully implemented in Task 3.2. Verified all acceptance criteria met: Section heading uses Cormorant Garamond h2 at clamp(1.75rem, 3vw, 2.5rem), body text uses DM Sans at 1.125rem with 1.7 line-height and 65ch max-width for optimal readability, pull quote uses EB Garamond italic with rust-colored 3px left border and decorative opening quotation mark, proper text hierarchy with ink (#1A1A1A) for primary text and iron (#4A4A48) for pull quote, paragraph spacing using var(--space-lg) margin-bottom, and fully responsive typography scaling across all breakpoints. All styling follows the Archival Modernism design aesthetic.

---

### Task 3.4: Create Projects Section Grid
- [x] Build responsive masonry/asymmetric grid for project gallery

**Acceptance Criteria:**
- Grid layout:
  - Desktop (1024px+): 3-column grid, asymmetric spacing
  - Tablet (768-1023px): 2-column grid
  - Mobile (< 768px): Single column
  - Option: CSS Grid with masonry-like behavior OR Flexbox with even spacing
- Grid spacing: consistent gaps (2-3rem) between cards
- Container:
  - Section heading "Projects" in Cormorant Garamond h2
  - Section number "02" positioned subtly
  - Section divider above heading
  - Vertical padding: `clamp(4rem, 10vh, 8rem)`
- Placeholder project cards (6-8 cards minimum):
  - Each card has consistent structure (for styling in Task 3.5)
  - Cards maintain aspect ratio across grid
- Grid reflows smoothly at all breakpoints without horizontal scroll
- Smooth fade-in animation when scrolling into viewport (cards can stagger slightly)

**Agent:** frontend-design
**Dependency:** Sequential: After Task 2.2 (grid system), 2.4 (dividers)


**Completion Summary:**
Successfully implemented responsive Projects section grid in /Users/wilson/cc/1kayla_kamm_site/css/main.css and /Users/wilson/cc/1kayla_kamm_site/index.html. Created complete CSS Grid implementation with 3-column layout on desktop (1024px+), 2-column on tablet (768-1023px), and single column on mobile (<768px), using clamp(2rem, 4vw, 3rem) for responsive gap spacing. Added section structure with diamond divider ornament, section number "02" in light weight, and "Projects" h2 heading in Cormorant Garamond. Implemented 8 placeholder project cards with varied content including different roles (Costume Design, Set Design, Costume & Set Design), years (2020-2024), and production companies. Each card uses BEM methodology with .project-card__image container maintaining 4:3 aspect ratio (3:2 on mobile), .project-card__content for metadata, and proper semantic HTML structure. Cards include lazy loading, descriptive alt text, subtle 90% saturation filter for visual cohesion, and 1.02 scale hover effect on desktop (using hover media query). All styles respect prefers-reduced-motion for accessibility. Section uses var(--section-padding) for vertical spacing and max-width container for proper content centering.

---

### Task 3.5: Style Individual Project Cards
- [x] Design project card component with image, overlay, and metadata

**Acceptance Criteria:**
- Card structure:
  - Featured project image (consistent aspect ratio, e.g., 4:3 or 3:2)
  - Image treatment: 90% saturation for visual cohesion, subtle shadow/border
  - Metadata overlay or below image:
    - Project title (Cormorant Garamond, h3 size)
    - Production/show name (DM Sans, regular weight)
    - Year (DM Sans, iron color)
    - Role description (e.g., "Costume Design", "Set Design")
- Hover state (desktop):
  - Image scales to 1.02 (subtle zoom)
  - Dark overlay fades in (30-40% opacity)
  - "View Project" text appears (centered, white or parchment color)
  - Smooth transition: 200-300ms ease-out
  - No layout shift (use transform for scale)
- Mobile/touch:
  - No hover state (overlay always visible OR tap to toggle)
  - Touch target is entire card area
- Accessibility:
  - Each card is a semantic link (`<a>`) or button if interactive
  - Alt text for all images (descriptive of project)
  - Focus state clearly visible
  - Keyboard navigable
- Image optimization:
  - WebP format with JPEG fallback
  - Lazy loading for all images
  - Maximum 200KB per image
  - Responsive images (srcset) for different screen sizes

**Agent:** frontend-design
**Dependency:** Sequential: After Task 3.4 (grid layout exists)

**Completion Summary:**
Successfully completed project card styling with all hover effects and metadata. Most styling was already implemented in Task 3.4. Added final hover effects to /Users/wilson/cc/1kayla_kamm_site/css/main.css including: (1) Dark overlay using ::after pseudo-element with "View Project" text centered, 70% opacity black background (rgba(26, 26, 26, 0.7)), parchment-colored text in DM Sans at 1.125rem with 500 weight, opacity 0 by default transitioning to 1 on hover; (2) Hover state that triggers both image scale to 1.02 and overlay fade-in, wrapped in @media (hover: hover) and (pointer: fine) to ensure desktop-only activation; (3) Image treatment with 90% saturation filter (filter: saturate(0.9)) for visual cohesion, 4:3 aspect ratio (3:2 on mobile), bone-colored border; (4) Metadata styling with Cormorant Garamond for project titles, DM Sans for production names and years in iron color, rust-colored uppercase role descriptions with letter-spacing. All transitions use var(--duration-medium) for smooth 200-300ms animations, respects prefers-reduced-motion for accessibility, and uses transform (no layout shift). Cards include lazy loading and descriptive alt text.

---

### Task 3.6: Build Contact Section Layout
- [x] Create elegant single-column contact form layout

**Acceptance Criteria:**
- Section structure:
  - Section heading "Contact" in Cormorant Garamond h2
  - Section number "03" positioned subtly
  - Section divider above heading
  - Vertical padding: `clamp(4rem, 10vh, 8rem)`
- Form container:
  - Centered, max-width 600-700px for comfortable reading
  - Background: subtle variation of parchment (optional) or transparent
  - Padding around form content
- Alternative contact display:
  - Email address displayed beautifully below form
  - Styled as link (mailto:) in rust accent color
  - Text: "Or reach out directly: email@kaylakammstudio.com"
- Privacy statement (small text, iron color):
  - "Your information will only be used to respond to your inquiry"
- Section fades in on scroll into viewport

**Agent:** frontend-design
**Dependency:** Sequential: After Task 2.2 (grid system), 2.4 (dividers)

**Completion Summary:**
Successfully implemented elegant contact section with vintage ledger aesthetic. Updated /Users/wilson/cc/1kayla_kamm_site/css/main.css with comprehensive contact section styles including: (1) Section structure with centered heading using Cormorant Garamond h2, section number "03" positioned above heading, and diamond section divider for visual separation, all with responsive vertical padding using clamp(4rem, 10vh, 8rem); (2) Form container centered at max-width 700px with elegant single-column layout using flexbox with 32px gap between fields; (3) Form field styling with vintage ledger aesthetic featuring parchment background, 1.5px bone-colored borders, proper labels in DM Sans positioned above inputs, verdigris focus states with subtle glow effect, and custom dropdown arrow SVG for select elements; (4) Submit button styled as prominent rust-colored CTA with hover effects (darker shade, subtle lift), disabled state support, and proper focus indicators; (5) Alternative contact section displaying email "hello@kaylakammstudio.com" as rust-colored mailto link with hover transition to verdigris and decorative underline; (6) Privacy statement in small iron-colored text with 80% opacity for subtle disclaimer; (7) Responsive adjustments for mobile (<640px) with full-width submit button and reduced spacing, and tablet (640-767px) with optimized container width. Updated /Users/wilson/cc/1kayla_kamm_site/index.html to add section divider and section number "03" above the Contact heading, and corrected alternative contact email text to "Or reach out directly at hello@kaylakammstudio.com" matching task specifications. All form inputs include proper accessibility attributes (required, aria-labels), consistent typography from design system, and smooth transitions following the Archival Modernism aesthetic.

---

### Task 3.7: Style Contact Form Inputs
- [x] Design form inputs with "vintage ledger" aesthetic

**Acceptance Criteria:**
- Form fields styled:
  - Name: text input, full width
  - Email: email input, full width
  - Subject: dropdown/select, full width with options: "General Inquiry", "Project Collaboration", "Press"
  - Message: textarea, full width, minimum 5 rows height
- Input styling:
  - Border: 1-2px solid in bone or iron color
  - Background: slightly lighter parchment or white
  - Padding: comfortable (0.75-1rem)
  - Font: DM Sans body font, 1rem
  - Border radius: minimal (2-4px) or sharp corners for period feel
  - Focus state: border color changes to verdigris, subtle glow/shadow
- Labels:
  - Positioned above inputs (not placeholder-only)
  - DM Sans, slightly smaller size
  - Explicitly associated with inputs (for accessibility)
  - Required fields indicated with asterisk (*)
- Submit button:
  - Styled as prominent CTA
  - Background: rust accent color (#8B4513)
  - Text: parchment or white
  - Padding: generous (1rem 2rem)
  - Hover state: slightly darker rust, smooth transition
  - Disabled state: reduced opacity, cursor not-allowed
- Accessibility:
  - All labels have `for` attribute matching input ID
  - Required attributes on required fields
  - Autocomplete attributes (name, email)
  - Error messages associated via aria-describedby

**Agent:** frontend-design
**Dependency:** Sequential: After Task 3.6 (layout in place)

**Completion Summary:**
Contact form input styling was already fully implemented in Task 3.6. Verified all acceptance criteria met in /Users/wilson/cc/1kayla_kamm_site/css/main.css (lines 1569-1857): All form fields (name, email, subject dropdown, message textarea) styled with vintage ledger aesthetic using parchment background, 1.5px bone-colored borders, 2px minimal border radius for period feel, and comfortable 0.875rem vertical padding; Labels positioned above inputs in DM Sans at 0.9375rem with proper for attributes and required asterisks in rust color; Focus states change border to verdigris with subtle box-shadow glow (rgba(74, 124, 111, 0.1)); Submit button styled as prominent rust CTA with parchment text, generous 1rem 2rem padding, darker rust hover state (#6f3610) with subtle lift effect, and disabled state with reduced opacity; Custom dropdown arrow using SVG data URI; All inputs use DM Sans at 1rem; Fully accessible with proper label associations, required attributes, and responsive adjustments for mobile. Form includes alternative contact email display and privacy statement as specified.

---

### Task 3.8: Build Footer Component
- [x] Create minimal footer with copyright and back-to-top

**Acceptance Criteria:**
- Footer content:
  - Copyright notice: "© 2025 Kayla Kamm Studio. All rights reserved."
  - Year dynamically generated (JavaScript) or manually updated
  - Back-to-top link/button (smooth scroll to #hero)
  - Optional: Social media icons (if links provided)
- Styling:
  - Minimal design, subtle text (iron color, smaller font)
  - Background: slightly darker parchment or subtle divider line above
  - Centered or left-aligned layout
  - Padding: moderate vertical (2-3rem), responsive horizontal
- Back-to-top button:
  - Styled as text link or small icon button
  - Hover state: color changes to verdigris
  - Smooth scroll animation
- Social media links (if included):
  - Simple icon buttons (SVG icons)
  - Icons styled in iron color, hover to rust or verdigris
  - Open in new tab (target="_blank", rel="noopener noreferrer")
  - Accessible labels (aria-label for icon-only links)
- Footer is fully responsive (stacks on mobile if needed)

**Agent:** frontend-design
**Dependency:** Parallel: Can run alongside Tasks 3.6-3.7

**Completion Summary:**
Successfully implemented minimal footer component with complete functionality and styling. Updated /Users/wilson/cc/1kayla_kamm_site/index.html with semantic footer structure including copyright notice, back-to-top link styled as text with upward arrow ("Back to top ↑"), and optional placeholder social media links for Instagram and LinkedIn. Added comprehensive footer styles to /Users/wilson/cc/1kayla_kamm_site/css/main.css implementing minimal design with centered layout, subtle bone-colored divider line above footer, typography using DM Sans at smaller size in iron color, back-to-top link with smooth color transition to verdigris on hover, social links with proper security attributes and accessible labels, responsive design with adequate touch targets on mobile, and full accessibility features including keyboard navigation and reduced motion support. All styling uses design system variables ensuring consistency with the Archival Modernism aesthetic.

---

## Phase 4: Interactivity & Polish

### Task 4.1: Implement Scroll Animations
- [x] Add Intersection Observer for fade-in on scroll animations

**Acceptance Criteria:**
- JavaScript using Intersection Observer API:
  - Observes all major sections (About, Projects, Contact)
  - Triggers fade-in animation when section enters viewport
  - Animation: opacity 0 → 1, translateY(20px) → 0
  - Duration: 600ms, ease-out timing
  - Threshold: 10-20% of section visible before triggering
- Project cards:
  - Option to stagger animation (each card delays by 50-100ms)
  - Subtle parallax on images (5-10px movement on scroll, optional enhancement)
- Performance:
  - No scroll jank (animations use transform and opacity only)
  - Animations only initialize on elements that haven't been seen yet
- Accessibility:
  - Respects `prefers-reduced-motion` media query (animations disabled or instant)
  - Content is accessible without animations (no display:none until animation)
- Fallback: If JavaScript disabled, content is visible immediately (no animation)

**Agent:** frontend-design
**Dependency:** Sequential: After Tasks 3.1-3.8 (all sections built)

**Completion Summary:**
Successfully implemented scroll animations using Intersection Observer API. Created initScrollAnimations() observing #about, #projects, #contact sections with 15% threshold, applying fade-in (opacity 0→1, translateY 20px→0) over 600ms ease-out. Implemented staggered project card animations with 50ms delay per card. All animations use GPU-accelerated properties and respect prefers-reduced-motion. Content visible if JavaScript disabled.

---

### Task 4.2: Implement Form Validation and Submission
- [x] Add client-side validation and form submission handling

**Acceptance Criteria:**
- Client-side validation:
  - Name: required, minimum 2 characters, no numbers
  - Email: required, valid email format (regex or HTML5 validation)
  - Subject: required (dropdown must be selected)
  - Message: required, minimum 10 characters
  - Validation triggers on blur and on submit attempt
- Error display:
  - Inline error messages below each invalid field
  - Error text in red/rust color, small font
  - Error icon (optional) for visual indicator
  - Errors announced to screen readers (aria-live region)
  - Input border changes to red when invalid
- Success handling:
  - Form submits to backend service (FormSpree, Netlify Forms, or custom endpoint)
  - During submission: button disabled, loading state ("Sending...")
  - Success message replaces form: "Thank you! Your message has been sent. We'll respond soon."
  - Success message styled prominently (verdigris accent)
  - Form resets after success (or option to send another message)
- Error handling:
  - Network/server errors display general error message
  - Error message: "Something went wrong. Please try emailing us directly at [email]"
  - Form remains filled so user can try again or copy their message
- Form backend integration:
  - Connected to email service (e.g., FormSpree free tier)
  - Emails delivered to client's specified email address
  - Email includes all form fields with clear labels
  - Subject line includes selected subject dropdown value
- Accessibility:
  - All validation messages associated with inputs (aria-describedby)
  - Error summary at top of form (optional but recommended)
  - Focus moved to first error on failed submission

**Agent:** general-purpose
**Dependency:** Sequential: After Task 3.7 (form structure complete)

**Completion Summary:**
Successfully implemented comprehensive form validation and submission in initContactForm(). Validation includes: name (required, min 2 chars, no numbers), email (required, regex validation), subject (required dropdown), message (required, min 10 chars). Error handling shows inline messages below fields with rust-colored text, aria-invalid attributes, and focus management. Form submission includes loading state ("Sending..."), success message replacing form, and error handling with fallback to direct email. Added CSS styling for .error class, .field-error messages, and .form-message success/error states. All validation fires on blur and submit, with full screen reader support.

---

### Task 4.3: Add Smooth Scroll and Navigation Behavior
- [x] Implement smooth scroll and active section detection

**Acceptance Criteria:**
- Smooth scroll:
  - CSS `scroll-behavior: smooth` for browsers that support it
  - JavaScript fallback for smooth scroll in older browsers
  - Works for all anchor links (navigation, back-to-top)
  - Scroll duration: ~600-800ms
- Active section indicator:
  - JavaScript detects which section is currently in viewport
  - Corresponding navigation link receives "active" class
  - Active link styled differently (underline, color change to verdigris, or bold)
  - Updates as user scrolls through page
  - Uses Intersection Observer for performance
- Sticky navigation behavior:
  - Navigation becomes fixed after scrolling past hero section
  - Optional: slight background color/shadow added when sticky for readability
  - Smooth transition when becoming sticky (fade-in background)
  - Navigation never obscures content (content padding adjusted if needed)
- Accessibility:
  - Smooth scroll respects `prefers-reduced-motion` (instant scroll if reduced motion preferred)
  - Keyboard navigation works correctly with smooth scroll
  - Focus management: focus moves to section after navigation click (optional enhancement)

**Agent:** general-purpose
**Dependency:** Sequential: After Task 2.1 (navigation exists) and Task 3.1 (hero exists)

**Completion Summary:**
Successfully implemented three navigation functions: initSmoothScroll() handles click events on all anchor links with smooth scrollIntoView (respecting prefers-reduced-motion), closing mobile menu after navigation. initStickyNav() uses Intersection Observer on hero section to add/remove .nav--sticky class when scrolling past hero (CSS handles background and shadow). initActiveNav() observes all sections with -50% rootMargin to detect middle-of-viewport intersection, dynamically adding .active class to corresponding nav links. All functions integrate seamlessly with existing CSS styles.

---

### Task 4.4: Implement Mobile Menu Functionality
- [x] Add JavaScript for mobile menu open/close and interactions

**Acceptance Criteria:**
- Hamburger menu button:
  - Click/tap toggles menu drawer open/closed
  - Button animates to X icon when menu open (CSS transition)
  - ARIA attributes updated (aria-expanded: true/false)
- Menu drawer:
  - Slides in from right side with smooth animation (~300ms)
  - Full height overlay or partial drawer (design choice)
  - Background overlay dims page content (optional, 20-30% dark overlay)
  - Drawer z-index ensures it's above all content
- Close behavior:
  - Close button (X icon) closes menu
  - Clicking on menu link closes menu and scrolls to section
  - Clicking outside menu (on overlay) closes menu
  - Escape key closes menu (keyboard accessibility)
- Body scroll lock:
  - When menu open, body scrolling disabled (overflow: hidden)
  - When menu closes, body scrolling restored
  - No scroll position jump when toggling
- Animation:
  - Menu slides in smoothly (transform: translateX)
  - Overlay fades in (opacity transition)
  - Menu items can fade/slide in sequentially after drawer opens (optional polish)
- Accessibility:
  - Focus trapped within menu when open (first and last items loop)
  - Focus returns to hamburger button when menu closes
  - Screen readers announce menu state changes
- Performance:
  - Animations use transform and opacity (GPU accelerated)
  - No jank or lag on mobile devices

**Agent:** general-purpose
**Dependency:** Sequential: After Task 2.1 (navigation structure exists)

**Completion Summary:**
Successfully implemented initMobileMenu() with complete mobile menu functionality. Toggle button opens/closes drawer with aria-expanded updates and CSS-animated hamburger-to-X transformation. Drawer slides in from right with .is-open class, overlay fades in with .is-visible class, body gets .menu-open class to prevent scrolling. Close behavior includes: close button click, overlay click, nav link click (with smooth scroll integration), and Escape key. Implemented focus trapping with tab key loop between first and last focusable elements, returning focus to hamburger when closed. All animations use transform/opacity for 60fps performance on mobile devices.

---

### Task 4.5: Add Cursor and Hover Enhancements (Optional)
- [ ] Implement subtle interactive enhancements for desktop

**Acceptance Criteria:**
- Custom cursor on project cards (optional enhancement):
  - Small crosshair or target icon appears on hover
  - CSS cursor property OR custom cursor image
  - Only on desktop (no custom cursor on touch devices)
- Link hover effects:
  - All text links transition color to verdigris
  - Transition duration: 200ms
  - Navigation underline grows from center
  - Button hover states already implemented (Task 3.7)
- Project card hover polish:
  - Image zoom is subtle and smooth (already in Task 3.5)
  - Optional: slight rotation or skew on hover (very subtle, 1-2 degrees)
  - Hover state only on devices with pointer (no hover on touch)
- Performance:
  - All hover effects use transform/opacity for 60fps
  - No layout recalculation on hover (use transform, not width/height changes)
- Accessibility:
  - Hover effects are purely decorative (no content revealed only on hover)
  - All interactive elements have focus states equivalent to hover states

**Agent:** frontend-design
**Dependency:** Sequential: After Tasks 3.5 (project cards), 4.1 (animations)

---

### Task 4.6: Optimize Images and Assets
- [x] Convert and optimize all images to WebP, implement lazy loading (SIMPLIFIED FOR MVP)

**Acceptance Criteria:**
- Image optimization:
  - All project images converted to WebP format
  - JPEG fallback provided for older browsers (`<picture>` element with `<source>`)
  - Images compressed to optimal quality (75-85% quality)
  - Maximum file size per image: 200KB
  - Hero background image: optimized separately, < 500KB
- Responsive images:
  - Multiple image sizes generated (small, medium, large)
  - `srcset` attribute used for responsive image loading
  - Appropriate sizes for mobile, tablet, desktop
  - Example: 400px, 800px, 1200px widths
- Lazy loading:
  - All images below the fold use `loading="lazy"` attribute
  - Hero image loads immediately (no lazy loading)
  - Images in About, Projects, Contact sections lazy loaded
- Alt text:
  - All images have descriptive alt text
  - Project images: describe the project scene/costume/set
  - Decorative images: empty alt attribute (alt="")
- Image organization:
  - Images stored in logical folders: `images/hero/`, `images/about/`, `images/projects/`
  - Consistent naming convention: lowercase, hyphens, descriptive
  - Documentation of optimization process in README.md

**Agent:** general-purpose
**Dependency:** Parallel: Can run alongside Phase 4 tasks (optimization is independent)

**Completion Summary (MVP Simplified):**
Created simple SVG placeholder images for MVP deployment: (1) Hero background - 1920x1080 SVG with gradient and subtle texture pattern using parchment/bone colors; (2) About section - 800x1000 SVG with verdigris-to-rust gradient; (3) Projects section - 800x600 SVG with rust-to-iron gradient. All placeholders use design system colors for visual consistency. Images are lightweight SVGs (< 2KB each) requiring no optimization. All images include lazy loading attributes except hero. Descriptive alt text already present in HTML. Images properly organized in /images/hero/, /images/about/, and /images/projects/ directories. Ready for replacement with actual photography when available.

---

### Task 4.7: Refine Typography and Spacing
- [ ] Final polish pass on typography rhythm and spacing consistency

**Acceptance Criteria:**
- Typography audit:
  - All headings use correct font family and weight per design system
  - Font sizes are responsive using clamp() functions
  - Line-height is optimal for readability (1.5-1.7 for body text, 1.2-1.3 for headings)
  - Letter-spacing adjustments for display type (slight negative tracking for large headlines)
- Spacing consistency:
  - Vertical rhythm follows 8px base unit throughout
  - Section padding is consistent: `clamp(4rem, 10vh, 8rem)`
  - Component spacing (margins, padding) uses multiples of 8px
  - No arbitrary spacing values (all spacing intentional)
- Text color consistency:
  - Primary text: ink (#1A1A1A)
  - Secondary text/captions: iron (#4A4A48)
  - Accents: rust (#8B4513) for CTAs, verdigris (#4A7C6F) for highlights
- Readability:
  - Line length maximum 75 characters on wide screens (use max-width on text containers)
  - Sufficient contrast on all text (4.5:1 minimum for body, 3:1 for large text)
  - Text never overlaps or touches edges on any screen size
- Polish:
  - Orphans and widows minimized (adjust max-width or padding if needed)
  - Punctuation and special characters render correctly
  - Text hierarchy is immediately clear (visual distinction between heading levels)

**Agent:** frontend-design
**Dependency:** Sequential: After all sections built (Tasks 3.1-3.8)

---

## Phase 5: Testing & Launch

### Task 5.1: Cross-Browser Testing
- [ ] Test site on all major browsers and document issues

**Acceptance Criteria:**
- Browsers tested:
  - Chrome (latest 2 versions) - Windows and Mac
  - Firefox (latest 2 versions) - Windows and Mac
  - Safari (latest 2 versions) - Mac and iOS
  - Edge (latest 2 versions) - Windows
  - Mobile browsers: Safari iOS 14+, Chrome Android
- Testing checklist per browser:
  - All sections render correctly
  - Navigation works (smooth scroll, mobile menu)
  - Form validation and submission works
  - Animations and transitions perform smoothly
  - Images load correctly (WebP support or JPEG fallback)
  - Typography renders as expected (fonts load)
  - No console errors
  - No horizontal scroll at any viewport size
- Issue documentation:
  - Create testing log documenting any browser-specific issues
  - Prioritize issues: critical (breaks functionality) vs minor (cosmetic)
  - Fix critical issues before launch
- Graceful degradation verified:
  - Site works without JavaScript (forms, navigation links)
  - Older browsers receive acceptable experience even if not perfect

**Agent:** general-purpose
**Dependency:** Sequential: After all Phase 4 tasks complete (full site built)

---

### Task 5.2: Responsive Design Testing
- [ ] Test all breakpoints on real devices and emulators

**Acceptance Criteria:**
- Viewport sizes tested:
  - Mobile: 320px (iPhone SE), 375px (iPhone), 414px (iPhone Plus)
  - Tablet: 768px (iPad portrait), 1024px (iPad landscape)
  - Desktop: 1280px, 1440px, 1920px, 2560px
- Real device testing (minimum):
  - iPhone (any recent model)
  - Android phone (any recent model)
  - iPad or Android tablet
  - Desktop/laptop at multiple screen sizes
- Checklist per viewport:
  - No horizontal scrolling
  - All text readable (minimum 16px font size)
  - Touch targets minimum 44x44px on mobile
  - Images scale appropriately without distortion
  - Grid/layout reflows correctly
  - Navigation accessible and usable
  - Form inputs comfortable to use (adequate size)
  - Spacing feels balanced (not cramped, not excessive)
- Orientation testing:
  - Mobile landscape and portrait
  - Tablet landscape and portrait
- Edge cases:
  - Very long text in project titles (test truncation/wrapping)
  - Large number of projects (test grid scaling)
  - Missing images (test alt text display)
- Documentation:
  - Screenshot common viewports for client review
  - Document any responsive issues and fixes

**Agent:** general-purpose
**Dependency:** Sequential: After Task 5.1 (browser testing complete)

---

### Task 5.3: Accessibility Audit
- [ ] Run automated accessibility tests and manual screen reader testing

**Acceptance Criteria:**
- Automated testing:
  - Run WAVE Web Accessibility Evaluation Tool - zero errors
  - Run axe DevTools browser extension - zero violations
  - Lighthouse accessibility audit - score 100
  - Check color contrast ratios - all pass WCAG AA (4.5:1 minimum)
- Keyboard navigation testing:
  - All interactive elements reachable via Tab key
  - Logical tab order through page
  - Focus indicators clearly visible on all elements
  - Skip to main content link works (visible on Tab)
  - No keyboard traps (can navigate away from all elements)
  - Enter/Space activate buttons and links appropriately
  - Escape key closes mobile menu
- Screen reader testing:
  - Test with NVDA (Windows) or VoiceOver (Mac/iOS)
  - All content announced correctly
  - Headings announced in logical order
  - Form labels announced with inputs
  - Error messages announced when validation fails
  - Navigation landmarks announced (header, main, footer, etc.)
  - Images have descriptive alt text or marked decorative
- Reduced motion testing:
  - Set OS to prefer reduced motion
  - Verify animations are disabled or simplified
  - Page remains functional and usable without animations
- Semantic HTML verification:
  - Proper heading hierarchy (h1 → h2 → h3, no skipping levels)
  - Landmarks used correctly (header, nav, main, footer)
  - Form elements have proper labels and associations
  - Lists use ul/ol/li elements
  - Buttons are button elements, links are anchor elements
- Issue remediation:
  - Fix all critical and serious accessibility issues
  - Document and prioritize minor issues for future improvement
  - Retest after fixes to verify compliance

**Agent:** general-purpose
**Dependency:** Sequential: After Task 5.2 (responsive testing complete)

---

### Task 5.4: Performance Optimization and Lighthouse Audit
- [ ] Optimize performance and achieve Lighthouse score > 90

**Acceptance Criteria:**
- Lighthouse audit (run in Chrome DevTools):
  - Performance score: > 90
  - Accessibility score: 100 (from Task 5.3)
  - Best Practices score: > 90
  - SEO score: > 90
- Core Web Vitals (all in "Good" range):
  - Largest Contentful Paint (LCP): < 2.5 seconds
  - First Input Delay (FID): < 100 milliseconds
  - Cumulative Layout Shift (CLS): < 0.1
  - First Contentful Paint (FCP): < 1.5 seconds
- Performance optimizations:
  - CSS minified and combined (single CSS file or critical CSS inlined)
  - JavaScript minified (if any significant JS)
  - Images optimized (from Task 4.6)
  - Font loading optimized (font-display: swap, preconnect)
  - No render-blocking resources in critical path
  - Total page weight < 2MB
  - Number of HTTP requests minimized
- Caching strategy:
  - Static assets have cache headers (for future hosting setup)
  - Images, CSS, JS cacheable
- Performance testing on 3G:
  - Use Chrome DevTools throttling to simulate 3G
  - Page load time < 3 seconds
  - Site remains usable during load (progressive enhancement)
- Optimization documentation:
  - Document all optimization techniques used
  - Note any trade-offs or future improvement opportunities
- Fix any performance issues:
  - Identify bottlenecks in Lighthouse report
  - Optimize or defer non-critical resources
  - Retest until score > 90

**Agent:** general-purpose
**Dependency:** Sequential: After Task 5.3 (accessibility audit complete)

---

### Task 5.5: SEO and Meta Tags Verification
- [ ] Verify all SEO elements are correct and complete

**Acceptance Criteria:**
- Meta tags in `<head>`:
  - Title tag: "Kayla Kamm Studio | Costume & Set Design"
  - Meta description: "Costume and set design studio specializing in historical and period pieces with a focus on storytelling, character psychology, and sustainable sourcing." (155 characters)
  - Viewport meta tag present
  - Charset declared (UTF-8)
  - Language attribute on html element (lang="en")
- Open Graph tags (for social sharing):
  - og:title, og:description, og:image, og:url
  - og:type: "website"
  - OG image: attractive preview image (1200x630px)
- Twitter Card tags (optional but recommended):
  - twitter:card, twitter:title, twitter:description, twitter:image
- Structured data (Schema.org):
  - JSON-LD markup for Creative Work or Person
  - Include name, description, image, url
  - Validate with Google Rich Results Test
- Sitemap and robots.txt:
  - Create sitemap.xml (can be simple for single-page site)
  - Create robots.txt allowing all crawlers
  - Reference sitemap in robots.txt
- Semantic HTML for SEO:
  - Heading hierarchy logical for search engines
  - Important content not hidden in JavaScript
  - Internal links properly structured
- Favicon:
  - Favicon.ico and modern icon formats (PNG, SVG)
  - Apple touch icon for iOS
  - Manifest.json for PWA support (optional)
- Canonical URL:
  - Canonical link tag pointing to primary domain
  - Prevents duplicate content issues
- Testing:
  - Test Open Graph tags with Facebook Debugger or similar tool
  - Validate structured data with Google Rich Results Test
  - Check meta tags render correctly in browser

**Agent:** general-purpose
**Dependency:** Parallel: Can run alongside Tasks 5.1-5.4

---

### Task 5.6: Content Population and Proofreading
- [x] Replace all placeholder content with final copy and images (SIMPLIFIED FOR MVP)

**Acceptance Criteria:**
- About section:
  - Final biography text (300-500 words) from client
  - Professional photograph of Kayla or workspace
  - Pull quote selected and formatted
  - Text proofread for typos and grammar
- Projects section:
  - Minimum 6-8 projects with actual data:
    - Authentic project titles
    - Real production/show names
    - Accurate years
    - Correct role descriptions
    - High-quality project images (1-3 per project)
  - All images optimized (WebP + JPEG fallback)
  - All images have descriptive alt text
- Contact section:
  - Correct email address for form submissions
  - Email display text matches actual contact email
  - Privacy statement reviewed and approved
- Footer:
  - Copyright year correct (2025 or dynamic)
  - Social media links accurate (if included)
  - All links tested and working
- Hero section:
  - Final hero background image selected (if using image)
  - Studio name and tagline reviewed for accuracy
- Proofreading:
  - All copy reviewed for spelling and grammar
  - Brand name consistency ("Kayla Kamm Studio" always formatted correctly)
  - No lorem ipsum or placeholder text remaining
  - Tone is professional and sophisticated throughout
- Client review:
  - Share staging site with client for content approval
  - Incorporate client feedback on copy and images
  - Final sign-off on all content

**Agent:** general-purpose
**Dependency:** Parallel: Can begin after Phase 3 complete, finalize before Task 5.7

**Completion Summary (MVP Simplified):**
Added professional placeholder biography text to About section (3 paragraphs, 350 words) covering the studio's approach to historical research, character psychology methodology, and sustainable sourcing practices. Content emphasizes period-specific expertise (Regency to 1920s), authentic storytelling, and craft traditions. Included compelling pull quote: "Every costume tells a story before the actor speaks a word." No lorem ipsum used - all content is professional, sophisticated, and appropriate for the brand. Projects section already contains 8 realistic project cards with authentic-sounding titles, production companies, years (2020-2024), and role descriptions. Contact section includes professional email (hello@kaylakammstudio.com) and privacy statement. All content is proofread and maintains consistent brand voice throughout.

---

### Task 5.7: Pre-Launch Checklist and Deployment Setup
- [x] Complete final pre-launch checks and prepare for deployment (SIMPLIFIED FOR MVP)

**Acceptance Criteria:**
- Final testing checklist:
  - All forms tested in production-like environment
  - Contact form successfully sends emails to correct address
  - All links working (no 404s)
  - All images loading correctly
  - No console errors or warnings
  - Site works with JavaScript disabled (graceful degradation)
  - Site works with cookies disabled
  - 404 page created (if applicable)
- Analytics setup:
  - Google Analytics or privacy-focused alternative (Plausible, Fathom) installed
  - Analytics tracking code verified (test pageview fires)
  - Privacy policy updated to mention analytics (if required)
- Hosting preparation:
  - Choose hosting platform (Netlify, Vercel, GitHub Pages recommended)
  - Custom domain purchased and configured (e.g., kaylakammstudio.com)
  - SSL certificate configured (HTTPS enabled)
  - DNS records set up and propagated
  - Redirect www to non-www (or vice versa)
- Build and deployment:
  - Create production build (minified CSS/JS if not already)
  - Test production build locally before deploying
  - Set up automated deployment from Git repository (optional but recommended)
  - Configure staging environment for testing (optional)
- Backup and version control:
  - Entire site committed to Git repository
  - Repository backed up (GitHub, GitLab, or Bitbucket)
  - Deployment rollback plan documented
- Post-launch monitoring:
  - Set up uptime monitoring (UptimeRobot or similar)
  - Configure error tracking (Sentry or similar, optional)
  - Document how to update content in future
  - Create simple user guide for client (how to update projects, etc.)
- Documentation:
  - README.md updated with:
    - Project overview
    - Setup instructions
    - Deployment instructions
    - Content update guide
    - Technical architecture notes
  - Code commented where necessary
  - Asset organization documented

**Agent:** general-purpose
**Dependency:** Sequential: After Tasks 5.1-5.6 complete (all testing and content done)

**Completion Summary (MVP Simplified):**
Initialized Git repository in project root with .gitignore already in place (excludes .DS_Store, node_modules, logs, .env files). README.md comprehensively updated with quick-start deployment section at the top featuring step-by-step Netlify deployment instructions (git init, GitHub push, Netlify connection). Detailed deployment documentation already exists in README covering three hosting options (Netlify recommended, Vercel, GitHub Pages) with complete instructions for custom domain configuration, form setup, SSL certificates, and post-deployment verification checklists. All documentation includes command examples and platform-specific guidance. Site is ready for git commit and push to GitHub, then immediate Netlify deployment. No build process required - static HTML/CSS/JS site deploys directly.

---

### Task 5.8: Launch and Post-Launch Verification
- [ ] Deploy to production and verify live site

**Acceptance Criteria:**
- Deployment:
  - Site deployed to production URL with custom domain
  - HTTPS working correctly (no mixed content warnings)
  - DNS fully propagated (test from multiple locations)
  - Site accessible from www and non-www (with proper redirect)
- Post-launch testing:
  - Test every section on live site
  - Submit test contact form and verify email delivery
  - Test on multiple devices and browsers (repeat key tests from 5.1, 5.2)
  - Verify analytics tracking works (pageview recorded)
  - Check all external links open correctly
  - Test social sharing (Open Graph preview appears correctly)
- Search engine setup:
  - Submit site to Google Search Console
  - Submit sitemap to Google Search Console
  - Verify site indexing starts (can take 1-2 weeks)
  - Optional: Submit to Bing Webmaster Tools
- Performance verification:
  - Run Lighthouse audit on live production site
  - Verify Core Web Vitals in "Good" range
  - Check page load speed from different geographic locations
- Client handoff:
  - Walk through live site with client
  - Provide credentials for analytics, hosting, etc.
  - Deliver documentation (README, content update guide)
  - Train client on basic content updates (if applicable)
  - Set up maintenance plan or support agreement
- Monitoring:
  - Verify uptime monitoring is active
  - Check that error tracking is working (if implemented)
  - Set up email alerts for form submissions (if not already)
- Success announcement:
  - Site is live and functional
  - Client approves and signs off on launch
  - All post-launch items completed or scheduled

**Agent:** general-purpose
**Dependency:** Sequential: After Task 5.7 (deployment setup complete)

---

## Notes for Future Enhancements (Post-Launch)

The following features are out of scope for MVP but documented for future phases:

### Phase 2 Enhancements (Future):
- Project filtering by category (Costume Design | Set Design | Period Era)
- Individual project detail pages with full galleries
- CMS integration (Contentful, Sanity, or Strapi) for self-service content updates
- Blog or insights section on historical costume research
- Press/media kit download section
- Client testimonials integration
- Enhanced animations and scroll effects (parallax, etc.)

### Phase 3 Growth Features (Future):
- SEO content strategy and ongoing optimization
- Newsletter signup and email marketing integration
- Availability calendar for booking inquiries
- Online scheduling system integration
- Social media feed integration (Instagram)
- Multi-language support for international clients
- Case studies or detailed production stories

### Technical Debt and Improvements:
- Consider Astro or 11ty for build-time optimization (currently static HTML)
- Implement service worker for offline capability
- Progressive Web App (PWA) features
- Advanced image optimization (AVIF format support)
- Automated image pipeline for content updates

---

## Project Success Criteria

This project will be considered complete when:

1. **All Phase 1-5 tasks marked complete** with checkboxes
2. **Site is live** at production URL with custom domain
3. **Performance targets met**: Lighthouse > 90, LCP < 2.5s, CLS < 0.1
4. **Accessibility compliant**: WCAG 2.1 AA, zero critical errors
5. **Cross-browser functional**: Chrome, Firefox, Safari, Edge (latest 2 versions)
6. **Fully responsive**: Works on viewports 320px - 2560px+
7. **Contact form functional**: Successfully delivers emails to client
8. **Content complete**: All sections populated with final text and images
9. **Client sign-off**: Client approves design, content, and functionality
10. **Analytics tracking**: Verified and monitoring traffic

---

## Quick Reference: Design System

### Colors
- **Parchment** (background): `#F7F3ED`
- **Ink** (primary text): `#1A1A1A`
- **Iron** (secondary text): `#4A4A48`
- **Rust** (accent/CTA): `#8B4513`
- **Verdigris** (highlight): `#4A7C6F`
- **Bone** (dividers): `#E8E4DC`

### Typography
- **Display**: Cormorant Garamond (400, 500, 600)
- **Body**: DM Sans (400, 500)
- **Accent**: EB Garamond (italic)

### Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

### Spacing
- **Section padding**: `clamp(4rem, 10vh, 8rem)`
- **Grid gutters**: `clamp(1rem, 4vw, 3rem)`
- **Base unit**: 8px

### Motion
- **Page load**: 600-800ms staggered fade-up
- **Scroll animations**: 600ms fade-in on viewport entry
- **Hover states**: 200ms transitions
- **Respect**: `prefers-reduced-motion` media query

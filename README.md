# Kayla Kamm Studio Website

## Info

This site was initially set up by Wilson Galyean at the SDx Claude Code Cafe event on 2025-12-06. The entire website was built using Claude Code, an AI-powered tool that lets you build and modify websites using natural language (just by describing what you want).

### Getting Started: Three Paths Forward

**Path 1: Share with a Developer Friend**
Give this GitHub repository to a developer friend and they can help you make changes to the site.

**Path 2: Learn to Use Claude Code Yourself** (Recommended!)
You can make changes to this website yourself without learning to code! Here's how:

**Path 3: Just Host It As-Is**
The site is already live at https://kamm-site.vercel.app - you can use it right now and make changes later.

---

### How to Make Changes Using Claude Code

**Step 1: Get Access to Claude**
1. Go to https://claude.ai
2. Sign up for a free account (you'll get some free usage each month)
3. For unlimited usage, upgrade to Claude Pro ($20/month) - highly recommended if you plan to make changes

**Step 2: Install Claude Code**
Claude Code is a tool that runs in your terminal (the command-line interface on your computer).

1. Open Terminal on your Mac (press Cmd+Space, type "Terminal", press Enter)
2. Install Claude Code by copying and pasting this command:
   ```bash
   npm install -g @anthropic-ai/claude-code
   ```
3. If you don't have npm installed, you'll need to install Node.js first from https://nodejs.org

**Step 3: Open Your Website in Claude Code**
1. In Terminal, navigate to your website folder:
   ```bash
   cd /Users/wilson/cc/1kayla_kamm_site
   ```
2. Start Claude Code:
   ```bash
   claude-code
   ```
3. Claude Code will open - it's like chatting with an AI assistant that can edit your website!

**Step 4: Make Changes by Describing What You Want**
Instead of writing code, you just describe changes in plain English. For example:

- "Add a new project to the portfolio section. It's called 'Romeo and Juliet' from 2024, I was the costume designer."
- "Change the contact email to kayla@kaylakammstudio.com"
- "Update my about section to say I specialize in Shakespearean productions"
- "Add a new photo to the projects section - I'll provide the image file path"

Claude Code will make the changes for you! You can review each change before accepting it.

**Step 5: Deploy Your Changes**
Once you're happy with the changes:

1. Claude Code will help you commit the changes to Git (this saves a version)
2. Push to GitHub:
   ```bash
   git push origin main
   ```
3. Vercel automatically updates your live site within 1-2 minutes!

---

### How Vercel Hosting Works

**What is Vercel?**
Vercel is a hosting service that automatically publishes your website to the internet whenever you make changes. It's free for personal projects like this.

**Your Live Site:**
https://kamm-site.vercel.app

**How to Set Up Custom Domain (Optional):**
If you want your own domain (like kaylakammstudio.com):

1. Buy a domain from a registrar like Namecheap, Google Domains, or GoDaddy
2. Go to your Vercel dashboard: https://vercel.com/dashboard
3. Click on your project → "Settings" → "Domains"
4. Add your custom domain
5. Follow Vercel's instructions to update your domain's DNS settings
6. Wait 24-48 hours for DNS to propagate
7. Your site will be live at your custom domain!

**Automatic Deployments:**
Every time you push changes to GitHub (using the command `git push origin main`), Vercel automatically:
- Detects the change
- Rebuilds your site (takes about 30 seconds)
- Publishes the new version
- Sends you an email confirmation

You don't need to do anything manually - it just works!

---

### Why This Tech Stack is Beginner-Friendly

**No Complex Build Process:** This is a static HTML/CSS/JavaScript site. That means:
- No need to "compile" or "build" anything
- You can see exactly what you're editing
- Changes are immediate when you save files

**Claude Code Does the Hard Part:** You don't need to:
- Learn HTML, CSS, or JavaScript syntax
- Understand file structures or organization
- Debug code errors

Just describe what you want in plain English, and Claude Code handles the technical details.

**Version Control with Git:** Every change is tracked and reversible:
- Made a mistake? You can undo it
- Want to see what changed? Git shows you
- Need to go back to an old version? Git has it saved

---

### Quick Reference: Common Tasks

**Task:** Update project portfolio
**Claude Code prompt:** "Add a new project to the projects section. Title: [Project Name], Production: [Show Name], Year: [Year], Role: [Your Role]. I'll provide the image separately."

**Task:** Change contact email
**Claude Code prompt:** "Update the contact email address to [new-email@example.com]"

**Task:** Update your bio
**Claude Code prompt:** "In the about section, update my philosophy text to say: [your new text]"

**Task:** Add a new section
**Claude Code prompt:** "Add a new section called 'Press' after the Projects section. Include [describe what you want in this section]"

**Task:** Change colors
**Claude Code prompt:** "Change the accent color from rust to [color name or hex code]"

---

### Need Help?

- **Claude Code Documentation:** https://claude.ai/docs
- **Ask Wilson:** He set this up and can help troubleshoot
- **Ask Claude Directly:** In Claude Code, you can ask questions like "How do I add an image?" or "What does this file do?"

The beauty of this setup is that you have AI assistance built right into the development process. You're not alone - Claude Code is there to help you every step of the way!

Cheers, and happy building!

## Live Site

**This site is hosted on Vercel:** https://kamm-site.vercel.app

## Quick Start: Deploy Updates

The site is already deployed to Vercel. To make updates:

1. **Make your changes** to the code locally

2. **Commit and push to GitHub:**
   ```bash
   git add .
   git commit -m "Your update message"
   git push origin main
   ```

3. **Vercel auto-deploys** - Changes will be live within 1-2 minutes

For custom domain setup and other deployment options, see the [Deployment Preparation](#deployment-preparation) section below.

## Project Overview

This is a static HTML/CSS website built with a focus on:
- **Archival Modernism** aesthetic - merging historical craft with contemporary design
- **Performance** - optimized images, minimal JavaScript, fast load times
- **Accessibility** - WCAG 2.1 AA compliance
- **Responsive Design** - works beautifully on all devices from 320px to 2560px+

## Design Philosophy

The site embodies the intersection of historical craft and contemporary sophistication, featuring:
- Thoughtful typography with Cormorant Garamond, DM Sans, and EB Garamond
- Warm, aged color palette (parchment, ink, rust, verdigris)
- Generous whitespace and gallery-like pacing
- Subtle textures and period-appropriate ornamental elements

## Directory Structure

```
/
├── index.html              # Main HTML file
├── css/
│   ├── reset.css          # CSS reset and normalization
│   ├── variables.css      # Design system variables (colors, typography, spacing)
│   └── main.css           # Main stylesheet
├── js/
│   └── main.js            # JavaScript for interactions and animations
├── images/
│   ├── hero/              # Hero section background images
│   ├── about/             # About section images
│   └── projects/          # Project portfolio images
├── assets/                # Fonts (if self-hosted), favicons, etc.
├── docs/                  # Project documentation
│   ├── prd.md            # Product Requirements Document
│   └── fe.md             # Frontend Design Document
└── README.md             # This file
```

## Setup Instructions

### Local Development

This is a static HTML/CSS/JavaScript site that requires no build process for basic development. Simply serve the files with a local HTTP server.

#### Starting a Local Server

Choose one of these methods to run a local development server:

**Option 1: Using Python 3** (Recommended - built into macOS/Linux)
```bash
cd /Users/wilson/cc/1kayla_kamm_site
python3 -m http.server 8000
```

**Option 2: Using Python 2** (Legacy systems)
```bash
python -m SimpleHTTPServer 8000
```

**Option 3: Using Node.js npx** (If you have Node.js installed)
```bash
npx http-server -p 8000
```

**Option 4: Using npx serve** (Alternative Node.js option)
```bash
npx serve -p 8000
```

**Option 5: Using live-server** (Auto-reloads on file changes)
```bash
npx live-server --port=8000
```

After starting the server, open your browser to:
```
http://localhost:8000
```

#### Browser Testing Workflow

1. **Development Browser**: Use Chrome or Firefox with DevTools open
2. **Live Reload**: Use `live-server` for automatic refresh on file changes
3. **Responsive Testing**: Use browser DevTools responsive mode to test different viewport sizes
4. **Common Viewports to Test**:
   - Mobile: 320px, 375px, 414px
   - Tablet: 768px, 1024px
   - Desktop: 1280px, 1440px, 1920px

#### File Watching (Optional)

For automatic CSS recompilation or other tasks, you can set up a simple file watcher:

```bash
# Example: Watch for CSS changes and auto-refresh
npx live-server --port=8000 --watch=css/
```

### Image Optimization Strategy

Images are critical to performance. Follow these guidelines for optimal loading and user experience.

#### Optimization Process

**Step 1: Select High-Quality Source Images**
- Minimum resolution: 1920px width for hero images, 1200px width for project images
- Use original, uncompressed images as source
- Prefer JPEG for photographs, PNG for graphics with transparency

**Step 2: Convert to WebP Format**

WebP provides 25-35% better compression than JPEG while maintaining quality.

**Tools for WebP Conversion:**

1. **Squoosh.app** (Recommended - Web-based, free)
   - Visit https://squoosh.app
   - Drag and drop your image
   - Select "WebP" on the right panel
   - Set quality to 75-85%
   - Download optimized image

2. **Command Line (cwebp)**
   ```bash
   # Install cwebp (macOS)
   brew install webp

   # Convert single image
   cwebp -q 80 input.jpg -o output.webp

   # Batch convert all JPGs in directory
   for img in images/projects/*.jpg; do
     cwebp -q 80 "$img" -o "${img%.jpg}.webp"
   done
   ```

3. **ImageOptim** (macOS GUI application)
   - Download from https://imageoptim.com
   - Drag images to optimize
   - Supports WebP via plugin

4. **Online Tools**
   - CloudConvert.com (batch conversion)
   - Convertio.co (supports many formats)

**Step 3: Compress Images**

- **Quality Setting**: 75-85% for most images
  - Hero backgrounds: 80-85% (higher quality for main visual)
  - Project images: 75-80% (balance quality and file size)
  - About section photo: 80-85% (professional appearance)
- **Compression Tools**: Squoosh, ImageOptim, or cwebp (see above)

**Step 4: Create Responsive Image Sizes**

Generate multiple sizes for responsive loading:

```bash
# Using ImageMagick (install via: brew install imagemagick)
# Generate small version (400px width)
magick convert input.jpg -resize 400x output-small.jpg

# Generate medium version (800px width)
magick convert input.jpg -resize 800x output-medium.jpg

# Generate large version (1200px width)
magick convert input.jpg -resize 1200x output-large.jpg
```

Or use Squoosh.app and manually resize for each size.

#### Image File Size Guidelines

**Maximum File Sizes:**
- Hero background images: **500KB** (compressed WebP)
- Project portfolio images: **200KB** (compressed WebP)
- About section photo: **300KB** (compressed WebP)
- Thumbnail images: **100KB** (if used)

**How to Check File Size:**
```bash
# List files with sizes
ls -lh images/projects/

# Check specific file size
du -h images/hero/background.webp
```

#### Image Naming Conventions

Follow these rules for consistent, maintainable image organization:

**Rules:**
1. **Lowercase only**: Use `a-z` and `0-9`
2. **Hyphens for spaces**: Use `-` instead of spaces or underscores
3. **Descriptive names**: Clearly describe the image content
4. **No special characters**: Avoid `!@#$%^&*()+=[]{}|;:'"<>?/\`
5. **Include context**: Prefix with category if helpful

**Good Examples:**
```
hero-vintage-sewing-room.webp
victorian-costume-detail.webp
1920s-set-design-parlor.webp
about-kayla-workspace.webp
project-hamlet-costume-01.webp
```

**Bad Examples:**
```
IMG_1234.jpg                    (not descriptive)
My Photo.webp                   (spaces, capital letters)
costume_design.jpg              (underscores instead of hyphens)
Victorian-Costume!.jpg          (special characters)
image.webp                      (too generic)
```

#### Image Directory Organization

```
images/
├── hero/
│   ├── background-main.webp           (optimized WebP)
│   └── background-main.jpg            (JPEG fallback)
├── about/
│   ├── kayla-portrait.webp
│   ├── kayla-portrait.jpg
│   ├── workspace-detail.webp
│   └── workspace-detail.jpg
└── projects/
    ├── victorian-costume-hamlet-01.webp
    ├── victorian-costume-hamlet-01.jpg
    ├── 1920s-set-parlor-02.webp
    ├── 1920s-set-parlor-02.jpg
    └── ... (additional project images)
```

#### Image Implementation in HTML

Always provide both WebP and JPEG fallback using the `<picture>` element:

```html
<picture>
  <source srcset="images/projects/victorian-costume.webp" type="image/webp">
  <img
    src="images/projects/victorian-costume.jpg"
    alt="Victorian-era costume design for Hamlet featuring detailed embroidery"
    loading="lazy"
    width="800"
    height="600">
</picture>
```

**For responsive images with multiple sizes:**
```html
<picture>
  <source
    srcset="images/projects/costume-small.webp 400w,
            images/projects/costume-medium.webp 800w,
            images/projects/costume-large.webp 1200w"
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    type="image/webp">
  <img
    srcset="images/projects/costume-small.jpg 400w,
            images/projects/costume-medium.jpg 800w,
            images/projects/costume-large.jpg 1200w"
    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    src="images/projects/costume-medium.jpg"
    alt="Descriptive alt text"
    loading="lazy">
</picture>
```

#### Alt Text Best Practices

- **Be descriptive**: Describe what the image shows, not just "costume" or "set"
- **Context matters**: Include production name, period, or key details
- **Keep concise**: Aim for 125 characters or less
- **No redundancy**: Don't start with "Image of..." or "Picture of..."
- **Decorative images**: Use empty alt (`alt=""`) for purely decorative images

**Examples:**
```html
<!-- Good -->
<img alt="Victorian mourning dress with black silk and lace detailing from Hamlet production">

<!-- Bad -->
<img alt="costume">
<img alt="Image of a Victorian dress">
```

### Deployment Preparation

Before deploying to production, complete this checklist:

#### Pre-Deployment Checklist

- [ ] **All images optimized** (WebP format, compressed, within size limits)
- [ ] **Content finalized** (no placeholder text or lorem ipsum)
- [ ] **Forms tested** (contact form sends emails correctly)
- [ ] **Links verified** (all internal and external links work)
- [ ] **Cross-browser testing** (Chrome, Firefox, Safari, Edge)
- [ ] **Responsive testing** (320px to 2560px viewports)
- [ ] **Accessibility audit** (WAVE, axe DevTools, keyboard navigation)
- [ ] **Performance audit** (Lighthouse score > 90)
- [ ] **SEO meta tags** (title, description, Open Graph tags)
- [ ] **Analytics installed** (Google Analytics or alternative)
- [ ] **Favicon added** (favicon.ico and PNG icons)
- [ ] **404 page created** (if applicable)
- [ ] **Git repository clean** (no sensitive data, .env files excluded)

#### Recommended Hosting Platforms

**Netlify** (Recommended for this project)
- Free tier includes: 100GB bandwidth, automatic HTTPS, form handling
- Automatic deployment from Git
- Built-in form spam protection
- CDN included globally

**Vercel**
- Free tier with excellent performance
- Edge network for fast global delivery
- Simple Git integration

**GitHub Pages**
- Free static site hosting
- Good for simple sites without forms
- Requires public repository (or GitHub Pro for private)

#### Deployment Steps

**Option 1: Deploy to Netlify (Recommended)**

1. **Prepare Git Repository**
   ```bash
   cd /Users/wilson/cc/1kayla_kamm_site
   git init
   git add .
   git commit -m "Initial commit: Kayla Kamm Studio website"
   git branch -M main
   ```

2. **Create GitHub Repository**
   - Go to https://github.com/new
   - Create a new repository (e.g., `kayla-kamm-studio`)
   - Do not initialize with README (you already have one)

   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/kayla-kamm-studio.git
   git push -u origin main
   ```

3. **Deploy to Netlify**
   - Sign up at https://www.netlify.com
   - Click "New site from Git"
   - Connect to GitHub and select your repository
   - Build settings:
     - Build command: (leave empty - static site)
     - Publish directory: `/` (root)
   - Click "Deploy site"

4. **Configure Custom Domain**
   - In Netlify dashboard, go to "Domain settings"
   - Click "Add custom domain"
   - Enter your domain (e.g., `kaylakammstudio.com`)
   - Follow DNS configuration instructions:
     - Add A record pointing to Netlify's load balancer
     - Add CNAME for www subdomain
   - Wait for DNS propagation (can take 24-48 hours)
   - Netlify will automatically provision SSL certificate

5. **Configure Contact Form** (Netlify Forms)
   - Add `netlify` attribute to your form:
     ```html
     <form name="contact" method="POST" netlify>
       <!-- form fields -->
     </form>
     ```
   - Netlify automatically captures form submissions
   - Configure email notifications in Netlify dashboard

**Option 2: Deploy to Vercel**

1. **Prepare Git Repository** (same as Netlify steps 1-2)

2. **Deploy to Vercel**
   - Sign up at https://vercel.com
   - Click "New Project"
   - Import your Git repository
   - Build settings: leave default (auto-detected)
   - Click "Deploy"

3. **Configure Custom Domain**
   - In Vercel dashboard, go to "Domains"
   - Add your custom domain
   - Update DNS records as instructed
   - HTTPS automatic

**Option 3: Deploy to GitHub Pages**

1. **Prepare Repository**
   ```bash
   cd /Users/wilson/cc/1kayla_kamm_site
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   ```

2. **Push to GitHub**
   - Create repository on GitHub
   - Push code:
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/kayla-kamm-studio.git
     git push -u origin main
     ```

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Save
   - Site will be available at `https://YOUR_USERNAME.github.io/kayla-kamm-studio`

4. **Configure Custom Domain**
   - Add `CNAME` file to repository root with your domain
   - Configure DNS:
     - Add CNAME record pointing to `YOUR_USERNAME.github.io`
   - In GitHub Pages settings, add custom domain

#### Post-Deployment Verification

After deploying, verify these items on the live site:

- [ ] **Site loads** at production URL
- [ ] **HTTPS working** (green padlock in browser)
- [ ] **All pages/sections accessible**
- [ ] **Images loading** (check Network tab for 404s)
- [ ] **Forms working** (submit test form, verify email receipt)
- [ ] **Navigation functional** (smooth scroll, mobile menu)
- [ ] **Analytics tracking** (verify pageview in analytics dashboard)
- [ ] **Performance** (run Lighthouse audit on live URL)
- [ ] **Mobile testing** (test on real devices, not just emulator)
- [ ] **Cross-browser** (test on Safari, Chrome, Firefox at minimum)

#### Environment Checklist

**For Development:**
- Local HTTP server running
- Browser DevTools open for debugging
- Live reload active (if using live-server)
- Files not minified (readable for debugging)

**For Staging/Testing:**
- Deployed to preview URL (Netlify/Vercel provide automatic preview deploys)
- Test with production-like settings
- Share with client for review

**For Production:**
- Custom domain configured
- HTTPS enabled
- Analytics tracking active
- Form submissions going to correct email
- All optimizations applied (minified CSS/JS, compressed images)
- Backups configured (Git repository)
- Monitoring active (uptime checks)

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android)

## Accessibility Features

- Semantic HTML5 structure
- ARIA landmarks and labels
- Keyboard navigation support
- Screen reader optimized
- Color contrast meets WCAG AA standards
- Respects prefers-reduced-motion preference

## Performance Targets

- Lighthouse Performance Score: > 90
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Total page weight: < 2MB

## Design System Quick Reference

### Colors
- Parchment (background): `#F7F3ED`
- Ink (primary text): `#1A1A1A`
- Iron (secondary text): `#4A4A48`
- Rust (accent/CTA): `#8B4513`
- Verdigris (highlight): `#4A7C6F`
- Bone (dividers): `#E8E4DC`

### Typography
- Display: Cormorant Garamond (400, 500, 600)
- Body: DM Sans (400, 500)
- Accent: EB Garamond (italic)

### Breakpoints
- Small: 640px
- Medium: 768px
- Large: 1024px
- Extra Large: 1280px

## Content Updates

### Updating Projects

To add or modify projects, edit the projects section in `index.html`:

1. Locate the projects section
2. Add a new project card following the existing structure
3. Include: title, production name, year, role, and image
4. Optimize and add image to `images/projects/`
5. Test responsively at all breakpoints

### Updating About Section

To update biography or philosophy text:

1. Edit the about section in `index.html`
2. Maintain semantic HTML structure
3. Keep text concise and professional
4. Update image in `images/about/` if needed

### Updating Contact Information

To change contact email:

1. Update email address in contact form handler (if using service)
2. Update display email in contact section
3. Test form submission to verify delivery

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **JavaScript** - Vanilla JS for interactions (minimal)
- **Google Fonts** - Cormorant Garamond, DM Sans, EB Garamond

## Project Status

This project is currently in development. See `todo.md` for detailed task tracking.

## Documentation

- **PRD**: See `docs/prd.md` for complete product requirements
- **Frontend Design**: See `docs/fe.md` for design system and specifications
- **Execution Plan**: See `todo.md` for task breakdown and progress

## Support

For questions or issues, please contact the development team.

## License

All rights reserved © 2025 Kayla Kamm Studio

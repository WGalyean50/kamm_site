# Deploy Kayla Kamm Studio - Quick Commands

## Step 1: Commit Everything to Git

```bash
cd /Users/wilson/cc/1kayla_kamm_site

# Check what will be committed
git status

# Add all files
git add .

# Commit with descriptive message
git commit -m "MVP ready: Kayla Kamm Studio website

- Professional biography content (no lorem ipsum)
- SVG placeholder images for hero, about, and projects
- Full responsive design with Archival Modernism aesthetic
- Ready for Netlify deployment"

# Set main as default branch
git branch -M main
```

## Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `kayla-kamm-studio`
3. Description: `Professional portfolio website for Kayla Kamm Studio - Costume & Set Design`
4. Keep it Public or Private (your choice)
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

## Step 3: Push to GitHub

```bash
# Add your GitHub repository as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/kayla-kamm-studio.git

# Push to GitHub
git push -u origin main
```

## Step 4: Deploy on Netlify

1. Go to: https://www.netlify.com and sign up/login
2. Click **"Add new site"** → **"Import an existing project"**
3. Click **"Deploy with GitHub"**
4. Authorize Netlify to access your GitHub account
5. Select the `kayla-kamm-studio` repository
6. Configure build settings:
   - **Build command:** (leave empty)
   - **Publish directory:** `/` (or leave empty)
   - Click **"Deploy site"**

## Step 5: Wait for Deployment

Netlify will:
- Build and deploy your site (takes 30-60 seconds)
- Provide a URL like: `https://wonderful-name-123456.netlify.app`
- Automatically enable HTTPS

## Step 6: Test Your Live Site

Visit your Netlify URL and verify:
- [ ] Hero section displays correctly
- [ ] About section shows biography text
- [ ] Projects grid displays with placeholder images
- [ ] Contact form is visible
- [ ] Mobile menu icon appears on mobile (even if not functional yet)
- [ ] All sections scroll smoothly

## Optional: Custom Domain Setup

If you have `kaylakammstudio.com`:

1. In Netlify dashboard, click **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter `kaylakammstudio.com`
4. Follow DNS instructions Netlify provides
5. Wait for DNS propagation (can take 24-48 hours)
6. Netlify auto-provisions SSL certificate

## Your Site is Live!

Congratulations! The Kayla Kamm Studio website is now deployed and accessible worldwide.

**Next steps:**
1. Share the Netlify URL for feedback
2. Replace placeholder images with actual photography
3. Add JavaScript interactivity (mobile menu, animations)
4. Set up Netlify Forms for contact form submissions
5. Configure custom domain when ready

---

**Questions?** See README.md for detailed documentation.

# Deployment Guide for GitHub Pages

## Quick Setup

1. **Create a GitHub account** (if you don't have one)
2. **Create a new repository** named `buwan-ng-wika-2025`
3. **Upload all files** from this project
4. **Enable GitHub Pages** in repository settings

## Detailed Steps

### Step 1: Create Repository
1. Go to [GitHub.com](https://github.com)
2. Click the "+" icon and select "New repository"
3. Name it `buwan-ng-wika-2025`
4. Make it public
5. Don't initialize with README (since we already have one)

### Step 2: Upload Files
You can either:

**Option A: Use GitHub Web Interface**
1. Click "uploading an existing file"
2. Drag and drop all project files
3. Commit the changes

**Option B: Use Git Commands**
```bash
git init
git add .
git commit -m "Initial commit - Buwan ng Wika website"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/buwan-ng-wika-2025.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Select branch "main" and folder "/ (root)"
6. Click "Save"

### Step 4: Access Your Website
- Your website will be available at: `https://YOURUSERNAME.github.io/buwan-ng-wika-2025`
- It may take a few minutes for the site to be live

## Custom Domain (Optional)

If you have a custom domain:
1. Add a `CNAME` file with your domain name
2. Configure DNS settings with your domain provider
3. Update the custom domain in GitHub Pages settings

## Updating the Website

After making changes:
1. Upload new files to GitHub
2. The website will automatically update (may take a few minutes)

## Troubleshooting

- **Site not loading?** Check that `index.html` is in the root directory
- **Images not showing?** Verify image paths are correct
- **Changes not appearing?** Clear browser cache or wait a few minutes

## Tips for Students

- Test locally first before uploading
- Keep file names simple (no spaces or special characters)
- Optimize images for web (compress large files)
- Always backup your work

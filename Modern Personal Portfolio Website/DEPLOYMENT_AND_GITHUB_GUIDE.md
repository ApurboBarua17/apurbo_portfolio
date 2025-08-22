# 🚀 Complete Portfolio Deployment & GitHub Setup Guide

This comprehensive guide will help you deploy your modern red-themed portfolio online and set up GitHub for version control and easy updates.

## 📋 Prerequisites

- A GitHub account (sign up at [github.com](https://github.com))
- Basic understanding of using a web browser
- Access to your portfolio files from Figma Make

## 🔧 Step 1: Setting Up GitHub Repository

### Option A: Using GitHub Web Interface (Easiest)

1. **Create New Repository:**
   - Go to [GitHub.com](https://github.com) and sign in
   - Click the green "New" button or go to [github.com/new](https://github.com/new)
   - Repository name: `apurbo-portfolio` or `portfolio-website`
   - Description: `Modern red-themed personal portfolio showcasing software engineering and AI/ML projects`
   - Set to **Public** (required for free hosting)
   - Check "Add a README file"
   - Click "Create repository"

2. **Upload Your Portfolio Files:**
   - In your new repository, click "uploading an existing file"
   - Drag and drop all your portfolio files from Figma Make
   - Or use "choose your files" to select them
   - Add commit message: `Initial portfolio setup with modern red theme`
   - Click "Commit changes"

### Option B: Using Git Commands (Advanced)

```bash
# Clone your repository
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website

# Copy your Figma Make files to this directory
# Then add and commit
git add .
git commit -m "Initial portfolio setup with modern red theme"
git push origin main
```

## 🌐 Step 2: Deploy to Vercel (Recommended)

### Why Vercel?
- **Free hosting** for personal projects
- **Automatic deployments** from GitHub
- **Custom domains** support
- **Lightning fast** global CDN

### Deployment Steps:

1. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign up" and choose "Continue with GitHub"
   - Authorize Vercel to access your repositories

2. **Import Your Project:**
   - Click "Add New Project"
   - Select your portfolio repository
   - Vercel will auto-detect it's a React project

3. **Configure Build Settings:**
   ```
   Framework Preset: Vite
   Build Command: npm run build  (should auto-detect)
   Output Directory: dist        (should auto-detect)
   Install Command: npm install  (should auto-detect)
   ```

4. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Your portfolio will be live at `https://your-portfolio-name.vercel.app`

5. **Custom Domain (Optional):**
   - Buy a domain from Namecheap, GoDaddy, etc.
   - In Vercel dashboard → Domains → Add Domain
   - Follow DNS configuration instructions

## 🔄 Step 3: Automatic Updates Setup

Once deployed, every time you push to GitHub, Vercel automatically updates your live site!

### Making Updates:

1. **Via GitHub Web Interface:**
   - Go to your repository on GitHub
   - Navigate to the file you want to edit
   - Click the pencil icon (Edit)
   - Make your changes
   - Scroll down and commit changes
   - Site updates automatically in 1-2 minutes

2. **Via Local Development:**
   ```bash
   # Make changes to your files
   git add .
   git commit -m "Updated project information"
   git push origin main
   ```

## 🛠️ Alternative Deployment Options

### Option 2: Netlify

1. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub
   - Click "New site from Git"
   - Choose your repository
   - Build settings: `npm run build`, Publish directory: `dist`
   - Click "Deploy"

2. **Custom Domain:**
   - Site settings → Domain management → Add custom domain

### Option 3: GitHub Pages

1. **Setup:**
   - Repository → Settings → Pages
   - Source: "GitHub Actions"
   - Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout
      uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## 📝 Content Management Guide

### Common Updates You'll Want to Make:

#### 1. **Update Personal Information**
- **File:** `/pages/HomePage.tsx`
- **Edit:** Name, tagline, bio, contact information
- **Tip:** Search for "Apurbo Barua" to find all instances

#### 2. **Add New Projects**
- **File:** `/pages/PortfolioPage.tsx`
- **Edit:** Add to the `projects` array
- **Format:**
```javascript
{
  id: 10,
  title: "Your New Project",
  description: "Brief description",
  longDescription: "Detailed description",
  tech: ["React", "Node.js", "etc"],
  category: "Web Development",
  githubUrl: "https://github.com/yourusername/project",
  liveUrl: "https://your-project.com",
  featured: false, // Set to true for featured projects
  image: "https://images.unsplash.com/photo-xyz"
}
```

#### 3. **Update Experience**
- **File:** `/pages/ExperiencePage.tsx`
- **Edit:** Modify the `experiences` array
- **Add:** New positions, update current roles

#### 4. **Modify Skills**
- **File:** `/pages/SkillsPage.tsx`
- **Edit:** Update the `skillCategories` arrays
- **Add:** New technologies you've learned

#### 5. **Change Colors/Theme**
- **File:** `/styles/globals.css`
- **Edit:** CSS variables in the `.dark` section
- **Red to Blue:** Replace red values with blue equivalents

### Example Color Change (Red to Blue):
```css
.dark {
  --red-500: #3b82f6;  /* Change to blue */
  --red-600: #2563eb;  /* Change to darker blue */
  /* Update other red values similarly */
}
```

## 🔧 Advanced Features

### 1. **Google Analytics**
Add to `/index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

### 2. **Working Contact Form**
- **Netlify Forms:** Add `netlify` attribute to form
- **Formspree:** Replace form action with Formspree endpoint
- **EmailJS:** Frontend-only email sending service

### 3. **SEO Optimization**
Add to `/index.html`:
```html
<meta name="description" content="Apurbo Barua - Software Engineer & AI/ML Enthusiast">
<meta name="keywords" content="software engineer, AI, machine learning, web development">
<meta property="og:title" content="Apurbo Barua - Portfolio">
<meta property="og:description" content="Computer Science student seeking internships">
<meta property="og:image" content="https://your-site.com/og-image.jpg">
<meta property="og:url" content="https://your-site.com">
```

## 🔍 Testing & Optimization

### 1. **Test Responsiveness**
- Use browser dev tools
- Test on mobile devices
- Check tablet view

### 2. **Performance Testing**
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- Aim for 90+ scores

### 3. **Cross-Browser Testing**
- Chrome, Firefox, Safari, Edge
- Different operating systems

## 🚨 Troubleshooting

### Common Issues:

1. **Build Fails:**
   - Check console for specific errors
   - Ensure all imports are correct
   - Verify Node.js version compatibility

2. **Site Not Updating:**
   - Check deployment logs in Vercel/Netlify
   - Clear browser cache
   - Force refresh (Ctrl+F5 or Cmd+Shift+R)

3. **Images Not Loading:**
   - Verify image URLs are accessible
   - Check file paths and extensions
   - Ensure images are properly imported

4. **Routing Issues:**
   - Ensure all route components are imported
   - Check React Router setup
   - Verify all links use correct paths

## 📧 Support & Resources

### Getting Help:
- **GitHub Issues:** Create issues in your repository for bug tracking
- **Documentation:**
  - [Vercel Docs](https://vercel.com/docs)
  - [React Router Docs](https://reactrouter.com/)
  - [React Docs](https://react.dev/)

### Learning Resources:
- [MDN Web Docs](https://developer.mozilla.org/)
- [React Tutorial](https://react.dev/learn)
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)

## ✅ Final Checklist

- [ ] GitHub repository created and files uploaded
- [ ] Vercel deployment successful
- [ ] All pages load correctly
- [ ] Contact form works (if implemented)
- [ ] Mobile responsiveness tested
- [ ] Social links work correctly
- [ ] Resume download link functional
- [ ] SEO meta tags added
- [ ] Google Analytics configured (optional)
- [ ] Custom domain configured (optional)

## 🎉 You're Live!

Congratulations! Your modern red-themed portfolio is now live on the internet. Share your URL with potential employers and start getting those internship opportunities!

**Next Steps:**
1. Share your portfolio URL on LinkedIn
2. Add the link to your email signature
3. Include it in job applications
4. Keep updating with new projects and experiences

---

**Need Help?** 
Create an issue in your GitHub repository with the "help wanted" label, and describe your problem in detail.

**Pro Tip:** 
Bookmark your Vercel dashboard and GitHub repository for quick access when making updates!
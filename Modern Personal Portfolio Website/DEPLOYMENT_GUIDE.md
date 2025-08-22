# Portfolio Deployment & Management Guide

This guide will help you deploy your portfolio online and manage future changes through GitHub.

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Create a GitHub Repository:**
   - Go to [GitHub.com](https://github.com) and create a new repository
   - Name it something like `portfolio-website` or `apurbo-portfolio`
   - Make it public so you can use free hosting

2. **Upload Your Code:**
   - Download all the files from this Figma Make project
   - Upload them to your GitHub repository using GitHub's web interface, or:
   - Use Git commands if you're familiar:
     ```bash
     git clone https://github.com/yourusername/portfolio-website.git
     cd portfolio-website
     # Copy all your files here
     git add .
     git commit -m "Initial portfolio commit"
     git push origin main
     ```

3. **Deploy with Vercel:**
   - Go to [Vercel.com](https://vercel.com)
   - Sign up with your GitHub account
   - Click "Import Project" and select your portfolio repository
   - Vercel will automatically detect it's a React project
   - Click "Deploy" - your site will be live in minutes!
   - You'll get a URL like: `your-portfolio.vercel.app`

### Option 2: Netlify

1. **Prepare your code** (same as step 1-2 above)
2. **Deploy with Netlify:**
   - Go to [Netlify.com](https://netlify.com)
   - Sign up with GitHub
   - Click "New site from Git"
   - Select your repository
   - Build settings should auto-detect:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

### Option 3: GitHub Pages

1. **Prepare your repository** (same as above)
2. **Setup GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Under "Source", select "GitHub Actions"
   - Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '16'
    - run: npm install
    - run: npm run build
    - uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## 🛠️ Making Future Changes

### Method 1: Direct GitHub Editing (Easiest)
1. Go to your repository on GitHub
2. Navigate to the file you want to edit
3. Click the pencil icon to edit
4. Make your changes
5. Scroll down, add a commit message, click "Commit changes"
6. Your site will automatically redeploy!

### Method 2: Local Development Setup
1. **Clone your repository locally:**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   - Open http://localhost:5173 to see your site
   - Changes will show up instantly as you edit

4. **Deploy changes:**
   ```bash
   git add .
   git commit -m "Updated portfolio content"
   git push origin main
   ```

## 📝 Common Changes You Might Want to Make

### Update Personal Information
- **Name/Title**: Edit `components/HeroSection.tsx`
- **Bio**: Edit the description text in `HeroSection.tsx`
- **Contact Info**: Update `components/ContactSection.tsx`

### Add New Projects
- Edit `components/PortfolioSection.tsx`
- Add new project objects to the `projects` array
- Include: title, description, tech stack, category, GitHub/live URLs

### Update Experience
- Edit `components/ExperienceSection.tsx`
- Add new experiences to the `experiences` array
- Update current role information

### Modify Skills
- Edit `components/SkillsSection.tsx`
- Add new technologies to the `skillCategories` arrays

### Update Resume
- Replace the resume PDF file
- Update the download link in `components/ResumeSection.tsx`

### Add Blog Posts
- Edit `components/BlogsSection.tsx`
- Add new posts to the `blogPosts` array

## 🎨 Customizing Colors & Theme

### Change Color Scheme
Edit `styles/globals.css` and modify the CSS variables:

```css
.dark {
  --background: #your-bg-color;
  --foreground: #your-text-color;
  --blue-500: #your-accent-color;
  /* etc... */
}
```

### Switch to Light Theme
In `App.tsx`, remove the `dark` class:
```tsx
<div className="min-h-screen bg-background"> // Remove 'dark' class
```

## 🔧 Adding New Features

### Google Analytics
1. Get your Google Analytics tracking ID
2. Add to your `index.html` head section:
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

### Custom Domain
- **Vercel**: Project Settings → Domains → Add your domain
- **Netlify**: Site Settings → Domain Management → Add custom domain
- **GitHub Pages**: Repository Settings → Pages → Custom domain

### Contact Form Backend
For a working contact form, you can use:
- **Netlify Forms** (if using Netlify)
- **Formspree** - Add to your form:
  ```html
  <form action="https://formspree.io/f/your-form-id" method="POST">
  ```
- **EmailJS** - Frontend-only email sending

## 📱 Mobile Optimization

Your portfolio is already mobile-responsive, but test on:
- Different screen sizes
- Various browsers
- Mobile devices

Use browser dev tools to test responsive design.

## 🔍 SEO Optimization

### Add Meta Tags
In your `index.html`:
```html
<meta name="description" content="Apurbo Barua - Software Engineer & AI/ML Enthusiast">
<meta name="keywords" content="software engineer, AI, machine learning, web development">
<meta property="og:title" content="Apurbo Barua - Portfolio">
<meta property="og:description" content="Computer Science student seeking internships">
<meta property="og:image" content="your-portfolio-screenshot.jpg">
```

### Add Structured Data
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Apurbo Barua",
  "jobTitle": "Computer Science Student",
  "url": "https://your-portfolio-url.com"
}
</script>
```

## ⚠️ Important Notes

- **Keep your API keys secure** - Never commit real API keys to public repositories
- **Regular backups** - GitHub serves as your backup, but keep local copies
- **Test before deploying** - Always test changes locally first
- **Monitor performance** - Use tools like Google PageSpeed Insights

## 🆘 Troubleshooting

### Build Errors
- Check console for specific error messages
- Ensure all imports are correct
- Verify Node.js version compatibility (use Node 16+)

### Deployment Issues
- Check build logs in your hosting platform
- Ensure all dependencies are in `package.json`
- Verify build commands are correct

### Style Issues
- Clear browser cache
- Check if CSS files are loading properly
- Verify Tailwind classes are correctly applied

## 📞 Getting Help

- **GitHub Issues**: Create issues in your repository for bug tracking
- **Documentation**: 
  - [Vercel Docs](https://vercel.com/docs)
  - [Netlify Docs](https://docs.netlify.com)
  - [React Docs](https://react.dev)
- **Community**: Stack Overflow, React community forums

---

**Happy coding! 🚀**

Your portfolio is now ready to showcase your amazing work to potential employers!
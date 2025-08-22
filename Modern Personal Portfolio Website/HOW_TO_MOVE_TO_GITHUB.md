# 🚀 How to Move Your Figma Make Project to GitHub

## Overview
Figma Make doesn't have direct drag-and-drop to GitHub, but there are several effective ways to transfer your project. Here are the best methods:

## Method 1: Manual File Transfer (Recommended)

### Step 1: Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it `apurbo-portfolio` (or your preferred name)
4. Choose "Public" (recommended for portfolios)
5. ✅ Check "Add a README file"
6. Click "Create repository"

### Step 2: Set Up Local Development Environment
```bash
# Clone your new repository
git clone https://github.com/yourusername/apurbo-portfolio.git
cd apurbo-portfolio

# Initialize as React project
npm create vite@latest . --template react-ts
# Answer "yes" to proceed and overwrite files

# Install dependencies we need
npm install
npm install motion/react lucide-react recharts
npm install react-slick react-responsive-masonry
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog
npm install @radix-ui/react-avatar @radix-ui/react-button
npm install @radix-ui/react-card @radix-ui/react-checkbox
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install @radix-ui/react-hover-card @radix-ui/react-label
npm install @radix-ui/react-popover @radix-ui/react-progress
npm install @radix-ui/react-radio-group @radix-ui/react-scroll-area
npm install @radix-ui/react-select @radix-ui/react-separator
npm install @radix-ui/react-sheet @radix-ui/react-slider
npm install @radix-ui/react-switch @radix-ui/react-tabs
npm install @radix-ui/react-textarea @radix-ui/react-toggle
npm install @radix-ui/react-tooltip
npm install sonner@2.0.3
npm install class-variance-authority clsx tailwind-merge
npm install @supabase/supabase-js
```

### Step 3: Copy Files from Figma Make

#### A. Copy the main files one by one:

**Copy App.tsx:**
```tsx
// Replace the contents of src/App.tsx with your Figma Make App.tsx
// (The content you showed above)
```

**Copy styles/globals.css:**
```css
/* Replace src/index.css with your globals.css content */
```

#### B. Create the folder structure and copy components:

```bash
# Create folder structure
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/utils/supabase
mkdir -p src/supabase/functions/server
mkdir -p src/pages
```

**Then copy each file:**
- Copy all files from `components/` folder
- Copy all files from `components/ui/` folder  
- Copy all files from `utils/supabase/` folder
- Copy all files from `supabase/functions/server/` folder
- Copy any other files you have

### Step 4: Update Import Paths
In your local project, you might need to update some import paths since Vite uses `src/` as the base:

```tsx
// Change this:
import { Header } from './components/Header';

// To this (if needed):
import { Header } from './src/components/Header';
```

### Step 5: Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Update tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Step 6: Create package.json Scripts
```json
{
  "name": "apurbo-portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  }
}
```

### Step 7: Test Locally
```bash
npm run dev
```
Visit `http://localhost:5173` to see if everything works!

### Step 8: Push to GitHub
```bash
git add .
git commit -m "Initial portfolio commit with Supabase integration"
git push origin main
```

---

## Method 2: Copy-Paste Approach (Faster)

### Quick Setup:
1. Create GitHub repo as above
2. Use GitHub's web interface to create files
3. Copy-paste each file content directly into GitHub

**Steps:**
1. In your GitHub repo, click "Create new file"
2. Name it `src/App.tsx`
3. Paste your App.tsx content
4. Commit the file
5. Repeat for each component file

---

## Method 3: GitHub Codespaces (Advanced)

1. In your GitHub repo, click "Code" → "Codespaces" → "Create codespace"
2. This gives you VS Code in the browser
3. Copy-paste your files directly
4. Use the terminal to install dependencies
5. Everything stays in sync with GitHub automatically

---

## Required Environment Variables

For deployment, you'll need these environment variables:

```env
VITE_SUPABASE_URL=https://hepqrygzofhelyfrqrpy.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhlcHFyeWd6b2ZoZWx5ZnJxcnB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4OTU4MTIsImV4cCI6MjA3MDQ3MTgxMn0.T2_MK_EiGVdWi0fBjW6riOL40FnF5xnFSRQKaS5TyGM
```

---

## Deployment Options

### Option 1: Vercel (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables in Vercel dashboard
4. Deploy!

### Option 2: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub repo
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables
6. Deploy!

### Option 3: GitHub Pages
1. In your repo settings, go to "Pages"
2. Source: "GitHub Actions"
3. Create `.github/workflows/deploy.yml`:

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
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build
      run: npm run build
      env:
        VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
        VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
        
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

---

## Troubleshooting Common Issues

### Import Errors
If you get import errors, check:
- File paths are correct
- All dependencies are installed
- TypeScript files have proper extensions (.tsx)

### Build Errors
- Make sure all environment variables are set
- Check for any missing dependencies
- Verify all component imports are correct

### Supabase Connection Issues
- Verify your Supabase URL and API key
- Check CORS settings in Supabase dashboard
- Ensure environment variables are properly set

---

## File Checklist

Make sure you copy these essential files:

- ✅ App.tsx
- ✅ styles/globals.css
- ✅ All component files (.tsx)
- ✅ All UI components
- ✅ Supabase configuration files
- ✅ Package.json dependencies
- ✅ Any additional utility files

---

## Next Steps After GitHub Setup

1. **Set up CI/CD** with GitHub Actions
2. **Add a custom domain** (if desired)
3. **Enable analytics** (Google Analytics, etc.)
4. **Set up monitoring** with services like Sentry
5. **Add SEO optimization** with meta tags
6. **Configure performance monitoring**

## Need Help?

If you run into issues:
1. Check the browser console for errors
2. Verify all files are copied correctly
3. Make sure dependencies match your Figma Make setup
4. Test locally before deploying

Your portfolio is ready to go live! 🚀
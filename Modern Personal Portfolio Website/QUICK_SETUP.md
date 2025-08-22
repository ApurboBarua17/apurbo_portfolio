# ⚡ Quick Setup Script

## One-Command Setup

Copy and paste this into your terminal after cloning your GitHub repo:

```bash
# Navigate to your project directory
cd apurbo-portfolio

# Install all dependencies
npm install motion lucide-react recharts react-slick react-responsive-masonry @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-sheet @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-textarea @radix-ui/react-toggle @radix-ui/react-tooltip sonner@2.0.3 class-variance-authority clsx tailwind-merge @supabase/supabase-js

# Install dev dependencies
npm install -D @types/react-slick tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Start development server
npm run dev
```

## Manual File Copy Checklist

After setting up the project, copy these files from Figma Make:

### 🔹 Essential Files (Copy First)
- [ ] `App.tsx` → `src/App.tsx`
- [ ] `styles/globals.css` → `src/index.css`
- [ ] `package.json` dependencies

### 🔹 Components Directory
Copy each file from `components/` to `src/components/`:
- [ ] `Header.tsx`
- [ ] `HeroSection.tsx`
- [ ] `PortfolioSection.tsx`
- [ ] `ExperienceSection.tsx`
- [ ] `SkillsSection.tsx`
- [ ] `BlogsSection.tsx`
- [ ] `ResumeSection.tsx`
- [ ] `ContactSection.tsx`
- [ ] `Footer.tsx`
- [ ] `ParticleBackground.tsx`

### 🔹 UI Components Directory
Copy each file from `components/ui/` to `src/components/ui/`:
- [ ] `button.tsx`
- [ ] `card.tsx`
- [ ] `input.tsx`
- [ ] `textarea.tsx`
- [ ] `label.tsx`
- [ ] `badge.tsx`
- [ ] `progress.tsx`
- [ ] `tabs.tsx`
- [ ] All other UI components...

### 🔹 Utility Files
- [ ] `utils/supabase/client.tsx` → `src/utils/supabase/client.tsx`
- [ ] `utils/supabase/info.tsx` → `src/utils/supabase/info.tsx`

### 🔹 Supabase Backend
- [ ] `supabase/functions/server/index.tsx` → `src/supabase/functions/server/index.tsx`
- [ ] `supabase/functions/server/kv_store.tsx` → `src/supabase/functions/server/kv_store.tsx`

## Environment Variables

Create `.env.local` file:
```env
VITE_SUPABASE_URL=https://hepqrygzofhelyfrqrpy.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhlcHFyeWd6b2ZoZWx5ZnJxcnB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4OTU4MTIsImV4cCI6MjA3MDQ3MTgxMn0.T2_MK_EiGVdWi0fBjW6riOL40FnF5xnFSRQKaS5TyGM
```

## Test Everything Works

```bash
npm run dev
```

Visit `http://localhost:5173` - your portfolio should be running!

## Deploy Commands

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### GitHub Pages
Commit and push - GitHub Actions will handle deployment.

---

## 🚨 Common Issues & Fixes

**Import errors?**
```bash
# Make sure all imports start with 'src/'
# Example: import { Header } from 'src/components/Header'
```

**Tailwind not working?**
```bash
# Check your tailwind.config.js content path:
content: ["./src/**/*.{js,ts,jsx,tsx}"]
```

**Build failing?**
```bash
# Check all environment variables are set
# Verify all files copied correctly
npm run build --verbose
```

Ready to launch! 🚀
# 🚀 GitHub & Supabase Integration Guide

## Overview
Your portfolio is already configured with Supabase! Here's how to connect everything together and deploy to GitHub.

## 📋 Prerequisites
- GitHub account
- Supabase account (you already have a project set up)
- Node.js and npm installed locally

## 🔧 Your Current Supabase Setup

✅ **Already Configured:**
- Supabase Project ID: `hepqrygzofhelyfrqrpy`
- Public Anon Key: Already set up
- Hono server running at `/supabase/functions/server/`
- Key-value store utilities ready

## 🌐 GitHub Repository Setup

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `apurbo-portfolio` or `my-portfolio`
3. Make it public (recommended for portfolio sites)
4. Don't initialize with README (we'll push existing code)

### Step 2: Connect Local Code to GitHub
```bash
# Navigate to your project directory
cd your-portfolio-directory

# Initialize git (if not already done)
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial portfolio commit with Supabase integration"

# Add GitHub remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/your-portfolio.git

# Push to GitHub
git push -u origin main
```

## 🗄️ Supabase Database Setup

### Step 3: Configure Your Supabase Database
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Open your project: `hepqrygzofhelyfrqrpy`
3. The key-value store table `kv_store_c30ebdae` should already exist

### Step 4: Optional - Create Additional Tables
If you want structured data (recommended), you can create these tables in the Supabase SQL Editor:

```sql
-- Contact form submissions
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Portfolio projects
CREATE TABLE portfolio_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  tech_stack TEXT[] NOT NULL,
  github_url TEXT,
  live_url TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Visitor analytics
CREATE TABLE page_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  page TEXT NOT NULL,
  user_agent TEXT,
  ip_address INET,
  referrer TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Vercel will auto-detect it's a React app
4. Deploy with default settings
5. Your portfolio will be live at `https://your-repo-name.vercel.app`

### Option 2: Netlify
1. Go to [Netlify](https://netlify.com)
2. Connect your GitHub repository
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy

### Option 3: GitHub Pages
1. In your GitHub repo, go to Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` or create a `gh-pages` branch
4. You'll need to add a build workflow for React apps

## 🔗 Environment Variables

For production deployment, you'll need to set these environment variables in your hosting platform:

```
SUPABASE_URL=https://hepqrygzofhelyfrqrpy.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhlcHFyeWd6b2ZoZWx5ZnJxcnB5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4OTU4MTIsImV4cCI6MjA3MDQ3MTgxMn0.T2_MK_EiGVdWi0fBjW6riOL40FnF5xnFSRQKaS5TyGM
SUPABASE_SERVICE_ROLE_KEY=(get this from your Supabase dashboard)
```

### Getting Service Role Key:
1. Go to Supabase Dashboard → Settings → API
2. Copy the `service_role` key (keep this secret!)

## 🛠️ Adding Backend Functionality

Your Supabase server is already set up! Here are the endpoints you can add:

### Contact Form Endpoint
```typescript
// Add to /supabase/functions/server/index.tsx
app.post("/make-server-c30ebdae/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, message } = body;
    
    // Store in key-value store
    const submissionId = crypto.randomUUID();
    await kv.set(`contact:${submissionId}`, {
      name,
      email,
      message,
      timestamp: new Date().toISOString()
    });
    
    return c.json({ success: true, id: submissionId });
  } catch (error) {
    console.log("Contact form error:", error);
    return c.json({ error: "Failed to submit" }, 500);
  }
});
```

### Analytics Endpoint
```typescript
app.post("/make-server-c30ebdae/analytics", async (c) => {
  try {
    const body = await c.req.json();
    const { page, referrer } = body;
    
    const viewId = crypto.randomUUID();
    await kv.set(`view:${viewId}`, {
      page,
      referrer,
      timestamp: new Date().toISOString(),
      userAgent: c.req.header("User-Agent")
    });
    
    return c.json({ success: true });
  } catch (error) {
    console.log("Analytics error:", error);
    return c.json({ error: "Failed to track" }, 500);
  }
});
```

## 📱 Frontend Integration

Your frontend can now call these endpoints:

```typescript
// In your React components
const submitContact = async (formData) => {
  const response = await fetch(
    `https://hepqrygzofhelyfrqrpy.supabase.co/functions/v1/make-server-c30ebdae/contact`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(formData)
    }
  );
  
  return response.json();
};
```

## 🎯 Next Steps

1. **Deploy to GitHub** ✅
2. **Choose hosting platform** (Vercel recommended)
3. **Set environment variables**
4. **Test Supabase connection**
5. **Add backend endpoints as needed**
6. **Update contact form to use real backend**

## 🔍 Monitoring & Analytics

- **Supabase Dashboard**: Monitor database usage
- **Vercel Analytics**: Track website performance
- **GitHub Actions**: Set up CI/CD if needed

## 🆘 Troubleshooting

### Common Issues:
1. **CORS errors**: Make sure your domain is added to Supabase allowed origins
2. **Environment variables**: Double-check they're set correctly in your hosting platform
3. **Build failures**: Ensure all dependencies are in `package.json`

### Getting Help:
- Supabase Docs: https://supabase.com/docs
- Vercel Docs: https://vercel.com/docs
- GitHub Pages: https://pages.github.com

Your portfolio is ready to go live! 🚀
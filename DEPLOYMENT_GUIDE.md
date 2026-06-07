# YieldMetrics Deployment Guide - Vercel

## ✅ Pre-Deployment Checklist

- [x] Supabase database table created
- [x] `.env` file has correct Supabase URL & API key
- [x] Application tested locally
- [ ] Code pushed to GitHub
- [ ] Deployed on Vercel
- [ ] Environment variables configured

---

## 🚀 Step-by-Step Deployment

### Step 1: Push Code to GitHub

#### 1a. Initialize Git (if not already done)
```bash
cd C:\Users\Vishal\Desktop\yieldmetrics
git init
git add .
git commit -m "Initial commit: YieldMetrics with Rupee support"
```

#### 1b. Create GitHub Repo
1. Go to https://github.com/new
2. Create repo named: `yieldmetrics`
3. Copy the remote URL (looks like: `https://github.com/YOUR-USERNAME/yieldmetrics.git`)

#### 1c. Push to GitHub
```bash
git remote add origin https://github.com/YOUR-USERNAME/yieldmetrics.git
git branch -M main
git push -u origin main
```

---

### Step 2: Deploy on Vercel

#### 2a. Connect Vercel to GitHub
1. Go to https://vercel.com/new
2. Sign up with GitHub (click "Continue with GitHub")
3. Authorize Vercel to access your GitHub repos

#### 2b. Import YieldMetrics Project
1. Click **"Import Project"**
2. Paste GitHub repo URL: `https://github.com/YOUR-USERNAME/yieldmetrics.git`
3. Click **"Continue"**

#### 2c. Configure Build Settings
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

(Vercel auto-detects these, so just verify)

#### 2d. Add Environment Variables
Click **"Environment Variables"** and add:

```
VITE_SUPABASE_URL = https://bwxbeanumejdrcfagyxa.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3eGJlYW51bWVqZHJjZmFneXhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3NTQ0MzksImV4cCI6MjA5NjMzMDQzOX0.kBRh7yj_q84hWKo5qGuep4XBK2ASu4h2TKTKj3nTZmc
```

#### 2e. Deploy!
Click **"Deploy"** button and wait ~2-3 minutes ⏳

---

### Step 3: Your Live URL

After deployment, Vercel gives you a URL like:
```
https://yieldmetrics-xxxxx.vercel.app
```

✅ **Share this link and your app is LIVE!**

---

## 🔧 Troubleshooting

### Issue: "Cannot find module" error
**Solution**: Make sure all dependencies installed locally:
```bash
npm install
```

### Issue: API still returning 404
**Solution**: Check environment variables in Vercel dashboard:
- Project → Settings → Environment Variables
- Verify both URLs are correct (no `/rest/v1/` at end)

### Issue: Supabase queries fail
**Solution**: Check Supabase SQL Editor:
- Verify `transactions` table exists
- Check Row Level Security (RLS) policies if enabled

---

## 📋 Final Checklist

- [ ] GitHub repo created with all code
- [ ] Vercel project deployed
- [ ] Environment variables set in Vercel
- [ ] Live URL working
- [ ] Transactions showing on dashboard
- [ ] Add Transaction button works
- [ ] Delete button works

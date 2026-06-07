# API Error Fix - YieldMetrics

## 🔴 Problem
API is failing with CORS errors because `.env` file has **placeholder credentials** instead of real Supabase credentials.

## ✅ Solution

### Step 1: Create Supabase Project
1. Go to https://supabase.com
2. Click **"Start your project"** (free tier is fine)
3. Sign up with email or GitHub
4. Create a new project
5. Wait for project to initialize (takes ~2 minutes)

### Step 2: Get Your Credentials
1. In Supabase dashboard, go to **Settings → API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **Anon Key** (long string starting with `eyJ...`)

### Step 3: Update `.env` File
Open `C:\Users\Vishal\Desktop\yieldmetrics\.env` and replace:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

With your **actual** credentials from Supabase:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

### Step 4: Restart Dev Server
1. Stop the dev server (Ctrl+C in terminal)
2. Run: `npm run dev`
3. Open http://localhost:5173

### Step 5: Create Database (One-time)
1. In Supabase, go to **SQL Editor**
2. Click **New Query**
3. Copy-paste the SQL from [SUPABASE_SETUP.md](SUPABASE_SETUP.md)
4. Click **Run**

✅ API will now work! Add transactions in ₹ (Rupees)

---

## 📝 Currency Changes Made
- ✅ All amounts now display in **₹ (Indian Rupees)**
- ✅ Sample data converted: $1500 → ₹125,000
- ✅ Format examples:
  - Grocery: ₹850 (was $85.50)
  - Rent: ₹50,000 (was $1200)
  - Apple Stock: ₹125,000 (was $1500)

# YieldMetrics – Supabase Setup & SQL Schema

## 🗄️ Supabase Configuration

### Step 1: Create Supabase Account
1. Visit https://supabase.com
2. Click "Start your project"
3. Sign up with email or GitHub
4. Create a new project (free tier is fine for hackathon)
5. Copy the **Project URL** and **Anon Key**

### Step 2: Update .env File
Edit `C:\Users\Vishal\Desktop\yieldmetrics\.env`:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFz...
```

Replace `your-project-id` and the entire Anon Key with your actual credentials from Supabase dashboard.

---

## 📊 Database Schema

### Complete SQL to Copy-Paste into Supabase SQL Editor:

```sql
-- ============================================================================
-- TRANSACTIONS TABLE - Core data storage for all financial transactions
-- ============================================================================
CREATE TABLE transactions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  description TEXT NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  type VARCHAR(50) NOT NULL CHECK (type IN ('expense', 'investment')),
  category VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  current_value DECIMAL(12, 2) DEFAULT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create indexes for query performance
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_transactions_category ON transactions(category);

-- ============================================================================
-- INSERT SAMPLE DATA FOR TESTING
-- ============================================================================
INSERT INTO transactions (description, amount, type, category, date)
VALUES
  ('Apple Stock Purchase', 1500.00, 'investment', 'Stocks', '2024-01-15'),
  ('Grocery Shopping', 85.50, 'expense', 'Food', '2024-02-01'),
  ('Tesla Stock Purchase', 2500.00, 'investment', 'Stocks', '2024-02-10'),
  ('Monthly Rent', 1200.00, 'expense', 'Utilities', '2024-02-15'),
  ('Coffee Shop', 5.50, 'expense', 'Food', '2024-02-16'),
  ('Mutual Fund Investment', 3000.00, 'investment', 'Mutual Funds', '2024-02-20'),
  ('Uber Ride', 22.30, 'expense', 'Transportation', '2024-02-21'),
  ('Netflix Subscription', 15.99, 'expense', 'Entertainment', '2024-02-22');

-- ============================================================================
-- ROW LEVEL SECURITY (Optional - Enable for Multi-User Support)
-- ============================================================================
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only read their own transactions
CREATE POLICY "Users can read their own transactions" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

-- Policy: Users can insert their own transactions
CREATE POLICY "Users can insert their own transactions" ON transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own transactions
CREATE POLICY "Users can update their own transactions" ON transactions
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Users can delete their own transactions
CREATE POLICY "Users can delete their own transactions" ON transactions
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================================================
-- VIEWS FOR ANALYTICS (Optional - For Dashboard Queries)
-- ============================================================================
CREATE VIEW expense_summary AS
SELECT 
  category,
  COUNT(*) as count,
  SUM(amount) as total,
  AVG(amount) as average,
  DATE_TRUNC('month', date) as month
FROM transactions
WHERE type = 'expense' AND user_id IS NOT NULL
GROUP BY category, DATE_TRUNC('month', date);

CREATE VIEW investment_summary AS
SELECT 
  category,
  COUNT(*) as count,
  SUM(amount) as total,
  AVG(amount) as average,
  DATE_TRUNC('month', date) as month
FROM transactions
WHERE type = 'investment' AND user_id IS NOT NULL
GROUP BY category, DATE_TRUNC('month', date);

-- ============================================================================
-- FUNCTIONS FOR CALCULATIONS (Optional - Server-Side Logic)
-- ============================================================================
-- Calculate total expenses for a user
CREATE OR REPLACE FUNCTION calculate_total_expenses(p_user_id UUID)
RETURNS DECIMAL AS $$
BEGIN
  RETURN COALESCE(SUM(amount), 0)
  FROM transactions
  WHERE type = 'expense' AND user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Calculate total investments for a user
CREATE OR REPLACE FUNCTION calculate_total_investments(p_user_id UUID)
RETURNS DECIMAL AS $$
BEGIN
  RETURN COALESCE(SUM(amount), 0)
  FROM transactions
  WHERE type = 'investment' AND user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- SCHEMA EXPLANATION FOR EDUCATIONAL PURPOSES
-- ============================================================================
/*
TABLE: transactions

COLUMNS:
--------
id (BIGINT)
  - Auto-incrementing primary key
  - Uniquely identifies each transaction
  - Generated automatically by database

description (TEXT)
  - What the transaction is for ("Apple Stock Purchase")
  - No length limit, stores any financial description
  - Demonstrates: Text data type, string storage

amount (DECIMAL(12, 2))
  - Financial amount with 2 decimal places
  - 12 total digits (10 before decimal, 2 after)
  - Example: 1500.00, 85.50
  - Demonstrates: Numeric precision, avoiding floating-point errors

type (VARCHAR(50))
  - Either 'expense' or 'investment'
  - CHECK constraint ensures only valid values
  - Demonstrates: Data validation at database level

category (VARCHAR(100))
  - Food, Transportation, Stocks, Bonds, etc.
  - Allows filtering and analytics by category
  - Demonstrates: Categorical data organization

date (DATE)
  - When transaction occurred (YYYY-MM-DD format)
  - Enables time-series analysis
  - Demonstrates: Temporal data, sorting

current_value (DECIMAL(12, 2))
  - For investments: current market value (nullable)
  - Allows calculating gains/losses
  - Demonstrates: NULL handling for optional data

user_id (UUID)
  - Links transaction to authenticated user
  - References auth.users table (Supabase auth)
  - Optional for demo mode (NULL if not authenticated)
  - Demonstrates: Foreign key relationships, multi-user support

created_at / updated_at (TIMESTAMP)
  - Automatic timestamps for audit trail
  - created_at: immutable (set at insert)
  - updated_at: mutable (changes on update)
  - Demonstrates: Temporal tracking, audit logging

INDEXES:
--------
Indexes speed up queries by pre-organizing data:
- idx_transactions_user_id: Fast filtering by user
- idx_transactions_type: Fast filtering by expense/investment
- idx_transactions_date: Fast sorting by date
- idx_transactions_category: Fast grouping by category

ROW LEVEL SECURITY (RLS):
------------------------
Policies ensure users can ONLY see their own data:
- SELECT: Can read own transactions
- INSERT: Can add own transactions
- UPDATE: Can modify own transactions
- DELETE: Can remove own transactions

This is CRITICAL for production multi-user apps.

VIEWS:
------
Pre-computed queries for dashboard analytics:
- expense_summary: Groups expenses by category and month
- investment_summary: Groups investments by category and month

Allows dashboard to run fast aggregations without processing all rows.
*/
```

---

## 🔑 API Configuration in Code

### How the App Connects (No Hardcoding):

**File: `src/supabaseClient.js`**

```javascript
import { createClient } from '@supabase/supabase-js'

// ✅ DYNAMIC: Pulled from .env variables at runtime
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Create client with environment variables
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ✅ WORKS WITH ANY IP ADDRESS - Not hardcoded localhost
// If you need: https://192.168.1.100:3000
// Just update .env and it automatically works!
```

### Example API Calls:

**Fetch all transactions:**
```javascript
const { data, error } = await supabase
  .from('transactions')
  .select('*')
  .order('created_at', { ascending: false })
```

**Add new transaction:**
```javascript
const { data, error } = await supabase
  .from('transactions')
  .insert([{ description: 'Coffee', amount: 5.50, type: 'expense', category: 'Food', date: '2024-02-22' }])
  .select()
```

**Delete transaction:**
```javascript
const { error } = await supabase
  .from('transactions')
  .delete()
  .eq('id', 123)
```

---

## 🧪 Testing the Database

### In Supabase Dashboard (SQL Editor):

**Query all transactions:**
```sql
SELECT * FROM transactions ORDER BY created_at DESC;
```

**Get expense summary:**
```sql
SELECT 
  category,
  SUM(amount) as total,
  COUNT(*) as count
FROM transactions
WHERE type = 'expense'
GROUP BY category;
```

**Get investment summary:**
```sql
SELECT 
  category,
  SUM(amount) as total,
  COUNT(*) as count
FROM transactions
WHERE type = 'investment'
GROUP BY category;
```

**Calculate portfolio ROI:**
```sql
SELECT 
  SUM(amount) as total_invested,
  SUM(current_value) as current_value,
  (SUM(current_value) - SUM(amount)) / SUM(amount) * 100 as roi_percentage
FROM transactions
WHERE type = 'investment';
```

---

## 🚀 Production Deployment

### Before Going Live:

1. **Enable Authentication** (Supabase Auth)
   - Set up email/password signup
   - Update RLS policies to use `auth.uid()`

2. **Enable SSL** (automatically done by Supabase)

3. **Set Environment Variables** in hosting platform:
   - Vercel: Project Settings → Environment Variables
   - Netlify: Build & Deploy → Environment
   - Docker: Pass as `--env` flags

4. **Backup Database** (Supabase does this automatically)

5. **Monitor Performance** (Supabase Analytics tab)

---

## ❓ FAQ

**Q: Can I use the demo data without Supabase?**
A: Yes! App has fallback data. Just don't call Supabase and use local state.

**Q: Is the free Supabase tier enough for a hackathon?**
A: Yes, plenty of rows and bandwidth.

**Q: How do I prevent SQL injection?**
A: Supabase JS client uses parameterized queries. Never concat strings.

**Q: Can I export data from Supabase?**
A: Yes, from Table Settings → Export → CSV/JSON

---

**Database ready! 🎉**

Next: Run `npm run dev` to see the app connect to your database.

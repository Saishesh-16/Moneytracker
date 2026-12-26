# 📸 Visual Setup Guide

## 🎯 Complete Visual Walkthrough

This guide shows you EXACTLY what to click and where to look during setup.

---

## Part 1: Supabase Account Setup

### Step 1.1: Visit Supabase
```
🌐 Browser → https://supabase.com
```

**What you'll see:**
- Green "Start your project" button
- "Sign in" link (if you have account)

**What to click:**
→ Click **"Start your project"** (green button)

---

### Step 1.2: Sign Up
```
✉️ Choose sign up method
```

**You'll see options:**
- 🐙 Continue with GitHub
- ✉️ Continue with Email

**What to do:**
→ Choose **GitHub** (recommended) or **Email**
→ Follow the sign up flow
→ Verify your email if needed

---

### Step 1.3: Create Organization
```
🏢 First-time setup
```

**You'll see:**
- "Create an organization" form
- Organization name input

**What to enter:**
→ Organization name: `Your Name` or `Personal`
→ Click **"Create organization"**

---

### Step 1.4: Create New Project
```
➕ New Project Setup
```

**You'll see a form with:**

```
┌─────────────────────────────────────┐
│ Project name:                       │
│ [money-tracker            ]         │
│                                     │
│ Database Password:                  │
│ [••••••••••••••••••      ] 🔄       │
│                                     │
│ Region:                             │
│ [Southeast Asia (Singapore) ▼]     │
│                                     │
│ Pricing Plan: Free                  │
│                                     │
│        [Create new project]         │
└─────────────────────────────────────┘
```

**What to do:**
1. → Name: `money-tracker` (or anything you like)
2. → Password: Click 🔄 to generate OR create your own
3. → **⚠️ SAVE THIS PASSWORD SOMEWHERE SAFE**
4. → Region: Choose closest to you
   - 🇸🇬 Southeast Asia (Singapore)
   - 🇺🇸 US East (N. Virginia)
   - 🇪🇺 Europe (Frankfurt)
5. → Click **"Create new project"**

---

### Step 1.5: Wait for Setup
```
⏳ Building your project...
```

**You'll see:**
```
┌─────────────────────────────────────┐
│  🏗️ Setting up your project         │
│                                     │
│  Setting up database...      ✓     │
│  Generating API credentials... ✓     │
│  Creating storage buckets...   ⏳   │
│                                     │
│  This usually takes 2-3 minutes    │
└─────────────────────────────────────┘
```

**What to do:**
→ Wait 2-3 minutes
→ ☕ Grab a coffee
→ When done, you'll see your project dashboard

---

## Part 2: Database Setup

### Step 2.1: Open SQL Editor
```
🗄️ Left sidebar → SQL Editor
```

**What you'll see:**
```
Left Sidebar:
┌──────────────────┐
│ 🏠 Home          │
│ 📊 Table Editor  │
│ 🔧 SQL Editor    │ ← CLICK THIS
│ 📡 Database      │
│ ⚙️ Settings      │
└──────────────────┘
```

**What to do:**
→ Click **"SQL Editor"** in left sidebar

---

### Step 2.2: Create New Query
```
➕ New query
```

**You'll see:**
```
Top right corner:
[🔍 Search] [Templates ▼] [+ New query]
                           ↑ CLICK THIS
```

**What to do:**
→ Click **"+ New query"** button
→ A blank SQL editor opens

---

### Step 2.3: Copy & Paste SQL Schema
```
📄 Open supabase-setup.sql
```

**On your computer:**

**Windows:**
```
1. Open File Explorer
2. Navigate to: money tracker folder
3. Find: supabase-setup.sql
4. Right-click → Open with → Notepad
5. Press Ctrl+A (select all)
6. Press Ctrl+C (copy)
```

**Mac:**
```
1. Open Finder
2. Navigate to: money tracker folder
3. Find: supabase-setup.sql
4. Right-click → Open with → TextEdit
5. Press Cmd+A (select all)
6. Press Cmd+C (copy)
```

**In Supabase SQL Editor:**
```
1. Click in the editor area
2. Press Ctrl+V (Windows) or Cmd+V (Mac)
3. You should see ~150 lines of SQL code
```

---

### Step 2.4: Run the SQL
```
▶️ Run the query
```

**You'll see:**
```
Bottom right corner:
[Cancel] [Run]
          ↑ CLICK THIS
Or press Ctrl+Enter (Cmd+Enter on Mac)
```

**What happens:**
```
✅ Success. No rows returned
```

**If you see errors:**
❌ Check you copied ALL the SQL
❌ Make sure you're in the right project

---

### Step 2.5: Verify Tables Created
```
✓ Check Table Editor
```

**What to do:**
→ Click **"Table Editor"** in left sidebar

**You should see these tables:**
```
Tables:
├── 👤 users
├── ⚙️ user_settings
├── 👨‍👩‍👧 family_money
├── 💰 receivables
└── 💼 salary_givings
```

**Click on each table - you should see:**
- Column names (id, user_id, person, amount, etc.)
- Empty rows (no data yet)

**If tables are there:** ✅ Success!
**If tables are missing:** ❌ Re-run the SQL

---

## Part 3: Get Your Credentials

### Step 3.1: Open Settings
```
⚙️ Settings → API
```

**What to do:**
1. → Click **gear icon** ⚙️ in left sidebar
2. → Click **"Settings"** at bottom of sidebar
3. → Click **"API"** in the settings menu

---

### Step 3.2: Copy Project URL
```
🔗 Project URL
```

**You'll see:**
```
┌─────────────────────────────────────┐
│ Project URL                         │
│ ┌─────────────────────────────────┐ │
│ │ https://abc123xyz.supabase.co   │ │
│ └─────────────────────────────────┘ │
│                            [Copy]   │
└─────────────────────────────────────┘
```

**What to do:**
→ Click **"Copy"** button
→ Paste it somewhere safe (Notepad, Notes app)

**Example URL:**
```
https://xyzabcdef123.supabase.co
```

---

### Step 3.3: Copy anon Key
```
🔑 Project API keys
```

**Scroll down, you'll see:**
```
┌─────────────────────────────────────┐
│ Project API keys                    │
│                                     │
│ anon public                         │
│ ┌─────────────────────────────────┐ │
│ │ eyJhbGciOiJIUzI1NiIsInR5cCI...  │ │
│ └─────────────────────────────────┘ │
│                            [Copy]   │
│                                     │
│ service_role secret                 │
│ (don't copy this one!)              │
└─────────────────────────────────────┘
```

**What to do:**
→ Find **"anon public"** section (NOT service_role)
→ Click **"Copy"** button
→ Paste it somewhere safe

**Example anon key:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZjEyMyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjk4MjM0NTY3LCJleHAiOjIwMTM4MTA1Njd9.ABC123xyz
```

**⚠️ IMPORTANT:**
- ✅ Copy **anon public** key
- ❌ DO NOT copy **service_role** key

---

## Part 4: Update Your Code

### Step 4.1: Open config.js
```
📝 Edit config.js
```

**VS Code (if you have it):**
```
1. Open VS Code
2. File → Open Folder
3. Select: money tracker folder
4. Click: config.js in sidebar
```

**Without VS Code:**
```
1. Open File Explorer / Finder
2. Find: config.js
3. Right-click → Open with → Notepad / TextEdit
```

---

### Step 4.2: Update Credentials
```
🔑 Replace placeholder values
```

**You'll see this:**
```javascript
const SUPABASE_CONFIG = {
  url: 'YOUR_SUPABASE_URL_HERE',
  anonKey: 'YOUR_SUPABASE_ANON_KEY_HERE'
};
```

**Change to:**
```javascript
const SUPABASE_CONFIG = {
  url: 'https://xyzabcdef123.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
```

**⚠️ Replace with YOUR actual values!**

**Before:**
```javascript
❌ url: 'YOUR_SUPABASE_URL_HERE'
```

**After:**
```javascript
✅ url: 'https://xyzabcdef123.supabase.co'
```

---

### Step 4.3: Save the File
```
💾 Save changes
```

**What to do:**
→ Press **Ctrl+S** (Windows) or **Cmd+S** (Mac)
→ Close the editor

**Verify it saved:**
→ Reopen config.js
→ Check your URL and key are there

---

## Part 5: Deploy to Vercel

### Step 5.1: Stage Your Changes
```
📦 Git add
```

**Open terminal/command prompt:**

**Windows:**
```
1. Press Win+R
2. Type: cmd
3. Press Enter
4. Type: cd "C:\Users\ksais\OneDrive\Desktop\SAISHESH KESARI\money tracker"
5. Press Enter
```

**Mac:**
```
1. Open Terminal
2. Type: cd /path/to/money-tracker
3. Press Enter
```

**Run these commands:**
```bash
git add .
```

**What you'll see:**
```
(Nothing - that's good!)
```

---

### Step 5.2: Commit Changes
```
💬 Git commit
```

**Run:**
```bash
git commit -m "Add Supabase database integration"
```

**What you'll see:**
```
[main abc1234] Add Supabase database integration
 11 files changed, 500 insertions(+)
 create mode 100644 config.js
 create mode 100644 db.js
 create mode 100644 index-db.html
 create mode 100644 supabase-setup.sql
 ...
```

---

### Step 5.3: Push to GitHub
```
🚀 Git push
```

**Run:**
```bash
git push
```

**What you'll see:**
```
Enumerating objects: 15, done.
Counting objects: 100% (15/15), done.
Delta compression using up to 8 threads
Compressing objects: 100% (10/10), done.
Writing objects: 100% (11/11), 25.3 KiB | 2.5 MiB/s, done.
Total 11 (delta 4), reused 0 (delta 0)
To https://github.com/yourusername/money-tracker.git
   abc1234..def5678  main -> main
```

---

### Step 5.4: Vercel Auto-Deploys
```
⏳ Wait for deployment
```

**What happens:**
1. Vercel detects your push
2. Starts building
3. Deploys in ~1-2 minutes

**Check status:**
→ Go to https://vercel.com/dashboard
→ Click your project
→ See "Building..." then "Ready"

---

## Part 6: Test Your App

### Step 6.1: Open Your Site
```
🌐 Visit your deployed app
```

**Your URL looks like:**
```
https://money-tracker-username.vercel.app/index-db.html
```

**What to do:**
→ Open your site URL in browser
→ Add `/index-db.html` at the end

---

### Step 6.2: Check Sync Status
```
✅ Look at header
```

**What you should see:**
```
┌─────────────────────────────────────┐
│ ₹ Money Tracker                     │
│                                     │
│ ✅ All synced  [⬇ Export] [🔄 Sync]│
│      ↑ SHOULD SAY THIS              │
└─────────────────────────────────────┘
```

**If you see:**
- ✅ **"All synced"** → Perfect! Database connected!
- ❌ **"DB not configured"** → Check config.js
- ❌ **"Init failed"** → Check SQL schema ran

---

### Step 6.3: Test Adding Entry
```
➕ Add a test entry
```

**What to do:**
1. → Click **"+ Add Receivable"**
2. → Enter:
   - Person: "Test Person"
   - Amount: 1000
   - Due Date: (pick any date)
3. → Click **"Save"**

**What you should see:**
```
✅ Receivable saved
```

---

### Step 6.4: Test Persistence
```
🔄 Refresh the page
```

**What to do:**
→ Press **F5** or **Ctrl+R** (refresh)
→ Wait for page to reload

**What you should see:**
→ Your test entry is still there!
→ Header shows "✅ All synced"

**If entry disappeared:**
❌ Data not saving - check console (F12)

---

### Step 6.5: Verify in Supabase
```
📊 Check database
```

**What to do:**
1. → Go back to Supabase Dashboard
2. → Click **"Table Editor"**
3. → Click **"receivables"** table

**What you should see:**
```
┌────────────────────────────────────────┐
│ receivables                            │
├────────────────────────────────────────┤
│ id    │ person      │ amount │ ...    │
├───────┼─────────────┼────────┼────────┤
│ uuid  │ Test Person │ 1000   │ ...    │
└────────────────────────────────────────┘
     ↑ Your test entry should be here!
```

**If you see your entry:**
✅ **SUCCESS!** Database is working!

---

## Part 7: Final Checks

### Checklist ✅

```
Database Setup:
├── ✅ Supabase account created
├── ✅ Project created
├── ✅ SQL schema executed
├── ✅ Tables visible in Table Editor
└── ✅ Credentials copied

Code Configuration:
├── ✅ config.js updated with real values
├── ✅ No placeholder text remaining
└── ✅ File saved

Deployment:
├── ✅ Changes committed to git
├── ✅ Pushed to GitHub
├── ✅ Vercel deployed successfully
└── ✅ Site accessible

App Testing:
├── ✅ Site loads without errors
├── ✅ Header shows "✅ All synced"
├── ✅ Can add entries
├── ✅ Data persists after refresh
├── ✅ Data visible in Supabase
└── ✅ No console errors (F12)
```

---

## 🎉 You Did It!

**Your money tracker now has:**
- ✅ Permanent cloud storage
- ✅ Multi-device access
- ✅ Automatic backups
- ✅ Real-time sync

**Next steps:**
1. Delete your test entry (if you want)
2. Start using the app normally
3. Your data is now safe forever! 💰☁️

---

## 🆘 Troubleshooting Visuals

### Problem: "DB not configured"
```
Header shows:
┌─────────────────────────────────────┐
│ ❌ DB not configured                │
└─────────────────────────────────────┘
```

**Fix:**
1. Check config.js has real values (not placeholders)
2. Make sure you saved config.js
3. Re-deploy (git add, commit, push)

---

### Problem: "Init failed"
```
Header shows:
┌─────────────────────────────────────┐
│ ❌ Init failed                      │
└─────────────────────────────────────┘
```

**Fix:**
1. Check SQL schema was executed
2. Verify tables exist in Supabase Table Editor
3. Check browser console (F12) for detailed error

---

### Problem: Blank page
```
Browser shows:
┌─────────────────────────────────────┐
│                                     │
│         (nothing loads)             │
│                                     │
└─────────────────────────────────────┘
```

**Fix:**
1. Check you're at correct URL: /index-db.html
2. Press F12 → Console tab
3. Look for red error messages
4. Verify config.js syntax is correct (commas, quotes)

---

### Problem: Console errors
```
Press F12 → Console tab:
┌─────────────────────────────────────┐
│ ❌ Uncaught SyntaxError: ...       │
└─────────────────────────────────────┘
```

**Fix:**
1. Check config.js for typos
2. Make sure both URL and key are in quotes
3. Verify no extra/missing commas
4. Check closing braces }

---

## 🎓 What You Learned

You now know how to:
- ✅ Create a Supabase project
- ✅ Run SQL schemas
- ✅ Get API credentials
- ✅ Configure environment settings
- ✅ Deploy full-stack apps
- ✅ Debug database connections
- ✅ Verify data persistence

**Congratulations!** 🎊

You've just built a cloud-powered personal finance app!

---

**Screenshots note:** While this guide doesn't include actual images, it shows you EXACTLY where to look and what to click at each step. Follow along screen-by-screen and you'll succeed! 🚀

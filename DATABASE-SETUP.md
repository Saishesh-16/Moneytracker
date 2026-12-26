# Money Tracker - Database Setup Guide

This guide will help you set up Supabase database for your Money Tracker app so your data persists permanently.

## 🎯 Why Use a Database?

Your current setup uses **localStorage** which:
- ❌ Only stores data in browser (lost if you clear cache)
- ❌ Not accessible from other devices/browsers
- ❌ Limited to ~5-10MB storage
- ❌ No backup unless you manually export

With **Supabase database**:
- ✅ Data stored permanently in cloud
- ✅ Access from any device/browser
- ✅ Automatic backups
- ✅ Free tier (500MB database, 2GB bandwidth/month)

---

## 📋 Setup Steps

### Step 1: Create Supabase Account

1. Go to https://supabase.com
2. Click **"Start your project"**
3. Sign up with GitHub or Email
4. Create a new organization (you can use your name)

### Step 2: Create a New Project

1. Click **"New Project"**
2. Fill in:
   - **Name**: `money-tracker` (or any name you like)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you (e.g., `Southeast Asia (Singapore)` or `US East (N. Virginia)`)
3. Click **"Create new project"**
4. Wait 2-3 minutes for database to initialize

### Step 3: Run Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Open the `supabase-setup.sql` file from your project
4. Copy ALL the SQL code from that file
5. Paste it into the SQL Editor
6. Click **"Run"** (or press `Ctrl+Enter`)
7. You should see ✅ Success message

### Step 4: Get Your API Credentials

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click **"API"** in the left menu
3. Find these two values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string under "Project API keys")
4. Keep this tab open, you'll need these values

### Step 5: Configure Your App

1. Open `config.js` in your project
2. Replace the placeholder values:

```javascript
const SUPABASE_CONFIG = {
  url: 'https://your-project-id.supabase.co',  // ← Paste your Project URL here
  anonKey: 'your-anon-key-here'                // ← Paste your anon key here
};
```

**Example:**
```javascript
const SUPABASE_CONFIG = {
  url: 'https://xyzabcdef123.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZjEyMyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjk4MjM0NTY3LCJleHAiOjIwMTM4MTA1Njd9.ABC123xyz'
};
```

3. Save the file

### Step 6: Deploy

Since you're using Vercel:

1. Commit your changes:
```bash
git add config.js db.js supabase-setup.sql index-db.html
git commit -m "Add database integration with Supabase"
git push
```

2. Vercel will automatically redeploy
3. Wait 1-2 minutes for deployment

### Step 7: Use the New Version

1. Open your deployed site
2. The app will now show "✅ All synced" in the header
3. All your edits are automatically saved to the database!

---

## 🔄 Data Migration

The app will **automatically migrate** your existing localStorage data to Supabase on first load:

1. When you first open the new version, it checks for localStorage data
2. If found, it copies all your data to Supabase
3. Future saves go directly to the database
4. Your localStorage backup remains unchanged

---

## 📂 File Structure

```
money-tracker/
├── index.html              # Original (localStorage version)
├── index-db.html           # NEW: Database version
├── config.js               # NEW: Supabase configuration
├── db.js                   # NEW: Database API client
├── supabase-setup.sql      # NEW: Database schema
├── DATABASE-SETUP.md       # This guide
└── vercel.json            # Deployment config
```

---

## 🚀 Usage

### Which file to use?

- **index-db.html** - Use this for database storage (recommended)
- **index.html** - Original localStorage version (keep as backup)

### To switch to database version:

**Option 1: Rename files**
```bash
# Backup original
mv index.html index-local.html

# Use database version
mv index-db.html index.html

# Commit and push
git add .
git commit -m "Switch to database version"
git push
```

**Option 2: Update vercel.json**
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index-db.html" }
  ]
}
```

---

## 🔧 Troubleshooting

### "DB not configured" error
- Check that you updated `config.js` with your actual Supabase credentials
- Make sure both `url` and `anonKey` are filled in

### "Init failed" error
- Verify you ran the SQL schema (`supabase-setup.sql`) in Supabase SQL Editor
- Check browser console (F12) for detailed error messages
- Confirm your Supabase project is active (not paused)

### Data not saving
- Check the sync status in header (should show "✅ All synced")
- Look for error messages in browser console (F12)
- Verify your database tables exist: Go to Supabase → Table Editor

### Can't see my data
- Make sure you're using the correct Supabase project
- Check the `receivables`, `family_money`, and `salary_givings` tables in Supabase Table Editor

---

## 🔐 Security Notes

### Is my data secure?

✅ **YES** - Your Supabase credentials use Row Level Security (RLS)
- Only allows read/write from your app
- API keys are "anon" keys (public, safe to expose in frontend)
- For production, consider adding authentication

### For multi-user support (future):

1. Enable Supabase Auth
2. Update RLS policies to use `auth.uid()`
3. Add login/signup functionality

---

## 💾 Backup & Export

### Manual Export
Click **"⬇ Export"** button in app to download JSON backup

### Database Backup (Supabase)
1. Go to Supabase Dashboard → Database → Backups
2. Free tier includes daily backups (kept for 7 days)
3. Click "Restore" to recover from any backup

### Export from Supabase directly
```bash
# Using Supabase CLI (optional)
supabase db dump -f backup.sql
```

---

## 📊 Database Schema

Your data is organized in these tables:

| Table | Purpose |
|-------|---------|
| `user_settings` | Stores current balance |
| `family_money` | Family money entries |
| `receivables` | Money others owe you |
| `salary_givings` | Salary given to Dad |
| `users` | User accounts (for future multi-user) |

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Can see "✅ All synced" status in header
- [ ] Can update balance and see changes persist after page refresh
- [ ] Can add/edit/delete family money entries
- [ ] Can add/edit/delete receivables
- [ ] Can mark receivables as paid/unpaid
- [ ] Can add/edit/delete salary entries
- [ ] Can export backup
- [ ] Data persists across different browsers/devices

---

## 🆘 Need Help?

1. Check browser console (F12 → Console tab) for error messages
2. Verify Supabase project is active and credentials are correct
3. Ensure SQL schema was executed successfully
4. Test with a fresh browser/incognito window

---

## 🎉 You're Done!

Your Money Tracker now has:
- ✅ Permanent cloud storage
- ✅ Automatic backups
- ✅ Multi-device access
- ✅ No more data loss!

Enjoy tracking your finances! 💰

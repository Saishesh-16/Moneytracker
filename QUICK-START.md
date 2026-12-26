# Money Tracker - Quick Start Guide

## 🚀 5-Minute Setup

### 1. Create Supabase Account
Visit https://supabase.com and sign up (free)

### 2. Create New Project
- Project name: `money-tracker`
- Choose region closest to you
- Wait 2-3 minutes for setup

### 3. Setup Database
1. Open **SQL Editor** in Supabase
2. Copy all code from `supabase-setup.sql`
3. Paste and click **Run**

### 4. Get Credentials
1. Go to **Settings** → **API**
2. Copy:
   - **Project URL**
   - **anon public key**

### 5. Update config.js
```javascript
const SUPABASE_CONFIG = {
  url: 'https://your-project.supabase.co',  // ← Your Project URL
  anonKey: 'your-anon-key-here'              // ← Your anon key
};
```

### 6. Deploy
```bash
git add .
git commit -m "Add database support"
git push
```

### 7. Test
Open your deployed site - you should see "✅ All synced" in the header!

---

## 📱 Features

- ✅ Track current balance
- ✅ Record money others owe you
- ✅ Track family money
- ✅ Record salary givings
- ✅ Auto-calculate expected savings
- ✅ Cloud database storage
- ✅ Works on all devices

---

## 🔄 Switching from localStorage to Database

Your app will **automatically migrate** existing data on first load!

Just deploy the new version and open it - no manual migration needed.

---

## 📖 Full Documentation

See [DATABASE-SETUP.md](./DATABASE-SETUP.md) for detailed instructions.

---

## ⚡ Commands

```bash
# Deploy changes
git add .
git commit -m "Your message"
git push

# Export backup (from app)
Click "⬇ Export" button
```

---

## 🆘 Issues?

**"DB not configured" error?**
- Update `config.js` with your Supabase credentials

**Data not saving?**
- Check browser console (F12)
- Verify SQL schema was executed in Supabase

**Need help?**
- Check [DATABASE-SETUP.md](./DATABASE-SETUP.md) troubleshooting section

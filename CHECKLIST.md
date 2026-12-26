# ✅ Setup Checklist

Print or bookmark this page and check off items as you complete them!

---

## 📋 Pre-Setup (Before You Start)

- [ ] Have a GitHub account (for Vercel deployment)
- [ ] Have Vercel connected to your GitHub repo
- [ ] Have git installed on your computer
- [ ] Know your project folder location
- [ ] Have 15 minutes of uninterrupted time
- [ ] Export backup of current data (optional safety measure)

---

## 🎯 Phase 1: Supabase Setup (5 minutes)

### Account Creation
- [ ] Visited https://supabase.com
- [ ] Created account (GitHub or Email)
- [ ] Verified email (if required)
- [ ] Created organization

### Project Creation
- [ ] Clicked "New Project"
- [ ] Entered project name: `money-tracker` (or your choice)
- [ ] Generated/created database password
- [ ] **SAVED password in safe place** ⚠️
- [ ] Selected nearest region
- [ ] Clicked "Create new project"
- [ ] Waited 2-3 minutes for setup
- [ ] Saw project dashboard load

---

## 🗄️ Phase 2: Database Schema (2 minutes)

### SQL Execution
- [ ] Clicked "SQL Editor" in left sidebar
- [ ] Clicked "+ New query" button
- [ ] Opened `supabase-setup.sql` file on computer
- [ ] Selected ALL content (Ctrl+A / Cmd+A)
- [ ] Copied content (Ctrl+C / Cmd+C)
- [ ] Pasted into Supabase SQL Editor
- [ ] Clicked "Run" (or pressed Ctrl+Enter)
- [ ] Saw "Success. No rows returned" message

### Verification
- [ ] Clicked "Table Editor" in left sidebar
- [ ] Saw `users` table
- [ ] Saw `user_settings` table
- [ ] Saw `family_money` table
- [ ] Saw `receivables` table
- [ ] Saw `salary_givings` table
- [ ] All 5 tables are present

---

## 🔑 Phase 3: Get Credentials (1 minute)

### Access Settings
- [ ] Clicked gear icon ⚙️ in left sidebar
- [ ] Clicked "Settings" at bottom
- [ ] Clicked "API" in settings menu

### Copy Project URL
- [ ] Found "Project URL" section
- [ ] Clicked "Copy" button
- [ ] Pasted into Notepad/Notes for safekeeping
- [ ] URL looks like: `https://xxxxx.supabase.co`

### Copy anon Key
- [ ] Scrolled down to "Project API keys"
- [ ] Found "anon public" section (NOT service_role)
- [ ] Clicked "Copy" button
- [ ] Pasted into Notepad/Notes for safekeeping
- [ ] Key starts with: `eyJhbGci...`

---

## 💻 Phase 4: Update Code (1 minute)

### Open config.js
- [ ] Located `config.js` in project folder
- [ ] Opened with text editor (Notepad, VS Code, etc.)
- [ ] Found the `SUPABASE_CONFIG` object

### Replace Placeholders
- [ ] Replaced `'YOUR_SUPABASE_URL_HERE'` with actual URL
- [ ] Replaced `'YOUR_SUPABASE_ANON_KEY_HERE'` with actual key
- [ ] Kept the quotes around both values
- [ ] Verified no typos
- [ ] Double-checked commas are in place
- [ ] Saved file (Ctrl+S / Cmd+S)

### Verification
- [ ] Reopened config.js to verify it saved
- [ ] Confirmed real values are there (no placeholders)
- [ ] Closed editor

---

## 🚀 Phase 5: Deploy (2 minutes)

### Git Commands
- [ ] Opened terminal/command prompt
- [ ] Navigated to project folder (`cd` command)
- [ ] Ran: `git status` (checked what changed)
- [ ] Ran: `git add .`
- [ ] Ran: `git commit -m "Add Supabase database integration"`
- [ ] Saw commit success message
- [ ] Ran: `git push`
- [ ] Saw push success message

### Vercel Deployment
- [ ] Went to https://vercel.com/dashboard
- [ ] Found my project
- [ ] Saw "Building..." status
- [ ] Waited for "Ready" status (1-2 minutes)
- [ ] Noted deployment URL

---

## ✅ Phase 6: Testing (2 minutes)

### Initial Load
- [ ] Opened deployed site URL
- [ ] Added `/index-db.html` to URL
- [ ] Page loaded successfully
- [ ] No blank screen
- [ ] No error alerts

### Sync Status Check
- [ ] Looked at header
- [ ] Saw "✅ All synced" (NOT "DB not configured")
- [ ] Saw sync icon (✅ or 🔄)
- [ ] Dashboard cards loaded with data

### Add Test Entry
- [ ] Clicked "+ Add Receivable" button
- [ ] Entered test person name: "Test Person"
- [ ] Entered test amount: 1000
- [ ] Selected due date (optional)
- [ ] Clicked "Save" button
- [ ] Saw success toast message
- [ ] Entry appeared in list

### Persistence Test
- [ ] Pressed F5 (refresh page)
- [ ] Page reloaded
- [ ] Test entry still visible
- [ ] Data persisted correctly

### Database Verification
- [ ] Went back to Supabase dashboard
- [ ] Clicked "Table Editor"
- [ ] Clicked "receivables" table
- [ ] Saw test entry in table
- [ ] Data matches what I entered

### Console Check
- [ ] Pressed F12 (opened browser DevTools)
- [ ] Clicked "Console" tab
- [ ] No red error messages
- [ ] Only info/log messages (if any)
- [ ] Closed DevTools

---

## 🎉 Phase 7: Final Verification (2 minutes)

### Multi-Device Test (Optional)
- [ ] Opened site on phone/tablet
- [ ] Saw same data
- [ ] Made change on one device
- [ ] Refreshed other device
- [ ] Change appeared on both

### Feature Testing
- [ ] Can update balance
- [ ] Can add family money entry
- [ ] Can edit existing entries
- [ ] Can delete entries
- [ ] Can mark receivables as paid
- [ ] Can export backup
- [ ] All features work correctly

### Clean Up
- [ ] Deleted test entry (optional)
- [ ] Verified real data is intact
- [ ] Bookmarked site URL
- [ ] Saved Supabase dashboard URL

---

## 📝 Documentation Review

### Have You Read:
- [ ] `SETUP-SUMMARY.md` - Overall understanding
- [ ] `QUICK-START.md` - Quick reference
- [ ] `DATABASE-SETUP.md` (at least skimmed)
- [ ] `VISUAL-GUIDE.md` (if needed help)

### Do You Know:
- [ ] How to access Supabase dashboard
- [ ] How to view data in Table Editor
- [ ] How to export backup from app
- [ ] Where to check for errors (F12)
- [ ] How to redeploy (git add, commit, push)

---

## 🎯 Success Criteria

**All these should be ✅:**
- [ ] ✅ No "DB not configured" error
- [ ] ✅ No "Init failed" error
- [ ] ✅ No console errors (F12)
- [ ] ✅ Data persists after refresh
- [ ] ✅ Data visible in Supabase
- [ ] ✅ Can add/edit/delete entries
- [ ] ✅ Export works
- [ ] ✅ Sync status shows "All synced"

---

## 📊 Score Your Setup

Count your checkmarks above:

- **90-100%** checked → 🎉 Perfect! You're all set!
- **75-89%** checked → 👍 Good! Review unchecked items
- **60-74%** checked → ⚠️ Some issues. Check troubleshooting
- **Below 60%** → 🆘 Major issues. Start over or get help

---

## 🆘 If Stuck

### Quick Fixes
- [ ] Cleared browser cache and tried again
- [ ] Checked config.js for typos
- [ ] Verified SQL schema ran successfully
- [ ] Checked browser console for errors
- [ ] Tried in incognito/private window
- [ ] Verified Supabase project is active

### Where to Get Help
- [ ] Read `DATABASE-SETUP.md` → Troubleshooting
- [ ] Read `VISUAL-GUIDE.md` → Step-by-step
- [ ] Check browser console (F12) → Errors
- [ ] Check Supabase dashboard → Logs
- [ ] Review this checklist again

---

## 🔄 Maintenance Checklist (Ongoing)

### Weekly:
- [ ] Export backup (click "⬇ Export")
- [ ] Check data is syncing properly

### Monthly:
- [ ] Check Supabase usage (Dashboard → Settings → Usage)
- [ ] Verify backups exist in Supabase
- [ ] Update any outdated data

### As Needed:
- [ ] Update balance manually when changed
- [ ] Mark receivables as paid when received
- [ ] Clean up old/paid entries
- [ ] Review expected savings calculation

---

## 📌 Important Information to Keep

Write these down:

```
Supabase Project:
- Project URL: _________________________________
- Dashboard: https://app.supabase.com/project/YOUR_ID
- Database Password: ________________________
  (Keep this VERY safe!)

Deployment:
- Site URL: __________________________________
- GitHub Repo: _______________________________
- Vercel Project: ____________________________

Backup:
- Last backup date: __________________________
- Backup location: ___________________________
```

---

## 🎓 What You Accomplished

By completing this checklist, you have:
- ✅ Set up a professional PostgreSQL database
- ✅ Configured cloud storage for your app
- ✅ Deployed a full-stack application
- ✅ Implemented data persistence
- ✅ Learned about API integration
- ✅ Created a production-ready finance tracker

**Congratulations!** 🎊

You've successfully built a cloud-powered personal finance application!

---

## 📅 Date Completed: ______________

**Setup completed by:** _________________

**Time taken:** ________ minutes

**Issues encountered:** 
_________________________________________________
_________________________________________________

**Notes:**
_________________________________________________
_________________________________________________

---

**Keep this checklist for reference!**

If you need to set up another project, you can follow these exact same steps! 🚀

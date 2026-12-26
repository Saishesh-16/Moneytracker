# 🔧 Troubleshooting Guide

Quick solutions to common problems.

---

## 🚨 Error Messages

### ❌ "DB not configured"

**What it means:** App can't find your Supabase credentials

**Solutions:**

1. **Check config.js has real values:**
   ```javascript
   // ❌ WRONG:
   url: 'YOUR_SUPABASE_URL_HERE'
   
   // ✅ RIGHT:
   url: 'https://xyzabc123.supabase.co'
   ```

2. **Verify you saved config.js:**
   - Open config.js again
   - Check values are there
   - Save with Ctrl+S / Cmd+S

3. **Re-deploy:**
   ```bash
   git add config.js
   git commit -m "Update Supabase credentials"
   git push
   ```

4. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear cached files
   - Refresh page

---

### ❌ "Init failed"

**What it means:** Database connection failed

**Solutions:**

1. **Check SQL schema was executed:**
   - Go to Supabase → Table Editor
   - Verify tables exist
   - If not: Run `supabase-setup.sql` again

2. **Verify Supabase project is active:**
   - Go to Supabase dashboard
   - Check project isn't paused
   - Look for "Project is active" status

3. **Check credentials are correct:**
   - Go to Supabase → Settings → API
   - Compare with config.js
   - Make sure URL and key match exactly

4. **Look at browser console:**
   - Press F12
   - Console tab
   - Look for detailed error message
   - Google the specific error

---

### ❌ "Failed to load data"

**What it means:** Can't retrieve data from database

**Solutions:**

1. **Check internet connection:**
   - Verify you're online
   - Try loading another website

2. **Verify tables exist:**
   - Supabase → Table Editor
   - Should see 5 tables
   - If missing: Re-run SQL schema

3. **Check Row Level Security:**
   - Supabase → Authentication → Policies
   - Verify "Allow all for anonymous" policies exist
   - If not: Re-run SQL schema

4. **Test with fresh data:**
   - Try adding new entry
   - Check if it appears in Supabase

---

## 🐛 Common Issues

### Issue: Blank Page

**Symptoms:**
- Page loads but nothing appears
- Just white/dark background

**Diagnosis:**
```bash
Press F12 → Console tab
Look for red errors
```

**Solutions:**

1. **Check you're at correct URL:**
   ```
   ❌ https://your-site.vercel.app/
   ✅ https://your-site.vercel.app/index-db.html
   ```

2. **Check config.js syntax:**
   ```javascript
   // ❌ WRONG - Missing comma
   const SUPABASE_CONFIG = {
     url: 'https://xyz.supabase.co'
     anonKey: 'eyJhbGci...'
   };
   
   // ✅ RIGHT - Has comma
   const SUPABASE_CONFIG = {
     url: 'https://xyz.supabase.co',
     anonKey: 'eyJhbGci...'
   };
   ```

3. **Clear cache and hard reload:**
   - Windows: Ctrl+Shift+R
   - Mac: Cmd+Shift+R

---

### Issue: Data Not Saving

**Symptoms:**
- Can add entries
- After refresh, they disappear

**Diagnosis:**
```bash
1. Add entry
2. Press F12 → Network tab
3. Look for failed requests (red)
```

**Solutions:**

1. **Check sync status:**
   - Should show "✅ All synced"
   - If not: See error message solutions above

2. **Verify in Supabase:**
   - Table Editor → receivables
   - If data is there: Browser cache issue
   - If not: Database write failed

3. **Check browser console:**
   - Press F12 → Console
   - Look for "Failed to save" errors
   - Note the specific error message

4. **Test with different entry:**
   - Try different person name
   - Try different amount
   - Try without special characters

---

### Issue: Old Data Not Migrated

**Symptoms:**
- Used localStorage before
- New database version shows empty

**Solutions:**

1. **Check localStorage still has data:**
   ```bash
   Press F12 → Application tab → Local Storage
   Look for 'myMoneyTracker_v2' key
   ```

2. **Force migration:**
   ```bash
   Press F12 → Console
   Run: localStorage.removeItem('moneyTracker_migrated')
   Refresh page
   ```

3. **Manual import:**
   - Export from old version (index.html)
   - Import to new version (index-db.html)

4. **Copy data from localStorage:**
   ```bash
   F12 → Console
   Run: localStorage.getItem('myMoneyTracker_v2')
   Copy the JSON
   Save to file
   Import via app
   ```

---

### Issue: Slow Loading

**Symptoms:**
- Takes long time to load data
- Spinner shows for >5 seconds

**Diagnosis:**
- Check internet speed
- Look at Network tab (F12)

**Solutions:**

1. **Check internet connection:**
   - Run speed test: https://fast.com
   - Should be >1 Mbps

2. **Check Supabase status:**
   - Visit: https://status.supabase.com
   - Verify all systems operational

3. **Too much data?**
   - Supabase → Table Editor
   - Count rows in receivables table
   - If >1000 rows: Consider archiving old data

4. **Clear and re-sync:**
   - Export backup first
   - Click "🔄 Sync" button
   - Wait for sync to complete

---

### Issue: "TypeError: Cannot read property..."

**Symptoms:**
- Console shows TypeError
- Specific field mentioned

**Solutions:**

1. **Check SQL schema is complete:**
   - Some columns might be missing
   - Re-run entire SQL schema

2. **Check data structure:**
   - Supabase → Table Editor
   - Verify columns match expected structure
   - Compare with schema in `supabase-setup.sql`

3. **Clear corrupted data:**
   ```sql
   -- In Supabase SQL Editor:
   DELETE FROM receivables WHERE due_date IS NULL;
   -- Or whatever is causing the issue
   ```

---

## 🔍 Debugging Steps

### Step 1: Check Browser Console

```
Press F12 → Console tab
Look for:
  🔴 Red errors (critical)
  🟡 Yellow warnings (usually OK)
  🔵 Blue info (just FYI)
```

**Common errors and fixes:**

| Error | Fix |
|-------|-----|
| `fetch failed` | Check internet, Supabase status |
| `Invalid JWT` | Wrong anon key in config.js |
| `relation "receivables" does not exist` | Run SQL schema |
| `Syntax error` | Check config.js syntax |

---

### Step 2: Check Network Requests

```
Press F12 → Network tab → Reload page
Look for:
  ✅ Green (200) - Success
  🔴 Red (400, 500) - Failed
```

**Failed requests:**
1. Click on red request
2. Preview tab → See error message
3. Headers tab → See URL called
4. Response tab → See server response

---

### Step 3: Check Supabase Logs

```
Supabase Dashboard → Logs → API Logs
Look for:
  - Failed requests
  - Error messages
  - Which table had issues
```

---

### Step 4: Verify Database

```
Supabase → Table Editor
Check each table:
  ✅ Tables exist
  ✅ Columns are correct
  ✅ Data is there
  ✅ No corrupted rows
```

---

## 🛠️ Advanced Fixes

### Reset Database

**⚠️ This deletes ALL data!**

```sql
-- In Supabase SQL Editor:
DELETE FROM receivables;
DELETE FROM family_money;
DELETE FROM salary_givings;
DELETE FROM user_settings;

-- Then re-import or start fresh
```

---

### Recreate Tables

**⚠️ This deletes ALL data!**

```sql
-- Drop all tables
DROP TABLE IF EXISTS salary_givings CASCADE;
DROP TABLE IF EXISTS receivables CASCADE;
DROP TABLE IF EXISTS family_money CASCADE;
DROP TABLE IF EXISTS user_settings CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Then re-run entire supabase-setup.sql
```

---

### Fix Corrupted Config

If config.js is broken:

1. **Delete config.js**
2. **Recreate from template:**
   ```javascript
   const SUPABASE_CONFIG = {
     url: 'YOUR_URL',
     anonKey: 'YOUR_KEY'
   };
   
   const DEFAULT_USER_ID = '00000000-0000-0000-0000-000000000001';
   ```
3. **Add your credentials**
4. **Save and redeploy**

---

## 📊 Testing Tools

### Test Database Connection

Run in browser console (F12):

```javascript
// Test Supabase client
const testConnection = async () => {
  const client = supabase.createClient(
    SUPABASE_CONFIG.url,
    SUPABASE_CONFIG.anonKey
  );
  const { data, error } = await client
    .from('receivables')
    .select('*')
    .limit(1);
  console.log('Data:', data);
  console.log('Error:', error);
};
testConnection();
```

---

### Test API Credentials

```javascript
// Quick test
console.log('URL:', SUPABASE_CONFIG.url);
console.log('Key:', SUPABASE_CONFIG.anonKey.substring(0, 20) + '...');

// Should show your actual values, not placeholders
```

---

### Test Data Flow

```javascript
// Test adding entry
const testAdd = async () => {
  await db.init();
  const result = await db.addReceivable('Test', 100, null, 'Test note', false);
  console.log('Added:', result);
};
testAdd();
```

---

## 🔄 Recovery Procedures

### Recover from Bad Deploy

```bash
# Option 1: Revert last commit
git revert HEAD
git push

# Option 2: Rollback in Vercel
# Go to Vercel Dashboard → Deployments
# Find last working deployment
# Click ··· → Promote to Production
```

---

### Recover Lost Data

1. **Check Supabase Table Editor:**
   - Data might still be in database
   - Just not showing in app

2. **Check exported backups:**
   - Look for `.json` files you exported
   - Import via app

3. **Check browser localStorage:**
   ```javascript
   // In console (F12):
   console.log(localStorage.getItem('myMoneyTracker_v2'));
   // Copy and save this if present
   ```

4. **Supabase automatic backups:**
   - Dashboard → Database → Backups
   - Restore from previous day

---

## 📞 Get More Help

### Information to Gather

Before asking for help, collect:

1. **Error message** (exact text)
2. **Browser console** (F12 → screenshot)
3. **Network tab** (F12 → show failed requests)
4. **What you were doing** when error occurred
5. **Browser and version** (Chrome 120, Safari 17, etc.)
6. **Device** (Windows, Mac, iOS, Android)

---

### Where to Check

1. **Browser Console** (F12)
   - Most detailed errors
   - Shows what failed

2. **Supabase Logs**
   - Dashboard → Logs
   - Shows server-side errors

3. **Vercel Logs**
   - Dashboard → Deployments → View logs
   - Shows build errors

4. **Network Tab** (F12)
   - Shows API calls
   - Shows what failed

---

## ✅ Prevention

### Best Practices

1. **Always test locally first** (optional but recommended)
2. **Export backup before major changes**
3. **Commit working code frequently**
4. **Keep Supabase password safe**
5. **Monitor usage in Supabase dashboard**
6. **Check console for warnings regularly**

---

### Regular Maintenance

**Weekly:**
- [ ] Export backup
- [ ] Check data is syncing

**Monthly:**
- [ ] Check Supabase usage
- [ ] Verify backups exist
- [ ] Test restore procedure

**Before Updates:**
- [ ] Export current data
- [ ] Test in incognito window
- [ ] Check console for errors

---

## 🎯 Quick Reference

| Problem | Quick Fix |
|---------|-----------|
| DB not configured | Update config.js, redeploy |
| Init failed | Run SQL schema, check tables |
| Blank page | Check URL has /index-db.html |
| Data not saving | Check sync status, console |
| Slow loading | Check internet, Supabase status |
| Console errors | Read error, check syntax |
| Old data missing | Check localStorage, force migrate |
| Can't add entry | Check required fields filled |
| Export not working | Check browser allows downloads |
| Changes not deploying | git add, commit, push |

---

**Still stuck? Read the detailed guides:**
- 📖 DATABASE-SETUP.md → Full setup instructions
- 📖 VISUAL-GUIDE.md → Step-by-step with details
- 📖 CHECKLIST.md → Verify you completed all steps

**Remember:** Most issues are caused by:
1. ❌ Not running SQL schema
2. ❌ Wrong credentials in config.js
3. ❌ Not redeploying after changes
4. ❌ Browser cache issues

**Fix those four things and 90% of problems disappear!** ✨

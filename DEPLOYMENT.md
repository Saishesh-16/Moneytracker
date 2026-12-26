# Deployment Guide

## 🎯 Choose Your Deployment Strategy

### Option 1: Keep Both Versions (Recommended for Testing)

Keep both localStorage and database versions accessible:

1. Keep current files as-is
2. Access database version at: `https://your-site.vercel.app/index-db.html`
3. Original version remains at: `https://your-site.vercel.app/`

**Update vercel.json:**
```json
{
  "rewrites": [
    { "source": "/", "destination": "/index.html" },
    { "source": "/db", "destination": "/index-db.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

Then:
- Original: `https://your-site.vercel.app/`
- Database: `https://your-site.vercel.app/db`

---

### Option 2: Switch to Database Version (Recommended After Testing)

Replace the main app with database version:

```bash
# Backup original
mv index.html index-local.html

# Use database version as main
mv index-db.html index.html

# Commit
git add .
git commit -m "Switch to database version"
git push
```

---

### Option 3: Side-by-Side Testing

Test both versions before committing:

```bash
# Start local server (if you have Node.js)
npx serve .

# Or use Python
python -m http.server 8000

# Or use PHP
php -S localhost:8000
```

Then visit:
- `http://localhost:8000/index.html` - localStorage version
- `http://localhost:8000/index-db.html` - database version

---

## 📋 Pre-Deployment Checklist

Before deploying to production:

- [ ] Supabase project created and active
- [ ] SQL schema executed successfully
- [ ] `config.js` updated with real credentials
- [ ] Tested locally (if possible)
- [ ] Exported backup of current data
- [ ] Verified tables exist in Supabase Table Editor

---

## 🚀 Deployment Steps

### 1. Configure Supabase

```bash
# Edit config.js
# Replace YOUR_SUPABASE_URL_HERE and YOUR_SUPABASE_ANON_KEY_HERE
# with your actual Supabase credentials
```

### 2. Add Files to Git

```bash
git add config.js
git add db.js
git add index-db.html
git add supabase-setup.sql
git add *.md
```

### 3. Commit

```bash
git commit -m "Add Supabase database integration

- Add database schema (supabase-setup.sql)
- Add database API client (db.js)
- Add database-enabled UI (index-db.html)
- Add configuration file (config.js)
- Add documentation"
```

### 4. Push to Deploy

```bash
git push origin main
```

Vercel will automatically:
- Detect the changes
- Build and deploy
- Make your site live in ~1-2 minutes

---

## ✅ Post-Deployment Verification

### 1. Check Deployment Status
Visit: https://vercel.com/your-username/money-tracker

### 2. Test the Live Site
1. Open your deployed URL
2. Check header shows "✅ All synced"
3. Try adding/editing an entry
4. Refresh page - data should persist
5. Open in different browser/device - data should be there

### 3. Verify Database
1. Go to Supabase Dashboard
2. Navigate to Table Editor
3. Click on `receivables`, `family_money`, `salary_givings` tables
4. You should see your entries

---

## 🔄 Rollback Plan (If Something Goes Wrong)

### Quick Rollback
If database version has issues, quickly revert:

```bash
# Revert to previous commit
git revert HEAD
git push

# Or restore original index.html
git checkout HEAD~1 index.html
git commit -m "Rollback to localStorage version"
git push
```

### Manual Rollback
1. Go to Vercel Dashboard
2. Click on your project
3. Go to "Deployments"
4. Find previous working deployment
5. Click "..." → "Promote to Production"

---

## 🔐 Environment Variables (Alternative to config.js)

For better security, use Vercel environment variables:

### 1. Remove credentials from config.js
```javascript
const SUPABASE_CONFIG = {
  url: window.ENV?.SUPABASE_URL || 'YOUR_SUPABASE_URL_HERE',
  anonKey: window.ENV?.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY_HERE'
};
```

### 2. Add to Vercel
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add:
   - `SUPABASE_URL` = your Supabase URL
   - `SUPABASE_ANON_KEY` = your anon key
3. Redeploy

### 3. Create inject script
Create `vercel-env.js`:
```javascript
window.ENV = {
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY
};
```

---

## 📊 Monitoring

### Check Supabase Usage
1. Go to Supabase Dashboard → Settings → Usage
2. Monitor:
   - Database size (free: 500MB)
   - Bandwidth (free: 2GB/month)
   - API requests

### Check Vercel Deployment Logs
1. Vercel Dashboard → Your Project → Deployments
2. Click on latest deployment
3. View build logs and runtime logs

---

## 🎉 Success Indicators

Your deployment is successful when:

✅ Vercel shows "Ready" status
✅ Site loads without errors
✅ Header shows "✅ All synced"
✅ Can add/edit/delete entries
✅ Data persists after refresh
✅ Data visible in Supabase Table Editor
✅ Export backup works
✅ No console errors (F12)

---

## 📞 Support

If you encounter issues:

1. Check browser console for errors (F12)
2. Verify Supabase credentials in `config.js`
3. Confirm SQL schema was executed
4. Check Supabase project status (not paused)
5. Review Vercel deployment logs
6. Test with different browser/incognito mode

---

## 🔄 Continuous Updates

For future updates:

```bash
# Make changes to code
# Test locally (optional)

git add .
git commit -m "Description of changes"
git push

# Vercel auto-deploys
# Check deployment status
# Verify changes live
```

---

## 🎯 Next Steps After Deployment

1. ✅ Bookmark your live URL
2. ✅ Test all features thoroughly
3. ✅ Export a backup
4. ✅ Access from mobile device
5. ✅ Share with family if needed
6. ✅ Set up regular backup routine (optional)

Enjoy your cloud-powered Money Tracker! 💰☁️

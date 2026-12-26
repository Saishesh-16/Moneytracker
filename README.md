# 💰 Money Tracker

A personal finance tracking app with cloud database storage. Track your balance, receivables, family money, and salary givings with automatic cloud sync.

![Status](https://img.shields.io/badge/status-active-success.svg)
![Database](https://img.shields.io/badge/database-Supabase-green.svg)
![Deployment](https://img.shields.io/badge/deployment-Vercel-black.svg)

---

## ✨ Features

- 💵 **Balance Tracking** - Manually track your current balance
- 📥 **Receivables** - Track money others owe you with due dates
- 👨‍👩‍👦 **Family Money** - Record money held for family members
- 💼 **Salary History** - Log salary givings to Dad
- 📊 **Auto Calculations** - Automatically calculates expected personal savings
- ☁️ **Cloud Storage** - Data stored permanently in Supabase (PostgreSQL)
- 📱 **Multi-Device** - Access from any device or browser
- 🔄 **Auto Sync** - Changes sync automatically to database
- 📤 **Export** - Download JSON backup anytime
- 🎨 **Dark Theme** - Easy on the eyes

---

## 🚀 Quick Start

### For Users (Just want to use it)

1. **Create Supabase account** → https://supabase.com
2. **Create new project** in Supabase
3. **Run SQL schema** from `supabase-setup.sql`
4. **Get credentials** from Supabase Settings → API
5. **Update** `config.js` with your credentials
6. **Deploy** to Vercel or open locally

📖 **Detailed Guide**: See [QUICK-START.md](./QUICK-START.md)

---

## 📋 Setup Instructions

### Prerequisites
- Supabase account (free)
- Vercel account (free) or local web server
- Git installed

### Step-by-Step Setup

#### 1. Clone/Download Repository
```bash
git clone https://github.com/yourusername/money-tracker.git
cd money-tracker
```

#### 2. Create Supabase Project
1. Go to https://supabase.com
2. Create new project
3. Wait for initialization (~2 minutes)

#### 3. Setup Database
1. Open Supabase **SQL Editor**
2. Copy contents of `supabase-setup.sql`
3. Paste and run in SQL Editor
4. Verify tables created in **Table Editor**

#### 4. Configure App
1. Get credentials from Supabase: **Settings** → **API**
2. Update `config.js`:
```javascript
const SUPABASE_CONFIG = {
  url: 'https://your-project-id.supabase.co',
  anonKey: 'your-anon-key-here'
};
```

#### 5. Deploy
```bash
git add .
git commit -m "Configure Supabase credentials"
git push
```

Vercel will auto-deploy, or use:
```bash
# Local testing
npx serve .
# Then open http://localhost:3000/index-db.html
```

---

## 📂 Project Structure

```
money-tracker/
├── index.html              # Original (localStorage version)
├── index-db.html          # NEW: Database version ⭐
├── money.html             # Legacy backup
├── config.js              # Supabase configuration ⚙️
├── db.js                  # Database API client 🔧
├── supabase-setup.sql     # Database schema 📊
├── vercel.json            # Deployment config
├── README.md              # This file
├── QUICK-START.md         # 5-minute setup guide
├── DATABASE-SETUP.md      # Detailed setup instructions
└── DEPLOYMENT.md          # Deployment guide
```

---

## 🎯 Usage

### Main Actions

| Action | How To |
|--------|--------|
| Update Balance | Click "✏ Edit Balance" on balance card |
| Add Receivable | Click "+ Add Receivable" button |
| Mark as Paid | Click "✓ Paid" on any receivable entry |
| Add Family Money | Click "+ Add Family Money" |
| Add Salary Entry | Click "+ Add Salary" |
| Export Backup | Click "⬇ Export" in header |
| Manual Sync | Click "🔄 Sync" in header |

### Understanding Calculations

**Expected Personal Savings** is calculated as:
```
Current Balance + Pending Receivables - Family Money
```

**Important**: 
- Marking receivables as "Paid" does NOT modify your balance
- Balance must be updated manually
- This gives you full control over your actual current balance

---

## 🔄 Data Migration

### From localStorage to Database

The app automatically migrates your data on first load:

1. Open the new database version (`index-db.html`)
2. App detects existing localStorage data
3. Automatically copies to Supabase
4. Future saves go to database
5. localStorage backup remains unchanged

### Manual Export/Import

**Export:**
```
Click "⬇ Export" → Saves JSON file
```

**Import:**
```
Click "⬆ Import" → Select JSON file
```

---

## 🔐 Security & Privacy

- ✅ Uses Row Level Security (RLS) in Supabase
- ✅ anon key is public-safe (designed for frontend)
- ✅ Your data is in your own Supabase project
- ✅ HTTPS encrypted connections
- ✅ No third-party tracking

### Multi-User Support (Future)

Currently single-user mode. For multi-user:
1. Enable Supabase Auth
2. Update RLS policies to use `auth.uid()`
3. Add login/signup UI

---

## 📊 Database Schema

### Tables

| Table | Description |
|-------|-------------|
| `user_settings` | Stores current balance |
| `family_money` | Family money entries (person, amount, note) |
| `receivables` | Money owed to you (person, amount, due date, paid status) |
| `salary_givings` | Salary given to Dad (month, amount, note) |
| `users` | User accounts (for future auth) |

### Indexes

- Fast queries on `user_id`
- Optimized for `paid` status filtering
- Efficient sorting by `due_date`

---

## 🛠️ Development

### Local Development

```bash
# Install a simple server
npm install -g serve

# Run
serve .

# Open
# http://localhost:3000/index-db.html
```

### File to Edit

| File | Purpose |
|------|---------|
| `index-db.html` | Main UI and logic |
| `db.js` | Database operations |
| `config.js` | Supabase credentials |
| `supabase-setup.sql` | Database schema |

### Tech Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **APIs**: Supabase JS Client v2

---

## 🐛 Troubleshooting

### Common Issues

**"DB not configured" error**
- Solution: Update `config.js` with your Supabase credentials

**"Init failed" error**
- Check: SQL schema was executed in Supabase
- Verify: Project is active (not paused)

**Data not saving**
- Check: Sync status in header
- Look: Browser console (F12) for errors
- Verify: Tables exist in Supabase Table Editor

**Can't see old data**
- Ensure: Using `index-db.html` (not `index.html`)
- Check: Migration ran successfully (check console)

📖 **More Solutions**: See [DATABASE-SETUP.md](./DATABASE-SETUP.md) → Troubleshooting

---

## 📈 Roadmap

- [ ] Authentication (Google, Email)
- [ ] Multi-user support
- [ ] Recurring receivables
- [ ] Payment reminders
- [ ] Charts and analytics
- [ ] Mobile app (PWA)
- [ ] Email notifications
- [ ] Expense tracking
- [ ] Category tags
- [ ] Search and filters

---

## 📝 License

This project is for personal use. Feel free to fork and modify for your own needs.

---

## 🤝 Contributing

This is a personal project, but suggestions are welcome!

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📞 Support

Having issues? Check these resources:

1. 📖 [Quick Start Guide](./QUICK-START.md)
2. 📖 [Detailed Setup Guide](./DATABASE-SETUP.md)
3. 📖 [Deployment Guide](./DEPLOYMENT.md)
4. 🐛 Browser Console (F12 → Console)
5. 📊 Supabase Dashboard → Logs

---

## ✅ Verification Checklist

After setup, ensure:

- [ ] ✅ Shows "All synced" in header
- [ ] Can update balance
- [ ] Can add/edit/delete entries
- [ ] Data persists after refresh
- [ ] Works on different browsers
- [ ] Data visible in Supabase
- [ ] Export works
- [ ] No console errors

---

## 🎉 Acknowledgments

- **Supabase** - For the amazing backend-as-a-service
- **Vercel** - For seamless deployment
- **You** - For using this app! 💰

---

## 📸 Screenshots

### Dashboard
Shows balance, receivables, family money, and expected savings at a glance.

### Receivables
Track who owes you money with due dates and payment status.

### Auto Sync
All changes automatically saved to cloud database.

---

**Made with ❤️ for personal finance tracking**

**Version**: 2.0 (Database Edition)
**Last Updated**: December 2024

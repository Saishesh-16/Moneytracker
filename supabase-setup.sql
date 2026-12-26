-- Money Tracker Database Schema for Supabase
-- Run this in your Supabase SQL Editor

-- Enable Row Level Security
-- Create tables

-- 1. Users table (optional, for multi-user support in future)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Settings table (stores balance and other settings)
CREATE TABLE IF NOT EXISTS user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  balance NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Family money table
CREATE TABLE IF NOT EXISTS family_money (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  person TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Receivables table
CREATE TABLE IF NOT EXISTS receivables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  person TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  due_date DATE,
  note TEXT,
  paid BOOLEAN DEFAULT FALSE,
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Salary givings table
CREATE TABLE IF NOT EXISTS salary_givings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  month TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_family_money_user_id ON family_money(user_id);
CREATE INDEX IF NOT EXISTS idx_receivables_user_id ON receivables(user_id);
CREATE INDEX IF NOT EXISTS idx_receivables_paid ON receivables(paid);
CREATE INDEX IF NOT EXISTS idx_receivables_due_date ON receivables(due_date);
CREATE INDEX IF NOT EXISTS idx_salary_givings_user_id ON salary_givings(user_id);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_money ENABLE ROW LEVEL SECURITY;
ALTER TABLE receivables ENABLE ROW LEVEL SECURITY;
ALTER TABLE salary_givings ENABLE ROW LEVEL SECURITY;

-- Create policies for anonymous access (single user mode)
-- For production multi-user, you'd use auth.uid() instead

-- Allow all operations for anonymous users (single user app)
CREATE POLICY "Allow all for anonymous users" ON user_settings
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all for anonymous users" ON family_money
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all for anonymous users" ON receivables
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all for anonymous users" ON salary_givings
  FOR ALL USING (true) WITH CHECK (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON user_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_family_money_updated_at BEFORE UPDATE ON family_money
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_receivables_updated_at BEFORE UPDATE ON receivables
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_salary_givings_updated_at BEFORE UPDATE ON salary_givings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default user and settings for single-user mode
INSERT INTO users (id, email) 
VALUES ('00000000-0000-0000-0000-000000000001', 'default@moneytracker.local')
ON CONFLICT (email) DO NOTHING;

INSERT INTO user_settings (user_id, balance)
VALUES ('00000000-0000-0000-0000-000000000001', 546000)
ON CONFLICT DO NOTHING;

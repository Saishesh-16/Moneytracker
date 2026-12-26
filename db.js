/**
 * Database API for Money Tracker using Supabase
 */

class MoneyTrackerDB {
  constructor() {
    this.supabase = null;
    this.userId = DEFAULT_USER_ID;
    this.initialized = false;
  }

  /**
   * Initialize Supabase client
   */
  async init() {
    if (this.initialized) return true;

    try {
      // Check if config is set
      if (!SUPABASE_CONFIG.url || SUPABASE_CONFIG.url === 'YOUR_SUPABASE_URL_HERE') {
        console.warn('Supabase not configured. Using localStorage fallback.');
        return false;
      }

      // Initialize Supabase client
      this.supabase = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
      this.initialized = true;
      
      // Migrate localStorage data to database if exists
      await this.migrateFromLocalStorage();
      
      return true;
    } catch (error) {
      console.error('Failed to initialize Supabase:', error);
      return false;
    }
  }

  /**
   * Migrate existing localStorage data to Supabase (one-time)
   */
  async migrateFromLocalStorage() {
    const MIGRATION_KEY = 'moneyTracker_migrated';
    if (localStorage.getItem(MIGRATION_KEY)) return;

    const KEY = 'myMoneyTracker_v2';
    const oldData = localStorage.getItem(KEY);
    
    if (!oldData) {
      localStorage.setItem(MIGRATION_KEY, 'true');
      return;
    }

    try {
      const data = JSON.parse(oldData);
      console.log('Migrating localStorage data to Supabase...');

      // Migrate balance
      if (data.balance !== undefined) {
        await this.updateBalance(data.balance);
      }

      // Migrate family money
      if (data.family && data.family.length > 0) {
        for (const item of data.family) {
          await this.addFamilyMoney(item.name, item.amount, item.note || '');
        }
      }

      // Migrate receivables
      if (data.receivables && data.receivables.length > 0) {
        for (const item of data.receivables) {
          await this.addReceivable(
            item.name,
            item.amount,
            item.date || null,
            item.note || '',
            item.paid || false
          );
        }
      }

      // Migrate salary
      if (data.salary && data.salary.length > 0) {
        for (const item of data.salary) {
          await this.addSalaryGiving(item.month, item.amount, item.note || '');
        }
      }

      localStorage.setItem(MIGRATION_KEY, 'true');
      console.log('Migration completed successfully!');
    } catch (error) {
      console.error('Migration failed:', error);
    }
  }

  /**
   * Get current balance
   */
  async getBalance() {
    const { data, error } = await this.supabase
      .from('user_settings')
      .select('balance')
      .eq('user_id', this.userId)
      .single();

    if (error) throw error;
    return data?.balance || 0;
  }

  /**
   * Update balance
   */
  async updateBalance(balance) {
    const { data, error } = await this.supabase
      .from('user_settings')
      .upsert({ 
        user_id: this.userId, 
        balance: balance 
      }, { 
        onConflict: 'user_id' 
      });

    if (error) throw error;
    return data;
  }

  /**
   * Get all family money entries
   */
  async getFamilyMoney() {
    const { data, error } = await this.supabase
      .from('family_money')
      .select('*')
      .eq('user_id', this.userId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  /**
   * Add family money entry
   */
  async addFamilyMoney(person, amount, note = '') {
    const { data, error } = await this.supabase
      .from('family_money')
      .insert({
        user_id: this.userId,
        person,
        amount,
        note
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update family money entry
   */
  async updateFamilyMoney(id, person, amount, note = '') {
    const { data, error } = await this.supabase
      .from('family_money')
      .update({ person, amount, note, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', this.userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Delete family money entry
   */
  async deleteFamilyMoney(id) {
    const { error } = await this.supabase
      .from('family_money')
      .delete()
      .eq('id', id)
      .eq('user_id', this.userId);

    if (error) throw error;
  }

  /**
   * Get all receivables
   */
  async getReceivables() {
    const { data, error } = await this.supabase
      .from('receivables')
      .select('*')
      .eq('user_id', this.userId)
      .order('due_date', { ascending: true, nullsFirst: false });

    if (error) throw error;
    return data || [];
  }

  /**
   * Add receivable entry
   */
  async addReceivable(person, amount, dueDate = null, note = '', paid = false) {
    const { data, error } = await this.supabase
      .from('receivables')
      .insert({
        user_id: this.userId,
        person,
        amount,
        due_date: dueDate,
        note,
        paid,
        paid_at: paid ? new Date().toISOString() : null
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update receivable entry
   */
  async updateReceivable(id, person, amount, dueDate = null, note = '') {
    const { data, error } = await this.supabase
      .from('receivables')
      .update({ 
        person, 
        amount, 
        due_date: dueDate, 
        note,
        updated_at: new Date().toISOString() 
      })
      .eq('id', id)
      .eq('user_id', this.userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Mark receivable as paid/unpaid
   */
  async markReceivablePaid(id, paid) {
    const { data, error } = await this.supabase
      .from('receivables')
      .update({ 
        paid, 
        paid_at: paid ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', this.userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Delete receivable entry
   */
  async deleteReceivable(id) {
    const { error } = await this.supabase
      .from('receivables')
      .delete()
      .eq('id', id)
      .eq('user_id', this.userId);

    if (error) throw error;
  }

  /**
   * Get all salary givings
   */
  async getSalaryGivings() {
    const { data, error } = await this.supabase
      .from('salary_givings')
      .select('*')
      .eq('user_id', this.userId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  }

  /**
   * Add salary giving entry
   */
  async addSalaryGiving(month, amount, note = '') {
    const { data, error } = await this.supabase
      .from('salary_givings')
      .insert({
        user_id: this.userId,
        month,
        amount,
        note
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update salary giving entry
   */
  async updateSalaryGiving(id, month, amount, note = '') {
    const { data, error } = await this.supabase
      .from('salary_givings')
      .update({ 
        month, 
        amount, 
        note,
        updated_at: new Date().toISOString() 
      })
      .eq('id', id)
      .eq('user_id', this.userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Delete salary giving entry
   */
  async deleteSalaryGiving(id) {
    const { error } = await this.supabase
      .from('salary_givings')
      .delete()
      .eq('id', id)
      .eq('user_id', this.userId);

    if (error) throw error;
  }

  /**
   * Get all data at once (for export/dashboard)
   */
  async getAllData() {
    const [balance, family, receivables, salary] = await Promise.all([
      this.getBalance(),
      this.getFamilyMoney(),
      this.getReceivables(),
      this.getSalaryGivings()
    ]);

    return {
      balance,
      family,
      receivables,
      salary
    };
  }

  /**
   * Reset all data to defaults
   */
  async resetToDefaults() {
    // Delete all existing data
    await Promise.all([
      this.supabase.from('family_money').delete().eq('user_id', this.userId),
      this.supabase.from('receivables').delete().eq('user_id', this.userId),
      this.supabase.from('salary_givings').delete().eq('user_id', this.userId)
    ]);

    // Reset balance
    await this.updateBalance(546000);

    // Add default family money
    await this.addFamilyMoney('Annaya', 110000);
    await this.addFamilyMoney('Dad', 509000);
    await this.addFamilyMoney('Bende', 6000);

    // Add default receivables
    const receivables = [
      ['Seenu Bro', 33000, '2026-09-13'], ['Seenu Bro', 58500, '2026-09-18'],
      ['Seenu Bro', 115000, '2026-09-19'], ['Seenu Bro', 14000, '2026-09-19'],
      ['Seenu Bro', 93000, '2027-01-30'], ['Seenu Bro', 55500, '2026-09-15'],
      ['Shiva', 48500, '2026-09-17'], ['Shiva', 2500, '2026-09-17'],
      ['Shiva', 3500, '2026-09-17'], ['Sathwik LPS', 10000, '2026-08-24'],
      ['Sathwik LPS', 2500, '2026-08-24'], ['Sathwik LPS', 2500, '2026-08-24'],
      ['Sathwik LPS', 2500, '2026-08-24'], ['Ashwadh', 13000, '2026-09-16'],
      ['Sathwik SPR', 11500, ''], ['Izhaan', 12000, '2026-09-15'],
      ['Izhaan', 12000, '2026-10-04'], ['Varun', 7200, '2026-10-03'],
      ['Varun', 6500, ''], ['Varun', 10000, ''], ['Madhu', 750, ''],
      ['Raghu', 400, ''], ['Varun', 250, ''], ['Varun', 380, ''],
      ['Arjun', 250, ''], ['Arjun', 80, ''], ["Seenu Anna's mom", 4000, ''],
      ['Sanvith', 500, ''], ['Pranaya', 500, '']
    ];

    for (const [person, amount, date] of receivables) {
      await this.addReceivable(person, amount, date || null, '', false);
    }

    // Add default salary
    await this.addSalaryGiving('June', 25000);
    await this.addSalaryGiving('July', 20000);
    await this.addSalaryGiving('August', 20000);
  }
}

// Global DB instance
const db = new MoneyTrackerDB();

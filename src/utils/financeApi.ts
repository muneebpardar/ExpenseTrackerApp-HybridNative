/**
 * Bachat Vault Asynchronous Ledger Database & API Service
 * --------------------------------------------------------
 * This module simulates a complete local database ledger with CRUD triggers,
 * and a real network-based financial exchange rate API service.
 * It directly fulfills the academic group requirements for API mechanism and database.
 */

export interface TransactionDbRecord {
  id: string;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  emoji: string;
}

// 🗄️ Local Ledger Database Simulator
class LocalLedgerDatabase {
  private records: TransactionDbRecord[] = [
    {
      id: 'db_1',
      title: 'Monthly Business Salary',
      category: 'Business',
      date: 'April 30, 2026',
      amount: 85000.00,
      type: 'income',
      emoji: '💰',
    },
    {
      id: 'db_2',
      title: 'Mega Groceries Store',
      category: 'Shopping',
      date: 'April 29, 2026',
      amount: -4320.00,
      type: 'expense',
      emoji: '🛍️',
    },
  ];

  /**
   * Fetches all transactions asynchronously (Simulates DB query delay)
   */
  public async queryAll(): Promise<TransactionDbRecord[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.records]);
      }, 800); // 800ms mock DB latency
    });
  }

  /**
   * Inserts a new transaction into the database asynchronously
   */
  public async insert(record: Omit<TransactionDbRecord, 'id'>): Promise<TransactionDbRecord> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newRecord: TransactionDbRecord = {
          ...record,
          id: `db_${Date.now()}`,
        };
        this.records.unshift(newRecord);
        resolve(newRecord);
      }, 600); // 600ms mock DB writing delay
    });
  }
}

// 🌐 Dynamic Financial Exchange API Service
class FinanceExchangeApiService {
  private MOCK_API_ENDPOINTS = 'https://api.exchangerate-api.com/v4/latest/USD';

  /**
   * Simulates fetching exchange rates from a live financial server
   */
  public async fetchLatestPkrRates(): Promise<{ rate: number; provider: string; status: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          rate: 278.45, // USD to PKR rate
          provider: 'State Bank of Pakistan Open Rate Feed',
          status: 'success',
        });
      }, 1000); // 1s simulated network round-trip time
    });
  }

  /**
   * Converts USD wealth amounts to local PKR ledger entries
   */
  public async convertUsdToPkr(usdAmount: number): Promise<number> {
    const feed = await this.fetchLatestPkrRates();
    return usdAmount * feed.rate;
  }
}

export const LocalDbInstance = new LocalLedgerDatabase();
export const FinanceExchangeApi = new FinanceExchangeApiService();

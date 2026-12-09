import type { MonthlySummary, Transaction, UserProfile, Wallet } from '../types/dashboard'

export const mockUserProfile: UserProfile = { firstName: 'Meryem', displayName: 'Meryem Walsh', initials: 'MW' }
export const mockWallets: Wallet[] = [
  { id: 'wallet-main', name: 'Main account', balance: { amount: 9780.60, currency: 'EUR' } },
  { id: 'wallet-savings', name: 'Savings account', balance: { amount: 2700, currency: 'EUR' } },
]
export const mockMonthlySummary: MonthlySummary = { period: 'Dec 2026', moneyIn: { amount: 4200, currency: 'EUR' }, moneyOut: { amount: 1849.40, currency: 'EUR' }, availableToSpend: { amount: 2350.60, currency: 'EUR' } }
export const mockTransactions: Transaction[] = [
  { id: 'transaction-notion-2026-12-09', date: '09 Dec', merchant: 'Notion', description: 'Software subscription', amount: 9, currency: 'EUR', type: 'outflow', initial: 'N' },
  { id: 'transaction-salary-2026-12-08', date: '08 Dec', merchant: 'Salary payment', description: 'Walsh & Co. · Incoming', amount: 4200, currency: 'EUR', type: 'inflow', initial: 'W' },
  { id: 'transaction-monzo-2026-12-07', date: '07 Dec', merchant: 'Monzo', description: 'Card payment', amount: 42.80, currency: 'EUR', type: 'outflow', initial: 'M' },
  { id: 'transaction-airbnb-2026-12-05', date: '05 Dec', merchant: 'Airbnb', description: 'Travel · Card payment', amount: 238.60, currency: 'EUR', type: 'outflow', initial: 'A' },
]

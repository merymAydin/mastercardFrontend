export interface Balance {
  amount: number
  currency: string
}

export interface Wallet {
  id: string
  name: string
  balance: Balance
}

export interface Transaction {
  id: string
  date: string
  merchant: string
  description: string
  amount: number
  currency: string
  type: 'inflow' | 'outflow'
  initial: string
  status?: 'PENDING' | 'COMPLETED' | 'FAILED'
}

export interface MonthlySummary {
  period: string
  moneyIn: Balance
  moneyOut: Balance
  availableToSpend: Balance
}

export interface UserProfile {
  firstName: string
  displayName: string
  initials: string
}

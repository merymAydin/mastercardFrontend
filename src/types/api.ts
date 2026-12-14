/**
 * Shared API contracts matching the Spring Boot backend at /api.
 */

export type Currency = 'TRY' | 'USD' | 'EUR'
export type WalletStatus = 'ACTIVE' | 'CLOSED'
export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER'
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED'

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  status: number
  message: string
}

export interface AuthResponse {
  token: string
  tokenType: 'Bearer'
  expiresInMs: number
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface WalletResponse {
  id: number
  name: string
  status: WalletStatus
  createdAt: string
}

export interface CreateWalletRequest {
  name: string
}

export interface WalletBalanceResponse {
  currency: Currency
  amount: number
}

export interface TransactionResponse {
  id: number
  type: TransactionType
  amount: number
  currency: Currency
  status: TransactionStatus
  description: string
  createdAt: string
  completedAt: string | null
}

export interface DepositRequest {
  walletId: number
  amount: number
  currency: Currency
}

export interface WithdrawRequest {
  walletId: number
  amount: number
  currency: Currency
}

export interface TransferRequest {
  sourceWalletId: number
  destinationWalletId: number
  amount: number
  currency: Currency
}

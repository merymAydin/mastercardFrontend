import { api } from './api'
import type {
  CreateWalletRequest,
  WalletBalanceResponse,
  WalletResponse,
} from '../types/api'

export async function getWallets(): Promise<WalletResponse[]> {
  const { data } = await api.get<WalletResponse[]>('/wallets')
  return data
}

export async function createWallet(name: string): Promise<WalletResponse> {
  const payload: CreateWalletRequest = { name }
  const { data } = await api.post<WalletResponse>('/wallets', payload)
  return data
}

export async function getBalances(walletId: number): Promise<WalletBalanceResponse[]> {
  const { data } = await api.get<WalletBalanceResponse[]>(
    `/wallets/${walletId}/balances`,
  )
  return data
}

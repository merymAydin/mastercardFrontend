import { api } from './api'
import type {
  DepositRequest,
  TransactionResponse,
  TransferRequest,
  WithdrawRequest,
} from '../types/api'

export async function getTransactions(walletId: number): Promise<TransactionResponse[]> {
  const { data } = await api.get<TransactionResponse[]>(
    `/wallets/${walletId}/transactions`,
  )
  return data
}

const idempotencyConfig = (idempotencyKey: string) => ({
  headers: { 'Idempotency-Key': idempotencyKey },
})

export async function deposit(
  payload: DepositRequest,
  idempotencyKey: string,
): Promise<TransactionResponse> {
  const { data } = await api.post<TransactionResponse>(
    '/transactions/deposit',
    payload,
    idempotencyConfig(idempotencyKey),
  )
  return data
}

export async function withdraw(
  payload: WithdrawRequest,
  idempotencyKey: string,
): Promise<TransactionResponse> {
  const { data } = await api.post<TransactionResponse>(
    '/transactions/withdraw',
    payload,
    idempotencyConfig(idempotencyKey),
  )
  return data
}

export async function transfer(
  payload: TransferRequest,
  idempotencyKey: string,
): Promise<TransactionResponse> {
  const { data } = await api.post<TransactionResponse>(
    '/transactions/transfer',
    payload,
    idempotencyConfig(idempotencyKey),
  )
  return data
}

import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Modal } from '../common/Modal'
import { AlertBanner } from '../common/AlertBanner'
import { CurrencySelect } from './CurrencySelect'
import { fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from './formStyles'
import { transfer } from '../../services/transactionService'
import { getApiErrorMessage } from '../../utils/errors'
import type { Currency, TransactionResponse, WalletResponse } from '../../types/api'

interface TransferModalProps {
  sourceWallet: WalletResponse
  wallets: WalletResponse[]
  currencies: Currency[]
  defaultCurrency: Currency
  onClose: () => void
  onSuccess: (transaction: TransactionResponse, destinationWalletId: number) => void
}

export function TransferModal({
  sourceWallet,
  wallets,
  currencies,
  defaultCurrency,
  onClose,
  onSuccess,
}: TransferModalProps) {
  const destinations = wallets.filter(
    (wallet) => wallet.status === 'ACTIVE' && wallet.id !== sourceWallet.id,
  )
  const [destinationId, setDestinationId] = useState<string>(
    destinations[0] ? String(destinations[0].id) : '',
  )
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<Currency>(defaultCurrency)
  const [error, setError] = useState<string | null>(null)
  // Generated once per modal mount (i.e. when the modal opens) so retries reuse it.
  const [idempotencyKey] = useState(() => crypto.randomUUID())

  const mutation = useMutation({
    mutationFn: () =>
      transfer(
        {
          sourceWalletId: sourceWallet.id,
          destinationWalletId: Number(destinationId),
          amount: Number(amount),
          currency,
        },
        idempotencyKey,
      ),
    onSuccess: (transaction) => onSuccess(transaction, Number(destinationId)),
    onError: (err) => setError(getApiErrorMessage(err, 'Transfer failed. Please try again.')),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!destinationId) {
      setError('Select a destination wallet.')
      return
    }
    const parsed = Number(amount)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }
    mutation.mutate()
  }

  return (
    <Modal
      title="Send money"
      description={`Transfer from ${sourceWallet.name}.`}
      onClose={onClose}
    >
      {error ? <AlertBanner tone="error" message={error} className="mb-4" /> : null}

      {destinations.length === 0 ? (
        <div className="space-y-5">
          <p className="rounded-md border border-[#e4e8e7] bg-[#f7f8f8] px-4 py-3 text-sm text-[#60706e]">
            You need another active wallet to send money. Create one first from the
            dashboard.
          </p>
          <button type="button" onClick={onClose} className={secondaryButtonClass}>
            Close
          </button>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="transfer-destination" className={labelClass}>
              To wallet
            </label>
            <select
              id="transfer-destination"
              value={destinationId}
              onChange={(event) => setDestinationId(event.target.value)}
              disabled={mutation.isPending}
              className={fieldClass}
            >
              {destinations.map((wallet) => (
                <option key={wallet.id} value={wallet.id}>
                  {wallet.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="transfer-amount" className={labelClass}>
              Amount
            </label>
            <input
              id="transfer-amount"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className={fieldClass}
              placeholder="0.00"
              autoFocus
            />
          </div>
          <div>
            <label htmlFor="transfer-currency" className={labelClass}>
              Currency
            </label>
            <CurrencySelect
              id="transfer-currency"
              value={currency}
              currencies={currencies}
              onChange={(value) => setCurrency(value as Currency)}
              disabled={mutation.isPending}
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className={secondaryButtonClass}>
              Cancel
            </button>
            <button type="submit" disabled={mutation.isPending} className={primaryButtonClass}>
              {mutation.isPending ? 'Sending…' : 'Send money'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  )
}

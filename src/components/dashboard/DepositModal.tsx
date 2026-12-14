import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Modal } from '../common/Modal'
import { AlertBanner } from '../common/AlertBanner'
import { CurrencySelect } from './CurrencySelect'
import { fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from './formStyles'
import { deposit } from '../../services/transactionService'
import { getApiErrorMessage } from '../../utils/errors'
import type { Currency, TransactionResponse, WalletResponse } from '../../types/api'

interface DepositModalProps {
  wallet: WalletResponse
  currencies: Currency[]
  defaultCurrency: Currency
  onClose: () => void
  onSuccess: (transaction: TransactionResponse) => void
}

export function DepositModal({
  wallet,
  currencies,
  defaultCurrency,
  onClose,
  onSuccess,
}: DepositModalProps) {
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<Currency>(defaultCurrency)
  const [error, setError] = useState<string | null>(null)
  // Generated once per modal mount (i.e. when the modal opens) so retries reuse it.
  const [idempotencyKey] = useState(() => crypto.randomUUID())

  const mutation = useMutation({
    mutationFn: () =>
      deposit(
        { walletId: wallet.id, amount: Number(amount), currency },
        idempotencyKey,
      ),
    onSuccess: (transaction) => onSuccess(transaction),
    onError: (err) => setError(getApiErrorMessage(err, 'Deposit failed. Please try again.')),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const parsed = Number(amount)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }
    mutation.mutate()
  }

  return (
    <Modal
      title="Add money"
      description={`Deposit into ${wallet.name}.`}
      onClose={onClose}
    >
      {error ? <AlertBanner tone="error" message={error} className="mb-4" /> : null}
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="deposit-amount" className={labelClass}>
            Amount
          </label>
          <input
            id="deposit-amount"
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
          <label htmlFor="deposit-currency" className={labelClass}>
            Currency
          </label>
          <CurrencySelect
            id="deposit-currency"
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
            {mutation.isPending ? 'Adding…' : 'Add money'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Modal } from '../common/Modal'
import { AlertBanner } from '../common/AlertBanner'
import { fieldClass, labelClass, primaryButtonClass, secondaryButtonClass } from './formStyles'
import { createWallet } from '../../services/walletService'
import { getApiErrorMessage } from '../../utils/errors'
import type { WalletResponse } from '../../types/api'

interface CreateWalletModalProps {
  onClose: () => void
  onSuccess: (wallet: WalletResponse) => void
}

export function CreateWalletModal({ onClose, onSuccess }: CreateWalletModalProps) {
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: () => createWallet(name.trim()),
    onSuccess: (wallet) => onSuccess(wallet),
    onError: (err) => setError(getApiErrorMessage(err, 'Could not create the wallet.')),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!name.trim()) {
      setError('Enter a wallet name.')
      return
    }
    mutation.mutate()
  }

  return (
    <Modal
      title="Create a wallet"
      description="Give your new wallet a name."
      onClose={onClose}
    >
      {error ? <AlertBanner tone="error" message={error} className="mb-4" /> : null}
      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="wallet-name" className={labelClass}>
            Wallet name
          </label>
          <input
            id="wallet-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            placeholder="e.g. Savings account"
            autoFocus
          />
        </div>
        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className={secondaryButtonClass}>
            Cancel
          </button>
          <button type="submit" disabled={mutation.isPending} className={primaryButtonClass}>
            {mutation.isPending ? 'Creating…' : 'Create wallet'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

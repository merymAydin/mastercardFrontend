import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { BalanceSummary } from '../../components/dashboard/BalanceSummary'
import { MonthlySummary } from '../../components/dashboard/MonthlySummary'
import { TransactionList } from '../../components/dashboard/TransactionList'
import { CreateWalletModal } from '../../components/dashboard/CreateWalletModal'
import { DepositModal } from '../../components/dashboard/DepositModal'
import { WithdrawModal } from '../../components/dashboard/WithdrawModal'
import { TransferModal } from '../../components/dashboard/TransferModal'
import { AlertBanner } from '../../components/common/AlertBanner'
import { AssistantDrawer } from '../../components/assistant/AssistantDrawer'
import { useAuth } from '../../context/AuthContext'
import { getBalances, getWallets } from '../../services/walletService'
import { getTransactions } from '../../services/transactionService'
import {
  formatFullDate,
  formatMonthLabel,
  formatShortDate,
  getDisplayName,
  getGreeting,
  isSameMonth,
} from '../../utils/format'
import type {
  Currency,
  TransactionResponse,
  TransactionType,
  WalletResponse,
} from '../../types/api'
import type {
  MonthlySummary as MonthlySummaryData,
  Transaction,
} from '../../types/dashboard'

type ModalKind = 'create-wallet' | 'deposit' | 'withdraw' | 'transfer' | null
type BannerState = { tone: 'error' | 'success'; message: string }

const TYPE_LABELS: Record<TransactionType, string> = {
  DEPOSIT: 'Deposit',
  WITHDRAWAL: 'Withdrawal',
  TRANSFER: 'Transfer',
}

function mapTransaction(transaction: TransactionResponse): Transaction {
  const label = TYPE_LABELS[transaction.type]
  return {
    id: String(transaction.id),
    date: formatShortDate(transaction.createdAt),
    merchant: label,
    description: transaction.description || label,
    amount: transaction.amount,
    currency: transaction.currency,
    type: transaction.type === 'DEPOSIT' ? 'inflow' : 'outflow',
    initial: label.charAt(0),
    status: transaction.status,
  }
}

const sumAmounts = (transactions: TransactionResponse[]) =>
  transactions.reduce((total, transaction) => total + transaction.amount, 0)

export function DashboardPage() {
  const { userEmail } = useAuth()
  const queryClient = useQueryClient()
  const [selectedWalletId, setSelectedWalletId] = useState<number | null>(null)
  const [currency, setCurrency] = useState<Currency>('EUR')
  const [activeModal, setActiveModal] = useState<ModalKind>(null)
  const [banner, setBanner] = useState<BannerState | null>(null)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [now] = useState(() => new Date())

  const walletsQuery = useQuery({ queryKey: ['wallets'], queryFn: getWallets })

  const activeWallets = useMemo(
    () => (walletsQuery.data ?? []).filter((wallet) => wallet.status === 'ACTIVE'),
    [walletsQuery.data],
  )

  const activeWallet =
    activeWallets.find((wallet) => wallet.id === selectedWalletId) ??
    activeWallets[0] ??
    null
  const activeWalletId = activeWallet?.id

  const balancesQuery = useQuery({
    queryKey: ['balances', activeWalletId],
    queryFn: () => {
      if (activeWalletId === undefined) throw new Error('No active wallet')
      return getBalances(activeWalletId)
    },
    enabled: activeWalletId !== undefined,
  })

  const transactionsQuery = useQuery({
    queryKey: ['transactions', activeWalletId],
    queryFn: () => {
      if (activeWalletId === undefined) throw new Error('No active wallet')
      return getTransactions(activeWalletId)
    },
    enabled: activeWalletId !== undefined,
  })

  const balances = balancesQuery.data ?? []
  const availableCurrencies = balances.map((balance) => balance.currency)
  const selectedCurrency: Currency = availableCurrencies.includes(currency)
    ? currency
    : availableCurrencies[0] ?? 'EUR'
  const displayCurrencies: Currency[] =
    availableCurrencies.length > 0 ? availableCurrencies : ['TRY', 'USD', 'EUR']

  const totalAmount =
    balances.find((balance) => balance.currency === selectedCurrency)?.amount ?? 0

  const currencyTransactions = (transactionsQuery.data ?? []).filter(
    (transaction) => transaction.currency === selectedCurrency,
  )

  const monthlyTransactions = currencyTransactions.filter(
    (transaction) =>
      transaction.status !== 'FAILED' && isSameMonth(transaction.createdAt, now),
  )

  const monthlySummary: MonthlySummaryData = {
    period: formatMonthLabel(now),
    moneyIn: {
      amount: sumAmounts(
        monthlyTransactions.filter((transaction) => transaction.type === 'DEPOSIT'),
      ),
      currency: selectedCurrency,
    },
    moneyOut: {
      amount: sumAmounts(
        monthlyTransactions.filter((transaction) => transaction.type !== 'DEPOSIT'),
      ),
      currency: selectedCurrency,
    },
    availableToSpend: { amount: totalAmount, currency: selectedCurrency },
  }

  const uiTransactions = currencyTransactions.map(mapTransaction)

  function invalidateWallet(walletId: number) {
    void queryClient.invalidateQueries({ queryKey: ['balances', walletId] })
    void queryClient.invalidateQueries({ queryKey: ['transactions', walletId] })
  }

  function handleTransactionSuccess(
    transaction: TransactionResponse,
    sourceWalletId: number,
    destinationWalletId?: number,
    successMessage = 'Transaction completed.',
  ) {
    setActiveModal(null)
    if (transaction.status === 'FAILED') {
      setBanner({
        tone: 'error',
        message: 'The transaction failed. Your balances and history have been refreshed.',
      })
    } else {
      setBanner({ tone: 'success', message: successMessage })
    }
    invalidateWallet(sourceWalletId)
    if (destinationWalletId !== undefined) {
      invalidateWallet(destinationWalletId)
    }
  }

  function handleWalletCreated(wallet: WalletResponse) {
    setActiveModal(null)
    setSelectedWalletId(wallet.id)
    void queryClient.invalidateQueries({ queryKey: ['wallets'] })
    setBanner({ tone: 'success', message: `${wallet.name} is ready to use.` })
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm text-[#75827f]">{formatFullDate(now)}</p>
          <h1 className="text-[28px] font-semibold tracking-[-0.035em] text-[#102f2d]">
            {getGreeting(now)}, {getDisplayName(userEmail)}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeWallets.length > 0 ? (
            <>
              <label htmlFor="wallet-switcher" className="sr-only">
                Active wallet
              </label>
              <select
                id="wallet-switcher"
                value={activeWalletId ?? ''}
                onChange={(event) => {
                  const nextId = Number(event.target.value)
                  if (Number.isFinite(nextId)) setSelectedWalletId(nextId)
                }}
                className="rounded-md border border-[#dce5e3] bg-white px-3 py-2 text-xs font-medium text-[#3e5d59] outline-none focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20"
              >
                {activeWallets.map((wallet) => (
                  <option key={wallet.id} value={wallet.id}>
                    {wallet.name}
                  </option>
                ))}
              </select>
            </>
          ) : null}
          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="flex items-center gap-1.5 rounded-md bg-[#16856B] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#0f6d57]"
          >
            <span aria-hidden="true">✦</span>
            Ask Assistant
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('create-wallet')}
            className="rounded-md border border-[#cfdcd8] bg-white px-3 py-2 text-xs font-medium text-[#31524e] transition hover:bg-[#f5f8f7]"
          >
            New wallet
          </button>
        </div>
      </div>

      {banner ? (
        <AlertBanner
          tone={banner.tone}
          message={banner.message}
          onDismiss={() => setBanner(null)}
          className="mb-6"
        />
      ) : null}

      {walletsQuery.isLoading ? (
        <div className="border border-[#dce5e3] bg-white p-8 text-sm text-[#71807d]">
          Loading your accounts…
        </div>
      ) : walletsQuery.isError ? (
        <div className="border border-[#dce5e3] bg-white p-8">
          <p className="text-sm text-[#9f2d20]">
            We couldn&apos;t load your wallets. Please try again.
          </p>
          <button
            type="button"
            onClick={() => void walletsQuery.refetch()}
            className="mt-4 rounded-md border border-[#cfdcd8] bg-white px-4 py-2 text-sm font-medium text-[#31524e] hover:bg-[#f5f8f7]"
          >
            Try again
          </button>
        </div>
      ) : !activeWallet ? (
        <div className="border border-[#dce5e3] bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-[#193d39]">No wallets yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[#71807d]">
            Create your first wallet to start tracking balances and transactions.
          </p>
          <button
            type="button"
            onClick={() => setActiveModal('create-wallet')}
            className="mt-6 rounded-md bg-[#174b47] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#123d3a]"
          >
            Create wallet
          </button>
        </div>
      ) : (
        <>
          <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
            <BalanceSummary
              totalBalance={{ amount: totalAmount, currency: selectedCurrency }}
              walletName={activeWallet.name}
              currencies={displayCurrencies}
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setCurrency}
              onSendMoney={() => setActiveModal('transfer')}
              onAddMoney={() => setActiveModal('deposit')}
              onWithdraw={() => setActiveModal('withdraw')}
            />
            <MonthlySummary summary={monthlySummary} />
          </section>

          <TransactionList
            transactions={uiTransactions}
            emptyMessage={
              transactionsQuery.isLoading
                ? 'Loading recent activity…'
                : transactionsQuery.isError
                  ? 'Could not load transactions. Please try again.'
                  : `No ${selectedCurrency} transactions yet.`
            }
          />
        </>
      )}

      {activeModal === 'create-wallet' ? (
        <CreateWalletModal
          onClose={() => setActiveModal(null)}
          onSuccess={handleWalletCreated}
        />
      ) : null}

      {activeModal === 'deposit' && activeWallet ? (
        <DepositModal
          wallet={activeWallet}
          currencies={displayCurrencies}
          defaultCurrency={selectedCurrency}
          onClose={() => setActiveModal(null)}
          onSuccess={(transaction) =>
            handleTransactionSuccess(
              transaction,
              activeWallet.id,
              undefined,
              'Deposit submitted successfully.',
            )
          }
        />
      ) : null}

      {activeModal === 'withdraw' && activeWallet ? (
        <WithdrawModal
          wallet={activeWallet}
          currencies={displayCurrencies}
          defaultCurrency={selectedCurrency}
          onClose={() => setActiveModal(null)}
          onSuccess={(transaction) =>
            handleTransactionSuccess(
              transaction,
              activeWallet.id,
              undefined,
              'Withdrawal submitted successfully.',
            )
          }
        />
      ) : null}

      {activeModal === 'transfer' && activeWallet ? (
        <TransferModal
          sourceWallet={activeWallet}
          wallets={activeWallets}
          currencies={displayCurrencies}
          defaultCurrency={selectedCurrency}
          onClose={() => setActiveModal(null)}
          onSuccess={(transaction, destinationWalletId) =>
            handleTransactionSuccess(
              transaction,
              activeWallet.id,
              destinationWalletId,
              'Transfer submitted successfully.',
            )
          }
        />
      ) : null}

      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  )
}

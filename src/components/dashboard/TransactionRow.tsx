import type { Transaction } from '../../types/dashboard'
import { formatMoney } from '../../utils/format'

interface TransactionRowProps {
  transaction: Transaction
}

const formatAmount = (transaction: Transaction) => {
  const amount = formatMoney(transaction.amount, transaction.currency)
  return transaction.type === 'inflow' ? `+${amount}` : `−${amount}`
}

const statusStyles: Record<'PENDING' | 'FAILED', string> = {
  PENDING: 'bg-[#fdf5e6] text-[#9a6b16]',
  FAILED: 'bg-[#fdf1ef] text-[#9f2d20]',
}

export function TransactionRow({ transaction }: TransactionRowProps) {
  const status = transaction.status
  const badgeStatus = status === 'PENDING' || status === 'FAILED' ? status : null

  return (
    <div className="flex items-center gap-4 px-6 py-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#f0f4f2] text-xs font-semibold text-[#50716b]">
        {transaction.initial}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-[#294542]">{transaction.merchant}</p>
        <p className="mt-0.5 flex items-center gap-2 truncate text-xs text-[#899694]">
          <span className="truncate">{transaction.description}</span>
          {badgeStatus ? (
            <span
              className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${statusStyles[badgeStatus]}`}
            >
              {badgeStatus.toLowerCase()}
            </span>
          ) : null}
        </p>
      </div>
      <p className="hidden text-xs text-[#9aa4a1] sm:block">{transaction.date}</p>
      <p
        className={`text-sm font-medium ${
          transaction.type === 'inflow' ? 'text-[#3a8069]' : 'text-[#294542]'
        }`}
      >
        {formatAmount(transaction)}
      </p>
    </div>
  )
}

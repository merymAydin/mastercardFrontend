import type { Transaction } from '../../types/dashboard'
import { TransactionRow } from './TransactionRow'

interface TransactionListProps {
  transactions: Transaction[]
  emptyMessage?: string
}

export function TransactionList({
  transactions,
  emptyMessage = 'No transactions yet.',
}: TransactionListProps) {
  return (
    <section className="mt-8 border border-[#dce5e3] bg-white">
      <div className="flex items-center justify-between border-b border-[#e8edeb] px-6 py-5">
        <div>
          <h2 className="text-base font-semibold text-[#193d39]">Recent activity</h2>
          <p className="mt-1 text-xs text-[#87928f]">Your latest account movements</p>
        </div>
        <button
          type="button"
          className="text-xs font-medium text-[#3d7168] hover:text-[#174b47]"
        >
          View all
        </button>
      </div>
      {transactions.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-[#87928f]">{emptyMessage}</p>
      ) : (
        <div className="divide-y divide-[#edf0ef]">
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))}
        </div>
      )}
    </section>
  )
}

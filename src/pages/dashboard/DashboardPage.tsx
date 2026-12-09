import { BalanceSummary } from '../../components/dashboard/BalanceSummary'
import { MonthlySummary } from '../../components/dashboard/MonthlySummary'
import { TransactionList } from '../../components/dashboard/TransactionList'
import { mockMonthlySummary, mockTransactions, mockUserProfile, mockWallets } from '../../data/dashboardMockData'
import type { Balance } from '../../types/dashboard'

export function DashboardPage() {
  const totalBalance: Balance = {
    amount: mockWallets.reduce((total, wallet) => total + wallet.balance.amount, 0),
    currency: mockWallets[0].balance.currency,
  }

  return <div className="mx-auto max-w-5xl"><div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-sm text-[#75827f]">Wednesday, 9 December 2026</p><h1 className="text-[28px] font-semibold tracking-[-0.035em] text-[#102f2d]">Good morning, {mockUserProfile.firstName}</h1></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d8e5e1] bg-white px-3 py-1.5 text-xs font-medium text-[#41635e]"><span className="h-1.5 w-1.5 rounded-full bg-[#3b9a77]" />Demo account · Mock data</span></div><section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]"><BalanceSummary totalBalance={totalBalance} wallets={mockWallets} /><MonthlySummary summary={mockMonthlySummary} /></section><TransactionList transactions={mockTransactions} /><p className="mt-5 text-center text-[11px] text-[#9aa4a1]">Displayed information is sample data for interface preview purposes.</p></div>
}

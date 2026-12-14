import type { Balance } from '../../types/dashboard'
import type { Currency } from '../../types/api'
import { formatMoney } from '../../utils/format'

interface BalanceSummaryProps {
  totalBalance: Balance
  walletName: string
  currencies: Currency[]
  selectedCurrency: Currency
  onCurrencyChange: (currency: Currency) => void
  onSendMoney: () => void
  onAddMoney: () => void
  onWithdraw: () => void
  disabled?: boolean
}

export function BalanceSummary({
  totalBalance,
  walletName,
  currencies,
  selectedCurrency,
  onCurrencyChange,
  onSendMoney,
  onAddMoney,
  onWithdraw,
  disabled = false,
}: BalanceSummaryProps) {
  return (
    <div className="border border-[#dce5e3] bg-white p-6 sm:p-7">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#71807d]">Total balance</p>
          <p className="mt-3 text-[40px] font-semibold tracking-[-0.045em] text-[#102f2d]">
            {formatMoney(totalBalance.amount, totalBalance.currency)}
          </p>
          <p className="mt-1 text-xs text-[#87928f]">
            In {walletName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="balance-currency" className="sr-only">
            Display currency
          </label>
          <select
            id="balance-currency"
            value={selectedCurrency}
            onChange={(event) => onCurrencyChange(event.target.value as Currency)}
            className="rounded-md border border-[#dce5e3] bg-white px-2.5 py-2 text-xs font-medium text-[#3e5d59] outline-none focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20"
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="rounded-md border border-[#dce5e3] px-3 py-2 text-xs font-medium text-[#3e5d59] hover:bg-[#f5f8f7]"
          >
            View accounts
          </button>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onSendMoney}
          disabled={disabled}
          className="rounded-md bg-[#174b47] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#123d3a] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send money
        </button>
        <button
          type="button"
          onClick={onAddMoney}
          disabled={disabled}
          className="rounded-md border border-[#cfdcd8] bg-white px-4 py-2.5 text-sm font-medium text-[#31524e] hover:bg-[#f5f8f7] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Add money
        </button>
        <button
          type="button"
          onClick={onWithdraw}
          disabled={disabled}
          className="rounded-md border border-[#cfdcd8] bg-white px-4 py-2.5 text-sm font-medium text-[#31524e] hover:bg-[#f5f8f7] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Withdraw
        </button>
      </div>
    </div>
  )
}

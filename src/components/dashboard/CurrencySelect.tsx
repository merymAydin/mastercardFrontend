interface CurrencySelectProps {
  id: string
  value: string
  currencies: readonly string[]
  onChange: (currency: string) => void
  disabled?: boolean
}

export function CurrencySelect({ id, value, currencies, onChange, disabled }: CurrencySelectProps) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      className="w-full rounded-md border border-[#dce5e3] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] outline-none transition focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20 disabled:cursor-not-allowed disabled:bg-[#f5f8f7]"
    >
      {currencies.map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  )
}

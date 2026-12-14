export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-IE', {
      style: 'currency',
      currency,
    }).format(amount)
  } catch {
    return `${amount.toFixed(2)} ${currency}`
  }
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
  }).format(date)
}

export function formatFullDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatMonthLabel(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function isSameMonth(isoDate: string, reference: Date): boolean {
  const date = new Date(isoDate)
  return (
    !Number.isNaN(date.getTime()) &&
    date.getMonth() === reference.getMonth() &&
    date.getFullYear() === reference.getFullYear()
  )
}

export function getInitials(value: string): string {
  const localPart = value.split('@')[0] ?? value
  const parts = localPart.split(/[.\-_\s]+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return localPart.slice(0, 2).toUpperCase() || 'OW'
}

export function getDisplayName(email: string | null): string {
  if (!email) return 'there'
  const localPart = email.split('@')[0] ?? email
  const firstPart = localPart.split(/[.\-_\s]+/)[0] ?? localPart
  return firstPart.charAt(0).toUpperCase() + firstPart.slice(1)
}

export function getGreeting(date: Date): string {
  const hour = date.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

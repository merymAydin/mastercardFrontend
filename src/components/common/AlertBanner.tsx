interface AlertBannerProps {
  tone: 'error' | 'success'
  message: string
  onDismiss?: () => void
  className?: string
}

export function AlertBanner({ tone, message, onDismiss, className = '' }: AlertBannerProps) {
  const palette =
    tone === 'error'
      ? 'border-[#f3c7c1] bg-[#fdf1ef] text-[#9f2d20]'
      : 'border-[#bfe3d8] bg-[#eef8f4] text-[#146c57]'

  return (
    <div
      role="alert"
      className={`flex items-start justify-between gap-4 rounded-md border px-4 py-3 text-sm ${palette} ${className}`}
    >
      <p>{message}</p>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 text-base leading-none opacity-60 transition hover:opacity-100"
          aria-label="Dismiss message"
        >
          ×
        </button>
      ) : null}
    </div>
  )
}

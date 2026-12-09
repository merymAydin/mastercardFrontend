import { Link } from 'react-router-dom'
import { ROUTES } from '../utils/constants'

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <Link
        to={ROUTES.dashboard}
        className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline"
      >
        Back to Dashboard
      </Link>
    </main>
  )
}

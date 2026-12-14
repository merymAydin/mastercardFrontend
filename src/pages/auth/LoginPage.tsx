import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { login } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'
import { AlertBanner } from '../../components/common/AlertBanner'
import { getApiErrorMessage, getApiErrorStatus } from '../../utils/errors'
import { ROUTES } from '../../utils/constants'

const inputClass =
  'w-full rounded-md border border-[#dce5e3] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] outline-none transition placeholder:text-[#9aa4a1] focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { loginSuccess } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? ROUTES.dashboard

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      loginSuccess(data.token)
      navigate(redirectTo, { replace: true })
    },
    onError: (err) => {
      const status = getApiErrorStatus(err)
      if (status === 401) {
        setError('Invalid email or password.')
        return
      }
      setError(getApiErrorMessage(err, 'Unable to log in. Please try again.'))
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    mutation.mutate({ email: email.trim(), password })
  }

  return (
    <section className="w-full max-w-md rounded-xl border border-[#e4e8e7] bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#172B4D]">
        Welcome back
      </h1>
      <p className="mt-2 text-sm text-[#60706e]">
        Log in to manage your wallets and transactions.
      </p>

      {error ? <AlertBanner tone="error" message={error} className="mt-6" /> : null}

      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-[#294542]">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[#294542]">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full rounded-md bg-[#172B4D] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#123d3a] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#60706e]">
        New to OpenWallet?{' '}
        <Link
          to={ROUTES.register}
          className="font-medium text-[#16856B] underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </section>
  )
}

import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { register } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'
import { AlertBanner } from '../../components/common/AlertBanner'
import { getApiErrorMessage, getApiErrorStatus } from '../../utils/errors'
import { ROUTES } from '../../utils/constants'

const inputClass =
  'w-full rounded-md border border-[#dce5e3] bg-white px-3.5 py-2.5 text-sm text-[#172B4D] outline-none transition placeholder:text-[#9aa4a1] focus:border-[#16856B] focus:ring-2 focus:ring-[#16856B]/20'

export function RegisterPage() {
  const navigate = useNavigate()
  const { loginSuccess } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      loginSuccess(data.token)
      navigate(ROUTES.dashboard, { replace: true })
    },
    onError: (err) => {
      const status = getApiErrorStatus(err)
      if (status === 409) {
        setError('An account with this email already exists.')
        return
      }
      setError(getApiErrorMessage(err, 'Unable to create your account. Please try again.'))
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    mutation.mutate({ email: email.trim(), password })
  }

  return (
    <section className="w-full max-w-md rounded-xl border border-[#e4e8e7] bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#172B4D]">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-[#60706e]">
        Start managing your money with OpenWallet.
      </p>

      {error ? <AlertBanner tone="error" message={error} className="mt-6" /> : null}

      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium text-[#294542]">
            Email
          </label>
          <input
            id="register-email"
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
          <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium text-[#294542]">
            Password
          </label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
            placeholder="Choose a password"
          />
        </div>

        <div>
          <label htmlFor="register-confirm" className="mb-1.5 block text-sm font-medium text-[#294542]">
            Confirm password
          </label>
          <input
            id="register-confirm"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={inputClass}
            placeholder="Repeat your password"
          />
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full rounded-md bg-[#172B4D] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#123d3a] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#60706e]">
        Already have an account?{' '}
        <Link
          to={ROUTES.login}
          className="font-medium text-[#16856B] underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </section>
  )
}

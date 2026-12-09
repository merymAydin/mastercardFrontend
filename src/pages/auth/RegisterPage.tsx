import { Link } from 'react-router-dom'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'
import { ROUTES } from '../../utils/constants'

export function RegisterPage() {
  return (
    <PagePlaceholder
      title="Register"
      description="Placeholder for the registration form. Authentication is out of scope for OW-401."
    >
      <Link
        to={ROUTES.login}
        className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline"
      >
        Go to Login
      </Link>
    </PagePlaceholder>
  )
}

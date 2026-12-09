import { Link } from 'react-router-dom'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'
import { ROUTES } from '../../utils/constants'

export function LoginPage() {
  return (
    <PagePlaceholder
      title="Login"
      description="Placeholder for the login form. Authentication is out of scope for OW-401."
    >
      <Link
        to={ROUTES.register}
        className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline"
      >
        Go to Register
      </Link>
    </PagePlaceholder>
  )
}

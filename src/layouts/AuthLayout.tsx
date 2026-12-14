import { Outlet } from 'react-router-dom'
import { APP_NAME } from '../utils/constants'

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F8FA] px-4 py-10">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#172B4D] text-sm font-bold tracking-tight text-white">
          O
        </span>
        <span className="text-lg font-semibold tracking-[-0.02em] text-[#172B4D]">
          {APP_NAME}
        </span>
      </div>
      <Outlet />
    </div>
  )
}

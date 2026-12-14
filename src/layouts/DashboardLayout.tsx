import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { APP_NAME, ROUTES } from '../utils/constants'
import { getInitials } from '../utils/format'

export function DashboardLayout() {
  const { userEmail, logout } = useAuth()
  const initials = getInitials(userEmail ?? 'OpenWallet')

  return (
    <div className="min-h-screen bg-[#f7f8f8]">
      <header className="border-b border-[#e4e8e7] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <NavLink to={ROUTES.dashboard} className="flex items-center gap-2.5" aria-label={`${APP_NAME} home`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#123d3a] text-sm font-bold tracking-tight text-white">O</span>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#102f2d]">{APP_NAME}</span>
          </NavLink>
          <div className="flex items-center gap-4">
            <button className="hidden text-sm text-[#60706e] transition hover:text-[#102f2d] sm:block">Help centre</button>
            <span className="hidden h-5 w-px bg-[#e4e8e7] sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dce9e6] text-xs font-semibold text-[#1e5a53]">
                {initials}
              </span>
              <span
                className="hidden max-w-[180px] truncate text-sm font-medium text-[#294542] sm:block"
                title={userEmail ?? undefined}
              >
                {userEmail ?? 'Account'}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-md border border-[#dce5e3] px-3 py-1.5 text-xs font-medium text-[#3e5d59] transition hover:bg-[#f5f8f7]"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl">
        <aside className="hidden w-56 shrink-0 border-r border-[#e4e8e7] px-4 py-7 lg:block">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#899694]">Workspace</p>
          <nav className="space-y-1" aria-label="Main navigation">
            <NavLink to={ROUTES.dashboard} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-[#e8f1ef] text-[#174b47]' : 'text-[#687875] hover:bg-[#f1f4f3] hover:text-[#183c39]'}`}>
              <span className="text-base" aria-hidden="true">⌂</span> Overview
            </NavLink>
            {['Payments', 'Cards', 'Recipients'].map((item) => <button key={item} className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#687875] hover:bg-[#f1f4f3] hover:text-[#183c39]"><span className="w-4 text-center text-xs text-[#98a5a2]" aria-hidden="true">{item === 'Payments' ? '↗' : item === 'Cards' ? '▭' : '＋'}</span>{item}</button>)}
          </nav>
          <p className="mb-3 mt-10 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#899694]">Manage</p>
          <nav className="space-y-1">
            {['Settings', 'Support'].map((item) => <button key={item} className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#687875] hover:bg-[#f1f4f3] hover:text-[#183c39]"><span className="w-4 text-center text-xs text-[#98a5a2]" aria-hidden="true">{item === 'Settings' ? '·' : '?'}</span>{item}</button>)}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 px-5 py-8 lg:px-10 lg:py-10">
        <Outlet />
        </main>
      </div>
    </div>
  )
}

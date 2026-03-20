import { NavLink } from 'react-router-dom'
import { useAdminStore } from '@/store/adminStore'

const navItems = [
  { to: '/admin/metrics', label: 'Metrics Overview' },
  { to: '/admin/fraud', label: 'Fraud Queue' },
  { to: '/admin/forecast', label: 'Risk Forecast' },
]

export default function Sidebar() {
  const pendingFraudCount = useAdminStore(s => s.pendingFraudCount)

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col flex-shrink-0">
      <div className="px-6 py-5 border-b border-gray-700">
        <span className="text-lg font-bold tracking-tight">🛡️ GigShield</span>
        <p className="text-xs text-gray-400 mt-0.5">Admin Dashboard</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <span>{label}</span>
            {label === 'Fraud Queue' && pendingFraudCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {pendingFraudCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

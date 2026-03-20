import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/disruption', label: 'Disruption', icon: '📡' },
  { to: '/claims', label: 'Claims', icon: '📋' },
]

export default function BottomNav() {
  return (
    <nav className="bg-white border-t border-gray-200 shadow-md">
      <div className="flex justify-around items-center h-16">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 text-xs font-medium transition-colors ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              }`
            }
          >
            <span className="text-xl">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

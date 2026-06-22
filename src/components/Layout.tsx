import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Home,
  Leaf,
  LogOut,
  Moon,
  Plus,
  Settings as SettingsIcon,
  Sun,
} from 'lucide-react'
import { useTheme } from '../theme/ThemeContext'
import { useAuth } from '../auth/AuthContext'

function TabLink({
  to,
  icon,
  label,
  end,
}: {
  to: string
  icon: React.ReactNode
  label: string
  end?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1 text-xs font-medium transition-colors ${
          isActive
            ? 'text-leaf-600 dark:text-leaf-300'
            : 'text-bark-400 hover:text-leaf-600 dark:text-leaf-400'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  )
}

export default function Layout() {
  const { theme, toggle } = useTheme()
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-[100dvh] bg-cream text-bark-800 dark:bg-leaf-900 dark:text-leaf-50">
      <header className="safe-top sticky top-0 z-20 border-b border-bark-100/70 bg-cream/80 backdrop-blur dark:border-leaf-800 dark:bg-leaf-900/80">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
            aria-label="Verdant home"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-leaf-600 text-white">
              <Leaf size={18} />
            </span>
            <span className="font-serif text-lg font-semibold">Verdant</span>
          </button>
          <div className="flex items-center gap-1">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="rounded-lg p-2 text-bark-500 hover:bg-leaf-100 dark:text-leaf-200 dark:hover:bg-leaf-800"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={async () => {
                await signOut()
                navigate('/login')
              }}
              aria-label="Sign out"
              className="rounded-lg p-2 text-bark-500 hover:bg-leaf-100 dark:text-leaf-200 dark:hover:bg-leaf-800"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pb-28 pt-4">
        <Outlet />
      </main>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-bark-100 bg-cream/95 backdrop-blur dark:border-leaf-800 dark:bg-leaf-900/95">
        <div className="mx-auto flex max-w-2xl items-center justify-around gap-2 px-6 py-2">
          <TabLink to="/" icon={<Home size={22} />} label="Plants" end />
          <NavLink
            to="/plant/new"
            aria-label="Add a plant"
            className="grid h-12 w-12 -translate-y-3 place-items-center rounded-full bg-leaf-600 text-white shadow-soft transition hover:bg-leaf-700"
          >
            <Plus size={24} />
          </NavLink>
          <TabLink
            to="/settings"
            icon={<SettingsIcon size={22} />}
            label="Settings"
          />
        </div>
      </nav>
    </div>
  )
}

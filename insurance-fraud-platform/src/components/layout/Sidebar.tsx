import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  FileText,
  Search,
  BarChart3,
  Shield,
  Settings,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/claims/submit', icon: FileText, label: 'Submit Claim' },
  { path: '/investigations', icon: Search, label: 'Investigations' },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
]

const adminItems = [
  { path: '/admin', icon: Shield, label: 'Admin Panel' },
]

export default function Sidebar() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 glass border-r border-white/5 flex flex-col"
    >
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-teal/60 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-platinum">FraudGuard</h1>
            <p className="text-xs text-platinum/60">AI Detection</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item, i) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive
                  ? 'bg-teal/20 text-teal border border-teal/30'
                  : 'text-platinum/80 hover:bg-white/5 hover:text-platinum'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-teal' : 'text-platinum/60'}`} />
                <span className="flex-1 font-medium">{item.label}</span>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </>
            )}
          </NavLink>
        ))}
        {isAdmin && (
          <>
            <div className="pt-4 mt-4 border-t border-white/5">
              <p className="px-4 text-xs text-platinum/50 uppercase tracking-wider mb-2">Admin</p>
              {adminItems.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive ? 'bg-crimson/20 text-rosegold' : 'text-platinum/80 hover:bg-white/5'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="flex-1 font-medium">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </>
        )}
      </nav>
      <div className="p-4 border-t border-white/5">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-platinum/80 hover:bg-white/5 transition-all"
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </NavLink>
      </div>
    </motion.aside>
  )
}

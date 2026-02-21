import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Shield, Settings, Activity } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'

const mockUsers = [
  { id: '1', name: 'Admin User', email: 'admin@fraudguard.com', role: 'admin', lastActive: '2 min ago' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@insurance.com', role: 'investigator', lastActive: '1 hour ago' },
  { id: '3', name: 'John Doe', email: 'john@claims.com', role: 'user', lastActive: '3 hours ago' },
]

const roles = ['User', 'Investigator', 'Administrator']

export default function AdminPanel() {
  const [threshold, setThreshold] = useState(65)

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        <p className="text-platinum/70 mt-1">User management and system settings</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal" />
              User Management
            </h3>
            <div className="space-y-4">
              {mockUsers.map(user => (
                <div key={user.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <p className="font-medium text-white">{user.name}</p>
                    <p className="text-sm text-platinum/60">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      defaultValue={user.role}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-platinum text-sm focus:border-teal outline-none"
                    >
                      {roles.map(r => (
                        <option key={r} value={r.toLowerCase()}>{r}</option>
                      ))}
                    </select>
                    <span className="text-xs text-platinum/50">{user.lastActive}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-teal" />
              Fraud Threshold
            </h3>
            <div>
              <p className="text-platinum/80 mb-2">Claims above this score are auto-flagged</p>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="50"
                  max="90"
                  value={threshold}
                  onChange={e => setThreshold(Number(e.target.value))}
                  className="flex-1 accent-teal"
                />
                <span className="text-xl font-bold text-teal w-12">{threshold}%</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard hover={false}>
          <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal" />
            System Monitoring
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Active users', value: '24', status: 'normal' },
              { label: 'API latency', value: '42ms', status: 'normal' },
              { label: 'Error rate', value: '0.02%', status: 'normal' },
            ].map(metric => (
              <div key={metric.label} className="p-4 rounded-xl bg-white/5">
                <p className="text-sm text-platinum/60">{metric.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
                <p className="text-xs text-emerald mt-1">● {metric.status}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}

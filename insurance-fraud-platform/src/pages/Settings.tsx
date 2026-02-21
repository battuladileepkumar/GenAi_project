import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, Bell, Shield, Camera } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import GlassCard from '../components/ui/GlassCard'

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'notifications' | 'security'>('profile')
  const [name, setName] = useState(user?.name || '')
  const [email] = useState(user?.email || '')

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'password' as const, label: 'Password', icon: Lock },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'security' as const, label: 'Security', icon: Shield },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-platinum/70 mt-1">Manage your account</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="sm:w-48 flex-shrink-0">
          <GlassCard hover={false}>
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                    activeTab === tab.id ? 'bg-teal/20 text-teal' : 'text-platinum/80 hover:bg-white/5'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </GlassCard>
        </div>

        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-8"
          >
            {activeTab === 'profile' && (
              <>
                <h3 className="font-semibold text-white mb-6">Edit Profile</h3>
                <div className="flex items-center gap-6 mb-8">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-teal/30 flex items-center justify-center">
                      <User className="w-12 h-12 text-teal" />
                    </div>
                    <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-teal flex items-center justify-center">
                      <Camera className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div>
                    <p className="text-platinum/60 text-sm">Profile photo</p>
                    <button className="text-teal hover:underline text-sm mt-1">Upload new</button>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">Name</label>
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">Email</label>
                    <input
                      value={email}
                      readOnly
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum/70"
                    />
                    <p className="text-xs text-platinum/50 mt-1">Email cannot be changed</p>
                  </div>
                </div>
                <button className="mt-6 px-5 py-2.5 rounded-xl bg-teal text-white font-medium hover:bg-teal/90">
                  Save changes
                </button>
              </>
            )}

            {activeTab === 'password' && (
              <>
                <h3 className="font-semibold text-white mb-6">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">Current password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">New password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">Confirm new password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <button className="mt-6 px-5 py-2.5 rounded-xl bg-teal text-white font-medium hover:bg-teal/90">
                  Update password
                </button>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h3 className="font-semibold text-white mb-6">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Fraud alerts', desc: 'Get notified when high-risk claims are flagged' },
                    { label: 'Security warnings', desc: 'New login and security events' },
                    { label: 'Investigation updates', desc: 'Status changes on your assigned cases' },
                  ].map(pref => (
                    <div key={pref.label} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                      <div>
                        <p className="font-medium text-white">{pref.label}</p>
                        <p className="text-sm text-platinum/60">{pref.desc}</p>
                      </div>
                      <input type="checkbox" defaultChecked className="rounded accent-teal" />
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <>
                <h3 className="font-semibold text-white mb-6">Security Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <p className="font-medium text-white">Two-factor authentication</p>
                      <p className="text-sm text-platinum/60">Add an extra layer of security</p>
                    </div>
                    <span className="text-sm text-emerald">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                    <div>
                      <p className="font-medium text-white">Active sessions</p>
                      <p className="text-sm text-platinum/60">Manage your logged-in devices</p>
                    </div>
                    <a href="/security" className="text-teal hover:underline text-sm">View</a>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

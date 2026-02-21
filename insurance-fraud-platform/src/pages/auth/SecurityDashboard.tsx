import { motion } from 'framer-motion'
import { Shield, MapPin, Smartphone, CheckCircle } from 'lucide-react'

const recentLogins = [
  { location: 'New York, NY', device: 'Chrome on Windows', time: '2 hours ago', current: true },
  { location: 'San Francisco, CA', device: 'Safari on Mac', time: '1 day ago', current: false },
]
const devices = [
  { name: 'MacBook Pro', type: 'Current', lastActive: 'Active now' },
  { name: 'iPhone 14', type: 'Mobile', lastActive: '2 hours ago' },
]

export default function SecurityDashboard() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <div className="w-14 h-14 rounded-xl bg-teal/20 flex items-center justify-center">
          <Shield className="w-7 h-7 text-teal" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Security Dashboard</h1>
          <p className="text-platinum/70">Monitor your account security</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-white">Account protection score</h2>
          <span className="text-3xl font-bold text-teal">95%</span>
        </div>
        <div className="h-3 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '95%' }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-teal to-emerald rounded-full"
          />
        </div>
        <div className="flex gap-4 mt-4 flex-wrap">
          {['2FA enabled', 'Verified email', 'Strong password'].map((item, i) => (
            <span key={item} className="flex items-center gap-2 text-sm text-platinum/80">
              <CheckCircle className="w-4 h-4 text-teal" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal" />
            Recent login locations
          </h2>
          <div className="space-y-4">
            {recentLogins.map(login => (
              <div key={login.location} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <p className="font-medium text-platinum">{login.location}</p>
                  <p className="text-sm text-platinum/60">{login.device}</p>
                </div>
                <span className="text-sm text-platinum/60">
                  {login.current && <span className="text-teal font-medium">Current · </span>}
                  {login.time}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-teal" />
            Your devices
          </h2>
          <div className="space-y-4">
            {devices.map(device => (
              <div key={device.name} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <p className="font-medium text-platinum">{device.name}</p>
                  <p className="text-sm text-platinum/60">{device.type}</p>
                </div>
                <span className="text-sm text-teal">{device.lastActive}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

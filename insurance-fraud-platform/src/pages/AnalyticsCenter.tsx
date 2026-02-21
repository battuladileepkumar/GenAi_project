import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, TrendingUp, BarChart3 } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
} from 'recharts'
import { getAnalytics } from '../api/mockApi'
import GlassCard from '../components/ui/GlassCard'

const hotspotData = [
  { x: 40, y: 60, z: 200 },
  { x: 20, y: 80, z: 150 },
  { x: 70, y: 40, z: 180 },
  { x: 55, y: 70, z: 220 },
  { x: 80, y: 90, z: 100 },
  { x: 30, y: 30, z: 250 },
  { x: 60, y: 50, z: 190 },
]

export default function AnalyticsCenter() {
  const [analytics, setAnalytics] = useState<Awaited<ReturnType<typeof getAnalytics>> | null>(null)

  useEffect(() => {
    getAnalytics().then(setAnalytics)
  }, [])

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Analytics Center</h1>
        <p className="text-platinum/70 mt-1">Deep analytics and fraud insights</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-teal" />
              Fraud Hotspot Map
            </h3>
            <div className="h-64 rounded-xl bg-white/5 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" dataKey="x" name="Region X" stroke="#DDD0C8" />
                  <YAxis type="number" dataKey="y" name="Region Y" stroke="#DDD0C8" />
                  <ZAxis type="number" dataKey="z" range={[50, 400]} name="Claims" />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Scatter name="Hotspots" data={hotspotData} fill="#178582" fillOpacity={0.8} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-platinum/60 mt-4">Claim concentration by region — darker = higher volume</p>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal" />
              Monthly Fraud Trends
            </h3>
            {analytics && (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.fraudTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="#DDD0C8" fontSize={12} />
                    <YAxis stroke="#DDD0C8" fontSize={12} />
                    <Tooltip
                      contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Line type="monotone" dataKey="value" stroke="#BFA181" strokeWidth={2} dot={{ fill: '#BFA181' }} name="Flagged" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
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
            <BarChart3 className="w-5 h-5 text-teal" />
            Claim Pattern Clusters
          </h3>
          {analytics && (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.regionalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="region" stroke="#DDD0C8" fontSize={12} />
                  <YAxis stroke="#DDD0C8" fontSize={12} />
                  <Tooltip
                    contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Bar dataKey="fraudRate" fill="#C5ADC5" radius={[4, 4, 0, 0]} name="Fraud Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  )
}

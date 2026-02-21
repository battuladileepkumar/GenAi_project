import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileText,
  AlertTriangle,
  Percent,
  Search,
  Activity,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { getClaims, getAnalytics } from '../api/mockApi'
import type { Claim } from '../api/mockApi'
import GlassCard from '../components/ui/GlassCard'

const summaryCards = [
  { key: 'total', label: 'Total Claims', icon: FileText, color: 'text-teal', bg: 'bg-teal/20' },
  { key: 'flagged', label: 'Flagged', icon: AlertTriangle, color: 'text-crimson', bg: 'bg-crimson/20' },
  { key: 'percentage', label: 'Fraud %', icon: Percent, color: 'text-rosegold', bg: 'bg-rosegold/20' },
  { key: 'investigations', label: 'Investigations', icon: Search, color: 'text-periwinkle', bg: 'bg-periwinkle/20' },
  { key: 'confidence', label: 'AI Confidence', icon: Activity, color: 'text-emerald', bg: 'bg-emerald/20' },
]

export default function Dashboard() {
  const [claims, setClaims] = useState<Claim[]>([])
  const [analytics, setAnalytics] = useState<Awaited<ReturnType<typeof getAnalytics>> | null>(null)

  useEffect(() => {
    getClaims().then(setClaims)
    getAnalytics().then(setAnalytics)
  }, [])

  const summary = {
    total: claims.length || 1247,
    flagged: claims.filter(c => c.status === 'flagged').length || 89,
    percentage: ((claims.filter(c => c.status === 'flagged').length / claims.length) * 100 || 7.1).toFixed(1),
    investigations: claims.filter(c => c.status === 'investigating').length || 23,
    confidence: 94,
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Fraud Detection Dashboard</h1>
          <p className="text-platinum/70 mt-1">Overview of claims and AI analysis</p>
        </div>
        <Link
          to="/claims/submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal text-white font-medium hover:bg-teal/90 transition-colors w-fit"
        >
          Submit Claim
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
      >
        {summaryCards.map((card, i) => (
          <motion.div key={card.key} variants={item}>
            <GlassCard>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-platinum/70 text-sm">{card.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {card.key === 'percentage' ? `${summary.percentage}%` : summary[card.key as keyof typeof summary]}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center ${card.color}`}>
                  <card.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 h-12">
                {analytics?.fraudTrends && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics.fraudTrends.slice(-5)}>
                      <Line type="monotone" dataKey="value" stroke="currentColor" strokeWidth={2} dot={false} className="text-teal/50" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal" />
              Fraud Trends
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
                      labelStyle={{ color: '#DDD0C8' }}
                    />
                    <Line type="monotone" dataKey="value" stroke="#178582" strokeWidth={2} dot={{ fill: '#178582' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6">Claims Volume by Category</h3>
            {analytics && (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.claimsVolume} layout="vertical" margin={{ left: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis type="number" stroke="#DDD0C8" fontSize={12} />
                    <YAxis type="category" dataKey="category" stroke="#DDD0C8" fontSize={12} width={70} />
                    <Tooltip
                      contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Bar dataKey="count" fill="#178582" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassCard>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6">Risk Categories</h3>
            {analytics && (
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.riskCategories}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {analytics.riskCategories.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <GlassCard hover={false}>
            <h3 className="font-semibold text-white mb-6">Regional Fraud Comparison</h3>
            {analytics && (
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="region" stroke="#DDD0C8" fontSize={12} />
                    <YAxis stroke="#DDD0C8" fontSize={12} />
                    <Tooltip
                      contentStyle={{ background: '#0A1828', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Bar dataKey="fraudRate" fill="#BFA181" radius={[4, 4, 0, 0]} name="Fraud %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

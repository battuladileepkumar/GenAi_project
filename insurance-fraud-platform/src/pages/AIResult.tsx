import { useState, useEffect } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, DollarSign, MapPin, User } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'

export default function AIResult() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const state = location.state as { fraudScore?: number; confidence?: number; riskCategory?: 'Low' | 'Medium' | 'High' } | null
  const targetScore = state?.fraudScore ?? 72
  const targetConfidence = state?.confidence ?? 91
  const [score, setScore] = useState(0)
  const [confidence, setConfidence] = useState(0)
  const [riskCategory, setRiskCategory] = useState<'Low' | 'Medium' | 'High'>('Medium')

  useEffect(() => {
    const t = setTimeout(() => {
      setScore(targetScore)
      setConfidence(targetConfidence)
      setRiskCategory(state?.riskCategory ?? (targetScore > 70 ? 'High' : targetScore > 40 ? 'Medium' : 'Low'))
    }, 500)
    return () => clearTimeout(t)
  }, [targetScore, targetConfidence, state?.riskCategory])

  const explanations = [
    { icon: DollarSign, title: 'Unusual claim amount', desc: 'Amount is 2.3x higher than average for this policy type', risk: true },
    { icon: User, title: 'Repeated claimant activity', desc: '3 previous claims in the last 12 months', risk: true },
    { icon: MapPin, title: 'Location anomaly', desc: 'Incident location differs from policy address', risk: false },
  ]

  const riskColors = {
    Low: 'text-emerald bg-emerald/20',
    Medium: 'text-rosegold bg-rosegold/20',
    High: 'text-crimson bg-crimson/20',
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">AI Analysis Result</h1>
          <p className="text-platinum/70 mt-1">Claim {id}</p>
        </div>
        <Link
          to="/investigations"
          className="px-5 py-2.5 rounded-xl border border-white/20 text-platinum hover:bg-white/5"
        >
          View in Investigations
        </Link>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard>
            <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-teal" />
              Fraud Risk Score
            </h3>
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#970747"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(score / 100) * 283} 283`}
                    initial={{ strokeDasharray: '0 283' }}
                    animate={{ strokeDasharray: `${(score / 100) * 283} 283` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-4xl font-bold text-white"
                  >
                    {score}%
                  </motion.span>
                </div>
              </div>
            </div>
            <p className="text-center text-platinum/70 mt-4">AI confidence: {confidence}%</p>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard>
            <h3 className="font-semibold text-white mb-4">Risk Category</h3>
            <span className={`inline-block px-4 py-2 rounded-xl font-medium ${riskColors[riskCategory]}`}>
              {riskCategory} Risk
            </span>
            <p className="text-platinum/70 mt-6">
              This claim has been analyzed by our AI model. Based on the risk score, we recommend{' '}
              {riskCategory === 'High' ? 'manual investigation before approval.' : riskCategory === 'Medium' ? 'additional documentation review.' : 'standard processing.'}
            </p>
            <div className="mt-6 p-4 rounded-xl bg-white/5">
              <p className="text-sm text-platinum/80">
                <strong>Next steps:</strong> {riskCategory === 'High' ? 'Assign to investigator' : 'Review and approve'}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-semibold text-white mb-4">Explanation Cards</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {explanations.map((ex, i) => (
            <GlassCard key={ex.title}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${ex.risk ? 'bg-crimson/20 text-crimson' : 'bg-teal/20 text-teal'}`}>
                  <ex.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-white">{ex.title}</p>
                  <p className="text-sm text-platinum/70 mt-1">{ex.desc}</p>
                </div>
                {ex.risk ? (
                  <AlertTriangle className="w-5 h-5 text-crimson flex-shrink-0" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-teal flex-shrink-0" />
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

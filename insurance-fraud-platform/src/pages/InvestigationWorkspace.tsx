import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronRight, FileText, Calendar, DollarSign, Filter } from 'lucide-react'
import { getClaims } from '../api/mockApi'
import type { Claim } from '../api/mockApi'
import GlassCard from '../components/ui/GlassCard'

export default function InvestigationWorkspace() {
  const [claims, setClaims] = useState<Claim[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selected, setSelected] = useState<Claim | null>(null)

  useEffect(() => {
    getClaims({ search: search || undefined, status: statusFilter === 'all' ? undefined : statusFilter }).then(setClaims)
  }, [search, statusFilter])

  const statusColors: Record<string, string> = {
    pending: 'bg-platinum/20 text-platinum',
    flagged: 'bg-crimson/20 text-crimson',
    approved: 'bg-emerald/20 text-emerald',
    rejected: 'bg-charcoal/50 text-platinum',
    investigating: 'bg-rosegold/20 text-rosegold',
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Investigation Workspace</h1>
        <p className="text-platinum/70 mt-1">Search and manage claims</p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <GlassCard hover={false}>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-platinum/50" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search claims..."
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder-platinum/40 focus:border-teal outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
              >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="flagged">Flagged</option>
                <option value="investigating">Investigating</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              <AnimatePresence>
                {claims.map((claim, i) => (
                  <motion.div
                    key={claim.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    onClick={() => setSelected(claim)}
                    className={`p-4 rounded-xl cursor-pointer transition-colors flex items-center justify-between ${
                      selected?.id === claim.id ? 'bg-teal/20 border border-teal/30' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-teal/20 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-teal" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-white truncate">{claim.claimantName}</p>
                        <p className="text-sm text-platinum/60">{claim.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[claim.status]}`}>
                        {claim.status}
                      </span>
                      <span className="text-teal">{claim.fraudScore}%</span>
                      <ChevronRight className="w-5 h-5 text-platinum/50" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </GlassCard>
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:w-96 flex-shrink-0"
            >
              <GlassCard hover={false}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-white">Claim Details</h3>
                  <button onClick={() => setSelected(null)} className="text-platinum/60 hover:text-white">
                    ×
                  </button>
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-platinum/60">Claimant</p>
                    <p className="font-medium text-white">{selected.claimantName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-platinum/60">Policy</p>
                    <p className="font-medium text-white">{selected.policyNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-platinum/60">Amount</p>
                    <p className="font-medium text-white">${selected.claimAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-platinum/60">Status</p>
                    <span className={`inline-block px-2.5 py-1 rounded-lg text-sm font-medium ${statusColors[selected.status]}`}>
                      {selected.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-platinum/60">Fraud Score</p>
                    <div className="mt-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selected.fraudScore}%` }}
                        className="h-full bg-crimson rounded-full"
                      />
                    </div>
                    <p className="text-sm text-platinum mt-1">{selected.fraudScore}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-platinum/60">Submitted</p>
                    <p className="font-medium text-white">
                      {new Date(selected.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <h4 className="font-medium text-white mb-3">Timeline</h4>
                  <div className="space-y-3">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-teal mt-1.5" />
                      <div>
                        <p className="text-sm text-platinum">Claim submitted</p>
                        <p className="text-xs text-platinum/50">{new Date(selected.submittedAt).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-rosegold mt-1.5" />
                      <div>
                        <p className="text-sm text-platinum">AI analysis completed</p>
                        <p className="text-xs text-platinum/50">Score: {selected.fraudScore}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Shield, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
    toast.success('Reset link sent to your email')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-midnight">
      <div className="absolute inset-0 bg-gradient-to-br from-teal/10 via-transparent to-rosegold/10 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8 shadow-xl">
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-teal flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white text-center mb-2">Reset password</h1>
          <p className="text-platinum/70 text-center mb-8">
            {sent ? "We've sent you a link to reset your password." : 'Enter your email to receive a reset link.'}
          </p>

          {sent ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center mx-auto">
                <Mail className="w-8 h-8 text-teal" />
              </div>
              <p className="text-platinum/80 text-sm">
                Check your inbox at <strong className="text-platinum">{email}</strong>
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-teal hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to sign in
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-platinum/80 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-platinum/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum placeholder-platinum/40 focus:border-teal focus:ring-1 focus:ring-teal/50 outline-none transition-all"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-teal text-white font-semibold hover:bg-teal/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </span>
                ) : (
                  'Send reset link'
                )}
              </motion.button>
            </form>
          )}

          <p className="mt-6 text-center">
            <Link to="/login" className="text-platinum/60 hover:text-teal transition-colors text-sm">
              ← Back to sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

export default function OTPVerification() {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const { verifyOTP } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').slice(0, 6).split('')
      const newCode = [...code]
      digits.forEach((d, i) => { if (index + i < 6) newCode[index + i] = d })
      setCode(newCode)
      const next = Math.min(index + digits.length, 5)
      inputRefs.current[next]?.focus()
      return
    }
    const digit = value.replace(/\D/g, '')
    const newCode = [...code]
    newCode[index] = digit
    setCode(newCode)
    if (digit && index < 5) inputRefs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const otp = code.join('')
    if (otp.length !== 6) {
      toast.error('Please enter the 6-digit code')
      return
    }
    setLoading(true)
    const result = await verifyOTP(otp)
    setLoading(false)
    if (result.success) {
      toast.success('Email verified!')
      navigate('/dashboard')
    } else {
      toast.error(result.error || 'Invalid code')
    }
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
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center">
              <Shield className="w-10 h-10 text-teal" />
            </div>
          </motion.div>
          <h1 className="text-2xl font-bold text-white text-center mb-2">Verify your email</h1>
          <p className="text-platinum/70 text-center mb-8">
            We sent a 6-digit code to your email. Enter it below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex justify-center gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={el => { inputRefs.current[i] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  className="w-12 h-14 text-center text-xl font-semibold rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal focus:ring-2 focus:ring-teal/50 outline-none transition-all"
                />
              ))}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-teal text-white font-semibold hover:bg-teal/90 disabled:opacity-50 transition-all"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm text-platinum/60">
            Didn't receive the code? <button className="text-teal hover:underline">Resend</button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

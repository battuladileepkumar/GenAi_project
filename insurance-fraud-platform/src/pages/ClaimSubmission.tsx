import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, FileText, Check } from 'lucide-react'
import { submitClaim } from '../api/mockApi'
import toast from 'react-hot-toast'

const steps = [
  'Customer Information',
  'Policy Details',
  'Incident Description',
  'Claim Amount',
  'Evidence Upload',
  'Review',
]

export default function ClaimSubmission() {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    policyNumber: '',
    policyType: 'Auto',
    incidentDate: '',
    description: '',
    amount: '',
    files: [] as File[],
  })
  const navigate = useNavigate()

  const update = (k: string, v: unknown) => setFormData(prev => ({ ...prev, [k]: v }))

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    update('files', [...formData.files, ...files])
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    update('files', [...formData.files, ...files])
  }

  const removeFile = (i: number) => {
    update('files', formData.files.filter((_, idx) => idx !== i))
  }

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1)
    else handleSubmit()
  }

  const prev = () => setStep(Math.max(0, step - 1))

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const result = await submitClaim(formData)
      if (result.success) {
        toast.success('Claim submitted! Analyzing...')
        navigate(`/claims/result/${result.claimId}`, { state: result })
      }
    } catch {
      toast.error('Submission failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Submit Claim</h1>
        <p className="text-platinum/70 mt-1">Multi-step claim submission</p>
      </motion.div>

      <div className="mt-8">
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div
              key={s}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
                i === step ? 'bg-teal/20 text-teal' : i < step ? 'bg-teal/10 text-teal/80' : 'bg-white/5 text-platinum/50'
              }`}
            >
              {i < step ? <Check className="w-4 h-4" /> : <span className="w-4 h-4 rounded-full border border-current" />}
              {s}
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Customer Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">First name</label>
                    <input
                      value={formData.firstName}
                      onChange={e => update('firstName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-platinum/80 mb-2">Last name</label>
                    <input
                      value={formData.lastName}
                      onChange={e => update('lastName', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => update('email', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Phone</label>
                  <input
                    value={formData.phone}
                    onChange={e => update('phone', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Policy Details</h3>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Policy number</label>
                  <input
                    value={formData.policyNumber}
                    onChange={e => update('policyNumber', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                    placeholder="POL-12345"
                  />
                </div>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Policy type</label>
                  <select
                    value={formData.policyType}
                    onChange={e => update('policyType', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                  >
                    <option value="Auto">Auto</option>
                    <option value="Property">Property</option>
                    <option value="Health">Health</option>
                    <option value="Life">Life</option>
                  </select>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Incident Description</h3>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Incident date</label>
                  <input
                    type="date"
                    value={formData.incidentDate}
                    onChange={e => update('incidentDate', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={e => update('description', e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none resize-none"
                    placeholder="Describe the incident in detail..."
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Claim Amount</h3>
                <div>
                  <label className="block text-sm text-platinum/80 mb-2">Amount ($)</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={e => update('amount', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-platinum focus:border-teal outline-none"
                    placeholder="5000"
                  />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Evidence Upload</h3>
                <div
                  onDragOver={e => e.preventDefault()}
                  onDrop={handleFileDrop}
                  className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center hover:border-teal/50 transition-colors"
                >
                  <Upload className="w-12 h-12 text-platinum/50 mx-auto mb-4" />
                  <p className="text-platinum/80 mb-2">Drag and drop files or click to upload</p>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer text-teal hover:underline">
                    Choose files
                  </label>
                </div>
                {formData.files.length > 0 && (
                  <div className="space-y-2">
                    {formData.files.map((f, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-teal" />
                          <span className="text-platinum truncate max-w-[200px]">{f.name}</span>
                        </div>
                        <button onClick={() => removeFile(i)} className="text-crimson hover:opacity-80">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-semibold text-white">Review</h3>
                <div className="space-y-4 text-platinum/90">
                  <p><strong className="text-platinum">Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong className="text-platinum">Email:</strong> {formData.email}</p>
                  <p><strong className="text-platinum">Policy:</strong> {formData.policyNumber} ({formData.policyType})</p>
                  <p><strong className="text-platinum">Amount:</strong> ${formData.amount}</p>
                  <p><strong className="text-platinum">Files:</strong> {formData.files.length} uploaded</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-10 pt-6 border-t border-white/10">
            <button
              onClick={prev}
              disabled={step === 0}
              className="px-5 py-2.5 rounded-xl border border-white/20 text-platinum hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <motion.button
              onClick={next}
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-2.5 rounded-xl bg-teal text-white font-medium hover:bg-teal/90 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : step === 5 ? 'Submit' : 'Next'}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

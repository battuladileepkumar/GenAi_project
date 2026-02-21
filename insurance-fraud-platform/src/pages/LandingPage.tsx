import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Shield, Zap, BarChart3, CheckCircle } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import AnimatedCounter from '../components/ui/AnimatedCounter'

const stats = [
  { label: 'Claims Analyzed', value: 2500000, suffix: '+' },
  { label: 'Fraud Detected', value: 18420, suffix: '' },
  { label: 'Processing Speed', value: 2, suffix: 's avg' },
  { label: 'Accuracy Rate', value: 98, suffix: '%' },
]

const videoCards = [
  {
    title: 'AI Analyzing Claims',
    description: 'Watch how our AI processes and scores claims in real-time',
    gradient: 'from-teal/50 to-transparent',
  },
  {
    title: 'Fraud Detection Workflow',
    description: 'End-to-end workflow from submission to investigation',
    gradient: 'from-rosegold/50 to-transparent',
  },
  {
    title: 'Investigator Tools',
    description: 'Powerful tools for deep-dive claim analysis',
    gradient: 'from-periwinkle/50 to-transparent',
  },
  {
    title: 'Live Analytics Dashboard',
    description: 'Real-time fraud trends and insights',
    gradient: 'from-lavender/50 to-transparent',
  },
]

const testimonials = [
  {
    quote: 'FraudGuard reduced our false positives by 40% and cut investigation time in half.',
    author: 'Sarah Chen',
    role: 'VP of Claims, Apex Insurance',
    avatar: 'SC',
  },
  {
    quote: 'The AI insights are remarkably accurate. It\'s like having an expert analyst on every claim.',
    author: 'Marcus Johnson',
    role: 'Fraud Director, SafeGuard Mutual',
    avatar: 'MJ',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-midnight text-platinum overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-teal/5 to-midnight" />
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(23,133,130,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(191,161,129,0.1) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-teal/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-platinum">FraudGuard</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-platinum/80 hover:text-teal transition-colors">
            Sign in
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2.5 rounded-xl bg-teal text-white font-medium hover:bg-teal/90 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-8 pt-20 pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold text-white max-w-4xl mx-auto leading-tight"
          >
            AI-Powered Insurance
            <br />
            <span className="bg-gradient-to-r from-teal to-rosegold bg-clip-text text-transparent">
              Fraud Detection
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-xl text-platinum/80 max-w-2xl mx-auto"
          >
            Detect fraud in seconds with machine learning. Reduce losses, streamline investigations,
            and protect your business.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/signup"
              className="px-8 py-4 rounded-xl bg-teal text-white font-semibold hover:bg-teal/90 transition-colors shadow-glow"
            >
              Start Free Trial
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 rounded-xl glass border border-white/20 text-platinum font-semibold hover:bg-white/5 transition-colors"
            >
              View Demo
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Video Feature Cards */}
      <section className="relative z-10 px-8 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center text-white mb-12"
        >
          See FraudGuard in Action
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {videoCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-midnight/50 mb-4 group cursor-pointer">
                  <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient} opacity-60 group-hover:opacity-80 transition-opacity`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
                    >
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </motion.div>
                  </div>
                </div>
                <h3 className="font-semibold text-white mb-1">{card.title}</h3>
                <p className="text-sm text-platinum/70">{card.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Stats */}
      <section className="relative z-10 px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-white mb-16"
          >
            Trusted by Leading Insurers
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-teal mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-platinum/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-white mb-16"
          >
            Built for Modern Insurance
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Real-Time Analysis', desc: 'Process claims in seconds with AI-powered scoring' },
              { icon: BarChart3, title: 'Actionable Insights', desc: 'Visual dashboards and detailed analytics' },
              { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade encryption and compliance' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <GlassCard>
                  <f.icon className="w-12 h-12 text-teal mb-4" />
                  <h3 className="font-semibold text-white text-lg mb-2">{f.title}</h3>
                  <p className="text-platinum/70">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="relative z-10 px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass rounded-3xl p-12 text-center"
        >
          <CheckCircle className="w-16 h-16 text-teal mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-white mb-4">Enterprise-Grade Security</h2>
          <p className="text-platinum/80 mb-8">
            SOC 2 Type II compliant. End-to-end encryption. Role-based access control.
            Your data stays protected.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-teal" /> 256-bit encryption</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-teal" /> MFA support</span>
            <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-teal" /> Audit logs</span>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 px-8 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center text-white mb-16"
        >
          What Our Customers Say
        </motion.h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard>
                <p className="text-platinum/90 italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal/30 flex items-center justify-center font-semibold text-teal">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-sm text-platinum/60">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-8 py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fraud Detection?
          </h2>
          <p className="text-xl text-platinum/80 mb-10">
            Join leading insurers using AI to protect their business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="px-10 py-4 rounded-xl bg-teal text-white font-semibold hover:bg-teal/90 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              to="/login"
              className="px-10 py-4 rounded-xl border border-white/20 text-platinum hover:bg-white/5 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-platinum/60">© 2024 FraudGuard AI. All rights reserved.</span>
          <div className="flex gap-8">
            <Link to="/login" className="text-platinum/60 hover:text-teal transition-colors">Privacy</Link>
            <Link to="/login" className="text-platinum/60 hover:text-teal transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

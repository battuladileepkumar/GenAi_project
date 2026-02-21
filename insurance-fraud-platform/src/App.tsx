import { Routes, Route, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import ForgotPassword from './pages/auth/ForgotPassword'
import OTPVerification from './pages/auth/OTPVerification'
import TwoFactorAuth from './pages/auth/TwoFactorAuth'
import SecurityDashboard from './pages/auth/SecurityDashboard'
import Dashboard from './pages/Dashboard'
import ClaimSubmission from './pages/ClaimSubmission'
import AIResult from './pages/AIResult'
import InvestigationWorkspace from './pages/InvestigationWorkspace'
import AnalyticsCenter from './pages/AnalyticsCenter'
import AdminPanel from './pages/AdminPanel'
import Settings from './pages/Settings'

function App() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-midnight">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-teal/30 border-t-teal rounded-full"
        />
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" /> : <Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify" element={<OTPVerification />} />
        <Route path="/2fa" element={<TwoFactorAuth />} />
        
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/security" element={<SecurityDashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/claims/submit" element={<ClaimSubmission />} />
          <Route path="/claims/result/:id" element={<AIResult />} />
          <Route path="/investigations" element={<InvestigationWorkspace />} />
          <Route path="/analytics" element={<AnalyticsCenter />} />
          <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminPanel /></ProtectedRoute>} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default App

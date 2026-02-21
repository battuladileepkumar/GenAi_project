import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Shield, Search, Info } from 'lucide-react'
import { useNotifications } from '../../contexts/NotificationContext'
import type { Notification, NotificationType } from '../../contexts/NotificationContext'

const icons: Record<NotificationType, typeof AlertTriangle> = {
  fraud_alert: AlertTriangle,
  security: Shield,
  investigation: Search,
  info: Info,
}

const colors: Record<NotificationType, string> = {
  fraud_alert: 'text-crimson',
  security: 'text-teal',
  investigation: 'text-rosegold',
  info: 'text-periwinkle',
}

export default function NotificationPanel({ onClose }: { onClose: () => void }) {
  const { notifications, markAsRead, markAllAsRead } = useNotifications()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <motion.div
      ref={panelRef}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute right-0 mt-2 w-96 max-h-[400px] glass rounded-xl shadow-xl z-50 overflow-hidden"
    >
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h3 className="font-semibold text-platinum">Notifications</h3>
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllAsRead}
            className="text-sm text-teal hover:underline"
          >
            Mark all read
          </button>
        )}
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-platinum/60">No notifications</div>
        ) : (
          notifications.map(n => {
            const Icon = icons[n.type]
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  markAsRead(n.id)
                }}
                className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${!n.read ? 'bg-teal/5' : ''}`}
              >
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${colors[n.type]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-platinum">{n.title}</p>
                    <p className="text-sm text-platinum/70 truncate">{n.message}</p>
                    <p className="text-xs text-platinum/50 mt-1">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}

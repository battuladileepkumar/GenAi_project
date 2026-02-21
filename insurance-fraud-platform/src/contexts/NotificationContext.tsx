import React, { createContext, useContext, useState, useCallback } from 'react'

export type NotificationType = 'fraud_alert' | 'security' | 'investigation' | 'info'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: Date
  metadata?: Record<string, unknown>
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'fraud_alert',
    title: 'High-Risk Claim Flagged',
    message: 'Claim #2024-0847 has been flagged with 92% fraud probability',
    read: false,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: '2',
    type: 'security',
    title: 'New Login Detected',
    message: 'A new device logged into your account from New York, NY',
    read: false,
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: '3',
    type: 'investigation',
    title: 'Investigation Update',
    message: 'Case #INV-2041 status changed to Under Review',
    read: true,
    createdAt: new Date(Date.now() - 86400000),
  },
]

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
    setNotifications(prev => [
      {
        ...notification,
        id: Date.now().toString(),
        read: false,
        createdAt: new Date(),
      },
      ...prev,
    ])
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification,
        removeNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

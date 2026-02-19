import { notificationConfig } from '@/config/notifications'

export function useNotifications() {
  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      console.warn('Este navegador no soporta notificaciones')
      return false
    }

    if (Notification.permission === 'granted') {
      return true
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission()
      return permission === 'granted'
    }

    return false
  }

  const sendPushNotification = async (title, options = {}) => {
    const hasPermission = await requestNotificationPermission()
    
    if (hasPermission) {
      new Notification(title, {
        icon: '/favicon.ico',
        ...options
      })
      return true
    }
    
    return false
  }

  const sendEmailNotification = async (subject, body) => {
    const to = notificationConfig.adminEmail
    console.log('📧 Email notification:', { to, subject, body })
    // Aquí integrarías un servicio de email real (SendGrid, Mailgun, etc.)
    return true
  }

  return {
    requestNotificationPermission,
    sendPushNotification,
    sendEmailNotification
  }
}

import { createContext, useState, useRef } from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotification] = useState('')
  const timeoutRef = useRef(null)

  const notify = (message, seconds = 5) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setNotification(message)
    timeoutRef.current = setTimeout(() => {
      setNotification('')
      timeoutRef.current = null
    }, seconds * 1000)
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {children}
    </NotificationContext.Provider>
  )
}

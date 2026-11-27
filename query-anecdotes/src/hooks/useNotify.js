import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

export const useNotificationValue = () => {
  const { notification } = useContext(NotificationContext)
  return notification
}

const useNotify = () => {
  const { notify } = useContext(NotificationContext)
  return notify
}

export default useNotify

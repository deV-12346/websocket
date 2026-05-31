"use client"
import { SocketProvider } from '../../context/socketProvider'
import Notification from './notification'

const NotificationMain = () => {
  return (
    <SocketProvider namespace='notification'>
     <Notification />
    </SocketProvider>
  )
}

export default NotificationMain
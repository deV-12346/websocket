"use client"
import { useSocket } from '@/src/context/socketProvider'
import React from 'react'

const Notification = () => {
    const {socket,isConnected} = useSocket()
    console.log("notification .......",socket)
    console.log("notification connection",isConnected)
  return (
    <div>
        this is a notifcation component
    </div>
  )
}

export default Notification
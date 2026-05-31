"use client"
import React, { useEffect } from 'react'
import { useSocket } from '../context/socketProvider'

const Chat = () => {
  const {socket,isConnected} = useSocket()
  console.log(socket)
  console.log(isConnected)
  return (
    <div>
        hello from chat
    </div>
  )
}

export default Chat
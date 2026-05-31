"use client"
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import React from "react";
import { getSocket } from "../libs/socket";
interface SocketContextType {
    socket:Socket | null;
    isConnected:boolean
}
const SocketContext = createContext<SocketContextType>({
    socket:null,
    isConnected:false
})
export const SocketProvider = ({namespace,children}:
    {namespace:string,children:React.ReactNode}) =>{
       const socketRef = useRef<Socket | null>(null)
       const [isConnected, setIsConnected] = useState(false)  
       useEffect(()=>{
        console.log("use effect start ......")
        const socketInstance = getSocket(namespace)
        console.log("socket instance ",socketInstance)
        socketRef.current = socketInstance
        socketInstance.on('connect',()=>{
            console.log("user connected to socket")
            setIsConnected(true)
        })
        socketInstance.on('disconnect',()=>{
            console.log("user connected to socket")
        })
        return () =>{
            socketInstance.off()
            socketInstance.disconnect()
        }
       },[namespace])
       const value = {
        socket:socketRef.current,
        isConnected
       }
       return <SocketContext.Provider value={value}>
        {children}
       </SocketContext.Provider>
}
export const useSocket = () => useContext(SocketContext)
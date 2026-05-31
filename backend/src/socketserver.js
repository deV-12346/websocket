import {Server} from "socket.io"
import {app} from "./index.js"
export const initializeSocket = (server)=>{
    const io = new Server(server,{
    cors:{
        origin:"http://localhost:3000",
        methods:["GET","POST"]
    }
    })
    const chatNameSpace = io.of('/chat')
    chatNameSpace.on('connection',(socket)=>{
    console.log("User connected on chat",socket.id)
    socket.on('disconnect',()=>{
        console.log("User disconnected on chat")
    })
    })
    const notificationSpace = io.of('/notification')
    notificationSpace.on("connection",(socket)=>{
        console.log("user connected to notification....",socket.id)
        socket.on('disconnect',()=>{
        console.log("User disconnected on notification")
    })
    })
    return io
}
import {Socket,io} from "socket.io-client"
const sockets :Record<string,Socket> = {}
export const getSocket = (namespace:string)=>{
    if(!sockets[namespace]){
        console.log("me chala")
        sockets[namespace] = io(`http://localhost:4000/${namespace}`,{
            transports:['websocket'],
        })
    }
    return sockets[namespace]
}

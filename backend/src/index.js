import express from "express"
import http from "http"
import cors from "cors"
import { initializeSocket } from "./socketserver.js"
export const app = express()
const PORT = 4000
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}))
const server = http.createServer(app)
initializeSocket(server)
server.listen(PORT,()=>{
    console.log("Server running on ",PORT)
})
import Chat from '@/src/.pages/chat'
import { SocketProvider } from '@/src/context/socketProvider'

const page = () => {
  return (
    <SocketProvider namespace='chat'>
     <Chat/>
    </SocketProvider>
  )
}

export default page
import { Socket } from 'socket.io';
import { SocketEvents, SocketData } from './types';
import { handleLeaveRoom } from './room-handler';
import { decrementSocketConnection } from '@/backend/rate-limit';

export async function handleDisconnect(socket: Socket<SocketEvents, SocketEvents, object, SocketData>) {
  console.log('User disconnected:', socket.id);

  if (socket.data.clientIp) {
    await decrementSocketConnection(socket.data.clientIp);
  }
  if (socket.data.roomId && socket.data.userId) {
    await handleLeaveRoom(socket, socket.data.roomId, false); // false indicates disconnect
  }
}

import { Server as IOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { Socket } from 'socket.io';
import { SocketEvents, SocketData } from './types';
import { registerRoomHandlers } from './room-handler';
import { registerVideoHandlers } from './video-handler';
import { registerChatHandlers } from './chat-handler';
import { handleDisconnect } from './handleDisconnect';
import {
  checkSocketConnectionAllowed,
  decrementSocketConnection,
} from '@/backend/rate-limit';

let io: IOServer | undefined;

export function initSocketIO(httpServer: HTTPServer): IOServer {
  if (io) {
    return io;
  }
  io = new IOServer(httpServer, {
    cors: {
      origin:
        process.env.NODE_ENV === 'production'
          ? process.env.ALLOWED_ORIGINS?.split(',') || []
          : ['http://localhost:3000'],
      methods: ['GET', 'POST'],
      credentials: true,
    },
    path: '/api/socket/io',
  });

  io.on('connection', async (socket: Socket<SocketEvents, SocketEvents, object, SocketData>) => {
    const forwarded = socket.handshake.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' ? forwarded.split(',')[0]?.trim() : forwarded?.[0]?.trim()) ??
      socket.handshake.address ??
      socket.conn.remoteAddress ??
      'unknown';
    socket.data.clientIp = clientIp;

    const { allowed } = await checkSocketConnectionAllowed(clientIp);
    if (!allowed) {
      socket.disconnect(true);
      return;
    }

    console.log('User connected:', socket.id);

    registerRoomHandlers(socket, io!);
    registerVideoHandlers(socket, io!);
    registerChatHandlers(socket, io!);

    socket.on('disconnect', () => handleDisconnect(socket));
  });

  return io;
}

export { io };

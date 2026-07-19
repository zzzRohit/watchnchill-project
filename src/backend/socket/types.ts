import { SocketEvents as ImportedSocketEvents } from '@/types';

export interface SocketData {
  userId: string;
  userName: string;
  roomId?: string;
  /** Set by server for rate-limit decrement on disconnect */
  clientIp?: string;
}

export type SocketEvents = ImportedSocketEvents;

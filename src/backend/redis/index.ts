import { RoomRepository } from './room-handler';
import { ChatRepository } from './chat-handler';

export class RedisService {
  private static instance: RedisService;

  // Expose repositories directly for more flexible access
  public readonly rooms: RoomRepository;
  public readonly chat: ChatRepository;

  private constructor() {
    this.rooms = RoomRepository.getInstance();
    this.chat = ChatRepository.getInstance();
  }

  static getInstance(): RedisService {
    if (!RedisService.instance) {
      RedisService.instance = new RedisService();
    }
    return RedisService.instance;
  }

  async cleanup(): Promise<void> {
    return this.rooms.cleanup();
  }
}

export const redisService = RedisService.getInstance();

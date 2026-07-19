import { z } from 'zod';
import { RoomIdSchema, UserNameSchema } from './common';

export const ChatMessageSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  userName: UserNameSchema,
  message: z.string().min(1, 'Message cannot be empty').max(1000, 'Message too long'),
  timestamp: z.date(),
  roomId: RoomIdSchema,
  isRead: z.boolean().default(false),
});

export const TypingUserSchema = z.object({
  userId: z.string().uuid(),
  userName: UserNameSchema,
  timestamp: z.number().positive(),
});

export const SendMessageDataSchema = z.object({
  roomId: RoomIdSchema,
  message: z.string().min(1).max(1000),
});

export const NewMessageResponseSchema = z.object({
  message: ChatMessageSchema,
});

export const TypingEventResponseSchema = z.object({
  userId: z.string().uuid(),
  userName: UserNameSchema,
});

// Type inference from chat schemas
export type ChatMessage = z.infer<typeof ChatMessageSchema>;
export type TypingUser = z.infer<typeof TypingUserSchema>;
export type SendMessageData = z.infer<typeof SendMessageDataSchema>;
export type NewMessageResponse = z.infer<typeof NewMessageResponseSchema>;
export type TypingEventResponse = z.infer<typeof TypingEventResponseSchema>; 
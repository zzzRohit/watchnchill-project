import { z } from 'zod';

// Common validation patterns
export const UserNameSchema = z
  .string()
  .min(2, 'Name must be at least 2 characters long')
  .max(50, 'Name must be 50 characters or less')
  .regex(/^[a-zA-Z0-9\s\-_.!?]+$/, 'Name can only contain letters, numbers, spaces, and basic punctuation (- _ . ! ?)');

export const RoomIdSchema = z
  .string()
  .length(6, 'Room ID must be exactly 6 characters')
  .regex(/^[A-Z0-9]+$/, 'Room ID can only contain uppercase letters and numbers');

export const VideoUrlSchema = z.string().url('Invalid URL format').min(1, 'Video URL is required');

// Base schemas
export const VideoTypeSchema = z.enum(['youtube']).nullable();

export const VideoStateSchema = z.object({
  isPlaying: z.boolean(),
  currentTime: z.number().min(0),
  duration: z.number().min(0),
  lastUpdateTime: z.number().positive(),
});

export const UserSchema = z.object({
  id: z.string().uuid(),
  name: UserNameSchema,
  isHost: z.boolean(),
  joinedAt: z.date(),
});

// Type inference from common schemas
export type User = z.infer<typeof UserSchema>;
export type VideoState = z.infer<typeof VideoStateSchema>;
export type VideoType = z.infer<typeof VideoTypeSchema>;
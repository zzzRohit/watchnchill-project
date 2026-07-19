import { z } from 'zod';
import { RoomIdSchema, VideoUrlSchema } from './common';

export const SetVideoDataSchema = z.object({
  roomId: RoomIdSchema,
  videoUrl: VideoUrlSchema,
});

export const VideoControlDataSchema = z.object({
  roomId: RoomIdSchema,
  currentTime: z.number().min(0),
});

export const SyncCheckDataSchema = z.object({
  roomId: RoomIdSchema,
  currentTime: z.number().min(0),
  isPlaying: z.boolean(),
  timestamp: z.number().positive(),
});

export const VideoSetResponseSchema = z.object({
  videoUrl: VideoUrlSchema,
  videoType: z.enum(['youtube']),
});

export const VideoEventResponseSchema = z.object({
  currentTime: z.number().min(0),
  timestamp: z.number().positive(),
});

export const SyncUpdateResponseSchema = z.object({
  currentTime: z.number().min(0),
  isPlaying: z.boolean(),
  timestamp: z.number().positive(),
});

// Type inference from video schemas
export type SetVideoData = z.infer<typeof SetVideoDataSchema>;
export type VideoControlData = z.infer<typeof VideoControlDataSchema>;
export type SyncCheckData = z.infer<typeof SyncCheckDataSchema>;
export type VideoSetResponse = z.infer<typeof VideoSetResponseSchema>;
export type VideoEventResponse = z.infer<typeof VideoEventResponseSchema>;
export type SyncUpdateResponse = z.infer<typeof SyncUpdateResponseSchema>; 
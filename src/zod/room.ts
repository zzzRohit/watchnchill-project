import { z } from 'zod';
import { RoomIdSchema, UserNameSchema, UserSchema, VideoUrlSchema, VideoTypeSchema, VideoStateSchema } from './common';

export const RoomSchema = z.object({
  id: RoomIdSchema,
  hostId: z.string().uuid(),
  hostName: UserNameSchema,
  hostToken: z.string().uuid(),
  videoUrl: VideoUrlSchema.optional(),
  videoType: VideoTypeSchema,
  videoState: VideoStateSchema,
  users: z.array(UserSchema),
  createdAt: z.date(),
});

// Socket event schemas
export const CreateRoomDataSchema = z.object({
  hostName: UserNameSchema,
});

export const JoinRoomDataSchema = z.object({
  roomId: RoomIdSchema,
  userName: UserNameSchema,
  hostToken: z.string().uuid().optional(),
});

export const PromoteHostDataSchema = z.object({
  roomId: RoomIdSchema,
  userId: z.string().uuid(),
});

export const RoomActionDataSchema = z.object({
  roomId: RoomIdSchema,
});

// Response schemas
export const RoomCreatedResponseSchema = z.object({
  roomId: RoomIdSchema,
  room: RoomSchema,
  hostToken: z.string().uuid(),
});

export const RoomJoinedResponseSchema = z.object({
  room: RoomSchema,
  user: UserSchema,
});

export const UserJoinedResponseSchema = z.object({
  user: UserSchema,
});

export const UserLeftResponseSchema = z.object({
  userId: z.string().uuid(),
});

export const UserPromotedResponseSchema = z.object({
  userId: z.string().uuid(),
  userName: UserNameSchema,
});

// Type inference from room schemas
export type Room = z.infer<typeof RoomSchema>;
export type CreateRoomData = z.infer<typeof CreateRoomDataSchema>;
export type JoinRoomData = z.infer<typeof JoinRoomDataSchema>;
export type PromoteHostData = z.infer<typeof PromoteHostDataSchema>;
export type RoomActionData = z.infer<typeof RoomActionDataSchema>;
export type RoomCreatedResponse = z.infer<typeof RoomCreatedResponseSchema>;
export type RoomJoinedResponse = z.infer<typeof RoomJoinedResponseSchema>;
export type UserJoinedResponse = z.infer<typeof UserJoinedResponseSchema>;
export type UserLeftResponse = z.infer<typeof UserLeftResponseSchema>;
export type UserPromotedResponse = z.infer<typeof UserPromotedResponseSchema>; 
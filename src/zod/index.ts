// Export all schemas and types from organized files
export * from './common';
export * from './room';
export * from './video';
export * from './chat';

// Additional response schemas that don't fit in other categories
import { z } from 'zod';

export const ErrorResponseSchema = z.object({
  error: z.string().min(1),
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>; 
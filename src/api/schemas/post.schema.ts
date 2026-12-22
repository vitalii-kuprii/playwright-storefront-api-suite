import { z } from 'zod';

export const newPostSchema = z.strictObject({
  userId: z.number().int().positive(),
  title: z.string(),
  body: z.string(),
});

export type NewPost = z.infer<typeof newPostSchema>;

export const postSchema = newPostSchema.extend({
  id: z.number().int().positive(),
});

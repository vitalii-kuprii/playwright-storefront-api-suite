import { z } from 'zod';

const coordinate = z.string().regex(/^-?\d+(\.\d+)?$/);

export const userSchema = z.strictObject({
  id: z.number().int().positive(),
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.email(),
  address: z.strictObject({
    street: z.string().min(1),
    suite: z.string().min(1),
    city: z.string().min(1),
    zipcode: z.string().min(1),
    geo: z.strictObject({ lat: coordinate, lng: coordinate }),
  }),
  phone: z.string().min(1),
  website: z.string().min(1),
  company: z.strictObject({
    name: z.string().min(1),
    catchPhrase: z.string().min(1),
    bs: z.string().min(1),
  }),
});

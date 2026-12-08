import { z } from 'zod';
import { RoomType } from '../../generated/prisma/client';

export const roomIdParamsSchema = z.object({ id: z.uuid() });

export const roomSchema = z.strictObject({
  number: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9-]{1,10}$/, { error: '1 à 10 lettres, chiffres ou tirets' }),
  type: z.enum(RoomType),
  capacity: z.int().min(1),
  basePrice: z.int().min(1).max(1_000_000),
});

export const roomPatchSchema = roomSchema
  .partial()
  .refine((body) => Object.keys(body).length > 0, { error: 'Au moins un champ à modifier' });

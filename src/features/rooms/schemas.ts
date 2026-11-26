import { z } from "zod";

export const roomSchema = z.object({
  id: z.number(),
  title: z.string().min(1),
  message: z.string().min(1),
});

export const roomInputSchema = roomSchema.pick({ title: true, message: true });
export type Room = z.infer<typeof roomSchema>;
export type RoomInput = z.infer<typeof roomInputSchema>;

import { z } from "zod";

const serverEnvSchema = z.object({
  API_URL: z.string().url().optional(),
});

export const serverEnv = serverEnvSchema.parse({ API_URL: process.env.API_URL });

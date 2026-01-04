import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(25, "Name cannot exceed 25 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

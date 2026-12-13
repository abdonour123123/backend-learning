import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  age: z.number().min(18),
  password: z.string().min(8),
});

export default userSchema;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

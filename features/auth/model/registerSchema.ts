import { z } from 'zod';

export const authSchema = z
  .object({
    email: z.email({ message: "Invalid email address" })
      .min(3, { message: "Email is required" }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      // Optional: add regex for complexity
      .regex(/[A-Z]/, { message: "Must contain one uppercase letter" })
      .regex(/[0-9]/, { message: "Must contain one number" }),
    confirmPassword: z
      .string()
      .min(8, { message: "Confirm your password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"], // Sets the error specifically on this field
  });

// Type inference for use in components
export type RegisterSchema = z.infer<typeof authSchema>;
import { z } from 'zod';

const usernameRegex = /^[a-zA-Z0-9._-]+$/;
const passwordRegex = /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/;
const nameRegex = /^[a-zA-Z\s'-]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .regex(usernameRegex, 'Username can only contain letters, numbers, dots, underscores or hyphens'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .regex(passwordRegex, 'Password contains invalid characters'),
});

export const registerSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .regex(nameRegex, 'First name contains invalid characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .regex(nameRegex, 'Last name contains invalid characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .regex(emailRegex, 'Enter a valid email address'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .regex(usernameRegex, 'Username can only contain letters, numbers, dots, underscores or hyphens'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .regex(passwordRegex, 'Password contains invalid characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;

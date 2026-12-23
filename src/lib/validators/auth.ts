import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
  rememberMe: z.boolean().optional().default(false),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name").max(100),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z.string().trim().max(30).optional().or(z.literal("")),
    role: z.enum(["RENTER", "LANDLORD"]),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .max(100)
      .regex(/[A-Za-z]/, "Include at least one letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    termsAccepted: z.boolean().refine((value) => value, "Accept the terms to continue"),
  })
  .superRefine((values, context) => {
    if (values.password !== values.confirmPassword) {
      context.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }
    if (values.role === "LANDLORD" && !isValidNepalPhone(values.phone ?? "")) {
      context.addIssue({
        code: "custom",
        message: "Enter a valid Nepal mobile number for landlord contact",
        path: ["phone"],
      });
    }
  });

export function isValidNepalPhone(value: string) {
  const normalized = value.replace(/[\s-]/g, "");
  return /^(?:\+977)?9[678]\d{8}$/.test(normalized);
}

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

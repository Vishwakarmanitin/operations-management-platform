
import { z } from "zod";

const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters")
  .regex(/^[A-Za-z ]+$/, "Name can contain only letters and spaces");

const phoneSchema = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || /^\d{10}$/.test(value),
    "Phone number must contain exactly 10 digits"
  )
  .optional();

export const createCustomerSchema = z.object({
  name: nameSchema,
  email: z.string().trim().email("Invalid email address"),
  phone: phoneSchema,
  address: z.string().optional(),
});

export const updateCustomerSchema = z
  .object({
    name: nameSchema.optional(),
    email: z.string().trim().email("Invalid email address").optional(),
    phone: phoneSchema,
    address: z.string().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

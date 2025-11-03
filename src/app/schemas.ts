// src/app/utils/schemas.ts
import { z } from "zod";

export const matrimonySchema = z.object({
  name: z.string().min(2, "Name is required"),
  // age: z.coerce.number().int().positive("Age must be positive"),
  age: z.coerce
  .number() // coerce string → number
  .int("Birth year must be an integer")
  .min(1900, "Invalid year")
  .max(new Date().getFullYear() - 18, "You must be at least 18 years old"),


  gender: z.enum(["male", "female"]),
  religion: z.string().optional(),
  caste: z.string().optional(),
  district: z.string().optional(),
  description: z.string().optional(),
});

export const jobSchema = z.object({
  title: z.string().min(2),
  companyId: z.string(),
  description: z.string().optional(),
});

export const companySchema = z.object({
  name: z.string().min(2),
  address: z.string().optional(),
});

export const jobSeekerSchema = z.object({
  name: z.string().min(2),
  skills: z.array(z.string()).optional(),
});

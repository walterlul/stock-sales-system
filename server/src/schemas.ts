import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().nonnegative(),
  barcode: z.string().optional(),
});

export type CreateProduct = z.infer<typeof createProductSchema>;

export const createUserSchema = z.object({
  name: z.string().min(1),
  role: z.enum(["ADMIN", "VENDEDOR"]),
});

export type CreateUser = z.infer<typeof createUserSchema>;

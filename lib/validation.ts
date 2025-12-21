import { z } from "zod";

export const OrderSchema = z.object({
    userId: z.string().min(1, "User ID is required"),
    files: z.array(z.object({
        id: z.string(),
        name: z.string(),
        size: z.number(),
        type: z.string(),
        pages: z.number().optional(),
    })).min(1, "At least one file is required"),
    printType: z.enum(["BW", "COLOR"]),
    copies: z.number().min(1, "Minimum 1 copy is required"),
    sides: z.enum(["SINGLE", "DOUBLE"]),
    totalAmount: z.number().min(20, "Minimum order amount is ₹20 (5 pages B&W)"),
    location: z.string().min(1, "Location is required"),
    status: z.enum(["PENDING", "PROCESSING", "READY", "DELIVERED", "CANCELLED"]).default("PENDING"),
});

export type OrderInput = z.infer<typeof OrderSchema>;

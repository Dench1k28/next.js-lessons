import { z } from "zod";

export const carSchema = z.object({
    brand: z
        .string()
        .min(1, "Brand is required")
        .max(20, "Max 20 characters")
        .regex(
            /^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]+$/,
            "Brand must contain only letters"
        ),

    price: z
        .number()
        .min(0, "Min price is 0")
        .max(1000000, "Max price is 1000000"),

    year: z
        .number()
        .min(1990, "Min year is 1990")
        .max(2026, "Max year is 2026")
});

export type CarFormData = z.infer<typeof carSchema>;
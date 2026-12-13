import { z } from "zod";

/**
 * Contact form validation schema.
 * `website` is a honeypot: real visitors never see or fill it.
 */
export const contactFormSchema = z.object({
    name: z.string().min(2, "Enter your name (2+ characters)").max(100),
    email: z.string().email("Enter a valid email address").max(200),
    website: z.string().max(200).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

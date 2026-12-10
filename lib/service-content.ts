import { z } from "zod";

export const serviceSchema = z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: z.string().min(1), tagline: z.string(), category: z.string(),
    timeline: z.string(),
    features: z.array(z.string()),
    example: z.string().refine(value => /^\/(?!\/)/.test(value) || /^https:\/\//.test(value)).optional(),
    exampleLabel: z.string().optional(),
});

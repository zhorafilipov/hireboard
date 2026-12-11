import { z } from "zod";

const schema = z.object({
    name: z.string().min(2, "Name must contain at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must contain at least 8 characters"),
});

type FormValues = z.infer<typeof schema>;

export { schema }
export type { FormValues }
import { z } from "zod";
export const signUpSchema = z.object({
    username: z
        .string()
        .min(3, { message: "Username must be at least 3 characters" }),
    email: z.string().email({ message: "Please enter a valid email address" }),
    password: z
        .string()
        .min(6, { message: "Password must be at least 6 characters" })
        .max(12, { message: "Password cannot exceed 12 characters" }),
});
export const signinSchema = z.object({
    username: z
        .string()
        .min(3, { message: "Username must be at least 3 characters" }),
    password: z
        .string()
        .min(6, { message: "Password must be at least 6 characters" })
        .max(12, { message: "Password cannot exceed 12 characters" }),
});
//Course Schema
export const courseSchema = z.object({
    name: z.string(),
    description: z.string(),
    imagelink: z.string(),
    price: z.int(),
});
//# sourceMappingURL=index.js.map
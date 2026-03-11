import { z } from "zod";
export declare const signUpSchema: z.ZodObject<{
    username: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const signinSchema: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const courseSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    imagelink: z.ZodString;
    price: z.ZodInt;
}, z.core.$strip>;
//# sourceMappingURL=index.d.ts.map
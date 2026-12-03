import z from "zod";


export const signUpSchemas = z.object({
    username: z.string().min(3, "Username at least 3 characters"),
    email: z.email("Enter correct email"),
    password: z.string().min(6, "Password must be at least six characters")
})

export const logInSchemas = z.object({
    email: z.email("Enter correct email"),
    password: z.string().min(6, "Password must be at least six characters")
})
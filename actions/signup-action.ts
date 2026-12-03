'use server'

import { createClient } from "@/lib/supabase/serverClient"
import z from "zod"
import { signUpSchemas } from "./schemas"
import { redirect } from "next/navigation"


export const SignUp = async(userdata: z.infer<typeof signUpSchemas>) => {

    const { username, email, password } = signUpSchemas.parse(userdata)

    const supabase = await createClient()

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {data: {username}}
    })
    if(error) throw error

    redirect("/")
}
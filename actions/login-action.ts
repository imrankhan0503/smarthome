'use server'

import z from "zod";
import { logInSchemas } from "./schemas";
import { createClient } from "@/lib/supabase/serverClient";
import { redirect } from "next/navigation";



export const LogIn = async(userdata: z.infer<typeof logInSchemas>) => {


    const credentials = logInSchemas.parse(userdata)
     const supabase = await createClient()

     const { error } = await supabase.auth.signInWithPassword(credentials)

    if(error) throw error

    redirect("/")
}
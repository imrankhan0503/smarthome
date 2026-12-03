'use server'

import z from "zod";
import { logInSchemas } from "./schemas";
import { createClient } from "@/lib/supabase/serverClient";
import { redirect } from "next/navigation";



export const LogIn = async(userdata: z.infer<typeof logInSchemas>) => {

    const supabase = await createClient()

    const {data, error} = await supabase.auth.signInWithPassword(userdata)

    if(error) throw error

    redirect("/")
}
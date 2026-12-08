'use server'

import z from "zod"
import { setTemperatureSchema } from "./schemas"
import { createClient } from "@/lib/supabase/serverClient"
import { revalidatePath } from "next/cache"


export const SetTemperature = async(temperatureData: z.infer<typeof setTemperatureSchema>) => {

    const tempData = setTemperatureSchema.parse(temperatureData)

    const supabase = await createClient()

    const { error } = await supabase.from("devices")
             .update({target_temp: tempData.targetTemp, updated_at: new Date().toISOString()})
             .eq("id", tempData.id)

             if(error) throw error

             revalidatePath("/")
}
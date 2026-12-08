"use server";

import z from "zod";
import { stepTemperatureSchema } from "./schemas";
import { createClient } from "@/lib/supabase/serverClient";
import { revalidatePath } from "next/cache";

const STEP = 0.5;

export const StepTemperature = async (
  stepData: z.infer<typeof stepTemperatureSchema>,
) => {
  const { id } = stepTemperatureSchema.parse(stepData);

  const supabase = await createClient();

  const { data: device, error } = await supabase
    .from("devices")
    .select("current_temp, target_temp")
    .eq("id", id)
    .single();

  if (error) throw error;

  if (device.current_temp === null || device.target_temp === null) return;

  const difference = device.target_temp - device.current_temp;

  if (difference === 0) return;

  const step = Math.sign(difference) * Math.min(STEP, Math.abs(difference));
  const newTemp = Math.round((device.current_temp + step) * 10) / 10;

  const { error: updateError } = await supabase
    .from("devices")
    .update({ current_temp: newTemp, updated_at: new Date().toISOString() })
    .eq("id", id)

    if(updateError) throw updateError

    revalidatePath("/")
};

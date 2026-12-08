"use server";

import z from "zod";
import { toggleDeviceSchema } from "./schemas";
import { createClient } from "@/lib/supabase/serverClient";
import { revalidatePath } from "next/cache";

export const ToggleDevices = async (
  deviceData: z.infer<typeof toggleDeviceSchema>,
) => {
  const toggleData = toggleDeviceSchema.parse(deviceData);

  const supabase = await createClient();

  const { error } = await supabase
    .from("devices")
    .update({ is_on: toggleData.isOn, updated_at: new Date().toISOString() })
    .eq("id", toggleData.id)

  if (error) throw error

  revalidatePath("/")
};

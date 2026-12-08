"use server";

import z from "zod";
import { toggleLockSchema } from "./schemas";
import { createClient } from "@/lib/supabase/serverClient";
import { revalidatePath } from "next/cache";

export const ToggleLock = async (
  lockerData: z.infer<typeof toggleLockSchema>,
) => {
  const toggleData = toggleLockSchema.parse(lockerData);

  const supabase = await createClient();

  const { error } = await supabase
    .from("devices")
    .update({
      is_locked: toggleData.isLocked,
      updated_at: new Date().toISOString(),
    })
    .eq("id", toggleData.id)

    if(error) throw error

    revalidatePath("/")
};

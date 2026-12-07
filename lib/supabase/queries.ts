import type { QueryData } from '@supabase/supabase-js'
import { createClient } from './browserClient'

export const getRooms = async(supabase: ReturnType<typeof createClient>) => {
     
    return await supabase.from("rooms")
                         .select("id, name, devices(*)")
                         .order("created_at")
                         .order("name", {referencedTable: "devices"})
}

export type GetRoomsType = QueryData<ReturnType<typeof getRooms>>
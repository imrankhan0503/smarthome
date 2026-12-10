'use client'

import { ToggleLock } from "@/actions/toggle-lock-action"
import { GetRoomsType } from "@/lib/supabase/queries"
import { useMutation } from "@tanstack/react-query"
import { House, Lightbulb, Lock, LockOpen, Thermometer } from "lucide-react"
import { toast } from "sonner"



const SummaryRow = ({rooms} : {rooms: GetRoomsType}) => {

      const devices = rooms.flatMap((room) => room.devices)

      const lights = devices.filter((d) => d.type === "light")
      const lock = devices.find((d) => d.type === "lock")
      const temps = devices.filter((d) => d.type === "thermostat").map((d) => d.current_temp ?? 0)
      const average = temps.length ? (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1) : "-"

      const {mutate, isPending} = useMutation({
        mutationFn: ToggleLock,
        onError: (error) => toast.error(error.message) 
      })


      const stats = [
        {
            icon: Lightbulb, 
            color: "bg-amber-100 text-amber-600", 
            value: `${lights.filter((d) => d.is_on).length} / ${lights.length}`, 
            label: "Lights on"
        },
        {
            icon: lock?.is_locked ? Lock : LockOpen,
            color: "bg-emerald-100 text-emerald-600", 
            value: lock?.is_locked ? "Locked" : "Unlocked",
            label: "Front door",
            onClick: lock ? () => mutate( {id: lock.id, isLocked: !lock.is_locked}) : undefined
        },
        {
            icon: Thermometer, 
            color: "bg-accent-soft text-accent",
            value: `${average}°C`,
            label: "Indoor average"
        },
        {
            icon: House, 
            color: "bg-orange-100 text-orange-600",
            value: rooms.length,
            label: "Rooms"
        }
      ]

    return (
        <section className="summary-grid" aria-label="Home summary">
            {stats.map(({ icon: Icon, color, value, label, onClick }) => {
                const content = (
                    <>
                    <span className={`summary-icon ${color}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                      <span className="block text-left">
                        <span className="summary-value block">{value}</span>
                        <span className="summary-label block">{label}</span>
                </span>
                </>
                )

                return onClick ? (
                    <button key={label} type="button" className="summary-card summary-card-button"
                    onClick={onClick} disabled={isPending} aria-pressed={lock?.is_locked ?? false}>
                    {content}
                </button>
                ) : (
                <div key={label} className="summary-card">{content}</div>
            )})}
        </section>
    )  
}

export default SummaryRow
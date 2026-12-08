'use client'


import { SetTemperature } from "@/actions/set-temperature-action"
import { StepTemperature } from "@/actions/step-temperature-action"
import { GetRoomsType } from "@/lib/supabase/queries"
import { useMutation } from "@tanstack/react-query"
import { Minus, Plus, Thermometer } from "lucide-react"
import { useEffect } from "react"
import { toast } from "sonner"

type Device = GetRoomsType [number]["devices"][number]

const MIN_TEMP = 15
const MAX_TEMP = 28
const STEP = 0.5

const ThermostatCard = ({device} : {device : Device}) => {

    const target = device.target_temp ?? 21

    const { mutate, isPending } = useMutation({
        mutationFn: SetTemperature,
        onError: (error) => toast.error(error.message)
    })

    const current = device.current_temp
    useEffect(() => {
        if(current === null || current === target) return
        const timer = setTimeout( () => {
            StepTemperature({id: device.id}).catch((error) => {
                // Not shown to the user: the next step will try again in 3 seconds
                console.error("Temperature step failed", error)

            })
        }, 3000)

        return () => {
            clearTimeout(timer)
        }
    }, [device.id, current, target])
       

    const changeTemp = (amount: number) => {
        const newTemp = Math.min(MAX_TEMP, Math.max(MIN_TEMP, target + amount))
        mutate({id: device.id, targetTemp: newTemp})
    }

    return (
        <div className={`device-card ${device.is_on ? "device-card-active" : ""}`}>

            <div className="flex items-start justify-between">
                <span className="device-icon">
                    <Thermometer className="h-5 w-5" aria-hidden="true" />
                </span>
                {/* The room's real temperature right now */}
                <span className="thermostat-current">{device.current_temp ?? "–"}°C</span>
            </div>

            <div>
                <p className="device-name">{device.name}</p>

                <div className="thermostat-controls">
                    <button
                        type="button"
                        className="thermostat-button"
                        onClick={() => changeTemp(-STEP)}
                        disabled={isPending || target <= MIN_TEMP}
                        aria-label="Lower temperature"
                    >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {/* aria-live: screen readers announce the new target when it changes */}
                    <span className="device-status" aria-live="polite">
                        Target {target.toFixed(1)}°C
                    </span>

                    <button
                        type="button"
                        className="thermostat-button"
                        onClick={() => changeTemp(STEP)}
                        disabled={isPending || target >= MAX_TEMP}
                        aria-label="Raise temperature"
                    >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ThermostatCard
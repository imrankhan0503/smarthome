import type { GetRoomsType } from "@/lib/supabase/queries"
import { Activity, Lightbulb, Lock, LockOpen, Thermometer } from "lucide-react"

// One device, taken from the rooms query type
type Device = GetRoomsType[number]["devices"][number]

// Is the device "active"? A lock is active when locked, everything else when it is on.
const getIsActive = (device: Device) => {
    if (device.type === "lock") return device.is_locked === true
    return device.is_on
}

// The icon for each device type
const DeviceIcon = ({ device }: { device: Device }) => {
    const props = { className: "h-5 w-5", "aria-hidden": true }

    switch (device.type) {
        case "light":
            return <Lightbulb {...props} />
        case "thermostat":
            return <Thermometer {...props} />
        case "lock":
            return device.is_locked ? <Lock {...props} /> : <LockOpen {...props} />
        default:
            return <Activity {...props} /> // motion sensor
    }
}

// Short status text under the name
const getStatus = (device: Device) => {
    switch (device.type) {
        case "light":
            return device.is_on ? `On · ${device.brightness ?? 100}%` : "Off"
        case "thermostat":
            return device.current_temp !== null ? `${device.current_temp}°C` : "No reading"
        case "lock":
            return device.is_locked ? "Locked" : "Unlocked"
        default:
            return device.is_on ? "Active" : "Off"
    }
}

const DeviceCard = ({ device }: { device: Device }) => {

    const isActive = getIsActive(device)

    return (
        <div className={`device-card ${isActive ? "device-card-active" : ""}`}>
            <span className="device-icon">
                <DeviceIcon device={device} />
            </span>

            <div>
                <p className="device-name">{device.name}</p>
                <p className="device-status">{getStatus(device)}</p>
            </div>
        </div>
    )
}

export default DeviceCard

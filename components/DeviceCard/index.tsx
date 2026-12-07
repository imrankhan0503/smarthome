import { GetRoomsType } from "@/lib/supabase/queries"

type Device = GetRoomsType[number]["devices"][number]

const DeviceCard = ({device} : {device: Device}) => {

    return (
        <div className="device-card">
            <p>{device.name}</p>
        </div>
    )
}

export default DeviceCard
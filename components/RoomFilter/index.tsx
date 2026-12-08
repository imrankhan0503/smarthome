'use client'

import { useRouter } from "next/navigation"



type RoomOption = {
    id: string,
    name: string
}


const RoomFilter = ({rooms, selectedRoom} : {rooms: RoomOption[], selectedRoom?: string}) => {

    const router = useRouter()

    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const roomId = event.target.value

        router.push(roomId ? `/?room=${roomId}` : "/")

    }

    return (
        <div>
            <label htmlFor="room-filter" className="sr-only">Show room</label>
            <select id="room-filter" className="room-filter" value={selectedRoom ?? ""} onChange={handleChange}>
                <option value="">All rooms</option>
                {rooms.map((room) => <option key={room.id} value={room.id}>
                    {room.name}
                </option>)}
            </select>
        </div>
    )
}
export default RoomFilter
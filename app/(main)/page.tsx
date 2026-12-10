import Image from "next/image";
import { Thermometer } from "lucide-react";
import { createClient } from "@/lib/supabase/serverClient";
import { getRooms } from "@/lib/supabase/queries";
import DeviceCard from "@/components/DeviceCard";
import ThermostatCard from "@/components/ThermostatCard";
import RoomFilter from "@/components/RoomFilter";
import { getWeather } from "@/lib/weather";
import WeatherIcon from "@/components/WeatherIcon";
import { headers } from "next/headers";
import SummaryRow from "@/components/SummaryRow";

export default async function Home({searchParams}: PageProps<"/">) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let username: string | null = null;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", user.id)
      .single();
    username = profile?.username ?? null;
  }

  const { data: rooms } = await getRooms(supabase);

  // Door locked = nobody home (away), unlocked = someone is home

  const lock = rooms?.flatMap((room) => room.devices).find((d) => d.type === "lock")
  const isAway = lock?.is_locked ?? false
  const devices = rooms?.flatMap((room) => room.devices) ?? []
  const motionDetected = !isAway || devices.some((d) => d.type === "light" && d.is_on)
  
 
  const headerList = await headers()
  const latitude = Number(headerList.get("x-vercel-ip-latitude") ?? 59.33)
  const longitude = Number(headerList.get("x-vercel-ip-longitude") ?? 18.07)
  const weather = await getWeather(latitude, longitude)

  const { room } = await searchParams
  const selectedRoom = typeof room === "string" ? room : undefined
  const visibleRooms = selectedRoom
  
    ? rooms?.filter((r) => r.id === selectedRoom)
    : rooms


  return (
    <>
      <div className="page">
        <section className="welcome-banner" aria-labelledby="welcome-title">
          <div className="space-y-3">
            <h1 id="welcome-title" className="welcome-title">
              {username ? `Hello, ${username}!` : "Hello, welcome home!"}
            </h1>
            <p className="max-w-sm text-sm">
              {isAway ? "You are away. The home is locked."
                      : weather?.airQuality ? `Welcome home! The air quality is ${weather.airQuality}.`
                                   : "Control and monitor your smart home from one place."
                                   }
            </p>
            {weather && (
            <div className="flex flex-wrap gap-2">
              <span className="welcome-info">
                <Thermometer className="h-4 w-4" aria-hidden="true" />
                {weather?.temperature}°C outdoor temperature
              </span>
              <span className="welcome-info">
                <WeatherIcon code={weather.code} />
                {weather.description}
              </span>
            </div>
            )}
          </div>

          <Image
            src={isAway ? "/welcome.svg" : "/welcome-home.svg"}
            alt=""
            width={960}
            height={749}
            loading="eager"
            unoptimized
            className="welcome-image"
          />
        </section>
        <SummaryRow rooms = {rooms ?? []} />
        <div className="rooms">
          <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">My home</h2>
          <RoomFilter  rooms={rooms ?? []} selectedRoom={selectedRoom}/>
          </div>
          {visibleRooms?.length === 0 || !visibleRooms ? (
                <p className="empty-state">No devices found. Choose another room or show all rooms.</p>
          ) : null}
          
         <div className="room-grid">
          {visibleRooms?.map((room) => (
            <section key={room.id} className="room-section">
              <h3 className="room-title">{room.name}</h3>

              <div className="device-grid">
                {room.devices.map((device) =>
                  device.type === "thermostat" ? (
                    <ThermostatCard key={device.id} device={device} /> 
                    ) : (
                  <DeviceCard key={device.id} device={device} motionDetected={motionDetected} />
                ))}
              </div>
            </section>
            
          ))}</div>
        </div>
      </div>
    </>
  );
}

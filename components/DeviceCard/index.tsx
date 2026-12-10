"use client";

import { ToggleDevices } from "@/actions/toggle-device-action";
import { ToggleLock } from "@/actions/toggle-lock-action";
import type { GetRoomsType } from "@/lib/supabase/queries";
import { useMutation } from "@tanstack/react-query";
import {
  Activity,
  Lightbulb,
  LightbulbOff,
  Lock,
  LockOpen,
  Thermometer,
} from "lucide-react";
import { toast } from "sonner";

// One device, taken from the rooms query type
type Device = GetRoomsType[number]["devices"][number];

// Is the device "active"? A lock is active when locked, everything else when it is on.
const getIsActive = (device: Device) => {
  if (device.type === "lock") return device.is_locked === true;
  return device.is_on;
};

// The icon for each device type
const DeviceIcon = ({ device }: { device: Device }) => {
  
  const props = { className: "h-5 w-5", "aria-hidden": true };

  switch (device.type) {
    case "light":
      return device.is_on ? (
        <Lightbulb
          {...props}
          className="h-5 w-5 fill-yellow-300 text-yellow-300 drop-shadow-[0_0_6px_rgba(253,224,71,0.9)]"
        />
      ) : (
        <LightbulbOff {...props} />
      );
    case "thermostat":
      return <Thermometer {...props} />;
    case "lock":
      return device.is_locked ? <Lock {...props} /> : <LockOpen {...props} />;
    default:
      return <Activity {...props} />; // motion sensor
  }
};

// Short status text under the name
const getStatus = (device: Device) => {
  switch (device.type) {
    case "light":
      return device.is_on ? `On · ${device.brightness ?? 100}%` : "Off";
    case "thermostat":
      return device.current_temp !== null
        ? `${device.current_temp}°C`
        : "No reading";
    case "lock":
      return device.is_locked ? "Locked" : "Unlocked";
    default:
      return device.is_on ? "Active" : "Off";
  }
};

const DeviceCard = ({ device, motionDetected }: { device: Device, motionDetected: boolean }) => {
  const isActive = device.type === "motion" ? motionDetected : getIsActive(device)

   const status = device.type === "motion"
       ? (motionDetected ? "Motion detected" : "No motion")
       : getStatus(device)

  const { mutate, isPending } = useMutation({
    mutationFn: ToggleDevices,
    onError: (error) => toast.error(error.message),
  });

  const lockMutation = useMutation({
    mutationFn: ToggleLock,
    onError: (error) => toast.error(error.message)
  })

  const className = `device-card ${isActive ? "device-card-active" : ""}`;

  const content = (
    <>
      <span className="device-icon">
        <DeviceIcon device={device} />
      </span>
      <span className="block text-left">
        <span className="device-name block">{device.name}</span>
        <span className="device-status block">{status}</span>
      </span>
    </>
  );

  if (device.type !== "light" && device.type !== "lock") {
    return <div className={className}>{content}</div>
  }

  const isLock = device.type === "lock"

    const handleClick = () => {
        if(isLock){
            lockMutation.mutate({id: device.id, isLocked: !device.is_locked})
        }
        else{
            mutate({id: device.id, isOn: !device.is_on})
        }
    }

  return (
    <>
      <button
        type="button"
        className={`${className} cursor-pointer`}
        onClick={handleClick}
        disabled={isPending || lockMutation.isPending}
        aria-pressed={isActive}
      >
        {content}
      </button>
    </>
  );
};

export default DeviceCard;

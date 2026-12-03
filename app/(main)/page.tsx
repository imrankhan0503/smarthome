import Image from "next/image";
import { CloudSun, Thermometer } from "lucide-react";
import { createClient } from "@/lib/supabase/serverClient";

export default async function Home() {

  const supabase = await createClient()
   
    const {data: {user}} = await supabase.auth.getUser()

      let username: string | null = null

      if(user) {
        const {data: profile} = await supabase.from("profiles").select().eq("id",user.id).single()
        username = profile?.username ?? null
      }
  return (
    <div className="page">
      <section className="welcome-banner" aria-labelledby="welcome-title">
        <div className="space-y-3">
          <h1 id="welcome-title" className="welcome-title">
           {user ? `Hello, ${username}!` : "Hello, welcome home!"}
          </h1>
          <p className="max-w-sm text-sm">
            Control and monitor your smart home from one place.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="welcome-info">
              <Thermometer className="h-4 w-4" aria-hidden="true" />
              +3°C outdoor temperature
            </span>
            <span className="welcome-info">
              <CloudSun className="h-4 w-4" aria-hidden="true" />
              Cloudy weather
            </span>
          </div>
        </div>

        {/* Illustration "Sweet Home" by unDraw (free licence). Below the text on phones, beside it on larger screens */}
        <Image
          src="/welcome.svg"
          alt=""
          width={960}
          height={749}
          loading="eager"
          unoptimized
          className="welcome-image"
        />
      </section>
    </div>
  );
}

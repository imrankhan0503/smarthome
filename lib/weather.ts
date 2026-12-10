
type WeatherResponse = {

       current: { temperature_2m: number; weather_code: number}
}

type AirResponse = {
      
       current: { european_aqi: number | null}
}


const getWeatherText = (code: number) => {

    if(code === 0) return "Clear sky"
    if(code <= 2) return "Partially cloudy"
    if(code === 3) return "Cloudy"
    if(code <= 48) return "Foggy"
    if(code <= 67 || (code >= 80 && code <= 82)) return "Rainy"
    if(code <= 86) return "Snowy"
    return "Thunderstorm"
}

const getAirQualityText = (aqi: number | null) => {

    if(aqi === null) return null
    if(aqi <= 20) return "good"
    if(aqi <= 40) return "fair"
    if(aqi <= 60) return "moderate"
    if(aqi <= 80) return "poor"
    return "very poor"
}

export const getWeather = async(latitude: number, longitude: number) => {
   
     const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`
    const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=european_aqi`

    try{
        // Both requests at the same time. Next.js caches the answer for 10 minutes

        const [weatherRes, airRes] = await Promise.all([
            fetch(weatherUrl, {next: {revalidate: 600} } ),
            fetch(airUrl, {next: {revalidate: 600}} )
        ])

        if(!weatherRes.ok) return null

        const weather: WeatherResponse = await weatherRes.json()
        const air: AirResponse | null = airRes.ok ? await airRes.json() : null

        return {
            temperature: Math.round(weather.current.temperature_2m),
            code: weather.current.weather_code,
            description: getWeatherText(weather.current.weather_code),
            airQuality: air ? getAirQualityText(air.current.european_aqi) : null
        }

    }

    catch{
             // No internet or the API is down: the page still works, just without weather
    }

    return null

}

import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from "lucide-react"


const WeatherIcon = ({code}: {code: number}) => {

    const props = { className: "h-4 w-4", "aria-hidden": true }

    if(code === 0) return <Sun {...props} />
    if(code <= 2) return <CloudSun {...props} /> 
    if(code === 3) return <Cloud {...props} />
    if(code <= 48) return <CloudFog {...props} /> 
    if(code <= 67 || (code >= 80 && code <= 82)) return <CloudRain {...props} />
    if(code <= 86) return <CloudSnow {...props} />
    return <CloudLightning {...props} />

}

export default WeatherIcon
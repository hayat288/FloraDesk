import { cities } from "./data.json/cities.js"

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast"
export function getCities() {
    return cities
}
export async function recup() {
    const res = await axios.get(WEATHER_API_URL) 
    return res.data
}

export async function getCoordinates(latitude, longitude) {
   
    const res = await axios.get(WEATHER_API_URL, {
         params: {
            latitude: latitude,
            longitude: longitude,
            current: "temperature_2m,wind_speed_10m,rain,relative_humidity_2m",
            timezone: "auto"
        }
        
    })
    return res.data 
}  


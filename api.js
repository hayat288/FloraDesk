import { cities } from "./data.json/cities.js"

export function getCities() {
    return cities
}

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast"
export async function getCoordinates(latitude, longitude) {
   try {
    const res = await axios.get(WEATHER_API_URL, {
         params: {
            latitude: latitude,
            longitude: longitude,
            current: "temperature_2m,wind_speed_10m,rain,relative_humidity_2m",
            // daily: "relative_humidity_2m",
            timezone: "auto"
        }
        
    })
    return res.data
   } catch (error) {
        console.log(error.response?.data) 
        
    }
  
    
    
}  

// export async function getData(latitude, longitude) {
//     const res = await axios.get("https://api.open-meteo.com/v1/forecast?latitude&longitude&current=temperature_2m,wind_speed_10m,rain&timezone=auto", {
//         params: {
//             latitude: latitude,
//             longitude: longitude,
//             current: "temperature_2m,wind_speed_10m,rain",
//             timezone: "auto"
//         }
//     })
//     return res.data.current
// }
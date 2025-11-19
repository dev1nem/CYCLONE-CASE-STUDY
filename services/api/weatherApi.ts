import axios from 'axios'

const WEATHER_API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY || ''
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5'

export interface WeatherData {
  coord: { lat: number; lon: number }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  wind: {
    speed: number
    deg: number
  }
  name: string
  sys?: {
    country: string
  }
}

export const getWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
  try {
    if (!WEATHER_API_KEY) {
      throw new Error('Weather API key is not configured')
    }
    const response = await axios.get(`${WEATHER_API_BASE}/weather`, {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    })
    return response.data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    throw error
  }
}

export const getWeatherByCity = async (city: string, state?: string, country?: string): Promise<WeatherData> => {
  try {
    if (!WEATHER_API_KEY) {
      throw new Error('Weather API key is not configured')
    }
    
    // Construct query: "city,state,country" or "city,country" or "city"
    let query = city
    if (state) {
      query = `${city},${state}`
    }
    if (country) {
      query = state ? `${city},${state},${country}` : `${city},${country}`
    }
    
    const response = await axios.get(`${WEATHER_API_BASE}/weather`, {
      params: {
        q: query,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    })
    return response.data
  } catch (error: any) {
    console.error('Error fetching weather data by city:', error)
    if (error.response?.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.')
    }
    throw error
  }
}

export const getForecastData = async (lat: number, lon: number) => {
  try {
    if (!WEATHER_API_KEY) {
      throw new Error('Weather API key is not configured')
    }
    const response = await axios.get(`${WEATHER_API_BASE}/forecast`, {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    })
    return response.data
  } catch (error) {
    console.error('Error fetching forecast data:', error)
    throw error
  }
}

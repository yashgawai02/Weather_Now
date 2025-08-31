import React, { useState } from 'react'

export default function SearchBar({ setWeather, setForecast }) {
  const [city, setCity] = useState('')

  const fetchWeather = async (lat, lon) => {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,wind_speed_10m`)
    const data = await res.json()
    setWeather(data.current_weather)
    setForecast(data.hourly.time.map((t, i) => ({
      time: t,
      temp: data.hourly.temperature_2m[i]
    })))
  }

  const searchCity = async () => {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?city=${city}&format=json&limit=1`)
    const loc = await res.json()
    if (loc.length > 0) {
      fetchWeather(loc[0].lat, loc[0].lon)
    } else {
      alert('City not found')
    }
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-3 py-2 rounded-lg border border-gray-300"
      />
      <button onClick={searchCity} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        Search
      </button>
    </div>
  )
}

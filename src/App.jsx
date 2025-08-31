import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import ForecastChart from './components/ForecastChart'

export default function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [unit, setUnit] = useState('metric')

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 bg-gradient-to-r from-blue-100 to-blue-200">
      <h1 className="text-3xl font-bold text-blue-900 my-4">Weather Now 🌤️</h1>
      <SearchBar setWeather={setWeather} setForecast={setForecast} />
      {weather && <WeatherCard weather={weather} unit={unit} setUnit={setUnit} />}
      {forecast.length > 0 && <ForecastChart forecast={forecast} unit={unit} />}
    </div>
  )
}

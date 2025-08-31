import React from 'react'

export default function WeatherCard({ weather, unit, setUnit }) {
  const temp = unit === 'metric' ? weather.temperature : (weather.temperature * 9/5) + 32
  const wind = unit === 'metric' ? weather.windspeed : weather.windspeed / 1.609

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-4 w-80 text-center">
      <h2 className="text-xl font-semibold mb-2">Current Weather</h2>
      <p className="text-4xl font-bold">{temp.toFixed(1)}°{unit === 'metric' ? 'C' : 'F'}</p>
      <p className="mt-2">Wind: {wind.toFixed(1)} {unit === 'metric' ? 'km/h' : 'mph'}</p>
      <button
        className="mt-3 px-4 py-2 bg-gray-200 rounded-xl"
        onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}
      >
        Toggle °C/°F
      </button>
    </div>
  )
}

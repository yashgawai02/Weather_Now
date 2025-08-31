import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ForecastChart({ forecast, unit }) {
  const data = forecast.slice(0, 24).map(f => ({
    time: new Date(f.time).getHours() + ':00',
    temp: unit === 'metric' ? f.temp : (f.temp * 9/5) + 32
  }))

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-2xl">
      <h2 className="text-xl font-semibold mb-2">24h Forecast</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

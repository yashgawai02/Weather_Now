# Weather Now 🌤️

React + Vite + Tailwind app to check live weather.

## Features
- Search by city
- Use current location
- Toggle °C/°F
- 24h forecast chart
- Deploy configs (Netlify, Vercel, Docker)

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy

### Netlify
- Build command: `npm run build`
- Publish directory: `dist/`

### Vercel
Uses `vercel.json` and `dist/`

### Docker
```bash
docker build -t weather-now .
docker run -p 8080:80 weather-now
```

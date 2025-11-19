# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Getting API Keys

### OpenWeatherMap (Required for Weather Data)

1. Visit [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key
5. Add to `.env.local` as `NEXT_PUBLIC_WEATHER_API_KEY`

**Free Tier Limits:**
- 60 calls/minute
- 1,000,000 calls/month

### NASA API (Optional - for Satellite Imagery)

1. Visit [https://api.nasa.gov/](https://api.nasa.gov/)
2. Generate an API key (or use DEMO_KEY for testing)
3. Add to `.env.local` as `NEXT_PUBLIC_NASA_API_KEY`

## Integrating Real Cyclone Data

The system currently uses mock data. To integrate real cyclone tracking:

### Option 1: IMD (India Meteorological Department)
- Check for public APIs or data feeds
- Update `services/api/cycloneApi.ts`

### Option 2: JTWC (Joint Typhoon Warning Center)
- Access official cyclone tracking data
- May require special permissions

### Option 3: Regional Met Services
- Contact local meteorological services
- Many provide RSS feeds or APIs

### Option 4: Web Scraping (with permissions)
- Scrape official government websites
- Ensure compliance with terms of service

## Adding Real Maps

Replace the simple map visualization with:

### Leaflet (Recommended - Free)
```bash
npm install leaflet react-leaflet
npm install --save-dev @types/leaflet
```

### Mapbox (Requires API Key)
```bash
npm install mapbox-gl
```

### Google Maps (Requires API Key)
```bash
npm install @react-google-maps/api
```

Update `components/Tracking/TrackingMap.tsx` with your chosen library.

## Enhancing Predictions

### Option 1: TensorFlow.js (Client-side)
```bash
npm install @tensorflow/tfjs
```

### Option 2: Python Backend
- Create Flask/FastAPI backend
- Serve ML model predictions
- Update API calls in `services/predictionService.ts`

### Option 3: Pre-trained Models
- Download cyclone prediction models
- Integrate into prediction service

## Troubleshooting

### TypeScript Errors
If you see JSX-related TypeScript errors:
1. Ensure all dependencies are installed: `npm install`
2. Restart your IDE/editor
3. Run `npm run build` to check for real errors

### API Key Issues
- Ensure `.env.local` is in the root directory
- Restart the dev server after adding keys
- Check that keys start with `NEXT_PUBLIC_` for client-side access

### Port Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
```

## Production Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
- Follow Next.js deployment guides
- Ensure environment variables are set
- Build command: `npm run build`
- Start command: `npm start`

## Next Steps

1. ✅ Set up API keys
2. ✅ Test the application
3. 🔄 Integrate real cyclone data sources
4. 🔄 Add real map integration
5. 🔄 Enhance prediction models
6. 🔄 Add authentication (if needed)
7. 🔄 Set up database for historical data
8. 🔄 Add real-time notifications


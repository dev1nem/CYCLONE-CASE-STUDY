# Disaster Management System - Cyclone Tracking

A comprehensive disaster management system focused on cyclone case studies with real-time tracking, predictions, alerts, and resource management.

## Features

- 🌀 **Real-time Cyclone Tracking** - Monitor active cyclones with live updates
- 📊 **AI-Powered Predictions** - Path and intensity predictions using ML models
- 🚨 **Alert System** - Real-time alerts and warnings for affected areas
- 📦 **Resource Management** - Track shelters, medical facilities, and emergency resources
- 🚑 **Evacuation Planning** - Plan and manage evacuation routes and zones
- 📈 **Historical Data** - Analyze historical cyclone data and impact
- 🎨 **Modern UI** - Clean, responsive interface built with Next.js and Tailwind CSS

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **HTTP Client:** Axios

## Project Structure

```
disaster-management-system/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard page
│   ├── tracking/          # Cyclone tracking page
│   ├── predictions/       # Predictions page
│   ├── alerts/            # Alerts page
│   ├── resources/         # Resources page
│   ├── evacuation/        # Evacuation page
│   ├── history/           # History page
│   └── settings/          # Settings page
├── components/            # React components
│   ├── Dashboard/        # Dashboard components
│   ├── Tracking/         # Tracking components
│   ├── Predictions/      # Prediction components
│   ├── Alerts/           # Alert components
│   ├── Resources/        # Resource components
│   ├── Evacuation/       # Evacuation components
│   ├── History/          # History components
│   ├── Settings/         # Settings components
│   └── Layout/           # Layout components
├── services/             # API and business logic
│   ├── api/              # API services
│   │   ├── weatherApi.ts # Weather API integration
│   │   └── cycloneApi.ts # Cyclone data API
│   └── predictionService.ts # Prediction algorithms
├── types/                # TypeScript type definitions
│   └── index.ts          # Shared types
└── utils/                # Utility functions
    └── constants.ts       # Constants and configurations
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd disaster-management-system
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_api_key_here
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

### OpenWeatherMap API

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Add it to `.env.local` as `NEXT_PUBLIC_WEATHER_API_KEY`

### NASA APIs (Optional)

1. Get API key from [NASA API Portal](https://api.nasa.gov/)
2. Add it to `.env.local` as `NEXT_PUBLIC_NASA_API_KEY`
3. Update `services/api/cycloneApi.ts` to use NASA data

### Other APIs to Consider

- **JTWC (Joint Typhoon Warning Center)** - For official cyclone tracking data
- **Regional Meteorological Services:**
  - IMD (India Meteorological Department)
  - NHC (National Hurricane Center - USA)
  - JMA (Japan Meteorological Agency)
- **Google Maps API** - For interactive maps (replace simple map visualization)

## Prediction Models

The system includes a basic prediction service. For production use, consider:

1. **TensorFlow.js** - Client-side ML predictions
2. **Python ML Models** - Serve via Flask/FastAPI backend
3. **Pre-trained Models** - Use models from research institutions
4. **Cloud ML Services** - AWS SageMaker, Google Cloud ML, etc.

Update `services/predictionService.ts` with your chosen approach.

## Features in Detail

### Dashboard
- Real-time cyclone monitoring
- Statistics and metrics
- Active alerts overview
- Prediction charts

### Cyclone Tracking
- Interactive map visualization
- Real-time position updates
- Cyclone details and status

### Predictions
- Path prediction (48-hour forecast)
- Intensity prediction
- Impact assessment
- Confidence metrics

### Alerts
- Real-time alerts and warnings
- Severity-based filtering
- Area-specific notifications

### Resources
- Shelter management
- Medical facility tracking
- Food distribution centers
- Equipment and personnel

### Evacuation Planning
- Zone-based evacuation plans
- Route planning and optimization
- Shelter assignments
- Population tracking

### Historical Data
- Year-wise cyclone statistics
- Damage analysis
- Fatalities tracking
- Impact visualization

## Customization

### Adding Real Map Integration

Replace the simple map in `components/Tracking/TrackingMap.tsx` with:
- Leaflet + React Leaflet
- Mapbox GL JS
- Google Maps React

### Adding Real Cyclone Data

Update `services/api/cycloneApi.ts` to fetch from:
- Real-time cyclone tracking APIs
- Web scraping (with proper permissions)
- Government meteorological services

### Enhancing Predictions

1. Integrate ML models in `services/predictionService.ts`
2. Add more sophisticated algorithms
3. Include historical pattern analysis
4. Add ensemble methods

## Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.

## Acknowledgments

- OpenWeatherMap for weather data APIs
- NASA for satellite imagery APIs
- All contributors and researchers in disaster management


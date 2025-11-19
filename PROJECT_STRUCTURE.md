# Project Structure

## Complete File Structure

```
disaster-management-system/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Dashboard (home page)
│   ├── globals.css              # Global styles
│   ├── tracking/
│   │   └── page.tsx            # Cyclone tracking page
│   ├── predictions/
│   │   └── page.tsx            # Predictions page
│   ├── alerts/
│   │   └── page.tsx            # Alerts page
│   ├── resources/
│   │   └── page.tsx            # Resources management page
│   ├── evacuation/
│   │   └── page.tsx            # Evacuation planning page
│   ├── history/
│   │   └── page.tsx            # Historical data page
│   └── settings/
│       └── page.tsx            # Settings page
│
├── components/                   # React Components
│   ├── Layout/
│   │   ├── Header.tsx          # App header with navigation
│   │   └── Sidebar.tsx         # Sidebar navigation
│   │
│   ├── Dashboard/
│   │   ├── Dashboard.tsx       # Main dashboard component
│   │   ├── CycloneCard.tsx    # Cyclone information card
│   │   ├── AlertCard.tsx       # Alert display card
│   │   ├── StatsCard.tsx       # Statistics card
│   │   └── PredictionChart.tsx # Prediction visualization
│   │
│   ├── Tracking/
│   │   └── TrackingMap.tsx    # Interactive map component
│   │
│   ├── Predictions/
│   │   └── PredictionsView.tsx # Prediction interface
│   │
│   ├── Alerts/
│   │   └── AlertsView.tsx      # Alerts management view
│   │
│   ├── Resources/
│   │   └── ResourcesView.tsx   # Resource management view
│   │
│   ├── Evacuation/
│   │   └── EvacuationView.tsx  # Evacuation planning view
│   │
│   ├── History/
│   │   └── HistoryView.tsx     # Historical data view
│   │
│   └── Settings/
│       └── SettingsView.tsx    # Settings interface
│
├── services/                     # Business Logic & API
│   ├── api/
│   │   ├── weatherApi.ts       # OpenWeatherMap integration
│   │   └── cycloneApi.ts       # Cyclone data API (mock/real)
│   └── predictionService.ts     # Prediction algorithms
│
├── types/                        # TypeScript Definitions
│   └── index.ts                 # All type definitions
│
├── utils/                        # Utility Functions
│   └── constants.ts             # Constants and configurations
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── next.config.js                # Next.js config
├── tailwind.config.js            # Tailwind CSS config
├── postcss.config.js             # PostCSS config
├── .gitignore                    # Git ignore rules
├── README.md                     # Main documentation
├── SETUP.md                      # Setup instructions
└── PROJECT_STRUCTURE.md          # This file
```

## Key Features Implemented

### 1. Dashboard (`app/page.tsx`)
- Real-time cyclone monitoring
- Statistics overview
- Active alerts display
- Prediction charts

### 2. Cyclone Tracking (`app/tracking/page.tsx`)
- Interactive map visualization
- Real-time position updates
- Cyclone details panel

### 3. Predictions (`app/predictions/page.tsx`)
- Path prediction (48-hour forecast)
- Intensity prediction
- Impact assessment
- Confidence metrics

### 4. Alerts (`app/alerts/page.tsx`)
- Real-time alerts and warnings
- Severity-based filtering
- Area-specific notifications

### 5. Resources (`app/resources/page.tsx`)
- Shelter management
- Medical facilities
- Food distribution
- Equipment tracking
- Personnel management

### 6. Evacuation (`app/evacuation/page.tsx`)
- Zone-based planning
- Route optimization
- Shelter assignments
- Population tracking

### 7. History (`app/history/page.tsx`)
- Historical cyclone data
- Damage analysis
- Fatalities tracking
- Impact visualization

### 8. Settings (`app/settings/page.tsx`)
- API key configuration
- Notification settings
- Regional preferences

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **HTTP Client:** Axios
- **Date Handling:** date-fns

## API Integration Points

### Current Implementation
- Mock cyclone data in `services/api/cycloneApi.ts`
- OpenWeatherMap integration ready in `services/api/weatherApi.ts`

### To Integrate Real Data
1. Update `services/api/cycloneApi.ts` with real API calls
2. Add API keys to `.env.local`
3. Update types if needed in `types/index.ts`

## Prediction System

### Current Implementation
- Basic path prediction algorithm
- Intensity prediction
- Impact assessment

### To Enhance
1. Integrate ML models (TensorFlow.js or Python backend)
2. Add historical pattern analysis
3. Implement ensemble methods
4. Add confidence intervals

## Component Architecture

### Layout Components
- `Header`: Top navigation bar
- `Sidebar`: Left navigation menu

### Feature Components
- Each feature has its own directory
- Components are self-contained
- Reusable across pages

### Service Layer
- API calls abstracted in `services/api/`
- Business logic in `services/`
- Easy to swap implementations

## Data Flow

1. **Pages** → Call service functions
2. **Services** → Fetch/process data
3. **Components** → Display data
4. **Types** → Ensure type safety

## Next Steps for Production

1. ✅ Basic structure complete
2. 🔄 Integrate real cyclone data APIs
3. 🔄 Add real map (Leaflet/Mapbox)
4. 🔄 Enhance prediction models
5. 🔄 Add database for persistence
6. 🔄 Add authentication
7. 🔄 Add real-time updates (WebSocket)
8. 🔄 Add mobile responsiveness testing
9. 🔄 Add unit tests
10. 🔄 Add E2E tests

## File Naming Conventions

- **Components:** PascalCase (e.g., `CycloneCard.tsx`)
- **Pages:** lowercase (e.g., `page.tsx`)
- **Services:** camelCase (e.g., `weatherApi.ts`)
- **Types:** camelCase (e.g., `index.ts`)
- **Utils:** camelCase (e.g., `constants.ts`)

## Code Organization Principles

1. **Separation of Concerns:** UI, logic, and data separated
2. **Reusability:** Components designed for reuse
3. **Type Safety:** Full TypeScript coverage
4. **Maintainability:** Clear structure and naming
5. **Scalability:** Easy to add new features


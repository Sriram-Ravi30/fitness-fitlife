# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────┐
│         User Interface              │
│   (React Components + Tailwind)     │
└─────────────────┬───────────────────┘
                  │
    ┌─────────────┴─────────────┐
    │                           │
┌───▼─────────────┐  ┌─────────▼──────┐
│  React Router   │  │  Zustand Store │
│   (Routing)     │  │  (State Mgmt)  │
└───┬─────────────┘  └─────────┬──────┘
    │                         │
    └─────────────┬───────────┘
                  │
    ┌─────────────▼──────────────┐
    │  Services & Utilities      │
    │  - API Layer (Future)      │
    │  - Helpers & Formatters    │
    │  - Custom Hooks            │
    └─────────────┬──────────────┘
                  │
    ┌─────────────▼──────────────┐
    │   Local Storage / Cache    │
    │   (Theme, Preferences)     │
    └────────────────────────────┘
```

## Component Hierarchy

```
App.jsx (Router)
├── AuthLayout
│   ├── Login
│   ├── Signup
│   └── ForgotPassword
├── MainLayout
│   ├── Navbar
│   └── [Protected Routes]
│       ├── Dashboard
│       │   ├── StatCard (x4)
│       │   ├── CaloriesChart
│       │   ├── StepsChart
│       │   ├── MacrosChart
│       │   └── WorkoutCard (x2)
│       ├── Workouts
│       │   ├── WorkoutCard (Grid)
│       │   └── Modal
│       ├── Nutrition
│       │   ├── StatCard (x4)
│       │   ├── MealCard (Grid)
│       │   └── Modal
│       ├── Progress
│       │   ├── StatCard (x4)
│       │   ├── WeightChart
│       │   ├── AchievementBadge (Grid)
│       │   └── Modal
│       └── Profile
│           ├── Card (Profile)
│           ├── Card (Personal Info)
│           ├── Card (Settings)
│           └── Modal (Notifications)
└── Home (Landing Page)
```

## State Management Flow

### Authentication Store
```
useAuthStore
├── user: { name, email, ... }
├── isAuthenticated: boolean
├── login(userData)
├── signup(userData)
└── logout()
```

### Theme Store
```
useThemeStore
├── isDark: boolean
├── toggleTheme()
```

### Fitness Store
```
useFitnessStore
├── workouts: []
├── meals: []
├── weight: []
├── dailyStats: { calories, steps, water }
├── addWorkout(workout)
├── addMeal(meal)
├── addWeightEntry(entry)
└── updateDailyStats(stats)
```

## Data Flow

### User Authentication Flow

```
1. User visits app
   ↓
2. Check isAuthenticated in store
   ├→ If true: Redirect to Dashboard
   └→ If false: Show Login/Signup
   ↓
3. User enters credentials
   ↓
4. Store updates with user data
   ↓
5. Protected routes check authentication
   ├→ Grant access if authenticated
   └→ Redirect to login if not
```

### Workout Tracking Flow

```
1. User clicks "Start Workout" on Dashboard/Workouts
   ↓
2. Modal opens with workout details
   ↓
3. User clicks "Start Workout"
   ↓
4. Timer starts, exercises displayed
   ↓
5. User finishes workout
   ↓
6. addWorkout() called in store
   ↓
7. Stats updated
   ↓
8. Modal closes, confirmation shown
```

### Meal Logging Flow

```
1. User navigates to Nutrition page
   ↓
2. Existing meals displayed
   ↓
3. User clicks "Add Meal"
   ↓
4. Modal opens with food search
   ↓
5. User searches/selects food
   ↓
6. addMeal() called in store
   ↓
7. Daily totals updated
   ↓
8. UI re-renders with new meal
```

## Component Communication

### Props Flow
```
App
└── MainLayout
    └── Dashboard
        ├── StatCard (props: label, value, goal, icon)
        ├── CaloriesChart (props: data)
        └── WorkoutCard (props: workout, onClick)
```

### Event Handling
```
User Action
    ↓
Event Handler
    ↓
Store Update
    ↓
Component Re-render
    ↓
UI Update
```

## Performance Optimizations

### Code Splitting
- Pages loaded dynamically
- Reduce initial bundle size
- Lazy load charts and modals

### Memoization
- useMemo for expensive calculations
- useCallback for event handlers
- Prevent unnecessary re-renders

### Caching
- LocalStorage for theme preference
- Zustand for global state
- Browser cache for static assets

### Rendering
- Conditional rendering for modals
- Virtualization for long lists (future)
- Fragment wrapping to avoid extra DOM nodes

## Styling Architecture

### Tailwind CSS Layers
```
Base
├── HTML resets
├── Typography
└── Form elements

Components
├── .btn-primary
├── .card
├── .input-field
└── .badge

Utilities
├── Responsive utilities
├── Spacing
├── Colors
└── Animations
```

### Color System
```
Primary Brand Colors
├── Primary: #10B981 (Green)
├── Secondary: #3B82F6 (Blue)
└── Accent: #F59E0B (Orange)

Neutral Colors
├── Light: #F8FAFC, #F1F5F9, #E2E8F0
└── Dark: #0F172A, #1E293B, #334155

State Colors
├── Success: Green shades
├── Warning: Yellow shades
└── Error: Red shades
```

## Deployment Architecture

```
Development
    ↓
npm run build
    ↓
dist/ (Production build)
    ↓
Deploy to:
├── Vercel
├── Netlify
├── AWS S3 + CloudFront
└── Traditional hosting
```

## Scalability Considerations

### Current Setup (MVP)
- Client-side state management (Zustand)
- Mock data for demonstration
- Single-page application

### Future Improvements
- Backend API (@TBD)
- Real database (MongoDB/PostgreSQL)
- User authentication (JWT)
- Real-time data sync (WebSockets)
- Microservices architecture
- Caching layer (Redis)
- CDN for static assets
- Load balancing

## Security Architecture

### Current (Demo)
- ⚠️ Mock authentication only
- Client-side storage only
- No encryption

### Production Requirements
- ✅ JWT authentication
- ✅ HTTP-only cookies
- ✅ Password hashing (bcrypt)
- ✅ HTTPS/SSL
- ✅ CORS configuration
- ✅ Input validation
- ✅ Rate limiting
- ✅ Session management
- ✅ CSRF protection
- ✅ XSS prevention

## Testing Strategy

### Unit Tests (Future)
```javascript
- Components
- Hooks
- Utils
- Store
```

### Integration Tests (Future)
```javascript
- User flows
- State management
- Navigation
- Forms
```

### E2E Tests (Future)
```javascript
- Full user journeys
- Cross-browser compatibility
- Performance metrics
```

## Monitoring & Analytics (Future)

```
Application Monitoring
├── Error tracking (Sentry)
├── Performance monitoring (Lighthouse)
├── User analytics (Google Analytics)
└── Crash reporting

Metrics to Track
├── Page load time
├── Time to interactive
├── User engagement
├── Conversion rates
└── Error rates
```

## API Integration Points (When Backend Ready)

```
1. Authentication
   ├── POST /auth/register
   ├── POST /auth/login
   └── POST /auth/logout

2. User Data
   ├── GET /users/me
   └── PUT /users/me

3. Workouts
   ├── GET /workouts
   └── POST /workouts/:id/log

4. Nutrition
   ├── GET /foods
   ├── POST /meals
   └── GET /meals

5. Progress
   ├── POST /progress/weight
   ├── GET /progress/weight
   └── GET /progress/stats
```

## File Size & Performance

### Bundle Size (Estimated)
- React: ~42 KB
- React DOM: ~42 KB
- React Router: ~40 KB
- Zustand: ~2 KB
- Framer Motion: ~60 KB
- Recharts: ~80 KB
- Tailwind CSS: ~15 KB (with PurgeCSS)
- **Total: ~280 KB** (gzipped: ~90 KB)

### Optimization Strategies
- Tree shaking
- CSS purging with Tailwind
- Image optimization
- Code splitting
- Lazy loading
- CSS minification
- JS minification


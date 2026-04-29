# 📁 Project File Structure & Navigation Guide

## Complete Directory Tree

```
fitness-app/
│
├── 📄 Configuration Files
│   ├── package.json           (Dependencies & scripts)
│   ├── tailwind.config.js     (Tailwind CSS configuration)
│   ├── postcss.config.js      (PostCSS plugins)
│   ├── vite.config.js         (Vite build configuration)
│   ├── eslint.config.js       (ESLint rules)
│   └── index.html             (HTML entry point)
│
├── 📚 Documentation
│   ├── PROJECT_README.md      (Complete project guide)
│   ├── SETUP_GUIDE.md         (Quick start instructions)
│   ├── PROJECT_SUMMARY.md     (Project overview)
│   ├── ARCHITECTURE.md        (System design & flow)
│   ├── API_DOCS.md            (Future API documentation)
│   ├── TROUBLESHOOTING.md     (Common issues & solutions)
│   └── FILE_STRUCTURE.md      (This file)
│
├── 📦 public/
│   └── (Static assets)
│
└── src/
    │
    ├── 🎨 Styling
    │   ├── index.css          (Tailwind CSS imports)
    │   └── App.css            (App-specific styles)
    │
    ├── 🧩 Components
    │   └── common/
    │       ├── Button.jsx     (Button, Card, Input, Badge)
    │       ├── Modal.jsx      (Modal & Toast components)
    │       ├── Navbar.jsx     (Top navigation)
    │       ├── Cards.jsx      (Stat, Workout, Meal cards)
    │       ├── Charts.jsx     (Chart components)
    │       └── index.js       (Component exports)
    │
    ├── 📄 Pages
    │   ├── Home.jsx           (Landing page)
    │   ├── Login.jsx          (User login)
    │   ├── Signup.jsx         (User registration)
    │   ├── ForgotPassword.jsx (Password recovery)
    │   ├── Dashboard.jsx      (Main dashboard)
    │   ├── Workouts.jsx       (Workouts library)
    │   ├── Nutrition.jsx      (Meal tracking)
    │   ├── Progress.jsx       (Progress tracking)
    │   ├── Profile.jsx        (User profile)
    │   └── index.js           (Page exports)
    │
    ├── 🎭 Layouts
    │   └── MainLayout.jsx     (Main layout wrapper)
    │
    ├── 🔧 State Management
    │   └── store/
    │       └── store.js       (Zustand stores)
    │
    ├── 🪝 Custom Hooks
    │   └── hooks/
    │       └── useCustom.js   (useLocalStorage, etc.)
    │
    ├── 🛠️ Utilities
    │   └── utils/
    │       └── helpers.js     (Helper functions)
    │
    ├── 📊 Data
    │   └── data/
    │       └── mockData.js    (Mock data for development)
    │
    ├── App.jsx                (Main app with routing)
    └── main.jsx               (React entry point)
```

---

## 📍 Navigation & Quick Links

### Setting Up Project
1. **First Time?** → Read [SETUP_GUIDE.md](SETUP_GUIDE.md)
2. **Want Overview?** → Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. **Need Architecture?** → Read [ARCHITECTURE.md](ARCHITECTURE.md)

### Common Tasks

#### Starting Development
```bash
npm install        # Install dependencies
npm run dev        # Start dev server
# Open http://localhost:5173 in browser
```

#### Running Commands
```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview build
npm run lint       # Run ESLint
```

#### Project Documentation
- **Full Guide**: [PROJECT_README.md](PROJECT_README.md)
- **Quick Start**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)
- **API Reference**: [API_DOCS.md](API_DOCS.md)
- **Troubleshooting**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## 🗂️ File Purpose Guide

### Core Application Files

#### `src/App.jsx`
- **Purpose**: Main app component
- **Contains**: React Router setup, route definitions
- **Imports**: All pages and layouts
- **Key Features**:
  - Route configuration
  - Protected routes (authentication)
  - Theme initialization

#### `src/main.jsx`
- **Purpose**: React app entry point
- **Contains**: ReactDOM rendering
- **What it does**: Mounts App.jsx to #root

#### `src/index.css`
- **Purpose**: Global styles
- **Contains**: Tailwind CSS directives, layer definitions
- **Customizations**: Component classes, utilities

---

### Components

#### `src/components/common/Button.jsx`
**Exported Components:**
- `Button` - Primary button component (4 variants)
- `Card` - Container card
- `Input` - Form input field
- `Badge` - Status indicator
- `LoadingSkeleton` - Loading placeholder

**Usage:**
```jsx
import { Button, Card, Input } from './components/common';
```

#### `src/components/common/Modal.jsx`
**Exported Components:**
- `Modal` - Animated modal dialog
- `Toast` - Toast notification

**Usage:**
```jsx
import { Modal, Toast } from './components/common';
```

#### `src/components/common/Navbar.jsx`
**Exported Components:**
- `Navbar` - Top navigation bar

**Features:**
- Responsive mobile menu
- User profile dropdown
- Theme toggle
- Logout functionality

#### `src/components/common/Cards.jsx`
**Exported Components:**
- `StatCard` - Statistics card with progress bar
- `WorkoutCard` - Workout display card
- `MealCard` - Meal item card
- `AchievementBadge` - Achievement display

#### `src/components/common/Charts.jsx`
**Exported Components:**
- `CaloriesChart` - Bar chart for calories
- `StepsChart` - Line chart for steps
- `MacrosChart` - Pie chart for macros
- `WeightChart` - Line chart for weight

---

### Pages

#### Authentication Pages
**`src/pages/Login.jsx`**
- User login form
- Email validation
- Password validation
- Link to signup/forgot password

**`src/pages/Signup.jsx`**
- User registration form
- Password confirmation
- Link to login

**`src/pages/ForgotPassword.jsx`**
- Password recovery flow
- Email input
- Success confirmation

#### Main Pages
**`src/pages/Dashboard.jsx`**
- Daily stats (calories, steps, water)
- Weekly charts
- Quick workout action
- Recommended workouts

**`src/pages/Workouts.jsx`**
- Workout library
- Difficulty filter
- Workout detail modal
- Workout timer

**`src/pages/Nutrition.jsx`**
- Meal logging
- Food search
- Calorie tracking
- Macronutrient display

**`src/pages/Progress.jsx`**
- Weight tracking
- Weight trends chart
- Achievements display
- Personal statistics

**`src/pages/Profile.jsx`**
- User info editing
- Goal configuration
- Settings (theme, notifications)
- Logout

**`src/pages/Home.jsx`**
- Landing page
- Feature showcase
- CTA buttons
- Dark mode support

---

### State Management

#### `src/store/store.js`
**Zustand Stores:**

1. **useAuthStore**
   - `user` - Current user data
   - `isAuthenticated` - Auth status
   - `login()` - Login action
   - `signup()` - Signup action
   - `logout()` - Logout action

2. **useThemeStore**
   - `isDark` - Dark mode state
   - `toggleTheme()` - Toggle theme action

3. **useFitnessStore**
   - `workouts[]` - Logged workouts
   - `meals[]` - Logged meals
   - `weight[]` - Weight entries
   - `dailyStats` - Daily statistics
   - `addWorkout()` - Add workout
   - `addMeal()` - Add meal
   - `addWeightEntry()` - Add weight
   - `updateDailyStats()` - Update stats

---

### Utilities & Hooks

#### `src/utils/helpers.js`
**Functions:**
- `cn()` - Class name combiner
- `formatDate()` - Date formatting
- `formatTime()` - Time formatting
- `calculateCaloriesBurned()` - Calorie calculation
- `calculateProgressPercentage()` - Progress calculation

#### `src/hooks/useCustom.js`
**Custom Hooks:**
- `useLocalStorage()` - Local storage management
- `useDebounce()` - Debounced values
- `useMediaQuery()` - Media query detection
- `useGeoLocation()` - Geolocation access

---

### Data & Configuration

#### `src/data/mockData.js`
**Mock Data:**
- `workoutData[]` - Sample workouts (5)
- `foodData[]` - Sample foods (8)
- `dashboardStats` - Sample statistics
- `userProfile` - Sample profile
- `achievements[]` - Sample achievements

#### `tailwind.config.js`
**Tailwind Configuration:**
- Custom colors (primary, secondary, accent, dark)
- Font family setup
- Animation definitions
- Box shadows
- Dark mode configuration

#### `vite.config.js`
**Vite Configuration:**
- React plugin setup
- Build optimization
- Development server config

---

## 🔄 Page Flow Diagram

```
Entry Point
    ↓
index.html
    ↓
main.jsx (React.render)
    ↓
App.jsx (Router)
    ├→ /login (AuthLayout) → Login
    ├→ /signup (AuthLayout) → Signup
    ├→ /forgot-password (AuthLayout) → ForgotPassword
    ├→ /home → Home
    └→ / (MainLayout) [Protected]
        ├→ / → Dashboard
        ├→ /workouts → Workouts
        ├→ /nutrition → Nutrition
        ├→ /progress → Progress
        └→ /profile → Profile
```

---

## 💾 Data Storage

### Client-Side Storage
- **localStorage** - Theme preference, user session
- **Zustand Store** - Global app state
- **React State** - Component-level state

### Data Sources (Current)
- **Mock Data** - From `src/data/mockData.js`
- **User Input** - From forms and interactions

### Future Backend Integration
- Replace mock data with API calls
- Implement real authentication
- Add database persistence

---

## 🎯 Feature Location Map

### Authentication
- Login: `src/pages/Login.jsx`
- Signup: `src/pages/Signup.jsx`
- Forgot Password: `src/pages/ForgotPassword.jsx`
- Store: `src/store/store.js` (useAuthStore)

### Dashboard
- Main Page: `src/pages/Dashboard.jsx`
- Components: `src/components/common/Cards.jsx`, `Charts.jsx`
- Data: `src/data/mockData.js` (dashboardStats)

### Workouts
- Page: `src/pages/Workouts.jsx`
- Card Component: `src/components/common/Cards.jsx` (WorkoutCard)
- Data: `src/data/mockData.js` (workoutData)

### Nutrition
- Page: `src/pages/Nutrition.jsx`
- Card Component: `src/components/common/Cards.jsx` (MealCard)
- Data: `src/data/mockData.js` (foodData)

### Progress
- Page: `src/pages/Progress.jsx`
- Chart: `src/components/common/Charts.jsx` (WeightChart)
- Badge: `src/components/common/Cards.jsx` (AchievementBadge)
- Data: `src/data/mockData.js` (achievements)

### Profile
- Page: `src/pages/Profile.jsx`
- Theme Toggle: Uses `useThemeStore` from `src/store/store.js`
- Data: `src/data/mockData.js` (userProfile)

### UI Components
- Buttons: `src/components/common/Button.jsx`
- Navigation: `src/components/common/Navbar.jsx`
- Dialogs: `src/components/common/Modal.jsx`

---

## 📦 Import Examples

```javascript
// Pages
import Dashboard from './pages/Dashboard';
import { Dashboard } from './pages';  // Using index.js

// Components
import { Button, Card } from './components/common';
import { Navbar } from './components/common';

// State Management
import { useAuthStore, useThemeStore } from './store/store';

// Custom Hooks
import { useLocalStorage, useDebounce } from './hooks/useCustom';

// Utilities
import { formatDate, calculateCaloriesBurned } from './utils/helpers';

// Data
import { workoutData, foodData } from './data/mockData';
```

---

## 🚀 Quick Reference

### Installing New Package
```bash
npm install package-name
```

### Creating New Component
```javascript
// src/components/MyComponent.jsx
import React from 'react';

export const MyComponent = () => {
  return <div>My Component</div>;
};

// Export in src/components/index.js
export { MyComponent } from './MyComponent';
```

### Creating New Page
```javascript
// src/pages/MyPage.jsx
import React from 'react';

export const MyPage = () => {
  return <div>My Page</div>;
};

// Add route in src/App.jsx
<Route path="/mypage" element={<MyPage />} />
```

### Adding to Store
```javascript
// In src/store/store.js
export const useMyStore = create((set) => ({
  state: initialValue,
  action: (value) => set({ state: value })
}));

// Use in component
const { state, action } = useMyStore();
```

---

## 📋 Modification Checklist

When modifying the project:

- [ ] Create/modify files in appropriate folders
- [ ] Update component exports in `index.js` files
- [ ] Add routes to `App.jsx` if needed
- [ ] Update `store.js` if adding state
- [ ] Add utilities to `helpers.js` if needed
- [ ] Update documentation
- [ ] Test in browser
- [ ] Run `npm run lint`
- [ ] Check responsive design

---

## 🎓 Learning Path

1. **Start Here**
   - Read PROJECT_SUMMARY.md
   - Look at App.jsx
   - Understand routing

2. **Explore Components**
   - Check Button.jsx
   - Review Card variations
   - Study Modal implementation

3. **Study Pages**
   - Start with Dashboard
   - Review Workouts
   - Examine state updates

4. **Understand State**
   - Study store.js
   - Trace data flow
   - See component updates

5. **Advanced**
   - Modify components
   - Add new features
   - Integrate backend

---

## 📞 File Size Reference

Quick size guide for each major file:

```
src/pages/
├── Dashboard.jsx       ≈ 250 lines
├── Workouts.jsx        ≈ 200 lines
├── Nutrition.jsx       ≈ 200 lines
├── Progress.jsx        ≈ 200 lines
├── Profile.jsx         ≈ 250 lines
├── Login.jsx           ≈ 100 lines
├── Signup.jsx          ≈ 100 lines
└── Home.jsx            ≈ 150 lines

src/components/common/
├── Button.jsx          ≈ 90 lines
├── Cards.jsx           ≈ 180 lines
├── Charts.jsx          ≈ 150 lines
├── Modal.jsx           ≈ 80 lines
├── Navbar.jsx          ≈ 150 lines
└── index.js            ≈ 10 lines
```

---

## ✨ Final Notes

- All files are well-organized and documented
- Component re-use maximizes code efficiency
- State management is centralized in Zustand
- Styling uses Tailwind CSS utilities
- Responsive design is mobile-first
- Accessibility features are included
- Production-ready code structure

**Ready to begin development! 🚀**


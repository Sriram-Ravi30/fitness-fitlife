## 🎯 Quick Setup Guide

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
cd fitness-app
npm install
```

This will install all required packages:
- React & React DOM
- React Router DOM
- Zustand (state management)
- Framer Motion (animations)
- Recharts (charts)
- Tailwind CSS
- And more...

### Step 2: Start Development Server
```bash
npm run dev
```

The application will be available at: `http://localhost:5173`

### Step 3: Access the App

**Default Login Credentials (Mock):**
- Email: Any valid email format
- Password: Any string with 6+ characters

**Test Account:**
- Email: test@example.com
- Password: password123

### Features to Try

1. **Dashboard**
   - View daily stats (calories, steps, water)
   - Check weekly charts
   - Start a quick workout

2. **Workouts**
   - Browse the workout library
   - Filter by difficulty level
   - Start a workout with timer
   - Track exercises

3. **Nutrition**
   - Log meals from the food database
   - Track daily calories and macros
   - Search for specific foods

4. **Progress**
   - Log your weight
   - View progress charts
   - Check achievements

5. **Profile**
   - Edit your personal information
   - Toggle dark mode
   - Manage notification settings
   - Update fitness goals

### Building for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

View the production build locally before deployment.

### Code Quality
```bash
npm run lint
```

Run ESLint to check code quality.

## 🗂️ Project Structure Overview

```
fitness-app/
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/            # Page components
│   ├── layouts/          # Layout wrappers
│   ├── store/            # Zustand state management
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Helper functions
│   ├── data/             # Mock data
│   ├── App.jsx           # Main app component with routing
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles (Tailwind)
├── index.html            # HTML template
├── tailwind.config.js    # Tailwind configuration
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies


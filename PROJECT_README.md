# 🏋️ FitLife - Modern Fitness Application

A comprehensive fitness tracking application built with React, Vite, and Tailwind CSS. Track your workouts, monitor nutrition, and achieve your fitness goals.

## 🚀 Features

### Authentication
- **Login/Signup** - User account management
- **Forgot Password** - Password recovery flow
- **Session Management** - Persistent authentication

### Dashboard
- Daily stats tracking (calories, steps, water)
- Weekly progress charts
- Macro nutrients visualization
- Quick workout actions
- Recommended workouts

### Workouts
- Browse workout library
- Filter by difficulty (beginner, intermediate, advanced)
- Detailed workout information
- Workout timer with exercise tracking
- Calorie burn estimation

### Nutrition
- Meal logging system
- Calorie tracking
- Macronutrient monitoring (protein, carbs, fats)
- Food database search
- Daily nutrition summary

### Progress Tracking
- Weight tracking with trends
- Achievement badges
- Fitness statistics
- Goal progress monitoring
- Consistency tracking

### Profile Management
- User information editing
- Fitness goal configuration
- Settings and preferences
- Theme toggle (dark/light mode)
- Notification settings
- Password management

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Styling**: Tailwind CSS 3.4.1
- **Routing**: React Router DOM 6.22.0
- **State Management**: Zustand 4.4.7
- **Animations**: Framer Motion 10.16.4
- **Charts**: Recharts 2.10.3
- **Icons**: Lucide React 0.344.0
- **Notifications**: Sonner 1.3.1

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Button.jsx         # Button, Card, Input, Badge components
│   │   ├── Modal.jsx          # Modal and Toast components
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── Cards.jsx          # Stat, Workout, Meal cards
│   │   ├── Charts.jsx         # Chart components (Recharts)
│   │   └── index.js           # Component exports
├── pages/
│   ├── Home.jsx               # Landing page
│   ├── Login.jsx              # Login page
│   ├── Signup.jsx             # Signup page
│   ├── ForgotPassword.jsx      # Password recovery
│   ├── Dashboard.jsx          # Main dashboard
│   ├── Workouts.jsx           # Workouts listing & timer
│   ├── Nutrition.jsx          # Nutrition tracking
│   ├── Progress.jsx           # Progress tracking
│   └── Profile.jsx            # User profile & settings
├── layouts/
│   └── MainLayout.jsx         # Main app layout wrapper
├── store/
│   └── store.js               # Zustand store (auth, theme, fitness)
├── hooks/
│   └── useCustom.js           # Custom React hooks
├── utils/
│   └── helpers.js             # Utility functions
├── data/
│   └── mockData.js            # Mock data for development
├── App.jsx                    # Main app with routing
├── main.jsx                   # React entry point
└── index.css                  # Tailwind CSS directives
```

## 🎨 Features Breakdown

### Components
- **Reusable UI Components**: Button, Card, Input, Badge, Modal
- **Custom Hooks**: useLocalStorage, useDebounce, useMediaQuery, useGeoLocation
- **Animated Components**: Framer Motion integration for smooth transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### State Management
- **Authentication Store**: User login/signup state
- **Theme Store**: Dark/light mode toggle
- **Fitness Store**: Workouts, meals, weight tracking, daily stats

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Dark Mode**: Fully implemented dark theme support
- **Custom Colors**: Fitness-themed color palette (green, blue, orange)
- **Animations**: Smooth transitions and loading states

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fitness-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📊 Mock Data

The application comes with mock data for:
- Workout library (5 sample workouts)
- Food database (8 sample foods)
- Dashboard statistics
- User profile
- Achievements

Data is stored in `/src/data/mockData.js`

## 🎯 Key Pages

### Public Routes
- `/home` - Landing page
- `/login` - User login
- `/signup` - User registration
- `/forgot-password` - Password recovery

### Protected Routes (Require Login)
- `/` - Dashboard (default route)
- `/workouts` - Workout library and timer
- `/nutrition` - Meal tracking
- `/progress` - Progress tracking and achievements
- `/profile` - User profile and settings

## 🔐 Authentication Flow

- Unauthenticated users are redirected to `/login`
- Upon login, user data is stored in Zustand store
- Protected routes check `isAuthenticated` state
- Logout clears authentication state

## 🌙 Theme System

- Light mode (default)
- Dark mode toggle in navbar
- Theme preference stored in localStorage
- CSS classes automatically applied to document root

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - `md`: 768px
  - `lg`: 1024px
- All pages fully responsive
- Bottom navigation optimized for mobile

## 🎨 Color Palette

- **Primary**: #10B981 (Green)
- **Secondary**: #3B82F6 (Blue)
- **Accent**: #F59E0B (Orange)
- **Dark**: #0F172A (Dark background)

## ⚡ Performance Features

- **Code Splitting**: Lazy loading with React Router
- **Optimization**: Efficient re-renders with custom hooks
- **Animations**: GPU-accelerated with Framer Motion
- **Charts**: Optimized rendering with Recharts

## 🔧 Development

### Environment Variables
Create `.env` file for API endpoints (when backend is added):
```
VITE_API_URL=http://localhost:3000/api
```

### ESLint
Run linter:
```bash
npm run lint
```

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📚 Component Examples

### Button Component
```jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `outline`, `ghost`
Sizes: `sm`, `md`, `lg`

### Card Component
```jsx
<Card hover={true}>
  <p>Card content</p>
</Card>
```

### Modal Component
```jsx
<Modal isOpen={isOpen} onClose={handleClose} title="Modal Title">
  <p>Modal content</p>
</Modal>
```

### StatCard Component
```jsx
<StatCard
  label="Calories"
  value={1850}
  goal={2500}
  unit="kcal"
  icon="🔥"
  trend={12}
/>
```

## 🎯 User Flow

1. **Landing Page** → User views features and benefits
2. **Sign Up** → New users create account
3. **Login** → Existing users log in
4. **Dashboard** → Overview of daily stats and quick actions
5. **Workouts** → Browse, filter, and start workouts
6. **Nutrition** → Log meals and track macros
7. **Progress** → View weight trends and achievements
8. **Profile** → Manage settings and preferences

## 🔒 Security Considerations

- Currently uses mock authentication (production should use proper auth)
- User data stored in Zustand (client-side only)
- Implement JWT tokens for real backend
- Hash passwords before transmission
- Use HTTPS in production

## 🚦 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication with JWT
- [ ] Real database (MongoDB/PostgreSQL)
- [ ] Image uploads for profile pictures
- [ ] Social features (friend list, challenges)
- [ ] Export progress reports
- [ ] Push notifications
- [ ] PWA support
- [ ] Mobile app with React Native
- [ ] AI-powered workout recommendations
- [ ] Video tutorials for workouts
- [ ] Integration with fitness devices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ for fitness enthusiasts worldwide

---

**Happy Fitness Journey! 🏋️💪**

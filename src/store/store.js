import { create } from 'zustand';

// Initialize auth from localStorage
const getInitialAuthState = () => {
  try {
    const stored = localStorage.getItem('auth');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load auth state:', e);
  }
  return { user: null, isAuthenticated: false };
};

export const useAuthStore = create((set) => {
  const initialState = getInitialAuthState();
  
  return {
    user: initialState.user,
    isAuthenticated: initialState.isAuthenticated,
    login: (userData) => {
      const state = { user: userData, isAuthenticated: true };
      localStorage.setItem('auth', JSON.stringify(state));
      set(state);
    },
    signup: (userData) => {
      const state = { user: userData, isAuthenticated: true };
      localStorage.setItem('auth', JSON.stringify(state));
      set(state);
    },
    logout: () => {
      const state = { user: null, isAuthenticated: false };
      localStorage.removeItem('auth');
      set(state);
    },
  };
});

export const useThemeStore = create((set) => ({
  isDark: localStorage.getItem('theme') === 'dark' || false,
  toggleTheme: () => set((state) => {
    const newDark = !state.isDark;
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { isDark: newDark };
  }),
}));

export const useFitnessStore = create((set) => ({
  workouts: [],
  meals: [],
  weight: [],
  dailyStats: {
    calories: 0,
    steps: 0,
    water: 0,
  },
  addWorkout: (workout) => set((state) => ({
    workouts: [...state.workouts, workout],
  })),
  addMeal: (meal) => set((state) => ({
    meals: [...state.meals, meal],
  })),
  addWeightEntry: (entry) => set((state) => ({
    weight: [...state.weight, entry],
  })),
  updateDailyStats: (stats) => set({ dailyStats: stats }),
}));

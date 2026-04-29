export const workoutData = [
  {
    id: 1,
    title: "Full Body Strength",
    description: "Complete full body workout focusing on major muscle groups",
    duration: 45,
    difficulty: "intermediate",
    category: "strength",
    image: "🏋️",
    exercises: [
      { name: "Squats", sets: 3, reps: 10 },
      { name: "Bench Press", sets: 3, reps: 8 },
      { name: "Deadlifts", sets: 3, reps: 5 },
      { name: "Pull-ups", sets: 3, reps: 8 },
    ],
    caloriesBurned: 320,
    rating: 4.8,
  },
  {
    id: 2,
    title: "HIIT Cardio Blast",
    description: "High intensity interval training for maximum calorie burn",
    duration: 30,
    difficulty: "advanced",
    category: "cardio",
    image: "🏃",
    exercises: [
      { name: "Burpees", sets: 4, reps: 15 },
      { name: "Jump Squats", sets: 4, reps: 15 },
      { name: "Mountain Climbers", sets: 4, reps: 20 },
      { name: "High Knees", sets: 4, reps: 30 },
    ],
    caloriesBurned: 400,
    rating: 4.9,
  },
  {
    id: 3,
    title: "Beginner Yoga",
    description: "Relaxing yoga session perfect for flexibility and balance",
    duration: 50,
    difficulty: "beginner",
    category: "flexibility",
    image: "🧘",
    exercises: [
      { name: "Child's Pose", sets: 1, reps: 30 },
      { name: "Downward Dog", sets: 1, reps: 30 },
      { name: "Warrior Pose", sets: 1, reps: 30 },
      { name: "Lotus Position", sets: 1, reps: 30 },
    ],
    caloriesBurned: 150,
    rating: 4.7,
  },
  {
    id: 4,
    title: "Core Crusher",
    description: "Intensive core workout to strengthen abdominal muscles",
    duration: 35,
    difficulty: "intermediate",
    category: "strength",
    image: "💪",
    exercises: [
      { name: "Planks", sets: 3, reps: 60 },
      { name: "Crunches", sets: 3, reps: 20 },
      { name: "Leg Raises", sets: 3, reps: 15 },
      { name: "Russian Twists", sets: 3, reps: 20 },
    ],
    caloriesBurned: 280,
    rating: 4.6,
  },
  {
    id: 5,
    title: "Morning Run",
    description: "Easy morning running session to start the day",
    duration: 40,
    difficulty: "beginner",
    category: "cardio",
    image: "🏃",
    exercises: [
      { name: "Warm-up", sets: 1, reps: 5 },
      { name: "Running", sets: 1, reps: 35 },
    ],
    caloriesBurned: 300,
    rating: 4.5,
  },
];

export const foodData = [
  { id: 1, name: "Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6, serving: "100g" },
  { id: 2, name: "Brown Rice", calories: 111, protein: 2.6, carbs: 23, fat: 0.9, serving: "100g" },
  { id: 3, name: "Broccoli", calories: 34, protein: 2.8, carbs: 7, fat: 0.4, serving: "100g" },
  { id: 4, name: "Banana", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, serving: "1 medium" },
  { id: 5, name: "Salmon", calories: 206, protein: 20, carbs: 0, fat: 13, serving: "100g" },
  { id: 6, name: "Eggs", calories: 155, protein: 13, carbs: 1.1, fat: 11, serving: "1 large" },
  { id: 7, name: "Almonds", calories: 579, protein: 21, carbs: 22, fat: 50, serving: "100g" },
  { id: 8, name: "Oatmeal", calories: 389, protein: 17, carbs: 66, fat: 7, serving: "100g" },
];

export const dashboardStats = {
  today: {
    calories: 1850,
    calorieGoal: 2500,
    steps: 8432,
    stepsGoal: 10000,
    water: 1800,
    waterGoal: 2000,
    workouts: 1,
  },
  weekly: {
    calories: [2200, 2100, 1900, 2300, 1850, 2000, 2150],
    steps: [9200, 8900, 10200, 8500, 9100, 10500, 8432],
  },
};

export const userProfile = {
  name: "John Doe",
  email: "john@example.com",
  age: 28,
  height: 180,
  weight: 75,
  goal: "Build Muscle",
  level: "Intermediate",
  joinDate: "2024-01-15",
};

export const achievements = [
  { id: 1, name: "First Workout", date: "2024-01-15", icon: "🎯" },
  { id: 2, name: "Week Warrior", date: "2024-01-22", icon: "🔥" },
  { id: 3, name: "10K Steps", date: "2024-01-25", icon: "👣" },
  { id: 4, name: "Consistency King", date: "2024-02-15", icon: "👑" },
];

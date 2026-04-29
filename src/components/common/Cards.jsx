import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Footprints, Droplets, Dumbbell, Clock, Star, Award, Activity, Wind, ZapOff } from 'lucide-react';
import { Card } from './Button';

export const StatCard = ({ label, value, icon, goal, unit = '', trend = null }) => {
  const percentage = goal ? (value / goal) * 100 : 0;

  // Map icon labels to lucide components
  const getIcon = () => {
    switch(label.toLowerCase()) {
      case 'calories':
        return <Flame size={32} className="text-red-500" />;
      case 'steps':
        return <Footprints size={32} className="text-blue-500" />;
      case 'water':
        return <Droplets size={32} className="text-cyan-500" />;
      case 'workouts':
        return <Dumbbell size={32} className="text-primary" />;
      default:
        return typeof icon === 'string' ? <span className="text-4xl">{icon}</span> : icon;
    }
  };

  return (
    <Card className="hover">
      <div className="flex items-center justify-between mb-4">
        {getIcon()}
        {trend && (
          <span className={`text-sm font-semibold ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold">{value}</p>
        {unit && <span className="text-gray-600 dark:text-gray-400">{unit}</span>}
      </div>
      {goal && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(percentage, 100)}%` }}
              transition={{ duration: 0.6 }}
              className="h-full bg-primary"
            />
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {Math.round(percentage)}% of {goal} {unit}
          </p>
        </div>
      )}
    </Card>
  );
};

export const WorkoutCard = ({ workout, onClick }) => {
  // Map workouts to specific icons based on title and category
  const getWorkoutIcon = () => {
    const title = workout.title.toLowerCase();
    const category = workout.category?.toLowerCase() || '';

    // Map specific workouts to icons
    if (title.includes('strength') || title.includes('full body')) {
      return <Dumbbell size={28} className="text-blue-500" />;
    } else if (title.includes('hiit') || title.includes('cardio')) {
      return <Activity size={28} className="text-red-500" />;
    } else if (title.includes('yoga') || title.includes('flexibility') || title.includes('stretch')) {
      return <Wind size={28} className="text-purple-500" />;
    } else if (title.includes('core') || title.includes('abs')) {
      return <Flame size={28} className="text-orange-500" />;
    } else if (title.includes('run') || title.includes('cardio')) {
      return <Footprints size={28} className="text-cyan-500" />;
    }

    // Fallback by category
    switch(category) {
      case 'strength':
        return <Dumbbell size={28} className="text-blue-500" />;
      case 'cardio':
        return <Activity size={28} className="text-red-500" />;
      case 'flexibility':
        return <Wind size={28} className="text-purple-500" />;
      default:
        return <Dumbbell size={28} className="text-primary" />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="hover">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            {getWorkoutIcon()}
          </div>
          <span className={`badge badge-success text-xs`}>
            {workout.difficulty}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">{workout.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {workout.description}
        </p>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
            <Clock size={16} /> {workout.duration} min
          </span>
          <span className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
            <Flame size={16} /> {workout.caloriesBurned} cal
          </span>
          <span className="flex items-center gap-1 text-gray-700 dark:text-gray-300">
            <Star size={16} /> {workout.rating}
          </span>
        </div>
      </Card>
    </motion.div>
  );
};

export const MealCard = ({ meal, onSelect }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="cursor-pointer"
    >
      <Card className="hover p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold">{meal.name}</h4>
          <span className="badge badge-success text-xs">{meal.calories} cal</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">Protein</p>
            <p className="font-semibold">{meal.protein}g</p>
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">Carbs</p>
            <p className="font-semibold">{meal.carbs}g</p>
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400">Fat</p>
            <p className="font-semibold">{meal.fat}g</p>
          </div>
        </div>
        <button
          onClick={onSelect}
          className="w-full mt-3 btn-primary text-sm"
        >
          Log Meal
        </button>
      </Card>
    </motion.div>
  );
};

export const AchievementBadge = ({ achievement }) => {
  const getAchievementIcon = () => {
    switch(achievement.name.toLowerCase()) {
      case 'first workout':
        return <Dumbbell size={32} className="text-primary" />;
      case 'week warrior':
        return <Flame size={32} className="text-red-500" />;
      case '10k steps':
        return <Footprints size={32} className="text-blue-500" />;
      case 'consistency king':
        return <Award size={32} className="text-yellow-500" />;
      default:
        return typeof achievement.icon === 'string' ? <span className="text-4xl">{achievement.icon}</span> : achievement.icon;
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
    >
      <Card className="hover p-4 text-center">
        {getAchievementIcon()}
        <p className="font-bold mb-1 mt-3">{achievement.name}</p>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {new Date(achievement.date).toLocaleDateString()}
        </p>
      </Card>
    </motion.div>
  );
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m ${secs}s`;
};

export const calculateCaloriesBurned = (duration, intensity) => {
  const baseCalories = 5;
  const intensityMultiplier = {
    beginner: 1,
    intermediate: 1.5,
    advanced: 2,
  };
  return Math.round((duration / 60) * baseCalories * (intensityMultiplier[intensity] || 1) * 100);
};

export const calculateProgressPercentage = (current, goal) => {
  if (goal === 0) return 0;
  return Math.round((current / goal) * 100);
};

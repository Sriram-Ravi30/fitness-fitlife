import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingUp } from 'lucide-react';
import { Button, Card } from '../components/common/Button';
import { StatCard, WorkoutCard } from '../components/common/Cards';
import { CaloriesChart, StepsChart, MacrosChart } from '../components/common/Charts';
import { Modal } from '../components/common/Modal';
import { dashboardStats, workoutData } from '../data/mockData';
import { calculateProgressPercentage } from '../utils/helpers';
import { useAuthStore } from '../store/store';

export const Dashboard = () => {
  const { user } = useAuthStore();
  const [workoutModalOpen, setWorkoutModalOpen] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);

  React.useEffect(() => {
    let interval;
    if (isWorkoutActive) {
      interval = setInterval(() => setWorkoutTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const handleStartWorkout = (workout) => {
    setSelectedWorkout(workout);
    setWorkoutTimer(0);
    setIsWorkoutActive(true);
  };

  const calorieData = dashboardStats.weekly.calories.map((cal, idx) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx],
    calories: cal,
  }));

  const stepsData = dashboardStats.weekly.steps.map((steps, idx) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx],
    steps,
    goal: 10000,
  }));

  const macrosData = [
    { name: 'Protein', value: 30 },
    { name: 'Carbs', value: 50 },
    { name: 'Fat', value: 20 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name || 'User'}!</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Keep pushing towards your fitness goals
        </p>
      </motion.div>

      {/* Daily Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <StatCard
            label="Calories"
            value={dashboardStats.today.calories}
            goal={dashboardStats.today.calorieGoal}
            unit="kcal"
            trend={12}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <StatCard
            label="Steps"
            value={dashboardStats.today.steps}
            goal={dashboardStats.today.stepsGoal}
            unit="steps"
            trend={-5}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <StatCard
            label="Water"
            value={dashboardStats.today.water}
            goal={dashboardStats.today.waterGoal}
            unit="ml"
            trend={20}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <StatCard
            label="Workouts"
            value={dashboardStats.today.workouts}
            unit="done today"
            trend={0}
          />
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <Card>
            <h3 className="text-xl font-bold mb-6">Weekly Calories</h3>
            <CaloriesChart data={calorieData} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <Card>
            <h3 className="text-xl font-bold mb-6">Daily Steps</h3>
            <StepsChart data={stepsData} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <Card>
            <h3 className="text-xl font-bold mb-6">Macronutrients</h3>
            <MacrosChart data={macrosData} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 flex flex-col items-center justify-center h-full">
            <TrendingUp size={48} className="text-primary mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Your Progress</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-4">
              You're on track! Keep up the consistency
            </p>
            <Button variant="primary">View Details</Button>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions && Recommended Workouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <Card className="bg-gradient-to-br from-primary to-green-600 text-white h-full flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Quick Actions</h3>
              <p className="text-green-50 mb-6">Start your workout now</p>
            </div>
            <Button
              variant="secondary"
              className="bg-white text-primary hover:bg-gray-100"
              onClick={() => setWorkoutModalOpen(true)}
            >
              <Plus size={20} className="inline mr-2" />
              Start Workout
            </Button>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="lg:col-span-2"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Recommended Workouts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workoutData.slice(0, 2).map((workout) => (
                <div key={workout.id} onClick={() => handleStartWorkout(workout)}>
                  <WorkoutCard workout={workout} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <Modal isOpen={workoutModalOpen} onClose={() => setWorkoutModalOpen(false)} title="Choose Workout">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workoutData.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onClick={() => {
                handleStartWorkout(workout);
                setWorkoutModalOpen(false);
              }}
            />
          ))}
        </div>
      </Modal>

      <Modal
        isOpen={isWorkoutActive && selectedWorkout}
        onClose={() => setIsWorkoutActive(false)}
        title={selectedWorkout?.title}
      >
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary mb-2">{formatTime(workoutTimer)}</div>
            <p className="text-gray-600 dark:text-gray-400">Duration: {selectedWorkout?.duration} minutes</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Exercises</h4>
            <div className="space-y-2">
              {selectedWorkout?.exercises.map((ex, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-dark-700 rounded">
                  <span>{ex.name}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {ex.sets} × {ex.reps}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => setIsWorkoutActive(!isWorkoutActive)}
            >
              {isWorkoutActive ? 'Pause' : 'Resume'}
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setIsWorkoutActive(false)}
            >
              Finish
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;

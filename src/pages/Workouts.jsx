import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components/common/Button';
import { WorkoutCard } from '../components/common/Cards';
import { Modal } from '../components/common/Modal';
import { workoutData } from '../data/mockData';
import { Filter } from 'lucide-react';

export const Workouts = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);

  React.useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => setWorkoutTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const filteredWorkouts =
    selectedFilter === 'all'
      ? workoutData
      : workoutData.filter((w) => w.difficulty === selectedFilter);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Workouts</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Choose a workout and get started with your fitness journey
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={20} />
            <h3 className="font-bold">Filter by Difficulty</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {['all', 'beginner', 'intermediate', 'advanced'].map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Workout Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredWorkouts.map((workout, idx) => (
          <motion.div
            key={workout.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setSelectedWorkout(workout)}
          >
            <WorkoutCard workout={workout} />
          </motion.div>
        ))}
      </motion.div>

      {/* Workout Detail Modal */}
      <Modal
        isOpen={selectedWorkout && !isActive}
        onClose={() => setSelectedWorkout(null)}
        title={selectedWorkout?.title}
        size="lg"
      >
        <div className="space-y-6">
          <div>
            <h4 className="font-bold mb-2">Description</h4>
            <p className="text-gray-600 dark:text-gray-400">{selectedWorkout?.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Card className="from-green-500/10 to-transparent text-center">
              <span className="text-3xl">⏱️</span>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Duration</p>
              <p className="font-bold">{selectedWorkout?.duration} min</p>
            </Card>
            <Card className="from-blue-500/10 to-transparent text-center">
              <span className="text-3xl">🔥</span>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Calories</p>
              <p className="font-bold">{selectedWorkout?.caloriesBurned} cal</p>
            </Card>
            <Card className="from-yellow-500/10 to-transparent text-center">
              <span className="text-3xl">⭐</span>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Rating</p>
              <p className="font-bold">{selectedWorkout?.rating}</p>
            </Card>
          </div>

          <div>
            <h4 className="font-bold mb-4">Exercises</h4>
            <div className="space-y-3">
              {selectedWorkout?.exercises.map((ex, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-100 dark:bg-dark-700 rounded-lg"
                >
                  <span className="font-medium">{ex.name}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {ex.sets} sets × {ex.reps} reps
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => {
              setIsActive(true);
              setWorkoutTimer(0);
            }}
          >
            Start Workout
          </Button>
        </div>
      </Modal>

      {/* Workout Active Timer Modal */}
      <Modal isOpen={isActive && selectedWorkout} onClose={() => setIsActive(false)} title="Active Workout">
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-6xl">{selectedWorkout?.image}</span>
            <h2 className="text-2xl font-bold mt-4 mb-2">{selectedWorkout?.title}</h2>
            <div className="text-6xl font-bold text-primary mb-2">{formatTime(workoutTimer)}</div>
            <p className="text-gray-600 dark:text-gray-400">
              of {selectedWorkout?.duration} minutes
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Current Exercises</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {selectedWorkout?.exercises.map((ex, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-3 bg-gray-100 dark:bg-dark-700 rounded-lg"
                >
                  <span className="font-medium">{ex.name}</span>
                  <span className="text-sm bg-primary text-white px-2 py-1 rounded">
                    {ex.sets} × {ex.reps}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setIsActive(false)}
            >
              Pause
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                setIsActive(false);
                setSelectedWorkout(null);
              }}
            >
              Finish Workout
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Workouts;

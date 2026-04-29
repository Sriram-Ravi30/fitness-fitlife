import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, Input } from '../components/common/Button';
import { StatCard, AchievementBadge } from '../components/common/Cards';
import { WeightChart } from '../components/common/Charts';
import { Modal } from '../components/common/Modal';
import { achievements } from '../data/mockData';
import { Plus } from 'lucide-react';

export const Progress = () => {
  const [weightData, setWeightData] = useState([
    { date: 'Jan 1', weight: 80 },
    { date: 'Jan 8', weight: 79.5 },
    { date: 'Jan 15', weight: 79 },
    { date: 'Jan 22', weight: 78.5 },
    { date: 'Jan 29', weight: 78 },
    { date: 'Feb 5', weight: 77 },
    { date: 'Feb 12', weight: 76.5 },
  ]);
  const [addWeightModalOpen, setAddWeightModalOpen] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [startWeight] = useState(80);
  const [goalWeight] = useState(70);

  const currentWeight = weightData[weightData.length - 1]?.weight || 80;
  const weightLost = startWeight - currentWeight;
  const targetLoss = startWeight - goalWeight;
  const progress = (weightLost / targetLoss) * 100;

  const handleAddWeight = (e) => {
    e.preventDefault();
    if (newWeight) {
      const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      setWeightData([...weightData, { date: today, weight: parseFloat(newWeight) }]);
      setNewWeight('');
      setAddWeightModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Progress Tracking</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor your fitness journey and milestones
        </p>
      </motion.div>

      {/* Weight Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          label="Current Weight"
          value={currentWeight}
          unit="kg"
          icon="⚖️"
        />
        <StatCard
          label="Weight Lost"
          value={weightLost.toFixed(1)}
          unit="kg"
          icon="📉"
          trend={-15}
        />
        <StatCard
          label="Goal Weight"
          value={goalWeight}
          unit="kg"
          icon="🎯"
        />
        <StatCard
          label="Progress"
          value={Math.round(progress)}
          unit="%"
          icon="🏆"
        />
      </motion.div>

      {/* Weight Chart */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Weight Tracking</h3>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setAddWeightModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Plus size={16} />
              Add Weight
            </Button>
          </div>
          <WeightChart data={weightData} />
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <Card>
          <h3 className="text-2xl font-bold mb-6">Achievements & Badges</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
              >
                <AchievementBadge achievement={achievement} />
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent">
            <h4 className="text-xl font-bold mb-4">Your Stats</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Workouts Done</span>
                <span className="font-bold">42</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Hours of Exercise</span>
                <span className="font-bold">35 hrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Calories Burned</span>
                <span className="font-bold">14,250 kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Consistency Streak</span>
                <span className="font-bold">🔥 15 days</span>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-transparent">
            <h4 className="text-xl font-bold mb-4">Goals</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Lose Weight Goal</span>
                  <span className="font-bold">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Weekly Workout Goal</span>
                  <span className="font-bold">75%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-secondary"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Add Weight Modal */}
      <Modal
        isOpen={addWeightModalOpen}
        onClose={() => setAddWeightModalOpen(false)}
        title="Add Weight Entry"
      >
        <form onSubmit={handleAddWeight} className="space-y-4">
          <Input
            label="Weight (kg)"
            type="number"
            step="0.1"
            placeholder="78.5"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
          />
          <div className="flex gap-3">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setAddWeightModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1">
              Save Weight
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Progress;
